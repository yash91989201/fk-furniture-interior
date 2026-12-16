import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { type MouseEvent, useCallback } from "react";

import {
	type GalleryCategoryId,
	type GalleryWork,
	galleryCategories,
	gallerySection,
	galleryTitle,
	galleryWorks,
} from "./content";

const aspects = {
	standard: "aspect-[4/3]",
	tall: "aspect-[3/4]",
	wide: "aspect-[16/10]",
} as const;

const standardSizes =
	"(max-width: 39.99rem) 100vw, (max-width: 63.99rem) 50vw, 33vw";
const wideSizes = "(max-width: 63.99rem) 100vw, 66vw";

export function GalleryGrid({
	active,
	onOpen,
}: {
	active: GalleryCategoryId;
	onOpen: (work: GalleryWork, trigger: HTMLElement) => void;
}) {
	const works =
		active === "all"
			? galleryWorks
			: galleryWorks.filter((work) => work.category === active);
	const activeCategory = galleryCategories.find(
		(category) => category.id === active
	);

	const handleWorkClick = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			const work = galleryWorks.find(
				(item) => item.reference === event.currentTarget.dataset.reference
			);
			if (work) {
				onOpen(work, event.currentTarget);
			}
		},
		[onOpen]
	);

	return (
		<section
			aria-labelledby="gallery-work-title"
			className={`${gallerySection} bg-background`}
			id="gallery-work"
		>
			<div className="flex flex-col gap-3 border-border border-b pb-[1.25rem] sm:flex-row sm:items-end sm:justify-between">
				<h2 className={galleryTitle} id="gallery-work-title">
					Selected work
				</h2>
				<p className="m-0 max-w-[36ch] text-[0.8125rem] text-muted-foreground leading-[1.55] sm:text-right">
					{activeCategory?.label ?? "All work"} · {works.length}{" "}
					{works.length === 1 ? "photograph" : "photographs"}
				</p>
			</div>
			<ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 pt-[clamp(2rem,4vw,3rem)] sm:grid-cols-2 lg:grid-cols-3">
				{works.map((work) => {
					const sizes = work.emphasis === "wide" ? wideSizes : standardSizes;

					return (
						<li
							className={work.emphasis === "wide" ? "sm:col-span-2" : undefined}
							key={work.reference}
						>
							<article className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-foreground/50">
								<button
									aria-label={`Open ${work.space} full view`}
									className="block w-full overflow-hidden bg-muted text-left focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
									data-reference={work.reference}
									onClick={handleWorkClick}
									type="button"
								>
									<picture>
										{work.image.avifSrcSet ? (
											<source
												sizes={sizes}
												srcSet={work.image.avifSrcSet}
												type="image/avif"
											/>
										) : null}
										<img
											alt={work.image.alt}
											className={`block w-full object-cover transition-transform duration-[0.7s] ease-[var(--home-ease)] group-hover:scale-[1.02] motion-reduce:transition-none ${aspects[work.emphasis ?? "standard"]}`}
											decoding="async"
											fetchPriority="low"
											height={work.image.height}
											loading="lazy"
											sizes={sizes}
											src={work.image.src}
											srcSet={work.image.srcSet}
											width={work.image.width}
										/>
									</picture>
								</button>
								<div className="flex flex-1 flex-col gap-[0.55rem] p-[clamp(1rem,2vw,1.5rem)]">
									<div className="flex items-start justify-between gap-4">
										<h3 className="m-0 font-heading font-medium text-[clamp(1.2rem,1.05rem+0.5vw,1.5rem)] leading-[1.15] tracking-[-0.01em]">
											{work.space}
										</h3>
										<span className="shrink-0 pt-[0.2rem] font-sans text-[0.625rem] text-muted-foreground tracking-[0.12em]">
											{work.reference}
										</span>
									</div>
									<p className="m-0 text-[0.8125rem] text-muted-foreground leading-[1.55]">
										{work.scope}
									</p>
									<p className="m-0 text-[0.75rem] text-muted-foreground leading-[1.5]">
										{work.project.name}
										{work.project.location
											? ` · ${work.project.location}`
											: null}
									</p>
									<div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-[0.75rem]">
										<button
											className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[0.75rem] tracking-[0.04em] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
											data-reference={work.reference}
											onClick={handleWorkClick}
											type="button"
										>
											View photograph
											<span className="sr-only">: {work.space}</span>
											<ArrowUpRight
												aria-hidden="true"
												className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
												size={15}
											/>
										</button>
										<Link
											className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[0.75rem] tracking-[0.04em] underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
											params={{ slug: work.project.slug }}
											to="/projects/$slug/"
										>
											View {work.project.name}
											<span className="sr-only">project</span>
										</Link>
									</div>
								</div>
							</article>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
