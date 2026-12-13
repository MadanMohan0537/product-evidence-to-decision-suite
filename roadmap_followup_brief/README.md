# Project 91: Owner-Focused Review Follow-up Brief

Project 90 gives a timing-gap queue. This module prepares an owner-focused view so a reviewer can discuss each person's overdue or unscheduled follow-up without manually regrouping the entire response.

Use Project 7's existing **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile` endpoint. No new input fields are required. The response adds `followupBrief`, displayed by the existing light/dark JSON interface. Owner groups retain blocker, timing state, due date and next action. Rows without owners stay in a separate `missingOwner` list. Scheduled rows are excluded; missing timing policy remains explicit.

Architecture: Projects 87–89 recompute actions, responsibility and timing → Project 90 triage → pure owner grouping. The helper expects server-owned triage output; the endpoint never trusts a client-provided queue. Preserve first-seen owner/task order, retain missing responsibility, omit only scheduled work and never mutate input. Tests cover grouping, missing policy/owner, scheduled exclusion and immutability. HTTP lifecycle coverage checks the connected brief.

Run `npm test` here or the repository-wide `node experiment-data-quality-auditor/scripts/test-all.mjs`. Existing Project 7 Worker token, origin controls, request bounds, D1 setup and deployment configuration apply. No paid API, model, network call, runtime package, migration or storage service. Free quotas apply; merging source does not deploy.

This is meeting preparation, not notification, persistent registration, staff capacity estimation, identity verification or remediation. Owner labels are manual assertions; no task is sent, assigned, completed or changed. Missing timing policy can mean owner information is absent from timing rows; it must be resolved before interpreting grouping as complete. Proposed measure: follow-up gaps discussed with accountable owners; no telemetry or time-savings claim is implemented.

Research: [Google SRE postmortem guidance](https://sre.google/workbook/postmortem-culture/) emphasizes actionable follow-up with ownership and tracking. This owner-focused presentation is a product-specific coordination aid, not an automatic escalation process.
