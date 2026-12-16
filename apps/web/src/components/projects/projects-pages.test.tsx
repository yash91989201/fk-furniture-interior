import { beforeAll, describe, expect, it } from "bun:test";

import {
	createMemoryHistory,
	createRootRoute,
	createRoute,
	createRouter,
	Outlet,
	RouterProvider,
} from "@tanstack/react-router";
import { JSDOM } from "jsdom";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { siteName } from "../../lib/seo";
import { siteOrigin } from "../../lib/site-urls";
import { Route as ProjectSlugRoute } from "../../routes/projects.$slug";
import { routeTree } from "../../routeTree.gen";
import { ProjectGallery } from "../project-detail/project-gallery";
import { ProjectHeader } from "../project-detail/project-header";
import { ProjectOverview } from "../project-detail/project-overview";
import { ProjectScope } from "../project-detail/project-scope";
import { type Project, projects } from "./content";
import { projectImages } from "./project-images";

const INDEX_TITLE = "Furniture & Interior Projects | FK Furniture";
const INDEX_HEADING = "Furniture & Interior Projects";
const renderCache = new Map<string, Promise<Document>>();

async function renderPage(path: string): Promise<Document> {
	const router = createRouter({
		history: createMemoryHistory({ initialEntries: [path] }),
		routeTree,
		trailingSlash: "always",
	});
	await router.load();
	const html = renderToStaticMarkup(createElement(RouterProvider, { router }));
	return new JSDOM(html, { url: siteOrigin }).window.document;
}

function page(path: string): Promise<Document> {
	let rendered = renderCache.get(path);
	if (!rendered) {
		rendered = renderPage(path);
		renderCache.set(path, rendered);
	}
	return rendered;
}

async function renderFixture(project: Project): Promise<Document> {
	const rootRoute = createRootRoute({ component: () => createElement(Outlet) });
	const fixtureRoute = createRoute({
		getParentRoute: () => rootRoute,
		path: "/",
		component: () =>
			createElement(
				"main",
				null,
				createElement(ProjectHeader, { project }),
				createElement(ProjectOverview, { project }),
				createElement(ProjectScope, { project }),
				createElement(ProjectGallery, { project })
			),
	});
	const router = createRouter({
		history: createMemoryHistory({ initialEntries: ["/"] }),
		routeTree: rootRoute.addChildren([fixtureRoute]),
	});
	await router.load();
	const html = renderToStaticMarkup(createElement(RouterProvider, { router }));
	return new JSDOM(html, { url: siteOrigin }).window.document;
}

function metaContent(doc: Document, key: string): string | null {
	const element = doc.querySelector(
		`meta[name="${key}"], meta[property="${key}"]`
	);
	return element?.getAttribute("content") ?? null;
}

function normalize(text: string | null | undefined): string {
	return (text ?? "").replace(/\s+/g, " ").trim();
}

function jsonLdBlocks(doc: Document): Record<string, unknown>[] {
	return [...doc.querySelectorAll('script[type="application/ld+json"]')].map(
		(script) => JSON.parse(script.textContent ?? "")
	);
}

beforeAll(async () => {
	await Promise.all([
		page("/projects/"),
		...projects.map((project) => page(`/projects/${project.slug}/`)),
	]);
});

describe("project layouts", () => {
	it("renders the existing resort with its location, facts and scope", async () => {
		const doc = await page("/projects/resort-de-coracao/");

		expect(normalize(doc.querySelector("h1")?.textContent)).toBe(
			"Resort De Coracao"
		);
		expect(doc.querySelector("#project-scope")).not.toBeNull();
		expect(doc.querySelector("#project-overview dl")).not.toBeNull();
		expect(doc.body.textContent).toContain("Tapovan, Rishikesh");
		expect(
			normalize(doc.querySelector("#project-gallery-title")?.textContent)
		).toBe("Resort De Coracao in photographs.");
	});

	it("omits location, facts and scope for a fixture without them", async () => {
		const fixture: Project = {
			category: "airport-lounges",
			facts: [],
			gallery: [projectImages.guestRoomBed],
			image: projectImages.lobbyLounge,
			intro: "Interior photographs for a fixture lounge.",
			name: "Fixture Lounge",
			overview: "Photographs show a fixture lounge interior.",
			scope: [],
			slug: "fixture-lounge",
			summary: "Fixture lounge photographs and details.",
		};
		const doc = await renderFixture(fixture);

		expect(normalize(doc.querySelector("h1")?.textContent)).toBe(
			"Fixture Lounge"
		);
		expect(doc.querySelector("#project-overview dl")).toBeNull();
		expect(doc.querySelector("#project-scope")).toBeNull();
		expect(doc.body.textContent).not.toContain("Location");
		expect(doc.body.textContent).not.toContain("·");
		expect(
			normalize(doc.querySelector("#project-gallery-title")?.textContent)
		).toBe("Fixture Lounge in photographs.");
	});

	it("hides the location row on cards without a confirmed location", async () => {
		const doc = await page("/projects/");
		const withoutLocation = doc.querySelector(
			'a[href="/projects/andhra-house/"]'
		);
		const withLocation = doc.querySelector(
			'a[href="/projects/hotel-omega-sector-45-gurgaon/"]'
		);

		expect(withoutLocation).not.toBeNull();
		expect(withLocation).not.toBeNull();
		expect(
			[...(withoutLocation?.querySelectorAll("dt") ?? [])].map((term) =>
				normalize(term.textContent)
			)
		).not.toContain("Location");
		expect(
			[...(withLocation?.querySelectorAll("dt") ?? [])].map((term) =>
				normalize(term.textContent)
			)
		).toContain("Location");
	});
});

describe("responsive project pictures", () => {
	it("keeps the WebP-only hero as fallback and lazy-loads offscreen cards", async () => {
		const doc = await page("/projects/");
		const heroSection = doc.querySelector(
			'section[aria-labelledby="projects-title"]'
		);
		const heroPicture = heroSection?.querySelector("picture");
		const heroImage = heroPicture?.querySelector("img");

		expect(heroPicture?.querySelector('source[type="image/avif"]')).toBeNull();
		expect(heroImage?.getAttribute("src")).toBe("/home/guest-bath.webp");
		expect(heroImage?.getAttribute("loading")).toBe("eager");
		expect(heroImage?.getAttribute("fetchpriority")).toBe("high");
		expect(heroImage?.getAttribute("sizes")).toBe(
			"(max-width: 63.99rem) 94vw, 55vw"
		);

		const card = doc.querySelector(
			'a[href="/projects/hotel-omega-sector-45-gurgaon/"]'
		);
		const picture = card?.querySelector("picture");
		const source = picture?.querySelector('source[type="image/avif"]');
		const image = picture?.querySelector("img");
		expect(source?.getAttribute("srcset")).toContain("-480.avif 480w");
		expect(source?.getAttribute("srcset")).toContain("-1280.avif 1280w");
		expect(source?.getAttribute("sizes")).toBe(
			"(max-width: 63.99rem) 100vw, 58vw"
		);
		expect(image?.getAttribute("src")).toBe(
			"/projects/hotel-omega-sector-45-gurgaon/hotel-omega-guest-room-1280.webp"
		);
		expect(image?.getAttribute("srcset")).toContain("-480.webp 480w");
		expect(image?.getAttribute("sizes")).toBe(
			"(max-width: 63.99rem) 100vw, 58vw"
		);
		expect(image?.getAttribute("width")).toBe("1280");
		expect(image?.getAttribute("height")).toBe("853");
		expect(image?.getAttribute("loading")).toBe("lazy");
		expect(image?.getAttribute("fetchpriority")).toBe("low");
	});

	it("uses AVIF sources with WebP fallbacks on detail covers and lazy galleries", async () => {
		const doc = await page("/projects/hotel-omega-sector-45-gurgaon/");
		const header = doc.querySelector(
			'section[aria-labelledby="project-title"]'
		);
		const cover = header?.querySelector("picture img");
		expect(cover?.getAttribute("loading")).toBe("eager");
		expect(cover?.getAttribute("fetchpriority")).toBe("high");
		expect(
			header
				?.querySelector('picture source[type="image/avif"]')
				?.getAttribute("srcset")
		).toContain("-1280.avif 1280w");
		expect(cover?.getAttribute("src")).toContain("-1280.webp");

		const galleryImages = [
			...doc.querySelectorAll("#project-gallery picture img"),
		];
		expect(galleryImages.length).toBeGreaterThan(0);
		for (const image of galleryImages) {
			expect(image.getAttribute("loading")).toBe("lazy");
			expect(image.getAttribute("fetchpriority")).toBe("low");
			const source = image
				.closest("picture")
				?.querySelector('source[type="image/avif"]');
			expect(source).not.toBeNull();
			expect(image.getAttribute("srcset")).toContain(".webp");
		}
		expect(galleryImages[0]?.getAttribute("sizes")).toBe(
			"(max-width: 63.99rem) 100vw, 92vw"
		);
		expect(galleryImages[1]?.getAttribute("sizes")).toBe(
			"(max-width: 47.99rem) 100vw, 46vw"
		);
	});

	it("falls back to WebP pictures for existing resort records", async () => {
		const doc = await page("/projects/resort-de-coracao/");
		const header = doc.querySelector(
			'section[aria-labelledby="project-title"]'
		);
		expect(header?.querySelector('source[type="image/avif"]')).toBeNull();
		expect(header?.querySelector("picture img")?.getAttribute("src")).toContain(
			".webp"
		);
		for (const picture of doc.querySelectorAll("#project-gallery picture")) {
			expect(picture.querySelector('source[type="image/avif"]')).toBeNull();
		}
	});
});

describe("project index metadata", () => {
	it("publishes index metadata and links all published projects", async () => {
		const doc = await page("/projects/");
		const canonicals = doc.querySelectorAll('link[rel="canonical"]');

		expect(canonicals).toHaveLength(1);
		expect(canonicals[0]?.getAttribute("href")).toBe(`${siteOrigin}/projects/`);
		expect(doc.title).toBe(INDEX_TITLE);
		expect(metaContent(doc, "description")).toContain("airport lounges");
		expect(normalize(doc.querySelector("h1")?.textContent)).toBe(INDEX_HEADING);

		const links = [
			...doc.querySelectorAll(
				'section[aria-labelledby="project-list-title"] a'
			),
		].map((link) => link.getAttribute("href"));
		expect(new Set(links).size).toBe(links.length);
		for (const project of projects) {
			expect(links).toContain(`/projects/${project.slug}/`);
		}
	});
});

describe("project detail metadata", () => {
	it("matches each project title, H1, description, breadcrumb, alt and canonical", async () => {
		const rendered = await Promise.all(
			projects.map(async (project) => ({
				doc: await page(`/projects/${project.slug}/`),
				project,
			}))
		);

		for (const { doc, project } of rendered) {
			const canonical = `${siteOrigin}/projects/${project.slug}/`;
			const canonicals = doc.querySelectorAll('link[rel="canonical"]');
			expect(canonicals).toHaveLength(1);
			expect(canonicals[0]?.getAttribute("href")).toBe(canonical);

			expect(doc.title).toBe(`${project.name} | ${siteName}`);
			const h1s = doc.querySelectorAll("h1");
			expect(h1s).toHaveLength(1);
			expect(normalize(h1s[0]?.textContent)).toBe(project.name);
			expect(metaContent(doc, "description")).toBe(project.intro);
			expect(metaContent(doc, "og:title")).toBe(
				`${project.name} | ${siteName}`
			);
			expect(metaContent(doc, "og:description")).toBe(project.intro);
			expect(metaContent(doc, "og:url")).toBe(canonical);
			expect(metaContent(doc, "og:image")).toBe(
				`${siteOrigin}${project.image.src}`
			);
			expect(metaContent(doc, "og:image:alt")).toBe(project.image.alt);

			const breadcrumb = doc.querySelector('nav[aria-label="Breadcrumb"]');
			const links = [...(breadcrumb?.querySelectorAll("a") ?? [])];
			expect(links[0]?.getAttribute("href")).toBe("/projects/");
			expect(normalize(links[0]?.textContent)).toBe("Projects");
			expect(
				normalize(
					breadcrumb?.querySelector('li[aria-current="page"]')?.textContent
				)
			).toBe(project.name);
			const breadcrumbs = jsonLdBlocks(doc).find(
				(block) => block["@type"] === "BreadcrumbList"
			);
			expect(breadcrumbs?.itemListElement).toEqual([
				{
					"@type": "ListItem",
					item: `${siteOrigin}/projects/`,
					name: "Projects",
					position: 1,
				},
				{
					"@type": "ListItem",
					name: project.name,
					position: 2,
				},
			]);

			const header = doc.querySelector(
				'section[aria-labelledby="project-title"]'
			);
			const coverImage = header?.querySelector("picture img");
			expect(coverImage?.getAttribute("alt")).toBe(project.image.alt);
			expect(coverImage?.getAttribute("src")).toBe(project.image.src);
			expect(normalize(header?.querySelector("figcaption")?.textContent)).toBe(
				project.image.caption
			);

			const galleryHeading = normalize(
				doc.querySelector("#project-gallery-title")?.textContent
			);
			expect(galleryHeading).toBe(`${project.name} in photographs.`);
			const galleryImages = [
				...doc.querySelectorAll("#project-gallery picture img"),
			];
			expect(galleryImages).toHaveLength(project.gallery.length);
			for (const [index, image] of galleryImages.entries()) {
				expect(image.getAttribute("alt")).toBe(project.gallery[index]?.alt);
				expect(image.getAttribute("src")).toBe(project.gallery[index]?.src);
			}
		}

		for (const key of [
			"description",
			"og:title",
			"og:image",
			"og:image:alt",
		] as const) {
			expect(
				new Set(rendered.map(({ doc }) => metaContent(doc, key))).size
			).toBe(rendered.length);
		}
	});

	it("keeps every detail page free of other project names", async () => {
		const rendered = await Promise.all(
			projects.map(async (project) => ({
				doc: await page(`/projects/${project.slug}/`),
				project,
			}))
		);

		for (const { doc, project } of rendered) {
			const text = normalize(doc.body.textContent);
			for (const other of projects) {
				if (other.slug === project.slug) {
					continue;
				}
				expect(text).not.toContain(other.name);
			}
		}
	});

	it("throws the not-found fallback for an unknown project slug", () => {
		const loader = ProjectSlugRoute.options.loader as (options: {
			params: { slug: string };
		}) => unknown;
		let thrown: unknown;
		try {
			loader({ params: { slug: "not-a-project" } });
		} catch (error) {
			thrown = error;
		}
		expect(thrown).toMatchObject({ isNotFound: true });
	});
});
