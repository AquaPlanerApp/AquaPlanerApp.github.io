import asyncio
import re

import httpx
import pytest

from src import checker as ck

PAGES = {
    '/': '''<html><head><title>Start</title><link rel="stylesheet" href="/s.css"></head><body id="oben">
      <a href="/gut#da">Gut</a> <a href="/gut#fehlt">Anker</a> <a href="/weg">Weg</a> <a href="/weich">Weich</a>
      <a href="/alt">Alt</a> <a href="/alt-heim">Heim</a> <a href="/kreis1">Kreis</a> <a href="mailto:a@b.de">Mail</a>
      <a href="/geheim/x">Robots</a> <a href="http://extern.test/ok">E</a> <a href="http://extern.test/block"><img alt="Logo" src="/logo.png"></a>
      <a href="http://gibtsnicht.test/">DNS</a> <a href="/wackel">Wackel</a> <a href="/nurget">Get</a> <a href="/datei.pdf">PDF</a>
      <a href="tel:123">T</a><a href="javascript:void(0)">J</a><a href="#oben">hoch</a><a href="/umlaut/ä ö">U</a></body></html>''',
    '/gut': '<title>Gut</title><p id="da">x</p><a href="/weg">auch weg</a><a href="./">start</a>',
    '/weich': '<title>Seite nicht gefunden</title>',
    '/neu': '<title>Neu</title>', '/wackel': '<title>W</title>', '/nurget': '<title>G</title>', '/umlaut/%C3%A4%20%C3%B6': '<title>U</title>',
}
calls = {}


def server(request: httpx.Request) -> httpx.Response:
    path, host = request.url.raw_path.decode(), request.url.host
    calls[path] = calls.get(path, 0) + 1
    if host == 'extern.test':
        return httpx.Response(200 if path == '/ok' else 403)
    if path == '/robots.txt':
        return httpx.Response(200, text='User-agent: *\nDisallow: /geheim\nSitemap: http://seite.test/karte.xml')
    if path == '/karte.xml':
        return httpx.Response(200, text='<sitemapindex><sitemap><loc>http://seite.test/k1.xml</loc></sitemap></sitemapindex>')
    if path == '/k1.xml':
        return httpx.Response(200, text='<urlset><url><loc>http://seite.test/gut</loc></url><url><loc>http://seite.test/weg?a=1&amp;b=2</loc></url></urlset>')
    if path == '/wackel' and calls[path] == 1:
        return httpx.Response(502)
    if path == '/nurget' and request.method == 'HEAD':
        return httpx.Response(404)
    moved = {'/alt': '/neu', '/alt-heim': '/', '/kreis1': '/kreis2', '/kreis2': '/kreis1'}
    if path in moved:
        return httpx.Response(301, headers={'location': moved[path]})
    if path in ('/s.css', '/logo.png', '/datei.pdf'):
        return httpx.Response(200 if path != '/logo.png' else 404, headers={'content-type': 'x/y'})
    if path in PAGES:
        return httpx.Response(200, html=PAGES[path])
    return httpx.Response(404)


async def resolver(host):
    if host == 'gibtsnicht.test':
        raise ck.socket.gaierror()
    return host != 'intern.test'


def audit(starts, stop_after=None, **options):
    calls.clear()

    async def go():
        rows = {}

        async def collect(link, result):
            assert link.url not in rows, 'reported twice'
            rows[link.url.replace('http://seite.test', '')] = ck.to_row(link, result)
            return stop_after is None or len(rows) < stop_after
        async with httpx.AsyncClient(transport=httpx.MockTransport(server)) as client:
            run = ck.Audit(ck.Checker(client, backoff=0, resolver=resolver), ck.Options(**options), starts)
            await asyncio.wait_for(run.run(collect), 20)
        return rows, run
    return asyncio.run(go())


def test_full_crawl():
    rows, run = audit(['http://seite.test/'])
    problems = {url: row['problem'] for url, row in rows.items() if row['problem']}
    assert problems == {
        '/weg': 'not-found', '/weich': 'soft-404', '/alt': 'redirect', '/alt-heim': 'redirect-to-home', '/kreis1': 'redirect-loop',
        'http://extern.test/block': 'blocked', 'http://gibtsnicht.test/': 'dns-error', '/logo.png': 'not-found',
        '/gut#fehlt': 'missing-anchor'}
    assert rows['/weg']['pagesWithLink'] == 2 and rows['/weg']['linkText'] == 'Weg'
    assert rows['http://extern.test/block']['linkText'] == '[image] Logo'
    assert rows['/alt']['finalUrl'] == 'http://seite.test/neu'
    assert '/geheim/x' not in rows and run.robots_skipped == 1
    assert rows['/s.css']['status'] == 'ok' and '/umlaut/%C3%A4%20%C3%B6' in rows
    assert all(problem in ck.ADVICE and problem in ck.SEVERITY for problem in problems.values())


def test_limits_and_options():
    rows, run = audit(['http://seite.test/'], max_pages=1, external=False, assets=False, anchors=False,
                      ignore=[re.compile('/alt')])
    assert run.pages_read == 1 and run.page_limit_hit
    assert not any('extern' in url or 'alt' in url or 'logo' in url for url in rows)
    assert rows['/weg']['problem'] == 'not-found' and rows['/nurget']['problem'] is None and rows['/wackel']['problem'] is None
    rows, run = audit(['http://seite.test/'], max_links=3)
    assert len([u for u in rows if '#' not in u]) == 3 and run.link_limit_hit
    assert len(audit(['http://seite.test/'], stop_after=2)[0]) == 2


def test_sitemap_and_list():
    rows, _ = audit(['http://seite.test/'], mode='sitemap')
    assert {url: row['problem'] for url, row in rows.items()} == {'/gut': None, '/weg?a=1&b=2': 'not-found'}
    rows, _ = audit(['http://seite.test/gut', 'http://intern.test/'], mode='list')
    assert rows['/gut']['status'] == 'ok' and rows['http://intern.test/']['problem'] == 'invalid-url'


def test_crash_does_not_hang(monkeypatch):
    def broken(*_):
        raise RuntimeError('boom')
    monkeypatch.setattr(ck, 'find_links', broken)
    with pytest.raises(RuntimeError, match='boom'):
        audit(['http://seite.test/'])


@pytest.mark.parametrize(('raw', 'expected'), [
    ('HTTP://Ex.com:80/a b#x', 'http://ex.com/a%20b'), ('//ex.com', 'https://ex.com/'), ('mailto:a@b', None),
    ('?q=1', 'https://b.de/p/?q=1'), ('/a%20b', 'https://b.de/a%20b'), ('data:image/png;base64,xx', None)])
def test_normalize(raw, expected):
    assert ck.normalize(raw, 'https://b.de/p/') == expected
