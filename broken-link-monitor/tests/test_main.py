"""Runs the whole Actor locally with a fake website and with pay-per-event switched on."""
import json
import os
import subprocess
import sys
import textwrap
from pathlib import Path

ROOT = Path(__file__).parent.parent
CODE = textwrap.dedent('''
    import asyncio, httpx
    from src import checker as ck, main
    N = 300
    def server(request):
        path = request.url.path
        if path == '/':
            return httpx.Response(200, html=''.join(f'<a href="/x{i}.pdf">L{i}</a>' for i in range(N)))
        return httpx.Response(404 if path.endswith('.pdf') else 200)
    real = httpx.AsyncClient
    httpx.AsyncClient = lambda **k: real(transport=httpx.MockTransport(server)) if 'headers' in k and 'Accept' in k['headers'] else real(**k)
    async def yes(host): return True
    old = ck.Checker.__init__
    ck.Checker.__init__ = lambda self, client, **k: old(self, client, **{**k, 'resolver': yes, 'backoff': 0})
    asyncio.run(main.main())
''')


def run(tmp_path, **extra):
    store = tmp_path / 'key_value_stores/default'
    store.mkdir(parents=True, exist_ok=True)
    (store / 'INPUT.json').write_text(json.dumps({'startUrls': [{'url': 'http://shop.test'}]}))
    env = {**os.environ, 'APIFY_LOCAL_STORAGE_DIR': str(tmp_path), 'CRAWLEE_STORAGE_DIR': str(tmp_path),
           'CRAWLEE_PURGE_ON_START': '0', **extra}
    done = subprocess.run([sys.executable, '-c', CODE], cwd=ROOT, env=env, capture_output=True, text=True, timeout=60)
    assert done.returncode == 0, done.stderr + done.stdout
    rows = [json.loads(path.read_text()) for path in (tmp_path / 'datasets/default').glob('0*.json')]
    return rows, json.loads(next(store.glob('SUMMARY*')).read_text()), done.stdout + done.stderr


def test_every_result_exactly_once(tmp_path):
    rows, summary, _ = run(tmp_path)
    urls = [row['url'] for row in rows]
    assert len(urls) == len(set(urls)) == 300 == summary['problems']
    assert summary['linksChecked'] == 301
