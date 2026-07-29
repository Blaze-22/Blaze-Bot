# SPEC-001 Authentication

**Specification ID:** SPEC-001

**Module:** Core

**Status:** Draft

**Version:** 1.0

**Last Updated:** July 28, 2026

---

## Metadata

| Field | Value |
|-------|-------|
| Specification ID | SPEC-001 |
| Module | Core |
| Priority | Critical |
| Status | Draft |
| Version | 1.0 |
| Owner | Blaze Platform |
| Dependencies | Security Architecture, Permission System |

---

# 1. Overview

Authentication establishes the identity of users accessing Blaze Platform.

Blaze uses Discord OAuth2 as the primary authentication provider. The authentication system is responsible for securely identifying users, creating or updating their Identity records, and establishing authenticated sessions.

Authentication only confirms **who a user is**. It does **not** determine what the user is allowed to do. Authorisation is handled separately by the Roles and Permissions system (SPEC-003).

---

# 2. Goals

The authentication system shall:

* Authenticate users using Discord OAuth2.
* Create or update Identity records.
* Establish secure authenticated sessions.
* Support logout and session invalidation.
* Provide authenticated identity information to Blaze modules.
* Support future authentication providers without architectural changes.

---

# 3. Non-Goals

Authentication does not:

* Verify Politics & War ownership.
* Assign Roles.
* Assign Permissions.
* Verify alliance membership.
* Perform onboarding.
* Authorise actions.

These behaviours are defined in other specifications.

---

# 4. User Stories

As a user,

I want to authenticate with Discord

So that I can securely access Blaze.

---

As the system,

I want every authenticated user to have a unique Identity

So that duplicate accounts cannot exist.

---

As an administrator,

I want every login attempt to be auditable

So that security incidents can be investigated.

---

# 5. Actors

## User

A person attempting to access Blaze.

---

## Discord

External Identity Provider (OAuth2).

---

## Blaze Backend

Responsible for authentication, session creation, and Identity management.

---

# 6. Dependencies

This specification depends on:

* System Architecture
* Security Architecture
* Permission System
* Entity Model
* Relationships
* Data Dictionary

---

# 7. References

- Product Requirements
- System Architecture
- Security Architecture
- Permission System
- Entity Model
- Relationships
  
--- 

# 8. Assumptions

- Discord OAuth remains available.
- Blaze has internet connectivity.
- OAuth credentials are configured.
- HTTPS is enabled.

---

# 9. Constraints

- Discord is the only supported provider in v1.
- Authentication requires internet access.
- Authentication must complete before verification.

--- 

# 10. Preconditions

Before authentication begins:

* Blaze is operational.
* Discord OAuth application is configured.
* User has a Discord account.

---

# 11. Trigger

Authentication begins when a user selects:

```text
Login with Discord
```

---

# 12. Main Workflow

### Step 1

User selects **Login with Discord**.

↓

### Step 2

Blaze redirects the user to Discord OAuth.

↓

### Step 3

User grants permission.

↓

### Step 4

Discord returns an authorisation code.

↓

### Step 5

Blaze exchanges the code for an access token.

↓

### Step 6

Blaze retrieves user profile information.

↓

### Step 7

Blaze searches for an existing Identity.

If found:

* Update profile information.

Otherwise:

* Create a new Identity.

↓

### Step 8

Blaze creates an authenticated session.

↓

### Step 9

User is redirected to the dashboard.

---

# 13. Sequence Diagram

User
 │
 │ Login
 ▼
Blaze Frontend
 │
 ▼
Discord OAuth
 │
 ▼
Blaze Backend
 │
 ▼
Identity Service
 │
 ▼
Session Service
 │
 ▼
Dashboard

---

# 14. Alternative Flows

## User Cancels Login

Authentication ends.

No session is created.

---

## Discord Denies Access

Authentication fails.

User is returned to the login page.

---

## OAuth Token Invalid

Authentication fails.

An error is logged.

---

## Network Failure

Authentication fails safely.

No partial session is created.

---

# 15. Business Rules

BR-001

Every authenticated user must have exactly one Identity.

---

BR-002

Identity uniqueness is determined by the authentication provider's unique user identifier.

---

BR-003

Authentication must never create duplicate Identities.

---

BR-004

Authentication must not assign application permissions.

---

BR-005

Authentication must be provider-independent.

---

# 16. Validation Rules

The system shall validate:

* OAuth response authenticity.
* State parameter.
* Access token validity.
* Identity uniqueness.
* Session integrity.

---

# 17. State Transitions

Unauthenticated
      │
      ▼
Authenticating
      │
      ▼
Authenticated
      │
      ▼
Session Expired
      │
      ▼
Unauthenticated

---

# 18. Data Model Impact

Affected Entities

- Identity
- Member (indirect)
- Audit Log
- Notification (none)

No new entities introduced.

---

# 19. API Contracts

GET /auth/login

Redirects user to OAuth provider.

---

GET /auth/callback

Processes OAuth response.

---

POST /auth/logout

Terminates session.

---

GET /auth/me

Returns authenticated identity.

---

# 20. Security Requirements

The authentication flow shall:

* Use HTTPS.
* Validate OAuth state.
* Protect against CSRF.
* Store tokens securely.
* Never expose sensitive credentials.
* Expire inactive sessions.
* Support secure logout.

Additional security requirements are defined in the Security Architecture.

---

# 21. Session Management

Each authenticated session shall include:

* Session Identifier
* Identity Identifier
* Authentication Timestamp
* Expiration Timestamp

Sessions may be revoked by:

* User logout.
* Session expiration.
* Administrative action.

---

# 22. Permissions

Authentication requires no existing Blaze permissions.

Successful authentication alone grants no application permissions.

---

# 23. Events

AuthenticationStarted

AuthenticationSucceeded

AuthenticationFailed

SessionCreated

SessionRevoked

# 24. Notifications

No user notifications are generated during authentication.

---

# 25. Audit Logging

The following events shall be recorded:

* Login successful
* Login failed
* Logout
* Session expired
* Session revoked

Sensitive credentials must never be logged.

---

# 26. Failure Scenarios

Examples include:

* Invalid OAuth response.
* Expired authorisation code.
* Invalid access token.
* Session creation failure.
* Identity persistence failure.
* Provider unavailable.

Failures must not leave partially authenticated sessions.

---

# 27. Acceptance Criteria

Authentication is considered complete when:

* User successfully authenticates through Discord.
* An Identity exists.
* A secure session is established.
* The user reaches the authenticated dashboard.
* Audit records are created.

---

# 28. Future Enhancements

Future versions may support:

* Additional OAuth providers.
* Multi-provider identity linking.
* Multi-factor authentication.
* Device management.
* Session history.
* Single Sign-On (SSO).
