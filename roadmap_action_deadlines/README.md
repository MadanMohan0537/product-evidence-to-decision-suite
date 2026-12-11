# Project 89: Copy Review Action Deadline Monitor

Project 88 identifies who owns missing review steps. This module adds explicit due dates and an observation clock so overdue follow-up is visible without sending reminders or pretending work is complete.

Use Project 7's existing **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile`. Add optional `actionTiming` to the existing comparison/assignment request:

```json
{"actionTiming":{"asOf":"2027-01-02T00:00:00.000Z","deadlines":[{"blocker":"recipient_receipt_required","dueAt":"2027-01-03T00:00:00.000Z"}]}}
```

This is an additional-fields example. Deadlines must name unique currently missing, assigned blockers from Project 88. Unknown, duplicate, unassigned or malformed deadlines return 422. UTC timestamps require milliseconds and strict calendar validation. Past dates are accepted to represent overdue work; equality with the observation time is overdue. Missing timing policy or dates remain visible. The response adds `actionDeadlines` to the existing light/dark JSON output.

Architecture: server-recomputed Project 87 tasks → Project 88 responsibilities → deterministic date assessment. Never trust client-computed ownership. Preserve blocker/owner, report unassigned and unscheduled work, use no hidden wall clock, and never mutate input. Tests cover boundary behavior, absent policy, invalid scope/calendar and immutability. HTTP coverage checks the missing-policy default.

Run `npm test` here or the repository-wide `node experiment-data-quality-auditor/scripts/test-all.mjs`. Dependency-free ES module uses the existing Worker authentication, origin policy, request limits, D1 setup and deployment configuration. No paid API, model, network call, runtime package, migration or new storage. Free quotas apply; merging does not deploy.

Dates, owners and observation time are caller assertions. No scheduling, reminders, persistence, identity verification, completion, approval or remediation is performed. Remove obsolete deadline entries as missing gates are resolved. Proposed measure: overdue assigned review steps; no telemetry is collected.

Research: [Google SRE postmortem guidance](https://sre.google/workbook/postmortem-culture/) emphasizes tracked actionable follow-up. These strict deadline rules are this product's explicit policy, not a Google-prescribed deadline duration.
