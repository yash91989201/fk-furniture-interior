import { describe, expect, it } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import {
	clientProjectSlugs,
	getClientProjects,
	getProject,
	orderFeaturedProjects,
	projectCategories,
	projectClients,
	projects,
} from "./content";

const expectedSlugs = [
	"amritsar-airport-lounge",
	"amritsar-rail-coach-restaurant",
	"andhra-house",
	"hotel-omega-sector-45-gurgaon",
	"nagpur-airport-lounge",
	"ranchi-airport-lounge",
	"resort-de-coracao",
	"visakhapatnam-airport-lounge",
];

const SOURCE_SET_WHITESPACE = /\s+/;

function assertSourceSetFiles(publicDir: string, srcSet: string) {
	expect(srcSet.length).toBeGreaterThan(0);
	for (const entry of srcSet.split(",")) {
		const [src = ""] = entry.trim().split(SOURCE_SET_WHITESPACE);
		expect(src.length).toBeGreaterThan(0);
		expect(existsSync(join(publicDir, src))).toBe(true);
	}
}

describe("project content", () => {
	it("keeps slugs unique and resolvable", () => {
		const slugs = projects.map((project) => project.slug);
		expect(new Set(slugs).size).toBe(slugs.length);
		for (const slug of slugs) {
			expect(getProject(slug)?.slug).toBe(slug);
		}
		expect(getProject("not-a-project")).toBeUndefined();
	});

	it("keeps the featured project first and preserves catalogue order", () => {
		const catalogue = [
			{ slug: "first" },
			{ featured: true, slug: "featured" },
			{ featured: true, slug: "also-featured" },
			{ featured: false, slug: "last" },
		];

		expect(
			orderFeaturedProjects(catalogue).map((project) => project.slug)
		).toEqual(["featured", "also-featured", "first", "last"]);
		expect(
			orderFeaturedProjects([{ slug: "only" }]).map((project) => project.slug)
		).toEqual(["only"]);
	});

	it("uses only defined sector labels", () => {
		const valid = new Set(projectCategories.map((category) => category.id));
		for (const project of projects) {
			expect(valid.has(project.category)).toBe(true);
		}
	});

	it("gives every card and gallery image a described, sized source", () => {
		const publicDir = join(import.meta.dir, "../../../public");
		for (const project of projects) {
			const images = [project.image, ...project.gallery];
			expect(
				project.gallery.some((image) => image.src === project.image.src)
			).toBe(false);
			expect(new Set(project.gallery.map((image) => image.src)).size).toBe(
				project.gallery.length
			);
			for (const image of images) {
				expect(image.alt.length).toBeGreaterThan(0);
				expect(image.src.startsWith("/")).toBe(true);
				expect(image.width).toBeGreaterThan(0);
				expect(image.height).toBeGreaterThan(0);
				expect(existsSync(join(publicDir, image.src))).toBe(true);
				assertSourceSetFiles(publicDir, image.srcSet);
				if (image.avifSrcSet) {
					assertSourceSetFiles(publicDir, image.avifSrcSet);
				}
			}
		}
		expect(new Set(projects.map((project) => project.image.src)).size).toBe(
			projects.length
		);
	});

	it("publishes all eight documented projects", () => {
		expect(projects.map((project) => project.slug).sort()).toEqual(
			expectedSlugs
		);
		expect(getProject("resort-de-coracao")?.location).toBe(
			"Tapovan, Rishikesh"
		);
		expect(getProject("andhra-house")?.location).toBeUndefined();
	});

	it("lists every named client once without requiring project names", () => {
		expect(projectClients).toHaveLength(11);
		expect(new Set(projectClients).size).toBe(projectClients.length);
		for (const client of Object.keys(clientProjectSlugs)) {
			expect(projectClients).toContain(
				client as (typeof projectClients)[number]
			);
		}
	});

	it("links only published projects for confirmed customers", () => {
		for (const [client, slugs] of Object.entries(clientProjectSlugs)) {
			expect(slugs.length).toBeGreaterThan(0);
			for (const slug of slugs) {
				expect(getProject(slug)?.slug).toBe(slug);
			}
			expect(getClientProjects(client).map((project) => project.slug)).toEqual([
				...slugs,
			]);
		}
		expect(
			getClientProjects("Resort De Coracao").map((project) => project.slug)
		).toEqual(["resort-de-coracao"]);
		expect(
			getClientProjects("Hotel Omega").map((project) => project.slug)
		).toEqual(["hotel-omega-sector-45-gurgaon"]);
		expect(
			getClientProjects("Andhra House").map((project) => project.slug)
		).toEqual(["andhra-house"]);
		expect(getClientProjects("Aroon Aviation")).toEqual([]);
		expect(getClientProjects("De Alturas Resort")).toEqual([]);
		expect(getClientProjects("Not A Client")).toEqual([]);
	});

	it("groups several properties and rejects unknown slugs", () => {
		const published = [
			{ location: "Rishikesh", name: "Multi Site", slug: "site-a" },
			{ location: "Goa", name: "Multi Site", slug: "site-b" },
		];
		const associations = {
			"Multi Site": ["site-a", "missing-project", "site-b", "site-a"],
		};

		expect(
			getClientProjects("Multi Site", associations, published).map(
				(project) => project.slug
			)
		).toEqual(["site-a", "site-b"]);
		expect(
			getClientProjects("Multi Site", { "Multi Site": ["missing-project"] })
		).toEqual([]);
	});
});
