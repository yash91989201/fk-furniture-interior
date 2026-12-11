import type { BlogImage } from "./blog-photo";
import { furnitureManufacturer } from "./furniture-manufacturer";
import { interiorDesigner } from "./interior-designer";

interface BlogSection {
	id: string;
	label: string;
	paragraphs: readonly string[];
	title: string;
}

export interface BlogPost {
	closing: string;
	description: string;
	excerpt: string;
	image: BlogImage & { projectSlug?: string };
	introduction: readonly string[];
	path: string;
	relatedSlug?: string;
	sections: readonly BlogSection[];
	seoTitle: string;
	slug: string;
	subtitle: string;
	title: string;
}

export const blogPosts: readonly BlogPost[] = [
	interiorDesigner,
	furnitureManufacturer,
];

export function getBlogPost(slug: string) {
	return blogPosts.find((post) => post.slug === slug);
}
