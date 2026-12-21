import { beforeAll, describe, expect, it } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import {
	createMemoryHistory,
	createRouter,
	RouterProvider,
} from "@tanstack/react-router";
import { JSDOM } from "jsdom";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { siteName } from "../../lib/seo";
import { siteOrigin } from "../../lib/site-urls";
import { Route as BlogSlugRoute } from "../../routes/blog/$slug";
import { routeTree } from "../../routeTree.gen";
import { blogPosts, getBlogPost } from "./blog-posts";

const publicDir = join(import.meta.dir, "../../../public");
const expectedPaths = [
	"/blog/how-to-choose-an-interior-designer/",
	"/blog/small-home-interior-design-ideas/",
	"/blog/bespoke-furniture-design-india/",
	"/blog/modular-furniture-manufacturer-india/",
	"/blog/residential-interior-designer-india/",
	"/blog/luxury-furniture-manufacturer-india/",
	"/blog/interior-designer-delhi-ncr/",
	"/blog/best-interior-designer-company-delhi-ncr/",
	"/blog/home-interior-designers-delhi-ncr/",
	"/blog/furniture-manufacturer-in-delhi-ncr/",
];
const newPosts = [
	getBlogPost("best-interior-designer-company-delhi-ncr"),
	getBlogPost("home-interior-designers-delhi-ncr"),
];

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

function publicFile(url: string): string {
	const { pathname } = new URL(url, siteOrigin);
	return join(publicDir, pathname);
}

beforeAll(async () => {
	await Promise.all([
		page("/blog/"),
		...blogPosts.map((post) => page(post.path)),
	]);
});

describe("blog registry and navigation", () => {
	it("registers every expected blog path with a unique slug", () => {
		const slugs = blogPosts.map((post) => post.slug);
		expect(new Set(slugs).size).toBe(slugs.length);
		expect(blogPosts.map((post) => post.path).sort()).toEqual(
			[...expectedPaths].sort()
		);
	});

	it("resolves every related post and keeps all posts reachable from the index", async () => {
		for (const post of blogPosts) {
			expect(post.relatedSlug).not.toBe(post.slug);
			expect(getBlogPost(post.relatedSlug)).toBeDefined();
			expect(blogPosts.some((other) => other.relatedSlug === post.slug)).toBe(
				true
			);
		}

		const doc = await page("/blog/");
		const featureLinks = [
			...doc.querySelectorAll('article a[href^="/blog/"]'),
		].map((link) => link.getAttribute("href"));
		expect(featureLinks).toEqual(blogPosts.map((post) => post.path));
		expect(featureLinks).toHaveLength(blogPosts.length);
	});

	it("links each article to its related post plus service and enquiry destinations", async () => {
		const renderedPosts = await Promise.all(
			blogPosts.map(async (post) => [post, await page(post.path)] as const)
		);
		for (const [post, doc] of renderedPosts) {
			const related = getBlogPost(post.relatedSlug ?? "");
			expect(related).toBeDefined();

			const relatedLink = [...doc.querySelectorAll("article a")].find(
				(link) => link.getAttribute("href") === related?.path
			);
			expect(normalize(relatedLink?.textContent)).toContain(
				related?.title ?? ""
			);

			const services = doc.querySelector('article a[href="/services/"]');
			const contact = doc.querySelector('article a[href="/contact/"]');
			expect(normalize(services?.textContent)).toContain(
				"Explore furniture and interior design services"
			);
			expect(normalize(contact?.textContent)).toContain("Discuss your project");
		}
	});

	it("links each new guide from the corresponding Services offering", async () => {
		const doc = await page("/services/");
		expect(
			doc.querySelector(
				'#custom-furniture a[href="/blog/bespoke-furniture-design-india/"]'
			)
		).not.toBeNull();
		expect(
			doc.querySelector(
				'#modular-furniture a[href="/blog/modular-furniture-manufacturer-india/"]'
			)
		).not.toBeNull();
	});

	it("throws the not-found fallback for an unknown slug", () => {
		const loader = BlogSlugRoute.options.loader as (options: {
			params: { slug: string };
		}) => unknown;
		let thrown: unknown;
		try {
			loader({ params: { slug: "not-a-real-article" } });
		} catch (error) {
			thrown = error;
		}
		expect(thrown).toMatchObject({ isNotFound: true });
	});
});

describe("blog article metadata and markup", () => {
	it("gives all articles unique titles, descriptions and excerpts", () => {
		for (const key of ["title", "seoTitle", "description", "excerpt"]) {
			const values = blogPosts.map((post) => post[key]);
			expect(new Set(values).size).toBe(values.length);
		}
	});

	it("renders one H1, unique section IDs and article preview metadata", async () => {
		const renderedPosts = await Promise.all(
			blogPosts.map(async (post) => [post, await page(post.path)] as const)
		);
		for (const [post, doc] of renderedPosts) {
			const canonicals = doc.querySelectorAll('link[rel="canonical"]');
			expect(canonicals).toHaveLength(1);
			const canonical = `${siteOrigin}${post.path}`;
			expect(canonicals[0]?.getAttribute("href")).toBe(canonical);

			expect(doc.title).toBe(post.seoTitle);
			expect(metaContent(doc, "description")).toBe(post.description);
			expect(metaContent(doc, "og:type")).toBe("article");
			expect(metaContent(doc, "og:url")).toBe(canonical);
			expect(metaContent(doc, "og:title")).toBe(post.seoTitle);
			expect(metaContent(doc, "og:image")).toBe(
				`${siteOrigin}${post.image.src}`
			);
			expect(metaContent(doc, "og:image:alt")).toBe(post.image.alt);
			expect(metaContent(doc, "og:image:width")).toBe(String(post.image.width));
			expect(metaContent(doc, "og:image:height")).toBe(
				String(post.image.height)
			);
			expect(metaContent(doc, "twitter:card")).toBe("summary_large_image");
			expect(metaContent(doc, "twitter:image")).toBe(
				`${siteOrigin}${post.image.src}`
			);
			expect(metaContent(doc, "twitter:image:alt")).toBe(post.image.alt);

			const h1s = doc.querySelectorAll("h1");
			expect(h1s).toHaveLength(1);
			expect(normalize(h1s[0]?.textContent)).toBe(
				`${post.title} – ${post.subtitle}`
			);

			const sectionIds = [...doc.querySelectorAll("section h2")].map(
				(heading) => heading.id
			);
			expect(sectionIds).toEqual(post.sections.map((section) => section.id));
			expect(new Set(sectionIds).size).toBe(sectionIds.length);
			for (const section of post.sections) {
				expect(doc.getElementById(section.id)).not.toBeNull();
				expect(
					doc.querySelector(`nav a[href="#${section.id}"]`)
				).not.toBeNull();
			}

			const image = doc.querySelector("article img");
			expect(image?.getAttribute("src")).toBe(post.image.src);
			expect(image?.getAttribute("width")).toBe(String(post.image.width));
			expect(image?.getAttribute("height")).toBe(String(post.image.height));
			expect(existsSync(publicFile(post.image.src))).toBe(true);
			for (const entry of post.image.srcSet.split(",")) {
				const [src = ""] = entry.trim().split(" ");
				expect(existsSync(publicFile(src))).toBe(true);
			}
		}
	});

	it("gives the two new articles distinct previews and truthful captions", async () => {
		const [company, home] = await Promise.all([
			page(newPosts[0]?.path ?? ""),
			page(newPosts[1]?.path ?? ""),
		]);
		for (const key of [
			"og:title",
			"description",
			"og:url",
			"og:image",
			"og:image:alt",
		] as const) {
			expect(metaContent(company, key)).not.toBe(metaContent(home, key));
		}
		for (const [doc, post] of [
			[company, newPosts[0]],
			[home, newPosts[1]],
		] as const) {
			expect(post).toBeDefined();
			const caption = normalize(
				doc.querySelector("article figcaption")?.textContent
			);
			expect(caption).toBe(post?.image.caption);
			expect(caption).toContain("Resort De Coracao");
			expect(
				doc.querySelector(
					`article figcaption a[href="/projects/resort-de-coracao/"]`
				)
			).not.toBeNull();
		}
	});
});

describe("blog JSON-LD", () => {
	it("matches BlogPosting and breadcrumbs to the rendered article", async () => {
		const renderedPosts = await Promise.all(
			blogPosts.map(async (post) => [post, await page(post.path)] as const)
		);
		for (const [post, doc] of renderedPosts) {
			const blocks = jsonLdBlocks(doc);
			const posting = blocks.find((block) => block["@type"] === "BlogPosting");
			const breadcrumbs = blocks.find(
				(block) => block["@type"] === "BreadcrumbList"
			);
			expect(posting).toBeDefined();
			expect(breadcrumbs).toBeDefined();

			const canonical = `${siteOrigin}${post.path}`;
			const h1 = normalize(doc.querySelector("h1")?.textContent);
			expect(posting?.headline).toBe(h1);
			expect(posting?.description).toBe(metaContent(doc, "description"));
			expect(posting?.url).toBe(canonical);
			expect(posting?.isPartOf).toMatchObject({ url: `${siteOrigin}/blog/` });
			expect(posting?.image).toMatchObject({
				caption: post.image.caption,
				"@type": "ImageObject",
				url: `${siteOrigin}${post.image.src}`,
				width: post.image.width,
				height: post.image.height,
			});
			expect(posting?.author).toMatchObject({
				"@type": "Organization",
				name: siteName,
				url: `${siteOrigin}/`,
			});
			expect(posting?.publisher).toEqual(posting?.author);
			expect(posting?.mainEntityOfPage).toEqual({
				"@type": "WebPage",
				"@id": canonical,
			});
			expect(posting?.datePublished).toBeUndefined();
			expect(posting?.dateModified).toBeUndefined();
			expect(doc.querySelector("time")).toBeNull();

			expect(breadcrumbs?.itemListElement).toEqual([
				{
					"@type": "ListItem",
					position: 1,
					name: "Blog",
					item: `${siteOrigin}/blog/`,
				},
				{
					"@type": "ListItem",
					position: 2,
					name: post.title,
					item: canonical,
				},
			]);
			expect(
				[...doc.querySelectorAll("article a")].some(
					(link) => link.getAttribute("href") === "/blog/"
				)
			).toBe(true);
		}
	});

	it("keeps CollectionPage items in rendered index order", async () => {
		const doc = await page("/blog/");
		const blocks = jsonLdBlocks(doc);
		const collection = blocks.find(
			(block) => block["@type"] === "CollectionPage"
		);
		expect(collection).toBeDefined();
		expect(metaContent(doc, "description")).toContain("India");
		expect(metaContent(doc, "og:image")).toBe(
			`${siteOrigin}${blogPosts[0]?.image.src}`
		);
		expect(collection?.mainEntity).toMatchObject({
			numberOfItems: blogPosts.length,
		});
		expect(collection?.url).toBe(`${siteOrigin}/blog/`);

		const mainEntity = collection?.mainEntity;
		const items =
			mainEntity &&
			typeof mainEntity === "object" &&
			"itemListElement" in mainEntity
				? mainEntity.itemListElement
				: undefined;
		const expectedItems = blogPosts.map((post, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: post.title,
			url: `${siteOrigin}${post.path}`,
		}));
		expect(items).toEqual(expectedItems);

		const renderedOrder = [
			...doc.querySelectorAll('article a[href^="/blog/"]'),
		].map((link) => new URL(link.getAttribute("href") ?? "", siteOrigin).href);
		expect(renderedOrder).toEqual(
			blogPosts.map((post) => `${siteOrigin}${post.path}`)
		);
	});
});
