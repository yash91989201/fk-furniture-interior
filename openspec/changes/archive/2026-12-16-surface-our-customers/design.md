# Design

## Context

Projects already renders ClientStrip at #project-clients with eleven names. SiteNav and SiteFooter maintain separate link arrays.

## Goals / Non-Goals

Interpret “option” as direct navigation to the verified list. Avoid a duplicate thin page and invented client logos.

## Decisions

Add Our Customers with the existing hash mechanism. Use one visible heading, a focus target and compact-header scroll offset. Confirm menu closure on same-route selections and cross-route navigation.

Preserve projectClients as the verified name list. Resolve links via known associations, initially Resort De Coracao in Rishikesh. Group additional properties under the same name. Without an association render plain text. Remove stale single-project wording regardless of which change lands first.

## Risks / Trade-offs

An eighth primary link may crowd the header. Adjust the menu breakpoint where necessary and test focus order and wrapping.

## Migration Plan

Can ship before new project records. Coordinate client-strip.tsx with expand-project-portfolio. Revert the navigation links without breaking the existing anchor.
