# Bryce Evans — HTML Resume

A static, build-free resume. Edit the HTML, CSS, and JavaScript directly; no package
manager, generated content, or framework is required.

## Preview locally

From the repository root, with Python 3 installed:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. Stop the server with Ctrl+C. You can also open
`index.html` directly, but use an HTTP preview to check deployment paths.

## Where to edit

| File | Responsibility |
| --- | --- |
| `index.html` | Resume content, links, metadata, and the manually maintained “Updated” date |
| `assets/resume.css` | Typography, layout, mobile adjustments, and print styles |
| `assets/contact.js` | Obfuscated phone/email values and contact reveal behavior |
| `assets/print.js` | Suggested PDF filename through the document title during printing |
| `assets/fonts/` | Local fonts |
| `assets/images/` | Decorative images |

Keep resume content in HTML and styles in the single, sectioned stylesheet. Use
Git history for retired layouts rather than keeping duplicate templates.

Use a named section for each resume category and a heading for each entry. Keep
lists outside paragraphs, use `<time datetime="…">` for dates, and preserve the
single `<main>` landmark and document language when editing the structure.
The section grid stacks on narrow screens; entry headings and dates can wrap
without overlapping. `.no-print` content remains visible on screen and is omitted
only from the PDF.

### Update contact details

Contact values use XOR obfuscation to discourage basic text scrapers. This is not
secrecy or encryption that protects against a determined scraper: the values,
key, and decoder are public. Printing reveals both values.

On the local preview, open the browser console and run `encryptText("new value",
"k3y")`. Copy the returned array into `encryptedPhone` or `encryptedEmail` in
`assets/contact.js`. Use a US phone number in `123.456.7890` format; the link adds
country code `+1`. Reload and verify both the visible value and its `tel:` or
`mailto:` destination. Do not save real contact values in the example above.

## Export a PDF

1. Open the local preview and wait for fonts to load.
2. Print to PDF using Letter paper, portrait orientation, and 100% scale.
3. Disable the browser's headers and footers; enable background graphics to keep
   the colored section headings. The stylesheet specifies 0.35-inch page margins;
   use those margins rather than the browser's larger custom margins.
4. Check the preview before saving. The target is one complete page, including
   publications, all four patents, contact details, and the “Updated” date.
5. Save as `bryce-evans-cv.pdf`. The print script suggests this filename via the
   document title; the browser controls whether it honors that suggestion.

Do not hide overflowing content to force one page. If content grows, adjust the
layout deliberately or allow another page. Keep generated PDFs outside the repo.

## Publishing

The repository remote is <https://github.com/bryce-evans/HTML-Resume>. The page
metadata points to <https://bryce.me>, but this repository does not include a
hosting configuration or automated deployment workflow. Do not assume a push
updates the live site.

Publish `index.html` and the complete `assets/` directory together to the chosen
static host. Preserve their relative paths; the same files work at a domain root
or under a subpath. No build command is needed. Update the page metadata if the
public URL changes.

## Before publishing

- Check the desktop layout and narrow screens (320 px and 375 px): no clipped
  text, overlapping headings/dates, or horizontal scrolling.
- Reach contact controls with the keyboard and check mouse/touch behavior.
- Verify the phone/email destinations without accidentally calling or sending.
- Export a PDF and check page count, all content, and selectable text.
- Confirm the tab title is restored after printing or cancelling print.
- Check fonts and images when served under a subpath, not just at the domain root.
- Review content, links, metadata, and the manually maintained update date.
