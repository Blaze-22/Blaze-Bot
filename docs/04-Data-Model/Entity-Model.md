# Entity Model

**Document Version:** 1.0

**Status:** Draft

**Last Updated:** July 28, 2026

---

# 1. Purpose

This document defines the core business entities of Blaze Platform.

Entities represent the concepts that exist within the platform regardless of how they are stored or displayed.

The Entity Model serves as the foundation for:

* Database Design
* Domain Services
* API Contracts
* Feature Specifications
* User Interfaces

This document intentionally describes business concepts rather than database implementation.

---

# 2. Domain Philosophy

Every entity should answer one question:

> "What real-world concept does this represent?"

Entities model the business.

They do not model the database.

---

# 3. Core Domains

The Blaze domain is organised into the following business areas:

* Identity
* Alliance
* Recruitment
* Economy
* Military
* Community
* Intelligence
* System

Each entity belongs to exactly one primary domain.

The Blaze domain consists of three categories of entities:

- **Business Entities** — Created and owned by Blaze (e.g. Member, Grant, Loan).
- **External Entities** — Mirrored from Politics & War and managed by the PnW Integration domain (e.g. Nation, City).
- **System Entities** — Internal platform entities that support infrastructure and application behaviour (e.g. Identity, Role, Audit Log, Setting).

This distinction clarifies ownership and prevents business logic from modifying externally managed data.

---

# 4 Identity & Access Domain

## Member

Represents a verified individual within Blaze.

Responsibilities:

* Linked Identity
* Verification Status
* Linked Nation
* Profile
* Position
* Roles
* Departments
* Preferences

Examples:

* Alliance Member
* Government Member
* Recruiter
* Military Officer

---

## Identity

Represents an authenticated identity recognised by Blaze.

Responsibilities:

* Identity Provider
* Authentication
* Linked Accounts
* Login Metadata

An Identity may exist before becoming a verified Member.

Version 1.x supports Discord identities only.

Future versions may support additional identity providers without changing the business model.

---

## Role

Represents a named collection of permissions.

Responsibilities:

* Permission Assignment
* Inheritance
* Administrative Grouping

---

## Permission

Represents an individual capability.

Examples:

* Approve Grant
* Assign War Target
* Manage Recruitment

Permissions are immutable business capabilities.

---

## Department

Represents an organisational unit.

Examples:

* Economy
* Military
* Recruitment
* Community

Departments organise people.

They do not grant permissions.

---

# 5. Alliance Domain

## Alliance

Represents an alliance managed by Blaze.

Responsibilities:

* Identity
* Statistics
* Membership
* Hierarchy

---

## Position

Represents an organisational title within the alliance.

Responsibilities:

* Title
* Hierarchy
* Department
* Display Order

Examples:

* High King
* Jarl
* Hammerthane
* Treasurer
* Quartermaster

Positions define organisational structure.

They do not grant permissions.

---

# 6. PnW Integration Domain

## Nation

Represents a Politics & War nation.

Responsibilities:

* Nation Metadata
* Cities
* Military Statistics
* Economic Statistics

Nation data is mirrored from Politics & War.

---

## City

Represents an individual nation city.

Responsibilities:

* Infrastructure
* Improvements
* Land
* Resources

---

# 7. Recruitment Domain

## Application

Represents a recruitment application.

Responsibilities:

* Applicant Information
* Review Status
* Reviewer
* Decision History

---

# 8. Economy Domain

## Grant

Represents financial assistance issued by the alliance.

Responsibilities:

* Request
* Approval
* Amount
* Status
* History

---

## Tax Record

Represents taxation history.

Responsibilities:

* Collection
* Rate
* Time Period
* Source

---

## Loan

Represents an alliance-issued loan.

Responsibilities:

* Principal
* Repayment
* Balance
* Status

---

## Ledger Entry 

Represents a single immutable financial record within the alliance ledger.

Responsibilities:

- Entry Type
- Amount
- Currency/Resources
- Source
- Destination
- Timestamp
- Reference

Examples:

- Grant Payment
- Loan Disbursement
- Loan Repayment
- Tax Collection
- Deposit
- Withdrawal

Ledger Entries are immutable and provide the financial history of the alliance.

---

# 9. Military Domain

## War

Represents an active or historical conflict.

Responsibilities:

* Participants
* Outcome
* Timeline

---

## War Target

Represents an assigned military objective.

Responsibilities:

* Target Assignment
* Priority
* Status

---

## Spy Operation

Represents an intelligence action.

Responsibilities:

* Mission
* Result
* Timestamp

---

# 10. Community Domain

## Event

Represents a scheduled alliance activity.

Examples:

* Meeting
* Tournament
* Training Session

---

## Giveaway

Represents a prize distribution event.

Responsibilities:

* Prize
* Participants
* Winners

---

## Poll

Represents a member vote.

Responsibilities:

* Question
* Options
* Results

---

## Suggestion

Represents community feedback.

Responsibilities:

* Proposal
* Discussion
* Status

---

# 11. Intelligence Domain

## Alert

Represents an important system notification requiring attention.

Examples:

* Inactive Government Member
* Low Military Readiness
* API Failure

---

# 12. System Domain

## Notification

Represents information delivered to a user.

Examples:

* Grant Approved
* Application Accepted
* Event Reminder

---

## Audit Log

Represents an immutable record of significant actions.

Responsibilities:

* Actor
* Action
* Timestamp
* Entity
* Correlation ID

---

## Scheduled Job

Represents recurring background work.

Examples:

* API Synchronisation
* Reminder Dispatch
* Cache Refresh

---

## Setting

Represents a configurable system value.

Responsibilities:

* Key
* Value
* Scope
* Module
* Last Updated

Examples:

* economy.defaultTaxRate
* community.events.enabled
* military.maxTargets

---

# 13. Entity Ownership

Each entity has one owning module.

| Entity        | Owner           |
| ------------- | --------------- |
| Member        | Alliance        |
| Identity      | Kernel          |
| Role          | Kernel          |
| Permission    | Kernel          |
| Setting       | Kernel          |
| Department    | Alliance        |
| Alliance      | Alliance        |
| Position      | Alliance        |
| Nation        | PnW Integration |
| City          | PnW Integration |
| Application   | Recruitment     |
| Grant         | Economy         |
| Loan          | Economy         |
| Ledger Entry  | Economy         |
| Tax Record    | Economy         |
| War           | Military        |
| War Target    | Military        |
| Spy Operation | Military        |
| Event         | Community       |
| Giveaway      | Community       |
| Poll          | Community       |
| Suggestion    | Community       |
| Alert         | Intelligence    |
| Notification  | Kernel          |
| Audit Log     | Kernel          |
| Scheduled Job | Kernel          |

Modules own the lifecycle of their entities.

Other modules interact through public services.

---

# 14. Entity Rules

1. Every entity represents a real business concept.
2. Every entity belongs to exactly one owning module.
3. Entities define business meaning, not storage.
4. Entity names use singular nouns.
5. Entities should avoid implementation-specific behaviour.
6. Entity relationships are documented separately.
7. Database schema must not redefine business concepts.
8. Business rules belong in Domain Services, not entities.
9. Positions define organisational hierarchy.
10. Roles define authorisation.
11. Permissions define capabilities.
12. These concepts must remain independent.

---

# 15. Future Considerations

The entity model should evolve as Blaze grows.

New entities should:

* Represent genuine business concepts.
* Belong to an existing or newly defined module.
* Integrate with the existing domain model.
* Avoid duplicating existing responsibilities.

The integrity of the domain model takes precedence over implementation convenience.
