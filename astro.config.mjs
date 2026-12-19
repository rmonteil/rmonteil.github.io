import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';
import { readFileSync, readdirSync } from 'node:fs';

import sitemap from '@astrojs/sitemap';


import robotsTxt from 'astro-robots-txt';

const SITE = 'https://www.robinmonteil.fr';

// Date de dernière modification de chaque article (updatedDate, sinon pubDate),
// lue dans le front matter, pour la balise <lastmod> du sitemap.
function postLastmods() {
	const lastmods = new Map();
	for (const [dir, prefix] of [
		['src/content/blog', '/blog/'],
		['src/content/blog-fr', '/fr/blog/'],
	]) {
		for (const file of readdirSync(new URL(dir, import.meta.url))) {
			if (!/\.mdx?$/.test(file)) continue;
			const front = readFileSync(new URL(`${dir}/${file}`, import.meta.url), 'utf8').split('---')[1] ?? '';
			const field = (name) => front.match(new RegExp(`^${name}:\\s*['"]?([^'"\\n]+)`, 'm'))?.[1];
			if (/^draft:\s*true/m.test(front)) continue;
			const pubDate = new Date(field('pubDate'));
			const updated = field('updatedDate') ? new Date(field('updatedDate')) : pubDate;
			// Même calcul que src/utils/slug.ts (AAAA-MM-JJ-<fichier>)
			const day = `${pubDate.getFullYear()}-${String(pubDate.getMonth() + 1).padStart(2, '0')}-${String(pubDate.getDate()).padStart(2, '0')}`;
			lastmods.set(`${SITE}${prefix}${day}-${file.replace(/\.mdx?$/, '')}/`, updated);
		}
	}
	return lastmods;
}

const lastmods = postLastmods();
const newest = new Date(Math.max(...[...lastmods.values()].map((d) => d.valueOf())));

// https://astro.build/config
export default defineConfig({
  site: SITE,

  integrations: [
    mdx(),
    sitemap({
      // Relie chaque page /fr/... à sa version anglaise (xhtml:link hreflang)
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', fr: 'fr' },
      },
      serialize(item) {
        // Articles : leur date ; accueil et listes du blog : le dernier article
        const lastmod =
          lastmods.get(item.url) ??
          (/^\/(fr\/)?(blog\/)?$/.test(new URL(item.url).pathname) ? newest : undefined);
        if (lastmod) item.lastmod = lastmod.toISOString();
        return item;
      },
    }),
    robotsTxt({
      sitemap: `${SITE}/sitemap.xml`,
    }),
  ],
});
