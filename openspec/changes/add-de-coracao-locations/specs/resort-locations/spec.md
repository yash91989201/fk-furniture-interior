# Spec Delta

## Purpose

Keep Resort De Coracao properties distinct so visitors see the right work for each location.

## ADDED Requirements

### Requirement: Independent property evidence
Each additional property SHALL require its own matched photographs and supported description before it appears publicly.

#### Scenario: Photos missing
- **WHEN** only the multi-location client list and Rishikesh photographs exist
- **THEN** Goa and Jim Corbett have no placeholder pages, gallery items, slides or sitemap entries

#### Scenario: One location ready
- **WHEN** only Goa or only Jim Corbett has verified assets and facts
- **THEN** that location can publish independently while the other remains withheld

### Requirement: Property identity
Published properties SHALL have stable location-specific links, image sets, headings, search and social metadata and a shared customer identity.

#### Scenario: Multiple locations
- **WHEN** both additions are available
- **THEN** /projects/resort-de-coracao-goa/ and /projects/resort-de-coracao-jim-corbett/ each resolve with their own canonical, cover, captions, breadcrumbs and sitemap entry

#### Scenario: Original project
- **WHEN** the expanded portfolio is browsed through available listings, slides, gallery and customer links
- **THEN** /projects/resort-de-coracao/ still identifies Tapovan, Rishikesh and no image or enquiry reference is reassigned between properties
