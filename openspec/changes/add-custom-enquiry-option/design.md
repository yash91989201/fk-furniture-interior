# Design

## Context

The shared Enquiry receives presets and passes requirement and trimmed message to buildEnquiryMailto. Contact has five separate categories.

## Goals / Non-Goals

Keep the existing mailto destination and optional fields. Exclude new form endpoints and changes to unrelated selectors.

## Decisions

Append “Custom message” to home/content.ts enquiryOptions. Keep one controlled message field and change its prompt and required state. A second input would duplicate the draft field.

Use a trimmed validation check for custom submissions. Associate the error with the text area and move focus there. Clear stale errors on edit or selection change. Keep URI encoding in contact/content.ts only.

## Risks / Trade-offs

A category preset can supply text before selection. Preserve editable text, including presets, and validate the current value on submit.

## Migration Plan

Release the option with validation. Removing both restores the existing form without migrating data.
