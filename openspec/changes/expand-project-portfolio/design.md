# Design

## Context

Projects currently has one sector and one verified record. The index, client strip, project gallery and tests assume a single resort.

## Goals / Non-Goals

Own the project catalogue and detail pages. Let the home, gallery and customer changes consume records independently.

## Decisions

Use components/projects/content.ts as the public registry. Retain existing fields, use stable slugs below and optional customer association. Keep the real sector label separate from client identity. Hide unavailable location, facts or scope sections. Use visible features as captions when contracted scope is unknown.

Read docs/brief/Project Page.pdf for Hotel Omega (room setups, desks, minibar consoles and partitions) and Andhra House (dining tables, seating and doors). Match scope to the pictured site before attributing it. Do not associate airport lounges with Aroon Aviation by inference. Use neutral airport lounge names unless brand spelling is confirmed.

Replace single-site copy in projects-hero, project-grid, client-strip and project-detail/project-gallery. Keep the project-clients anchor for either merge order. Render actual dimensions and picture sources, prioritising only a visible hero. Expose the index as linked HTML and use pageHead, breadcrumbs and crawlable images on each detail page. Check generated sitemap entries against the registry.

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

Current tests require /home/ paths, one slug and every project name in the client list. Replace these assumptions with asset integrity, required records and valid explicit associations.

## Migration Plan

Implement templates against the current resort first. Publish each new record with its prepared media from prepare-project-photography. Remove an affected record and derived links together on rollback.
