# Project 93: Review Action Acceptance Check

Project 88 declares owners for missing copy-review steps, but assignment alone does not establish that someone accepted the follow-up. This module checks explicit acceptance references against the exact current blocker, owner and ticket.

Use Project 7's existing **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile`. Add optional `actionReceipts` to the existing action-assignment request:

```json
{"actionReceipts":[{"blocker":"recipient_receipt_required","owner":"Operations lead","ticket":"REVIEW-88","reference":"ACK-93"}]}
```

This is an additional-fields example. The response adds `actionAcceptance`, displayed by the existing light/dark JSON interface. States are `unassigned`, `acceptance_pending`, or `acceptance_declared`; `pending` includes both missing owners and missing receipts. Unknown, duplicate, stale or mismatched receipts return 422. References must be nonblank, trimmed and at most 500 characters. Resolved blockers cannot retain obsolete receipts: remove them before resubmitting.

Architecture: Projects 81–87 reconstruct current missing steps → Project 88 validates responsibility → pure acceptance mapping. The endpoint never accepts client-computed ownership. Retain every task, require exact owner/ticket binding, expose missing acceptance and never mutate inputs. Tests cover pending, valid, stale, duplicate and unassigned receipts. HTTP lifecycle coverage checks the pending result.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Existing Project 7 Worker bearer token, origin controls, body bounds, D1 setup and deployment configuration apply. No paid API, model, network request, runtime package, migration or storage service. Free quotas apply; merging does not deploy.

Acceptance labels are manual assertions, not authenticated recipient identity, verified delivery, task completion, approval or remediation. No receipt is persisted, message sent or ownership changed. Timing and acceptance are independent signals: a declared acceptance does not make an overdue task timely. Proposed measure: assigned current actions lacking acceptance declarations; no telemetry is collected.

Research: [Google SRE postmortem guidance](https://sre.google/workbook/postmortem-culture/) emphasizes owned, tracked follow-up. Explicit acceptance is this product's coordination policy, not a Google-prescribed completion standard.
