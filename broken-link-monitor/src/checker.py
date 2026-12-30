"""Website crawler and link checker. No Apify code in here."""
from __future__ import annotations

import asyncio
import gzip
import io
import ipaddress
import re
import socket
import ssl
import time
from collections import defaultdict
from dataclasses import dataclass, field
from urllib.parse import quote, unquote, urljoin, urlsplit, urlunsplit
from urllib.robotparser import RobotFileParser

import httpx
from selectolax.lexbor import LexborHTMLParser

USER_AGENT = 'Mozilla/5.0 (compatible; BrokenLinkMonitor/1.0; +https://apify.com)'
MAX_REDIRECTS = 10
MAX_HTML = 5_000_000
MAX_SOURCES = 20
PERMANENT = {301, 308}
# Many sites answer robots with these codes although the page works in a browser
BLOCKED = {401, 403, 405, 406, 407, 418, 429, 451, 999}
SOFT_404 = re.compile(
    r'\b404\b|page not found|not found|seite (wurde )?nicht gefunden|nicht gefunden|page introuvable|'
    r'p[aá]gina no encontrada|pagina non trovata|pagina niet gevonden|p[aá]gina n[aã]o encontrada', re.I)

SEVERITY = {
    'not-found': 'high', 'dns-error': 'high', 'server-error': 'high', 'ssl-error': 'high', 'redirect-loop': 'high',
    'connection-error': 'high', 'http-error': 'high', 'invalid-url': 'high', 'soft-404': 'medium', 'timeout': 'medium',
    'redirect-to-home': 'medium', 'missing-anchor': 'low', 'redirect': 'low', 'insecure-link': 'low', 'blocked': 'check',
}
ADVICE = {
    'not-found': 'The page is gone. Remove the link or point it to a new address.',
    'dns-error': 'The domain does not exist any more. Remove or replace the link.',
    'server-error': 'The server reports an error. Check the page again later. If it stays, replace the link.',
    'ssl-error': 'The security certificate is not valid. Browsers show a warning. Contact the site owner or remove the link.',
    'redirect-loop': 'The address redirects in a circle. Fix the redirect rules or replace the link.',
    'connection-error': 'The server did not accept the connection. Check the link again later.',
    'http-error': 'The server refused the request. Open the link in a browser and check it.',
    'invalid-url': 'The address is written wrong. Correct the link.',
    'soft-404': 'The page loads but says that the content was not found. Check and replace the link.',
    'timeout': 'The server was too slow. Check the link in a browser.',
    'redirect-to-home': 'The old page now leads to the home page. The content is probably gone. Link to a better page.',
    'missing-anchor': 'The page works, but the section after # does not exist there. Correct the part after #.',
    'redirect': 'The link works, but the page moved for good. Link directly to the final address.',
    'insecure-link': 'The link uses http, but the page is also available with https. Use the https address.',
    'blocked': 'The site blocks automatic checks. The link probably works. Open it once in a browser.',
}


@dataclass
class Result:
    url: str
    status_code: int | None = None
    final_url: str | None = None
    redirects: list[dict] = field(default_factory=list)
    problem: str | None = None
    detail: str | None = None
    response_ms: int | None = None
    content_type: str = ''
    body: bytes | None = None
    title: str | None = None


@dataclass
class Link:
    url: str
    internal: bool
    kind: str
    sources: list[dict] = field(default_factory=list)
    source_count: int = 0
    seen: set = field(default_factory=set)


def normalize(raw: str, base: str = '') -> str | None:
    """Absolute http(s) address without fragment, or None for mailto:, tel: and similar."""
    raw = re.sub(r'[\t\r\n]', '', raw).strip()
    if not raw or re.match(r'^(?!https?:)[a-z][a-z0-9+.-]*:', raw, re.I):
        return None
    try:
        parts = urlsplit(urljoin(base, raw))
        host = (parts.hostname or '').lower().rstrip('.')
        port = parts.port
    except ValueError:
        return raw
    if parts.scheme not in ('http', 'https') or not host:
        return None
    if port and port != {'http': 80, 'https': 443}[parts.scheme]:
        host = f'{host}:{port}'
    path = quote(parts.path or '/', safe="/%:@!$&'()*+,;=~-._")
    query = quote(parts.query, safe="/%:@!$&'()*+,;=~-._?[]")
    return urlunsplit((parts.scheme, host, path, query, ''))


def site_of(url: str) -> str:
    return re.sub(r'^www\.', '', (urlsplit(url).hostname or '').lower())


def find_links(html: bytes, page_url: str, assets: bool) -> tuple[list[tuple[str, str, str, str]], set[str], str]:
    """Return (address, fragment, link text, kind) entries, all anchor names and the page title."""
    tree = LexborHTMLParser(html)
    base_node = tree.css_first('base[href]')
    base = urljoin(page_url, base_node.attributes.get('href') or '') if base_node else page_url
    found: list[tuple[str, str, str, str]] = []

    def add(raw: str | None, text: str, kind: str) -> None:
        if raw is None or '{{' in raw or raw.strip().startswith('#!'):
            return
        url = normalize(raw, base)
        if url:
            fragment = raw.split('#', 1)[1] if '#' in raw else ''
            found.append((url, fragment, re.sub(r'\s+', ' ', text).strip()[:150], kind))

    for node in tree.css('a[href], area[href]'):
        text = node.text(separator=' ')
        if not text.strip():
            image = node.css_first('img')
            alt = image.attributes.get('alt') if image else None
            text = node.attributes.get('aria-label') or node.attributes.get('title') or (f'[image] {alt}' if alt else '')
        add(node.attributes.get('href'), text, 'link')
    if assets:
        for node in tree.css('img[src]'):
            add(node.attributes.get('src'), node.attributes.get('alt') or '', 'image')
        for node in tree.css('script[src]'):
            add(node.attributes.get('src'), '', 'script')
        for node in tree.css('link[href]'):
            rel = (node.attributes.get('rel') or '').lower()
            if re.search(r'stylesheet|icon|canonical|alternate|manifest', rel):
                add(node.attributes.get('href'), rel, 'style' if 'stylesheet' in rel else 'page-tag')
        for node in tree.css('iframe[src], video[src], audio[src], source[src], embed[src]'):
            add(node.attributes.get('src'), '', 'media')
    anchors = {value for node in tree.css('[id], a[name]')
               for value in (node.attributes.get('id'), node.attributes.get('name')) if value}
    title = tree.css_first('title')
    return found, anchors, re.sub(r'\s+', ' ', title.text()).strip()[:200] if title else ''


async def public_address(host: str) -> bool:
    infos = await asyncio.get_running_loop().getaddrinfo(host, None, type=socket.SOCK_STREAM)
    return all(ipaddress.ip_address(info[4][0].split('%')[0]).is_global for info in infos)


def is_ssl_problem(exc: BaseException | None) -> bool:
    while exc is not None:
        if isinstance(exc, ssl.SSLError) or 'CERTIFICATE_VERIFY' in str(exc):
            return True
        exc = exc.__cause__ or exc.__context__
    return False


class Checker:
    def __init__(self, client: httpx.AsyncClient, *, per_host: int = 4, total: int = 30, retries: int = 2,
                 backoff: float = 2.0, resolver=public_address) -> None:
        self.client, self.retries, self.backoff, self.resolver = client, retries, backoff, resolver
        self.total = asyncio.Semaphore(total)
        self.hosts: dict[str, asyncio.Semaphore] = defaultdict(lambda: asyncio.Semaphore(per_host))
        self.dns: dict[str, asyncio.Task] = {}
        self.robots: dict[str, RobotFileParser | None] = {}
        self.sitemaps: dict[str, list[str]] = {}

    async def _once(self, url: str, method: str, want_body: bool) -> Result:
        result, current, seen = Result(url), url, set()
        started, bot_wall = time.monotonic(), False
        for _ in range(MAX_REDIRECTS + 1):
            host = urlsplit(current).hostname or ''
            if current in seen:
                result.problem = 'redirect-loop'
                return result
            seen.add(current)
            try:
                if host not in self.dns:
                    self.dns[host] = asyncio.ensure_future(self.resolver(host))
                if not await asyncio.shield(self.dns[host]):
                    result.problem, result.detail = 'invalid-url', 'The address leads into a private network.'
                    return result
            except (socket.gaierror, UnicodeError, ValueError):
                result.problem = 'dns-error'
                return result
            try:
                async with self.hosts[host], self.total, self.client.stream(method, current) as response:
                    result.status_code = response.status_code
                    if response.is_redirect:
                        target = normalize(response.headers.get('location', ''), current)
                        result.redirects.append({'url': current, 'status': response.status_code})
                        if not target:
                            result.problem, result.detail = 'http-error', 'The redirect has no valid target.'
                            return result
                        current = target
                        continue
                    result.final_url = current
                    result.response_ms = round((time.monotonic() - started) * 1000)
                    result.content_type = response.headers.get('content-type', '').lower()
                    bot_wall = 'cf-mitigated' in response.headers or 'cloudflare' in response.headers.get('server', '').lower()
                    retry_after = response.headers.get('retry-after', '')
                    if retry_after.isdigit():
                        result.detail = f'retry-after {retry_after}'
                    if want_body and method == 'GET' and response.status_code < 400:
                        body = bytearray()
                        async for chunk in response.aiter_bytes():
                            body += chunk
                            if len(body) >= MAX_HTML:
                                break
                        result.body = bytes(body[:MAX_HTML])
                    break
            except httpx.TimeoutException:
                result.problem = 'timeout'
                return result
            except (httpx.HTTPError, httpx.InvalidURL, ssl.SSLError, ValueError) as exc:
                result.problem = 'ssl-error' if is_ssl_problem(exc) else 'connection-error'
                result.detail = str(exc)[:200] or type(exc).__name__
                return result
        else:
            result.problem = 'redirect-loop'
            return result
        code = result.status_code or 0
        if code in (404, 410):
            result.problem = 'not-found'
        elif code in BLOCKED or (code == 503 and bot_wall):
            result.problem = 'blocked'
        elif code >= 500:
            result.problem = 'server-error'
        elif code >= 400:
            result.problem = 'http-error'
        return result

    async def check(self, url: str, want_body: bool = False) -> Result:
        """Check one address. Every bad answer is confirmed with a second, normal request."""
        result = await self._once(url, 'GET' if want_body else 'HEAD', want_body)
        if result.problem and not want_body and result.problem not in ('dns-error', 'invalid-url', 'redirect-loop'):
            result = await self._once(url, 'GET', want_body)
        for attempt in range(self.retries):
            if result.problem not in ('timeout', 'server-error', 'connection-error') and result.status_code != 429:
                break
            wait = self.backoff * 2 ** attempt
            match = re.match(r'retry-after (\d+)', result.detail or '')
            if match:
                if int(match.group(1)) > 30:
                    break
                wait = max(wait, int(match.group(1)))
            await asyncio.sleep(wait)
            result = await self._once(url, 'GET', want_body)
        if result.detail and result.detail.startswith('retry-after'):
            result.detail = None
        if not result.problem:
            self._judge_redirect(result)
        return result

    @staticmethod
    def _judge_redirect(result: Result) -> None:
        if not result.redirects or not result.final_url:
            return
        old, new = urlsplit(result.url), urlsplit(result.final_url)
        depth = [part for part in old.path.split('/') if part]
        language_root = re.fullmatch(r'/?([a-z]{2}([-_][a-zA-Z]{2})?/?)?', new.path)
        if depth and language_root and not re.fullmatch(r'/?[a-z]{2}([-_][a-zA-Z]{2})?/?|/?index\.\w+', old.path) \
                and site_of(result.url) == site_of(result.final_url) and not new.query:
            result.problem = 'redirect-to-home'
        elif all(step['status'] in PERMANENT for step in result.redirects):
            only_scheme = old.scheme == 'http' and new.scheme == 'https' and old.path == new.path
            result.problem = 'insecure-link' if only_scheme and site_of(result.url) == site_of(result.final_url) else 'redirect'

    async def allowed(self, url: str) -> bool:
        parts = urlsplit(url)
        origin = f'{parts.scheme}://{parts.netloc}'
        if origin not in self.robots:
            self.robots[origin] = None
            result = await self._once(origin + '/robots.txt', 'GET', True)
            if result.status_code == 200 and result.body is not None and 'html' not in result.content_type:
                lines = result.body.decode('utf-8', 'replace').splitlines()
                parser = RobotFileParser()
                parser.parse(lines)
                self.robots[origin] = parser
                self.sitemaps[origin] = [line.split(':', 1)[1].strip() for line in lines
                                         if line.lower().startswith('sitemap:')]
        parser = self.robots[origin]
        return parser is None or parser.can_fetch('BrokenLinkMonitor', url)

    async def read_sitemaps(self, url: str, limit: int) -> list[str]:
        """All page addresses from a sitemap address or from the sitemaps of a website."""
        parts = urlsplit(url)
        origin = f'{parts.scheme}://{parts.netloc}'
        if re.search(r'\.xml(\.gz)?$|sitemap', parts.path, re.I):
            queue = [url]
        else:
            await self.allowed(url)
            queue = list(self.sitemaps.get(origin) or [origin + '/sitemap.xml'])
        done: set[str] = set()
        pages: dict[str, None] = {}
        while queue and len(done) < 200 and len(pages) < limit:
            current = queue.pop(0)
            if current in done:
                continue
            done.add(current)
            result = await self.check(current, want_body=True)
            body = result.body or b''
            if body[:2] == b'\x1f\x8b':
                try:
                    with gzip.GzipFile(fileobj=io.BytesIO(body)) as packed:
                        body = packed.read(50_000_000)
                except (OSError, EOFError):
                    continue
            text = body.decode('utf-8', 'replace')
            locations = [re.sub(r'<!\[CDATA\[|\]\]>', '', value).strip().replace('&amp;', '&')
                         for value in re.findall(r'<(?:\w+:)?loc>\s*(.*?)\s*</(?:\w+:)?loc>', text, re.S)]
            if '<sitemapindex' in text or ':sitemapindex' in text:
                queue += locations
            else:
                pages.update(dict.fromkeys(filter(None, map(normalize, locations))))
        return list(pages)[:limit]


@dataclass
class Options:
    mode: str = 'crawl'
    max_pages: int = 200
    max_links: int = 5000
    external: bool = True
    assets: bool = True
    anchors: bool = True
    subdomains: bool = False
    robots: bool = True
    ignore: list[re.Pattern] = field(default_factory=list)
    page_workers: int = 6


class Audit:
    """Crawls the start pages and yields one Result per distinct address."""

    def __init__(self, checker: Checker, options: Options, starts: list[str]) -> None:
        self.checker, self.options, self.starts = checker, options, starts
        self.sites = {site_of(url) for url in starts}
        self.links: dict[str, Link] = {}
        self.anchor_names: dict[str, set[str]] = {}
        self.wanted_anchors: dict[tuple[str, str], Link] = {}
        self.pages_read = 0
        self.denied: set[str] = set()  # not allowed by robots.txt
        self.link_limit_hit = False
        self.page_limit_hit = False

    @property
    def robots_skipped(self) -> int:
        return len(self.denied)

    def internal(self, url: str) -> bool:
        site = site_of(url)
        return site in self.sites or (self.options.subdomains and any(site.endswith('.' + own) for own in self.sites))

    def _note(self, url: str, page: str | None, text: str, kind: str) -> Link | None:
        if url in self.denied or any(pattern.search(url) for pattern in self.options.ignore):
            return None
        internal = self.internal(url)
        if not internal and not self.options.external:
            return None
        link = self.links.get(url)
        if link is None:
            if len(self.links) >= self.options.max_links:
                self.link_limit_hit = True
                return None
            link = self.links[url] = Link(url, internal, kind)
        if page and (page, text) not in link.seen:
            link.seen.add((page, text))
            link.source_count += 1
            if len(link.sources) < MAX_SOURCES:
                link.sources.append({'page': page, 'text': text, 'kind': kind})
        return link

    async def run(self, on_result, on_page=None) -> None:
        """Calls ``await on_result(link, result)``. A False answer stops the audit."""
        options, checker = self.options, self.checker
        queue: asyncio.Queue[str] = asyncio.Queue()
        queued: set[str] = set()
        page_results: dict[str, Result] = {}
        stopped = asyncio.Event()

        async def report(link: Link, result: Result) -> None:
            if not stopped.is_set() and await on_result(link, result) is False:
                stopped.set()

        def enqueue(url: str) -> None:
            if url in queued:
                return
            if len(queued) >= options.max_pages:
                self.page_limit_hit = True
                return
            queued.add(url)
            queue.put_nowait(url)

        if options.mode == 'crawl':
            for url in self.starts:
                if self._note(url, None, '', 'start'):
                    enqueue(url)
        else:
            addresses = self.starts
            if options.mode == 'sitemap':
                addresses = [page for start in self.starts
                             for page in await checker.read_sitemaps(start, options.max_links)]
            for url in addresses:
                self._note(url, None, '', 'list' if options.mode == 'list' else 'sitemap')

        async def read_page(url: str) -> None:
            if options.robots and not await checker.allowed(url):
                self.denied.add(url)
                self.links.pop(url, None)
                return
            result = await checker.check(url, want_body=True)
            final = result.final_url or url
            is_html = 'html' in result.content_type or (not result.content_type and b'<html' in (result.body or b'')[:2000].lower())
            if final in self.anchor_names:  # a redirect to a page that was already read
                self.anchor_names[url] = self.anchor_names[final]
            elif result.body is not None and is_html and self.internal(final):
                found, names, result.title = await asyncio.to_thread(find_links, result.body, final, options.assets)
                self.pages_read += 1
                self.anchor_names[url] = self.anchor_names[final] = names
                if not result.problem and result.title and SOFT_404.search(result.title) and len(result.title) < 90 \
                        and url not in self.starts:
                    result.problem, result.detail = 'soft-404', f'Page title: {result.title}'
                for address, fragment, text, kind in found:
                    link = self._note(address, final, text, kind)
                    if link is None:
                        continue
                    if options.anchors and fragment and kind == 'link' and link.internal and '=' not in fragment \
                            and not fragment.startswith((':~:', '/', '!')):
                        target = self.wanted_anchors.setdefault((address, fragment), Link(f'{address}#{fragment}', True, 'link'))
                        if (final, text) not in target.seen:
                            target.seen.add((final, text))
                            target.source_count += 1
                            if len(target.sources) < MAX_SOURCES:
                                target.sources.append({'page': final, 'text': text, 'kind': kind})
                    if link.internal and kind == 'link' and not re.search(
                            r'\.(pdf|jpe?g|png|gif|webp|svg|zip|rar|7z|gz|mp[34]|mov|avi|docx?|xlsx?|pptx?|csv|ics|dmg|exe|apk)$',
                            urlsplit(address).path, re.I):
                        enqueue(address)
            result.body = None
            page_results[url] = result
            if on_page and len(page_results) % 10 == 0:
                await on_page(len(page_results))

        async def page_worker() -> None:
            while True:
                url = await queue.get()
                try:
                    if not stopped.is_set():
                        await read_page(url)
                finally:
                    queue.task_done()

        workers = [asyncio.create_task(page_worker()) for _ in range(options.page_workers)]
        joined = asyncio.create_task(queue.join())
        try:
            # a crash inside a worker must surface here and not hang the run
            await asyncio.wait([joined, *workers], return_when=asyncio.FIRST_COMPLETED)
            for worker in workers:
                if worker.done():
                    worker.result()
        finally:
            for task in (joined, *workers):
                task.cancel()
            await asyncio.gather(joined, *workers, return_exceptions=True)

        # Only now is it known on which pages every link appears
        for url, result in page_results.items():
            await report(self.links[url], result)
        rest = [link for url, link in self.links.items() if url not in page_results]

        async def probe_worker() -> None:
            while rest and not stopped.is_set():
                link = rest.pop()
                await report(link, await checker.check(link.url))

        await asyncio.gather(*(probe_worker() for _ in range(40)))

        for (address, fragment), link in self.wanted_anchors.items():
            names = self.anchor_names.get(address)
            if names is None or stopped.is_set() or fragment.lower() == 'top':
                continue
            if fragment not in names and unquote(fragment) not in names:
                await report(link, Result(link.url, 200, link.url, problem='missing-anchor'))


def to_row(link: Link, result: Result) -> dict:
    problem = result.problem
    first = link.sources[0] if link.sources else {}
    row = {
        'url': link.url, 'status': 'ok' if not problem else 'check' if problem == 'blocked' else 'problem',
        'problem': problem, 'severity': SEVERITY.get(problem) if problem else None, 'statusCode': result.status_code,
        'finalUrl': result.final_url if result.redirects else None,
        'foundOn': first.get('page'), 'linkText': first.get('text') or None, 'linkType': link.kind,
        'internal': link.internal, 'pagesWithLink': len({entry['page'] for entry in link.sources}) if link.source_count <= MAX_SOURCES else link.source_count,
        'advice': ADVICE.get(problem) if problem else None, 'detail': result.detail,
        'redirects': result.redirects, 'responseTimeMs': result.response_ms, 'allSources': link.sources,
    }
    return row
