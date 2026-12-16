# project-showcase Specification

## Purpose

Allow visitors to explore multiple projects from the homepage and continue to the full portfolio.

## Requirements

### Requirement: Project slides
The homepage SHALL provide one selectable slide per published project with a matching image, name, sector, known location, concise detail and detail-page link.

#### Scenario: Change selection
- **WHEN** a visitor activates next or previous
- **THEN** image, alt text, caption, position and View project destination change together while the enquiry action remains available

#### Scenario: Browse other projects
- **WHEN** a visitor selects Other projects
- **THEN** the complete /projects/ list is reachable from any slide, including the initial static view

#### Scenario: Single project
- **WHEN** only one record exists
- **THEN** the project and links remain visible without redundant slide controls

### Requirement: Accessible manual browsing
The showcase SHALL support touch and keyboard controls, visible focus, announced position and reduced motion without automatic rotation.

#### Scenario: Boundaries
- **WHEN** a visitor advances beyond the last slide or moves back from the first
- **THEN** navigation wraps predictably and focus remains on the control

#### Scenario: Mobile loading
- **WHEN** a reduced-motion visitor opens the homepage
- **THEN** no motion is needed to read the slide and inactive full-size images are not all downloaded
