import { describe, expect, it } from "bun:test";

import { pageHead } from "./seo";

interface MetaEntry {
	content?: string;
	name?: string;
	property?: string;
	title?: string;
}

function metaContent(
	meta: readonly MetaEntry[],
	key: string
): string | undefined {
	const item = meta.find(
		(entry) =>
			("name" in entry && entry.name === key) ||
			("property" in entry && entry.property === key)
	);
	return item && "content" in item ? item.content : undefined;
}

function titleOf(meta: readonly MetaEntry[]): string | undefined {
	const item = meta.find((entry) => "title" in entry);
	return item && "title" in item ? item.title : undefined;
}

describe("pageHead", () => {
	it("uses the supplied title literally and defaults share metadata to it", () => {
		const head = pageHead({
			description: "Page description",
			path: "/page/",
			title: "Page title | Brand",
		});

		expect(titleOf(head.meta)).toBe("Page title | Brand");
		expect(metaContent(head.meta, "og:type")).toBe("website");
		expect(metaContent(head.meta, "og:title")).toBe("Page title | Brand");
		expect(metaContent(head.meta, "og:description")).toBe("Page description");
	});

	it("uses the open graph override for share metadata only", () => {
		const head = pageHead({
			description: "Search description",
			openGraph: {
				description: "Share description",
				title: "Share title",
			},
			path: "/",
			title: "Search title | Brand",
		});

		expect(titleOf(head.meta)).toBe("Search title | Brand");
		expect(metaContent(head.meta, "description")).toBe("Search description");
		expect(metaContent(head.meta, "og:title")).toBe("Share title");
		expect(metaContent(head.meta, "og:description")).toBe("Share description");
	});

	it("sets article share type without changing the default share copy", () => {
		const head = pageHead({
			description: "Article description",
			openGraph: { type: "article" },
			path: "/blog/article/",
			title: "Article title",
		});

		expect(metaContent(head.meta, "og:type")).toBe("article");
		expect(metaContent(head.meta, "og:title")).toBe("Article title");
		expect(metaContent(head.meta, "og:description")).toBe(
			"Article description"
		);
	});

	it("keeps canonical and noindex metadata", () => {
		const head = pageHead({
			description: "Draft",
			noindex: true,
			path: "/privacy-policy/",
			title: "Privacy Policy | Brand",
		});

		expect(head.links).toEqual([
			{
				href: "https://fkfurnitureinterior.com/privacy-policy/",
				rel: "canonical",
			},
		]);
		expect(metaContent(head.meta, "robots")).toBe("noindex");
	});
});
