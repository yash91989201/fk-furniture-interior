import { buttonVariants } from "@fk-furniture-interior/ui/components/button";

import { bandSrcSet, photos } from "./content";

export function Hero() {
	return (
		<section
			aria-labelledby="fk-hero-title"
			className="home-hero home-section"
			id="fk-hero"
		>
			<div aria-hidden="true" className="home-hero-media">
				<img
					alt={photos.lobbyLounge.alt}
					className="home-hero-photo"
					decoding="async"
					fetchPriority="high"
					height={1333}
					sizes="100vw"
					src={photos.lobbyLounge.src}
					srcSet={bandSrcSet(photos.lobbyLounge.src)}
					width={2000}
				/>
				<div className="home-hero-glass">
					<img
						alt=""
						decoding="async"
						fetchPriority="low"
						height={1333}
						loading="lazy"
						sizes="100vw"
						src={photos.lobbyLounge.src}
						srcSet={bandSrcSet(photos.lobbyLounge.src)}
						width={2000}
					/>
				</div>
			</div>
			<div aria-hidden="true" className="home-hero-marks">
				<span />
				<span />
				<span />
				<span />
			</div>
			<div className="home-hero-card">
				<h1 id="fk-hero-title">
					<span>Premium Furniture Manufacturing</span>{" "}
					<em>
						<span>&amp; Interior Design Solutions Pan India</span>
					</em>
				</h1>
				<p className="home-hero-lede">
					FK Furniture &amp; Interior is a furniture manufacturer based in Delhi
					NCR, offering custom furniture, interior design and turnkey interior
					solutions for hotels, resorts, homes and commercial spaces. Made in
					our own factory and installed across India.
				</p>
				<div className="home-hero-actions">
					<a className={buttonVariants()} href="#fk-projects">
						See our work
					</a>
					<a
						className={buttonVariants({
							className: "home-hero-secondary",
							variant: "link",
						})}
						href="#fk-enquiry"
					>
						Send a BOQ or brief
					</a>
				</div>
			</div>
		</section>
	);
}
