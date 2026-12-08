import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BlogArticle } from "@/components/blog/blog-article";
import { BlogLayout } from "@/components/blog/blog-layout";
import { blogTextLink } from "@/components/blog/blog-styles";
import { furnitureManufacturer } from "@/components/blog/furniture-manufacturer";
import { jsonLd, pageHead, siteName } from "@/lib/seo";
import { siteUrl } from "@/lib/site-urls";

export const Route = createFileRoute("/blog/$slug")({
	loader: ({ params }) => {
		if (params.slug !== furnitureManufacturer.slug) {
			throw notFound();
		}
		return furnitureManufacturer;
	},
	head: ({ loaderData: post }) => {
		if (!post) {
			return {
				meta: [
					{ title: `Article not found | ${siteName}` },
					{ name: "robots", content: "noindex" },
				],
			};
		}
		return {
			...pageHead({
				title: post.seoTitle,
				description: post.description,
				image: post.image,
				path: post.path,
				openGraph: { type: "article" },
			}),
			scripts: [
				jsonLd({
					"@type": "BlogPosting",
					headline: `${post.title} – ${post.subtitle}`,
					description: post.description,
					image: siteUrl(post.image.src),
					mainEntityOfPage: siteUrl(post.path),
					author: {
						"@type": "Organization",
						name: siteName,
						url: siteUrl("/"),
					},
				}),
			],
		};
	},
	component: FurnitureManufacturerArticle,
});

function FurnitureManufacturerArticle() {
	const post = Route.useLoaderData();

	return (
		<BlogLayout skipLabel="Skip to article" skipTo="#article-start">
			<main>
				<BlogArticle
					imageCaption={
						<Link
							className={blogTextLink}
							params={{ slug: "resort-de-coracao" }}
							to="/projects/$slug/"
						>
							{post.image.caption}
						</Link>
					}
					post={post}
				/>
			</main>
		</BlogLayout>
	);
}
