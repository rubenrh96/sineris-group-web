// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { translatePath } from './src/i18n/routes.ts';

const SITE = 'https://www.sinerisgroup.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  integrations: [
    sitemap({
      // Each address lists its twin in the other language (hreflang), so
      // Google pairs /productos/azucar-liquido with /en/products/liquid-sugar.
      serialize(item) {
        const { pathname } = new URL(item.url);
        /** @type {{ lang: string; url: string }[]} */
        const links = [];
        for (const lang of /** @type {const} */ (['es', 'en'])) {
          const path = translatePath(pathname, lang);
          if (path) links.push({ lang, url: new URL(path, SITE).toString() });
        }
        return links.length === 2 ? { ...item, links } : item;
      },
    }),
  ],
  // Spanish lives at the root (/productos), English under /en (/en/products).
  // Page addresses and the translation of each one: src/i18n/routes.ts.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  }
});