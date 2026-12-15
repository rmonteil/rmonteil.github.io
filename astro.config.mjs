import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';


import robotsTxt from 'astro-robots-txt';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.robinmonteil.fr',

  integrations: [
    mdx(),
    sitemap({
      // Relie chaque page /fr/... à sa version anglaise (xhtml:link hreflang)
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', fr: 'fr' },
      },
    }),
    robotsTxt({
      sitemap: 'https://www.robinmonteil.fr/sitemap.xml',
    }),
  ],
});
