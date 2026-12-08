// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://dapur-gemas-nine.vercel.app',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/404') &&
        !page.endsWith('/404/') &&
        !page.endsWith('/artikel') &&
        !page.endsWith('/artikel/'),
    }),
  ],
  redirects: {
    '/artikel': {
      status: 301,
      destination: '/blog',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
