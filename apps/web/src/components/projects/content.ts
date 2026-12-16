import { type ProjectImage, projectImages } from "./project-images";
import {
	type ProjectPhotographySlug,
	type ProjectPhotoScene,
	projectPhotography,
} from "./project-photography";

// Each record links to its own prepared photographs; client names without
// documented projects stay in the client list only.
export const projectCategories = [
	{ id: "resorts-hotels", label: "Luxury Resorts & Hotels" },
	{ id: "airport-lounges", label: "Airport Lounges" },
	{ id: "dining", label: "Restaurants & Dining" },
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectCategoryId = ProjectCategory["id"];
export type ProjectSector = ProjectCategoryId;

export interface ProjectScopeGroup {
	items: readonly string[];
	title: string;
}

export interface ProjectFact {
	label: string;
	value: string;
}

export interface Project {
	category: ProjectSector;
	facts: readonly ProjectFact[];
	featured?: boolean;
	gallery: readonly ProjectImage[];
	image: ProjectImage;
	intro: string;
	location?: string;
	name: string;
	overview: string;
	scope: readonly ProjectScopeGroup[];
	slug: string;
	summary: string;
}

export function orderFeaturedProjects<T extends { featured?: boolean }>(
	catalogue: readonly T[]
): T[] {
	return [...catalogue].sort(
		(a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
	);
}

export function categoryLabel(category: ProjectSector): string {
	const match = projectCategories.find((item) => item.id === category);
	return match?.label ?? category;
}

function projectPhotos(slug: ProjectPhotographySlug): {
	gallery: readonly ProjectPhotoScene[];
	image: ProjectPhotoScene;
} {
	const scenes = projectPhotography.filter((scene) => scene.project === slug);
	const image = scenes.find((scene) => scene.role === "cover");
	if (!image) {
		throw new Error(`Missing cover photograph for ${slug}.`);
	}
	return {
		gallery: scenes.filter((scene) => scene.role === "supporting"),
		image,
	};
}

export const projects: readonly Project[] = [
	{
		category: "resorts-hotels",
		featured: true,
		slug: "resort-de-coracao",
		name: "Resort De Coracao",
		location: "Tapovan, Rishikesh",
		image: projectImages.lobbyLounge,
		summary:
			"Lobby and reception, guest rooms, dining, furniture, lighting and finishes for a resort in Tapovan, Rishikesh.",
		intro:
			"Interiors for a resort in Tapovan, Rishikesh: lobby and reception, guest rooms, dining, furniture, lighting and finishes.",
		overview:
			"Resort De Coracao is a resort in Tapovan, Rishikesh. FK Furniture & Interior worked on its lobby and reception, guest rooms and dining, along with the furniture, lighting and finishes. Materials were BWP marine ply and natural teak veneer, with commercial-grade hardware.",
		facts: [
			{ label: "Location", value: "Tapovan, Rishikesh" },
			{ label: "Project type", value: "Turnkey hospitality interior" },
			{
				label: "Work scope",
				value:
					"Lobby and reception, guest rooms, dining, furniture, lighting and finishes",
			},
			{
				label: "Materials",
				value: "BWP marine ply, natural teak veneer, commercial-grade hardware",
			},
		],
		scope: [
			{
				title: "Lobby and reception",
				items: ["Lobby and reception furniture", "Lighting and finishes"],
			},
			{
				title: "Guest rooms",
				items: ["Guest room furniture", "Lighting and finishes"],
			},
			{
				title: "Dining",
				items: ["Dining furniture", "Lighting and finishes"],
			},
			{
				title: "Materials",
				items: [
					"BWP marine ply",
					"Natural teak veneer",
					"Commercial-grade hardware",
				],
			},
		],
		gallery: [
			projectImages.guestRoomBed,
			projectImages.lounge,
			projectImages.dining,
			projectImages.exterior,
		],
	},
	{
		...projectPhotos("hotel-omega-sector-45-gurgaon"),
		category: "resorts-hotels",
		slug: "hotel-omega-sector-45-gurgaon",
		name: "Hotel Omega, Sector 45 Gurgaon",
		location: "Sector 45, Gurgaon",
		summary:
			"Guest rooms in Sector 45, Gurgaon with beds, headboards, TV walls, timber wardrobes, minibar consoles and window seating.",
		intro:
			"Hotel Omega is a guest-room project in Sector 45, Gurgaon. The pictured rooms pair upholstered headboards and timber wardrobes with marble-topped consoles and soft window seating.",
		overview:
			"Photographs show a guest room with a double bed, wall-mounted television, desk, upholstered bench and curtained window. Other views show window seating with an upholstered sofa, armchair and coffee table, a television wall above a marble-topped console beside an open timber wardrobe, and an entry corridor with wardrobe shelving, a mirror, marble counter and minibar fridge.",
		facts: [
			{ label: "Location", value: "Sector 45, Gurgaon" },
			{ label: "Project type", value: "Hotel guest rooms" },
		],
		scope: [
			{
				title: "Guest rooms",
				items: ["Guest room furniture sets", "Study desks", "Minibar consoles"],
			},
		],
	},
	{
		...projectPhotos("visakhapatnam-airport-lounge"),
		category: "airport-lounges",
		slug: "visakhapatnam-airport-lounge",
		name: "Visakhapatnam Airport Lounge",
		location: "Visakhapatnam",
		summary:
			"Visakhapatnam airport waiting lounge with channel-tufted banquette seating, a communal table in arched timber niches and a buffet counter.",
		intro:
			"A passenger waiting lounge in Visakhapatnam with banquette seating, communal tables and a buffet counter. Warm timber screens and backlit arched niches shape the seating areas.",
		overview:
			"Photographs show a long mustard channel-tufted banquette with white square tables and brown-mauve chairs beside a carved timber screen. A communal table with power outlets sits within backlit arched timber wall niches, and a buffet counter with food warmers and open crockery shelves runs along timber wall cabinetry.",
		facts: [
			{ label: "Location", value: "Visakhapatnam" },
			{ label: "Project type", value: "Airport lounge" },
		],
		scope: [],
	},
	{
		...projectPhotos("ranchi-airport-lounge"),
		category: "airport-lounges",
		slug: "ranchi-airport-lounge",
		name: "Ranchi Airport Lounge",
		location: "Ranchi",
		summary:
			"Ranchi airport lounge with a buffet counter, white tables, orange upholstered chairs and timber slat screens.",
		intro:
			"A Ranchi airport lounge, photographed at its buffet and dining counter and at the entrance. Orange upholstered chairs and white tables sit beside timber slat screens.",
		overview:
			"Photographs show a dining area with a buffet counter, white tables and orange upholstered chairs beside timber slat screens. The entrance has an illuminated lounge sign, a timber slatted fascia and a balloon arch.",
		facts: [
			{ label: "Location", value: "Ranchi" },
			{ label: "Project type", value: "Airport lounge" },
		],
		scope: [],
	},
	{
		...projectPhotos("amritsar-airport-lounge"),
		category: "airport-lounges",
		slug: "amritsar-airport-lounge",
		name: "Amritsar Airport Lounge",
		location: "Amritsar",
		summary:
			"Amritsar airport lounge with rows of armchairs facing a television, a reception counter and a timber-cabinet buffet.",
		intro:
			"An airport waiting lounge in Amritsar with rows of grey upholstered armchairs facing a wall-mounted television. The photographs also cover the reception counter, buffet and a smaller seating nook.",
		overview:
			"Photographs show rows of grey upholstered armchairs with side tables beneath warm LED lighting. The reception has a white counter below an illuminated lounge sign against magenta patterned wallpaper, and a buffet counter holds food warmers, glass jars and open snack shelves in timber cabinetry.",
		facts: [
			{ label: "Location", value: "Amritsar" },
			{ label: "Project type", value: "Airport lounge" },
		],
		scope: [],
	},
	{
		...projectPhotos("amritsar-rail-coach-restaurant"),
		category: "dining",
		slug: "amritsar-rail-coach-restaurant",
		name: "Amritsar Rail Coach Restaurant",
		location: "Amritsar Railway Station",
		summary:
			"Rail coach restaurant at Amritsar railway station with patterned tile floors, decorated wall panels and dining tables along a central aisle.",
		intro:
			"A rail coach restaurant at Amritsar railway station. Photographs show patterned tile flooring, decorated wall panels and dining tables along a central aisle.",
		overview:
			"Photographs show a rail coach fitted out as a dining carriage, with patterned tile flooring, decorated wall panels and patterned tables. A portrait view looks down the central aisle between the tables.",
		facts: [
			{ label: "Location", value: "Amritsar Railway Station" },
			{ label: "Project type", value: "Rail coach restaurant" },
		],
		scope: [],
	},
	{
		...projectPhotos("nagpur-airport-lounge"),
		category: "airport-lounges",
		slug: "nagpur-airport-lounge",
		name: "Nagpur Airport Lounge",
		location: "Nagpur",
		summary:
			"Nagpur airport lounge with cream armchair seating, a timber-panelled corner and counter stools beside a glass partition.",
		intro:
			"A Nagpur airport lounge with cream armchair rows, timber side tables and counter seating beside a glass partition. The photographs show the fitted seating and joinery across the lounge.",
		overview:
			"Photographs show cream armchairs set against a blue feature wall, a corner seating group with dark timber side tables and a timber-panelled wall, and counter seating with tall stools beside a glass partition.",
		facts: [
			{ label: "Location", value: "Nagpur" },
			{ label: "Project type", value: "Airport lounge" },
		],
		scope: [],
	},
	{
		...projectPhotos("andhra-house"),
		category: "dining",
		slug: "andhra-house",
		name: "Andhra House",
		summary:
			"Andhra House dining hall with green upholstered banquettes, cane chairs, white tables and timber wall panelling.",
		intro:
			"Andhra House is a dining project photographed across its dining hall, booth corners and banquette walls. Its interiors pair green upholstered banquettes and cane chairs with white tables, timber panelling and a patterned tile floor.",
		overview:
			"Photographs show a restaurant dining hall laid out with white tables, cane chairs and long green upholstered banquettes. Timber-panelled walls carry sconces, and a patterned tile floor runs through the hall and aisle views. A rear wall lettered ANDHRA HOUSE identifies the space in the signed-wall scene.",
		facts: [],
		scope: [
			{
				title: "Dining hall",
				items: ["Dining tables", "Dining seating"],
			},
		],
	},
];

export function getProject(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}

export const projectClients = [
	"Resort De Coracao",
	"De Alturas Resort",
	"De Bells Resort",
	"Hotel Omega",
	"Eden Stays",
	"MDN Villas by Beacholics",
	"The White Night Club",
	"Lohia’s Group",
	"Aroon Aviation",
	"Andhra House",
	"Maps of Group",
] as const;

// Only confirmed client-to-project relationships belong here.
export const clientProjectSlugs: Readonly<Record<string, readonly string[]>> = {
	"Resort De Coracao": ["resort-de-coracao"],
	"Hotel Omega": ["hotel-omega-sector-45-gurgaon"],
	"Andhra House": ["andhra-house"],
};

export type ClientProject = Pick<Project, "location" | "name" | "slug">;

export function getClientProjects(
	client: string,
	associations: Readonly<
		Record<string, readonly string[]>
	> = clientProjectSlugs,
	publishedProjects: readonly ClientProject[] = projects
): ClientProject[] {
	const slugs = associations[client];
	if (!slugs) {
		return [];
	}
	const linked: ClientProject[] = [];
	for (const slug of new Set(slugs)) {
		const project = publishedProjects.find((item) => item.slug === slug);
		if (project) {
			linked.push(project);
		}
	}
	return linked;
}

// Shared Tailwind roles, matching the type and spacing ladder used on Gallery.
export const projectsSection =
	"pl-[max(var(--home-gutter),env(safe-area-inset-left))] pr-[max(var(--home-gutter),env(safe-area-inset-right))] py-[clamp(3.5rem,7vw,6.5rem)] [scroll-margin-top:calc(var(--home-nav-compact)+0.75rem)]";

export const projectsTitle =
	"m-0 font-heading font-medium text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.08] tracking-[-0.025em] text-balance";

export const projectsLead =
	"m-0 max-w-[30ch] text-pretty font-heading font-medium text-[clamp(1.4rem,1.15rem+1vw,1.9rem)] leading-[1.42] tracking-[-0.01em]";

export const projectsBody =
	"m-0 text-pretty text-[clamp(1rem,0.96rem+0.14vw,1.0625rem)] text-muted-foreground leading-[1.7]";

export const projectsLabel =
	"m-0 font-sans text-[0.75rem] font-semibold tracking-[0.09em] text-muted-foreground";
