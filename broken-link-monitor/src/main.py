"""Broken Link Monitor: Apify Actor entry point."""
from __future__ import annotations

import asyncio
import hashlib
import json
import re
from collections import Counter
from datetime import datetime, timezone

import httpx
from apify import Actor

from . import checker as ck
from .report import build_report

EVENT_LINK = 'link-checked'
STATE_STORE = 'broken-link-monitor-state'
BATCH = 50


def affordable(event: str) -> int | None:
    manager = Actor.get_charging_manager()
    if not manager.get_pricing_info().is_pay_per_event:
        return None
    return manager.calculate_max_event_charge_count_within_limit(event)


def read_options(raw: dict) -> ck.Options:
    def number(key: str, default: int, high: int) -> int:
        value = raw.get(key)
        return default if value is None else max(1, min(high, int(value)))

    patterns = []
    for text in raw.get('ignorePatterns') or []:
        if text.strip():
            # plain text with * as placeholder is easier for most people than a regular expression
            patterns.append(re.compile('.*'.join(map(re.escape, text.strip().split('*'))), re.I))
    return ck.Options(
        mode=raw.get('mode') or 'crawl', max_pages=number('maxPages', 200, 20_000), max_links=number('maxLinks', 5000, 100_000),
        external=raw.get('checkExternalLinks', True), assets=raw.get('checkImagesAndFiles', True),
        anchors=raw.get('checkAnchors', True), subdomains=raw.get('includeSubdomains', False),
        robots=raw.get('respectRobotsTxt', True), ignore=patterns)


async def main() -> None:
    async with Actor:
        raw = await Actor.get_input() or {}
        starts = []
        for entry in raw.get('startUrls') or []:
            text = (entry.get('url') if isinstance(entry, dict) else entry) or ''
            text = text.strip()
            url = ck.normalize(text if '://' in text else f'https://{text}') if text else None
            if url:
                starts.append(url)
        starts = list(dict.fromkeys(starts))
        if not starts:
            await Actor.fail(status_message='Add at least one website address, for example https://example.com')
            return
        options = read_options(raw)
        warnings = []
        budget = affordable(EVENT_LINK)
        if budget is not None and budget < options.max_links:
            options.max_links = max(1, budget)

        previous, state, key = None, None, None
        if raw.get('compareWithLastRun', True):
            try:
                state = await Actor.open_key_value_store(name=STATE_STORE)
                key = hashlib.sha256(json.dumps([options.mode, sorted(starts)]).encode()).hexdigest()[:40]
                previous = await state.get_value(key)
            except Exception:  # noqa: BLE001 - the check itself is more important than the comparison
                Actor.log.warning('The last run could not be loaded, so nothing is compared.')
                state = None
        known = set(previous['problems']) if previous else set()

        rows, waiting, counts = [], [], Counter()
        checked = unpaid = 0
        only_problems = raw.get('onlyProblems', True)
        include_redirects = raw.get('reportRedirects', True)
        limit_hit = False

        lock = asyncio.Lock()

        async def flush() -> bool:
            nonlocal waiting, unpaid, limit_hit
            async with lock:
                # take the values out first: other checks go on while this one waits
                batch, waiting = waiting, []
                count, unpaid = unpaid, 0
                if batch:
                    await Actor.push_data(batch)
                if count:
                    result = await Actor.charge(EVENT_LINK, count=count)
                    limit_hit = limit_hit or result.event_charge_limit_reached
                return not limit_hit

        async def on_page(count: int) -> None:
            await Actor.set_status_message(f'{count:,} pages read')

        async def on_result(link: ck.Link, result: ck.Result) -> bool:
            nonlocal checked, unpaid
            if result.problem in ('redirect', 'insecure-link') and not include_redirects:
                result.problem = None
            row = ck.to_row(link, result)
            if result.problem != 'missing-anchor':  # anchors come free with the page
                checked += 1
                unpaid += 1
            if result.problem:
                counts[result.problem] += 1
                row['isNew'] = previous is not None and link.url not in known
                rows.append(row)
            if result.problem or not only_problems:
                waiting.append(row)
            if unpaid >= BATCH:
                await Actor.set_status_message(f'{checked:,} links checked, {len(rows):,} findings so far')
                return await flush()
            return True

        limits = httpx.Limits(max_connections=60, max_keepalive_connections=30)
        headers = {'User-Agent': ck.USER_AGENT, 'Accept': '*/*', 'Accept-Language': 'en,de;q=0.8,*;q=0.5'}
        async with httpx.AsyncClient(timeout=httpx.Timeout(20, connect=10, pool=None), limits=limits, headers=headers) as client:
            audit = ck.Audit(ck.Checker(client, per_host=max(1, min(20, int(raw.get('requestsPerSite') or 4)))), options, starts)
            await audit.run(on_result, on_page)
        await flush()

        if not checked:
            reason = ('No addresses were found in the sitemap.' if options.mode == 'sitemap' else
                      'The robots.txt of this website does not allow the check. If it is your own site, switch off "Respect robots.txt".')
            await Actor.fail(status_message=reason)
            return
        if audit.page_limit_hit:
            warnings.append(f'Stopped after {options.max_pages:,} pages. Raise "Maximum pages" to read more.')
        if audit.link_limit_hit or limit_hit:
            warnings.append(f'Stopped after {checked:,} links because of the link limit or the spending limit.')
        if audit.robots_skipped:
            warnings.append(f'{audit.robots_skipped:,} pages were skipped because of robots.txt.')

        complete = not (audit.page_limit_hit or audit.link_limit_hit or limit_hit)
        found = {row['url'] for row in rows}
        by_hand = counts['blocked']
        summary = {
            'startUrls': starts, 'finishedAt': datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC'),
            'pagesRead': audit.pages_read, 'linksChecked': checked, 'problems': len(rows) - by_hand, 'checkByHand': by_hand,
            'problemTypes': dict(counts.most_common()), 'comparedWithPreviousRun': previous is not None,
            'newProblems': sum(bool(row['isNew']) for row in rows),
            'fixedSinceLastRun': sorted(known - found)[:1000] if complete else [], 'warnings': warnings}
        store = await Actor.open_key_value_store()
        await store.set_value('REPORT.html', build_report(summary, rows), content_type='text/html; charset=utf-8')
        await store.set_value('SUMMARY', summary)
        if state is not None:
            try:
                await state.set_value(key, {'finishedAt': summary['finishedAt'], 'problems': sorted(found)[:50_000]})
            except Exception:  # noqa: BLE001
                Actor.log.warning('The result could not be saved for the next comparison.')
        for line in warnings:
            Actor.log.warning(line)
        text = f'{checked:,} links checked, {summary["problems"]:,} problems, {by_hand:,} to check by hand.'
        if previous is not None:
            text += f' {summary["newProblems"]:,} new.'
        await Actor.set_status_message(text, is_terminal=True)
