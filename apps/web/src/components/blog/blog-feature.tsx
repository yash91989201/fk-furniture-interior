import { buttonVariants } from "@fk-furniture-interior/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { BlogImage } from "./blog-photo";
import { BlogPostTitle } from "./blog-post-title";
import { blogGutter, blogLead, blogMutedOnDark } from "./blog-styles";

interface BlogFeatureProps {
	post: {
		excerpt: string;
		image: BlogImage;
		slug: string;
		subtitle: string;
		title: string;
	};
	priority: boolean;
}

export function BlogFeature({ post, priority }: BlogFeatureProps) {
	const titleId = `featured-${post.slug}`;

	return (
		<article
			aria-labelledby={titleId}
			className={`pt-[clamp(1.5rem,4vw,4.5rem)] pb-[clamp(3rem,7vw,6rem)] ${blogGutter}`}
		>
			<div className="mx-auto grid max-w-[90rem] min-[56rem]:grid-cols-2 min-[80rem]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
				<div className="flex min-w-0 flex-col bg-secondary p-[clamp(1.25rem,4.5vw,4.25rem)] text-background [&_:is(a,button):focus-visible]:outline-background!">
					<BlogPostTitle
						as="h2"
						id={titleId}
						subtitle={post.subtitle}
						title={post.title}
					/>
					<p
						className={`mt-[clamp(1.25rem,2vw,1.75rem)] max-w-[46ch] ${blogLead} ${blogMutedOnDark}`}
					>
						{post.excerpt}
					</p>
					<Link
						aria-describedby={titleId}
						className={buttonVariants({
							className: "mt-[clamp(1.25rem,3vw,2rem)] min-h-11 self-start",
						})}
						params={{ slug: post.slug }}
						to="/blog/$slug/"
					>
						Read the article
						<ArrowRight aria-hidden="true" size={16} />
					</Link>
					<p
						className={`mt-auto pt-[clamp(1.25rem,3vw,2rem)] text-[0.875rem]/[1.5] tracking-[0.02em] ${blogMutedOnDark}`}
					>
						{post.image.caption}
					</p>
				</div>
				<figure className="relative m-0 aspect-4/3 overflow-hidden bg-muted min-[40rem]:aspect-video min-[56rem]:aspect-auto min-[56rem]:min-h-[22rem]">
					<img
						alt={post.image.alt}
						className="absolute inset-0 h-full w-full object-cover"
						decoding="async"
						fetchPriority={priority ? "high" : undefined}
						height={post.image.height}
						loading={priority ? undefined : "lazy"}
						sizes="(min-width: 100rem) 53rem, (min-width: 80rem) 53vw, (min-width: 56rem) 45vw, 90vw"
						src={post.image.src}
						srcSet={post.image.srcSet}
						width={post.image.width}
					/>
				</figure>
			</div>
		</article>
	);
}
