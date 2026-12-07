import { analyticsEnabled } from "@/lib/analytics";

import { PolicyReview, PolicySection } from "./policy-section";

export function InformationCollected() {
	return (
		<PolicySection
			id="information-collected"
			number={1}
			title="Information we collect"
		>
			<p>
				We collect what you choose to send us about a project, and the limited
				technical data this website records while you use it.
			</p>
			<p>
				<strong>Contact details.</strong> Name, company or hotel name, email
				address, phone number, project city, requirement type and your message:
				the fields in the contact form. The form does not send anything itself.
				It opens an email in your mail app, and you send it from there.
			</p>
			<p>
				<strong>Project specifications.</strong> Floor plans, design drawings,
				Bills of Quantities, sample requests and furniture quantities. Today
				these reach us by email, WhatsApp or in person; this website has no file
				upload.
			</p>
			<p>
				<strong>Technical and usage data.</strong>{" "}
				{analyticsEnabled
					? "We use Google Analytics to measure visits and navigation on our production website. It can collect the pages you view, how you arrived, and browser or device information. Our hosting provider may also keep server logs."
					: "This website runs no analytics. Our hosting provider may keep server logs."}
			</p>
			<PolicyReview>
				Enquiry forms on every page prepare a draft in the visitor's mail app
				and send nothing themselves. Confirm the fields retained, where
				enquiries will land if a form is connected to a service, whether an
				upload will be added, and how long hosting logs are kept.
			</PolicyReview>
		</PolicySection>
	);
}
