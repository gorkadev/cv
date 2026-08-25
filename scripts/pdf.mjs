/**
 * Renders the CV to A4 and reports whether it still fits on one page.
 * Expects the preview server to be up — run it via `pnpm pdf`.
 */
import { mkdir } from 'node:fs/promises';
import { launchBrowser, PREVIEW_URL } from './browser.mjs';

const OUT = 'out/CV_Gorka_Erdozain.pdf';
const A4_PX = 1123; // A4 height at 96dpi

await mkdir('out', { recursive: true });

const browser = await launchBrowser();
const page = await browser.newPage();

await page.goto(PREVIEW_URL, { waitUntil: 'networkidle0' });
await page.waitForSelector('.sheet');
await page.emulateMediaType('print');

await page.pdf({
  path: OUT,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '0', right: '0', bottom: '0', left: '0' },
});

// `.sheet` has a min-height of a full page, so scrollHeight always reads a full
// page. Measure where the content actually ends instead.
const height = await page.evaluate(() => {
  const sheet = document.querySelector('.sheet');
  const padBottom = parseFloat(getComputedStyle(sheet).paddingBottom);
  const top = sheet.getBoundingClientRect().top;
  const bottom = sheet.lastElementChild.getBoundingClientRect().bottom;
  return Math.round(bottom - top + padBottom);
});

await browser.close();

console.log(`\nPDF -> ${OUT}`);
console.log(`Alto del contenido: ${height}px (A4 = ${A4_PX}px)`);
if (height > A4_PX) {
  console.error(`FALLO: se desborda ${height - A4_PX}px. Recorta contenido o aprieta el ritmo vertical.`);
  process.exit(1);
}
console.log(`Cabe en una pagina. Margen libre: ${A4_PX - height}px`);
