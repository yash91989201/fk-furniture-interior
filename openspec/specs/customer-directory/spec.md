# customer-directory Specification

## Purpose

Provide direct access to the companies FK has served and distinguish customers from individual sites.

## Requirements

### Requirement: Customer entry point
Our Customers SHALL be available in desktop navigation, mobile navigation and footer and lead to /projects/#project-clients.

#### Scenario: Navigate from another page
- **WHEN** a visitor follows the link from an article or opens the address directly
- **THEN** the Our Customers heading is visible below the header and the list is readable

#### Scenario: Navigate within Projects
- **WHEN** a keyboard user selects the link on /projects/
- **THEN** the menu closes, focus reaches the section and the next keyboard action continues from there

### Requirement: Verified customer list
The directory SHALL preserve verified names once each and link only to published work with confirmed associations.

#### Scenario: Several sites
- **WHEN** one customer has multiple documented properties
- **THEN** one customer entry offers distinct links by site

#### Scenario: Unconfirmed relationship
- **WHEN** a venue appears in photographs without a named contracting client
- **THEN** no customer identity, logo, endorsement or inactive case-study link is invented
