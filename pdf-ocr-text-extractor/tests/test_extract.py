import io

import pytest
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.pdfencrypt import StandardEncryption
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Table, TableStyle

from src import extract as ex
from src.fetch import to_direct_url

BODY = ('Die Prüfung der Geräte erfolgt jährlich. Größere Mängel müssen sofort gemeldet werden, '
        'damit die Straßenverkehrsbehörde rechtzeitig reagieren kann.')
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'


def make_pdf(encrypt=None):
    out, styles = io.BytesIO(), getSampleStyleSheet()
    doc = SimpleDocTemplate(out, pagesize=A4, encrypt=encrypt)
    table = Table([['Artikel', 'Preis'], ['Schlüssel', '4,50'], ['Tür', '120,00']])
    table.setStyle(TableStyle([('GRID', (0, 0), (-1, -1), 1, colors.black)]))
    doc.build([Paragraph('Prüfbericht 2026', styles['Title']), Paragraph(BODY, styles['BodyText']),
               Paragraph('Einzelheiten', styles['Heading2']), Paragraph(BODY, styles['BodyText']), table,
               PageBreak(), Paragraph('Zweite Seite mit etwas Text darauf.', styles['BodyText'])])
    return out.getvalue()


def make_scan(rotate=0):
    image = Image.new('RGB', (1654, 2339), 'white')
    draw, font = ImageDraw.Draw(image), ImageFont.truetype(FONT, 34)
    words, line, y = (BODY + ' ' + BODY + ' ' + BODY).split(), '', 200
    for word in words:
        if draw.textlength(line + ' ' + word, font) > 1200:
            draw.text((200, y), line, 'black', font)
            line, y = '', y + 60
        line = (line + ' ' + word).strip()
    draw.text((200, y), line, 'black', font)
    return image.rotate(rotate, expand=True)


def test_native_text_markdown_and_tables():
    pdf = ex.PdfFile(make_pdf())
    page = pdf.native_page(0, True)
    assert 'Straßenverkehrsbehörde' in page.text and 'Größere Mängel' in page.text
    assert '# Prüfbericht 2026' in page.markdown and '## Einzelheiten' in page.markdown
    assert not pdf.needs_ocr(0, page.text)
    assert pdf.tables(0) == [[['Artikel', 'Preis'], ['Schlüssel', '4,50'], ['Tür', '120,00']]]
    assert len(pdf) == 2


@pytest.mark.parametrize('angle', [0, 90, 180, 270])
def test_scan_is_found_and_read(angle):
    out = io.BytesIO()
    make_scan(angle).save(out, 'PDF', resolution=200)
    pdf = ex.PdfFile(out.getvalue())
    page = pdf.native_page(0, True)
    assert pdf.needs_ocr(0, page.text)
    text, confidence = ex.ocr_image(pdf.render(0), 'deu')
    assert 'Straßenverkehrsbehörde' in text and 'Größere Mängel' in text
    assert confidence > 85


def test_transparent_screenshot():
    image = Image.new('RGBA', (500, 80), (0, 0, 0, 0))
    ImageDraw.Draw(image).text((10, 20), 'Order number 48213', 'black', ImageFont.truetype(FONT, 26))
    assert '48213' in ex.ocr_image(image, 'eng')[0]


def test_passwords():
    data = make_pdf(StandardEncryption('geheim', canPrint=1))
    with pytest.raises(ex.ExtractError, match='password'):
        ex.PdfFile(data)
    assert 'Prüfbericht' in ex.PdfFile(data, 'geheim').native_page(0, False).text


def test_bad_files():
    for data, message in ((b'<!DOCTYPE html><html>', 'web page'), (b'hello', 'Unsupported')):
        with pytest.raises(ex.ExtractError, match=message):
            ex.detect_kind(data)
    with pytest.raises(ex.ExtractError, match='damaged'):
        ex.PdfFile(b'%PDF-1.4 broken')


def test_tiff_pages():
    out = io.BytesIO()
    make_scan().save(out, 'TIFF', save_all=True, append_images=[make_scan()] * 2)
    assert ex.detect_kind(out.getvalue()) == 'image'
    assert ex.image_page_count(out.getvalue()) == 3
    assert len(list(ex.image_frames(out.getvalue(), 2))) == 2


def test_hyphens():
    assert ex.clean_text('Daten-\nbank und E-\nMail') == 'Datenbank und E-\nMail'


def test_chunks_cover_text():
    text = ' '.join(f'Satz Nummer {i}.' for i in range(400))
    chunks = ex.make_chunks([ex.Page(3, text)], 500, 0)
    assert ' '.join(chunk['text'] for chunk in chunks) == text
    assert all(len(chunk['text']) <= 500 and chunk['page'] == 3 for chunk in chunks)
    assert len(ex.make_chunks([ex.Page(1, text)], 500, 100)) > len(chunks)
    assert ex.make_chunks([ex.Page(1, 'x' * 3000)], 500, 100)


@pytest.mark.parametrize(('given', 'expected'), [
    ('https://www.dropbox.com/s/abc/a.pdf?dl=0', 'https://www.dropbox.com/s/abc/a.pdf?dl=1'),
    ('https://drive.google.com/file/d/1AbC/view?usp=sharing', 'https://drive.google.com/uc?export=download&id=1AbC'),
    ('https://github.com/a/b/blob/main/c.pdf', 'https://raw.githubusercontent.com/a/b/main/c.pdf'),
    ('example.com/a.pdf', 'https://example.com/a.pdf'),
])
def test_share_links(given, expected):
    assert to_direct_url(given) == expected
