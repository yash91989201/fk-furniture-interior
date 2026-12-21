import { projectPhotography } from "@/components/projects/project-photography";

const wardrobe = projectPhotography.find(
	(photo) => photo.id === "hotel-omega-dressing-corridor"
);
if (!wardrobe) {
	throw new Error("Missing Hotel Omega wardrobe photograph");
}

export const smallHomeInteriorDesignIdeas = {
	slug: "small-home-interior-design-ideas",
	path: "/blog/small-home-interior-design-ideas/",
	title: "Small Home Interior Design Ideas",
	subtitle: "Make Your Space Look Bigger and Better",
	seoTitle:
		"Small Home Interior Design Ideas for Stylish Living | FK Furniture",
	description:
		"Explore smart small home interior design ideas to maximize space, improve functionality and create beautiful interiors with FK Furniture & Interior.",
	excerpt:
		"Make a compact home feel spacious and practical with multifunctional furniture, light colours, vertical storage and thoughtful lighting.",
	relatedSlug: "how-to-choose-an-interior-designer",
	image: {
		alt: wardrobe.alt,
		caption:
			"Open wardrobe and dressing mirror at Hotel Omega, Sector 45, Gurgaon",
		src: wardrobe.src,
		srcSet: wardrobe.srcSet,
		width: wardrobe.width,
		height: wardrobe.height,
		projectSlug: wardrobe.project,
	},
	introduction: [
		"Designing a small home can be challenging, especially when you want to balance style, comfort and functionality. However, with the right planning and creative solutions, even a compact apartment can feel spacious, organized and visually appealing. These small home interior design ideas can help you make better use of every corner while creating a beautiful living environment.",
		"At FK Furniture & Interior, the focus is on combining thoughtful interior design with practical furniture solutions to create spaces that suit modern lifestyles.",
	],
	sections: [
		{
			id: "multifunctional-furniture",
			label: "Multifunctional furniture",
			title: "Choose Multifunctional Furniture",
			paragraphs: [
				"Multifunctional furniture is one of the best solutions for compact homes. Furniture that serves more than one purpose helps save valuable floor space without compromising comfort.",
				"Consider sofa-cum-beds, storage beds, foldable dining tables, nesting tables and ottomans with hidden storage. These options make small homes more flexible and organized.",
			],
		},
		{
			id: "light-colours",
			label: "Light colours",
			title: "Use Light Colours to Create an Open Feel",
			paragraphs: [
				"Colour selection plays an important role in how spacious a room appears. Light shades such as white, beige, cream and soft grey can make interiors feel brighter and more open.",
				"You can introduce personality through colourful cushions, artwork, curtains and decorative accessories. A balanced colour palette helps maintain a clean and welcoming atmosphere.",
			],
		},
		{
			id: "vertical-space",
			label: "Vertical space",
			title: "Make the Most of Vertical Space",
			paragraphs: [
				"When floor space is limited, look upwards. Wall-mounted shelves, tall wardrobes and vertical storage units provide additional storage without occupying too much floor area.",
				"Floating cabinets and wall-mounted TV units can also create a cleaner appearance while keeping everyday essentials organized.",
			],
		},
		{
			id: "mirrors-and-natural-lighting",
			label: "Mirrors and natural lighting",
			title: "Use Mirrors and Natural Lighting",
			paragraphs: [
				"Mirrors can make compact rooms appear larger by reflecting light and creating a sense of depth. Placing a mirror opposite a window can help distribute natural light throughout the room.",
				"Avoid blocking windows with bulky furniture or heavy curtains. Proper lighting can make a small home feel more comfortable and inviting.",
			],
		},
		{
			id: "smart-storage",
			label: "Smart storage",
			title: "Choose Smart Storage Solutions",
			paragraphs: [
				"Clutter can make a small home feel even smaller. Built-in wardrobes, under-bed storage, modular kitchen cabinets and customized furniture can help keep belongings organized.",
				"Customized storage solutions are particularly useful because they can be designed according to the available dimensions and specific household requirements.",
			],
		},
		{
			id: "simple-interior-design",
			label: "Simple interior design",
			title: "Keep the Interior Design Simple",
			paragraphs: [
				"A minimal and well-planned design can make compact homes look elegant. Avoid overcrowding rooms with unnecessary furniture and decorative items. Choose furniture with clean lines, maintain clear walking spaces and focus on practical accessories.",
				"A consistent design theme across different rooms can also create a sense of continuity throughout the home.",
			],
		},
		{
			id: "your-compact-home",
			label: "Planning your compact home",
			title: "Transform Your Compact Home with FK Furniture & Interior",
			paragraphs: [
				"A small home does not mean compromising on style or comfort. With creative layouts, customized furniture, smart storage and thoughtful colour choices, you can create a home that feels spacious and functional.",
				"FK Furniture & Interior focuses on bringing together furniture and interior design solutions that make better use of available space while reflecting your personal style.",
			],
		},
	],
	closing:
		"Explore smart small home interior design ideas and transform your compact living space into a beautiful, comfortable and practical home.",
} as const;
