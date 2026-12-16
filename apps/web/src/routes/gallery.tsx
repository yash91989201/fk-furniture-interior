/** biome-ignore-all lint/performance/noJsxPropsBind: gallery state handlers */
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
	describeGallery,
	type GalleryCategoryId,
	type GalleryWork,
	galleryWorks,
} from "@/components/gallery/content";
import { GalleryEnquiry } from "@/components/gallery/gallery-enquiry";
import { GalleryFilters } from "@/components/gallery/gallery-filters";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { GalleryHero } from "@/components/gallery/gallery-hero";
import { GalleryLightbox } from "@/components/gallery/gallery-lightbox";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteNav } from "@/components/home/site-nav";
import { usePrefersReducedMotion } from "@/hooks/use-media";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
	component: GalleryComponent,
	head: () =>
		pageHead({
			title: "Furniture & Interior Design Gallery | FK Furniture",
			description: describeGallery(),
			path: "/gallery/",
			image: galleryWorks[0]?.image,
		}),
});

function GalleryComponent() {
	const reduced = usePrefersReducedMotion();
	const [active, setActive] = useState<GalleryCategoryId>("all");
	const [selected, setSelected] = useState<GalleryWork | null>(null);
	const [reference, setReference] = useState("");
	const [focusEnquiry, setFocusEnquiry] = useState(false);
	const triggerRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!focusEnquiry) {
			return;
		}
		const section = document.getElementById("gallery-enquiry");
		section?.scrollIntoView({
			behavior: reduced ? "auto" : "smooth",
			block: "start",
		});
		section?.focus({ preventScroll: true });
		setFocusEnquiry(false);
	}, [focusEnquiry, reduced]);

	useEffect(() => {
		if (selected || !triggerRef.current) {
			return;
		}
		const trigger = triggerRef.current;
		triggerRef.current = null;
		trigger.focus();
	}, [selected]);

	function handleClose() {
		setSelected(null);
	}

	function handleOpen(work: GalleryWork, trigger: HTMLElement) {
		triggerRef.current = trigger;
		setSelected(work);
	}

	function handleInquire(itemReference: string) {
		triggerRef.current = null;
		setSelected(null);
		setReference(itemReference);
		setFocusEnquiry(true);
	}

	return (
		<div className="home-page selection:bg-primary selection:text-primary-foreground">
			<a
				className="absolute top-3 left-[max(var(--home-gutter),env(safe-area-inset-left))] z-20 inline-flex min-h-11 -translate-y-[200%] items-center bg-primary px-4 font-medium text-primary-foreground text-sm focus:translate-y-0"
				href="#gallery-work"
			>
				Skip to gallery work
			</a>
			<SiteNav compactStart />
			<main className="[--gallery-aubergine:var(--secondary)]">
				<GalleryHero />
				<GalleryFilters active={active} onChange={setActive} />
				<GalleryGrid active={active} onOpen={handleOpen} />
				<GalleryEnquiry reference={reference} />
			</main>
			<SiteFooter />
			<GalleryLightbox
				onClose={handleClose}
				onInquire={handleInquire}
				work={selected}
			/>
		</div>
	);
}
