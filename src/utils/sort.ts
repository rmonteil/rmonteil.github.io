/**
 * Trie les articles du plus récent au plus ancien.
 * À date égale, l'ordre alphabétique du titre départage, pour un ordre stable d'un build à l'autre.
 */
export function sortPostsNewestFirst<T extends { data: { pubDate: Date; title: string } }>(
	posts: T[],
): T[] {
	return [...posts].sort(
		(a, b) =>
			b.data.pubDate.valueOf() - a.data.pubDate.valueOf() ||
			a.data.title.localeCompare(b.data.title, 'en', { sensitivity: 'base' }),
	);
}
