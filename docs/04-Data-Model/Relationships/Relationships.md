# Relationships

**Document Version:** 1.0

**Status:** Draft

**Last Updated:** July 28, 2026

---

# 1. Purpose

This document defines the relationships between the business entities within Blaze Platform.

It describes how entities interact, their ownership, and their cardinality.

The Relationships document provides the foundation for the Entity Relationship Diagram (ERD) and subsequent database implementation.

This document intentionally describes business relationships rather than database schema.

---

# 2. Relationship Principles

Relationships should represent real-world business associations.

Each relationship must:

* Have a clear business purpose.
* Define ownership where applicable.
* Specify cardinality.
* Avoid circular dependencies.
* Remain independent of database implementation.

---

# 3. Relationship Lifecycle

Relationships may be:

- Created
- Updated
- Removed

Relationship changes should preserve business integrity and, where appropriate, generate audit records.

Relationships with external entities are synchronised from Politics & War and should not be modified directly by Blaze.

---

# 4. Cardinality

The following notation is used throughout this document.

| Relationship | Meaning      |
| ------------ | ------------ |
| 1 : 1        | One-to-One   |
| 1 : N        | One-to-Many  |
| N : M        | Many-to-Many |

---

# 5. Identity Relationships

## Identity ↔ Member

Relationship:

```text
Identity (1) -------- (1) Member
```

Description:

Each verified Member is linked to exactly one Identity.

An Identity may exist before becoming a Member.

Ownership:

Member owns the business relationship.

---

## Role ↔ Permission

Relationship:

```text
Role (N) -------- (M) Permission
```

Description:

A Role contains multiple Permissions.

A Permission may belong to multiple Roles.

---

## Member ↔ Role

Relationship:

```text
Member (N) -------- (M) Role
```

Description:

Members may hold multiple Roles.

Roles may be assigned to multiple Members.

---

# 6. Alliance Relationships

## Alliance ↔ Member

Relationship:

```text
Alliance (1) -------- (N) Member
```

Description:

An Alliance contains many Members.

Each Member belongs to one Alliance.

---

## Department ↔ Position

Relationship:

```text
Department (1) -------- (N) Position
```

Description:

Each Department defines multiple Positions.

Each Position belongs to exactly one Department.

---

## Position ↔ Member

Relationship:

```text
Position (1) -------- (N) Member
```

Description:

Each Position may be held by multiple Members.

Each Member is assigned one primary Position.

The maximum number of Members occupying a Position is determined by alliance policy rather than the data model.

---

# 7. PnW Integration Relationships

## Nation ↔ Member

Relationship:

```text
Nation (1) -------- (1) Member
```

Description:

Each verified Member is linked to one Nation.

Each Nation may only be linked to one Member within the alliance.

Re-verification updates the existing relationship rather than creating a new Member.

---

## Nation ↔ City

Relationship:

```text
Nation (1) -------- (N) City
```

Description:

Each Nation owns multiple Cities.

Every City belongs to exactly one Nation.

---

## Alliance ↔ Nation

Relationship:

```text
Alliance (1) -------- (N) Nation
```

Description:

An Alliance consists of many Nations.

A Nation belongs to one Alliance at a given point in time.

This relationship is synchronised from Politics & War.

---

# 8. Recruitment Relationships

## Application ↔ Member

Relationship:

```text
Member (1) -------- (N) Application
```

Description:

A Member may have multiple Applications over time.

Applications preserve recruitment history, including rejected or withdrawn submissions.

Only one Application may result in the creation of an active Member.

---

# 9. Economy Relationships

## Member ↔ Grant

Relationship:

```text
Member (1) -------- (N) Grant
```

Description:

A Member may receive multiple Grants.

Each Grant belongs to one Member.

---

## Member ↔ Loan

Relationship:

```text
Member (1) -------- (N) Loan
```

Description:

A Member may receive multiple Loans.

Each Loan belongs to one Member.

---

## Loan ↔ Ledger Entry

Relationship:

```text
Loan (1) -------- (N) Ledger Entry
```

Description:

A Loan may generate multiple Ledger Entries.

Examples include:

* Disbursement
* Repayment
* Interest

---

## Grant ↔ Ledger Entry

Relationship:

```text
Grant (1) -------- (N) Ledger Entry
```

Description:

Grant payments create Ledger Entries.

Ledger Entries remain immutable.

---

## Tax Record ↔ Ledger Entry

Relationship:

```text
Tax Record (1) -------- (N) Ledger Entry
```

Description:

Tax collections create Ledger Entries.

---

# 10. Military Relationships

## War Target ↔ Nation

Relationship:

```text
War Target (N) -------- (1) Nation
```

Description:

Each War Target references one Nation.

Multiple target assignments may reference the same Nation over time.

---

## Spy Operation ↔ Nation

Relationship:

```text
Spy Operation (N) -------- (1) Nation
```

Description:

Spy Operations target Nations.

---

# 11. Community Relationships

## Event ↔ Member

Relationship:

```text
Event (N) -------- (M) Member
```

Description:

Members may participate in many Events.

Events may contain many Members.

---

## Giveaway ↔ Member

Relationship:

```text
Giveaway (N) -------- (M) Member
```

Description:

Members may enter multiple Giveaways.

Each Giveaway may contain many participants.

---

## Poll ↔ Member

Relationship:

```text
Poll (N) -------- (M) Member
```

Description:

Members vote in Polls.

---

## Suggestion ↔ Member

Relationship:

```text
Suggestion (N) -------- (1) Member
```

Description:

Each Suggestion has one author.

Members may submit multiple Suggestions.

---

# 12. System Relationships

## Notification ↔ Member

Relationship:

```text
Notification (N) -------- (1) Member
```

Description:

Notifications are delivered to Members.

A Member may receive many Notifications.

---

## Audit Log ↔ Member

Relationship:

```text
Audit Log (N) -------- (1) Member
```

Description:

Audit entries record actions performed by Members.

System-generated entries may not reference a Member.

---

## Setting

Settings are global platform entities.

They do not maintain direct business relationships with domain entities.

Modules consume Settings through the Kernel.

---

# 13. Relationship Rules

1. Every relationship must have a business purpose.
2. Business ownership must be clearly defined.
3. Circular ownership should be avoided.
4. Entity relationships should remain independent of persistence technology.
5. Relationship cardinality should accurately reflect the business domain.
6. Immutable entities should not expose mutable ownership.
7. External entities are synchronised rather than owned by Blaze.

---

# 14. Future Considerations

Future versions may introduce additional relationships to support:

* Multiple alliances.
* Cross-alliance administration.
* Federation between Blaze instances.
* Multiple identity providers.
* Shared service modules.

New relationships should extend the existing domain model without violating established ownership principles.
