# CV — Gorka Erdozáin Carrascal

**Live at [gorkadev.com/cv](https://gorkadev.com/cv)**

A single-page A4 résumé, data-driven and built to survive ATS parsing: one
column, no images, no layout tables, and every word selectable text in the
exported PDF.

Available in Spanish and English, in a light and a dark theme, readable on a
phone, and downloadable from the page itself.

## Usage

```bash
pnpm install
cp .env.example .env.local   # then set your real phone number
pnpm dev          # live editing at http://localhost:5173
pnpm pdf          # writes one PDF per language into out/
pnpm check:print  # asserts the print output survives the dark theme
```

`pnpm pdf` exits with code 1 when either language overflows a single page, so it
works as-is in a git hook or in CI.

## Languages, theme and download

`?lang=es` and `?lang=en` select the language, so a shared link opens in the
language it was shared in. Without the parameter the choice falls back to a
previous one, then to the browser's own preference.

The download button calls `window.print()` rather than serving a pre-built PDF.
Shipping a file would mean two artefacts — one per language — that drift out of
sync with the page the moment the content changes. Printing renders whatever is
on screen through the print stylesheet, so it is always current, always A4, and
works on a phone: iOS offers *Share → Save to Files*, Android *Print → Save as
PDF*.

The dark theme is screen-only. Print forces the light palette back, hides the
toolbar and restores A4 geometry regardless of the screen it was triggered from
— `pnpm check:print` asserts exactly that, with the dark theme forced on and a
phone-sized viewport, because that is the combination most likely to leak into a
PDF unnoticed.

The phone number is the only contact detail kept out of the repository, since it
is the only one that is not already public elsewhere. It is read from
`VITE_CV_PHONE`, and **the line is omitted entirely when that variable is unset**
— which is the case in CI, so the page published at `/cv` carries no phone
number. The PDF you build locally and send to a person does.

## Deploying

Pushing to `main` builds and deploys through GitHub Actions. To deploy by hand:

```bash
pnpm cf:deploy
```

The site is served by its own Cloudflare Worker on the route
`gorkadev.com/cv*`, separate from the Worker that owns the apex. That is why
Vite is configured with `base: '/cv/'` and builds into `dist/cv`: assets
requested from `/assets/…` would fall outside the route and be answered by the
landing page instead.

## Layout

| Path | What it is |
|------|------------|
| `src/data/cv.es.ts` · `cv.en.ts` | **The content.** The only files you touch to update the résumé |
| `src/types.ts` | Shape of the data, shared by both languages |
| `src/App.tsx` | Language and theme state |
| `src/components/CV.tsx` | The document itself |
| `src/components/Toolbar.tsx` | Page chrome. Marked `no-print`, so it never reaches the PDF |
| `src/styles.css` | **All sizes and colours.** Four sets of the same tokens: light, dark, phone, print |
| `scripts/pdf.mjs` | Renders through headless Chrome and measures the page fit |
| `scripts/print-check.mjs` | Asserts no animation leaves content hidden in the PDF |
| `scripts/with-preview.mjs` | Wraps the two above in a preview server |

Nothing in `CV.tsx` carries a hardcoded size. Every font size and every margin
reads a custom property, which is what lets one piece of markup serve as an A4
sheet, as a phone-sized document and as a print job without a second template.
Adding a third language means adding a data file and one entry in `App.tsx`.

## Motion

The résumé is viewed on screen and printed to PDF from the same component, so
every motion rule lives inside `@media screen`. Print never sees an animation,
and never sees an opacity below 1.

Blocks enter on load, 50 ms apart: 260 ms, `translateY(6px)` and `opacity`, on
`cubic-bezier(0.23, 1, 0.32, 1)`. There is deliberately no scroll-triggered
reveal — whoever opens a résumé should see all of it immediately. Under
`prefers-reduced-motion` only the fade survives.

`pnpm check:print` exists because a motion rule that escapes its `@media screen`
wrapper would produce a blank PDF that still passes a text-extraction check.

## Browser

The scripts drive the Chrome already installed on the machine
(`channel: 'chrome'`), because Puppeteer's bundled Chromium download is
unreliable on some networks. To point at a different binary:

```bash
PUPPETEER_EXECUTABLE_PATH="/path/to/browser" pnpm pdf
```

## Content rules

- Every claim must be traceable to real evidence. Nothing aspirational.
- A technology is listed only when there is work behind it.
- Product scale figures are phrased as context, never as personal achievement.
