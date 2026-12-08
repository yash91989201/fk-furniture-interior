import { buttonVariants } from "@fk-furniture-interior/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { siteName } from "@/lib/seo";

import { type BlogImage, BlogPhoto } from "./blog-photo";
import { BlogPostTitle } from "./blog-post-title";
import { blogAnchorOffset, blogGutter, blogTextLink } from "./blog-styles";

interface BlogSection {
	id: string;
	label: string;
	paragraphs: readonly string[];
	title: string;
}

interface BlogArticleProps {
	imageCaption?: ReactNode;
	post: {
		closing: string;
		image: BlogImage;
		introduction: readonly string[];
		sections: readonly BlogSection[];
		subtitle: string;
		title: string;
	};
}

const blogActionLink = `inline-flex min-h-11 items-center gap-2 text-sm ${blogTextLink}`;

export function BlogArticle({ imageCaption, post }: BlogArticleProps) {
	return (
		<article aria-labelledby="article-title">
			<header
				className={`pt-[calc(var(--home-nav-compact)+clamp(1rem,3vw,2rem))] pb-[clamp(1.75rem,4vw,3.5rem)] ${blogGutter}`}
			>
				<Link className={blogActionLink} to="/blog/">
					<ArrowLeft aria-hidden="true" size={16} />
					All articles
				</Link>
				<BlogPostTitle
					as="h1"
					id="article-title"
					subtitle={post.subtitle}
					title={post.title}
				/>
				<p className="mt-5 text-muted-foreground text-sm/normal">
					By {siteName}
				</p>
			</header>
			<div className={`pb-[clamp(3rem,7vw,6rem)] ${blogGutter}`}>
				<BlogPhoto caption={imageCaption} cover image={post.image} />
				<div
					className={`mx-auto mt-[clamp(2.5rem,6vw,5rem)] grid max-w-[75rem] gap-[clamp(2.5rem,5vw,5rem)] min-[55rem]:grid-cols-[minmax(12rem,1fr)_minmax(0,3fr)] ${blogAnchorOffset}`}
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
						<BlogArticleActions />
					</div>
				</div>
			</div>
		</article>
	);
}

function BlogContents({ sections }: { sections: readonly BlogSection[] }) {
	return (
		<nav
			aria-labelledby="article-contents"
			className="self-start border-border border-y py-4 min-[55rem]:sticky min-[55rem]:top-[calc(var(--home-nav-compact)+1.25rem)]"
		>
			<h2
				className="font-sans font-semibold text-sm/[1.5]"
				id="article-contents"
			>
				In this article
			</h2>
			<ul className="mt-2 grid list-none gap-x-4 gap-y-1 min-[22.5rem]:max-[55rem]:grid-cols-2">
				{sections.map(({ id, label }) => (
					<li key={id}>
						<a
							className={`inline-flex min-h-11 items-center text-sm/[1.45] ${blogTextLink}`}
							href={`#${id}`}
						>
							{label}
						</a>
					</li>
				))}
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
				Explore our services
				<ArrowUpRight aria-hidden="true" size={16} />
			</Link>
			<Link className={blogActionLink} to="/contact/">
				Discuss your project
			</Link>
		</div>
	);
}
