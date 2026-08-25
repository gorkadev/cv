/**
 * Guards the invariants this template can silently break. The CV animates, has a
 * dark theme and a toolbar on screen, and prints to PDF from that same markup —
 * so a rule escaping its `@media screen` wrapper produces a PDF that is blank,
 * dark, or carries page chrome, while still passing a text-extraction check.
 *
 * Runs with the dark theme forced on, because that is the case most likely to
 * leak into print. Expects the preview server to be up — run via `pnpm check:print`.
 */
import { mkdir } from 'node:fs/promises';
import { launchBrowser, PREVIEW_URL } from './browser.mjs';

const A4_WIDTH_PX = 794; // 210mm at 96dpi

await mkdir('out', { recursive: true });

const browser = await launchBrowser();
const page = await browser.newPage();

// A phone-sized viewport on purpose: the responsive rules must not survive into
// print either, or the PDF would come out with phone typography.
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.goto(PREVIEW_URL, { waitUntil: 'networkidle0' });
await page.waitForSelector('.sheet');

await page.evaluate(() => document.documentElement.classList.add('dark'));
await page.emulateMediaType('print');

const result = await page.evaluate(() => {
  const sheet = document.querySelector('.sheet');
  const styles = getComputedStyle(sheet);
  return {
    darkStillApplied: document.documentElement.classList.contains('dark'),
    sheetBackground: styles.backgroundColor,
    bodyColor: getComputedStyle(document.body).color,
    sheetWidth: Math.round(sheet.getBoundingClientRect().width),
    chromeVisible: [...document.querySelectorAll('.no-print')].filter(
      (el) => getComputedStyle(el).display !== 'none',
    ).length,
    hiddenBlocks: [...document.querySelectorAll('.reveal')].filter(
      (el) => Number(getComputedStyle(el).opacity) !== 1,
    ).length,
    animatedBlocks: document.querySelectorAll('.reveal').length,
  };
});

await page.screenshot({ path: 'out/print-preview.png', fullPage: true });
await browser.close();

const failures = [];
if (result.sheetBackground !== 'rgb(255, 255, 255)') {
  failures.push(`sheet prints on ${result.sheetBackground}, expected white`);
}
if (result.chromeVisible > 0) {
  failures.push(`${result.chromeVisible} .no-print element(s) would appear in the PDF`);
}
if (result.hiddenBlocks > 0) {
  failures.push(`${result.hiddenBlocks} block(s) print at opacity < 1`);
}
if (Math.abs(result.sheetWidth - A4_WIDTH_PX) > 2) {
  failures.push(`sheet prints ${result.sheetWidth}px wide, expected ~${A4_WIDTH_PX}px (A4)`);
}

console.log(`Dark theme forced:      ${result.darkStillApplied}`);
console.log(`Sheet background:       ${result.sheetBackground}`);
console.log(`Sheet width:            ${result.sheetWidth}px`);
console.log(`Page chrome in PDF:     ${result.chromeVisible}`);
console.log(`Animated blocks:        ${result.animatedBlocks} (${result.hiddenBlocks} hidden)`);
console.log('Print-media snapshot -> out/print-preview.png');

if (failures.length > 0) {
  console.error('\nFAIL:');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log('\nAll print invariants hold.');
