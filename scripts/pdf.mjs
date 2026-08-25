/**
 * Renders the CV to A4 in every language and reports whether each still fits on
 * one page. Expects the preview server to be up — run it via `pnpm pdf`.
 */
import { mkdir } from 'node:fs/promises';
import { launchBrowser, PREVIEW_URL } from './browser.mjs';

const A4_PX = 1123; // A4 height at 96dpi

const LOCALES = [
  { key: 'es', out: 'out/CV_Gorka_Erdozain_ES.pdf' },
  { key: 'en', out: 'out/CV_Gorka_Erdozain_EN.pdf' },
];

await mkdir('out', { recursive: true });

const browser = await launchBrowser();
let overflowed = false;

for (const { key, out } of LOCALES) {
  const page = await browser.newPage();

  await page.goto(`${PREVIEW_URL}?lang=${key}`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.sheet');
  // Print media forces the light palette and A4 geometry regardless of what the
  // screen was showing, so no theme setup is needed here.
  await page.emulateMediaType('print');

  await page.pdf({
    path: out,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  });

  // `.sheet` has a min-height of a full page, so scrollHeight always reads a
  // full page. Measure where the content actually ends instead.
  const height = await page.evaluate(() => {
    const sheet = document.querySelector('.sheet');
    const padBottom = parseFloat(getComputedStyle(sheet).paddingBottom);
    const top = sheet.getBoundingClientRect().top;
    const bottom = sheet.lastElementChild.getBoundingClientRect().bottom;
    return Math.round(bottom - top + padBottom);
  });

  console.log(`\n[${key}] ${out}`);
  console.log(`[${key}] Content height: ${height}px (A4 = ${A4_PX}px)`);
  if (height > A4_PX) {
    console.error(`[${key}] FAIL: overflows by ${height - A4_PX}px.`);
    overflowed = true;
  } else {
    console.log(`[${key}] Fits on one page. Headroom: ${A4_PX - height}px`);
  }

  await page.close();
}

await browser.close();

if (overflowed) {
  console.error('\nCut content or tighten the vertical rhythm.');
  process.exit(1);
}
