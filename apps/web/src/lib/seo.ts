import { siteUrl } from "./site-urls";

export const siteName = "FK Furniture & Interior";

const defaultShareImage = {
	width: 1280,
	height: 853,
	alt: "Double-height hotel lobby at Resort De Coracao with a chandelier, green lounge chairs, sofas, brass tables and a staircase",
	src: "/home/lobby-1280.webp",
};

interface PageHeadOptions {
	description: string;
	image?: { alt: string; src: string; width?: number; height?: number };
	noindex?: boolean;
	openGraph?: { description?: string; title?: string; type?: "article" };
	path: string;
	title: string;
}

export function pageHead({
	description,
	image = defaultShareImage,
	noindex = false,
	openGraph,
	path,
	title,
}: PageHeadOptions) {
	const url = siteUrl(path);
	const imageUrl = siteUrl(image.src);
	const shareTitle = openGraph?.title ?? title;
	const shareDescription = openGraph?.description ?? description;

	return {
		links: [{ rel: "canonical", href: url }],
		meta: [
			{ title },
			{ name: "description", content: description },
			...(noindex ? [{ name: "robots", content: "noindex" }] : []),
			{ property: "og:type", content: openGraph?.type ?? "website" },
			{ property: "og:site_name", content: siteName },
			{ property: "og:title", content: shareTitle },
			{ property: "og:description", content: shareDescription },
			{ property: "og:url", content: url },
			{ property: "og:image", content: imageUrl },
			...(image.width && image.height
				? [
						{ property: "og:image:width", content: String(image.width) },
						{ property: "og:image:height", content: String(image.height) },
					]
				: []),
			{ property: "og:image:alt", content: image.alt },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: shareTitle },
			{ name: "twitter:description", content: shareDescription },
			{ name: "twitter:image", content: imageUrl },
			{ name: "twitter:image:alt", content: image.alt },
		],
	};
}

export function jsonLd(data: Record<string, unknown>) {
	return {
		type: "application/ld+json",
		children: JSON.stringify({ "@context": "https://schema.org", ...data }),
	};
}
