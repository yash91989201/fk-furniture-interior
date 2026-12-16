# Tasks

## 1. Editorial content

- [ ] 1.1 Compare the three DOCX briefs with the current posts. Verify the registry keeps both old paths and only the two requested new slugs.
- [ ] 1.2 Write the company-selection article. Review its comparison criteria, home and office examples and removal of editorial notes and unsupported superlatives.
- [ ] 1.3 Write the residential article. Check all five room or whole-home topics against the source and compare excerpts with the general guide for duplication.
- [ ] 1.4 Select a representative photo per article and verify actual dimensions, responsive candidates, accurate attribution and crops on cards and article pages.

## 2. Discovery and metadata

- [ ] 2.1 Register both posts, update blog intro and add contextual links from relevant existing content. Test four unique slugs, valid related links, service or enquiry links and the unknown-slug fallback.
- [ ] 2.2 Add route tests for unique titles, descriptions, single H1, section IDs, absolute canonicals, OG article, Twitter image and alt. Compare the two resulting previews.
- [ ] 2.3 Parse JSON-LD and check CollectionPage order, BlogPosting headline, author, publisher, image, URL, any visible dates and breadcrumb destinations against rendered pages.

## 3. Static verification

- [ ] 3.1 Run `cd apps/web && bun run check-types` and inspect .output/public for all four HTML pages. Check each canonical once in sitemap.xml and verify robots.txt still points to it.
- [ ] 3.2 Crawl built article and index links without JavaScript. Verify all images load, only the first index feature gets priority and unknown paths remain excluded.
