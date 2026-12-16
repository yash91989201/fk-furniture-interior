# design-articles Specification

## Purpose

Help readers in India plan residential interiors, choose a design firm and evaluate custom furniture manufacturers.

## Requirements

### Requirement: Two editorial destinations
The blog SHALL publish the two requested guides alongside the existing designer and manufacturer articles.

#### Scenario: Company selection
- **WHEN** a reader opens /blog/best-interior-designer-company-delhi-ncr/
- **THEN** the guide explains how to evaluate a firm for residential and office work, scope, custom furniture, budget and execution without claiming an unverified ranking

#### Scenario: Residential design
- **WHEN** a reader opens /blog/home-interior-designers-delhi-ncr/
- **THEN** the guide covers living rooms, bedrooms, modular kitchens, wardrobes, storage, lighting and coherent whole-home choices without duplicating the company guide

#### Scenario: Existing post
- **WHEN** the existing /blog/interior-designer-delhi-ncr/ is visited
- **THEN** it remains canonical for the general topic with no duplicate root-level article or printed SEO instructions

### Requirement: India-wide guides
The blog SHALL publish the residential interior design and luxury furniture manufacturing guides alongside the Delhi NCR articles.

#### Scenario: India-wide article previews
- **WHEN** a reader visits /blog/residential-interior-designer-india/ or /blog/luxury-furniture-manufacturer-india/
- **THEN** the article uses the supplied SEO title and description, identifies the pictured project and links to a related guide

### Requirement: Article discovery
Each article SHALL have crawlable index and related links, a distinct title, description, H1, logical section headings and an absolute self-canonical.

#### Scenario: Static publication
- **WHEN** a crawler reads /blog/ and the built site without scripts
- **THEN** all published articles are linked, present once in the collection and XML sitemap and resolve directly at their trailing-slash URLs

#### Scenario: Reader journey
- **WHEN** a reader finishes either guide
- **THEN** a relevant article and a service or enquiry destination are reachable through descriptive links

#### Scenario: Invalid slug
- **WHEN** an unknown blog path is requested
- **THEN** it returns the missing-page experience and is excluded from indexing

### Requirement: Article previews
Each new article SHALL expose consistent BlogPosting, breadcrumbs, Open Graph article and Twitter metadata with a representative accessible image.

#### Scenario: Search and sharing
- **WHEN** metadata is compared with visible content
- **THEN** headline, URL, description, author, publisher and any dates agree with the page, image URLs resolve with accurate dimensions and alt text, and captions do not misrepresent hospitality work as residential work
