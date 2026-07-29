# Database Architecture

**Document Version:** 1.0

**Status:** Draft

**Last Updated:** July 28, 2026

---

# 1. Purpose

This document defines the persistence architecture of Blaze Platform.

It establishes how data is organised, stored, accessed, and maintained across the application.

The objective is to provide a database architecture that is reliable, scalable, maintainable, and independent of any specific ORM or database implementation.

---

# 2. Design Goals

The database architecture is designed to achieve the following objectives:

* Maintain data integrity.
* Eliminate unnecessary duplication.
* Support modular ownership.
* Optimise read and write performance.
* Preserve historical data where appropriate.
* Remain adaptable to future requirements.

---

# 3. Guiding Principles

## Single Source of Truth

Every piece of business data has exactly one authoritative owner.

Other modules should reference the data rather than duplicate it.

---

## Repository Pattern

Business logic must never communicate directly with the database.

All persistence operations pass through repositories.

```text
Application Service
        │
        ▼
Domain Service
        │
        ▼
Repository
        │
        ▼
Database
```

---

## Persistence Ignorance

Business services should not depend on SQL, Prisma, or PostgreSQL-specific features.

Repositories abstract persistence from the domain.

---

## Data Before Optimisation

The architecture should prioritise correctness and clarity before introducing optimisation.

Performance improvements should be driven by measured bottlenecks.

---

# 4. Database Technology

## Primary Database

PostgreSQL serves as Blaze's primary relational database.

Reasons:

* ACID compliance
* Excellent indexing support
* Strong transactional guarantees
* Mature ecosystem
* JSON support
* Full-text search capabilities
* Proven scalability

The application should remain portable enough that another relational database could be adopted in the future with minimal domain changes.

---

# 5. Persistence Layers

The persistence architecture consists of four layers.

```text
Business Services
        │
        ▼
Repository Interfaces
        │
        ▼
Repository Implementations
        │
        ▼
Database
```

Each layer has a clearly defined responsibility.

---

# 6. Repository Responsibilities

Repositories are responsible for:

* Creating records.
* Retrieving records.
* Updating records.
* Deleting records where appropriate.
* Executing queries.
* Managing transactions delegated to them.

Repositories must not:

* Implement business rules.
* Send notifications.
* Publish domain events.
* Perform permission checks.

---

# 7. Module Data Ownership

Each module owns its own business data.

Examples:

| Module       | Primary Data         |
| ------------ | -------------------- |
| Alliance     | Members, Departments |
| Recruitment  | Applications         |
| Economy      | Grants, Taxes, Loans |
| Military     | Wars, Targets        |
| Community    | Events, Giveaways    |
| Intelligence | Reports, Analytics   |

No module may modify another module's data except through the owning module's public interface.

---

# 8. Data Categories

Blaze stores three categories of data.

## Internal Data

Created and managed by Blaze.

Examples:

* Applications
* Grants
* Notifications
* Audit Logs
* Permissions

---

## Mirrored Data

Information synchronised from external systems.

Examples:

* Nations
* Cities
* Alliances
* Wars
* Projects

Mirrored data should record when it was last synchronised.

---

## Derived Data

Calculated information generated from existing records.

Examples:

* Activity Scores
* Economic Reports
* Readiness Metrics
* Rankings

Derived data should be reproducible from source data where practical.

---

# 9. Identifiers

Every entity should have a stable internal identifier.

Guidelines:

* Internal entities use UUIDs.
* External identifiers are stored separately.
* Internal IDs should never depend on external services.

Example:

```text
Member
│
├── id (UUID)
├── discordId
└── nationId
```

---

# 10. Transactions

Transactions should be used whenever multiple operations must succeed or fail together.

Examples:

* Grant approval.
* Member verification.
* Loan issuance.

Long-running workflows should avoid holding database transactions open unnecessarily.

---

# 11. Auditing

Important business operations should be auditable.

Audit information should include:

* Action
* User
* Timestamp
* Affected Entity
* Previous State (where appropriate)
* New State (where appropriate)

Audit records should be append-only.

---

# 12. Soft Deletes

Business records should be evaluated before permanent deletion.

Soft deletes are recommended for:

* Members
* Applications
* Grants
* Events

Hard deletes are appropriate for temporary or cache-like data.

---

# 13. Indexing Strategy

Indexes should support frequent query patterns.

Typical candidates include:

* Discord IDs
* Nation IDs
* Alliance IDs
* Foreign Keys
* Searchable Names
* Frequently Filtered Status Fields

Indexes should be introduced based on measured access patterns rather than speculation.

---

# 14. Data Validation

Validation occurs at multiple levels.

| Layer       | Responsibility         |
| ----------- | ---------------------- |
| Client      | Basic input validation |
| Application | Request validation     |
| Domain      | Business validation    |
| Database    | Integrity constraints  |

No single layer should be solely responsible for protecting data integrity.

---

# 15. Migrations

Schema changes must be managed through version-controlled migrations.

Migration principles:

* Small, incremental changes.
* Reversible where practical.
* Reviewed before production.
* Tested against existing data.

Direct manual schema modifications are prohibited.

---

# 16. Backup & Recovery

The persistence layer should support reliable recovery.

Requirements:

* Regular backups.
* Recovery testing.
* Transaction safety.
* Protection against accidental data loss.

Backup strategy should be documented separately for deployment environments.

---

# 17. Performance Principles

Performance optimisation should follow these priorities:

1. Correctness
2. Simplicity
3. Measurement
4. Optimisation

Avoid premature optimisation.

When optimisation is necessary, prefer improving query design before introducing caching or denormalisation.

---

# 18. Architectural Rules

1. All database access occurs through repositories.
2. Business logic never depends on persistence technology.
3. Every entity has a stable internal identifier.
4. Each module owns its data.
5. Cross-module data access occurs through public interfaces.
6. Significant operations should be auditable.
7. Schema changes require migrations.
8. Database constraints complement—not replace—domain validation.
9. Performance decisions should be evidence-based.
10. Data integrity takes precedence over convenience.

---

# 19. Future Considerations

The persistence architecture should remain flexible enough to support:

* Read replicas.
* Advanced search services.
* Data archival.
* Analytics warehouses.
* Additional storage technologies where justified.

These enhancements should integrate through the existing repository abstractions without requiring changes to business logic.
