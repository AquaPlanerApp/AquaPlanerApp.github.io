## What does PDF & Scan to Text do?

This Actor turns **PDFs, scans and photos into clean text, Markdown and tables**. Add links or upload files and start.

It looks at every page on its own. Pages with real text are read directly, which is exact and cheap. Only scanned pages go through text recognition (OCR). You do not have to know in advance which files are scans.

## What you can do with it

- **Prepare documents for AI**: Markdown with headings and lists, plus chunks with page numbers for a vector database (RAG)
- **Read scanned invoices, letters and contracts** in 18 languages
- **Get tables out of PDFs** as rows
- **Search or archive** large numbers of documents
- **Read text from photos and screenshots**

## How to use it

1. Add file links or upload files. PDF, PNG, JPG, TIFF, WebP, BMP and GIF work. Public share links from Google Drive, Dropbox and GitHub work too.
2. If your files are scans, choose the languages that occur in them.
3. Click **Start** and download the result as JSON, CSV or Excel.

## Input example

```json
{
  "fileUrls": ["https://example.com/contract.pdf", "https://example.com/scan.jpg"],
  "ocrLanguages": ["eng", "deu"],
  "extractTables": true,
  "chunkSize": 1500,
  "chunkOverlap": 150
}
```

## Output example

```json
{
  "url": "https://example.com/contract.pdf",
  "fileName": "contract.pdf",
  "status": "ok",
  "pageCount": 12,
  "pagesRead": 12,
  "ocrPages": 3,
  "ocrConfidence": 94.2,
  "wordCount": 4210,
  "text": "Service agreement ...",
  "markdown": "# Service agreement ...",
  "tables": [{ "page": 4, "rows": [["Item", "Price"], ["Setup", "250.00"]], "markdown": "| Item | Price | ..." }],
  "chunks": [{ "index": 0, "page": 1, "text": "# Service agreement ..." }]
}
```

Choose **One result row per: Page** if you want every page as its own row.

## How much does it cost?

You pay for documents and pages, not for computing time.

| Event | Price |
| --- | --- |
| Document processed | $0.002 |
| Page with real text | $0.0004 |
| Scanned page read with OCR | $0.006 |

A PDF with 10 text pages costs $0.006. A scan with 10 pages costs $0.062. Files that cannot be read cost nothing. You can set a spending limit for every run, and the Actor stops there.

## Tips for good OCR results

- Choose only the languages that really occur in the file.
- Pages that lie on their side or upside down are turned automatically.
- `ocrConfidence` tells you how sure the recognition is. Check pages below about 70 by hand.

## Limits

- Handwriting is not read reliably.
- Tables need visible lines and real text. Tables in scans are returned as normal text.
- Files can have up to 300 MB and 5,000 pages.

## FAQ

**Can it read password-protected PDFs?** Yes, if you enter the password. It is stored encrypted.

**What happens to my files?** They are processed inside your own Apify run. This Actor sends them to no other service.

**A file failed. Why?** The `error` field says what happened, for example that the link needs a login.

**Something is missing or wrong?** Open an issue in the **Issues** tab. Please add the run link.
