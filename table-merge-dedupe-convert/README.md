## What does this Actor do?

It **combines CSV, Excel and JSON files, Google Sheets and Apify datasets into one clean table**. On the way it can remove duplicates, filter, sort and rename columns. You get Excel, CSV, JSON or JSON Lines.

## What you can do with it

- **Merge the results of several scraping runs** and remove duplicate leads or products
- **Clean contact lists** so that every email appears only once
- **Convert files**: JSON to Excel, Excel to CSV, CSV to JSON
- **Combine exports from different tools**, even if one says `E-Mail` and the other `email`

## Why the result is reliable

- **Leading zeros stay.** The postcode `01067` does not turn into `1067`.
- **Long numbers stay exact.** Excel files keep order numbers with more than 15 digits.
- **German and English numbers** such as `1.234,50` and `1,234.50` are sorted and filtered correctly.
- **Special characters stay.** The text encoding and the delimiter are found automatically.
- **Formulas from foreign data are not run.** A cell with `=1+1` stays plain text in the Excel file.

## How to use it

1. Add file links, upload files or choose Apify datasets. ZIP and GZ archives work too.
2. Enter the columns for duplicates, for example `email`. Leave the field empty to compare whole rows.
3. Choose the output format and click **Start**.

## Input example

```json
{
  "fileUrls": ["https://example.com/leads-january.csv", "https://example.com/leads-february.xlsx"],
  "dedupeColumns": ["email"],
  "keep": "combine",
  "filters": [{ "column": "country", "operator": "equals", "value": "Germany" }],
  "sortBy": "company",
  "outputFormats": ["xlsx", "csv"]
}
```

`keep: combine` keeps the first row and fills its empty cells from the duplicates.

## Output

- **Dataset**: one row per record
- **Files**: `result.xlsx`, `result.csv`, `result.json` or `result.jsonl` in the key-value store
- **SUMMARY**: how many rows were read, removed and written, plus links to the files

```json
{
  "rowsRead": 5200,
  "emptyRowsRemoved": 14,
  "rowsFilteredOut": 0,
  "duplicatesRemoved": 1186,
  "rowsWritten": 4000
}
```

## Filters

Every filter has a `column`, an `operator` and usually a `value`. A row has to match all filters.

`equals`, `notEquals`, `contains`, `notContains`, `startsWith`, `endsWith`, `matches` (regular expression), `greaterThan`, `lessThan`, `atLeast`, `atMost`, `isEmpty`, `isNotEmpty`

## How much does it cost?

| Event | Price |
| --- | --- |
| Source processed (file or dataset) | $0.003 |
| Row written | $0.0001 |

Two files that result in 4,000 rows cost $0.406. You do not pay for rows that are removed. You can set a spending limit for every run.

## Limits

- Up to 1,000,000 rows in total and 500 MB per file. Choose more memory for very large files.
- Old `.xls` files are not supported. Save them as `.xlsx` first.
- Google Sheets must be shared with everyone who has the link.

## FAQ

**Are my datasets changed?** No. They are only read.

**Which rows count as duplicates?** Rows with the same values in the chosen columns. Upper and lower case and extra spaces are ignored. Rows with an empty value in these columns are kept.

**Something is missing or wrong?** Open an issue in the **Issues** tab. Please add the run link.
