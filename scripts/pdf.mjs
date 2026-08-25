import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';
import puppeteer from 'puppeteer';

const URL = 'http://localhost:4173';
const OUT = 'out/CV_Gorka_Erdozain.pdf';
const A4_PX = 1123; // A4 height at 96dpi

/** Boot `vite preview` and wait until it actually answers. */
async function startServer() {
  const server = spawn('pnpm', ['exec', 'vite', 'preview', '--port', '4173', '--strictPort'], {
    stdio: 'ignore',
  });

  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      if ((await fetch(URL)).ok) return server;
    } catch {
      // not up yet
    }
    await sleep(250);
  }

  server.kill();
  throw new Error('vite preview no arranco en el puerto 4173');
}

/**
 * Prefer a browser that is already on the machine. Puppeteer's bundled
 * Chromium download is unreliable on some networks, and any recent Chrome
 * prints the same PDF.
 */
async function launchBrowser() {
  const attempts = [
    process.env.PUPPETEER_EXECUTABLE_PATH && { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH },
    { channel: 'chrome' },
    {},
  ].filter(Boolean);

  let lastError;
  for (const options of attempts) {
    try {
      return await puppeteer.launch(options);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const server = await startServer();

try {
  await mkdir('out', { recursive: true });

  const browser = await launchBrowser();
  const page = await browser.newPage();

  await page.goto(URL, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.sheet');
  await page.emulateMediaType('print');

  await page.pdf({
    path: OUT,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  });

  // The whole point of this template is that the sheet stays one page.
  // `.sheet` has a min-height of a full page, so scrollHeight always reads a
  // full page. Measure where the content actually ends instead.
  const height = await page.evaluate(() => {
    const sheet = document.querySelector('.sheet');
    const padBottom = parseFloat(getComputedStyle(sheet).paddingBottom);
    const top = sheet.getBoundingClientRect().top;
    const bottom = sheet.lastElementChild.getBoundingClientRect().bottom;
    return Math.round(bottom - top + padBottom);
  });
  const pages = Math.ceil(height / A4_PX);

  await browser.close();

  console.log(`\nPDF -> ${OUT}`);
  console.log(`Alto del contenido: ${height}px (A4 = ${A4_PX}px) -> ${pages} pagina(s)`);
  if (height > A4_PX) {
    console.log(`AVISO: se desborda ${height - A4_PX}px. Recorta contenido o baja la escala tipografica.`);
  } else {
    console.log(`Margen libre: ${A4_PX - height}px`);
  }
} finally {
  server.kill();
}
