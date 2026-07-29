# Technical Architecture

**Document Version:** 1.0 (Draft)

**Status:** In Progress

**Last Updated:** July 28, 2026

# Architecture Documents

The overall architecture of Blaze is documented across the following documents:

| Document | Purpose |
|----------|---------|
| Technical-Architecture.md | Overall system architecture and layering |
| Event-System.md | Event bus, events, publishing and subscriptions |
| Permission-System.md | Roles, permissions and authorisation |
| Notification-Architecture.md | Notification framework |
| Search-Architecture.md | Universal search implementation |
| API-Architecture.md | Internal and external APIs |
| Database-Architecture.md | Persistence architecture |
| Security-Architecture.md | Security principles and implementation |

---

# Section 1 — System Overview

## 1. Purpose

This document defines the technical architecture of Blaze Platform.

It serves as the authoritative reference for how Blaze is structured internally, how its components interact, and the engineering principles that guide implementation.

This document is intended for developers and contributors working on Blaze and should be read before implementing any new feature.

---

# 2. Architectural Goals

The architecture of Blaze has been designed around the following objectives:

* Maintainability
* Scalability
* Modularity
* Testability
* Reliability
* Extensibility
* Clear separation of responsibilities

Every architectural decision should support one or more of these goals.

---

# 3. System Overview

Blaze Platform is a modular alliance management platform for **The Lost Mines (TLM)**.

Version 1.0 uses Discord as its primary user interface while maintaining a clean separation between user interaction and business logic.

Discord is considered a client of Blaze—not the core of Blaze.

This distinction allows future interfaces such as a web dashboard, REST API, or mobile application to reuse the same business logic without modification.

---

# 4. High-Level Architecture

The platform consists of the following major layers:

```text
Discord Client
        │
        ▼
Discord Adapter
        │
        ▼
Controllers
        │
        ▼
Application Services
        │
        ▼
Repositories
        │
        ▼
Infrastructure
```

Each layer has a single responsibility and communicates only with neighbouring layers unless explicitly documented.

---

# 5. Core Components

Blaze consists of six primary architectural components.

## Discord Layer

Responsible for all Discord interactions including slash commands, buttons, dropdown menus, modals, and event handling.

This layer contains no business logic.

---

## Application Layer

Coordinates requests coming from Discord.

Controllers validate input, invoke the appropriate services, and transform results into Discord responses.

---

## Domain Layer

Contains the business logic of Blaze.

This is where modules such as Economy, Military, Recruitment, Alliance, and Community implement their behaviour.

The Domain Layer is considered the heart of the platform.

---

## Infrastructure Layer

Provides integrations with external systems including:

* PostgreSQL
* Redis
* Politics & War API
* Discord API
* Logging
* Configuration
* Scheduler

Infrastructure never contains business rules.

---

## Kernel

The Kernel provides shared platform capabilities used by every module.

Examples include:

* Configuration
* Logging
* Event Bus
* Dependency Injection
* Scheduler
* Cache
* Health Checks

Modules depend on the Kernel, but the Kernel never depends on individual modules.

---

## Modules

Business functionality is organised into independent modules.

Examples:

* Alliance
* Recruitment
* Economy
* Military
* Community
* Intelligence

Each module owns its services, repositories, events, permissions, and specifications.

---

# 6. Architectural Principles

The following rules apply throughout Blaze.

### Separation of Concerns

Each component should have one clearly defined responsibility.

---

### Single Source of Truth

Data should exist in one authoritative location.

Other modules should reference that data rather than duplicate it.

---

### Service-Oriented Design

Business behaviour belongs in services.

Entities represent data.

Repositories manage persistence.

Controllers coordinate interactions.

---

### Event-Driven Communication

Where appropriate, modules communicate through events rather than direct dependencies.

This reduces coupling and improves extensibility.

---

### Infrastructure Independence

Business logic should not depend directly on Discord, PostgreSQL, or any external API.

Infrastructure exists to support the domain rather than define it.

---

# 7. Technology Stack

| Component        | Technology    |
| ---------------- | ------------- |
| Runtime          | Node.js (LTS) |
| Language         | TypeScript    |
| Discord          | discord.js    |
| Database         | PostgreSQL    |
| ORM              | Prisma        |
| Cache            | Redis         |
| Validation       | Zod           |
| Logging          | Pino          |
| Testing          | Vitest        |
| Package Manager  | pnpm          |
| API              | Fastify       |
| Containerisation | Docker        |

Technology choices may evolve over time, but architectural principles should remain stable.

---

# 8. Out of Scope

This document does not define:

* Database schema
* Feature specifications
* API endpoints
* Deployment procedures
* User interface behaviour

These topics are documented separately.

# Section 2 — Layered Architecture

## 9. Layered Architecture

Blaze follows a layered architecture to ensure a clear separation between user interfaces, business logic, and infrastructure.

Each layer has a single responsibility and communicates only with permitted layers.

```
                         Discord
                            │
                            ▼
                   Discord Adapter Layer
                            │
                            ▼
                     Controller Layer
                            │
                            ▼
                   Application Services
                            │
                            ▼
                     Domain Services
                            │
                ┌───────────┴───────────┐
                ▼                       ▼
          Repository Layer         Event Bus
                │
                ▼
         Infrastructure Layer
                │
                ▼
 PostgreSQL • Redis • External APIs
```

Business logic always flows downward.

Responses always flow upward.

No layer may bypass another unless explicitly documented.

---

# 10. Layer Responsibilities

## 10.1 Discord Adapter Layer

### Purpose

Acts as Blaze's interface with Discord.

This layer receives Discord interactions and converts them into requests that the application understands.

### Responsibilities

* Register slash commands.
* Register buttons.
* Register select menus.
* Register modals.
* Receive Discord events.
* Convert Discord data into DTOs.
* Send responses back to Discord.

### Must NOT

* Query the database.
* Implement business logic.
* Perform permission decisions.
* Access repositories directly.

---

## 10.2 Controller Layer

### Purpose

Controllers coordinate application requests.

Controllers are responsible for receiving validated input and invoking the appropriate services.

Controllers act as orchestration only.

### Responsibilities

* Validate request structure.
* Call application services.
* Return responses.
* Handle expected failures.

### Must NOT

* Write SQL.
* Access Prisma directly.
* Implement business rules.
* Emit Discord messages directly.

Controllers should remain intentionally small.

---

## 10.3 Application Service Layer

### Purpose

Application Services coordinate complete user actions.

They represent use cases.

Examples:

* Verify Member
* Approve Grant
* Assign Mentor
* Accept Applicant

Application Services may call multiple Domain Services to complete a workflow.

### Responsibilities

* Coordinate workflows.
* Perform authorisation checks.
* Begin transactions when required.
* Emit business events.

### Must NOT

* Know Discord implementation details.
* Know database implementation details.

---

## 10.4 Domain Service Layer

### Purpose

This is the heart of Blaze.

Domain Services contain business rules.

Examples:

* GrantService
* MemberService
* WarService
* NotificationService
* EconomyService

### Responsibilities

* Implement business logic.
* Validate domain rules.
* Calculate values.
* Enforce constraints.

### Must NOT

* Send Discord messages.
* Read environment variables.
* Use Prisma directly.
* Perform HTTP requests.

Domain Services should remain independent of infrastructure.

---

## 10.5 Repository Layer

### Purpose

Repositories abstract data persistence.

Every database interaction should pass through a repository.

### Responsibilities

* Read data.
* Write data.
* Update records.
* Delete records where appropriate.
* Execute queries.

### Must NOT

* Perform business validation.
* Send notifications.
* Calculate permissions.
* Execute workflows.

Repositories are data access objects only.

---

## 10.6 Infrastructure Layer

### Purpose

Provides access to external systems.

Examples include:

* PostgreSQL
* Redis
* Politics & War API
* Discord API
* Logging
* Scheduler

### Responsibilities

* Database connections.
* External API clients.
* Cache management.
* Configuration loading.
* Logging implementation.

### Must NOT

* Contain business rules.
* Make product decisions.

---

# 11. Dependency Rules

To maintain clean architecture, dependencies are strictly controlled.

```
Discord
    │
    ▼
Controller
    │
    ▼
Application Service
    │
    ▼
Domain Service
    │
    ▼
Repository
    │
    ▼
Infrastructure
```

Dependencies must never flow upwards.

Examples:

❌ Repository calling Controller

❌ Infrastructure calling Domain Service

❌ Discord Adapter accessing Repository directly

These patterns are prohibited.

---

# 12. Dependency Inversion

Concrete implementations should depend on interfaces rather than each other.

Example:

```
MemberService
        │
        ▼
MemberRepository Interface
        │
        ▼
PrismaMemberRepository
```

This allows implementations to be replaced without modifying business logic.

Benefits include:

* Easier testing.
* Lower coupling.
* Future flexibility.
* Cleaner architecture.

---

# 13. Request Lifecycle

A typical request flows through Blaze as follows.

```
User
    │
    ▼
Discord Interaction
    │
    ▼
Discord Adapter
    │
    ▼
Controller
    │
    ▼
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

The response returns through the same layers in reverse order.

---

# 14. Error Flow

Errors should move upward through the architecture.

```
Repository
      │
      ▼
Domain Service
      │
      ▼
Application Service
      │
      ▼
Global Error Handler
      │
      ▼
Discord Response
```

Errors must never be swallowed silently.

Unexpected failures should always be:

* Logged.
* Categorised.
* Returned as user-friendly messages where appropriate.

---

# 15. Architectural Rules

The following rules are mandatory throughout Blaze.

1. Business logic belongs in Domain Services.

2. Controllers remain thin.

3. Repositories only access data.

4. Infrastructure supports the application but never defines behaviour.

5. Every layer exposes a clear public interface.

6. Layers communicate only through approved boundaries.

7. Cross-module communication should favour events over direct dependencies.

8. No module should depend on Discord-specific types outside the Discord Adapter Layer.

Violating these rules requires explicit architectural review.

# Section 3 — Kernel Architecture

## 16. Purpose

The Kernel is the core runtime of Blaze Platform.

It is responsible for initializing the application, managing shared infrastructure, coordinating modules, and providing platform-wide services.

The Kernel contains no business logic.

Its responsibility is to provide a stable foundation upon which all modules operate.

---

# 17. Design Goals

The Kernel must satisfy the following objectives:

* Provide a single application entry point.
* Manage the application lifecycle.
* Load modules automatically.
* Register shared services.
* Coordinate startup and shutdown.
* Ensure consistent configuration across the platform.
* Remain independent of business modules.

Business modules depend on the Kernel.

The Kernel never depends on business modules.

---

# 18. Kernel Components

The Kernel consists of the following core subsystems.

```text
Kernel
│
├── Bootstrap
├── Configuration Manager
├── Logger
├── Dependency Injection Container
├── Event Bus
├── Scheduler
├── Cache Manager
├── Database Manager
├── Module Registry
├── Health Monitor
└── Shutdown Manager
```

Each subsystem has one clearly defined responsibility.

---

# 19. Bootstrap

### Purpose

Bootstrap is responsible for starting Blaze.

It initializes all platform services in the correct order.

Bootstrap is executed only once during application startup.

### Responsibilities

* Load configuration.
* Initialize logging.
* Connect infrastructure.
* Register modules.
* Start Discord client.
* Start scheduled jobs.
* Report startup status.

Bootstrap must fail immediately if a required dependency cannot be initialized.

---

# 20. Configuration Manager

### Purpose

Centralizes application configuration.

Configuration values must never be scattered throughout the codebase.

### Sources

* Environment variables.
* Configuration files.
* Runtime defaults.

### Responsibilities

* Validate configuration.
* Provide typed configuration access.
* Prevent invalid startup.

Example responsibilities:

* Discord Token
* Database URL
* Redis URL
* API Keys
* Feature Flags
* Environment

Configuration should be immutable after startup.

---

# 21. Logger

### Purpose

Provide structured logging throughout Blaze.

Every component should log through the Logger.

Logging implementation must remain replaceable.

### Log Levels

* TRACE
* DEBUG
* INFO
* WARN
* ERROR
* FATAL

### Logging Categories

Examples:

* Startup
* Database
* Scheduler
* Economy
* Military
* Recruitment
* Security
* Audit

Every significant operation should generate meaningful logs.

---

# 22. Dependency Injection Container

### Purpose

Manage object creation.

Components should receive dependencies rather than creating them manually.

### Benefits

* Easier testing.
* Lower coupling.
* Cleaner architecture.
* Replaceable implementations.

Example:

Instead of:

```typescript
const repository = new MemberRepository();
```

Use constructor injection:

```typescript
class MemberService {
    constructor(
        private readonly repository: MemberRepository
    ) {}
}
```

The container is responsible for creating and wiring dependencies.

---

# 23. Event Bus

### Purpose

Enable asynchronous communication between modules.

Modules should communicate through events whenever direct coupling is unnecessary.

### Examples

* MemberVerified
* GrantApproved
* WarDeclared
* ApplicationAccepted
* NotificationCreated

Modules publish events.

Interested modules subscribe to those events.

The publisher does not know who receives them.

---

# 24. Scheduler

### Purpose

Execute recurring background tasks.

Examples include:

* Synchronize Politics & War data.
* Refresh caches.
* Send reminders.
* Generate reports.
* Clean expired data.

Scheduled jobs should execute independently of Discord interactions.

---

# 25. Cache Manager

### Purpose

Provide centralized caching.

Caching strategy should remain consistent across the application.

Typical cache candidates:

* Nation information.
* Alliance statistics.
* API responses.
* Frequently accessed configuration.
* Search results.

Caching behaviour should be configurable.

---

# 26. Database Manager

### Purpose

Manage database connectivity.

Responsibilities include:

* Connection lifecycle.
* Health monitoring.
* Transactions.
* Migration validation.

Database access must occur through repositories rather than directly from business services.

---

# 27. Module Registry

### Purpose

Track every loaded module.

The registry enables the Kernel to discover available functionality automatically.

Each module registers:

* Commands
* Controllers
* Services
* Events
* Scheduled Jobs
* Permissions
* Configuration

Modules should never register themselves manually outside the Kernel.

---

# 28. Health Monitor

### Purpose

Continuously monitor the health of Blaze.

Health checks include:

* Database connectivity.
* Redis connectivity.
* Discord connection.
* Scheduler status.
* External API availability.

Health information should be available for diagnostics.

---

# 29. Shutdown Manager

### Purpose

Ensure graceful application shutdown.

Responsibilities:

* Stop scheduled jobs.
* Close database connections.
* Flush logs.
* Disconnect Discord.
* Release resources.

Unexpected termination should minimize data loss.

---

# 30. Startup Sequence

The Kernel initializes Blaze in a predictable order.

```text
1. Load Configuration
        │
2. Initialize Logger
        │
3. Build Dependency Container
        │
4. Connect Database
        │
5. Connect Redis
        │
6. Initialize Event Bus
        │
7. Register Modules
        │
8. Register Discord Commands
        │
9. Start Scheduler
        │
10. Connect Discord Client
        │
11. Health Check
        │
12. Blaze Ready
```

If any critical stage fails, startup must stop immediately.

Partial initialization is not permitted.

---

# 31. Shutdown Sequence

Application shutdown follows the reverse order of startup.

```text
Discord Disconnect
        │
Stop Scheduler
        │
Flush Logs
        │
Close Redis
        │
Close Database
        │
Dispose Services
        │
Shutdown Complete
```

Graceful shutdown helps prevent resource leaks and incomplete operations.

---

# 32. Kernel Rules

The following rules are mandatory.

1. The Kernel must remain independent of business modules.

2. Business modules may depend on Kernel services.

3. No business logic may exist inside the Kernel.

4. Every shared service must be registered through the Dependency Injection Container.

5. Startup order must remain deterministic.

6. Shared infrastructure must be initialized exactly once.

7. Modules must never bypass Kernel services to access infrastructure directly.

8. All future platform capabilities should integrate through the Kernel rather than creating parallel infrastructure.

# Section 4 — Module Architecture

## 33. Purpose

Modules are the primary units of business functionality within Blaze Platform.

Each module represents a distinct business domain and is responsible for implementing all functionality related to that domain.

Examples include:

* Alliance
* Recruitment
* Economy
* Military
* Community
* Intelligence
* AI

Every feature in Blaze belongs to exactly one module.

---

# 34. Design Principles

Modules must satisfy the following principles.

### Single Responsibility

A module owns one business domain.

It should not contain unrelated functionality.

---

### High Cohesion

Everything inside a module should work together toward the same purpose.

---

### Low Coupling

Modules should minimise direct dependencies on one another.

Communication should favour services and events over internal implementation access.

---

### Encapsulation

A module owns its internal implementation.

Other modules should interact only through documented public interfaces.

---

### Independence

Modules should be testable in isolation.

---

# 35. Standard Module Structure

Every module follows the same directory layout.

```text
modules/
└── economy/
    ├── commands/
    ├── controllers/
    ├── services/
    ├── repositories/
    ├── events/
    ├── dto/
    ├── validators/
    ├── permissions/
    ├── types/
    ├── constants/
    ├── config/
    ├── tests/
    ├── module.ts
    └── README.md
```

No module may introduce its own folder conventions without architectural approval.

---

# 36. Module Manifest

Every module must expose a single manifest file.

Example:

```text
module.ts
```

The manifest acts as the module's registration point.

It defines:

* Module Name
* Version
* Description
* Dependencies
* Services
* Controllers
* Commands
* Event Subscribers
* Event Publishers
* Scheduled Jobs
* Permissions

The Kernel reads this manifest during application startup.

---

# 37. Module Lifecycle

Every module participates in the application lifecycle.

```text
Application Start
        │
        ▼
Kernel
        │
        ▼
Load Module
        │
        ▼
Register Services
        │
        ▼
Register Commands
        │
        ▼
Register Events
        │
        ▼
Ready
```

Modules should not perform expensive work during registration.

Initialization should remain lightweight.

---

# 38. Module Communication

Modules communicate using one of three approved methods.

## Service Calls

Used for synchronous operations.

Example:

```text
Military Module
        │
        ▼
MemberService
```

---

## Events

Used when multiple modules may react.

Example:

```text
Grant Approved
        │
        ▼
Event Bus
        │
 ┌──────┼────────┐
 ▼      ▼        ▼
Audit Notification Analytics
```

---

## Shared Kernel Services

Modules may use shared infrastructure provided by the Kernel.

Examples:

* Logger
* Cache
* Scheduler
* Configuration
* Search
* Notification

Modules must not create duplicate implementations of these services.

---

# 39. Module Dependencies

Dependencies must remain explicit.

Example:

```text
Recruitment
      │
      ▼
Member Module
```

is acceptable if Recruitment requires verified member information.

However:

```text
Recruitment
      │
      ▼
Military
      │
      ▼
Economy
      │
      ▼
Recruitment
```

creates a circular dependency and is prohibited.

---

# 40. Public Interfaces

Every module should expose only its public interface.

Example:

```text
Economy Module

Public

GrantService

TaxService

LoanService
```

Internal repositories, validators, and helper classes remain private to the module.

Other modules must not access private implementation details.

---

# 41. Module Ownership

Every business capability belongs to exactly one owning module.

Examples:

| Capability          | Owner       |
| ------------------- | ----------- |
| Grants              | Economy     |
| Taxes               | Economy     |
| Member Verification | Alliance    |
| Applications        | Recruitment |
| War Planning        | Military    |
| Events              | Community   |
| Notifications       | Kernel      |

If another module requires the capability, it must use the owner's public interface.

---

# 42. Module Configuration

Modules may define configuration values specific to their domain.

Examples:

Economy

* Grant limits
* Loan settings

Military

* Alert thresholds
* Readiness requirements

Community

* Giveaway duration
* Event defaults

Configuration should be loaded through the Kernel rather than directly from environment variables.

---

# 43. Scheduled Jobs

Modules may register recurring jobs.

Examples:

Economy

* Grant reminder

Military

* Beige timer refresh

Alliance

* Activity update

Community

* Giveaway expiration

The Scheduler executes jobs on behalf of the owning module.

---

# 44. Permissions

Every permission belongs to one module.

Examples:

Economy

* Economy.Grant.Request
* Economy.Grant.Approve
* Economy.Tax.Manage

Military

* Military.War.Assign
* Military.Intel.View

Community

* Community.Event.Create
* Community.Giveaway.Manage

Permission names must remain globally unique.

---

# 45. Module Events

Each module documents:

### Published Events

Events produced by the module.

Example:

* GrantApproved
* LoanCreated

### Subscribed Events

Events consumed by the module.

Example:

* MemberVerified
* NationUpdated

This makes event relationships explicit.

---

# 46. Documentation Requirements

Every module must contain a README.md describing:

* Purpose
* Responsibilities
* Public Services
* Dependencies
* Events
* Permissions
* Scheduled Jobs
* Future Enhancements

The README acts as the module's entry point for developers.

---

# 47. Module Acceptance Criteria

A module is considered complete only when:

* Business logic is implemented.
* Tests pass.
* Documentation is complete.
* Events are documented.
* Permissions are defined.
* Public interfaces are documented.
* Logging has been added.
* Error handling is implemented.

---

# 48. Architectural Rules

The following rules apply to every Blaze module.

1. Every feature belongs to exactly one module.

2. Modules communicate only through approved interfaces.

3. Modules never access another module's private implementation.

4. Circular dependencies are prohibited.

5. Shared functionality belongs in the Kernel or Shared layer, not duplicated across modules.

6. Every module must be independently testable.

7. Every module must expose a manifest.

8. Every module must include developer documentation.

These rules ensure Blaze remains modular, scalable, and maintainable as new functionality is added.
