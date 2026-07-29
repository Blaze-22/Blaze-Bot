# SPEC-002 Member Verification

## Metadata

| Field            | Value          |
| ---------------- | -------------- |
| Specification ID | SPEC-002       |
| Module           | Core           |
| Priority         | Critical       |
| Status           | Draft          |
| Version          | 2.0            |
| Owner            | Blaze Platform |

---

# 1. Purpose

Member Verification establishes a trusted relationship between an authenticated Discord Identity and a Politics & War Nation.

Unlike authentication, verification proves **ownership** of a Nation.

Ownership is confirmed using a one-time verification code delivered through the official Politics & War messaging system.

Only the owner of the Nation can access the private message, making the verification process resistant to impersonation.

---

# 2. Scope

This specification defines:

* Verification request creation
* Verification code generation
* In-game message delivery
* Verification code validation
* Member creation
* Nation linking
* Verification lifecycle

This specification does **not** cover:

* Discord Authentication
* Recruitment
* Position Assignment Logic
* Permission Resolution

---

# 3. Verification Architecture

The verification protocol consists of six stages.

```text
Authentication
      │
      ▼
Verification Request
      │
      ▼
Verification Message
      │
      ▼
User Response
      │
      ▼
Ownership Validation
      │
      ▼
Member Linking
```

---

# 4. Verification Request

A Verification Request represents a single attempt to verify ownership of a Nation.

Each request is temporary.

Each request has its own verification code.

Each request expires automatically.

Only one active Verification Request may exist for an Identity at any given time.

---

# 5. Verification Workflow

## Step 1

The authenticated user selects **Verify Member**.

---

## Step 2

The user enters their Nation ID.

---

## Step 3

Blaze validates:

* Nation exists
* Nation is reachable
* Nation is not already linked

---

## Step 4

Blaze creates a Verification Request.

Example:

```text
Request ID:
VR-00428

Status:
Pending

Expiry:
10 Minutes
```

---

## Step 5

A cryptographically secure verification code is generated.

Example:

```text
9XQ8-KA72
```

---

## Step 6

Using the Politics & War API, Blaze sends an in-game private message from the Blaze Verification Nation to the specified Nation.

Example message:

```text
━━━━━━━━━━━━━━━━━━━━━━━━━━

Blaze Member Verification

Verification Request

VR-00428

Verification Code

9XQ8-KA72

Enter this code into Blaze.

This code expires in 10 minutes.

If you did not request this verification,
ignore this message.

━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Step 7

The user retrieves the message from their Nation inbox.

---

## Step 8

The user enters the verification code into Blaze.

---

## Step 9

Blaze validates:

* Request exists
* Request is active
* Code matches
* Code not expired
* Code unused
* Nation matches request

---

## Step 10

Verification succeeds.

Blaze:

* Creates Member if required
* Updates existing Member if necessary
* Links Identity
* Links Nation
* Records audit events

---

# 6. Verification Request Lifecycle

```text
Created
    │
    ▼
Message Sent
    │
    ▼
Awaiting Response
    │
 ┌──┴─────────────┐
 │                │
 ▼                ▼
Verified      Expired
 │
 ▼
Completed
```

Invalid submissions do not create new requests.

They simply keep the request in **Awaiting Response** until expiry.

---

# 7. Verification Code

Verification codes shall:

* Be cryptographically random.
* Be single-use.
* Be impossible to predict.
* Expire automatically.
* Never be reused.
* Never be displayed after verification.

Verification codes shall never be stored in plaintext after successful verification.

---

# 8. Message Delivery

Verification messages shall:

* Be sent only by the Blaze Verification Nation.
* Contain exactly one verification code.
* Include a Request ID.
* Include an expiration notice.
* Never expose internal Blaze information.

If message delivery fails, the Verification Request shall immediately enter the Failed state.

---

# 9. Retry Behaviour

Users may retry entering the verification code until the request expires.

Entering an incorrect code shall not generate a new request.

Users may request a new verification after expiration.

Generating a new request invalidates all previous active verification requests.

---

# 10. Security Requirements

The verification protocol shall:

* Require an authenticated Discord session.
* Prevent Nation impersonation.
* Prevent replay attacks.
* Prevent duplicate Member creation.
* Reject expired verification codes.
* Reject reused verification codes.
* Reject verification attempts for linked Nations.
* Log all verification activity.

---

# 11. Business Rules

**BR-001**

One Identity may only be linked to one Nation.

---

**BR-002**

One Nation may only belong to one Member.

---

**BR-003**

Only one active Verification Request may exist per Identity.

---

**BR-004**

Verification Requests expire automatically.

---

**BR-005**

Verification codes are single-use.

---

**BR-006**

Verification messages shall only originate from the Blaze Verification Nation.

---

**BR-007**

A successful verification immediately invalidates every other active request for that Identity.

---

# 12. Data Model Impact

This specification introduces one temporary entity.

## Verification Request

Suggested attributes:

* request_id
* identity_id
* nation_id
* verification_code_hash
* status
* created_at
* expires_at
* completed_at

Verification Requests are temporary operational records.

They are not permanent business entities.

---

# 13. Events

The following domain events shall be emitted:

* VerificationRequested
* VerificationMessageSent
* VerificationCodeSubmitted
* VerificationSucceeded
* VerificationFailed
* VerificationExpired
* MemberCreated
* MemberLinked

---

# 14. Failure Scenarios

Verification shall fail if:

* Nation does not exist.
* Nation is already linked.
* Verification message cannot be delivered.
* Verification code is incorrect.
* Verification code expires.
* Verification Request is cancelled.
* Database transaction fails.

The system shall never partially create a Member.

---

# 15. Audit Logging

The following actions shall be recorded:

* Verification Request created
* Verification message sent
* Verification code submitted
* Verification succeeded
* Verification failed
* Member linked
* Nation linked

Verification codes shall never be written to audit logs.

---

# 16. Acceptance Criteria

The verification process is considered complete when:

* The user is authenticated.
* Ownership of the specified Nation has been proven.
* A Member record exists.
* The Identity is linked to the Member.
* The Member is linked to the Nation.
* The Verification Request is completed.
* Audit events have been recorded.
* The user is eligible to continue into the Blaze onboarding flow.

---

# 17. Future Enhancements

Potential future improvements include:

* Automatic re-verification.
* Verification reminders before request expiry.
* Administrator-assisted verification.
* Alternative verification methods.
* Cross-game verification support.
