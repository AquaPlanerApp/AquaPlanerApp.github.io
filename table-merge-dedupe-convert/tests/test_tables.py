import gzip
import io
import json
import zipfile

import pytest
from openpyxl import Workbook, load_workbook

from src import tables as tb
from src.fetch import to_direct_url


def run(rows, **options):
    return tb.transform(rows, options)


def test_german_csv_keeps_zeros_and_umlauts():
    data = 'PLZ;Ort;Preis\r\n01067;Dresden;"1.234,50"\r\n80331;München;5\r\n'.encode('cp1252')
    assert tb.read_any(data, 'a.csv') == [
        {'PLZ': '01067', 'Ort': 'Dresden', 'Preis': '1.234,50'}, {'PLZ': '80331', 'Ort': 'München', 'Preis': '5'}]


@pytest.mark.parametrize('delimiter', [',', ';', '\t', '|'])
def test_delimiters_with_traps(delimiter):
    text = delimiter.join(['name', 'note', 'n']) + '\n' + delimiter.join(['A', '"x, y; z | q\nnew line"', '1']) + '\n'
    assert tb.read_any(text.encode(), 'a.csv') == [{'name': 'A', 'note': 'x, y; z | q\nnew line', 'n': '1'}]


def test_uneven_and_duplicate_headers():
    rows = tb.read_csv(b'\n\na,a,,\n1,2,3\n4\n,,\n5,6,7,8,9\n')
    assert rows[0] == {'a': '1', 'a_2': '2', 'column_3': '3'}
    assert rows[1]['a'] == '4' and len(rows) == 3
    assert list(rows[2].values()) == ['5', '6', '7', '8', '9']


def test_excel_round_trip_is_safe():
    rows = [{'id': 12345678901234567890, 'zip': '01067', 'text': '=1+1', 'n': 3.5, 'ok': True, 'bad': 'a\x00b', 'list': [1]}]
    sheet = load_workbook(io.BytesIO(tb.write_xlsx(rows))).active
    values = [cell.value for cell in sheet[2]]
    assert values == ['12345678901234567890', '01067', '=1+1', 3.5, True, 'ab', '[1]']
    assert sheet['C2'].data_type == 's'


def test_excel_sheets():
    book = Workbook()
    book.active.title = 'Eins'
    book.active.append(['a']); book.active.append([1])
    other = book.create_sheet('Zwei'); other.append(['a']); other.append([2.0])
    out = io.BytesIO(); book.save(out)
    assert tb.read_any(out.getvalue(), 'x.xlsx') == [{'a': 1, '_sheet': 'Eins'}, {'a': 2, '_sheet': 'Zwei'}]
    assert tb.read_any(out.getvalue(), 'x.xlsx', sheet='zwei') == [{'a': 2}]
    with pytest.raises(tb.TableError, match='Found: Eins, Zwei'):
        tb.read_any(out.getvalue(), 'x.xlsx', sheet='Drei')


def test_json_forms_and_archives():
    assert tb.read_any(b'{"a":1}\n{"a":2}', 'a.jsonl') == [{'a': 1}, {'a': 2}]
    assert tb.read_any(b'{"total":1,"items":[{"a":1}]}', 'a.json') == [{'a': 1}]
    assert tb.read_any(gzip.compress(b'a,b\n1,2'), 'a.csv.gz') == [{'a': '1', 'b': '2'}]
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w') as archive:
        archive.writestr('1.csv', 'a\n1'); archive.writestr('2.json', '[{"a":2}]'); archive.writestr('x.png', 'x')
    assert tb.read_any(out.getvalue(), 'a.zip') == [{'a': '1'}, {'a': 2}]


@pytest.mark.parametrize(('data', 'message'), [
    (b'', 'empty'), (b'<!DOCTYPE html>', 'web page'), (b'PK\x03\x04broken', None), (b'\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1', 'xls')])
def test_bad_files(data, message):
    with pytest.raises(Exception, match=message):
        tb.read_any(data, 'a')


def test_dedupe_modes():
    rows = [{'mail': 'A@x.de ', 'name': '', 'tel': '1'}, {'mail': 'a@X.de', 'name': 'Anna', 'tel': ''},
            {'mail': '', 'name': 'Ohne'}, {'mail': None, 'name': 'Ohne 2'}]
    first, stats = run(rows, dedupeColumns=['mail'])
    assert [r['name'] for r in first] == ['', 'Ohne', 'Ohne 2'] and stats['duplicatesRemoved'] == 1
    assert run(rows, dedupeColumns=['mail'], keep='last')[0][0]['name'] == 'Anna'
    assert run(rows, dedupeColumns=['mail'], keep='combine')[0][0] == {'mail': 'A@x.de', 'name': 'Anna', 'tel': '1'}
    assert len(run([{'a': 1}, {'a': '1'}, {'a': 1.0, '_source': 'b'}])[0]) == 1
    assert len(run([{'a': 1}, {'b': 1}])[0]) == 2


def test_column_names_are_matched():
    rows, _ = run([{'E-Mail': 'a', 'Name': 'x'}, {'e mail': 'b', 'NAME': 'y'}])
    assert rows == [{'E-Mail': 'a', 'Name': 'x'}, {'E-Mail': 'b', 'Name': 'y'}]
    both, _ = run([{'id': 1, 'ID': 2}])
    assert both == [{'id': 1, 'ID': 2}]


def test_filter_sort_columns():
    rows = [{'n': '1.234,50 €', 't': 'Haus'}, {'n': '99', 't': 'Baum'}, {'n': None, 't': 'haus boot'}, {'n': 1000, 't': 'x'}]
    assert [r['n'] for r in run(rows, sortBy='n')[0]] == ['99', 1000, '1.234,50 €', None]
    assert [r['n'] for r in run(rows, sortBy='n', sortDescending=True)[0]] == ['1.234,50 €', 1000, '99', None]
    assert len(run(rows, filters=[{'column': 'n', 'operator': 'greaterThan', 'value': '500'}])[0]) == 2
    assert len(run(rows, filters=[{'column': 't', 'operator': 'contains', 'value': 'haus'}])[0]) == 2
    assert run(rows, filters=[{'column': 'n', 'operator': 'isEmpty'}], keepColumns=['t'])[0] == [{'t': 'haus boot'}]
    with pytest.raises(tb.TableError, match='Available columns: n, t'):
        run(rows, dedupeColumns=['mail'])
    with pytest.raises(tb.TableError, match='operators'):
        run(rows, filters=[{'column': 'n', 'operator': 'foo'}])


def test_flatten_and_rename():
    rows, _ = run([{'a': {'b': {'c': 1}, 'd': []}}], renameColumns={'a.b.c': 'C'})
    assert rows == [{'C': 1, 'a.d': []}]


@pytest.mark.parametrize(('text', 'number'), [('1,234.5', '1234.5'), ('1.234,5', '1234.5'), ('0,5', '0.5'), ('1,234', '1234'),
                                               ('12,5', '12.5'), ('1.2.3', '123'), ('abc', None), ('2026-01-02', None), ('', None)])
def test_numbers(text, number):
    result = tb.to_number(text)
    assert (None if result is None else str(result)) == number


def test_writers():
    rows = [{'a': 'ü', 'b': None}, {'a': 'x;y', 'c': {'k': 1}}]
    text = tb.write_csv(rows, ';')
    assert text.startswith(b'\xef\xbb\xbf') and tb.read_csv(text)[1] == {'a': 'x;y', 'b': '', 'c': '{"k": 1}'}
    assert json.loads(tb.write_json(rows)) == rows
    assert len(tb.write_jsonl(rows).splitlines()) == 2


def test_google_sheet_link():
    assert to_direct_url('https://docs.google.com/spreadsheets/d/AbC/edit#gid=0').endswith('/AbC/export?format=xlsx')
