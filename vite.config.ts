import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // The CV is served under gorkadev.com/cv, behind its own Worker route.
  // Without this base every asset would be requested from /assets/…, which does
  // not match the /cv* route and would be answered by the landing page instead.
  base: '/cv/',
  build: {
    // Mirrors the URL path so Workers static assets can map /cv/… straight onto
    // the built files.
    outDir: 'dist/cv',
    emptyOutDir: true,
  },
  plugins: [react(), tailwindcss()],
});
