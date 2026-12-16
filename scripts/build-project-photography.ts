import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

interface SelectedScene {
	id: string;
	sourceHeight: number;
	sourcePath: string;
	sourceWidth: number;
	widths: readonly number[];
}

interface Selection {
	outputRoot: string;
	projects: Record<string, { scenes: readonly SelectedScene[] }>;
}

interface Output {
	absolutePath: string;
	expectedFormat: "AVIF" | "WEBP";
	height: number;
	name: string;
	width: number;
}

const selection = JSON.parse(
	readFileSync(
		new URL("../docs/project-photography/selection.json", import.meta.url),
		"utf8"
	)
) as Selection;

const runMagick = (args: readonly string[]) => {
	const result = spawnSync("magick", [...args], { encoding: "utf8" });
	if (result.error) {
		throw result.error;
	}
	if (result.status !== 0) {
		throw new Error(`magick ${args.join(" ")} failed: ${result.stderr.trim()}`);
	}
	return result.stdout;
};

const outputs: Output[] = [];

for (const [slug, project] of Object.entries(selection.projects)) {
	const directory = fileURLToPath(
		new URL(`../${selection.outputRoot}/${slug}/`, import.meta.url)
	);
	mkdirSync(directory, { recursive: true });

	for (const scene of project.scenes) {
		for (const width of scene.widths) {
			if (width > scene.sourceWidth) {
				throw new Error(
					`${scene.id}: width ${width} would enlarge source ${scene.sourceWidth}`
				);
			}
			const height = (scene.sourceHeight * width) / scene.sourceWidth;

			for (const [extension, quality, expectedFormat] of [
				["webp", "80", "WEBP"],
				["avif", "55", "AVIF"],
			] as const) {
				const name = `${scene.id}-${width}.${extension}`;
				const absolutePath = `${directory}${name}`;
				const args = [
					scene.sourcePath,
					"-auto-orient",
					"-strip",
					"-resize",
					`${width}x`,
				];
				if (extension === "webp") {
					args.push("-define", "webp:method=6");
				}
				args.push("-quality", quality, `${extension}:${absolutePath}`);
				runMagick(args);
				outputs.push({
					absolutePath,
					expectedFormat,
					height,
					name,
					width,
				});
			}
		}
	}
}

const expectedByBasename = new Map(outputs.map((item) => [item.name, item]));
const verified = new Set<string>();
const chunkSize = 12;

for (let start = 0; start < outputs.length; start += chunkSize) {
	const chunk = outputs.slice(start, start + chunkSize);
	const result = runMagick([
		...chunk.map((item) => item.absolutePath),
		"-format",
		"%f|%m|%w|%h\n",
		"info:",
	]);
	for (const line of result.trim().split("\n")) {
		const [name = "", format = "", widthText = "", heightText = ""] =
			line.split("|");
		const expected = expectedByBasename.get(name);
		if (!expected) {
			throw new Error(`Unexpected decoded output ${name}`);
		}
		const width = Number(widthText);
		const height = Number(heightText);
		if (format !== expected.expectedFormat) {
			throw new Error(
				`${name}: decoded MIME format ${format}, expected ${expected.expectedFormat}`
			);
		}
		if (width !== expected.width) {
			throw new Error(
				`${name}: decoded width ${width}, expected ${expected.width}`
			);
		}
		if (Math.abs(height - expected.height) > 1) {
			throw new Error(
				`${name}: decoded height ${height} breaks aspect ratio ${expected.height}`
			);
		}
		verified.add(name);
	}
}

for (const output of outputs) {
	if (!verified.has(output.name)) {
		throw new Error(
			`Did not verify ${basename(output.absolutePath)} in ${dirname(output.absolutePath)}`
		);
	}
}

process.stdout.write(
	`Generated and decoded ${outputs.length} derivatives across 7 projects.\n`
);
