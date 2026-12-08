import { buttonVariants } from "@fk-furniture-interior/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { type BlogImage, BlogPhoto } from "./blog-photo";
import { BlogPostTitle } from "./blog-post-title";
import { blogGutter } from "./blog-styles";

interface BlogFeatureProps {
	post: {
		excerpt: string;
		image: BlogImage;
		slug: string;
		subtitle: string;
		title: string;
	};
}

export function BlogFeature({ post }: BlogFeatureProps) {
	const titleId = `featured-${post.slug}`;

	return (
		<article
			aria-labelledby={titleId}
			className={`grid items-center gap-[clamp(1.5rem,5vw,5rem)] pt-[clamp(2rem,5vw,5rem)] pb-[clamp(3rem,7vw,6rem)] min-[55rem]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] ${blogGutter}`}
		>
			<BlogPhoto image={post.image} />
			<div>
				<BlogPostTitle
					as="h2"
					id={titleId}
					subtitle={post.subtitle}
					title={post.title}
				/>
				<p className="mt-4 mb-6 max-w-[43ch] text-pretty text-[clamp(1rem,0.95rem+0.25vw,1.1875rem)] text-muted-foreground leading-[1.65]">
					{post.excerpt}
				</p>
				<Link
					aria-describedby={titleId}
					className={buttonVariants({ className: "min-h-11" })}
					params={{ slug: post.slug }}
					to="/blog/$slug/"
				>
					Read the article
					<ArrowRight aria-hidden="true" size={16} />
				</Link>
			</div>
		</article>
	);
}
