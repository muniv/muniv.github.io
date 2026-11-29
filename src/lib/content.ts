import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES } from '../consts';
import { slugify } from './slug';

export { slugify };

// draft: true 인 항목은 로컬 미리보기(npm run dev)에서만 보이고, 배포본에는 빠집니다.
const visible = (entry: { data: { draft: boolean } }) => !import.meta.env.PROD || !entry.data.draft;

export type Post = CollectionEntry<'blog'>;

export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', visible);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects() {
	const items = await getCollection('projects', visible);
	return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getTalks() {
	const items = await getCollection('talks', visible);
	return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export type Category = (typeof CATEGORIES)[number];

// 글의 주소가 "분류/글이름" 형태면 앞부분이 분류입니다.
export function getCategory(post: Post): Category | undefined {
	const [first, rest] = post.id.split('/');
	return rest ? CATEGORIES.find((c) => c.slug === first) : undefined;
}

export interface Series {
	name: string;
	slug: string;
	posts: Post[];
}

// 시리즈 안의 글은 seriesOrder 순, 없으면 오래된 글부터 정렬합니다.
export async function getSeries(): Promise<Series[]> {
	const posts = await getPosts();
	const map = new Map<string, Post[]>();
	for (const post of posts) {
		const name = post.data.series;
		if (!name) continue;
		map.set(name, [...(map.get(name) ?? []), post]);
	}
	return [...map.entries()].map(([name, list]) => ({
		name,
		slug: slugify(name),
		posts: list.sort(
			(a, b) =>
				(a.data.seriesOrder ?? Infinity) - (b.data.seriesOrder ?? Infinity) ||
				a.data.pubDate.valueOf() - b.data.pubDate.valueOf(),
		),
	}));
}

export function formatDate(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, '0');
	const d = String(date.getDate()).padStart(2, '0');
	return `${y}.${m}.${d}`;
}
