# Permission System Architecture

**Document Version:** 1.0

**Status:** Draft

**Last Updated:** July 28, 2026

---

# 1. Purpose

This document defines the authorisation model used throughout Blaze Platform.

It establishes how users are granted access to functionality, how permissions are evaluated, and how responsibilities are organised across the platform.

The permission system applies to every feature, module, API endpoint, scheduled job, and administrative operation.

---

# 2. Design Goals

The permission system is designed to:

* Enforce least-privilege access.
* Remain independent of Discord roles.
* Support custom government structures.
* Be extensible without code changes.
* Provide consistent authorisation across the platform.
* Produce auditable permission decisions.

---

# 3. Core Principles

## Permissions Authorise Actions

Every protected action must require one or more permissions.

Authorisation decisions are based on permissions, never on role names.

Example:

Correct:

```text id="4e5kj8"
economy.grant.approve
```

Incorrect:

```text id="a7u1zs"
Leader
```

Roles are implementation details.

Permissions are the source of truth.

---

## Least Privilege

Users should receive only the permissions required to perform their responsibilities.

Administrative access should never be granted by default.

---

## Explicit Access

Every protected operation must define its required permission(s).

No feature should rely on implicit assumptions.

---

# 4. Authorisation Model

Blaze separates identity, organisation, and capability.

```text id="n7j42a"
Discord User
        │
        ▼
Member
        │
        ▼
Blaze Role(s)
        │
        ▼
Permission Set
        │
        ▼
Authorisation Decision
```

Discord roles may be synchronised into Blaze but are never used directly for permission checks.

---

# 5. Roles

Roles group permissions.

Examples:

* Owner
* Alliance Leader
* High Government
* Government
* Officer
* Member
* Applicant

Modules may define additional specialised roles where appropriate.

Roles should describe responsibilities rather than implementation details.

---

# 6. Departments

Departments organise users by function rather than authority.

Examples:

* Recruitment
* Economy
* Military
* Community
* Internal Affairs
* Development

A member may belong to multiple departments simultaneously.

Departments do not grant permissions by themselves.

Permissions are granted through assigned Blaze roles.

---

# 7. Permissions

Permissions represent individual capabilities.

Naming convention:

```text id="1g0qxs"
<module>.<resource>.<action>
```

Examples:

```text id="kzvoww"
economy.grant.request
economy.grant.approve
economy.tax.manage

military.target.assign
military.spy.view

community.event.create
community.giveaway.manage

recruitment.application.review
```

Permission names must be globally unique.

---

# 8. Permission Inheritance

Roles may inherit permissions from other roles.

Example:

```text id="8u1jvc"
Owner
    │
    ▼
Alliance Leader
    │
    ▼
High Government
    │
    ▼
Government
    │
    ▼
Officer
    │
    ▼
Member
    │
    ▼
Applicant
```

Inheritance should remain simple and acyclic.

Circular inheritance is prohibited.

---

# 9. Custom Roles

The system shall support custom Blaze roles.

Examples:

* Grant Manager
* Head Recruiter
* War Strategist
* Treasurer
* Intel Analyst

Each custom role is a named collection of permissions.

No application code should be required to create or modify custom roles.

---

# 10. Temporary Assignments

Roles may be assigned with an expiry.

Examples:

* Acting Treasurer
* Event Organiser
* Temporary Moderator

Expired assignments should be revoked automatically by the Scheduler.

---

# 11. Resource Ownership

Some actions require ownership checks in addition to permissions.

Examples:

* Edit your own profile.
* Cancel your own grant request.
* View your own notifications.

Permission checks and ownership checks are evaluated independently.

---

# 12. Authorisation Flow

Every protected action follows the same process.

```text id="8ohwui"
User Request
      │
      ▼
Authentication
      │
      ▼
Permission Resolution
      │
      ▼
Ownership Validation
      │
      ▼
Authorisation Decision
      │
      ▼
Allow / Deny
```

Modules should never implement custom permission logic outside this flow.

---

# 13. Permission Resolution

When evaluating access, Blaze combines permissions from all assigned roles.

Duplicate permissions are ignored.

A user either possesses a permission or does not.

There are no negative permissions.

---

# 14. Denied Access

When access is denied:

* The operation must terminate immediately.
* Sensitive information must not be disclosed.
* The denial should be logged where appropriate.
* The user should receive a clear, non-sensitive explanation.

Permission failures should not expose internal implementation details.

---

# 15. Auditing

Permission-sensitive actions should generate audit records.

Audit entries should include:

* User
* Requested Action
* Required Permission
* Result (Allowed / Denied)
* Timestamp
* Correlation ID

This supports accountability and troubleshooting.

---

# 16. Module Responsibilities

Each module owns its own permission definitions.

Examples:

Economy Module

* economy.grant.request
* economy.grant.approve
* economy.loan.create

Military Module

* military.war.assign
* military.target.manage

Community Module

* community.event.create
* community.poll.close

Modules must not define permissions belonging to another module.

---

# 17. Scheduled Jobs

Scheduled jobs execute under a dedicated system identity.

System operations should not inherit human user permissions.

System identities receive only the permissions required for their tasks.

---

# 18. API Authorisation

Every API endpoint must declare its required permission(s).

Permission checks should occur before business logic executes.

Public endpoints must be explicitly documented.

---

# 19. Architectural Rules

1. Every protected action requires one or more permissions.
2. Roles group permissions but are never used directly for authorisation.
3. Modules own their permission definitions.
4. Permission names must be globally unique.
5. Departments organise people, not access.
6. Role inheritance must remain acyclic.
7. Temporary role assignments must expire automatically.
8. Permission checks occur before business logic.
9. All significant permission decisions should be auditable.
10. The permission system must remain independent of Discord-specific implementation details.

---

# 20. Future Considerations

The permission architecture should support future enhancements without changing the authorisation model.

Potential enhancements include:

* Attribute-based access policies.
* Delegated administration.
* Approval workflows for privileged actions.
* Multi-alliance role isolation.
* Web dashboard administration.

These capabilities should extend the existing permission framework rather than replace it.
