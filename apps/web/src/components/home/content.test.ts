import { describe, expect, it } from "bun:test";

import { conditionsApplyNote } from "../../lib/warranty";
import { processSteps } from "./content";

describe("home process content", () => {
	it("starts the four results with A, An, Finished and Installed", () => {
		const outcomes = processSteps.map(
			(step) => step.deliverable.split(": ")[1]?.split(" ")[0]
		);

		expect(outcomes).toEqual(["A", "An", "Finished", "Installed"]);
	});

	it("qualifies the final warranty result", () => {
		const lastStep = processSteps.at(-1);

		expect(lastStep?.deliverable).toBe(
			"Result: Installed furniture and a 5-year manufacturing warranty*."
		);
		expect(lastStep && "note" in lastStep ? lastStep.note : null).toBe(
			conditionsApplyNote
		);
	});
});
