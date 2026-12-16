# Design

## Context

The input is docs/brief. The rail folder name ends in a space. Existing bandSrcSet assumes 720, 1280 and 2000 pixels even when a source is smaller.

## Goals / Non-Goals

Keep originals intact and create reusable image data independently of routes. Exclude video publication and automatic use of every near-duplicate.

## Decisions

Inventory by path and checksum. The 110 JPEGs yield 108 distinct byte sequences. Rail duplicates end 20.32.18 (1) and 20.32.19 (1). Andhra duplicates end 22.25.02 and 22.25.03. Prefer sharper originals where available, especially for the 451–700 px Andhra portraits. Review repeated Ranchi views, construction scenes, people, signs and sensitive details before selecting a cover and distinct supporting views.

Record stable scene ID, project slug, source fingerprint, selection reason, caption, alt, dimensions and actual output widths. Use public/projects/<slug>/<scene>-<width>.<format> for selected derivatives. Keep source mapping private. Offer WebP src and srcSet compatible with ProjectImage plus optional AVIF candidates. Keep sizes specific to the consuming layout.

Auto-orient before stripping metadata. Generate widths such as 480, 720, 1024, 1280 and 1600 up to source width, including the capped natural width once. Compare representative textures and low-light areas at display size. Report bytes by scene and width, tune oversized variants and avoid upscaling small sources for covers.

### Source and route map

| Folder under docs/brief | JPEGs | Project slug | Scenes to review |
| --- | ---: | --- | --- |
| hotel omega sector 45 gurgaon | 17 | hotel-omega-sector-45-gurgaon | Guest rooms, desks and corridors |
| vishakapatnam airport waiting lounge | 17 | visakhapatnam-airport-lounge | Seating, tables and arches |
| Ranchi airport waiting lounge | 15 | ranchi-airport-lounge | Dining, counter and entry |
| Amritsar Airport Waiting Lounge | 10 | amritsar-airport-lounge | Reception, buffet and seating |
| Amritsar - Rail coach restaurant (trailing space) | 25 | amritsar-rail-coach-restaurant | Coach interior and exterior, MP4 excluded |
| Nagpur - Airport Air Lounge | 8 | nagpur-airport-lounge | Seating, counter and partitions |
| Andhra House | 18 | andhra-house | Dining and timber panelling, city unconfirmed |

## Risks / Trade-offs

Dual formats cost disk space. Only encode selected scenes, deduplicate by content and test that a browser requests a single appropriate candidate.

## Migration Plan

Produce independently consumable sets by slug. Keep referenced files until consumers have switched back to earlier versions.
