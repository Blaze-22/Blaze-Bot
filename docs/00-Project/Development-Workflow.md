# Development Workflow

**Document Version:** 1.0

**Status:** Approved

**Last Updated:** July 28, 2026

---

# 1. Purpose

This document defines the standard development workflow for Blaze Platform.

It establishes how ideas progress from discussion to production, defines contributor responsibilities, and ensures that implementation remains aligned with the project's architecture and long-term vision.

This workflow applies to every feature, bug fix, refactor, and architectural change.

---

# 2. Development Philosophy

Blaze is developed using a documentation-first approach.

Features are designed before they are implemented.

Architecture guides implementation.

Documentation and code evolve together.

The objective is to build a platform that remains understandable, maintainable, and extensible over many years.

---

# 3. Project Roles

## Product Owner

Responsibilities:

* Define product vision.
* Prioritise features.
* Approve specifications.
* Review completed work.
* Decide release timing.
* Resolve product-level decisions.

Current Role:

**Swastik Malke**

---

## Software Architect

Responsibilities:

* Design system architecture.
* Write technical documentation.
* Produce feature specifications.
* Review implementation quality.
* Ensure architectural consistency.
* Approve architectural decisions.

Current Role:

**ChatGPT**

---

## Software Engineer

Responsibilities:

* Implement approved specifications.
* Write production-ready code.
* Develop automated tests.
* Fix defects.
* Refactor code while preserving behaviour.

Current Role:

**Claude**

---

# 4. Development Lifecycle

Every change follows the same lifecycle.

```text
Idea
    │
    ▼
Discussion
    │
    ▼
Architecture Review (if required)
    │
    ▼
Specification
    │
    ▼
Product Approval
    │
    ▼
Implementation
    │
    ▼
Code Review
    │
    ▼
Revision
    │
    ▼
Merge
```

No implementation should begin before the relevant specification has been approved.

---

# 5. Documentation First

Every significant feature must exist as documentation before implementation begins.

Minimum documentation:

* Functional Specification
* Architecture updates (if applicable)
* Database updates (if applicable)

Implementation should never become the primary source of design decisions.

---

# 6. Feature Workflow

Each feature progresses through the following stages:

| Stage          | Description                         |
| -------------- | ----------------------------------- |
| Proposed       | Idea has been identified.           |
| Planned        | Included in the roadmap.            |
| Specified      | Functional specification completed. |
| Approved       | Ready for implementation.           |
| In Development | Being implemented.                  |
| In Review      | Under architectural or code review. |
| Complete       | Approved and merged.                |

A feature should move sequentially through these stages.

---

# 7. Branching Strategy

Git branches should follow a simple and predictable structure.

```text
main
│
develop
│
├── feature/member-verification
├── feature/grant-centre
├── feature/economy-dashboard
├── bugfix/notification-error
└── hotfix/database-crash
```

Branch Types:

* `feature/`
* `bugfix/`
* `hotfix/`
* `refactor/`
* `docs/`

The `main` branch should always remain deployable.

---

# 8. Commit Convention

Commit messages should use a consistent format.

Examples:

```text
feat: implement member verification

fix: resolve grant approval validation

docs: add event system architecture

refactor: simplify notification service

test: add repository unit tests

chore: update dependencies
```

Each commit should represent a single logical change.

---

# 9. Pull Request Workflow

Every pull request should:

* Reference the relevant specification.
* Describe the implemented changes.
* Include testing information.
* Document any architectural impact.

Pull requests should remain focused on a single feature or fix.

---

# 10. Review Process

Every implementation should be reviewed for:

* Architectural compliance.
* Code quality.
* Test coverage.
* Documentation updates.
* Logging.
* Error handling.
* Permission enforcement.
* Security considerations.

Code should not be merged if significant architectural issues remain unresolved.

---

# 11. Definition of Done

A task is complete only when:

* Implementation satisfies the approved specification.
* Tests pass.
* Documentation has been updated.
* Logging has been added where appropriate.
* Errors are handled correctly.
* Required permissions are enforced.
* Code review has been completed.
* Product Owner approval has been obtained.

---

# 12. Architectural Changes

Architectural changes require additional review.

Examples include:

* New infrastructure.
* Module restructuring.
* Database redesign.
* Public API changes.
* Core dependency changes.

Such changes should be documented before implementation begins.

---

# 13. AI Collaboration Workflow

Blaze is developed using specialised responsibilities.

### ChatGPT

Responsible for:

* Product architecture.
* Technical architecture.
* Database design.
* Specifications.
* Engineering standards.
* Architecture reviews.

### Claude

Responsible for:

* Production implementation.
* Refactoring.
* Unit tests.
* Bug fixes.
* Performance improvements.

Responsibilities should remain clearly separated to maintain consistency throughout the project.

---

# 14. Issue Management

Every significant piece of work should be tracked as a GitHub Issue.

Issues should include:

* Summary
* Description
* Acceptance Criteria
* Related Specification
* Priority
* Status

Specifications remain the source of truth.

Issues track execution.

---

# 15. Release Process

Each release should follow:

1. Feature Complete
2. Testing Complete
3. Documentation Complete
4. Review Complete
5. Version Tag
6. Release Notes
7. Deployment

No release should occur with incomplete documentation or unresolved critical issues.

---

# 16. Guiding Principle

Documentation defines intent.

Architecture defines structure.

Implementation realises the design.

No contributor should bypass this workflow, ensuring Blaze remains a coherent, maintainable, and scalable platform throughout its development lifecycle.
