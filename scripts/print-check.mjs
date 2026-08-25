/**
 * Guard for the one regression this template can hide: the CV animates on
 * screen and prints to PDF from the same component. If a motion rule ever
 * escapes its `@media screen` wrapper, blocks print at opacity 0 — a blank
 * page that still passes a text-extraction check.
 *
 * Expects the preview server to be up — run it via `pnpm check:print`.
 */
import { mkdir } from 'node:fs/promises';
import { launchBrowser, PREVIEW_URL } from './browser.mjs';

await mkdir('out', { recursive: true });

const browser = await launchBrowser();
const page = await browser.newPage();

await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
await page.goto(PREVIEW_URL, { waitUntil: 'networkidle0' });
await page.emulateMediaType('print');

const opacities = await page.evaluate(() =>
  [...document.querySelectorAll('.reveal')].map((el) => getComputedStyle(el).opacity),
);
await page.screenshot({ path: 'out/print-preview.png', fullPage: true });
await browser.close();

const hidden = opacities.filter((o) => Number(o) !== 1);
console.log(`Bloques animados: ${opacities.length}, ocultos al imprimir: ${hidden.length}`);
console.log('Captura de como se imprime -> out/print-preview.png');

if (hidden.length > 0) {
  console.error('FALLO: hay bloques con opacidad < 1 al imprimir. Revisa las reglas @media screen.');
  process.exit(1);
}
