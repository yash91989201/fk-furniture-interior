import { analyticsEnabled } from "@/lib/analytics";

import { PolicySection } from "./policy-section";

export function InformationUse() {
	return (
		<PolicySection
			id="how-we-use-information"
			number={2}
			title="How we use your information"
		>
			<p>
				We use your details to answer the enquiry you sent and to deliver the
				work you ask for:
			</p>
			<ul>
				<li>Prepare estimates, quotes and mock-up schedules.</li>
				<li>
					Discuss technical drawings, material finishes, production timelines
					and logistics.
				</li>
				<li>
					Arrange site measurement visits, delivery dispatches and installation.
				</li>
				<li>Answer technical questions and support you after handover.</li>
			</ul>
			{analyticsEnabled ? (
				<p>
					We use website analytics to understand which pages visitors use and to
					improve the site.
				</p>
			) : null}
		</PolicySection>
	);
}
