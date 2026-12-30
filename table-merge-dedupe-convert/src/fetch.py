"""Safe, size-limited file downloads with retries and share-link support."""
from __future__ import annotations

import asyncio
import ipaddress
import re
import socket
from dataclasses import dataclass
from urllib.parse import parse_qs, unquote, urljoin, urlparse

import httpx

USER_AGENT = 'Mozilla/5.0 (compatible; TableMergeDedupe/1.0; +https://apify.com)'
MAX_REDIRECTS = 8


class FetchError(Exception):
    """A download problem that is worth showing to the user as is."""


@dataclass
class Download:
    data: bytes
    final_url: str
    file_name: str
    content_type: str


def to_direct_url(url: str) -> str:
    """Turn common share links into links that return the file itself."""
    url = url.strip()
    if '://' not in url:
        url = 'https://' + url
    parts = urlparse(url)
    host = (parts.hostname or '').lower()
    if host in ('drive.google.com', 'docs.google.com'):
        match = re.search(r'/file/d/([\w-]+)', parts.path)
        file_id = match.group(1) if match else (parse_qs(parts.query).get('id') or [None])[0]
        doc = re.search(r'/document/d/([\w-]+)', parts.path)
        sheet = re.search(r'/spreadsheets/d/([\w-]+)', parts.path)
        if sheet:
            return f'https://docs.google.com/spreadsheets/d/{sheet.group(1)}/export?format=xlsx'
        if doc:
            return f'https://docs.google.com/document/d/{doc.group(1)}/export?format=pdf'
        if file_id:
            return f'https://drive.google.com/uc?export=download&id={file_id}'
    if host.endswith('dropbox.com'):
        base = re.sub(r'([?&])(dl|raw)=\d', r'\1', url).rstrip('?&')
        return base + ('&' if '?' in base else '?') + 'dl=1'
    if host == 'github.com' and '/blob/' in parts.path:
        return 'https://raw.githubusercontent.com' + parts.path.replace('/blob/', '/', 1)
    return url


async def assert_public(url: str) -> None:
    """Refuse addresses inside private networks."""
    parts = urlparse(url)
    if parts.scheme not in ('http', 'https') or not parts.hostname:
        raise FetchError('Only http and https links are supported.')
    try:
        infos = await asyncio.get_running_loop().getaddrinfo(
            parts.hostname, parts.port or 443, type=socket.SOCK_STREAM
        )
    except (socket.gaierror, UnicodeError) as exc:
        raise FetchError(f'The host "{parts.hostname}" was not found.') from exc
    for info in infos:
        if not ipaddress.ip_address(info[4][0].split('%')[0]).is_global:
            raise FetchError('Links to private or local network addresses are not allowed.')


def _name_from(response: httpx.Response, url: str) -> str:
    disposition = response.headers.get('content-disposition', '')
    match = re.search(r"filename\*=(?:UTF-8|utf-8)''([^;]+)", disposition)
    if match:
        return unquote(match.group(1)).strip('" ')
    match = re.search(r'filename="?([^";]+)', disposition)
    if match:
        return match.group(1).strip()
    return unquote(urlparse(url).path.rsplit('/', 1)[-1]) or 'file'


async def download(client: httpx.AsyncClient, url: str, max_bytes: int, *, check=assert_public,
                   attempts: int = 3, backoff: float = 1.5) -> Download:
    start = to_direct_url(url)
    problem = 'The download failed.'
    for attempt in range(attempts):
        if attempt:
            await asyncio.sleep(backoff * 2 ** (attempt - 1))
        current = start
        try:
            for _ in range(MAX_REDIRECTS + 1):
                await check(current)
                async with client.stream('GET', current, headers={'User-Agent': USER_AGENT}) as response:
                    if response.is_redirect:
                        current = urljoin(current, response.headers.get('location', ''))
                        continue
                    status = response.status_code
                    if status == 429 or status >= 500:
                        problem = f'The server answered with HTTP {status}.'
                        break
                    if status >= 400:
                        hint = ' The file may need a login.' if status in (401, 403) else ''
                        raise FetchError(f'The server answered with HTTP {status}.{hint}')
                    limit = f'The file is larger than the limit of {max_bytes // 1_000_000} MB.'
                    if int(response.headers.get('content-length') or 0) > max_bytes:
                        raise FetchError(limit)
                    data = bytearray()
                    async for chunk in response.aiter_bytes():
                        data += chunk
                        if len(data) > max_bytes:
                            raise FetchError(limit)
                    return Download(bytes(data), current, _name_from(response, current),
                                    response.headers.get('content-type', ''))
            else:
                raise FetchError('Too many redirects.')
        except httpx.TimeoutException:
            problem = 'The server took too long to answer.'
        except (httpx.TransportError, httpx.InvalidURL) as exc:
            problem = f'The connection failed ({type(exc).__name__}).'
    raise FetchError(f'{problem} Tried {attempts} times.')
