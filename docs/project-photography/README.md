# Project photography

Private working notes for the seven project photo sets in `docs/brief`. The public site only consumes the typed registry in `apps/web/src/components/projects/project-photography.ts` and the derivatives under `apps/web/public/projects/`.

Do not copy source filenames or paths from this directory into `apps/web/public` or app code.

## Source review

`manifest.json` inventories every JPEG in the seven folders with SHA-256, pixel dimensions, byte size and source path. It records:

- 7 folders, 110 JPEGs, 108 distinct hashes, 2 exact-duplicate groups.
- 1 excluded MP4: `docs/brief/Amritsar - Rail coach restaurant /WhatsApp Video 2026-12-15 at 20.33.30.mp4`.

`selection.json` is the curated selection. Every manifest JPEG is either a selected scene or has an exclusion reason.

Duplicate pairs checked:

- Andhra House `22.25.02.jpeg` and `22.25.03.jpeg` are byte-identical (700x1053). One copy is kept as `andhra-house-signed-wall`; `22.25.03.jpeg` is excluded as the duplicate.
- Amritsar rail coach `20.32.18 (1).jpeg` and `20.32.19 (1).jpeg` are byte-identical construction scenes with workers and safety netting. Both are excluded; the second is recorded as the duplicate.

Poor Andhra copies replaced by sharper originals:

- 451 and 452 px portraits replaced by the 700x1053 portrait (`andhra-house-corner-table`) and the 1065x1600 original (`andhra-house-dining-aisle`).
- The 600 px landscape copy was not selected; larger dining-hall originals are used.
- Selected 4K originals are capped at 1600 px wide (`andhra-house-dining-hall`, `andhra-house-booth-corner`, `andhra-house-banquette-wall`).

Selected sets (cover first, then supporting scenes):

- `hotel-omega-sector-45-gurgaon` — cover `hotel-omega-guest-room`; supporting `hotel-omega-window-seating`, `hotel-omega-tv-wardrobe`, `hotel-omega-bed-headboard`, `hotel-omega-dressing-corridor`. Room-number shot excluded.
- `visakhapatnam-airport-lounge` — cover `visakhapatnam-lounge-booths`; supporting `visakhapatnam-lounge-communal-table`, `visakhapatnam-lounge-buffet`. Mirror reflections, installation tools/papers and television-program frames excluded.
- `ranchi-airport-lounge` — cover `ranchi-lounge-buffet-seating`; supporting `ranchi-lounge-entrance`. Passengers, staff and personal bags excluded.
- `amritsar-airport-lounge` — cover `amritsar-lounge-armchair-seating`; supporting `amritsar-lounge-reception`, `amritsar-lounge-buffet`, `amritsar-lounge-seating-nook`.
- `amritsar-rail-coach-restaurant` — cover `amritsar-rail-coach-interior`; supporting `amritsar-rail-coach-aisle`. Construction exterior with workers/safety netting, the night construction exterior with a person, and the MP4 excluded. Interior frames show protective covers and a table sticker; no legible personal details.
- `nagpur-airport-lounge` — cover `nagpur-lounge-armchair-row`; supporting `nagpur-lounge-seating-corner`, `nagpur-lounge-counter-partition`. Staff and television-news shots excluded.
- `andhra-house` — cover `andhra-house-dining-hall`; supporting `andhra-house-booth-corner`, `andhra-house-banquette-wall`, `andhra-house-corner-table`, `andhra-house-dining-aisle`, `andhra-house-signed-wall`.

## Conversion command

Run from the repository root:

```sh
bun scripts/build-project-photography.ts
```

Requirements: ImageMagick 7 (`magick`) with the WebP and AVIF delegates.

The script reads `selection.json` and runs, per selected scene and width:

```sh
# WebP (q80)
magick "<source>" -auto-orient -strip -resize "<width>x" \
  -define webp:method=6 -quality 80 "webp:apps/web/public/projects/<slug>/<scene>-<width>.webp"

# AVIF (q55)
magick "<source>" -auto-orient -strip -resize "<width>x" \
  -quality 55 "avif:apps/web/public/projects/<slug>/<scene>-<width>.avif"
```

Rules enforced by the script:

- `-auto-orient` runs before `-strip`, so orientation is baked in and EXIF/GPS/XMP metadata is removed.
- Widths are 480, 720, 1024, 1280 and 1600 px up to the source width. If the source is narrower than a candidate or between candidates, the source width is included once (for example 451, 700, 853, 960, 1065, 1152). Sources wider than 1600 px are capped at 1600.
- No width exceeds the source width, so nothing is enlarged.
- Output URL path pattern: `/projects/<slug>/<scene>-<width>.<webp|avif>`.
- After encoding, the script decodes every output and asserts format, width, aspect ratio (within 1 px rounding) and that the WebP fallback exists beside every AVIF file.

Determinism and metadata check performed on 2026-12-16:

- Ran the final build twice; all 184 outputs were byte-identical (SHA-256).
- One landscape (1280x853 -> 480x320) and one portrait (853x1280 -> 480x720) were regenerated twice with identical paths and hashes.
- `magick identify -verbose` on representative WebP/AVIF outputs shows no EXIF, GPS, XMP, ICC or comment fields.

## Quality check

Selected source JPEGs total 6,595,058 bytes. Delivered bytes across all selected scenes, by width:

| Width | Scenes | WebP bytes | AVIF bytes |
| ---: | ---: | ---: | ---: |
| 480 | 25 | 678,554 | 407,774 |
| 700 | 2 | 103,348 | 61,274 |
| 720 | 23 | 1,168,788 | 723,956 |
| 853 | 1 | 43,928 | 34,364 |
| 960 | 1 | 172,100 | 113,421 |
| 1024 | 20 | 1,516,958 | 976,691 |
| 1065 | 1 | 104,102 | 79,045 |
| 1152 | 1 | 69,496 | 48,867 |
| 1280 | 15 | 1,589,806 | 1,052,881 |
| 1600 | 3 | 459,844 | 291,657 |
| **Total** | **92** | **5,906,924** | **3,789,930** |

- Every delivered candidate is smaller than its own source JPEG. The largest WebP is 227,722 bytes against a 261,571-byte source (rail coach interior, 1280 px). AVIF is smaller than WebP for every candidate.
- No re-encode was needed; quality presets stayed at WebP 80 and AVIF 55.
- Inspected 480 px mobile comparisons and 1:1 desktop crops (Amritsar reception sign, Ranchi entrance sign/easel, Andhra House lettered wall, rail table texture, and selected television screens) against resized originals. Signage stays readable; texture and tile detail hold up in both formats. Exceptions recorded rather than silently changed: rail coach interior frames show protective chair covers and a table sticker (no legible personal details), and Amritsar/Ranchi lounge signage displays the on-site AIRR LOUNGE name.

Picture fixture check with headless Chromium on 2026-12-16, using `sizes="(max-width: 47.99rem) 100vw, 92vw"` and 480/720/1024/1280 candidates:

- Mobile (390x844): `currentSrc` was `hotel-omega-guest-room-480.avif`; with AVIF unsupported it selected `hotel-omega-guest-room-480.webp`.
- Desktop (1440x900): `currentSrc` was `hotel-omega-guest-room-1280.avif`; with AVIF unsupported it selected `hotel-omega-guest-room-1280.webp`.
- All four decoded with non-zero dimensions and `complete: true`.

## Public registry

`apps/web/src/components/projects/project-photography.ts` exports `projectPhotography`, a typed list of scene entries compatible with `ProjectImage` and extended with `avifSrcSet`, `id`, `project`, `role`, `sourceSha256` and `widths`. Keep the exact scene IDs stable. Source paths and exclusion notes stay in this directory; `sourceSha256` links public scenes back to the private manifest without exposing source names.

Check the registry and derivatives with:

```sh
cd apps/web && bun test src/components/projects/project-photography.test.ts
```
