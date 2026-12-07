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
Fonts and decorative images are local; viewing and printing do not require
Google Fonts or another third-party service.

## Where to edit

| File | Responsibility |
| --- | --- |
| `index.html` | Resume content, links, metadata, and the manually maintained “Updated” date |
| `assets/resume.css` | Typography, layout, mobile adjustments, and print styles |
| `assets/contact.js` | Obfuscated phone/email reveal behavior and `?contact=false` LinkedIn replacement |
| `assets/education.js` | Optional GPA display through the `?gpa=true` URL flag |
| `assets/entrance.js` | Bounded font loading, stable fallback selection, and header-first entrance sequencing |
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
At screen widths up to 1120px, the header has a 52px top margin to leave room below
the Home link, which stays at the top. This conservative breakpoint allows the
960px column plus twice the Home link's 16px inset, 52px width, and 12px buffer.
The single-column layout still starts at 600px. Wider-screen and print header
spacing are unchanged.
The “Updated” date sits below the content, aligned to the right on screen and hidden in print.

Custom list bullets scale with the text and are centered on the first line using
line-height units, including wrapped entries and print styles.
Keep accomplishment bullets concise; check line wrapping in both desktop and
Letter-size print layouts after wording changes.

### Section entrance animation

The head preloads the three local font files. `assets/entrance.js` runs in the head
before the body is parsed; keep it synchronous so the initial loading state is set
before content can paint. After DOM readiness, it waits up to 1,200ms for fonts.
The header appears once fonts are available or that deadline expires. Unavailable
font families use Arial for the rest of the visit, preventing late font swaps.
The heading font also uses `font-display: swap` so text is readable without the script.

After the header has painted, a 120ms lead precedes the section wave. Education,
Skills, Experience, and Publications fade in from 16px below their resting
positions using one continuous overshoot curve, with no extra rebounds. Each
animation lasts 540ms; delays are 0, 75, 150, and 225ms, completing the wave in 765ms.
The animation runs once per page load, not on scroll. Tune font timeout and header
lead in `assets/entrance.js`; tune motion and stagger in `assets/resume.css`.

Reduced-motion users get the same header-first loading sequence without movement.
Print bypasses the loading visibility rules and animation, even while fonts are
pending. If JavaScript is disabled or the entrance script cannot load, content
stays visible with no entrance animation.

### Display query parameters

| Parameter | Behavior |
| --- | --- |
| `gpa=true` | Show M.Eng. GPA 4.0 and B.S. GPA 3.6. Absent or other values keep GPAs hidden. |
| `contact=false` | Replace phone/email controls with “LinkedIn @bryce-e”, linked to `https://www.linkedin.com/in/bryce-e/`. The website link remains visible. Absent or other values retain normal phone/email behavior. |

Combine the options as `?gpa=true&contact=false`, or append them with `&` to
existing query parameters. Values are case-sensitive; `gpa=true` replaces the old
`gpa=1` flag. Both options require JavaScript and apply to screen and print.
With `contact=false`, printing does not reveal phone or email.

These are display options, not privacy controls: GPAs remain in the HTML source,
and the publicly accessible contact script still contains the encoded contact values.

### Update contact details

Contact links and reveal buttons explicitly use bold text. The stylesheet and
GPA/contact script URLs in `index.html` include version queries; bump the relevant
query when publishing changes so browsers do not reuse stale CSS or display logic.

Contact values use XOR obfuscation to discourage basic text scrapers. This is not
secrecy or encryption that protects against a determined scraper: the values,
key, and decoder are public. Printing reveals both values unless `contact=false`.

Paste this authoring-only helper into the browser console; it is not shipped in
the page runtime:

```js
function encodeContact(text, key = 'k3y') {
    const codes = [];
    for (let i = 0; i < text.length; i++) {
        codes.push(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return codes;
}

encodeContact('123.456.7890');
```

Copy the returned array into `encodedPhone` or `encodedEmail` in
`assets/contact.js`. Use a US phone number in `123.456.7890` format; the link adds
country code `+1`. Reload and verify the visible value and its `tel:` or `mailto:`
destination. Do not save real contact values in this example.

Contact reveal requires JavaScript. Tab to “Show phone” or “Show email” and press
Enter or Space; focus transfers to the revealed link. A first tap reveals the
link without opening an app, and a second tap activates it. Hover-capable devices
also reveal on hover. Unless `contact=false`, printing reveals both contacts;
they stay revealed afterward.

## Export a PDF

1. Open the local preview and wait for fonts to load.
2. Print to PDF using Letter paper, portrait orientation, and 100% scale.
3. Disable the browser's headers and footers; enable background graphics to keep
   the colored section headings. The stylesheet specifies 0.35-inch page margins;
   use those margins rather than the browser's larger custom margins.
4. Check the preview before saving. The target is one complete page, including
   publications, all four patents, and contact details. The “Updated” date is omitted.
5. Save as `bryce-evans-cv.pdf`. The print script suggests this filename via the
   document title; the browser controls whether it honors that suggestion.

Do not hide overflowing content to force one page. If content grows, adjust the
layout deliberately or allow another page. Keep generated PDFs outside the repo.

Print spacing uses a 20px gap below the header and 14px gaps between the
Education/Skills, Experience, and Publications blocks. The “Updated” date is
screen-only. At 100% scale with the specified Letter margins, the resume fits
on one page with or without GPAs shown. Screen spacing and text sizes are unchanged.

## Asset provenance and licenses

| Asset | Source and redistribution status |
| --- | --- |
| `fonts/open-sans.woff2`, `fonts/open-sans-italic.woff2` | Derived from [Google Fonts' Open Sans sources](https://github.com/google/fonts/tree/main/ofl/opensans), copyright 2020 The Open Sans Project Authors. SIL Open Font License 1.1 permits modification, embedding, and redistribution under its conditions; retain [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt). |
| `fonts/zona-extrabold.otf` | Existing Zona Pro ExtraBold Demo, version 2.001, copyright 2014 Kostas Bartsokas. Introduced in commit `eabd0c0`. No license text or source download URL is recorded in the repo or font metadata; web embedding/redistribution permission is not established here. Retained unchanged. |
| `images/cube.webp` | Derived from the existing `images/cube.svg`, introduced in commit `0fef715`. Rendered at 942 × 842 pixels and encoded as WebP at quality 0.9, reducing 378,721 bytes to 22,668 bytes. Original SVG remains in Git history. No original source attribution or redistribution license was recorded. |
| `images/watercolor-paper-light-2.jpg` | Existing texture introduced in commit `2dec770`. Metadata records GIMP editing, but no source attribution or redistribution license. Retained unchanged. |
| Inline bullet SVG in `resume.css` | Existing custom bullet introduced with commit `2dec770`; editor metadata and invisible shapes removed while preserving the visible path. No separate license was recorded. |

Paths in the table are relative to `assets/`. Confirm the unrecorded permissions
before reusing these assets in another project; their presence in this repository
does not establish a redistribution license.

The Open Sans sources have Git blob IDs
`9db85693b027f3b05f6d77471d215f20707127c1` (upright) and
`6c2997999ce43d4ab5b377b712f2b10aca5e4bc1` (italic) in `google/fonts`.
One-off preparation used FontTools 4.69.1: subset to
`U+0000–024F,U+1E00–1EFF,U+2000–206F,U+20AC`, preserving name/license records;
then pin width to 100, restrict upright weight to 300–700, pin italic weight to
400, and save as WOFF2. These cover Latin text and common punctuation; add glyph
coverage if the resume gains other scripts. This is asset preparation, not a
required build step.

## Publishing

The repository remote is <https://github.com/bryce-evans/HTML-Resume>. The page
metadata points to <https://bryce.me>, but this repository does not include a
hosting configuration or automated deployment workflow. Do not assume a push
updates the live site.

Publish `index.html` and the complete `assets/` directory together to the chosen
static host. Preserve their relative paths; the same files work at a domain root
or under a subpath. No build command is needed. Update the page metadata if the
public URL changes.

### Optional Home link

The `.home-link` anchor in `index.html` displays muted gray `Home` text above a 2px
blue harpoon underline with a slanted, filled upper arrowhead. Its solid colors
are the 55%-over-white equivalents of the gradient blue and hover turquoise
(`#73c2dc` and `#73d8df`), avoiding overlapping transparency. It is positioned at the page's
top-left so it does not shift resume content, and never appears in print.
Without an `href` or with `href=""`, it is hidden.
The label is lowered 3px and centered over the shaft excluding the arrowhead.
On hover, the harpoon fades to turquoise (`#73d8df`); its tip moves 4px left
while the shaft grows 4px, keeping the right endpoint fixed. The transitions take
100ms and reverse on mouse-out; the label stays fixed and turns light blue on hover.

The parent site's publishing step can set the attribute in the published HTML,
without modifying the submodule's source:

```html
<a class="home-link no-print" href="/"><span>Home</span></a>
```

The current `./` destination is for local testing. Use `/` for the hosting site's
root or supply an absolute URL for another origin when publishing.
The link does not use browser history or the referrer. No JavaScript is required.

## Before publishing

- Check the desktop layout and narrow screens (320 px and 375 px): no clipped
  text, overlapping headings/dates, or horizontal scrolling.
- Check keyboard Enter/Space, mouse hover, and first-tap reveal without navigation.
- Verify the phone/email destinations without accidentally calling or sending.
- Export a PDF and check page count, all content, and selectable text.
- Confirm the tab title is restored after printing or cancelling print.
- Check fonts and images when served under a subpath, not just at the domain root.
- Review content, links, metadata, and the manually maintained update date.
