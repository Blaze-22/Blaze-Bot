# Technical Architecture

**Document Version:** 1.0 (Draft)

**Status:** In Progress

**Last Updated:** July 28, 2026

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
