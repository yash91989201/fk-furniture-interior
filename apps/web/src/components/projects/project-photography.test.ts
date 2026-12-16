import { describe, expect, it } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import {
	type ProjectPhotoScene,
	projectPhotography,
} from "./project-photography";

interface SelectionScene {
	alt: string;
	caption: string;
	id: string;
	sha256: string;
	sourceHeight: number;
	sourcePath: string;
	sourceWidth: number;
	widths: readonly number[];
}

interface SelectionFile {
	projects: Record<
		string,
		{
			cover: string;
			scenes: readonly SelectionScene[];
			exclusions: readonly { sourcePath: string }[];
		}
	>;
	summary: { excludedJpegs: number; projects: number; selectedScenes: number };
}

interface ManifestFile {
	height: number;
	project: string;
	sha256: string;
	sourcePath: string;
	width: number;
}

interface ManifestFileData {
	excluded: readonly { sourcePath: string }[];
	files: readonly ManifestFile[];
	summary: {
		distinctHashes: number;
		duplicateGroups: number;
		folders: number;
		jpegs: number;
	};
}

const SOURCE_SET_WHITESPACE = /\s+/;
const HEX_SHA256 = /^[a-f0-9]{64}$/;
const PUBLIC_DERIVATIVE = /\.(avif|webp)$/;
const PRIVATE_SOURCE_NAME = /WhatsApp|\.jpe?g|docs\/brief/i;
const PUBLIC_SCENE_SRC = /^\/projects\/[a-z0-9-]+\/[a-z0-9-]+-\d+\.webp$/;

interface DecodedImage {
	format: "AVIF" | "WEBP";
	height: number;
	mime: string;
	width: number;
}

function decodeWebp(bytes: Uint8Array): DecodedImage {
	const magic = Buffer.from(bytes.subarray(0, 4)).toString("ascii");
	const webp = Buffer.from(bytes.subarray(8, 12)).toString("ascii");
	if (magic !== "RIFF" || webp !== "WEBP") {
		throw new Error("Not a WebP file");
	}
	const view = Buffer.from(bytes);
	const chunk = view.toString("ascii", 12, 16);
	let width = 0;
	let height = 0;
	if (chunk === "VP8X") {
		width = 1 + view.readUIntLE(24, 3);
		height = 1 + view.readUIntLE(27, 3);
	} else if (chunk === "VP8 ") {
		width = view.readUInt16LE(26) % 16_384;
		height = view.readUInt16LE(28) % 16_384;
	} else if (chunk === "VP8L") {
		const bits = view.readUInt32LE(21);
		width = (bits % 16_384) + 1;
		height = (Math.floor(bits / 16_384) % 16_384) + 1;
	} else {
		throw new Error(`Unsupported WebP chunk ${chunk}`);
	}
	return { format: "WEBP", height, mime: "image/webp", width };
}

function decodeAvif(bytes: Uint8Array): DecodedImage {
	const view = Buffer.from(bytes);
	if (
		view.toString("ascii", 4, 8) !== "ftyp" ||
		!["avif", "avis"].includes(view.toString("ascii", 8, 12))
	) {
		throw new Error("Not an AVIF file");
	}
	const ispe = view.indexOf("ispe");
	if (ispe < 0) {
		throw new Error("AVIF file has no ispe box");
	}
	return {
		format: "AVIF",
		height: view.readUInt32BE(ispe + 12),
		mime: "image/avif",
		width: view.readUInt32BE(ispe + 8),
	};
}

function decodeImage(filePath: string): DecodedImage {
	const bytes = readFileSync(filePath);
	const prefix = Buffer.from(bytes.subarray(4, 8)).toString("ascii");
	return prefix === "ftyp" ? decodeAvif(bytes) : decodeWebp(bytes);
}

function sourceSetEntries(
	srcSet: string
): { src: string; width: number; descriptor: string }[] {
	return srcSet.split(",").map((entry) => {
		const [src = "", descriptor = ""] = entry
			.trim()
			.split(SOURCE_SET_WHITESPACE);
		const width = Number(descriptor.replace("w", ""));
		return { descriptor, src, width };
	});
}

const repoRoot = join(import.meta.dir, "../../../../..");
const publicDir = join(repoRoot, "apps/web/public");
const selectionDir = join(repoRoot, "docs/project-photography");
const selection = JSON.parse(
	readFileSync(join(selectionDir, "selection.json"), "utf8")
) as SelectionFile;
const manifest = JSON.parse(
	readFileSync(join(selectionDir, "manifest.json"), "utf8")
) as ManifestFileData;

const selectionScenes = Object.entries(selection.projects).flatMap(
	([project, data]) =>
		data.scenes.map((scene) => ({ project, scene, cover: data.cover }))
);

const expectedProjects = [
	"amritsar-airport-lounge",
	"amritsar-rail-coach-restaurant",
	"andhra-house",
	"hotel-omega-sector-45-gurgaon",
	"nagpur-airport-lounge",
	"ranchi-airport-lounge",
	"visakhapatnam-airport-lounge",
];

describe("project photography registry", () => {
	it("gives every scene a unique id, project key, cover and descriptive copy", () => {
		const ids = projectPhotography.map((scene) => scene.id);
		expect(new Set(ids).size).toBe(ids.length);
		expect(
			[...new Set(projectPhotography.map((scene) => scene.project))].sort()
		).toEqual(expectedProjects);

		for (const project of expectedProjects) {
			const scenes = projectPhotography.filter(
				(scene) => scene.project === project
			);
			expect(scenes.filter((scene) => scene.role === "cover")).toHaveLength(1);
			expect(scenes.filter((scene) => scene.role === "supporting").length).toBe(
				scenes.length - 1
			);
		}

		const alts = projectPhotography.map((scene) => scene.alt);
		const captions = projectPhotography.map((scene) => scene.caption);
		expect(new Set(alts).size).toBe(alts.length);
		expect(new Set(captions).size).toBe(captions.length);
		for (const scene of projectPhotography) {
			expect(scene.alt.length).toBeGreaterThan(40);
			expect(scene.alt.endsWith(".")).toBe(true);
			expect(scene.caption?.length ?? 0).toBeGreaterThan(20);
			expect(scene.caption?.endsWith(".")).toBe(true);
			expect(scene.sourceSha256).toMatch(HEX_SHA256);
		}
	});

	it("maps every public scene to a private source without leaking source names", () => {
		const registryKeys = new Set(
			projectPhotography.map((scene) => `${scene.project}/${scene.id}`)
		);
		const selectionKeys = new Set(
			selectionScenes.map(({ project, scene }) => `${project}/${scene.id}`)
		);
		expect(registryKeys).toEqual(selectionKeys);
		expect(projectPhotography).toHaveLength(selectionScenes.length);

		const manifestByPath = new Map(
			manifest.files.map((file) => [file.sourcePath, file])
		);
		for (const { project, scene: selected, cover } of selectionScenes) {
			const registryScene = projectPhotography.find(
				(scene) => scene.id === selected.id
			);
			expect(registryScene?.project).toBe(project);
			expect(registryScene?.sourceSha256).toBe(selected.sha256);
			expect(registryScene?.widths).toEqual(selected.widths);
			expect(registryScene?.alt).toBe(selected.alt);
			expect(registryScene?.caption).toBe(selected.caption);
			expect(registryScene?.role).toBe(
				selected.id === cover ? "cover" : "supporting"
			);

			const source = manifestByPath.get(selected.sourcePath);
			expect(source?.sha256).toBe(selected.sha256);
			expect(source?.project).toBe(project);
			expect(source?.width).toBe(selected.sourceWidth);
			expect(source?.height).toBe(selected.sourceHeight);
		}

		let accounted = 0;
		for (const data of Object.values(selection.projects)) {
			accounted += data.scenes.length + data.exclusions.length;
		}
		expect(accounted).toBe(manifest.summary.jpegs);
		expect(selection.summary.selectedScenes).toBe(projectPhotography.length);
		expect(selection.summary.excludedJpegs).toBe(
			manifest.summary.jpegs - projectPhotography.length
		);
		expect(manifest.summary).toEqual({
			distinctHashes: 108,
			duplicateGroups: 2,
			folders: 7,
			jpegs: 110,
		});
		expect(manifest.excluded).toHaveLength(1);

		const publicData = JSON.stringify(projectPhotography);
		expect(publicData).not.toContain("WhatsApp");
		expect(publicData).not.toContain(".jpeg");
		expect(publicData).not.toContain("docs/brief");
		expect(publicData).not.toContain("20.12.");
	});

	it("serves decoded AVIF and WebP candidates at actual widths with a WebP fallback", () => {
		const expectedFiles = new Set<string>();
		for (const scene of projectPhotography) {
			expect(scene.widths.length).toBeGreaterThan(0);
			expect([...scene.widths].sort((a, b) => a - b)).toEqual([
				...scene.widths,
			]);
			expect(Math.max(...scene.widths)).toBe(scene.width);
			const selectionScene = selectionScenes.find(
				({ project, scene: selected }) =>
					project === scene.project && selected.id === scene.id
			)?.scene;
			expect(selectionScene).toBeDefined();
			if (!selectionScene) {
				continue;
			}
			expect(Math.max(...scene.widths)).toBeLessThanOrEqual(
				selectionScene.sourceWidth
			);

			const expectedWebp = scene.widths.map(
				(width) =>
					`/projects/${scene.project}/${scene.id}-${width}.webp ${width}w`
			);
			const expectedAvif = scene.widths.map(
				(width) =>
					`/projects/${scene.project}/${scene.id}-${width}.avif ${width}w`
			);
			expect(sourceSetEntries(scene.srcSet)).toEqual(
				expectedWebp.map((entry) => {
					const [src = "", descriptor = ""] = entry.split(" ");
					return { descriptor, src, width: Number(descriptor.slice(0, -1)) };
				})
			);
			expect(sourceSetEntries(scene.avifSrcSet)).toEqual(
				expectedAvif.map((entry) => {
					const [src = "", descriptor = ""] = entry.split(" ");
					return { descriptor, src, width: Number(descriptor.slice(0, -1)) };
				})
			);
			expect(scene.src).toBe(
				`/projects/${scene.project}/${scene.id}-${scene.width}.webp`
			);

			for (const width of scene.widths) {
				const base = `${scene.project}/${scene.id}-${width}`;
				const expectedHeight = (scene.height * width) / scene.width;
				for (const extension of ["webp", "avif"] as const) {
					const relativePath = `${base}.${extension}`;
					expectedFiles.add(relativePath);
					const absolutePath = join(publicDir, "projects", relativePath);
					expect(existsSync(absolutePath)).toBe(true);
					const decoded = decodeImage(absolutePath);
					expect(decoded.format).toBe(extension === "webp" ? "WEBP" : "AVIF");
					expect(decoded.mime).toBe(
						extension === "webp" ? "image/webp" : "image/avif"
					);
					expect(decoded.width).toBe(width);
					expect(Math.abs(decoded.height - expectedHeight)).toBeLessThanOrEqual(
						1
					);
				}
			}

			const largestWebp = decodeImage(
				join(
					publicDir,
					"projects",
					scene.project,
					`${scene.id}-${scene.width}.webp`
				)
			);
			const largestAvif = decodeImage(
				join(
					publicDir,
					"projects",
					scene.project,
					`${scene.id}-${scene.width}.avif`
				)
			);
			expect(largestWebp.width).toBe(scene.width);
			expect(largestWebp.height).toBe(scene.height);
			expect(largestAvif.width).toBe(scene.width);
			expect(largestAvif.height).toBe(scene.height);
		}

		const published = readdirSync(join(publicDir, "projects"), {
			recursive: true,
		})
			.map(String)
			.filter((name) => PUBLIC_DERIVATIVE.test(name))
			.map((name) => name.split("\\").join("/"));
		expect(new Set(published)).toEqual(expectedFiles);
		for (const name of published) {
			expect(name).not.toMatch(PRIVATE_SOURCE_NAME);
		}
	});

	it("keeps scene keys stable and parseable for picture rendering", () => {
		const covers = (project: string): ProjectPhotoScene[] =>
			projectPhotography.filter(
				(scene) => scene.project === project && scene.role === "cover"
			);
		expect(covers("ranchi-airport-lounge")[0]?.id).toBe(
			"ranchi-lounge-buffet-seating"
		);
		expect(covers("andhra-house")[0]?.id).toBe("andhra-house-dining-hall");
		for (const scene of projectPhotography) {
			expect(scene.src).toMatch(PUBLIC_SCENE_SRC);
			expect(scene.avifSrcSet).toContain(`.avif ${scene.widths[0]}w`);
		}
	});
});
