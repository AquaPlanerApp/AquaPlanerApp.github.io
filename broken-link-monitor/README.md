## What does Broken Link Checker do?

It **reads your website and checks every link, image and file**. You see what is broken, on which page it is, and what you should do. Run it every week and it shows you **only what is new**.

## What it finds

| Problem | Meaning |
| --- | --- |
| `not-found` | The page or image is gone (404 or 410) |
| `soft-404` | The page loads, but says that nothing was found |
| `redirect-to-home` | The old page now leads to the home page |
| `missing-anchor` | The section in a link such as `/page#prices` does not exist |
| `dns-error`, `ssl-error`, `connection-error` | Domain gone, bad certificate or no connection |
| `server-error`, `timeout` | The server fails or is too slow, even after new tries |
| `redirect`, `insecure-link` | The link works, but points to an old address |
| `redirect-loop` | The address redirects in a circle |
| `blocked` | The site blocks automatic checks. Please look by hand |

## Few false alarms

Many checkers report every site that blocks robots as broken. This one confirms each bad answer with a second, normal request, tries again after server errors, and lists blocked sites separately as **check by hand**.

## How to use it

1. Enter your website.
2. Set the maximum number of pages and links.
3. Click **Start** and open the **Report**. You can send it to a customer or colleague.

For regular checks, save the settings as a task and add a schedule. `isNew` marks new problems, and the summary lists the fixed ones.

You can also check **all pages in a sitemap** or **your own list of addresses**.

## Input example

```json
{
  "startUrls": [{ "url": "https://example.com" }],
  "maxPages": 200,
  "maxLinks": 5000,
  "ignorePatterns": ["linkedin.com", "/tag/*"]
}
```

## Output example

```json
{
  "url": "https://example.com/old-offer",
  "status": "problem",
  "problem": "not-found",
  "severity": "high",
  "statusCode": 404,
  "foundOn": "https://example.com/blog/spring",
  "linkText": "our spring offer",
  "pagesWithLink": 3,
  "isNew": true,
  "advice": "The page is gone. Remove the link or point it to a new address."
}
```

You also get `REPORT.html` and a `SUMMARY` with all numbers.

## How much does it cost?

**$0.0004 per checked link**, so 1,000 links cost $0.40. A link that appears on many pages is only checked and paid once. Anchor checks are free. "Maximum links" limits the price.

## Limits

- Links that only appear after JavaScript runs are not found.
- The Actor respects robots.txt. You can switch that off for your own website.
- It sends only a few requests per website at the same time, so large websites take a while.

## FAQ

**Why is a working link marked as blocked?** Some sites, such as social networks, refuse automatic requests. The link probably works.

**Can it check pages behind a login?** No.

**Something is missing or wrong?** Open an issue in the **Issues** tab. Please add the run link.
