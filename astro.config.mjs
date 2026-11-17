import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://prodentum.com',
  trailingSlash: 'always',
  redirects: { '/prodentim/': '/' },
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap()],
});
