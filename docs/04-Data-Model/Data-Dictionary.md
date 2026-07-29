# Data Dictionary

**Document Version:** 1.0

**Status:** Draft

**Last Updated:** July 28, 2026

---

# 1. Purpose

This document defines the logical attributes of each entity within Blaze Platform.

It provides a consistent reference for entity properties, their meanings, and logical data types.

This document is implementation-independent and should not contain database-specific types or constraints.

---

# 2. Conventions

Logical data types used throughout this document:

| Type     | Description                  |
| -------- | ---------------------------- |
| UUID     | Unique identifier            |
| String   | Text value                   |
| Integer  | Whole number                 |
| Decimal  | Numeric value with precision |
| Boolean  | True / False                 |
| DateTime | Date and time                |
| Enum     | Fixed list of values         |
| JSON     | Structured data              |
| URL      | Web address                  |

---

# 3. Identity Domain

## Identity

| Attribute        | Type     | Description                             |
| ---------------- | -------- | --------------------------------------- |
| identity_id      | UUID     | Unique identity identifier              |
| provider         | Enum     | Authentication provider (Discord, etc.) |
| provider_user_id | String   | External provider identifier            |
| display_name     | String   | Display name                            |
| avatar_url       | URL      | Profile image                           |
| created_at       | DateTime | Creation timestamp                      |
| last_login_at    | DateTime | Most recent login                       |

---

## Role

| Attribute   | Type     | Description            |
| ----------- | -------- | ---------------------- |
| role_id     | UUID     | Unique role identifier |
| name        | String   | Role name              |
| description | String   | Role description       |
| created_at  | DateTime | Creation timestamp     |

---

## Permission

| Attribute     | Type   | Description                  |
| ------------- | ------ | ---------------------------- |
| permission_id | UUID   | Unique permission identifier |
| name          | String | Permission name              |
| description   | String | Permission description       |
| module        | String | Owning module                |

---

# 4. Alliance Domain

## Alliance

| Attribute       | Type     | Description                  |
| --------------- | -------- | ---------------------------- |
| alliance_id     | UUID     | Internal alliance identifier |
| pnw_alliance_id | Integer  | Politics & War alliance ID   |
| name            | String   | Alliance name                |
| abbreviation    | String   | Alliance abbreviation        |
| created_at      | DateTime | Creation timestamp           |

---

## Member

| Attribute   | Type     | Description                            |
| ----------- | -------- | -------------------------------------- |
| member_id   | UUID     | Unique member identifier               |
| identity_id | UUID     | Linked identity                        |
| nation_id   | Integer  | Linked nation                          |
| position_id | UUID     | Assigned position                      |
| verified    | Boolean  | Verification status                    |
| joined_at   | DateTime | Join date                              |
| status      | Enum     | Active, Inactive, Applicant, Suspended |

---

## Department

| Attribute     | Type   | Description            |
| ------------- | ------ | ---------------------- |
| department_id | UUID   | Department identifier  |
| name          | String | Department name        |
| description   | String | Department description |

---

## Position

| Attribute       | Type    | Description                   |
| --------------- | ------- | ----------------------------- |
| position_id     | UUID    | Position identifier           |
| department_id   | UUID    | Owning department             |
| name            | String  | Position title                |
| hierarchy_level | Integer | Relative organisational level |
| display_order   | Integer | UI ordering                   |

---

# 5. PnW Integration Domain

## Nation

| Attribute    | Type     | Description              |
| ------------ | -------- | ------------------------ |
| nation_id    | Integer  | Politics & War nation ID |
| nation_name  | String   | Nation name              |
| leader_name  | String   | Leader name              |
| alliance_id  | Integer  | Current alliance ID      |
| score        | Decimal  | Nation score             |
| cities       | Integer  | Number of cities         |
| last_sync_at | DateTime | Last synchronisation     |

---

## City

| Attribute      | Type    | Description          |
| -------------- | ------- | -------------------- |
| city_id        | Integer | City identifier      |
| nation_id      | Integer | Owning nation        |
| name           | String  | City name            |
| infrastructure | Decimal | Infrastructure level |
| land           | Integer | Land area            |

---

# 6. Recruitment Domain

## Application

| Attribute      | Type     | Description                             |
| -------------- | -------- | --------------------------------------- |
| application_id | UUID     | Application identifier                  |
| member_id      | UUID     | Linked member (nullable until approval) |
| status         | Enum     | Pending, Approved, Rejected, Withdrawn  |
| submitted_at   | DateTime | Submission time                         |
| reviewed_at    | DateTime | Review time                             |
| reviewed_by    | UUID     | Reviewing member                        |

---

# 7. Economy Domain

## Grant

| Attribute   | Type     | Description                       |
| ----------- | -------- | --------------------------------- |
| grant_id    | UUID     | Grant identifier                  |
| member_id   | UUID     | Recipient                         |
| amount      | Decimal  | Grant amount                      |
| reason      | String   | Purpose                           |
| status      | Enum     | Pending, Approved, Rejected, Paid |
| approved_by | UUID     | Approving member                  |
| created_at  | DateTime | Creation timestamp                |

---

## Loan

| Attribute           | Type    | Description               |
| ------------------- | ------- | ------------------------- |
| loan_id             | UUID    | Loan identifier           |
| member_id           | UUID    | Borrower                  |
| principal           | Decimal | Original amount           |
| outstanding_balance | Decimal | Remaining balance         |
| status              | Enum    | Active, Repaid, Defaulted |

---

## Ledger Entry

| Attribute       | Type     | Description                           |
| --------------- | -------- | ------------------------------------- |
| ledger_entry_id | UUID     | Ledger identifier                     |
| member_id       | UUID     | Related member                        |
| amount          | Decimal  | Recorded amount                       |
| entry_type      | Enum     | Grant, Loan, Tax, Deposit, Withdrawal |
| reference_id    | UUID     | Related business entity               |
| created_at      | DateTime | Entry timestamp                       |

---

## Tax Record

| Attribute     | Type     | Description           |
| ------------- | -------- | --------------------- |
| tax_record_id | UUID     | Tax record identifier |
| member_id     | UUID     | Related member        |
| tax_rate      | Decimal  | Applied tax rate      |
| amount        | Decimal  | Tax amount            |
| collected_at  | DateTime | Collection time       |

---

# 8. Military Domain

## War Target

| Attribute     | Type    | Description                 |
| ------------- | ------- | --------------------------- |
| war_target_id | UUID    | Target identifier           |
| nation_id     | Integer | Target nation               |
| priority      | Enum    | Low, Medium, High, Critical |
| status        | Enum    | Assigned, Active, Completed |

---

## Spy Operation

| Attribute        | Type     | Description          |
| ---------------- | -------- | -------------------- |
| spy_operation_id | UUID     | Operation identifier |
| nation_id        | Integer  | Target nation        |
| mission          | Enum     | Mission type         |
| result           | Enum     | Success, Failure     |
| completed_at     | DateTime | Completion time      |

---

# 9. Community Domain

## Event

| Attribute     | Type     | Description       |
| ------------- | -------- | ----------------- |
| event_id      | UUID     | Event identifier  |
| title         | String   | Event title       |
| description   | String   | Event description |
| scheduled_for | DateTime | Scheduled date    |

---

## Giveaway

| Attribute    | Type     | Description         |
| ------------ | -------- | ------------------- |
| giveaway_id  | UUID     | Giveaway identifier |
| prize        | String   | Prize description   |
| winner_count | Integer  | Number of winners   |
| ends_at      | DateTime | Closing time        |

---

## Poll

| Attribute | Type     | Description     |
| --------- | -------- | --------------- |
| poll_id   | UUID     | Poll identifier |
| question  | String   | Poll question   |
| closes_at | DateTime | Closing date    |

---

## Suggestion

| Attribute     | Type   | Description                           |
| ------------- | ------ | ------------------------------------- |
| suggestion_id | UUID   | Suggestion identifier                 |
| member_id     | UUID   | Author                                |
| title         | String | Suggestion title                      |
| description   | String | Suggestion details                    |
| status        | Enum   | Open, Accepted, Declined, Implemented |

---

# 10. Intelligence Domain

## Alert

| Attribute   | Type     | Description                 |
| ----------- | -------- | --------------------------- |
| alert_id    | UUID     | Alert identifier            |
| severity    | Enum     | Low, Medium, High, Critical |
| message     | String   | Alert message               |
| created_at  | DateTime | Creation time               |
| resolved_at | DateTime | Resolution time (nullable)  |

---

# 11. System Domain

## Notification

| Attribute       | Type     | Description             |
| --------------- | -------- | ----------------------- |
| notification_id | UUID     | Notification identifier |
| member_id       | UUID     | Recipient               |
| title           | String   | Notification title      |
| message         | String   | Notification body       |
| read            | Boolean  | Read status             |
| created_at      | DateTime | Creation timestamp      |

---

## Audit Log

| Attribute      | Type     | Description                         |
| -------------- | -------- | ----------------------------------- |
| audit_log_id   | UUID     | Audit identifier                    |
| member_id      | UUID     | Actor (nullable for system actions) |
| action         | String   | Recorded action                     |
| entity         | String   | Affected entity                     |
| correlation_id | UUID     | Related operation                   |
| created_at     | DateTime | Event timestamp                     |

---

## Scheduled Job

| Attribute        | Type     | Description              |
| ---------------- | -------- | ------------------------ |
| scheduled_job_id | UUID     | Job identifier           |
| name             | String   | Job name                 |
| schedule         | String   | Execution schedule       |
| last_run_at      | DateTime | Previous execution       |
| next_run_at      | DateTime | Next scheduled execution |

---

## Setting

| Attribute  | Type     | Description              |
| ---------- | -------- | ------------------------ |
| setting_id | UUID     | Setting identifier       |
| key        | String   | Unique configuration key |
| value      | JSON     | Stored value             |
| scope      | String   | Global or module scope   |
| updated_at | DateTime | Last modification        |

---

# 12. Notes

This document defines the logical structure of Blaze entities.

Implementation-specific concerns such as database column types, indexes, constraints, and migrations are documented separately during implementation.
