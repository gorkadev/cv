import puppeteer from 'puppeteer';

export const PREVIEW_URL = 'http://localhost:4173/cv/';

/**
 * Prefer a browser already installed on the machine. Puppeteer's bundled
 * Chromium download fails on some networks, and any recent Chrome prints the
 * same PDF.
 */
export async function launchBrowser() {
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
