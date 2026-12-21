import { bespokeFurnitureDesign } from "./bespoke-furniture-design";
import { bestInteriorDesignerCompany } from "./best-interior-designer-company";
import type { BlogImage } from "./blog-photo";
import { furnitureManufacturer } from "./furniture-manufacturer";
import { homeInteriorDesigners } from "./home-interior-designers";
import { howToChooseAnInteriorDesigner } from "./how-to-choose-an-interior-designer";
import { interiorDesigner } from "./interior-designer";
import { luxuryFurnitureManufacturer } from "./luxury-furniture-manufacturer";
import { modularFurnitureManufacturer } from "./modular-furniture-manufacturer";
import { residentialInteriorDesigner } from "./residential-interior-designer";
import { smallHomeInteriorDesignIdeas } from "./small-home-interior-design-ideas";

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
	howToChooseAnInteriorDesigner,
	smallHomeInteriorDesignIdeas,
	bespokeFurnitureDesign,
	modularFurnitureManufacturer,
	residentialInteriorDesigner,
	luxuryFurnitureManufacturer,
	interiorDesigner,
	bestInteriorDesignerCompany,
	homeInteriorDesigners,
	furnitureManufacturer,
];

export function getBlogPost(slug: string) {
	return blogPosts.find((post) => post.slug === slug);
}
