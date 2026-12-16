# project-photography Specification

## Purpose

Supply accurate, lightweight photographs that can be reused across project pages, galleries and previews.

## Requirements

### Requirement: Source accountability
The media collection SHALL account for every supplied file, distinguish project and scene, and retain an original-to-output mapping outside the public site.

#### Scenario: Review batch
- **WHEN** the seven folders are processed
- **THEN** each JPEG is selected or has a recorded exclusion, identical files produce one set, near-duplicates receive visual review and the MP4 stays outside the photo set

#### Scenario: Better source
- **WHEN** a higher-quality original replaces a compressed copy
- **THEN** the correct scene keeps its identity and links, and superseded variants are excluded from new references

### Requirement: Responsive derivatives
Selected images SHALL have correctly oriented, metadata-stripped AVIF and WebP renditions with real widths, intrinsic dimensions and no enlargement.

#### Scenario: Small portrait
- **WHEN** a 451 by 679 portrait is processed
- **THEN** no width exceeds 451 pixels and portrait proportions survive

#### Scenario: Format fallback
- **WHEN** a browser lacks AVIF support
- **THEN** a usable responsive WebP source exists for the same scene

### Requirement: Discoverable images
Each published photograph SHALL have a stable descriptive path, accurate scene description and project attribution.

#### Scenario: Asset audit
- **WHEN** a public image is inspected
- **THEN** it decodes at its advertised dimensions, has no WhatsApp filename or GPS data, and its description identifies visible content without keyword stuffing
