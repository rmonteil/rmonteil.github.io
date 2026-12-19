// Données structurées schema.org (JSON-LD) partagées par les pages.
import { AUTHOR, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '../consts';

const abs = (path: string) => new URL(path, SITE_URL).href;

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function person() {
	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: AUTHOR.name,
		url: abs('/'),
		image: abs(AUTHOR.image),
		jobTitle: AUTHOR.jobTitle,
		sameAs: AUTHOR.sameAs,
	};
}

export function website() {
	return {
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		url: abs('/'),
		name: SITE_TITLE,
		description: SITE_DESCRIPTION,
		inLanguage: ['en', 'fr'],
		publisher: { '@id': PERSON_ID },
	};
}

export function breadcrumb(items: { name: string; path: string }[]) {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			item: abs(item.path),
		})),
	};
}

export function blogPosting(post: {
	path: string;
	title: string;
	description: string;
	lang: string;
	pubDate: Date;
	updatedDate?: Date | undefined;
	image?: string | undefined;
	translationPath?: string | undefined;
}) {
	return {
		'@type': 'BlogPosting',
		'@id': `${abs(post.path)}#article`,
		mainEntityOfPage: abs(post.path),
		url: abs(post.path),
		headline: post.title,
		description: post.description,
		inLanguage: post.lang,
		datePublished: post.pubDate.toISOString(),
		dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
		...(post.image && { image: abs(post.image) }),
		author: { '@id': PERSON_ID, '@type': 'Person', name: AUTHOR.name, url: abs('/about/') },
		publisher: { '@id': PERSON_ID },
		isPartOf: { '@id': WEBSITE_ID },
		// L'anglais est l'original, le français sa traduction
		...(post.translationPath && {
			[post.lang === 'en' ? 'workTranslation' : 'translationOfWork']: {
				'@id': `${abs(post.translationPath)}#article`,
			},
		}),
	};
}

// Plusieurs nœuds dans un seul bloc JSON-LD
export function graph(...nodes: Record<string, unknown>[]) {
	return { '@context': 'https://schema.org', '@graph': nodes };
}
