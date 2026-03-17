import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://dongzan-mining.com',
  compressHTML: true,
  build: {
    format: 'directory'
  }
});
