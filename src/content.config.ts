import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pages = defineCollection({
	loader: glob({
		base: './src/content/pages',
		pattern: '**/*.md',
		generateId: ({ entry }) => entry.replace(/\.md$/, ''),
	}),
	schema: z.object({
		title: z.string(),
		navLabel: z.string(),
		icon: z.string(),
		command: z.string(),
		description: z.string().optional(),
		order: z.number().optional(),
	}),
});

export const collections = { pages };
