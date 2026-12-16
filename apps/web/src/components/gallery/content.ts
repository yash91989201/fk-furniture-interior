import { type Project, projects } from "@/components/projects/content";
import { projectImages } from "@/components/projects/project-images";
import { projectPhotography } from "@/components/projects/project-photography";

export const galleryCategories = [
	{ id: "all", label: "All work" },
	{
		id: "hotel-guest-rooms",
		label: "Hotel guest rooms",
	},
	{
		id: "lobby-reception",
		label: "Lobby & reception",
	},
	{
		id: "restaurants-banquets",
		label: "Restaurants & banquets",
	},
	{
		id: "airport-lounges",
		label: "Airport lounges",
	},
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];
export type GalleryCategoryId = GalleryCategory["id"];
export type GalleryWorkCategory = Exclude<GalleryCategoryId, "all">;

export interface GalleryImage {
	alt: string;
	avifSrcSet?: string;
	height: number;
	src: string;
	srcSet?: string;
	width: number;
}

export type GalleryProject = Pick<Project, "location" | "name" | "slug">;

export interface GalleryWork {
	category: GalleryWorkCategory;
	details?: { finish?: string; hardware?: string; material?: string };
	emphasis?: "standard" | "tall" | "wide";
	image: GalleryImage;
	project: GalleryProject;
	/** Stable id passed into the enquiry form. */
	reference: string;
	scope: string;
	/** The room or space shown, not a marketing project name. */
	space: string;
}

const resortSlug = "resort-de-coracao";

const legacyResortWorks: readonly Omit<GalleryWork, "project">[] = [
	{
		category: "lobby-reception",
		emphasis: "wide",
		image: projectImages.lobbyLounge,
		reference: "RDC-01",
		scope:
			"Lounge seating, brass tables and staircase in the lobby and reception area.",
		space: "Lobby and reception",
	},
	{
		category: "hotel-guest-rooms",
		image: projectImages.guestRoomBed,
		reference: "RDC-02",
		scope: "Bed, timber desk, artwork and curtains in a guest room.",
		space: "Guest room",
	},
	{
		category: "lobby-reception",
		image: projectImages.lounge,
		reference: "RDC-03",
		scope:
			"Green armchairs, a long sofa and brass tables in the reception lounge.",
		space: "Reception lounge",
	},
	{
		category: "restaurants-banquets",
		image: projectImages.dining,
		reference: "RDC-04",
		scope: "Laid tables and upholstered chairs in the resort dining room.",
		space: "Dining room",
	},
];

interface CuratedSceneMeta {
	category: GalleryWorkCategory;
	reference: string;
	space: string;
}

// Keyed by durable scene id so references stay stable across sorting and
// additions. A published project without a matching entry falls back to its
// cover scene when that cover has metadata here.
const curatedScenes: Readonly<Record<string, CuratedSceneMeta>> = {
	"amritsar-lounge-armchair-seating": {
		category: "airport-lounges",
		reference: "AS-LG-01",
		space: "Lounge seating",
	},
	"amritsar-rail-coach-interior": {
		category: "restaurants-banquets",
		reference: "AS-RC-01",
		space: "Dining carriage",
	},
	"andhra-house-dining-hall": {
		category: "restaurants-banquets",
		reference: "AH-DN-01",
		space: "Dining hall",
	},
	"hotel-omega-guest-room": {
		category: "hotel-guest-rooms",
		reference: "HO-GR-01",
		space: "Guest room",
	},
	"nagpur-lounge-armchair-row": {
		category: "airport-lounges",
		reference: "NG-LG-01",
		space: "Lounge seating",
	},
	"ranchi-lounge-buffet-seating": {
		category: "airport-lounges",
		reference: "RN-LG-01",
		space: "Lounge dining",
	},
	"visakhapatnam-lounge-booths": {
		category: "airport-lounges",
		reference: "VZ-LG-01",
		space: "Lounge seating",
	},
};

/**
 * Selected gallery entries for the currently published projects. Legacy
 * Resort De Coracao work keeps its original four references. New projects use
 * their cover scene until a curated scene selection is added.
 */
export function getGalleryWorks(
	publishedProjects: readonly GalleryProject[] = projects
): GalleryWork[] {
	const works: GalleryWork[] = [];

	for (const project of publishedProjects) {
		const attribution: GalleryProject = {
			location: project.location,
			name: project.name,
			slug: project.slug,
		};

		if (project.slug === resortSlug) {
			for (const work of legacyResortWorks) {
				works.push({ ...work, project: attribution });
			}
			continue;
		}

		const scenes = projectPhotography.filter(
			(scene) => scene.project === project.slug
		);
		const cover = scenes.find((scene) => scene.role === "cover") ?? scenes[0];
		if (!cover) {
			continue;
		}
		const meta = curatedScenes[cover.id];
		if (!meta) {
			continue;
		}

		works.push({
			category: meta.category,
			image: {
				alt: cover.alt,
				avifSrcSet: cover.avifSrcSet,
				height: cover.height,
				src: cover.src,
				srcSet: cover.srcSet,
				width: cover.width,
			},
			project: attribution,
			reference: meta.reference,
			scope: cover.caption ?? cover.alt,
			space: meta.space,
		});
	}

	return works;
}

export const galleryWorks: GalleryWork[] = getGalleryWorks();

export function getGalleryCategories(
	works: readonly GalleryWork[] = galleryWorks
): GalleryCategory[] {
	return galleryCategories.filter(
		(category) =>
			category.id === "all" ||
			works.some((work) => work.category === category.id)
	);
}

export function getGalleryProjects(
	works: readonly GalleryWork[] = galleryWorks
): GalleryProject[] {
	const bySlug = new Map<string, GalleryProject>();
	for (const work of works) {
		if (!bySlug.has(work.project.slug)) {
			bySlug.set(work.project.slug, work.project);
		}
	}
	return [...bySlug.values()];
}

export function describeGallery(
	works: readonly GalleryWork[] = galleryWorks
): string {
	const collection = getGalleryProjects(works);
	if (collection.length === 1) {
		const [onlyProject] = collection;
		return `See bespoke furniture and interiors by FK Furniture & Interior at ${onlyProject.name}${onlyProject.location ? ` in ${onlyProject.location}` : ""}.`;
	}
	const spaces = getGalleryCategories(works)
		.filter((category) => category.id !== "all")
		.map((category) => category.label.toLowerCase());
	return `Browse ${works.length} furniture and interior photographs from ${collection.length} FK Furniture & Interior projects, covering ${spaces.join(", ")}.`;
}

// Shared Tailwind roles, matching the type and spacing ladder used on About.
export const gallerySection =
	"pl-[max(var(--home-gutter),env(safe-area-inset-left))] pr-[max(var(--home-gutter),env(safe-area-inset-right))] py-[clamp(3.5rem,7vw,6.5rem)] [scroll-margin-top:calc(var(--home-nav-compact)+0.75rem)]";

export const galleryDarkSurface =
	"dark bg-[var(--gallery-aubergine)] text-foreground [color-scheme:dark]";

export const galleryTitle =
	"m-0 font-heading font-medium text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.08] tracking-[-0.025em] text-balance";

export const galleryLead =
	"m-0 max-w-[30ch] text-pretty font-heading font-medium text-[clamp(1.4rem,1.15rem+1vw,1.9rem)] leading-[1.42] tracking-[-0.01em]";

export const galleryBody =
	"m-0 text-pretty text-[clamp(1rem,0.96rem+0.14vw,1.0625rem)] text-muted-foreground leading-[1.7]";

export const galleryLabel =
	"m-0 font-sans text-[0.75rem] font-semibold tracking-[0.09em] text-muted-foreground";
