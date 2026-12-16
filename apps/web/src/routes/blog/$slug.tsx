import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { BlogArticle } from "@/components/blog/blog-article";
import { BlogLayout } from "@/components/blog/blog-layout";
import { getBlogPost } from "@/components/blog/blog-posts";
import { blogTextLink } from "@/components/blog/blog-styles";
import { jsonLd, pageHead, siteName } from "@/lib/seo";
import { siteUrl } from "@/lib/site-urls";

export const Route = createFileRoute("/blog/$slug")({
	loader: ({ params }) => {
		const post = getBlogPost(params.slug);
		if (!post) {
			throw notFound();
		}
		return post;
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
		const url = siteUrl(post.path);
		const author = {
			"@type": "Organization",
			name: siteName,
			url: siteUrl("/"),
		};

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
					inLanguage: "en-IN",
					isPartOf: { "@type": "CollectionPage", url: siteUrl("/blog/") },
					headline: `${post.title} – ${post.subtitle}`,
					description: post.description,
					url,
					image: {
						"@type": "ImageObject",
						caption: post.image.caption,
						url: siteUrl(post.image.src),
						width: post.image.width,
						height: post.image.height,
					},
					mainEntityOfPage: { "@type": "WebPage", "@id": url },
					author,
					publisher: author,
				}),
				jsonLd({
					"@type": "BreadcrumbList",
					itemListElement: [
						{
							"@type": "ListItem",
							position: 1,
							name: "Blog",
							item: siteUrl("/blog/"),
						},
						{
							"@type": "ListItem",
							position: 2,
							name: post.title,
							item: url,
						},
					],
				}),
			],
		};
	},
	component: BlogPostPage,
});

function BlogPostPage() {
	const post = Route.useLoaderData();
	const { projectSlug } = post.image;
	const relatedPost = post.relatedSlug
		? getBlogPost(post.relatedSlug)
		: undefined;

	return (
		<BlogLayout skipLabel="Skip to article" skipTo="#article-start">
			<main>
				<BlogArticle
					imageCaption={
						projectSlug ? (
							<Link
								className={blogTextLink}
								params={{ slug: projectSlug }}
								to="/projects/$slug/"
							>
								{post.image.caption}
							</Link>
						) : undefined
					}
					post={post}
					relatedPost={relatedPost}
				/>
			</main>
		</BlogLayout>
	);
}
