# FK Furniture SEO Implementation Plan

> **For OMP** Work through the tasks in order. Check off each step once its acceptance check passes. Continue independent tasks if an account or client decision blocks another task. Record any blocked checks in the handoff.

## Goal

Apply the client's Delhi NCR search strategy to the ten existing pages, update the homepage share preview, and prepare Search Console verification and Google Tag Manager measurement.

## Architecture

Use the existing TanStack Start route heads, shared `pageHead()` helper, and visible page headings. Keep the Nitro static build and its generated sitemap as the source of truth for what crawlers receive. Keep tracking installation in the root document and verify measurement in the client's Google accounts.

## Source material

Read all five client files before editing. Paths below are relative to this plan.

| File | Instructions to use |
| --- | --- |
| [Metadata workbook](../../seo-brief/FK_Furniture_SEO_Metadata_Delhi_NCR.xlsx) | `Page SEO Metadata!A2:H11` maps ten pages. Columns C through F supply the title, description, visible H1, and canonical. Columns G and H guide on-page copy. |
| [Keyword strategy](../../seo-brief/FK_Furniture_12_SEO_Keywords_Delhi_NCR.docx) | Prioritize furniture manufacturer, custom furniture manufacturer, hotel furniture manufacturer, commercial furniture manufacturer, and turnkey interior solutions where supported. |
| [Open Graph instructions](<../../seo-brief/OG tags .pdf>) | Supplies the homepage OG title, site name, URL, and long description. The image and type fields are blank. |
| [Search Console instructions](<../../seo-brief/Search Console.pdf>) | Supplies the exact homepage verification tag. |
| [Google Analytics instructions](<../../seo-brief/Google Analytics.pdf>) | Supplies the current web container snippet for `GTM-NRK5BSG2`. |

## Review focus

- Rendered titles must match approved full strings, including ampersands and existing brand suffixes.
- Search metadata and homepage share metadata must coexist without duplicate tags or leakage to other routes.
- Portfolio and blog copy must match the content visible today. Longer H1s must wrap without clipping on small screens.
- Legal drafts and error pages must retain their current indexing behavior. Every sitemap entry must be a real canonical page.
- Google Tag Manager must load once on eligible production pages. GA4 must count a single page view per qualifying navigation and keep enquiry details out of event payloads.

## Task 1. Apply page titles, descriptions, and headings

- [x] Compare every workbook row to the current route and visible H1. Use the file map below. Confirm the ten existing production canonicals, including trailing slashes, still match column F.
- [x] Set `pageHead()` in `apps/web/src/lib/seo.ts` to use the full supplied `title: string` as the final title. Update all 11 callers in the same change. Pass the workbook titles literally for the ten mapped routes, subject to the copy decisions below. In `projects.$slug.tsx`, explicitly compose the existing `project.name | FK Furniture & Interior` title so the project detail route keeps its current behavior.
- [x] Apply the workbook descriptions and visible H1s. Keep the two matching legal H1s and existing legal `noindex` flags. Preserve established heading IDs, links, and accessibility attributes when changing hero text. Keep the existing organization and project breadcrumb structured data.
- [x] Add the five commercial keyword themes where supported by Home and Services copy. Use the workbook's focus and secondary keywords when they fit each route's content. Google ignores `meta keywords`. Keep location and service claims grounded in the client's actual coverage and work.
- [x] Build the site and compare the raw HTML for each route with the workbook plus the documented copy exceptions. Check responsive H1 line breaks on mobile and desktop, particularly Home, About, Services, FAQ, and Contact. Verify the project detail title and canonical, the legal draft exclusions, and the static 404 document.

All route files are under `apps/web/src/routes/`. Heading files are relative to `apps/web/src/components/`.

| Workbook row | Route file | Visible H1 |
| --- | --- | --- |
| 2 Home | `index.tsx` | `home/hero.tsx` |
| 3 About Us | `about.tsx` | `about/hero.tsx` |
| 4 Services | `services.tsx` | `services/services-hero.tsx` |
| 5 Projects | `projects.index.tsx` | `projects/projects-hero.tsx` |
| 6 Gallery | `gallery.tsx` | `gallery/gallery-hero.tsx` |
| 7 Blog | `blog.tsx` | `blog/blog-intro.tsx` |
| 8 FAQ | `faq.tsx` | `faq/faq-hero.tsx` |
| 9 Contact | `contact.tsx` | `contact/contact-hero.tsx` |
| 10 Privacy Policy | `privacy-policy.tsx` | `privacy-policy/policy-hero.tsx` |
| 11 Terms & Conditions | `terms-and-conditions.tsx` | `terms-and-conditions/terms-header.tsx` |

### Copy that depends on published content

Check `apps/web/src/components/projects/content.ts`, `apps/web/src/components/gallery/content.ts`, and `apps/web/src/components/blog/blog-empty-state.tsx`. At planning time, the only published project is Resort De Coracao in Rishikesh, and the blog has no posts. Use approved newer content if available. Where these conditions still apply, the following are proposed copy defaults. Record each deviation from the workbook in the handoff.

| Route | Proposed copy while the current content applies |
| --- | --- |
| `/projects/` | Title `Furniture & Interior Projects \| FK Furniture`. H1 `Furniture & Interior Projects`. Description `Explore FK Furniture & Interior’s work at Resort De Coracao in Rishikesh, including the lobby, guest rooms, dining spaces and custom furniture.` |
| `/gallery/` | Title `Furniture & Interior Design Gallery \| FK Furniture`. Use the workbook H1. Description `See bespoke furniture and interiors by FK Furniture & Interior at Resort De Coracao in Tapovan, Rishikesh.` |
| `/blog/` | Use the workbook title. H1 `Furniture & Interior Design Blog`. Description `Visit the FK Furniture & Interior blog for upcoming articles on furniture manufacturing and interior design.` |

## Task 2. Update homepage Open Graph

- [x] In `apps/web/src/lib/seo.ts`, give `pageHead()` an optional `openGraph?: { title: string; description: string }` override. Default to each route's existing title and description inputs when the override is absent. Keep the existing image option.
- [x] In `apps/web/src/routes/index.tsx`, use the PDF's `Furniture Manufacturer in Delhi NCR` OG title and its full description with PDF line-wrap breaks joined. Keep `FK Furniture & Interior` as the site name, the production homepage URL, and `website` as the type.
- [x] Inspect a real portfolio photo such as `apps/web/public/home/lobby-1280.webp`. Use it if it previews well, and write alt text describing what the selected image actually shows. The current default pairs a guest-bath asset path with lobby alt text. Check the default asset and fix that mismatch wherever the default is used.
- [ ] Inspect the homepage's raw HTML for one copy of each Open Graph tag, a working absolute image URL, and the complete supplied description. Check an interior route and the project detail to confirm their route-specific share metadata. Check a share preview before proposing shorter copy for the long client description.

## Task 3. Prepare Search Console verification

- [x] Add the exact PDF verification tag to the homepage route's existing `head` metadata. Keep the value in the one place needed to render the tag. Preserve any existing ownership tags encountered on the live site.
- [x] Inspect the built homepage HTML for the tag inside `<head>`, then check a non-home route to catch accidental global placement.
- [ ] After deployment is authorized and the change is live, confirm the tag in the public production homepage HTML. A user with access to the matching URL-prefix property can complete verification and submit `https://fkfurnitureinterior.com/sitemap.xml`. Record account steps that remain pending. [Google's HTML verification guidance](https://support.google.com/webmasters/answer/9008080#meta_tag_verification)

## Task 4. Install and validate analytics

- [ ] Confirm with the account owner which GA4 stream the supplied GTM container publishes to and which tags fire. Check consent settings and data collection before enabling production tracking. The policy currently says the site runs no analytics and sets no analytics cookies. Align `apps/web/src/components/privacy-policy/cookies.tsx` and `information-collected.tsx` with the confirmed configuration before production activation.
- [x] Use the PDF's current GTM snippet once, high in the shared document head in `apps/web/src/routes/__root.tsx`. Keep local and staging traffic out of the production stream. Use an existing deployment setting if one is available. Otherwise use the exact production host as the default activation boundary. Keep collection disabled while the account configuration and privacy copy are unresolved. [Google's current installation guidance](https://support.google.com/tagmanager/answer/14847097)
- [ ] In an authorized test session, check Tag Assistant and GA4 DebugView for one page view on initial load and one per client-side navigation, including back and forward. Check the page URL and referrer and check that enquiry details are absent. If history-based measurement already works, reuse it. If a manual history trigger is required, coordinate the GTM change so automatic history tracking cannot double-count it. [Google's GTM guidance for single-page apps](https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm)

## Final verification and handoff

- [x] Run `bun run check` from the repository root, then `bun test apps/web` and `(cd apps/web && bun run check-types)`. The web type-check command also builds the static site. Record exact failures and distinguish existing failures from regressions.
- [x] Inspect the fresh `apps/web/.output/public/` HTML. On each mapped route, compare one title, one description, one canonical, and one visible H1 against the workbook plus explicit copy decisions. Verify the homepage's OG fields and verification tag. Check the project detail and the 404 document separately. Confirm the two legal drafts are absent from the sitemap and have `noindex`.
- [ ] On an authorized preview, test direct loads and client-side navigation. Capture any mobile wrapping issue that needs a local hero adjustment. Verify tracking isolation and consult `robots.txt` and response headers before making claims about staging indexing.
- [x] Report the updated routes, every copy deviation, verification evidence, and any pending account-side checks. Keep client source files out of a commit unless the user asks to include them. A production deploy or change to a Google account requires the applicable authorization.
