# custom-enquiries Specification

## Purpose

Let visitors describe an enquiry outside the four preset project needs.

## Requirements

### Requirement: Custom choice
The shared “I need help with” selector SHALL offer Custom message alongside all four existing choices.

#### Scenario: Switching choices
- **WHEN** a visitor on Home, About or FAQ selects Custom message then switches back
- **THEN** the same editable details field retains all typed text and existing preset choices remain usable

### Requirement: Meaningful draft
Custom enquiries SHALL require nonblank details and preserve the current email draft workflow.

#### Scenario: Empty message
- **WHEN** a custom enquiry contains only whitespace
- **THEN** an accessible field error identifies the missing message and no draft opens

#### Scenario: Valid message
- **WHEN** a visitor submits valid details including line breaks, ampersands and Unicode
- **THEN** the draft contains the selected requirement, contact data and decoded message exactly once

#### Scenario: Standard choice
- **WHEN** a visitor switches back to Factory visit
- **THEN** custom-only validation no longer blocks submission
