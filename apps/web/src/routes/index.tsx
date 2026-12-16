/** biome-ignore-all lint/performance/noJsxPropsBind: home page wires section callbacks */
import { createFileRoute } from "@tanstack/react-router";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { useEffect, useState } from "react";
import { About } from "@/components/home/about";
import { Craft } from "@/components/home/craft";
import { Enquiry } from "@/components/home/enquiry";
import { Furniture } from "@/components/home/furniture";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { Projects } from "@/components/home/projects";
import { Services } from "@/components/home/services";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteNav } from "@/components/home/site-nav";
import { usePrefersReducedMotion } from "@/hooks/use-media";
import homeCss from "@/styles/home.css?url";

const SCROLL_OPTIONS = {
	allowNestedScroll: true,
	anchors: true,
	autoRaf: true,
	lerp: 0.1,
	syncTouch: false,
	wheelMultiplier: 0.75,
};

import { contactEmail, gurgaonOffice } from "@/components/contact/content";
import { jsonLd, pageHead, siteName } from "@/lib/seo";
import { siteUrl } from "@/lib/site-urls";

export const Route = createFileRoute("/")({
	component: HomeComponent,
	head: () => {
		const head = pageHead({
			title:
				"Furniture Manufacturer & Interior Designer Delhi NCR | FK Furniture",
			description:
				"FK Furniture & Interior is a furniture manufacturer based in Delhi NCR, offering premium custom furniture manufacturing, interior design and turnkey solutions for residential, commercial and hospitality spaces across India.",
			openGraph: {
				description:
					"FK Furniture & Interior is a trusted furniture manufacturer and interior solutions provider based in Delhi NCR, offering customised furniture manufacturing, premium furniture designs and turnkey interior solutions for residential, commercial and hospitality spaces across India. We specialise in creating functional, elegant and thoughtfully designed furniture that combines craftsmanship, quality and contemporary aesthetics. From bespoke furniture for homes and offices to hotel furniture, resort interiors and commercial furnishing solutions, our approach focuses on meeting unique project requirements with precision and attention to detail. As a furniture manufacturer based in Delhi NCR with delivery and installation across India, we help businesses and homeowners transform their spaces through customised furniture and interior design solutions. Whether you are planning a new interior project, renovating an existing property or looking for tailored furniture solutions, FK Furniture & Interior brings design, functionality and style together to create inspiring spaces. Explore our furniture manufacturing, interior design and turnkey solutions across India from our Delhi NCR base.",
				title: "Furniture Manufacturer in Delhi NCR",
			},
			path: "/",
		});
		return {
			...head,
			links: [...head.links, { rel: "stylesheet", href: homeCss }],
			meta: [
				...head.meta,
				{
					name: "google-site-verification",
					content: "oE2B4nF7yOK3pSp4pB2_1ckLO77BEOOpKOPUEYDj7P4",
				},
			],
			scripts: [
				jsonLd({
					"@type": "Organization",
					name: siteName,
					url: siteUrl("/"),
					logo: siteUrl("/brand/logo-full-768.webp"),
					email: contactEmail,
					telephone: gurgaonOffice.phones[0].display,
				}),
			],
		};
	},
});

function HomeComponent() {
	const reduced = usePrefersReducedMotion();
	const [mounted, setMounted] = useState(false);
	const [presetCategory, setPresetCategory] = useState("");
	const [presetRequirement, setPresetRequirement] = useState("");

	useEffect(() => {
		setMounted(true);
	}, []);

	function handleEnquire(category: string, requirement: string) {
		setPresetCategory(category);
		setPresetRequirement(requirement);
	}

	return (
		<div className="home-page">
			{mounted && !reduced ? (
				<ReactLenis options={SCROLL_OPTIONS} root />
			) : null}
			<a className="home-skip" href="#fk-projects">
				Skip to selected project
			</a>
			<SiteNav />
			<main>
				<Hero />
				<Projects />
				<About />
				<Services />
				<Furniture onEnquire={handleEnquire} />
				<Craft />
				<Process />
				<Enquiry
					key={`${presetCategory}-${presetRequirement}`}
					presetCategory={presetCategory}
					presetRequirement={presetRequirement}
				/>
			</main>
			<SiteFooter />
		</div>
	);
}
