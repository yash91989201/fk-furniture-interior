# Design

## Context

gallery/content.ts currently keeps four RDC entries. The gallery hero and route description describe one resort. Filters, lightbox and enquiry share the selected work.

## Goals / Non-Goals

Keep space-based browsing and existing references. Do not duplicate all project detail photos or create indexable filter URLs.

## Decisions

Retain RDC-01 through RDC-04. Join selected scenes to the published projects by slug and stable scene key. Derive additional references from durable IDs instead of array position. A cover can be the first scene for a project without an explicit selection. Use the existing record alone for initial development.

Introduce an airport lounge filter and classify rail and Andhra dining by visible space. Derive counts and available filters from entries. Put a real project link beside each open-image button to avoid nested controls. Preserve keyboard dismissal and focus restoration.

Replace single-resort claims in gallery-hero.tsx and routes/gallery.tsx. Use a representative share image, meaningful alt and captions, responsive sources and static All work markup. Keep the full-size lightbox request conditional on opening.

## Risks / Trade-offs

A changed sort can corrupt enquiries tied to array positions. Assert reference-to-scene mappings before and after adding records.

## Migration Plan

Ship with current gallery entries. Verify again after expand-project-portfolio. Revert derived entries without recycling references.
