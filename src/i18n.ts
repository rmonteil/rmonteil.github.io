import { type CollectionEntry, getCollection } from 'astro:content';
import { generatePostSlug } from './utils/slug';

export type Lang = 'en' | 'fr';

// Les articles anglais restent sous /blog/ (URL inchangées) ;
// leur version française est sous /fr/blog/, avec le même nom de fichier
// dans src/content/blog-fr/.
export const ui = {
	en: {
		home: 'Home',
		blog: 'Blog',
		about: 'About',
		blogHref: '/blog/',
		noPosts: 'No articles yet.',
		lastUpdated: 'Last updated on',
		otherVersion: 'Lire en français',
		ogLocale: 'en_US',
		moreArticles: 'More articles',
		blogTitle: 'Blog',
		blogDescription:
			'Articles by Robin Monteil about the apps he builds on his own time: web apps, Android, GNOME Shell extensions, home automation and games.',
		rssHref: '/rss.xml',
		rssTitle: 'Robin Monteil (English)',
	},
	fr: {
		home: 'Accueil',
		blog: 'Blog',
		about: 'À propos',
		blogHref: '/fr/blog/',
		noPosts: 'Pas encore d’article.',
		lastUpdated: 'Mis à jour le',
		otherVersion: 'Read in English',
		ogLocale: 'fr_FR',
		moreArticles: 'Autres articles',
		blogTitle: 'Blog',
		blogDescription:
			'Les articles de Robin Monteil sur les applis qu’il construit sur son temps libre : web, Android, extensions GNOME Shell, domotique et jeux.',
		rssHref: '/fr/rss.xml',
		rssTitle: 'Robin Monteil (français)',
	},
} as const;

export interface Alternate {
	lang: Lang;
	href: string;
}

export type Post = CollectionEntry<'blog'> | CollectionEntry<'blog-fr'>;

export function postHref(post: Post, lang: Lang): string {
	return `${lang === 'fr' ? '/fr' : ''}/blog/${generatePostSlug(post)}/`;
}

export async function getPosts(lang: Lang): Promise<Post[]> {
	return lang === 'fr'
		? getCollection('blog-fr', ({ data }) => !data.draft)
		: getCollection('blog', ({ data }) => !data.draft);
}
