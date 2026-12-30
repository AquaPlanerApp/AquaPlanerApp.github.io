"""Merge, dedupe and convert tables: Apify Actor entry point."""
from __future__ import annotations

import asyncio
from urllib.parse import unquote, urlparse

import httpx
from apify import Actor

from . import tables as tb
from .fetch import FetchError, download

EVENT_FILE, EVENT_ROW = 'source-processed', 'row-written'
MAX_TOTAL_ROWS = 1_000_000
BATCH = 1000


def affordable(event: str) -> int | None:
    manager = Actor.get_charging_manager()
    if not manager.get_pricing_info().is_pay_per_event:
        return None
    return manager.calculate_max_event_charge_count_within_limit(event)


def collect_urls(raw: dict) -> list[str]:
    urls = []
    for key in ('fileUrls', 'uploadedFiles'):
        for entry in raw.get(key) or []:
            url = entry.get('url') if isinstance(entry, dict) else entry
            if isinstance(url, str) and url.strip():
                urls.append(url.strip())
    return list(dict.fromkeys(urls))


async def read_file(client: httpx.AsyncClient, url: str, raw: dict) -> tuple[str, list[dict]]:
    file = await download(client, url, int(raw.get('maxFileSizeMb') or 200) * 1_000_000)
    rows = await asyncio.to_thread(tb.read_any, file.data, file.file_name, file.content_type,
                                   delimiter={'tab': '\t'}.get(raw.get('csvDelimiter'), raw.get('csvDelimiter')) or None,
                                   sheet=raw.get('sheetName') or None)
    return file.file_name, rows


async def read_dataset(name: str, room: int) -> tuple[str, list[dict]]:
    dataset = await Actor.open_dataset(id=name)
    rows = []
    async for item in dataset.iterate_items(limit=room + 1):
        rows.append(dict(item))
    return name, rows


async def main() -> None:
    async with Actor:
        raw = await Actor.get_input() or {}
        urls = collect_urls(raw)
        datasets = [name for name in raw.get('datasetIds') or [] if isinstance(name, str) and name.strip()]
        if not urls and not datasets:
            await Actor.fail(status_message='Add at least one file link, upload or dataset.')
            return

        rows: list[dict] = []
        sources: list[dict] = []
        async with httpx.AsyncClient(timeout=httpx.Timeout(120, connect=20)) as client:
            jobs = [('file', url) for url in urls] + [('dataset', name) for name in datasets]
            for kind, source in jobs:
                label = unquote(urlparse(source).path.rsplit('/', 1)[-1]) or source
                try:
                    if kind == 'file':
                        label, found = await read_file(client, source, raw)
                    else:
                        label, found = await read_dataset(source, MAX_TOTAL_ROWS - len(rows))
                    if len(rows) + len(found) > MAX_TOTAL_ROWS:
                        raise tb.TableError(f'More than {MAX_TOTAL_ROWS:,} rows in total are not supported.')
                except (FetchError, tb.TableError) as exc:
                    Actor.log.warning('%s: %s', label, exc)
                    sources.append({'source': source, 'status': 'error', 'error': str(exc)})
                    continue
                except Exception as exc:  # noqa: BLE001 - one bad source must not stop the others
                    Actor.log.exception('Unexpected problem with %s', label)
                    sources.append({'source': source, 'status': 'error', 'error': f'Could not be read ({type(exc).__name__}).'})
                    continue
                if raw.get('addSourceColumn'):
                    for row in found:
                        row['_source'] = label
                rows += found
                sources.append({'source': source, 'status': 'ok', 'rows': len(found)})
                Actor.log.info('%s: %d rows', label, len(found))
                await Actor.set_status_message(f'Read {len(sources)} of {len(jobs)} sources')

        good = sum(entry['status'] == 'ok' for entry in sources)
        if not good or (len(sources) > good and raw.get('stopOnError')):
            await Actor.set_value('SUMMARY', {'sources': sources})
            first = next(entry['error'] for entry in sources if entry['status'] == 'error')
            await Actor.fail(status_message=f'{len(sources) - good} of {len(sources)} sources could not be read. {first}')
            return

        try:
            rows, stats = await asyncio.to_thread(tb.transform, rows, raw)
        except tb.TableError as exc:
            await Actor.fail(status_message=str(exc))
            return

        warnings = []
        result = await Actor.charge(EVENT_FILE, count=good)
        budget = affordable(EVENT_ROW)
        if budget is not None and budget < len(rows):
            warnings.append(f'Only {budget:,} of {len(rows):,} rows were written because of the spending limit of this run.')
            rows = rows[:budget]
            stats['rowsWritten'] = len(rows)

        files = {}
        store = await Actor.open_key_value_store()
        for kind in dict.fromkeys(raw.get('outputFormats') or ['xlsx']):
            writer, content_type = tb.WRITERS[kind]
            try:
                if kind == 'csv':
                    data = await asyncio.to_thread(writer, rows, {'semicolon': ';', 'tab': '\t'}.get(raw.get('outputDelimiter'), ','))
                else:
                    data = await asyncio.to_thread(writer, rows)
            except tb.TableError as exc:
                warnings.append(str(exc))
                continue
            key = f'result.{kind}'
            await store.set_value(key, data, content_type=content_type)
            files[kind] = await store.get_public_url(key)

        if raw.get('writeToDataset', True):
            columns = tb.all_columns(rows)
            for start in range(0, len(rows), BATCH):
                await Actor.push_data([{name: row.get(name) for name in columns} for row in rows[start:start + BATCH]])
        if rows:
            result = await Actor.charge(EVENT_ROW, count=len(rows))
        if result.event_charge_limit_reached and not warnings:
            Actor.log.info('The spending limit of this run is used up.')

        summary = {**stats, 'columns': tb.all_columns(rows), 'files': files, 'sources': sources, 'warnings': warnings}
        await Actor.set_value('SUMMARY', summary)
        for line in warnings:
            Actor.log.warning(line)
        text = (f"{stats['rowsWritten']:,} rows written, {stats['duplicatesRemoved']:,} duplicates removed, "
                f"{stats['rowsFilteredOut']:,} filtered out.")
        if good < len(sources):
            text += f' {len(sources) - good} sources could not be read, see SUMMARY.'
        await Actor.set_status_message(text, is_terminal=True)
