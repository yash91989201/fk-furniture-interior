import type { ProjectImage } from "./project-images";

export type ProjectPhotographySlug =
	| "amritsar-airport-lounge"
	| "amritsar-rail-coach-restaurant"
	| "andhra-house"
	| "hotel-omega-sector-45-gurgaon"
	| "nagpur-airport-lounge"
	| "ranchi-airport-lounge"
	| "visakhapatnam-airport-lounge";

export type ProjectPhotoRole = "cover" | "supporting";

export interface ProjectPhotoScene extends ProjectImage {
	avifSrcSet: string;
	id: string;
	project: ProjectPhotographySlug;
	role: ProjectPhotoRole;
	sourceSha256: string;
	widths: readonly number[];
}

function scene(input: {
	alt: string;
	caption: string;
	height: number;
	id: string;
	project: ProjectPhotographySlug;
	role: ProjectPhotoRole;
	sourceSha256: string;
	width: number;
	widths: readonly number[];
}): ProjectPhotoScene {
	const base = `/projects/${input.project}/${input.id}`;
	const largestWidth = Math.max(...input.widths);
	const avifSources: string[] = [];
	const webpSources: string[] = [];

	for (const width of input.widths) {
		avifSources.push(`${base}-${width}.avif ${width}w`);
		webpSources.push(`${base}-${width}.webp ${width}w`);
	}

	return {
		...input,
		avifSrcSet: avifSources.join(", "),
		src: `${base}-${largestWidth}.webp`,
		srcSet: webpSources.join(", "),
	};
}

/**
 * Curated photographs from the seven project sets in docs/brief, with
 * responsive AVIF and WebP derivatives. Source paths and exclusion notes stay
 * in docs/project-photography; `sourceSha256` links each scene to its source.
 */
export const projectPhotography: readonly ProjectPhotoScene[] = [
	scene({
		alt: "Hotel guest room with a double bed, wall-mounted television, desk, upholstered bench and curtained window.",
		caption:
			"Guest room with double bed, television, desk and curtained window.",
		height: 853,
		id: "hotel-omega-guest-room",
		project: "hotel-omega-sector-45-gurgaon",
		role: "cover",
		sourceSha256:
			"2d858ff5e47755ac0ce086a444538ac479692a5252e08b8127f48dc0de6bafe5",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Guest room window seating area with an upholstered sofa, armchair and coffee table beside gold curtains.",
		caption: "Window seating area with upholstered sofa and armchair.",
		height: 853,
		id: "hotel-omega-window-seating",
		project: "hotel-omega-sector-45-gurgaon",
		role: "supporting",
		sourceSha256:
			"de5faef34fb9419e0b0e19b7e62b8ff0e1670053c7baef1df868d88f62ff34fc",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Guest room wall with a wall-mounted television above a marble-topped console, an open timber wardrobe corridor and the edge of a bed.",
		caption: "Television wall, open wardrobe and console.",
		height: 853,
		id: "hotel-omega-tv-wardrobe",
		project: "hotel-omega-sector-45-gurgaon",
		role: "supporting",
		sourceSha256:
			"17aadd5427cf567ef88451a3b3b3ec20b06040756bd1f30eeb017e3e47ffbef5",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Bed with an upholstered headboard, two wall-mounted reading lights and bedside tables in a guest room.",
		caption: "Upholstered headboard with bedside reading lights.",
		height: 853,
		id: "hotel-omega-bed-headboard",
		project: "hotel-omega-sector-45-gurgaon",
		role: "supporting",
		sourceSha256:
			"33f53db70b2fc5febda526156b4acb905081f6e0efcfb7443e548560897cd1c1",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Portrait view of a guest room entry corridor with open timber wardrobe shelving, a mirror, marble counter and a minibar fridge.",
		caption: "Entry corridor with open timber wardrobe and minibar.",
		height: 1280,
		id: "hotel-omega-dressing-corridor",
		project: "hotel-omega-sector-45-gurgaon",
		role: "supporting",
		sourceSha256:
			"2eda8ae78cd35e835eee0944066fe34748e3cc405d9f94b681553dd4bc37acf5",
		width: 853,
		widths: [480, 720, 853],
	}),
	scene({
		alt: "Airport lounge long mustard channel-tufted banquette with white square tables, brown-mauve chairs and a carved timber screen.",
		caption: "Channel-tufted banquette seating with white tables.",
		height: 960,
		id: "visakhapatnam-lounge-booths",
		project: "visakhapatnam-airport-lounge",
		role: "cover",
		sourceSha256:
			"fc2138cd0c524d9e4e39e9a5cec14f5eaf2153dddc88a6dac32d236e35a8df54",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Long white communal table with power outlets and brown upholstered chairs beside backlit arched timber wall niches.",
		caption: "Communal table tucked into arched wall niches.",
		height: 960,
		id: "visakhapatnam-lounge-communal-table",
		project: "visakhapatnam-airport-lounge",
		role: "supporting",
		sourceSha256:
			"8fd5789fe5f519f8cb956845dab19cb201f37b80af13ee8a6537cde1bd22b439",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Airport lounge buffet counter with stainless food warmers, stacked plates and bowls in open shelves, and timber wall cabinetry.",
		caption: "Buffet counter with food warmers and crockery shelves.",
		height: 960,
		id: "visakhapatnam-lounge-buffet",
		project: "visakhapatnam-airport-lounge",
		role: "supporting",
		sourceSha256:
			"02241a4dd50eea2e3a90732104dfd2d4cbeda1cfbe34d2fde25816d97fd6f23f",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Airport lounge dining area with a buffet counter, orange upholstered chairs and white tables beside timber slat screens.",
		caption: "Buffet counter and orange dining chairs beside timber screens.",
		height: 720,
		id: "ranchi-lounge-buffet-seating",
		project: "ranchi-airport-lounge",
		role: "cover",
		sourceSha256:
			"2b6d6c751be59b5b440282435475e7a0b0aec6be833408faf203f22aa1121045",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Airport lounge entrance with an illuminated sign reading AIRR LOUNGE, a timber slatted fascia and a balloon arch.",
		caption: "Lounge entrance with sign and balloon arch.",
		height: 519,
		id: "ranchi-lounge-entrance",
		project: "ranchi-airport-lounge",
		role: "supporting",
		sourceSha256:
			"b1780019bfe514f187fc5b8e99b513476a105983acb0bdad388f60141810dfca",
		width: 1152,
		widths: [480, 720, 1024, 1152],
	}),
	scene({
		alt: "Airport lounge seating with rows of grey upholstered armchairs, side tables, a wall-mounted television and warm LED lighting.",
		caption: "Row of armchairs facing wall-mounted television.",
		height: 720,
		id: "amritsar-lounge-armchair-seating",
		project: "amritsar-airport-lounge",
		role: "cover",
		sourceSha256:
			"a76c74653567775c225c049a060d65a12f753b831c9ae3545a3477804e717032",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Airport lounge reception with a white counter, timber wall, illuminated sign reading AIRR LOUNGE and magenta patterned wallpaper.",
		caption: "Reception counter beneath the lounge sign.",
		height: 720,
		id: "amritsar-lounge-reception",
		project: "amritsar-airport-lounge",
		role: "supporting",
		sourceSha256:
			"18b1790b1d70ed7be7fdd32d2bd2f4920a5415260534def735e88e19b7f0e494",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Airport lounge buffet with stainless food warmers, glass jars, open shelves with snacks, and timber cabinetry.",
		caption:
			"Buffet counter with food warmers, beverage dispensers and timber cabinetry.",
		height: 720,
		id: "amritsar-lounge-buffet",
		project: "amritsar-airport-lounge",
		role: "supporting",
		sourceSha256:
			"27d5c0b322bf5a86f929483128976346aa8328cd84f195d072c9272ab3961c43",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Portrait view of a lounge seating nook with cushioned armchairs, dark side tables, a wall-mounted television, timber wall panelling and a frosted glass partition.",
		caption: "Cushioned armchairs beside the television wall.",
		height: 1280,
		id: "amritsar-lounge-seating-nook",
		project: "amritsar-airport-lounge",
		role: "supporting",
		sourceSha256:
			"5cb8f83dfa6d690a9e4effec128ebd0a5b8b4917b2d4aab31f187290ca3f5350",
		width: 720,
		widths: [480, 720],
	}),
	scene({
		alt: "Rail coach dining interior with patterned tile flooring, decorated wall panels, patterned tables and chairs in protective covers.",
		caption: "Dining carriage interior with patterned tile floor.",
		height: 960,
		id: "amritsar-rail-coach-interior",
		project: "amritsar-rail-coach-restaurant",
		role: "cover",
		sourceSha256:
			"0ba41aead2c3944acbeb03988fd3f72f46a6a8bc3a79eb3f08462f3a5778f69d",
		width: 1280,
		widths: [480, 720, 1024, 1280],
	}),
	scene({
		alt: "Portrait view down the central aisle of a rail coach restaurant with patterned tile floor, decorated wall panels and tables between chairs in protective covers.",
		caption: "Central aisle of the dining carriage.",
		height: 1280,
		id: "amritsar-rail-coach-aisle",
		project: "amritsar-rail-coach-restaurant",
		role: "supporting",
		sourceSha256:
			"5113568a535e8a630872d455740a2e5656dfd8715a108b0a838d56e5c6ea560e",
		width: 960,
		widths: [480, 720, 960],
	}),
	scene({
		alt: "Airport lounge seating with a row of cream armchairs, dark side tables and a blue feature wall.",
		caption: "Row of armchairs against a blue feature wall.",
		height: 576,
		id: "nagpur-lounge-armchair-row",
		project: "nagpur-airport-lounge",
		role: "cover",
		sourceSha256:
			"afbb1671d18b25e056ae5469b8a2caa77c5d898b9a97625527eaa8fa6b2e678c",
		width: 1024,
		widths: [480, 720, 1024],
	}),
	scene({
		alt: "Airport lounge corner with cream armchairs, dark timber side tables and a wood-panelled wall.",
		caption: "Seating corner with armchairs and timber wall.",
		height: 576,
		id: "nagpur-lounge-seating-corner",
		project: "nagpur-airport-lounge",
		role: "supporting",
		sourceSha256:
			"a7e13a07accef954d60a9f6bf8d5c8ef608cca2cb253abaa206f445ec3e05185",
		width: 1024,
		widths: [480, 720, 1024],
	}),
	scene({
		alt: "Airport lounge counter with tall stools, timber doors and a glass partition overlooking the terminal.",
		caption: "Counter seating beside a glass partition.",
		height: 576,
		id: "nagpur-lounge-counter-partition",
		project: "nagpur-airport-lounge",
		role: "supporting",
		sourceSha256:
			"ad8aee6f9d709569236d00ff70b7b48ed51be59638561250682a19febcddada3",
		width: 1024,
		widths: [480, 720, 1024],
	}),
	scene({
		alt: "Restaurant dining hall with green upholstered banquettes, white tables, cane chairs, timber panelling and a patterned tile floor.",
		caption: "Dining hall with green banquettes and cane chairs.",
		height: 1200,
		id: "andhra-house-dining-hall",
		project: "andhra-house",
		role: "cover",
		sourceSha256:
			"5e8a66d6550c5577d2be8a4e699f6c346124d9ce802317c0700b869a989e25e6",
		width: 1600,
		widths: [480, 720, 1024, 1280, 1600],
	}),
	scene({
		alt: "Restaurant booth corner with a green upholstered bench, white tables, cane chairs and timber wall panelling above a patterned tile floor.",
		caption: "Corner booth with green banquette and cane chairs.",
		height: 1200,
		id: "andhra-house-booth-corner",
		project: "andhra-house",
		role: "supporting",
		sourceSha256:
			"b9d4449e0cfe0c97dd13f4fdd4f7e3976d8476b66d62ee03615d6a6357e5947e",
		width: 1600,
		widths: [480, 720, 1024, 1280, 1600],
	}),
	scene({
		alt: "Long green upholstered banquette running along a timber-panelled wall with wall sconces and a patterned tile floor.",
		caption: "Long banquette along a timber-panelled wall.",
		height: 1200,
		id: "andhra-house-banquette-wall",
		project: "andhra-house",
		role: "supporting",
		sourceSha256:
			"84e9f13a68856dc4337a4c7f175eac0c41730a6d437020587b9b77e8bea1f849",
		width: 1600,
		widths: [480, 720, 1024, 1280, 1600],
	}),
	scene({
		alt: "Restaurant corner with two white tables, cane chairs, a green banquette, framed artwork and wall sconces.",
		caption: "Corner tables with cane chairs and wall sconces.",
		height: 1053,
		id: "andhra-house-corner-table",
		project: "andhra-house",
		role: "supporting",
		sourceSha256:
			"6b632daeb220406770ee130e7288e796cc7fd1e03890116b6e4483e11e0711fd",
		width: 700,
		widths: [480, 700],
	}),
	scene({
		alt: "Restaurant dining aisle with green banquettes, white tables, cane chairs, timber wall panelling and a patterned tile floor.",
		caption: "Dining aisle between green banquettes and cane chairs.",
		height: 1600,
		id: "andhra-house-dining-aisle",
		project: "andhra-house",
		role: "supporting",
		sourceSha256:
			"c4238d8530474c773c60f4f15ec654513807f5cef547c52d37f4ce18b22c4219",
		width: 1065,
		widths: [480, 720, 1024, 1065],
	}),
	scene({
		alt: "Restaurant dining aisle with white tables, cane chairs, green banquettes and a rear wall lettered ANDHRA HOUSE.",
		caption: "Dining aisle facing the lettered wall.",
		height: 1053,
		id: "andhra-house-signed-wall",
		project: "andhra-house",
		role: "supporting",
		sourceSha256:
			"492454e655907642db0752d13161dad83bfca6020b2827ea0ccf0759d24721f8",
		width: 700,
		widths: [480, 700],
	}),
];
