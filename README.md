# CV — Gorka Erdozáin Carrascal

**Live at [gorkadev.com/cv](https://gorkadev.com/cv)**

A single-page A4 résumé, data-driven and built to survive ATS parsing: one
column, no images, no layout tables, and every word selectable text in the
exported PDF.

The résumé content is written in Spanish; the project around it is not.

## Usage

```bash
pnpm install
cp .env.example .env.local   # then set your real phone number
pnpm dev          # live editing at http://localhost:5173
pnpm pdf          # writes out/CV_Gorka_Erdozain.pdf
pnpm check:print  # asserts nothing is invisible when printed
```

`pnpm pdf` exits with code 1 when the content overflows a single page, so it
works as-is in a git hook or in CI.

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
| `src/data/cv.es.ts` | **The content.** The only file you touch to update the résumé |
| `src/types.ts` | Shape of the data, shared across languages |
| `src/components/CV.tsx` | The template. Type scale and spacing in millimetres |
| `src/styles.css` | Monochrome palette and A4 print rules |
| `scripts/pdf.mjs` | Renders through headless Chrome and measures the page fit |
| `scripts/print-check.mjs` | Asserts no animation leaves content hidden in the PDF |
| `scripts/with-preview.mjs` | Wraps the two above in a preview server |

For an English résumé, add `src/data/cv.en.ts` using the same `CvData` type and
switch the import in `src/main.tsx`. The template is not duplicated.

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
