import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Copies each column heading onto its cells (data-label) so tables can stack on phones.
function labelCells(html) {
  return html.replace(/<table[\s\S]*?<\/table>/g, (table) => {
    const head = table.match(/<thead[\s\S]*?<\/thead>/);
    if (!head) return table;
    const labels = [...head[0].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/"/g, '&quot;').trim());
    return table.replace(/<tbody[\s\S]*<\/tbody>/, (tbody) => tbody.replace(/<tr\b[\s\S]*?<\/tr>/g, (row) => {
      let i = 0;
      return row.replace(/<(th|td)\b/g, (cell, tag) => { const label = labels[i++]; return tag === 'td' && label ? `<td data-label="${label}"` : cell; });
    }));
  });
}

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
          const from = html.indexOf('class="art-body');
          if (from < 0) continue;
          const ends = ['art-closing', 'rv-author'].map((k) => html.indexOf(k, from)).filter((i) => i > 0);
          const body = html.slice(html.indexOf('>', from) + 1, ends.length ? Math.min(...ends) : undefined);
          const text = body.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
          const words = text.split(/\s+/).filter(Boolean).length;
          const url = '/' + f.slice(root.length).replace(/\\/g, '/').replace(/index\.html$/, '');
          minutes[url] = Math.max(1, Math.round(words / 220));
        }
        for (const f of files) {
          const html = readFileSync(f, 'utf8');
          const out = labelCells(html).replace(/@@RT:([^@]+)@@/g, (_, p) => (minutes[p] ? `${minutes[p]} min read` : ''));
          if (out !== html) writeFileSync(f, out);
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
