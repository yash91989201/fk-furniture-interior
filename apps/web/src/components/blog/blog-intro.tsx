import { blogGutter } from "./blog-styles";

export function BlogIntro() {
	return (
		<section
			aria-labelledby="blog-title"
			className={`border-secondary border-b bg-[color-mix(in_oklab,var(--secondary),var(--primary)_4%)] pt-[calc(var(--home-nav-compact)+clamp(3rem,7vw,5.5rem))] pb-[clamp(3rem,6vw,5rem)] text-background ${blogGutter}`}
		>
			<h1
				className="motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-3 text-balance font-heading font-medium text-[clamp(3.25rem,8vw,6rem)] text-card italic leading-none tracking-[-0.03em] motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:duration-700 motion-safe:ease-(--home-ease)"
				id="blog-title"
			>
				Furniture &amp; Interior Design Blog
			</h1>
			<p className="mt-[clamp(1.5rem,3vw,2.25rem)] max-w-[40ch] text-pretty text-[color:color-mix(in_oklab,var(--background)_88%,var(--primary))] text-[length:var(--hero-body)] leading-[1.75] tracking-[0.01em]">
				Notes on furniture, interiors and the work behind them.
			</p>
		</section>
	);
}
