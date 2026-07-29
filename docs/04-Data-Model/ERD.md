# Entity Relationship Diagram (ERD)

**Document Version:** 1.0

**Status:** Draft

**Last Updated:** July 28, 2026

---

# 1. Purpose

This document defines the logical database structure for Blaze Platform.

It translates the Entity Model and Relationships documents into a database-oriented representation while remaining independent of any specific database technology.

The ERD provides the foundation for repository design, migrations, and database implementation.

---

# 2. Design Principles

The Blaze ERD follows these principles:

* Every entity has a unique identifier.
* Relationships are represented using foreign keys.
* Many-to-many relationships use junction entities.
* Data duplication should be minimised.
* Business ownership takes precedence over implementation convenience.
* External entities remain synchronised with Politics & War.

---

# 3. Primary Entities

## Identity

Primary Key

* identity_id

---

## Member

Primary Key

* member_id

Foreign Keys

* identity_id
* alliance_id
* nation_id
* position_id

---

## Alliance

Primary Key

* alliance_id

---

## Department

Primary Key

* department_id

---

## Position

Primary Key

* position_id

Foreign Keys

* department_id

---

## Role

Primary Key

* role_id

---

## Permission

Primary Key

* permission_id

---

# 4. PnW Integration

## Nation

Primary Key

* nation_id

Foreign Keys

* alliance_id

---

## City

Primary Key

* city_id

Foreign Keys

* nation_id

---

## Alliance Snapshot

Primary Key

* snapshot_id

---

## War Snapshot

Primary Key

* snapshot_id

---

## Project

Primary Key

* project_id

Foreign Keys

* nation_id

---

## Resource Snapshot

Primary Key

* snapshot_id

Foreign Keys

* nation_id

---

# 5. Recruitment

## Application

Primary Key

* application_id

Foreign Keys

* member_id (nullable until approved)

---

# 6. Economy

## Grant

Primary Key

* grant_id

Foreign Keys

* member_id

---

## Loan

Primary Key

* loan_id

Foreign Keys

* member_id

---

## Ledger Entry

Primary Key

* ledger_entry_id

Foreign Keys

* grant_id (nullable)
* loan_id (nullable)
* tax_record_id (nullable)
* member_id

---

## Tax Record

Primary Key

* tax_record_id

Foreign Keys

* member_id

---

# 7. Military

## War Target

Primary Key

* war_target_id

Foreign Keys

* nation_id

---

## Spy Operation

Primary Key

* spy_operation_id

Foreign Keys

* nation_id

---

# 8. Community

## Event

Primary Key

* event_id

---

## Giveaway

Primary Key

* giveaway_id

---

## Poll

Primary Key

* poll_id

---

## Suggestion

Primary Key

* suggestion_id

Foreign Keys

* member_id

---

# 9. Intelligence

## Alert

Primary Key

* alert_id

Foreign Keys

* member_id (nullable)

---

# 10. System

## Notification

Primary Key

* notification_id

Foreign Keys

* member_id

---

## Audit Log

Primary Key

* audit_log_id

Foreign Keys

* member_id (nullable)

---

## Scheduled Job

Primary Key

* scheduled_job_id

---

## Setting

Primary Key

* setting_id

---

# 11. Junction Entities

The following many-to-many relationships require junction entities.

## MemberRole

Links Members and Roles.

Keys

* member_id
* role_id

---

## RolePermission

Links Roles and Permissions.

Keys

* role_id
* permission_id

---

## EventParticipant

Links Members and Events.

Keys

* member_id
* event_id

---

## GiveawayParticipant

Links Members and Giveaways.

Keys

* member_id
* giveaway_id

---

## PollVote

Links Members and Polls.

Keys

* member_id
* poll_id

---

# 12. High-Level ERD

```text
Identity
    │
    │ 1:1
    ▼
Member
    │
    ├───────────────┐
    │               │
    ▼               ▼
Position        Nation
    │               │
    ▼               ▼
Department      City

Member
 │
 ├───────┐
 │       │
 ▼       ▼
Grant   Loan
   │       │
   └──┬────┘
      ▼
Ledger Entry

Member
 │
 ├──────────────┐
 ▼              ▼
Notification  Audit Log

Member
 │
 ├──────────────┐
 ▼              ▼
Application   Suggestion

Role
 │
 ▼
RolePermission
 ▲
 │
Permission

Member
 │
 ▼
MemberRole
 ▲
 │
Role
```

---

# 13. Integrity Rules

* Every entity has a unique primary key.
* Foreign keys represent business relationships.
* Junction entities resolve many-to-many relationships.
* External entities are synchronised rather than authored by Blaze.
* Immutable entities should not be modified after creation.
* Referential integrity must be maintained.

---

# 14. Future Considerations

Future versions may introduce additional entities, relationships, or junction tables.

Changes should preserve the integrity of the existing domain model and avoid unnecessary duplication.
