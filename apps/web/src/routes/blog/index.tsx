import { createFileRoute } from "@tanstack/react-router";

import { BlogFeature } from "@/components/blog/blog-feature";
import { BlogIntro } from "@/components/blog/blog-intro";
import { BlogLayout } from "@/components/blog/blog-layout";
import { blogPosts } from "@/components/blog/blog-posts";
import { jsonLd, pageHead } from "@/lib/seo";
import { siteUrl } from "@/lib/site-urls";

const blogPath = "/blog/";
const blogTitle = "Furniture & Interior Design Blog";
const blogDescription =
	"Read Delhi NCR guides on choosing an interior designer, planning home and commercial interiors, and sourcing custom furniture for homes, offices and hotels.";

export const Route = createFileRoute("/blog/")({
	component: BlogComponent,
	head: () => ({
		...pageHead({
			title: "Interior Design & Furniture Blog | FK Furniture Delhi NCR",
			description: blogDescription,
			path: blogPath,
		}),
		scripts: [
			jsonLd({
				"@type": "CollectionPage",
				name: blogTitle,
				url: siteUrl(blogPath),
				description: blogDescription,
				mainEntity: {
					"@type": "ItemList",
					itemListElement: blogPosts.map((post, index) => ({
						"@type": "ListItem",
						position: index + 1,
						name: post.title,
						url: siteUrl(post.path),
					})),
				},
			}),
		],
	}),
});

function BlogComponent() {
	return (
		<BlogLayout skipLabel="Skip to content" skipTo="#blog-content">
			<main id="blog-content">
				<BlogIntro />
				{blogPosts.map((post, index) => (
					<BlogFeature key={post.slug} post={post} priority={index === 0} />
				))}
			</main>
		</BlogLayout>
	);
}
