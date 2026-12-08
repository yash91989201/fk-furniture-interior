import { createFileRoute } from "@tanstack/react-router";

import { BlogFeature } from "@/components/blog/blog-feature";
import { BlogIntro } from "@/components/blog/blog-intro";
import { BlogLayout } from "@/components/blog/blog-layout";
import { furnitureManufacturer } from "@/components/blog/furniture-manufacturer";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
	component: BlogComponent,
	head: () =>
		pageHead({
			title: "Furniture & Interior Design Blog | FK Furniture Delhi NCR",
			description:
				"Explore custom furniture manufacturing and interior design with FK Furniture & Interior in Delhi NCR, including furniture for homes, offices, hotels and resorts.",
			path: "/blog/",
		}),
});

function BlogComponent() {
	return (
		<BlogLayout skipLabel="Skip to content" skipTo="#blog-content">
			<main id="blog-content">
				<BlogIntro />
				<BlogFeature post={furnitureManufacturer} />
			</main>
		</BlogLayout>
	);
}
