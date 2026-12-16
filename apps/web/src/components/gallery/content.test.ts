import { describe, expect, it } from "bun:test";
import { projects } from "@/components/projects/content";
import { projectImages } from "@/components/projects/project-images";

import {
	describeGallery,
	type GalleryProject,
	getGalleryCategories,
	getGalleryWorks,
} from "./content";

const resort = projects.find((project) => project.slug === "resort-de-coracao");
if (!resort) {
	throw new Error("Resort De Coracao fixture missing");
}

const originalScenes: Record<string, string> = {
	"RDC-01": projectImages.lobbyLounge.src,
	"RDC-02": projectImages.guestRoomBed.src,
	"RDC-03": projectImages.lounge.src,
	"RDC-04": projectImages.dining.src,
};

const newProjects: readonly GalleryProject[] = [
	{
		name: "Hotel Omega, Sector 45 Gurgaon",
		slug: "hotel-omega-sector-45-gurgaon",
	},
	{
		name: "Visakhapatnam airport waiting lounge",
		slug: "visakhapatnam-airport-lounge",
	},
	{ name: "Ranchi airport waiting lounge", slug: "ranchi-airport-lounge" },
	{ name: "Amritsar airport waiting lounge", slug: "amritsar-airport-lounge" },
	{
		name: "Amritsar railway station rail coach restaurant",
		slug: "amritsar-rail-coach-restaurant",
	},
	{ name: "Nagpur airport air lounge", slug: "nagpur-airport-lounge" },
	{ name: "Andhra House", slug: "andhra-house" },
];

describe("gallery content", () => {
	it("keeps RDC-01 through RDC-04 on their original scenes", () => {
		const works = getGalleryWorks([resort]);
		const sources = new Map(
			works.map((work) => [work.reference, work.image.src])
		);
		expect([...sources]).toEqual(Object.entries(originalScenes));
	});

	it("keeps references stable after insertion, reorder and filtering", () => {
		const all = getGalleryWorks([resort, ...newProjects]);
		const reordered = getGalleryWorks(
			[...newProjects].reverse().concat(resort)
		);

		expect(new Set(all.map((work) => work.reference)).size).toBe(all.length);
		for (const works of [all, reordered]) {
			const rdc = works.filter((work) => work.reference.startsWith("RDC-"));
			const sources = new Map(
				rdc.map((work) => [work.reference, work.image.src])
			);
			expect([...sources].sort()).toEqual(
				Object.entries(originalScenes).sort()
			);
		}

		const filtered = all.filter(
			(work) => work.category === "hotel-guest-rooms"
		);
		const filteredSources = new Map(
			filtered.map((work) => [work.reference, work.image.src])
		);
		expect(filteredSources.get("RDC-02")).toBe(originalScenes["RDC-02"]);
		expect(filtered.some((work) => work.reference === "HO-GR-01")).toBe(true);
	});

	it("joins published project slugs and hides unpublished entries", () => {
		const single = getGalleryWorks([resort]);
		expect(single).toHaveLength(4);
		expect(
			single.every((work) => work.project.slug === "resort-de-coracao")
		).toBe(true);

		const all = getGalleryWorks([resort, ...newProjects]);
		const expected = new Map([
			["hotel-omega-sector-45-gurgaon", "HO-GR-01"],
			["visakhapatnam-airport-lounge", "VZ-LG-01"],
			["ranchi-airport-lounge", "RN-LG-01"],
			["amritsar-airport-lounge", "AS-LG-01"],
			["amritsar-rail-coach-restaurant", "AS-RC-01"],
			["nagpur-airport-lounge", "NG-LG-01"],
			["andhra-house", "AH-DN-01"],
		]);

		for (const project of newProjects) {
			const projectWorks = all.filter(
				(work) => work.project.slug === project.slug
			);
			expect(projectWorks).toHaveLength(1);
			expect(projectWorks[0]?.reference).toBe(expected.get(project.slug));
			expect(projectWorks[0]?.project.name).toBe(project.name);
			expect(projectWorks[0]?.image.alt.length).toBeGreaterThan(0);
			expect(projectWorks[0]?.image.avifSrcSet).toContain(".avif");
		}
	});

	it("derives nonempty filters and their counts", () => {
		const single = getGalleryWorks([resort]);
		expect(getGalleryCategories(single).map((category) => category.id)).toEqual(
			["all", "hotel-guest-rooms", "lobby-reception", "restaurants-banquets"]
		);

		const all = getGalleryWorks([resort, ...newProjects]);
		expect(getGalleryCategories(all).map((category) => category.id)).toEqual([
			"all",
			"hotel-guest-rooms",
			"lobby-reception",
			"restaurants-banquets",
			"airport-lounges",
		]);

		const count = (categoryId: string) =>
			all.filter((work) => work.category === categoryId).length;

		expect(all.length).toBe(11);
		expect(count("hotel-guest-rooms")).toBe(2);
		expect(count("lobby-reception")).toBe(2);
		expect(count("restaurants-banquets")).toBe(3);
		expect(count("airport-lounges")).toBe(4);
	});

	it("describes the published collection without fixed single-resort claims", () => {
		expect(describeGallery(getGalleryWorks([resort]))).toContain(
			"Resort De Coracao in Tapovan, Rishikesh"
		);

		const all = getGalleryWorks([resort, ...newProjects]);
		const description = describeGallery(all);
		expect(description).toContain("8 FK Furniture & Interior projects");
		expect(description).toContain("airport lounges");
		expect(description).toContain("restaurants & banquets");
	});
});
