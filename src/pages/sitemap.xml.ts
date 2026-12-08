import type { APIRoute } from 'astro';

// Alias stable à la racine : /sitemap.xml pointe vers le sitemap généré
// par @astrojs/sitemap (sitemap-0.xml), pour les outils qui ne cherchent
// que /sitemap.xml.
export const GET: APIRoute = ({ site }) => {
	const loc = new URL('sitemap-0.xml', site).href;
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${loc}</loc></sitemap>
</sitemapindex>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
