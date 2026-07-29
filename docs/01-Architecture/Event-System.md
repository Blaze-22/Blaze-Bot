# Event System Architecture

**Document Version:** 1.0

**Status:** Draft

**Last Updated:** July 28, 2026

---

# 1. Purpose

The Blaze Event System enables modules to communicate without direct dependencies.

Rather than calling each other directly, modules publish domain events that describe something that has already happened. Other modules may subscribe to those events and react independently.

This approach reduces coupling, improves modularity, and allows Blaze to grow without creating tightly connected code.

---

# 2. Design Goals

The Event System is designed to:

* Decouple business modules.
* Improve extensibility.
* Support asynchronous workflows.
* Simplify feature expansion.
* Keep modules independently testable.
* Avoid circular dependencies.

---

# 3. Event-Driven Principles

Events describe facts.

An event should always represent something that has already occurred.

Good examples:

* MemberVerified
* GrantApproved
* WarDeclared
* ApplicationAccepted
* GiveawayEnded

Poor examples:

* VerifyMember
* ApproveGrant
* StartWar

Commands request work.

Events announce completed work.

---

# 4. Event Lifecycle

```text
User
    │
    ▼
Discord Interaction
    │
    ▼
Application Service
    │
Business Action
    │
    ▼
Publish Event
    │
    ▼
Event Bus
    │
 ┌────┼──────────┐
 ▼    ▼          ▼
Module A Module B Module C
```

The publisher does not know which modules receive the event.

Subscribers do not know who published it.

---

# 5. Event Components

The Event System consists of:

* Event Bus
* Event Definitions
* Event Handlers
* Event Registry
* Event Dispatcher
* Error Handler

Each component has a single responsibility.

---

# 6. Event Bus

The Event Bus is responsible for routing published events to registered subscribers.

Responsibilities:

* Receive events.
* Discover subscribers.
* Dispatch handlers.
* Handle failures.
* Record execution metrics.

The Event Bus does not contain business logic.

---

# 7. Event Definitions

Every event should define:

* Event Name
* Event Version
* Event Timestamp
* Payload
* Correlation ID
* Source Module

Example structure:

```typescript
interface DomainEvent {
    readonly name: string;
    readonly version: number;
    readonly occurredAt: Date;
    readonly correlationId: string;
    readonly source: string;
}
```

Business-specific payloads extend this base structure.

---

# 8. Event Naming

Event names must:

* Use PascalCase.
* Describe completed actions.
* Be singular.
* Use business language.

Examples:

* MemberVerified
* GrantRequested
* GrantApproved
* LoanIssued
* WarAssigned
* SpyOperationCompleted

Avoid technical names such as:

* DatabaseUpdated
* ButtonClicked
* ModalSubmitted

Events should reflect business meaning, not implementation details.

---

# 9. Publishing Events

Only Application Services and Domain Services may publish domain events.

Repositories must never publish events.

Discord adapters must never publish business events.

Events should be published only after the associated business operation has completed successfully.

---

# 10. Event Subscribers

Subscribers register interest in specific event types.

Example:

```text
GrantApproved
      │
      ▼
Notification Module

GrantApproved
      │
      ▼
Audit Module

GrantApproved
      │
      ▼
Analytics Module
```

Each subscriber performs exactly one responsibility.

---

# 11. Event Registration

During application startup:

1. Modules register event handlers.
2. The Kernel validates registrations.
3. The Event Bus builds its routing table.
4. Blaze begins accepting events.

Duplicate registrations should generate startup errors.

---

# 12. Error Handling

Failures inside one subscriber must not prevent other subscribers from executing.

Example:

```text
GrantApproved
      │
      ▼
Event Bus
      │
 ┌────┼─────────┐
 ▼    ▼         ▼
Audit  ❌       Notification
       Analytics
```

If the Analytics handler fails:

* Audit should still complete.
* Notifications should still complete.
* The failure should be logged.
* The error should be available for diagnostics.

---

# 13. Ordering

Subscribers should not rely on execution order unless explicitly documented.

If ordering is required, it should be handled by the publishing workflow rather than assumed by subscribers.

---

# 14. Event Versioning

Breaking changes require a new event version.

Minor payload additions should remain backwards compatible where possible.

Versioning allows modules to evolve independently.

---

# 15. Correlation IDs

Every event should include a Correlation ID.

The same ID should follow an entire workflow.

Example:

```text
Slash Command
      │
Correlation ID: 7F2A...
      │
Grant Approved
      │
Notification Sent
      │
Audit Recorded
      │
Analytics Updated
```

This enables tracing across logs and simplifies debugging.

---

# 16. Event Categories

Blaze events should be organised into business domains.

Examples:

Alliance

* MemberJoined
* MemberVerified
* MemberRemoved

Recruitment

* ApplicationSubmitted
* ApplicantAccepted
* ApplicantRejected

Economy

* GrantRequested
* GrantApproved
* TaxUpdated

Military

* WarDeclared
* TargetAssigned
* SpyOperationCompleted

Community

* GiveawayStarted
* GiveawayEnded
* PollClosed

System

* ModuleLoaded
* SchedulerStarted
* CacheFlushed

---

# 17. Architectural Rules

1. Events describe completed business actions.
2. Modules communicate through events whenever direct interaction is unnecessary.
3. Event publishers must not know their subscribers.
4. Subscribers must remain independent of one another.
5. Business logic belongs inside subscribers, not the Event Bus.
6. Repositories must never publish domain events.
7. Discord interactions are not domain events.
8. Every published event should be logged with its Correlation ID.
9. Event handlers should be idempotent wherever practical.
10. Long-running handlers should execute asynchronously to avoid delaying user-facing workflows.

---

# 18. Future Considerations

The initial implementation will use an in-process Event Bus.

The architecture should remain implementation-agnostic so that a future version of Blaze can replace the internal dispatcher with a distributed messaging system if scalability requirements change.

No business module should depend on a specific event transport implementation.
