import { buttonVariants } from "@fk-furniture-interior/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { useMemo } from "react";

import { useActiveSection } from "@/hooks/use-active-section";
import { siteName } from "@/lib/seo";

import { BlogPhoto } from "./blog-photo";
import { BlogPostTitle } from "./blog-post-title";
import type { BlogPost } from "./blog-posts";
import { blogAnchorOffset, blogGutter, blogTextLink } from "./blog-styles";

interface BlogArticleProps {
	imageCaption?: ReactNode;
	post: BlogPost;
	relatedPost?: Pick<BlogPost, "slug" | "title">;
}

const blogActionLink = `inline-flex min-h-11 items-center gap-2 text-sm ${blogTextLink}`;

export function BlogArticle({
	imageCaption,
	post,
	relatedPost,
}: BlogArticleProps) {
	return (
		<article aria-labelledby="article-title">
			<header
				className={`pt-[calc(var(--home-nav-compact)+clamp(0.75rem,2.5vw,2rem))] pb-[clamp(1.5rem,3vw,2.75rem)] ${blogGutter}`}
			>
				<div className="mx-auto max-w-7xl">
					<Link className={blogActionLink} to="/blog/">
						<ArrowLeft aria-hidden="true" size={16} />
						Blog
					</Link>
					<BlogPostTitle
						as="h1"
						id="article-title"
						subtitle={post.subtitle}
						title={post.title}
					/>
					<p className="mt-4 text-muted-foreground text-sm/normal">
						By {siteName}
					</p>
				</div>
			</header>
			<div className={`pb-[clamp(3rem,7vw,6rem)] ${blogGutter}`}>
				<BlogPhoto caption={imageCaption} image={post.image} />
				<div
					className={`mx-auto mt-[clamp(1.75rem,5vw,4rem)] grid max-w-[75rem] gap-[clamp(1.75rem,4vw,4rem)] min-[56rem]:grid-cols-[minmax(12rem,1fr)_minmax(0,3fr)] ${blogAnchorOffset}`}
					id="article-start"
				>
					<BlogContents sections={post.sections} />
					<div className="max-w-[69ch] text-[clamp(1.0625rem,1rem+0.22vw,1.1875rem)] leading-[1.75]">
						{post.introduction.map((paragraph) => (
							<p className="mb-[1em]" key={paragraph}>
								{paragraph}
							</p>
						))}
						{post.sections.map(({ id, paragraphs, title }) => (
							<section
								aria-labelledby={id}
								className="mt-[clamp(2rem,4vw,3.25rem)]"
								key={id}
							>
								<h2
									className={`mb-[0.7em] text-balance font-heading font-medium text-[clamp(1.85rem,1.4rem+1.3vw,2.7rem)] leading-[1.12] tracking-[-0.025em] ${blogAnchorOffset}`}
									id={id}
								>
									{title}
								</h2>
								{paragraphs.map((paragraph) => (
									<p className="mb-[1em]" key={paragraph}>
										{paragraph}
									</p>
								))}
							</section>
						))}
						<p className="mb-[1em]">{post.closing}</p>
						{relatedPost ? (
							<p className="mt-8 text-base">
								Also read{" "}
								<Link
									className={blogTextLink}
									params={{ slug: relatedPost.slug }}
									to="/blog/$slug/"
								>
									{relatedPost.title}
								</Link>
							</p>
						) : null}
						<BlogArticleActions />
					</div>
				</div>
			</div>
		</article>
	);
}

function BlogContents({ sections }: { sections: BlogPost["sections"] }) {
	const sectionIds = useMemo(
		() => ["article-start", ...sections.map(({ id }) => id)],
		[sections]
	);
	const activeId = useActiveSection(sectionIds);

	return (
		<nav
			aria-labelledby="article-contents"
			className="self-start border-border border-y py-4 min-[56rem]:sticky min-[56rem]:top-[calc(var(--home-nav-compact)+1.25rem)]"
		>
			<h2
				className="font-sans font-semibold text-sm/[1.5]"
				id="article-contents"
			>
				In this article
			</h2>
			<ul className="mt-2 grid list-none gap-x-4 gap-y-1 min-[22.5rem]:max-[56rem]:grid-cols-2">
				{sections.map(({ id, label }) => {
					const active = activeId === id;
					return (
						<li key={id}>
							<a
								aria-current={active ? "location" : undefined}
								className={`flex min-h-11 items-center py-1 text-sm/[1.45] decoration-1 underline-offset-[0.24em] hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 ${active ? "underline decoration-current" : "no-underline decoration-muted-foreground"}`}
								href={`#${id}`}
							>
								{label}
							</a>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}

function BlogArticleActions() {
	return (
		<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-border border-t pt-6">
			<Link
				className={buttonVariants({ className: "min-h-11" })}
				to="/services/"
			>
				Explore furniture and interior design services
				<ArrowUpRight aria-hidden="true" size={16} />
			</Link>
			<Link className={blogActionLink} to="/contact/">
				Discuss your project
			</Link>
		</div>
	);
}
