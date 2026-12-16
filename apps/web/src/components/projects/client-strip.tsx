import { Link, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";

import {
	getClientProjects,
	projectClients,
	projectsBody,
	projectsLabel,
	projectsSection,
	projectsTitle,
} from "./content";

export function ClientStrip() {
	const hash = useLocation({ select: (location) => location.hash });
	useEffect(() => {
		if (hash !== "project-clients") {
			return;
		}
		document.getElementById("project-clients")?.focus({ preventScroll: true });
	}, [hash]);

	return (
		<section
			aria-labelledby="client-strip-title"
			className={`${projectsSection} border-border border-b bg-secondary text-secondary-foreground`}
			id="project-clients"
			tabIndex={-1}
		>
			<div className="grid gap-[clamp(1.75rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
				<div>
					<p className={`${projectsLabel} text-secondary-foreground/75`}>
						Client list from our company profile
					</p>
					<h2
						className={`${projectsTitle} mt-[0.9rem] max-w-[14ch]`}
						id="client-strip-title"
					>
						Our Customers
					</h2>
					<p
						className={`${projectsBody} mt-[1rem] max-w-[36ch] text-secondary-foreground/80`}
					>
						Names as listed in the FK Furniture &amp; Interior company profile.
						Links appear only where published work is documented on this site.
					</p>
				</div>
				<ul className="m-0 grid list-none grid-cols-1 gap-x-[clamp(1rem,3vw,3rem)] p-0 sm:grid-cols-2 lg:grid-cols-3">
					{projectClients.map((client) => {
						const linkedProjects = getClientProjects(client);
						return (
							<li
								className="border-secondary-foreground/20 border-t py-[0.85rem] font-heading font-medium text-[clamp(1.05rem,0.95rem+0.35vw,1.3rem)] leading-[1.25] tracking-[-0.01em]"
								key={client}
							>
								<span className="block">{client}</span>
								{linkedProjects.length > 0 && (
									<ul className="m-0 mt-[0.35rem] list-none space-y-[0.2rem] p-0 font-normal font-sans text-[0.875rem]">
										{linkedProjects.map((project) => (
											<li key={project.slug}>
												<Link
													className="underline decoration-1 underline-offset-4"
													params={{ slug: project.slug }}
													to="/projects/$slug/"
												>
													{project.name === client
														? (project.location ?? "View project")
														: project.name}
												</Link>
											</li>
										))}
									</ul>
								)}
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
