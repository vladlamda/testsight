import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://example.netlify.app',
  output: 'static',
  trailingSlash: 'always',
  adapter: cloudflare(),
});