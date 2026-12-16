import type { ProjectImage } from "./project-images";

interface ProjectPictureProps {
	className?: string;
	image: ProjectImage;
	loading?: "eager" | "lazy";
	priority?: boolean;
	sizes: string;
}

export function ProjectPicture({
	className,
	image,
	loading = "lazy",
	priority = false,
	sizes,
}: ProjectPictureProps) {
	return (
		<picture className="block">
			{image.avifSrcSet ? (
				<source sizes={sizes} srcSet={image.avifSrcSet} type="image/avif" />
			) : null}
			<img
				alt={image.alt}
				className={className}
				decoding="async"
				fetchPriority={priority ? "high" : "low"}
				height={image.height}
				loading={priority ? "eager" : loading}
				sizes={sizes}
				src={image.src}
				srcSet={image.srcSet}
				width={image.width}
			/>
		</picture>
	);
}
