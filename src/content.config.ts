import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './consts';
import { slugify } from './lib/slug';

// 파일 이름이 _ 로 시작하면 사이트에 포함하지 않습니다(템플릿, 메모용).
const pattern = '**/[^_]*.{md,mdx}';

const tags = z
	.array(z.string())
	.nullish()
	.transform((v) => v ?? []);

const blog = defineCollection({
	loader: glob({
		base: './src/content/blog',
		pattern,
		// 분류 폴더 안의 글은 "분류/글이름"이 주소가 됩니다. 글 머리에 slug를 쓰면 글이름 대신 사용합니다.
		generateId: ({ entry, data }) => {
			const parts = entry.normalize('NFC').replace(/\.mdx?$/, '').split('/');
			const name = typeof data.slug === 'string' && data.slug ? data.slug : parts[parts.length - 1];
			const category = parts.length > 1 ? CATEGORIES.find((c) => c.folder === parts[0]) : undefined;
			return [category?.slug, slugify(name)].filter(Boolean).join('/');
		},
	}),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			slug: z.string().nullish(),
			description: z.string().nullish().transform((v) => v ?? ''),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags,
			series: z.string().nullish(),
			seriesOrder: z.number().nullish(),
			heroImage: z.optional(image()),
			draft: z.boolean().default(false),
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern }),
	schema: z.object({
		title: z.string(),
		description: z.string().nullish().transform((v) => v ?? ''),
		date: z.coerce.date(),
		link: z.url().nullish(),
		repo: z.url().nullish(),
		tags,
		draft: z.boolean().default(false),
	}),
});

const talks = defineCollection({
	loader: glob({ base: './src/content/talks', pattern }),
	schema: z.object({
		title: z.string(),
		event: z.string(),
		date: z.coerce.date(),
		description: z.string().nullish().transform((v) => v ?? ''),
		slides: z.url().nullish(),
		video: z.url().nullish(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog, projects, talks };
