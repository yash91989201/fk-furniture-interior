# service-coverage-copy Specification

## Purpose

Explain where FK works and what customers receive at each process step.

## Requirements

### Requirement: National coverage
The homepage SHALL present Pan India service coverage and retain the Delhi NCR manufacturing context.

#### Scenario: Search and page agree
- **WHEN** a visitor reads the homepage and its search or social preview
- **THEN** the single H1 includes “Pan India”, the lead identifies Delhi NCR as the base and the descriptions convey nationwide service without claiming additional offices

### Requirement: Process outcomes
Each Result SHALL begin with a capitalised first word after the label.

#### Scenario: All steps
- **WHEN** a reader advances through the four steps
- **THEN** the outcomes begin “Result: A”, “Result: An”, “Result: Finished” and “Result: Installed” respectively, with natural sentence case thereafter

### Requirement: Qualified warranty
Public five-year manufacturing warranty claims SHALL include an adjacent asterisk and readable “* Conditions apply” explanation.

#### Scenario: Warranty visibility
- **WHEN** a reader encounters the claim in the delivery step, About, Services or FAQ
- **THEN** the duration remains five years and the qualification is available in the same context without hover or opening draft terms
