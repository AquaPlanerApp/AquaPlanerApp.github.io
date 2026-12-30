FROM python:3.13-slim-bookworm

RUN apt-get update \
 && apt-get install -y --no-install-recommends tesseract-ocr tesseract-ocr-osd \
    tesseract-ocr-eng tesseract-ocr-deu tesseract-ocr-fra tesseract-ocr-spa tesseract-ocr-ita \
    tesseract-ocr-por tesseract-ocr-nld tesseract-ocr-pol tesseract-ocr-ces tesseract-ocr-tur \
    tesseract-ocr-ukr tesseract-ocr-rus tesseract-ocr-ara tesseract-ocr-hin \
    tesseract-ocr-chi-sim tesseract-ocr-chi-tra tesseract-ocr-jpn tesseract-ocr-kor \
 && rm -rf /var/lib/apt/lists/*

RUN useradd --create-home app
WORKDIR /home/app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY --chown=app:app . ./
RUN python -m compileall -q src
USER app
CMD ["python", "-m", "src"]
