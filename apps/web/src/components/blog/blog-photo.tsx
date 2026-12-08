import type { ReactNode } from "react";

export interface BlogImage {
	alt: string;
	caption: string;
	height: number;
	src: string;
	srcSet: string;
	width: number;
}

interface BlogPhotoProps {
	caption?: ReactNode;
	image: BlogImage;
}

export function BlogPhoto({ image, caption = image.caption }: BlogPhotoProps) {
	return (
		<figure className="mx-auto max-w-7xl">
			<img
				alt={image.alt}
				className="block aspect-video h-auto w-full bg-muted object-cover md:aspect-2/1"
				decoding="async"
				fetchPriority="high"
				height={image.height}
				sizes="(min-width: 90rem) 80rem, 90vw"
				src={image.src}
				srcSet={image.srcSet}
				width={image.width}
			/>
			<figcaption className="mt-[0.65rem] text-[0.8125rem]/[1.5] text-muted-foreground">
				{caption}
			</figcaption>
		</figure>
	);
}
