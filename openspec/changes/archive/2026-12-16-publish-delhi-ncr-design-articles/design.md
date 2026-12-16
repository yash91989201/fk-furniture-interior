# Design

## Context

The 00:00 attachments are the Best Interior Designer Company and Home Interior Designers DOCX files in docs/blogs. Interior Designer in Delhi NCR.docx and the manufacturer PDF already have corresponding posts.

## Goals / Non-Goals

Keep four distinct article identities under /blog/. Retain the brief’s local search intent and avoid root aliases, fabricated dates and ranking claims.

## Decisions

Use blog-posts.ts as the single registry. Map the company brief to “How to Choose the Best Interior Designer Company in Delhi NCR” and the residential brief to “Home Interior Designers Delhi NCR”. Use the slugs in the spec. Adapt the supplied descriptions for the actual articles. Remove editorial directions such as “can be positioned”, keyword lists and metadata blocks from body copy.

Give the company post practical questions about comparing proposals, office layouts, furniture scope and installation. Give the home post room-specific decisions and storage examples. Keep the general guide as an overview. Link from relevant existing content as well as the index, retain the manufacturer path /blog/furniture-manufacturer-in-delhi-ncr/ and avoid circular dead ends.

Reuse BlogFeature, BlogArticle, BlogPhoto, pageHead and the existing BlogPosting, BreadcrumbList and CollectionPage structures. Use accurate illustrative photography already in the registry if new images are unavailable. Link only real project captions. Keep a visible FK byline and use actual publication or revision dates if available. Match structured data to visible facts.

Nitro builds sitemap.xml from prerendered directory indexes. Ensure ordinary anchors discover both pages, then inspect generated HTML, image responses, robots.txt and XML. Avoid a second sitemap or manual URL list.

## Risks / Trade-offs

The briefs overlap with a general article. Compare headings, excerpts, metadata and useful examples across all four before release.

## Migration Plan

Build both posts with their registry links. Roll back the new entries and inbound references together, preserving the two old URLs.
