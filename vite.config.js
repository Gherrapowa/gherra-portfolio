import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

function measurePortfolio() {
  const stats = { files: 0, js: 0, css: 0, html: 0 };
  function scan(path) {
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      const file = join(path, entry.name);
      if (entry.isDirectory()) scan(file);
      else if (/\.(jsx?|css)$/.test(file)) count(file, file.endsWith('.css') ? 'css' : 'js');
    }
  }
  function count(file, lang) {
    const source = readFileSync(file, 'utf8');
    stats.files++;
    stats[lang] += source ? source.replace(/\n$/, '').split('\n').length : 0;
  }
  scan('src');
  count('index.html', 'html');
  count('vite.config.js', 'js');
  return stats;
}

// Match the Vercel rewrite in both local dev and production preview.
function usoAiRoute(server) {
  server.middlewares.use((req, res, next) => {
    req.url = req.url.replace(/^\/uso-ai\/?(?=\?|$)/, '/uso-ai/index.html');
    next();
  });
}

export default defineConfig({
  plugins: [react(), {
    name: 'uso-ai-route',
    configureServer: usoAiRoute,
    configurePreviewServer: usoAiRoute,
  }],
  build: { rollupOptions: { input: ['index.html', 'uso-ai/index.html'] } },
  define: { __PORTFOLIO_STATS__: JSON.stringify(measurePortfolio()) },
});
