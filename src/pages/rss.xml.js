import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { generatePostSlug } from '../utils/slug';
import { sortPostsNewestFirst } from '../utils/sort';

export async function GET(context) {
	const posts = sortPostsNewestFirst(await getCollection('blog', ({ data }) => !data.draft));
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: `/blog/${generatePostSlug(post)}/`,
		})),
	});
}
