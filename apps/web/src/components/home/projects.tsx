/** biome-ignore-all lint/performance/noJsxPropsBind: slide controls close over current navigation */
import { buttonVariants } from "@fk-furniture-interior/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
	categoryLabel,
	orderFeaturedProjects,
	type Project,
	projects,
} from "@/components/projects/content";

export function Projects({
	catalogue = projects,
}: {
	catalogue?: readonly Project[];
} = {}) {
	const slides = orderFeaturedProjects(catalogue);
	const [selected, setSelected] = useState(0);
	const project = slides[selected];
	const total = slides.length;
	const hasMultiple = total > 1;
	const position = selected + 1;
	const meta = `${categoryLabel(project.category)}${project.location ? ` · ${project.location}` : ""}`;

	function showPrevious() {
		setSelected((index) => (index - 1 + total) % total);
	}

	function showNext() {
		setSelected((index) => (index + 1) % total);
	}

	return (
		<section className="home-section home-projects-cinema" id="fk-projects">
			<div className="home-cinema-cover">
				<img
					alt={project.image.alt}
					className="home-cinema-img"
					decoding="async"
					fetchPriority="low"
					height={project.image.height}
					loading="lazy"
					sizes="100vw"
					src={project.image.src}
					srcSet={project.image.srcSet}
					width={project.image.width}
				/>
				<div className="home-cinema-caption">
					<div className="home-cinema-head">
						<h2>Selected project</h2>
						{hasMultiple ? (
							<nav aria-label="Project slides" className="home-cinema-controls">
								<button
									aria-label="Previous project"
									onClick={showPrevious}
									type="button"
								>
									<ChevronLeft aria-hidden="true" size={18} />
								</button>
								<p aria-hidden="true" className="home-cinema-position">
									{position} / {total}
								</p>
								<button
									aria-label="Next project"
									onClick={showNext}
									type="button"
								>
									<ChevronRight aria-hidden="true" size={18} />
								</button>
							</nav>
						) : null}
					</div>
					<h3 className="home-cinema-title">{project.name}</h3>
					<p className="home-cinema-meta">{meta}</p>
				</div>
			</div>
			<div className="home-cinema-foot">
				<p className="home-cinema-scope">{project.summary}</p>
				<div className="home-cinema-actions">
					<Link
						className={buttonVariants()}
						params={{ slug: project.slug }}
						to="/projects/$slug/"
					>
						View project
					</Link>
					<Link className="home-cinema-alt" to="/projects/">
						Other projects
					</Link>
					<a className="home-cinema-alt" href="#fk-enquiry">
						Discuss a similar project
					</a>
				</div>
			</div>
			{hasMultiple ? (
				<span aria-live="polite" className="sr-only">
					Project {position} of {total}: {project.name}
				</span>
			) : null}
		</section>
	);
}
