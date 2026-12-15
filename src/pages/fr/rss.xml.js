import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_TITLE } from '../../consts';
import { postHref } from '../../i18n';
import { sortPostsNewestFirst } from '../../utils/sort';

// Flux RSS des articles en français
export async function GET(context) {
	const posts = sortPostsNewestFirst(await getCollection('blog-fr', ({ data }) => !data.draft));
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		customData: '<language>fr</language>',
		items: posts.map((post) => ({
			...post.data,
			link: postHref(post, 'fr'),
		})),
	});
}
