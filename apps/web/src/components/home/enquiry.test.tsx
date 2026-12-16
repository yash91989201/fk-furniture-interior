import { afterEach, describe, expect, it, mock } from "bun:test";
import { JSDOM, VirtualConsole } from "jsdom";

const navigationErrors: string[] = [];
const virtualConsole = new VirtualConsole();
virtualConsole.on("jsdomError", (error) => {
	navigationErrors.push(error.message);
});

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
	url: "http://localhost",
	virtualConsole,
});

class ResizeObserverStub {
	disconnect = () => undefined;
	observe = () => undefined;
	unobserve = () => undefined;
}

Object.assign(globalThis, {
	cancelAnimationFrame: (id: number) => clearTimeout(id),
	Element: dom.window.Element,
	FormData: dom.window.FormData,
	getComputedStyle: dom.window.getComputedStyle.bind(dom.window),
	HTMLElement: dom.window.HTMLElement,
	IS_REACT_ACT_ENVIRONMENT: true,
	Node: dom.window.Node,
	requestAnimationFrame: (callback: FrameRequestCallback) =>
		setTimeout(() => callback(Date.now()), 0) as unknown as number,
	ResizeObserver: ResizeObserverStub,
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
	matches: false,
	media: query,
	onchange: null,
	addListener: () => undefined,
	removeListener: () => undefined,
	addEventListener: () => undefined,
	removeEventListener: () => undefined,
	dispatchEvent: () => false,
});

const { act, cleanup, fireEvent, render, screen } = await import(
	"@testing-library/react"
);
const contentModule = await import("@/components/contact/content");
const realBuildEnquiryMailto = contentModule.buildEnquiryMailto;
type EnquiryFields = Parameters<typeof realBuildEnquiryMailto>[0];
let capturedFields: EnquiryFields | undefined;
let capturedHref = "";
mock.module("@/components/contact/content", () => ({
	...contentModule,
	buildEnquiryMailto: (fields: EnquiryFields) => {
		capturedFields = fields;
		capturedHref = realBuildEnquiryMailto(fields);
		return capturedHref;
	},
}));
const { Enquiry } = await import("./enquiry");

afterEach(() => {
	cleanup();
	dom.window.document.body.innerHTML = "";
	navigationErrors.length = 0;
	capturedFields = undefined;
	capturedHref = "";
});

function getForm(): HTMLFormElement {
	const form = document.querySelector("form");
	if (!form) {
		throw new Error("Enquiry form missing");
	}
	return form;
}

function fillContactDetails() {
	fireEvent.change(screen.getByLabelText("Your name"), {
		target: { value: "Asha Rao" },
	});
	fireEvent.change(screen.getByLabelText("Email address"), {
		target: { value: "asha@example.com" },
	});
	fireEvent.change(screen.getByLabelText("Phone number (optional)"), {
		target: { value: "+91 90000 00000" },
	});
	fireEvent.change(screen.getByLabelText("Company or hotel (optional)"), {
		target: { value: "Casa & Co" },
	});
	fireEvent.change(screen.getByLabelText("Project city"), {
		target: { value: "Gurugram" },
	});
}

async function selectOption(option: string) {
	const trigger = screen.getByRole("combobox", { name: "I need help with" });
	await act(() => {
		trigger.focus();
		fireEvent.keyDown(trigger, { key: "ArrowDown" });
	});
	const item = await screen.findByRole("option", { name: option });
	await act(() => {
		fireEvent.pointerDown(item);
		fireEvent.click(item);
	});
}

const routeCases = [
	{ name: "Home", presetCategory: "", presetRequirement: "" },
	{
		name: "Home preset",
		presetCategory: "Hotel furniture",
		presetRequirement: "",
	},
	{ name: "FAQ", presetCategory: "", presetRequirement: "" },
	{ name: "About", presetCategory: "", presetRequirement: "Factory visit" },
];

describe("custom enquiry prompt", () => {
	for (const routeCase of routeCases) {
		it(`keeps typed text across switches on ${routeCase.name}`, async () => {
			render(
				<Enquiry
					presetCategory={routeCase.presetCategory}
					presetRequirement={routeCase.presetRequirement}
				/>
			);

			const trigger = screen.getByRole("combobox", {
				name: "I need help with",
			});
			if (routeCase.presetRequirement) {
				expect(trigger.textContent).toContain(routeCase.presetRequirement);
			}
			const messageField = screen.getByRole("textbox", {
				name: "About your project",
			});
			if (routeCase.presetCategory) {
				expect(messageField).toHaveProperty(
					"value",
					`I would like to discuss ${routeCase.presetCategory.toLowerCase()}.`
				);
			}
			fireEvent.change(messageField, {
				target: { value: "Lobby seating\nwith custom joinery & brass." },
			});

			await selectOption("Custom message");

			const customField = screen.getByRole("textbox", {
				name: "Custom message",
			});
			expect(customField.getAttribute("placeholder")).toBe(
				"Describe your custom requirement"
			);
			expect(customField).toHaveProperty(
				"value",
				"Lobby seating\nwith custom joinery & brass."
			);

			await selectOption("Factory visit");

			const restoredField = screen.getByRole("textbox", {
				name: "About your project",
			});
			expect(
				screen.getByRole("combobox", { name: "I need help with" }).textContent
			).toContain("Factory visit");
			expect(restoredField).toHaveProperty(
				"value",
				"Lobby seating\nwith custom joinery & brass."
			);
		});
	}
});

describe("custom message validation", () => {
	it("rejects whitespace with linked feedback and focus", async () => {
		render(<Enquiry presetCategory="" presetRequirement="" />);
		await selectOption("Custom message");

		const field = screen.getByRole("textbox", { name: "Custom message" });
		expect(field).toHaveProperty("required", true);
		fireEvent.change(field, { target: { value: "  \n  " } });
		fireEvent.submit(getForm());

		const alert = await screen.findByRole("alert");
		expect(alert.id).toBe("enquiry-message-error");
		expect(alert.textContent).toBe("Enter a custom message.");
		expect(field.getAttribute("aria-describedby")).toBe(
			"enquiry-message-error"
		);
		expect(field.getAttribute("aria-invalid")).toBe("true");
		expect(document.activeElement).toBe(field);
		expect(capturedFields).toBeUndefined();
		expect(capturedHref).toBe("");
		expect(navigationErrors).toHaveLength(0);

		fireEvent.change(field, { target: { value: "Custom brass fittings." } });
		expect(screen.queryByRole("alert")).toBeNull();
		expect(field.getAttribute("aria-invalid")).toBeNull();
		expect(field.getAttribute("aria-describedby")).toBeNull();
	});

	it("shows linked feedback when the required custom message is empty", async () => {
		render(<Enquiry presetCategory="" presetRequirement="" />);
		await selectOption("Custom message");

		const field = screen.getByRole("textbox", { name: "Custom message" });
		fireEvent.invalid(field);

		const alert = await screen.findByRole("alert");
		expect(alert.id).toBe("enquiry-message-error");
		expect(field.getAttribute("aria-describedby")).toBe(
			"enquiry-message-error"
		);
		expect(document.activeElement).toBe(field);
	});

	it("clears stale errors when switching to a standard choice", async () => {
		render(<Enquiry presetCategory="" presetRequirement="" />);
		await selectOption("Custom message");

		const field = screen.getByRole("textbox", { name: "Custom message" });
		fireEvent.change(field, { target: { value: "   " } });
		fireEvent.submit(getForm());
		expect(await screen.findByRole("alert")).toBeTruthy();

		await selectOption("Factory visit");

		expect(screen.queryByRole("alert")).toBeNull();
		const restored = screen.getByRole("textbox", {
			name: "About your project",
		});
		expect(restored).toHaveProperty("required", false);
		expect(restored.getAttribute("aria-invalid")).toBeNull();

		fillContactDetails();
		fireEvent.change(restored, { target: { value: "Lobby seating" } });
		fireEvent.submit(getForm());

		expect(capturedFields?.requirement).toBe("Factory visit");
		expect(capturedFields?.details).toBe("Lobby seating");
	});
});

describe("custom enquiry draft", () => {
	it("decodes requirement, multiline text, special characters and contact fields once", async () => {
		render(<Enquiry presetCategory="" presetRequirement="" />);
		await selectOption("Custom message");
		fillContactDetails();

		const details = "Lobby seating\nwith brass & teak — ₹2,50,000";
		fireEvent.change(screen.getByRole("textbox", { name: "Custom message" }), {
			target: { value: details },
		});
		fireEvent.submit(getForm());

		expect(capturedFields).toEqual({
			city: "Gurugram",
			company: "Casa & Co",
			details,
			email: "asha@example.com",
			name: "Asha Rao",
			phone: "+91 90000 00000",
			requirement: "Custom message",
		});
		const url = new URL(capturedHref);
		expect(url.protocol).toBe("mailto:");
		expect(url.pathname).toBe(contentModule.contactEmail);
		expect(url.searchParams.get("subject")).toBe(
			"Project enquiry — Asha Rao, Gurugram"
		);
		const body = url.searchParams.get("body") ?? "";
		expect(body.match(/Custom message/g)).toHaveLength(1);
		expect(body).toContain("Requirement: Custom message");
		expect(body).toContain("Name: Asha Rao");
		expect(body).toContain("Email: asha@example.com");
		expect(body).toContain("Phone: +91 90000 00000");
		expect(body).toContain("Company or hotel: Casa & Co");
		expect(body).toContain("Project city: Gurugram");
		expect(body).toContain(`\n\nProject details:\n${details}`);
		expect(navigationErrors).toHaveLength(1);
	});
});
