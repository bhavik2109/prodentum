import { site } from '../data/site';
export const GET = () =>
  new Response(
    site.launched
      ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`
      : `# Pre-launch: crawling blocked until written affiliate approval is on file.\nUser-agent: *\nDisallow: /\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
