import { afterEach, describe, expect, it, mock } from "bun:test";
import { JSDOM } from "jsdom";
import type { AnchorHTMLAttributes, ReactNode } from "react";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
	url: "http://localhost",
});

Object.assign(globalThis, {
	Element: dom.window.Element,
	HTMLElement: dom.window.HTMLElement,
	IS_REACT_ACT_ENVIRONMENT: true,
	SVGElement: dom.window.SVGElement,
	window: dom.window,
});
Object.defineProperty(globalThis, "document", {
	configurable: true,
	value: dom.window.document,
});
Object.defineProperty(globalThis, "navigator", {
	configurable: true,
	value: dom.window.navigator,
});
dom.window.matchMedia = (query) => ({
	matches: query.includes("prefers-reduced-motion"),
	media: query,
	onchange: null,
	addListener: () => undefined,
	removeListener: () => undefined,
	addEventListener: () => undefined,
	removeEventListener: () => undefined,
	dispatchEvent: () => false,
});

mock.module("@tanstack/react-router", () => ({
	Link: ({
		children,
		params,
		to,
		...props
	}: AnchorHTMLAttributes<HTMLAnchorElement> & {
		children?: ReactNode;
		params?: { slug?: string };
		to: string;
	}) => (
		<a href={to.replace("$slug", params?.slug ?? "")} {...props}>
			{children}
		</a>
	),
}));

// Globals must be installed before React and Testing Library load.
const { cleanup, fireEvent, render, screen } = await import(
	"@testing-library/react"
);
const { Projects } = await import("./projects");

afterEach(() => {
	cleanup();
	dom.window.document.body.innerHTML = "";
});

const image = {
	alt: "Fallback interior",
	height: 900,
	src: "/home/fallback.webp",
	srcSet: "/home/fallback-720.webp 720w, /home/fallback.webp 2000w",
	width: 1600,
};

const first = {
	category: "resorts-hotels" as const,
	facts: [],
	gallery: [],
	image: {
		...image,
		alt: "Lobby with a long reception desk",
		height: 1120,
		src: "/home/first.webp",
		srcSet: "/home/first-720.webp 720w, /home/first.webp 2000w",
		width: 1680,
	},
	intro: "",
	location: "Tapovan, Rishikesh",
	name: "Resort De Coracao",
	overview: "",
	scope: [],
	slug: "resort-de-coracao",
	summary: "Lobby, guest rooms and dining for a Rishikesh resort.",
};

const second = {
	category: "resorts-hotels" as const,
	facts: [],
	gallery: [],
	image: {
		...image,
		alt: "Airport waiting lounge with timber benches",
		height: 900,
		src: "/home/second.webp",
		srcSet: "/home/second-720.webp 720w, /home/second.webp 2000w",
		width: 1600,
	},
	intro: "",
	name: "Long Airport Lounge Name That Wraps",
	overview: "",
	scope: [],
	slug: "airport-lounge",
	summary: "Waiting lounge seating and joinery.",
};

describe("homepage project slides", () => {
	it("binds every slide field to one selection and wraps navigation", () => {
		render(<Projects catalogue={[first, second]} />);

		expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(
			first.name
		);
		expect(screen.getAllByRole("img")).toHaveLength(1);
		expect(screen.getByRole("img").getAttribute("alt")).toBe(first.image.alt);
		expect(screen.getByRole("img").getAttribute("src")).toBe(first.image.src);
		expect(screen.getByRole("img").getAttribute("srcset")).toBe(
			first.image.srcSet
		);
		expect(screen.getByRole("img").getAttribute("width")).toBe("1680");
		expect(screen.getByRole("img").getAttribute("height")).toBe("1120");
		expect(
			screen.getByText("Luxury Resorts & Hotels · Tapovan, Rishikesh")
		).toBeTruthy();
		expect(screen.getByText(first.summary)).toBeTruthy();
		expect(screen.getByText("1 / 2")).toBeTruthy();
		expect(screen.getByText(`Project 1 of 2: ${first.name}`)).toBeTruthy();
		expect(
			screen.getByRole("link", { name: "View project" }).getAttribute("href")
		).toBe("/projects/resort-de-coracao/");
		expect(
			screen.getByRole("link", { name: "Other projects" }).getAttribute("href")
		).toBe("/projects/");
		expect(
			screen
				.getByRole("link", { name: "Discuss a similar project" })
				.getAttribute("href")
		).toBe("#fk-enquiry");

		const next = screen.getByRole("button", { name: "Next project" });
		next.focus();
		fireEvent.click(next);

		expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(
			second.name
		);
		expect(screen.getAllByRole("img")).toHaveLength(1);
		expect(screen.getByRole("img").getAttribute("alt")).toBe(second.image.alt);
		expect(screen.getByRole("img").getAttribute("src")).toBe(second.image.src);
		expect(screen.getByRole("img").getAttribute("width")).toBe("1600");
		expect(screen.getByRole("img").getAttribute("height")).toBe("900");
		expect(screen.getByText("Luxury Resorts & Hotels")).toBeTruthy();
		expect(screen.getByText(second.summary)).toBeTruthy();
		expect(screen.getByText("2 / 2")).toBeTruthy();
		expect(screen.getByText(`Project 2 of 2: ${second.name}`)).toBeTruthy();
		expect(
			screen.getByRole("link", { name: "View project" }).getAttribute("href")
		).toBe("/projects/airport-lounge/");
		expect(document.activeElement).toBe(next);

		fireEvent.click(next);
		expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(
			first.name
		);

		const previous = screen.getByRole("button", { name: "Previous project" });
		fireEvent.click(previous);
		expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(
			second.name
		);
	});

	it("keeps links without slide controls for one record", () => {
		render(<Projects catalogue={[first]} />);

		expect(
			screen.queryByRole("button", { name: "Previous project" })
		).toBeNull();
		expect(screen.queryByRole("button", { name: "Next project" })).toBeNull();
		expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(
			first.name
		);
		expect(
			screen.getByRole("link", { name: "View project" }).getAttribute("href")
		).toBe("/projects/resort-de-coracao/");
		expect(
			screen.getByRole("link", { name: "Other projects" }).getAttribute("href")
		).toBe("/projects/");
		expect(
			screen
				.getByRole("link", { name: "Discuss a similar project" })
				.getAttribute("href")
		).toBe("#fk-enquiry");
	});
});
