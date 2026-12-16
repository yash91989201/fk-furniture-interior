import { blogGutter, blogLead, blogMutedOnDark } from "./blog-styles";

export function BlogIntro() {
	return (
		<section
			aria-labelledby="blog-title"
			className={`border-secondary border-b bg-[color-mix(in_oklab,var(--secondary),var(--primary)_4%)] pt-[calc(var(--home-nav-compact)+clamp(2.25rem,6vw,5.5rem))] pb-[clamp(1.875rem,5vw,4.5rem)] text-background ${blogGutter}`}
		>
			<h1
				className="motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-3 text-balance font-heading font-medium text-[clamp(2.65rem,7.5vw,6rem)] text-card italic leading-none tracking-[-0.03em] motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:duration-700 motion-safe:ease-(--home-ease)"
				id="blog-title"
			>
				Furniture &amp; Interior Design Blog
			</h1>
			<p
				className={`mt-[clamp(1rem,2.5vw,2rem)] max-w-[40ch] ${blogLead} ${blogMutedOnDark}`}
			>
				Guides to choosing an interior designer, planning home interiors and
				sourcing custom furniture for homes, offices and hospitality spaces in
				Delhi NCR.
			</p>
		</section>
	);
}
