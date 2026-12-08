import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';


import robotsTxt from 'astro-robots-txt';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.robinmonteil.fr',

  integrations: [
    mdx(),
    sitemap(),
    robotsTxt({
      sitemap: 'https://www.robinmonteil.fr/sitemap.xml',
    }),
  ],
});
