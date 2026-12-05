// Run after `npm run build`. Tests dist/ output. Exit 1 on any FAIL.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
const AFF_BASE = 'https://6b119dlfe2jmxi4ayff6vdy9f8.hop.clickbank.net/?&tid=';
// each page has its own tid: "org" + its key in src/data/pages.ts
const tidByPath = Object.fromEntries([...readFileSync(new URL('../src/data/pages.ts', import.meta.url), 'utf8').matchAll(/(\w+):\s*\{\s*path:\s*'([^']+)'/g)].map((m) => [m[2], 'org' + m[1].toLowerCase()]));
const AFF_PROVADENT = 'http://dentalsugarhack.com?&shield=43a73fdfj5llj80mum25k9-r7a&tid=org';
const siteSrc = readFileSync('src/data/site.ts', 'utf8');
const contactEmail = /contactEmail:\s*'([^']*)'/.exec(siteSrc)?.[1] ?? '';
const launched = /launched:\s*true/.test(siteSrc);
const banned = /\b(scam|scams|fraud|legit|legitimate|miracle|breakthrough|official website|limited time|act now|hurry|countdown|only \d+ left)\b/i;
const vendorHosts = /(prodentim101\.com|myprodentim101\.com|clkbank\.com|pay\.clickbank|dentalsugarhack\.com|getprovadent\.com)/i;

const fails = [], warns = [], blockers = [];
const fail = (p, m) => fails.push(`${p}: ${m}`);
const warn = (p, m) => warns.push(`${p}: ${m}`);

function walk(d) { return readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; }); }
const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html') && !readFileSync(f, 'utf8').includes('http-equiv="refresh"')); // redirect stubs are not pages
const urlOf = (f) => '/' + relative(dist, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '');
const known = new Set(htmlFiles.map(urlOf));
const crossAnchors = [];
const idsByUrl = {};
const titles = new Map(), descs = new Map();
let affCount = 0;

for (const f of htmlFiles) {
  const url = urlOf(f);
  const h = readFileSync(f, 'utf8');
  idsByUrl[url] = new Set([...h.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  if (url === '/404') continue;
  const title = /<title>([^<]*)<\/title>/.exec(h)?.[1]?.replace(/&amp;/g, '&') ?? '';
  const desc = /<meta name="description" content="([^"]*)"/.exec(h)?.[1] ?? '';
  if (!title) fail(url, 'missing title'); else if (title.length < 50 || title.length > 62) warn(url, `title length ${title.length} (target ~50-60): "${title}"`);
  if (!desc) fail(url, 'missing meta description'); else if (desc.length < 140 || desc.length > 160) warn(url, `description length ${desc.length} (target 140-160)`);
  if (titles.has(title)) fail(url, `duplicate title with ${titles.get(title)}`); titles.set(title, url);
  if (descs.has(desc)) fail(url, `duplicate description with ${descs.get(desc)}`); descs.set(desc, url);
  const h1s = (h.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(url, `${h1s} H1 tags`);
  const canon = /<link rel="canonical" href="([^"]+)"/.exec(h)?.[1];
  if (canon !== 'https://us-prodentimofficial.com' + url) fail(url, `canonical is ${canon}`);
  for (const t of ['og:title', 'og:description', 'og:url', 'og:image']) if (!h.includes(`property="${t}"`)) fail(url, `missing ${t}`);
  for (const t of ['twitter:card', 'twitter:title', 'twitter:image']) if (!h.includes(`name="${t}"`)) fail(url, `missing ${t}`);
  const noindex = /<meta name="robots" content="noindex/.test(h);
  if (launched && noindex) fail(url, 'noindex while launched=true');
  if (!launched && !noindex) fail(url, 'indexable while launched=false');
  // schema
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); const types = (j['@graph'] || []).map((x) => x['@type']);
      for (const bad of ['Review', 'AggregateRating', 'Product', 'Offer']) if (types.includes(bad)) fail(url, `forbidden schema type ${bad}`);
    } catch { fail(url, 'invalid JSON-LD'); }
  }
  if (!/application\/ld\+json/.test(h)) fail(url, 'no JSON-LD');
  // images
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) fail(url, 'img without alt');
  // banned wording (visible text approximation)
  const text = h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
  // "official website" is allowed ONLY on the official-website guide (owner decision 2026-12-04); everything else stays banned.
  const textForBan = url === '/prodentim-official-website/' ? text.replace(/official website/gi, '') : text;
  const b = banned.exec(textForBan); if (b) fail(url, `banned phrase "${b[0]}"`);
  // links
  for (const m of h.matchAll(/<a\b([^>]*)>/g)) {
    const attrs = m[1]; const href = /href="([^"]*)"/.exec(attrs)?.[1]; if (!href) continue;
    const decoded = href.replace(/&amp;/g, '&');
    if (decoded.startsWith(AFF_BASE)) {
      if (decoded !== AFF_BASE + (tidByPath[url] ?? 'org')) fail(url, `wrong tracking id: ${decoded}`);
      affCount++;
      if (!/rel="[^"]*sponsored/.test(attrs)) fail(url, 'affiliate link missing rel=sponsored');
      continue;
    }
    if (decoded === AFF_PROVADENT) {
      affCount++;
      if (!/rel="[^"]*sponsored/.test(attrs)) fail(url, 'ProvaDent affiliate link missing rel=sponsored');
      if (url !== '/prodentim-vs-provadent/') fail(url, 'ProvaDent affiliate link outside the comparison page');
      continue;
    }
    if (vendorHosts.test(decoded)) { fail(url, `non-affiliate vendor/checkout link: ${decoded}`); continue; }
    if (decoded.includes('hop.clickbank.net')) { fail(url, `altered affiliate link: ${decoded}`); continue; }
    if (/^https?:\/\//.test(decoded) || decoded.startsWith('mailto:')) continue;
    const [path, frag] = decoded.split('#');
    const target = path === '' ? url : path;
    if (!known.has(target)) fail(url, `broken internal link ${decoded}`);
    else if (frag && target !== url) crossAnchors.push([url, target, frag, decoded]);
  }
  // fragment links within same page checked after all ids known
  for (const m of h.matchAll(/href="#([^"]+)"/g)) if (m[1] !== 'content' && !idsByUrl[url].has(m[1])) fail(url, `missing in-page anchor #${m[1]}`);
  // affiliate disclosure near any page with an affiliate link
  if (h.includes('data-affiliate="true"') && !/not the vendor|not the ProDentim vendor/i.test(text)) fail(url, 'affiliate link without non-vendor disclosure');
}

// anchors on other pages, checked once every page's ids are known
for (const [from, to, frag, link] of crossAnchors) if (!idsByUrl[to]?.has(frag)) warn(from, `anchor ${link} not found`);

// robots / sitemap
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
if (!robots) fail('robots.txt', 'missing');
if (launched && /Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt', 'blocks all while launched=true');
if (!launched && !/Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt', 'open while launched=false');
if (!files.some((f) => /sitemap-index\.xml$/.test(f))) fail('sitemap', 'sitemap-index.xml missing');
else {
  const sm = readFileSync(files.find((f) => /sitemap-0\.xml$/.test(f)), 'utf8');
  for (const u of known) if (u !== '/404' && !sm.includes(`https://us-prodentimofficial.com${u}</loc>`)) fail('sitemap', `missing ${u}`);
  if (sm.includes('/404/')) fail('sitemap', 'contains 404');
}
if (!existsSync(join(dist, 'llms.txt'))) fail('llms.txt', 'missing');
else { const b = banned.exec(readFileSync(join(dist, 'llms.txt'), 'utf8')); if (b) fail('llms.txt', `banned phrase "${b[0]}"`); }
if (!existsSync(join(dist, 'og-default.png'))) fail('og-default.png', 'missing');
if (affCount === 0) fail('affiliate', 'no affiliate links found');

// launch blockers (do not fail the build; listed so they are not forgotten)
if (!contactEmail) blockers.push('site.contactEmail is empty (contact page has no address)');
if (!launched) blockers.push('site.launched=false: site is noindex and robots-blocked');

console.log(`Pages checked: ${htmlFiles.length}, affiliate links: ${affCount}`);
if (warns.length) console.log('\nWARN\n' + warns.map((w) => ' - ' + w).join('\n'));
if (blockers.length) console.log('\nLAUNCH BLOCKERS\n' + blockers.map((w) => ' - ' + w).join('\n'));
if (fails.length) { console.log('\nFAIL\n' + fails.map((w) => ' - ' + w).join('\n')); process.exit(1); }
console.log('\nAll automated checks passed.');
