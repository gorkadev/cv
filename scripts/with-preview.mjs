/**
 * Boots `vite preview`, runs the script passed as an argument against it, and
 * tears the server down whatever happens. Keeps the scripts that drive a
 * browser free of process management.
 *
 *   node scripts/with-preview.mjs scripts/pdf.mjs
 */
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { PREVIEW_URL } from './browser.mjs';

const target = process.argv[2];
if (!target) {
  console.error('Usage: node scripts/with-preview.mjs <script>');
  process.exit(1);
}

async function startServer() {
  const server = spawn('pnpm', ['exec', 'vite', 'preview', '--port', '4173', '--strictPort'], { stdio: 'ignore' });

  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      if ((await fetch(PREVIEW_URL)).ok) return server;
    } catch {
      // not up yet
    }
    await sleep(250);
  }

  server.kill();
  throw new Error('vite preview did not come up on port 4173');
}

const server = await startServer();

const exitCode = await new Promise((resolve) => {
  spawn('node', [target], { stdio: 'inherit' }).on('close', resolve);
});

server.kill();
process.exit(exitCode ?? 0);
