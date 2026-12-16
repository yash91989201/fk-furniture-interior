import { describe, expect, it } from "bun:test";

import {
	buildEnquiryMailto,
	contactEmail,
	requirementOptions,
} from "./content";

describe("requirementOptions", () => {
	it("keeps the separate Contact list unchanged", () => {
		expect(requirementOptions).toEqual([
			"New project",
			"Renovation or upgrade",
			"Design consultation",
			"Furniture quotation",
			"Turnkey project",
		]);
	});
});

describe("buildEnquiryMailto", () => {
	it("addresses the verified email and encodes the enquiry", () => {
		const href = buildEnquiryMailto({
			city: "Panaji",
			company: "Casa Verde",
			details: "Lobby and 24 guest rooms.",
			email: "asha@example.com",
			name: "Asha Rao",
			phone: "+91 90000 00000",
			requirement: "Turnkey project",
		});
		const url = new URL(href);

		expect(href.startsWith(`mailto:${contactEmail}?`)).toBe(true);
		expect(url.searchParams.get("subject")).toBe(
			"Project enquiry — Asha Rao, Panaji"
		);
		const body = url.searchParams.get("body") ?? "";
		expect(body).toContain("Phone: +91 90000 00000");
		expect(body).toContain("Company or hotel: Casa Verde");
		expect(body).toContain("Requirement: Turnkey project");
		expect(body).toContain("\n\nProject details:\nLobby and 24 guest rooms.");
	});

	it("omits empty optional fields", () => {
		const body = new URL(
			buildEnquiryMailto({
				city: "Goa",
				details: "A dining table.",
				email: "dev@example.com",
				name: "Dev",
				requirement: "Furniture quotation",
			})
		).searchParams.get("body");

		expect(body).not.toContain("Phone:");
		expect(body).not.toContain("Company or hotel:");
		expect(body).toContain("Name: Dev");
	});

	it("decodes a custom draft with multiline text and special characters once", () => {
		const url = new URL(
			buildEnquiryMailto({
				city: "Gurugram",
				company: "Casa & Co",
				details: "Lobby seating\nwith brass & teak — ₹2,50,000",
				email: "asha@example.com",
				name: "Asha Rao",
				phone: "+91 90000 00000",
				requirement: "Custom message",
			})
		);
		const body = url.searchParams.get("body") ?? "";

		expect(url.searchParams.get("subject")).toBe(
			"Project enquiry — Asha Rao, Gurugram"
		);
		expect(body.match(/Custom message/g)).toHaveLength(1);
		expect(body).toContain("Requirement: Custom message");
		expect(body).toContain("Name: Asha Rao");
		expect(body).toContain("Email: asha@example.com");
		expect(body).toContain("Phone: +91 90000 00000");
		expect(body).toContain("Company or hotel: Casa & Co");
		expect(body).toContain("Project city: Gurugram");
		expect(body).toContain(
			"\n\nProject details:\nLobby seating\nwith brass & teak — ₹2,50,000"
		);
	});
});
