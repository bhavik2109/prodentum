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

// Adds FAQPage JSON-LD to the FAQ page from its rendered "question heading + answer" pairs.
function faqPageSchema() {
  return {
    name: 'faq-page-schema',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = join(fileURLToPath(dir), 'prodentim-faq', 'index.html');
        const html = readFileSync(file, 'utf8');
        const plain = (s) => s.replace(/<sup\b[\s\S]*?<\/sup>/g, '').replace(/<span class="sr-only">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
        const pairs = [...html.matchAll(/<h3\b[^>]*>((?:(?!<\/h3>)[\s\S])*\?)<\/h3>\s*((?:<p\b[^>]*>(?:(?!<\/p>)[\s\S])*<\/p>\s*)+)/g)];
        if (!pairs.length) throw new Error('faq-page-schema: no question headings found on /prodentim-faq/');
        const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: pairs.map((m) => ({ '@type': 'Question', name: plain(m[1]), acceptedAnswer: { '@type': 'Answer', text: plain((m[2].match(/<p\b[\s\S]*?<\/p>/g) || []).filter((p) => !/data-affiliate|cta-note/.test(p)).join(' ')) } })) }).replace(/</g, '\\u003c');
        writeFileSync(file, html.replace('</head>', () => `<script type="application/ld+json">${ld}</script></head>`));
      },
    },
  };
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
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap(), readingTime(), faqPageSchema()],
});
