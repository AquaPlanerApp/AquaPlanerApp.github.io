"""Readable HTML report that can be sent to a customer or colleague."""
from __future__ import annotations

from collections import Counter
from html import escape

NAMES = {
    'not-found': 'Page not found', 'dns-error': 'Domain gone', 'server-error': 'Server error', 'ssl-error': 'Certificate problem',
    'redirect-loop': 'Redirect loop', 'connection-error': 'No connection', 'http-error': 'Request refused',
    'invalid-url': 'Wrong address', 'soft-404': 'Hidden "not found" page', 'timeout': 'Too slow',
    'redirect-to-home': 'Leads to home page', 'missing-anchor': 'Section missing', 'redirect': 'Moved for good',
    'insecure-link': 'http instead of https', 'blocked': 'Check by hand',
}
ORDER = {'high': 0, 'medium': 1, 'low': 2, 'check': 3}
STYLE = '''body{font:16px/1.5 system-ui,sans-serif;margin:0;color:#1d2433;background:#fff}main{max-width:1100px;margin:auto;padding:32px 20px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:36px 0 8px}p{margin:4px 0}.muted{color:#5b6475}
.facts{display:flex;flex-wrap:wrap;gap:8px 32px;margin:20px 0;padding:16px 0;border-block:1px solid #d9dde5}.facts b{display:block;font-size:24px}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;vertical-align:top;padding:8px 12px 8px 0;border-bottom:1px solid #e6e9ef;overflow-wrap:anywhere}
th{color:#5b6475;font-weight:600}td:first-child{width:46%}a{color:#0b57d0}.new{color:#a12622;font-weight:600}
@media(prefers-color-scheme:dark){body{background:#14171d;color:#e7eaf0}.muted,th{color:#a3acbd}a{color:#8ab4ff}.facts,th,td{border-color:#2f3542}.new{color:#ff9d96}}'''


def _link(url: str) -> str:
    safe = escape(url, quote=True)
    return f'<a href="{safe}" rel="noopener noreferrer">{safe}</a>' if url.startswith(('http://', 'https://')) else safe


def build_report(summary: dict, rows: list[dict], limit: int = 2000) -> str:
    rows = sorted((row for row in rows if row['problem']), key=lambda row: (ORDER.get(row['severity'], 9), row['problem']))
    counts = Counter(row['problem'] for row in rows)
    shown = rows[:limit]
    parts = [f'<h1>Link report</h1><p class="muted">{escape(", ".join(summary["startUrls"][:5]))}<br>{escape(summary["finishedAt"])}</p>',
             '<div class="facts">'
             + ''.join(f'<span><b>{value:,}</b>{label}</span>' for value, label in (
                 (summary['pagesRead'], 'pages read'), (summary['linksChecked'], 'links checked'),
                 (summary['problems'], 'problems'), (summary['checkByHand'], 'to check by hand'))) + '</div>']
    if summary.get('comparedWithPreviousRun'):
        parts.append(f'<p>{summary["newProblems"]} new since the last run, {len(summary["fixedSinceLastRun"])} fixed.</p>')
    if not rows:
        parts.append('<p>No problems found.</p>')
    for problem in dict.fromkeys(row['problem'] for row in shown):
        group = [row for row in shown if row['problem'] == problem]
        parts.append(f'<h2>{escape(NAMES.get(problem, problem))} ({counts[problem]})</h2><p class="muted">{escape(group[0]["advice"])}</p>'
                     '<table><tr><th>Link</th><th>Found on</th><th>Link text</th></tr>')
        for row in group:
            new = ' <span class="new">new</span>' if row.get('isNew') else ''
            target = f'<br><span class="muted">leads to</span> {_link(row["finalUrl"])}' if row['finalUrl'] else ''
            more = f'<br><span class="muted">and {row["pagesWithLink"] - 1} more pages</span>' if row['pagesWithLink'] > 1 else ''
            parts.append(f'<tr><td>{_link(row["url"])}{new}{target}</td><td>{_link(row["foundOn"] or "")}{more}</td>'
                         f'<td>{escape(row["linkText"] or "")}</td></tr>')
        parts.append('</table>')
    if len(rows) > limit:
        parts.append(f'<p class="muted">This report shows the first {limit:,} problems. The dataset has all of them.</p>')
    return ('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>Link report</title><style>{STYLE}</style><main>{"".join(parts)}</main></html>')
