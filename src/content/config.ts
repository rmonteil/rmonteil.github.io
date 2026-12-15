import { defineCollection, z } from 'astro:content';

const schema = z.object({
	title: z.string(),
	description: z.string(),
	// Transform string to Date object
	pubDate: z.coerce.date(),
	updatedDate: z.coerce.date().optional(),
	heroImage: z.string().optional(),
	draft: z.boolean().optional().default(false),
});

// Articles en anglais (src/content/blog/) et leur version française
// (src/content/blog-fr/, même nom de fichier et même pubDate).
const blog = defineCollection({ schema });
const blogFr = defineCollection({ schema });

export const collections = { blog, 'blog-fr': blogFr };
