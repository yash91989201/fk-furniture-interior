# project-catalogue Specification

## Purpose

Give each documented project a stable, searchable page with its own photographs and verified details.

## Requirements

### Requirement: Portfolio coverage
The project index SHALL link to Hotel Omega in Sector 45 Gurgaon, airport lounges in Visakhapatnam, Ranchi, Amritsar and Nagpur, the rail coach restaurant at Amritsar railway station, Andhra House and the existing Rishikesh resort.

#### Scenario: All seven sets ready
- **WHEN** a visitor browses /projects/
- **THEN** each of the eight projects has a unique link, appropriate sector, cover, summary and known location, including two distinct Amritsar entries

#### Scenario: Partial batch
- **WHEN** a set lacks a usable cover or reliable identity
- **THEN** only that record remains unpublished, with no placeholder links or empty cards

### Requirement: Evidence-based details
Every detail page SHALL describe the selected site with a distinct introduction, supported facts, nonrepeating cover and gallery, captions and an enquiry path.

#### Scenario: Unknown details
- **WHEN** a project has no confirmed city, materials or contracted scope
- **THEN** unsupported fields and empty sections are absent and photographed features are identified as observations

#### Scenario: Cross-project isolation
- **WHEN** a visitor opens a lounge
- **THEN** all headings, images, captions and links identify that lounge without resort-specific boilerplate

### Requirement: Search discovery
Each listed project SHALL resolve directly from static HTML with a unique title, H1, description, absolute canonical, breadcrumbs and share metadata using its own cover.

#### Scenario: Published build
- **WHEN** a crawler follows index links
- **THEN** every listed project appears once in the sitemap and has discoverable responsive images with descriptive alt text and working URLs

#### Scenario: Unknown project
- **WHEN** an invalid slug is requested
- **THEN** the missing-page response remains non-indexable and absent from the sitemap
