# work-gallery Specification

## Purpose

Let visitors browse photographs across projects and refer to a specific scene in an enquiry.

## Requirements

### Requirement: Gallery coverage
The Gallery SHALL show at least one curated scene per published project with a relevant space filter, project attribution and crawlable project link.

#### Scenario: New sectors
- **WHEN** the seven new projects are published
- **THEN** All work includes all seven and Rishikesh, airport lounges and dining are filterable and the hero, count and search description reflect the collection

#### Scenario: Single project
- **WHEN** only Rishikesh is available
- **THEN** the four existing entries remain usable and empty filters are hidden

### Requirement: Stable references
Gallery references SHALL uniquely identify scenes across filtering, sorting and additions.

#### Scenario: Enquiry handoff
- **WHEN** a visitor opens a filtered image and requests similar work
- **THEN** the lightbox and enquiry agree on the selected reference, and RDC-01 through RDC-04 retain their original scenes

#### Scenario: Keyboard navigation
- **WHEN** a visitor opens and dismisses the lightbox with the keyboard
- **THEN** focus returns to the triggering item and the filter remains selected

### Requirement: Gallery image discovery
The default gallery SHALL expose sized responsive images with descriptive alt text and nearby scene labels in initial HTML.

#### Scenario: Loading strategy
- **WHEN** a visitor opens the gallery on mobile
- **THEN** offscreen images defer loading, full lightbox sources are not all fetched upfront and the share image matches a published work
