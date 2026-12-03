import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Replaces @@RT:/path/@@ tokens with a reading time counted from that page's rendered text.
function readingTime() {
  const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
  return {
    name: 'reading-time',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const root = fileURLToPath(dir);
        const files = walk(root).filter((f) => f.endsWith('.html'));
        const minutes = {};
        for (const f of files) {
          const html = readFileSync(f, 'utf8');
          const m = html.match(/<article[\s\S]*<\/article>/);
          if (!m) continue;
          const text = m[0].replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
          const words = text.split(/\s+/).filter(Boolean).length;
          const url = '/' + f.slice(root.length).replace(/\\/g, '/').replace(/index\.html$/, '');
          minutes[url] = Math.max(1, Math.round(words / 220));
        }
        for (const f of files) {
          const html = readFileSync(f, 'utf8');
          if (!html.includes('@@RT:')) continue;
          const out = html.replace(/@@RT:([^@]+)@@/g, (_, p) => (minutes[p] ? `${minutes[p]} min read` : ''));
          writeFileSync(f, out);
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://us-prodentimofficial.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap(), readingTime()],
});
