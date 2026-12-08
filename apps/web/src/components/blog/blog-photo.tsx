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
	cover?: boolean;
	image: BlogImage;
}

export function BlogPhoto({
	cover = false,
	image,
	caption = image.caption,
}: BlogPhotoProps) {
	return (
		<figure className="m-0 min-w-0">
			<img
				alt={image.alt}
				className={`block h-auto w-full bg-muted object-cover ${cover ? "aspect-video" : "aspect-3/2"}`}
				decoding="async"
				fetchPriority="high"
				height={image.height}
				sizes={
					cover
						? "(min-width: 90rem) 80rem, 92vw"
						: "(min-width: 55rem) 49vw, 92vw"
				}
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
