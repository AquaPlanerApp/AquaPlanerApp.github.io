"""Reading, cleaning, merging and writing tables. No network and no Apify code in here."""
from __future__ import annotations

import csv
import gzip
import io
import json
import re
import unicodedata
import zipfile
from datetime import date, datetime, time
from decimal import Decimal, InvalidOperation

from openpyxl import Workbook, load_workbook
from openpyxl.cell import WriteOnlyCell
from openpyxl.styles import Font
from openpyxl.utils import get_column_letter

csv.field_size_limit(50_000_000)
EXCEL_MAX_ROWS, EXCEL_MAX_COLUMNS, EXCEL_MAX_TEXT = 1_048_576, 16_384, 32_767
MAX_UNPACKED = 1_000_000_000
ILLEGAL_XLSX = re.compile(r'[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]')
META = ('_source', '_sheet')  # added by this tool, never used to compare rows
Row = dict


class TableError(Exception):
    """A problem that is worth showing to the user as is."""


# ---------------------------------------------------------------- reading

def decode(data: bytes) -> str:
    for bom, encoding in ((b'\xef\xbb\xbf', 'utf-8-sig'), (b'\xff\xfe', 'utf-16'), (b'\xfe\xff', 'utf-16')):
        if data.startswith(bom):
            return data.decode(encoding, 'replace')
    try:
        return data.decode('utf-8')
    except UnicodeDecodeError:
        return data.decode('cp1252', 'replace')


def guess_delimiter(text: str) -> str:
    """Pick the delimiter that splits the first records into the same number of columns most often."""
    first = text[:200].splitlines()[0] if text else ''
    hint = re.match(r'^sep=(.)$', first.strip())
    if hint:
        return hint.group(1)
    best, best_score = ',', 0.0
    for delimiter in (',', ';', '\t', '|'):
        try:
            reader = csv.reader(io.StringIO(text[:200_000], newline=''), delimiter=delimiter)
            widths = [len(row) for _, row in zip(range(50), reader) if row]
        except csv.Error:
            continue
        if not widths or widths[0] < 2:
            continue
        score = sum(width == widths[0] for width in widths) / len(widths) * (1 + min(widths[0], 50) / 1000)
        if score > best_score:
            best, best_score = delimiter, score
    return best


def unique_headers(raw: list) -> list[str]:
    names: list[str] = []
    seen: dict[str, int] = {}
    for position, value in enumerate(raw, 1):
        name = re.sub(r'\s+', ' ', '' if value is None else str(value)).strip() or f'column_{position}'
        count = seen.get(name, 0) + 1
        seen[name] = count
        while count > 1 and f'{name}_{count}' in seen:
            count += 1
        final = name if count == 1 else f'{name}_{count}'
        seen.setdefault(final, 1)
        names.append(final)
    return names


def rows_from_grid(grid) -> list[Row]:
    grid = iter(grid)
    for head in grid:
        if any(cell not in (None, '') for cell in head):
            break
    else:
        return []
    head = list(head)
    while head and head[-1] in (None, ''):
        head.pop()
    names, rows = unique_headers(head), []
    for line in grid:
        line = list(line)
        if not any(cell not in (None, '') for cell in line):
            continue
        while len(line) > len(names):
            extra = line[len(names):]
            if not any(cell not in (None, '') for cell in extra):
                break
            candidate = f'column_{len(names) + 1}'
            names.append(candidate if candidate not in names else f'{candidate}_extra')
        rows.append({name: line[i] if i < len(line) else None for i, name in enumerate(names)})
    return rows


def read_csv(data: bytes, delimiter: str | None = None) -> list[Row]:
    text = decode(data)
    delimiter = delimiter or guess_delimiter(text)
    text = re.sub(r'^sep=.\r?\n', '', text)
    try:
        return rows_from_grid(csv.reader(io.StringIO(text, newline=''), delimiter=delimiter))
    except csv.Error as exc:
        raise TableError(f'The CSV file cannot be read: {exc}') from exc


def _plain(value):
    if isinstance(value, datetime):
        return value.date().isoformat() if value.time() == time(0) else value.isoformat(sep=' ')
    if isinstance(value, (date, time)):
        return value.isoformat()
    if isinstance(value, float) and value.is_integer() and abs(value) < 1e15:
        return int(value)
    return value if value is None or isinstance(value, (str, int, float, bool)) else str(value)


def read_xlsx(data: bytes, sheet: str | None = None) -> list[Row]:
    try:
        book = load_workbook(io.BytesIO(data), read_only=True, data_only=True)
    except Exception as exc:  # noqa: BLE001 - openpyxl raises many types for bad files
        raise TableError('The Excel file is damaged or password protected.') from exc
    try:
        if sheet:
            match = [name for name in book.sheetnames if name.lower() == sheet.lower()]
            if not match:
                raise TableError(f'There is no sheet "{sheet}". Found: {", ".join(book.sheetnames)}.')
            names = match
        else:
            names = book.sheetnames
        rows: list[Row] = []
        for name in names:
            page = book[name]
            if not hasattr(page, 'iter_rows'):  # chart sheets have no cells
                continue
            page.reset_dimensions()  # some tools write a wrong size into the file
            found = rows_from_grid([_plain(cell) for cell in line] for line in page.iter_rows(values_only=True))
            if len(names) > 1:
                for row in found:
                    row['_sheet'] = name
            rows += found
        return rows
    finally:
        book.close()


def read_json(data: bytes) -> list[Row]:
    text = decode(data).strip()
    try:
        value = json.loads(text)
    except ValueError:
        try:
            value = [json.loads(line) for line in text.splitlines() if line.strip()]
        except ValueError as exc:
            raise TableError('The JSON file is not valid.') from exc
    if isinstance(value, dict):
        lists = [item for item in value.values() if isinstance(item, list) and item and isinstance(item[0], dict)]
        value = max(lists, key=len) if lists else [value]
    if not isinstance(value, list):
        raise TableError('The JSON file does not contain a list of records.')
    return [item if isinstance(item, dict) else {'value': item} for item in value]


def read_any(data: bytes, name: str, content_type: str = '', *, delimiter: str | None = None,
             sheet: str | None = None) -> list[Row]:
    if data[:2] == b'\x1f\x8b':
        with gzip.GzipFile(fileobj=io.BytesIO(data)) as packed:
            data = packed.read(MAX_UNPACKED + 1)
        if len(data) > MAX_UNPACKED:
            raise TableError('The unpacked file is too large.')
        name = re.sub(r'\.gz$', '', name)
    if data[:4] == b'PK\x03\x04':
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            members = [info for info in archive.infolist() if not info.is_dir()]
            if sum(info.file_size for info in members) > MAX_UNPACKED:
                raise TableError('The unpacked file is too large.')
            if any(info.filename.startswith('xl/') for info in members):
                return read_xlsx(data, sheet)
            good = [i for i in members if re.search(r'\.(csv|tsv|txt|json|jsonl|ndjson|xlsx|xlsm)$', i.filename, re.I)
                    and not i.filename.startswith('__MACOSX')]
            if not good:
                raise TableError('The ZIP file contains no CSV, JSON or Excel file.')
            rows = []
            for info in good:
                rows += read_any(archive.read(info), info.filename, delimiter=delimiter, sheet=sheet)
            return rows
    if data[:8] == b'\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1':
        raise TableError('Old .xls files are not supported. Save the file as .xlsx first.')
    if not data.strip():
        raise TableError('The file is empty.')
    head = decode(data[:2000]).lstrip().lower()
    if head.startswith(('<!doctype html', '<html')):
        raise TableError('The link returned a web page, not a file. It may need a login or a direct link.')
    if head[:1] in '[{' and not name.lower().endswith(('.csv', '.tsv')):
        return read_json(data)
    if name.lower().endswith('.tsv') and not delimiter:
        delimiter = '\t'
    return read_csv(data, delimiter)


# ---------------------------------------------------------------- cleaning

def is_empty(value) -> bool:
    return value is None or value == '' or value == [] or value == {} or (isinstance(value, str) and not value.strip())


def flatten(row: Row, separator: str = '.') -> Row:
    out: Row = {}

    def walk(prefix: str, value) -> None:
        if isinstance(value, dict) and value:
            for key, inner in value.items():
                walk(f'{prefix}{separator}{key}' if prefix else str(key), inner)
        else:
            out[prefix] = value

    walk('', row)
    return out


def match_key(value) -> str:
    """Same key for values that only differ in case, spacing or accents encoding."""
    if isinstance(value, (dict, list)):
        value = json.dumps(value, sort_keys=True, ensure_ascii=False)
    if isinstance(value, float) and value.is_integer():
        value = int(value)
    text = unicodedata.normalize('NFKC', '' if value is None else str(value))
    return re.sub(r'\s+', ' ', text).strip().casefold()


def dedupe(rows: list[Row], columns: list[str], keep: str = 'first') -> tuple[list[Row], int]:
    """Drop duplicates. Rows whose key columns are all empty are never treated as duplicates."""
    found: dict[tuple, int] = {}
    out: list[Row | None] = []
    for row in rows:
        names = columns or sorted(key for key in row if key not in META)
        key = tuple(match_key(row.get(name)) for name in names) if columns else tuple(
            (name, match_key(row[name])) for name in names if not is_empty(row[name]))
        if not any(key):
            out.append(row)
            continue
        if key not in found:
            found[key] = len(out)
            out.append(row)
            continue
        position = found[key]
        if keep == 'last':
            out[position] = None
            found[key] = len(out)
            out.append(row)
        elif keep == 'mostComplete':
            filled = sum(not is_empty(v) for v in row.values())
            if filled > sum(not is_empty(v) for v in out[position].values()):
                out[position] = row
        elif keep == 'combine':
            merged = dict(out[position])
            for name, value in row.items():
                if is_empty(merged.get(name)) and not is_empty(value):
                    merged[name] = value
            out[position] = merged
    result = [row for row in out if row is not None]
    return result, len(rows) - len(result)


def to_number(value) -> Decimal | None:
    """Read 1234.5, 1,234.50, 1.234,50, 1 234,50 and values with a currency sign."""
    if isinstance(value, bool) or value is None:
        return None
    if isinstance(value, (int, float)):
        return Decimal(str(value))
    text = re.sub(r"[\s\u00a0\u202f'€$£¥%]|EUR|USD|GBP|CHF", '', str(value))
    if not re.fullmatch(r'[-+]?[\d.,]*\d[\d.,]*', text):
        return None
    if ',' in text and '.' in text:
        decimal = max(text.rfind(','), text.rfind('.'))
        text = re.sub(r'[.,]', '', text[:decimal]) + '.' + text[decimal + 1:]
    elif text.count(',') == 1 and not re.fullmatch(r'[-+]?[1-9]\d{0,2},\d{3}', text):
        text = text.replace(',', '.')
    elif ',' in text:
        text = text.replace(',', '')
    elif text.count('.') > 1:
        text = text.replace('.', '')
    try:
        return Decimal(text)
    except InvalidOperation:
        return None


OPERATORS = ('equals', 'notEquals', 'contains', 'notContains', 'startsWith', 'endsWith', 'matches',
             'greaterThan', 'lessThan', 'atLeast', 'atMost', 'isEmpty', 'isNotEmpty')


def build_filter(rule: dict):
    column, operator, wanted = rule.get('column'), rule.get('operator', 'equals'), rule.get('value')
    if not column or operator not in OPERATORS:
        raise TableError(f'A filter needs a "column" and one of these operators: {", ".join(OPERATORS)}.')
    if operator == 'isEmpty':
        return lambda row: is_empty(row.get(column))
    if operator == 'isNotEmpty':
        return lambda row: not is_empty(row.get(column))
    if operator in ('greaterThan', 'lessThan', 'atLeast', 'atMost'):
        limit = to_number(wanted)

        def compare(row: Row) -> bool:
            value = row.get(column)
            if is_empty(value):
                return False
            number = to_number(value)
            left, right = (number, limit) if number is not None and limit is not None else (str(value), str(wanted))
            if limit is not None and number is None:
                return False
            return {'greaterThan': left > right, 'lessThan': left < right,
                    'atLeast': left >= right, 'atMost': left <= right}[operator]
        return compare
    if operator == 'matches':
        try:
            pattern = re.compile(str(wanted or ''), re.I)
        except re.error as exc:
            raise TableError(f'The pattern "{wanted}" is not a valid regular expression.') from exc
        return lambda row: bool(pattern.search('' if row.get(column) is None else str(row.get(column))))
    target = match_key(wanted)
    tests = {
        'equals': lambda value: value == target, 'notEquals': lambda value: value != target,
        'contains': lambda value: target in value, 'notContains': lambda value: target not in value,
        'startsWith': lambda value: value.startswith(target), 'endsWith': lambda value: value.endswith(target),
    }
    test = tests[operator]
    return lambda row: test(match_key(row.get(column)))


def sort_rows(rows: list[Row], column: str, descending: bool) -> list[Row]:
    filled = [row for row in rows if not is_empty(row.get(column))]
    empty = [row for row in rows if is_empty(row.get(column))]
    numbers = [to_number(row[column]) for row in filled]
    if filled and all(number is not None for number in numbers):
        order = sorted(range(len(filled)), key=numbers.__getitem__, reverse=descending)
        return [filled[i] for i in order] + empty
    return sorted(filled, key=lambda row: match_key(row[column]), reverse=descending) + empty


def all_columns(rows: list[Row]) -> list[str]:
    return list(dict.fromkeys(name for row in rows for name in row))


def match_columns(rows: list[Row]) -> None:
    """Give columns like "E-Mail", "e mail" and "EMAIL" one shared name: the first one seen."""
    first: dict[str, str] = {}
    rename: dict[str, str] = {}
    for name in all_columns(rows):
        plain = re.sub(r'[\W_]+', '', match_key(name)) or name
        rename[name] = first.setdefault(plain, name)
    if all(old == new for old, new in rename.items()):
        return
    for index, row in enumerate(rows):
        out: Row = {}
        for name, value in row.items():
            new = rename[name]
            if new not in out or is_empty(out[new]):
                out[new] = value
            elif not is_empty(value) and match_key(value) != match_key(out[new]):
                out[name] = value  # two different values in one row: keep both
        rows[index] = out


def transform(rows: list[Row], options: dict) -> tuple[list[Row], dict]:
    stats = {'rowsRead': len(rows)}
    if options.get('flatten', True):
        rows = [flatten(row) for row in rows]
    if options.get('matchColumnNames', True):
        rows = list(rows)
        match_columns(rows)
    if options.get('trim', True):
        rows = [{key: re.sub(r'[ \t\u00a0]+', ' ', value).strip() if isinstance(value, str) else value
                 for key, value in row.items()} for row in rows]
    rename = options.get('renameColumns') or {}
    if rename:
        rows = [{str(rename.get(key, key)): value for key, value in row.items()} for row in rows]
    if options.get('removeEmptyRows', True):
        rows = [row for row in rows if any(not is_empty(v) for k, v in row.items() if k not in META)]
    stats['emptyRowsRemoved'] = stats['rowsRead'] - len(rows)

    known = set(all_columns(rows))
    dedupe_columns = options.get('dedupeColumns') or []
    filters = options.get('filters') or []
    asked = [*dedupe_columns, *(rule.get('column') for rule in filters if isinstance(rule, dict)),
             *([options['sortBy']] if options.get('sortBy') else [])]
    missing = [name for name in asked if name and name not in known]
    if missing and rows:
        raise TableError(f'Column not found: {", ".join(map(str, dict.fromkeys(missing)))}. '
                         f'Available columns: {", ".join(all_columns(rows)[:40])}.')

    before = len(rows)
    for test in [build_filter(rule) for rule in filters]:
        rows = [row for row in rows if test(row)]
    stats['rowsFilteredOut'] = before - len(rows)
    stats['duplicatesRemoved'] = 0
    if options.get('dedupe', True):
        rows, stats['duplicatesRemoved'] = dedupe(rows, dedupe_columns, options.get('keep', 'first'))
    if options.get('sortBy'):
        rows = sort_rows(rows, options['sortBy'], bool(options.get('sortDescending')))
    keep = options.get('keepColumns') or []
    drop = set(options.get('dropColumns') or [])
    if keep:
        rows = [{name: row.get(name) for name in keep} for row in rows]
    elif drop:
        rows = [{name: value for name, value in row.items() if name not in drop} for row in rows]
    if options.get('maxRows'):
        rows = rows[:options['maxRows']]
    stats['rowsWritten'] = len(rows)
    return rows, stats


# ---------------------------------------------------------------- writing

def _cell(value):
    return json.dumps(value, ensure_ascii=False) if isinstance(value, (dict, list)) else value


def write_csv(rows: list[Row], delimiter: str = ',') -> bytes:
    out = io.StringIO(newline='')
    columns = all_columns(rows)
    writer = csv.writer(out, delimiter=delimiter)
    writer.writerow(columns)
    writer.writerows(['' if row.get(name) is None else _cell(row.get(name)) for name in columns] for row in rows)
    return ('\ufeff' + out.getvalue()).encode('utf-8')  # the mark lets Excel show umlauts correctly


def write_xlsx(rows: list[Row]) -> bytes:
    columns = all_columns(rows)
    if len(rows) >= EXCEL_MAX_ROWS or len(columns) > EXCEL_MAX_COLUMNS:
        raise TableError('The result is too large for Excel. Choose CSV instead.')
    book = Workbook(write_only=True)
    sheet = book.create_sheet('Data')
    sheet.freeze_panes = 'A2'
    for position, name in enumerate(columns, 1):
        longest = max([len(str(name)), *(len(str(row.get(name) or '')) for row in rows[:200])])
        sheet.column_dimensions[get_column_letter(position)].width = min(60, max(9, longest + 2))

    def text_cell(value: str, bold: bool = False) -> WriteOnlyCell:
        cell = WriteOnlyCell(sheet)
        cell.value = ILLEGAL_XLSX.sub('', value)[:EXCEL_MAX_TEXT]
        cell.data_type = 's'  # never run text such as "=1+1" as a formula
        if bold:
            cell.font = Font(bold=True)
        return cell

    sheet.append([text_cell(str(name), True) for name in columns])
    for row in rows:
        line = []
        for name in columns:
            value = _cell(row.get(name))
            if isinstance(value, int) and not isinstance(value, bool) and abs(value) >= 10 ** 15:
                value = str(value)  # Excel would round long numbers such as order IDs
            line.append(text_cell(value) if isinstance(value, str) else value)
        sheet.append(line)
    out = io.BytesIO()
    book.save(out)
    return out.getvalue()


def write_json(rows: list[Row]) -> bytes:
    return json.dumps(rows, ensure_ascii=False, indent=1).encode()


def write_jsonl(rows: list[Row]) -> bytes:
    return '\n'.join(json.dumps(row, ensure_ascii=False) for row in rows).encode()


WRITERS = {
    'csv': (write_csv, 'text/csv; charset=utf-8'),
    'xlsx': (write_xlsx, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'),
    'json': (write_json, 'application/json; charset=utf-8'),
    'jsonl': (write_jsonl, 'application/x-ndjson; charset=utf-8'),
}
