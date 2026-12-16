# Design

## Context

home/projects.tsx destructures the first item of a separate home list and assumes 2000 by 1333. The existing project registry already contains details and image dimensions.

## Goals / Non-Goals

Keep the existing cinema layout, fk-projects anchor and enquiry action. Avoid a second manually maintained list or autoplay.

## Decisions

Use projects/content.ts as the data source. Keep the featured project first, then stable catalogue order. Derive the active slide from one selection and use the image’s own sources. Reserve layout space and defer inactive images.

Use named previous and next buttons, an announced position and a persistent Other projects link to /projects/. This interprets the request for other work without a fake project card. Include the first slide and both destinations in prerendered HTML. Update the skip label and respect reduced motion.

## Risks / Trade-offs

Long airport names can obscure controls. Test a narrow viewport with wrapped headings and no location. Keep focus on navigation after updates.

## Migration Plan

Exercise a multi-record fixture before the catalogue ships. Roll back to a static featured item while retaining the list link.
