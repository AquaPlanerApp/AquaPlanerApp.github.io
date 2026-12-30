"""PDF and image text extraction. No network and no Apify code in here."""
from __future__ import annotations

import csv
import io
import os
import re
import statistics
import subprocess
from dataclasses import dataclass, field

import pdfplumber
import pypdfium2 as pdfium
from PIL import Image, ImageOps, ImageSequence

Image.MAX_IMAGE_PIXELS = 200_000_000
OCR_DPI = 300
MAX_RENDER_PIXELS = 40_000_000
BULLETS = '•●▪■‣◦–∙·'
SUPPORTED_IMAGES = {'PNG', 'JPEG', 'TIFF', 'WEBP', 'BMP', 'GIF', 'MPO'}


class ExtractError(Exception):
    """A file problem that is worth showing to the user as is."""


@dataclass
class Page:
    number: int
    text: str = ''
    markdown: str = ''
    method: str = 'text'  # text, ocr or empty
    confidence: float | None = None
    tables: list = field(default_factory=list)
    warning: str | None = None


def detect_kind(data: bytes) -> str:
    if b'%PDF-' in data[:1024]:
        return 'pdf'
    try:
        with Image.open(io.BytesIO(data)) as image:
            if image.format in SUPPORTED_IMAGES:
                return 'image'
    except Exception:  # noqa: BLE001 - Pillow raises many types for bad data
        pass
    head = data[:512].lstrip().lower()
    if head.startswith((b'<!doctype html', b'<html')):
        raise ExtractError('The link returned a web page, not a file. It may need a login or a direct link.')
    raise ExtractError('Unsupported file type. Use PDF, PNG, JPG, TIFF, WebP, BMP or GIF.')


def clean_text(text: str, join_hyphens: bool = True) -> str:
    text = text.replace('\r\n', '\n').replace('\r', '\n')
    # pdfium marks a line-end hyphen with U+FFFE (or U+0002)
    if join_hyphens:
        text = re.sub(r'[\ufffe\x02\u00ad]\n?', '', text)
        text = re.sub(r'(?<=[^\W\d_])[-‐]\n(?=[a-zà-öø-ÿ])', '', text)
    else:
        text = re.sub(r'[\ufffe\x02\u00ad]', '-', text)
    text = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]', '', text)
    text = text.replace('\u00a0', ' ')
    text = '\n'.join(re.sub(r'[ \t]+', ' ', line).strip() for line in text.split('\n'))
    return re.sub(r'\n{3,}', '\n\n', text).strip()


# ---------------------------------------------------------------- OCR

def _tesseract(png: bytes, languages: str, psm: int, timeout: int) -> str:
    env = {**os.environ, 'OMP_THREAD_LIMIT': '1'}
    try:
        done = subprocess.run(
            ['tesseract', 'stdin', 'stdout', '-l', languages, '--dpi', str(OCR_DPI), '--psm', str(psm), 'tsv'],
            input=png, capture_output=True, timeout=timeout, env=env, check=False,
        )
    except subprocess.TimeoutExpired as exc:
        raise ExtractError('Text recognition took too long on this page.') from exc
    if done.returncode:
        raise ExtractError('Text recognition failed on this page.')
    return done.stdout.decode('utf-8', 'replace')


def _parse_tsv(tsv: str) -> tuple[str, float | None]:
    lines: list[str] = []
    words: list[str] = []
    confidences: list[float] = []
    last_line = last_par = None
    for row in csv.DictReader(io.StringIO(tsv), delimiter='\t', quoting=csv.QUOTE_NONE):
        word = (row.get('text') or '').strip()
        if row.get('level') != '5' or not word:
            continue
        line = (row['block_num'], row['par_num'], row['line_num'])
        if line != last_line and words:
            lines.append(' '.join(words))
            words = []
        if last_par is not None and line[:2] != last_par:
            lines.append('')
        last_line, last_par = line, line[:2]
        words.append(word)
        confidences.append(float(row['conf']))
    if words:
        lines.append(' '.join(words))
    return '\n'.join(lines), round(statistics.fmean(confidences), 1) if confidences else None


def ocr_image(image: Image.Image, languages: str = 'eng', timeout: int = 120) -> tuple[str, float | None]:
    image = ImageOps.exif_transpose(image)
    if image.mode in ('RGBA', 'LA', 'P'):
        rgba = image.convert('RGBA')
        flat = Image.new('RGB', rgba.size, 'white')
        flat.paste(rgba, mask=rgba.getchannel('A'))
        image = flat
    image = image.convert('L')
    longest = max(image.size)
    if longest < 1800:  # small photos and screenshots read far better when enlarged
        factor = min(3.0, 2400 / max(longest, 1))
        image = image.resize((max(1, round(image.width * factor)), max(1, round(image.height * factor))),
                             Image.Resampling.LANCZOS)
    if image.width * image.height > MAX_RENDER_PIXELS:
        factor = (MAX_RENDER_PIXELS / (image.width * image.height)) ** 0.5
        image = image.resize((int(image.width * factor), int(image.height * factor)), Image.Resampling.LANCZOS)
    buffer = io.BytesIO()
    image.save(buffer, 'PNG', compress_level=1)
    # psm 1 also corrects rotated pages, but needs enough text to judge the rotation
    text, confidence = _parse_tsv(_tesseract(buffer.getvalue(), languages, 1, timeout))
    if len(text) < 12:
        other, other_confidence = _parse_tsv(_tesseract(buffer.getvalue(), languages, 6, timeout))
        if len(other) > len(text) and (other_confidence or 0) >= 50:
            text, confidence = other, other_confidence
    return text, confidence


def image_frames(data: bytes, max_pages: int):
    with Image.open(io.BytesIO(data)) as image:
        multi = image.format == 'TIFF'
        for index, frame in enumerate(ImageSequence.Iterator(image) if multi else [image]):
            if index >= max_pages:
                return
            yield frame.copy()


def image_page_count(data: bytes) -> int:
    with Image.open(io.BytesIO(data)) as image:
        return getattr(image, 'n_frames', 1) if image.format == 'TIFF' else 1


# ---------------------------------------------------------------- PDF

def table_to_markdown(rows: list[list[str]]) -> str:
    def cell(value: str) -> str:
        return value.replace('|', '\\|').replace('\n', ' ')
    head, *body = rows
    out = ['| ' + ' | '.join(map(cell, head)) + ' |', '|' + ' --- |' * len(head)]
    out += ['| ' + ' | '.join(map(cell, row)) + ' |' for row in body]
    return '\n'.join(out)


def to_markdown(lines: list[tuple[str, float]], body_size: float) -> str:
    """Build Markdown from (text, font height) lines: headings, lists and joined paragraphs."""
    out: list[str] = []
    paragraph: list[str] = []
    heading_size: float | None = None  # set while the previous line was a heading

    def flush() -> None:
        if paragraph:
            out.append(clean_text('\n'.join(paragraph)).replace('\n', ' '))
            paragraph.clear()

    for text, size in lines:
        text = text.strip()
        if not text:
            flush()
            continue
        ratio = size / body_size if body_size else 1
        is_list = re.match(rf'^(?:[{BULLETS}]\s*|[-*]\s+)(?=\S)', text)
        if ratio >= 1.15 and len(text) <= 160 and re.search(r'[^\W\d_]', text):
            flush()
            level = 1 if ratio >= 1.6 else 2 if ratio >= 1.3 else 3
            if out and heading_size == round(size, 1):
                out[-1] += ' ' + text
            else:
                out.append('#' * level + ' ' + text)
            heading_size = round(size, 1)
            continue
        heading_size = None
        if is_list:
            flush()
            paragraph.append('- ' + text[is_list.end():])
        elif re.match(r'^\d{1,2}[.)]\s+\S', text):
            flush()
            paragraph.append(text)
        else:
            paragraph.append(text)
            if re.search(r'[.!?:]$', text) and len(text) < 45:
                flush()
    flush()
    return '\n\n'.join(part for part in out if part)


class PdfFile:
    """Thin wrapper. PDFium is not thread safe, so use one object from one thread at a time."""

    def __init__(self, data: bytes, password: str | None = None) -> None:
        self._data, self._password = data, password
        try:
            self._doc = pdfium.PdfDocument(data, password=password or None)
        except pdfium.PdfiumError as exc:
            if 'password' in str(exc).lower():
                raise ExtractError('The PDF is password protected. Add the right password in the input.') from exc
            raise ExtractError('The PDF is damaged and cannot be opened.') from exc
        self._plumber = None

    def __len__(self) -> int:
        return len(self._doc)

    @property
    def metadata(self) -> dict:
        try:
            raw = self._doc.get_metadata_dict(skip_empty=True)
        except Exception:  # noqa: BLE001
            return {}
        return {key[0].lower() + key[1:]: value for key, value in raw.items()}

    def _lines(self, textpage) -> list[tuple[str, float]]:
        lines: list[tuple[str, float]] = []
        index = 0
        for raw in textpage.get_text_range().split('\n'):
            line = raw.rstrip('\r')
            heights = []
            for offset, char in enumerate(line[:60]):
                if char.isalnum() and index + offset < textpage.count_chars():
                    _, bottom, _, top = textpage.get_charbox(index + offset, loose=True)
                    heights.append(top - bottom)
            lines.append((line, statistics.median(heights) if heights else 0.0))
            index += len(raw) + 1
        return lines

    def native_page(self, index: int, want_markdown: bool, join_hyphens: bool = True) -> Page:
        page = self._doc[index]
        try:
            textpage = page.get_textpage()
            try:
                raw = textpage.get_text_range()
                result = Page(index + 1, clean_text(raw, join_hyphens))
                if want_markdown and result.text:
                    lines = self._lines(textpage)
                    sizes = [round(size, 1) for text, size in lines for _ in range(len(text)) if size]
                    result.markdown = to_markdown(lines, statistics.mode(sizes) if sizes else 0)
                return result
            finally:
                textpage.close()
        finally:
            page.close()

    def needs_ocr(self, index: int, text: str) -> bool:
        """True for scans and for pages whose text layer is unreadable."""
        solid = re.sub(r'\s', '', text)
        if len(solid) >= 25:
            bad = sum(1 for char in solid if char == '\ufffd' or '\ue000' <= char <= '\uf8ff')
            return bad / len(solid) > 0.2
        page = self._doc[index]
        try:
            area = page.get_width() * page.get_height() or 1
            for item in page.get_objects(max_depth=4):
                if item.type == pdfium.raw.FPDF_PAGEOBJ_IMAGE:
                    left, bottom, right, top = item.get_bounds()
                    if abs((right - left) * (top - bottom)) / area > 0.25:
                        return True
                elif item.type == pdfium.raw.FPDF_PAGEOBJ_PATH and not solid:
                    return True  # text converted to outlines
            return False
        finally:
            page.close()

    def render(self, index: int) -> Image.Image:
        page = self._doc[index]
        try:
            scale = OCR_DPI / 72
            pixels = page.get_width() * page.get_height() * scale * scale
            if pixels > MAX_RENDER_PIXELS:
                scale *= (MAX_RENDER_PIXELS / pixels) ** 0.5
            return page.render(scale=scale, grayscale=True).to_pil().copy()
        finally:
            page.close()

    def tables(self, index: int) -> list[list[list[str]]]:
        if self._plumber is None:
            self._plumber = pdfplumber.open(io.BytesIO(self._data), password=self._password or '')
        page = self._plumber.pages[index]
        found = []
        for table in page.extract_tables():
            rows = [[clean_text(cell or '') for cell in row] for row in table]
            rows = [row for row in rows if any(row)]
            cells = [cell for row in rows for cell in row]
            # drawings and form boxes often look like tables, but are almost empty
            if len(rows) >= 2 and len(rows[0]) >= 2 and sum(map(bool, cells)) >= 0.3 * len(cells):
                found.append(rows)
        page.close()
        return found

    def close(self) -> None:
        if self._plumber is not None:
            self._plumber.close()
        self._doc.close()


# ---------------------------------------------------------------- chunks

def make_chunks(pages: list[Page], size: int, overlap: int) -> list[dict]:
    """Split text at paragraph or sentence ends and keep the page number of every chunk."""
    chunks: list[dict] = []
    for page in pages:
        text = page.markdown or page.text
        start = 0
        while start < len(text):
            end = min(start + size, len(text))
            if end < len(text):
                window = text[start:end]
                for pattern in ('\n\n', '\n', '. ', ' '):
                    cut = window.rfind(pattern)
                    if cut > size * 0.5:
                        end = start + cut + len(pattern)
                        break
            piece = text[start:end].strip()
            if piece:
                chunks.append({'index': len(chunks), 'page': page.number, 'text': piece})
            if end >= len(text):
                break
            following = max(end - overlap, start + 1)
            space = text.find(' ', following, end)
            start = space + 1 if overlap and space != -1 else end if not overlap else following
    return chunks
