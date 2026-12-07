import { analyticsEnabled } from "@/lib/analytics";

import { PolicySection } from "./policy-section";

export function Cookies() {
	return (
		<PolicySection id="cookies" number={6} title="Cookies">
			{analyticsEnabled ? (
				<p>
					Google Analytics may use cookies to measure visits, depending on your
					browser settings and any consent choices you make on the website.
				</p>
			) : (
				<p>This website does not use cookies for analytics.</p>
			)}
			<p>
				Your browser settings still control cookies from any site you visit.
				Declining or clearing cookies does not restrict the enquiry form or the
				rest of this page.
			</p>
		</PolicySection>
	);
}
