"""PDF & Scan to Text: Apify Actor entry point."""
from __future__ import annotations

import asyncio
import json
import os
import re
from concurrent.futures import ThreadPoolExecutor

import httpx
from apify import Actor

from . import extract as ex
from .fetch import FetchError, download

EVENT_DOCUMENT, EVENT_PAGE, EVENT_OCR = 'document-processed', 'page-extracted', 'ocr-page'
MAX_ITEM_BYTES = 8_000_000  # Apify allows about 9 MB per dataset item


class Settings:
    def __init__(self, raw: dict) -> None:
        def number(key: str, default: int, low: int, high: int) -> int:
            value = raw.get(key)
            return default if value is None else max(low, min(high, int(value)))

        self.one_row_per_page = raw.get('rowPer', 'document') == 'page'
        self.markdown = bool(raw.get('markdown', True))
        self.tables = bool(raw.get('extractTables', False))
        self.ocr_mode = raw.get('ocrMode', 'auto')
        chosen = raw.get('ocrLanguages') or ['eng']
        self.languages = '+'.join(code for code in chosen if re.fullmatch(r'[a-z_]{3,10}', code)) or 'eng'
        self.max_pages = number('maxPagesPerFile', 500, 1, 5000)
        self.max_bytes = number('maxFileSizeMb', 100, 1, 300) * 1_000_000
        self.chunk_size = number('chunkSize', 0, 0, 20_000)
        if 0 < self.chunk_size < 200:
            self.chunk_size = 200
        self.chunk_overlap = min(number('chunkOverlap', 0, 0, 5_000), self.chunk_size // 2)
        self.save_files = bool(raw.get('saveTextFiles', False))
        self.password = raw.get('pdfPassword') or None


def collect_urls(raw: dict) -> list[str]:
    urls: list[str] = []
    for key in ('fileUrls', 'uploadedFiles'):
        for entry in raw.get(key) or []:
            url = entry.get('url') if isinstance(entry, dict) else entry
            if isinstance(url, str) and url.strip():
                urls.append(url.strip())
    return list(dict.fromkeys(urls))


def affordable(event: str) -> int | None:
    """How many more events of this kind fit into the spending limit of the user. None means no limit."""
    manager = Actor.get_charging_manager()
    if not manager.get_pricing_info().is_pay_per_event:
        return None
    return manager.calculate_max_event_charge_count_within_limit(event)


async def process(data: bytes, settings: Settings, pool: ThreadPoolExecutor, pdf_thread: ThreadPoolExecutor,
                  ocr_budget: int | None) -> tuple[list[ex.Page], int, dict, list[str]]:
    """Return pages, total page count, metadata and warnings."""
    loop = asyncio.get_running_loop()
    warnings: list[str] = []
    slots = asyncio.Semaphore(pool._max_workers * 2)  # noqa: SLF001 - keeps rendered pages out of memory
    ocr_used = 0

    async def recognise(page: ex.Page, render, executor) -> None:
        async with slots:
            try:
                image = await loop.run_in_executor(executor, render)
                text, confidence = await loop.run_in_executor(pool, ex.ocr_image, image, settings.languages)
                page.text = ex.clean_text(text)
                page.markdown = page.text if settings.markdown else ''
                page.confidence = confidence
                page.method = 'ocr' if page.text else 'empty'
            except ex.ExtractError as exc:
                page.warning = str(exc)
                page.method = 'text' if page.text else 'empty'

    def may_ocr() -> bool:
        nonlocal ocr_used
        if ocr_budget is not None and ocr_used >= ocr_budget:
            note = 'Some scanned pages were skipped because the spending limit of this run was reached.'
            if note not in warnings:
                warnings.append(note)
            return False
        ocr_used += 1
        return True

    if ex.detect_kind(data) == 'image':
        if settings.ocr_mode == 'never':
            raise ex.ExtractError('This is an image, but text recognition (OCR) is switched off.')
        total = await loop.run_in_executor(pool, ex.image_page_count, data)
        pages, jobs = [], []
        for number, frame in enumerate(ex.image_frames(data, settings.max_pages), 1):
            if not may_ocr():
                break
            page = ex.Page(number, method='empty')
            pages.append(page)
            jobs.append(recognise(page, lambda frame=frame: frame, pool))
        await asyncio.gather(*jobs)
        return pages, total, {}, warnings

    pdf = await loop.run_in_executor(pdf_thread, ex.PdfFile, data, settings.password)
    try:
        total = len(pdf)
        pages, jobs = [], []
        for index in range(min(total, settings.max_pages)):
            page = await loop.run_in_executor(pdf_thread, pdf.native_page, index, settings.markdown)
            pages.append(page)
            if not page.text:
                page.method = 'empty'
            wants_ocr = settings.ocr_mode == 'always' or (
                settings.ocr_mode == 'auto'
                and await loop.run_in_executor(pdf_thread, pdf.needs_ocr, index, page.text))
            if wants_ocr and may_ocr():
                jobs.append(recognise(page, lambda index=index: pdf.render(index), pdf_thread))
            elif settings.tables:
                try:
                    page.tables = await loop.run_in_executor(pdf_thread, pdf.tables, index)
                except Exception:  # noqa: BLE001 - a broken table must not lose the text
                    page.warning = 'The tables on this page could not be read.'
        await asyncio.gather(*jobs)
        return pages, total, pdf.metadata, warnings
    finally:
        await loop.run_in_executor(pdf_thread, pdf.close)


def build_items(url: str, name: str, pages: list[ex.Page], total: int, metadata: dict, warnings: list[str],
                settings: Settings) -> list[dict]:
    base = {'url': url, 'fileName': name, 'status': 'ok', 'pageCount': total}
    warnings = warnings + [f'Page {page.number}: {page.warning}' for page in pages if page.warning]
    if len(pages) < total and not warnings:
        warnings.append(f'Only the first {len(pages)} of {total} pages were read. Raise "Maximum pages per file".')

    def tables(page: ex.Page) -> list[dict]:
        return [{'page': page.number, 'rows': rows, 'markdown': ex.table_to_markdown(rows)} for rows in page.tables]

    if settings.one_row_per_page:
        items = []
        for page in pages:
            item = {**base, 'page': page.number, 'method': page.method, 'text': page.text,
                    'wordCount': len(page.text.split())}
            if settings.markdown:
                item['markdown'] = page.markdown
            if page.confidence is not None:
                item['ocrConfidence'] = page.confidence
            if settings.tables:
                item['tables'] = tables(page)
            if page.warning:
                item['warnings'] = [page.warning]
            items.append(item)
        return items or [{**base, 'warnings': warnings}]

    confidences = [page.confidence for page in pages if page.confidence is not None]
    text = '\n\n'.join(page.text for page in pages if page.text)
    item = {**base, 'pagesRead': len(pages), 'ocrPages': sum(page.method == 'ocr' for page in pages),
            'wordCount': len(text.split()), 'text': text}
    if settings.markdown:
        item['markdown'] = '\n\n'.join(page.markdown for page in pages if page.markdown)
    if confidences:
        item['ocrConfidence'] = round(sum(confidences) / len(confidences), 1)
    if settings.tables:
        item['tables'] = [table for page in pages for table in tables(page)]
    if settings.chunk_size:
        item['chunks'] = ex.make_chunks(pages, settings.chunk_size, settings.chunk_overlap)
    if metadata:
        item['metadata'] = metadata
    if warnings:
        item['warnings'] = warnings
    return [item]


def shrink(item: dict) -> dict:
    """Keep an item below the Apify size limit. The full text is then in the key-value store."""
    if len(json.dumps(item, ensure_ascii=False).encode()) <= MAX_ITEM_BYTES:
        return item
    item = dict(item)
    for key in ('chunks', 'tables'):
        item.pop(key, None)
    item['text'] = item.get('text', '')[:1_000_000]
    if 'markdown' in item:
        item['markdown'] = item['markdown'][:1_000_000]
    item.setdefault('warnings', []).append('The result was too large for one row. Open "textFileUrl" for the full text.')
    return item


async def handle(url: str, position: int, client: httpx.AsyncClient, settings: Settings,
                 pool: ThreadPoolExecutor, store) -> bool:
    """Process one file. Returns False once the spending limit is reached."""
    pdf_thread = ThreadPoolExecutor(1)
    try:
        file = await download(client, url, settings.max_bytes)
        pages, total, metadata, warnings = await process(file.data, settings, pool, pdf_thread, affordable(EVENT_OCR))
    except (FetchError, ex.ExtractError) as exc:
        Actor.log.warning('%s: %s', url, exc)
        await Actor.push_data({'url': url, 'status': 'error', 'error': str(exc)})
        return True
    except Exception as exc:  # noqa: BLE001 - one bad file must not stop the others
        Actor.log.exception('Unexpected problem with %s', url)
        await Actor.push_data({'url': url, 'status': 'error', 'error': f'Unexpected problem: {type(exc).__name__}'})
        return True
    finally:
        pdf_thread.shutdown(wait=False)

    items = build_items(url, file.file_name, pages, total, metadata, warnings, settings)
    small = [shrink(dict(item)) for item in items]
    if settings.save_files or any(a != b for a, b in zip(items, small, strict=True)):
        body = '\n\n'.join((page.markdown or page.text) for page in pages)
        stem = re.sub(r'[^A-Za-z0-9_-]+', '-', re.sub(r'\.\w{2,4}$', '', file.file_name)).strip('-')[:80] or 'file'
        key = f'text-{position:04d}-{stem}.{"md" if settings.markdown else "txt"}'
        kind = 'text/markdown' if settings.markdown else 'text/plain'
        await store.set_value(key, body, content_type=f'{kind}; charset=utf-8')
        link = await store.get_public_url(key)
        for item in small:
            item['textFileUrl'] = link
    await Actor.push_data(small)

    recognised = sum(page.method == 'ocr' for page in pages)
    readable = sum(page.method == 'text' and bool(page.text) for page in pages)
    limit_hit = False
    for event, count in ((EVENT_DOCUMENT, 1), (EVENT_PAGE, readable), (EVENT_OCR, recognised)):
        if count:
            result = await Actor.charge(event, count=count)
            limit_hit = limit_hit or result.event_charge_limit_reached
    Actor.log.info('%s: %d pages, %d with text recognition', file.file_name, len(pages), recognised)
    return not limit_hit


async def main() -> None:
    async with Actor:
        raw = await Actor.get_input() or {}
        urls = collect_urls(raw)
        if not urls:
            await Actor.fail(status_message='Add at least one file link or upload a file.')
            return
        settings = Settings(raw)
        store = await Actor.open_key_value_store()
        workers = max(1, len(os.sched_getaffinity(0)))
        done = 0
        stop = asyncio.Event()
        queue = list(enumerate(urls, 1))
        timeout = httpx.Timeout(60, connect=20)
        with ThreadPoolExecutor(workers) as pool:
            async with httpx.AsyncClient(timeout=timeout, follow_redirects=False) as client:
                async def worker() -> None:
                    nonlocal done
                    while queue and not stop.is_set():
                        position, url = queue.pop(0)
                        if not await handle(url, position, client, settings, pool, store):
                            stop.set()
                        done += 1
                        await Actor.set_status_message(f'Processed {done} of {len(urls)} files')
                await asyncio.gather(*(worker() for _ in range(min(3, len(urls)))))
        note = ' The spending limit was reached.' if stop.is_set() and done < len(urls) else ''
        await Actor.set_status_message(f'Finished {done} of {len(urls)} files.{note}', is_terminal=True)
