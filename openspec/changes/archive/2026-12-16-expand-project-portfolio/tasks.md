# Tasks

## 1. Reusable templates

- [x] 1.1 Expand sector data and remove resort-only assumptions from grid, hero, client strip, overview, scope and detail gallery. Render the existing resort and a fixture without location or scope to check both layouts.
- [x] 1.2 Replace single-record, /home/-only and title-equals-client assumptions in projects/content.test.ts. Test unique slugs, verified associations, missing files, duplicate covers, valid categories and unknown slugs.
- [x] 1.3 Wire responsive prepared media with a fallback for existing WebP records. Test the actual requested width on small and large screens and verify offscreen images load lazily.

## 2. Project records

- [x] 2.1 Add Hotel Omega, Sector 45 Gurgaon using its mapped media set. Verify the project link, factual summary, cover, distinct gallery and captions against its own sources.
- [x] 2.2 Add Visakhapatnam airport lounge using its mapped media set. Verify the project link, factual summary, cover, distinct gallery and captions against its own sources.
- [x] 2.3 Add Ranchi airport lounge using its mapped media set. Verify the project link, factual summary, cover, distinct gallery and captions against its own sources.
- [x] 2.4 Add Amritsar airport lounge using its mapped media set. Verify the project link, factual summary, cover, distinct gallery and captions against its own sources.
- [x] 2.5 Add Amritsar railway station rail coach restaurant using its mapped media set. Verify the project link, factual summary, cover, distinct gallery and captions against its own sources.
- [x] 2.6 Add Nagpur airport lounge using its mapped media set. Verify the project link, factual summary, cover, distinct gallery and captions against its own sources.
- [x] 2.7 Add Andhra House using its mapped media set. Verify the project link, factual summary, cover, distinct gallery and captions against its own sources.

## 3. Search and navigation

- [x] 3.1 Refresh index metadata and per-project previews. Test each title, H1, description, breadcrumb, image alt and absolute self-canonical against the corresponding record.
- [x] 3.2 Run `cd apps/web && bun test src/components/projects && bun run check-types`. Crawl all eight baseline detail links in built HTML and check each has one sitemap entry, working enquiry navigation and no unrelated case-study text. Check any additional published records too.
