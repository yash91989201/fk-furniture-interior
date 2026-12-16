/** biome-ignore-all lint/performance/noJsxPropsBind: handlers close over form state */
import { Button } from "@fk-furniture-interior/ui/components/button";
import {
	Field,
	FieldError,
	FieldGroup,
} from "@fk-furniture-interior/ui/components/field";
import { Input } from "@fk-furniture-interior/ui/components/input";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@fk-furniture-interior/ui/components/select";
import { Textarea } from "@fk-furniture-interior/ui/components/textarea";
import {
	type ChangeEvent,
	type FormEvent,
	useEffect,
	useRef,
	useState,
} from "react";

import {
	buildEnquiryMailto,
	contactEmail,
	gurgaonOffice,
} from "@/components/contact/content";

import { enquiryOptions } from "./content";

const CUSTOM_MESSAGE = "Custom message";

const HOME_COPY = {
	body: "Share the location, scope and timeline, with drawings, renders or a BOQ if you have them. We reply with questions or a quotation plan.",
	heading: "Tell us about your project.",
	title: "Start with the brief.",
};

export function Enquiry({
	presetCategory,
	presetRequirement,
	copy = HOME_COPY,
}: {
	presetCategory: string;
	presetRequirement: string;
	copy?: { body: string; heading: string; title: string };
}) {
	const [mounted, setMounted] = useState(false);
	const [requirement, setRequirement] = useState(presetRequirement || "");
	const [message, setMessage] = useState(
		presetCategory
			? `I would like to discuss ${presetCategory.toLowerCase()}.`
			: ""
	);
	const [messageError, setMessageError] = useState<string | null>(null);
	const messageFieldRef = useRef<HTMLTextAreaElement>(null);

	useEffect(() => {
		setMounted(true);
	}, []);

	function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const value = (key: string) => String(data.get(key) ?? "").trim();
		const details = value("message");
		if (requirement === CUSTOM_MESSAGE && !details) {
			setMessageError("Enter a custom message.");
			messageFieldRef.current?.focus();
			return;
		}
		setMessageError(null);
		window.location.href = buildEnquiryMailto({
			city: value("city"),
			company: value("company") || undefined,
			details,
			email: value("email"),
			name: value("name"),
			phone: value("phone") || undefined,
			requirement,
		});
	}

	function handleRequirementChange(value: unknown) {
		if (typeof value === "string") {
			setRequirement(value);
			setMessageError(null);
		}
	}

	function handleMessageChange(event: ChangeEvent<HTMLTextAreaElement>) {
		setMessage(event.currentTarget.value);
		setMessageError(null);
	}

	function handleMessageInvalid(event: FormEvent<HTMLTextAreaElement>) {
		if (requirement === CUSTOM_MESSAGE) {
			event.preventDefault();
			setMessageError("Enter a custom message.");
			messageFieldRef.current?.focus();
		}
	}

	const isCustomMessage = requirement === CUSTOM_MESSAGE;

	const formFields = (
		<>
			<Field>
				<Input
					aria-label="Your name"
					autoComplete="name"
					id="enquiry-name"
					name="name"
					placeholder="Your name"
					required
					surface="line"
				/>
			</Field>
			<Field>
				<Input
					aria-label="Email address"
					autoComplete="email"
					id="enquiry-email"
					name="email"
					placeholder="Email address"
					required
					surface="line"
					type="email"
				/>
			</Field>
			<Field>
				<Input
					aria-label="Phone number (optional)"
					autoComplete="tel"
					id="enquiry-phone"
					name="phone"
					placeholder="Phone number (optional)"
					surface="line"
					type="tel"
				/>
			</Field>
			<Field>
				<Input
					aria-label="Company or hotel (optional)"
					autoComplete="organization"
					id="enquiry-company"
					name="company"
					placeholder="Company or hotel (optional)"
					surface="line"
				/>
			</Field>
			<Field>
				<Input
					aria-label="Project city"
					autoComplete="address-level2"
					id="enquiry-city"
					name="city"
					placeholder="City of the project"
					surface="line"
				/>
			</Field>
			<Field>
				<Select onValueChange={handleRequirementChange} value={requirement}>
					<SelectTrigger
						aria-label="I need help with"
						className="w-full"
						id="enquiry-requirement"
					>
						<SelectValue placeholder="I need help with" />
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							{enquiryOptions.map((option) => (
								<SelectItem key={option} value={option}>
									{option}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			</Field>
			<Field className="home-full" data-invalid={Boolean(messageError)}>
				<Textarea
					aria-describedby={messageError ? "enquiry-message-error" : undefined}
					aria-invalid={messageError ? true : undefined}
					aria-label={isCustomMessage ? "Custom message" : "About your project"}
					id="enquiry-message"
					name="message"
					onChange={handleMessageChange}
					onInvalid={handleMessageInvalid}
					placeholder={
						isCustomMessage
							? "Describe your custom requirement"
							: "The space, the scope, and what you need"
					}
					ref={messageFieldRef}
					required={isCustomMessage}
					surface="line"
					value={message}
				/>
				{messageError ? (
					<FieldError id="enquiry-message-error">{messageError}</FieldError>
				) : null}
			</Field>
		</>
	);

	return (
		<section className="home-section home-enquiry" id="fk-enquiry">
			<div className="home-enquiry-grid">
				<div className="home-enquiry-invite">
					<h2 className="home-enquiry-title">{copy.title}</h2>
					<h3>{copy.heading}</h3>
					<p>{copy.body}</p>
					<p className="home-muted">
						Prefer to write directly? Email{" "}
						<a
							className="underline decoration-1 underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
							href={`mailto:${contactEmail}`}
						>
							{contactEmail}
						</a>{" "}
						or call{" "}
						<a
							className="underline decoration-1 underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
							href={gurgaonOffice.phones[0].href}
						>
							{gurgaonOffice.phones[0].display}
						</a>
						.
					</p>
				</div>
				<form className="home-enquiry-form" onSubmit={onSubmit}>
					<fieldset className="contents" disabled={!mounted}>
						<FieldGroup className="home-form-grid !grid gap-4">
							{formFields}
						</FieldGroup>
						<Button className="home-enquiry-button" type="submit">
							Open email draft
						</Button>
					</fieldset>
				</form>
			</div>
		</section>
	);
}
