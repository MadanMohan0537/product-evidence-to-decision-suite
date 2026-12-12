# Project 90: Copy Review Timing Triage

Project 89 exposes overdue and missing timing information. This module converts those states into an ordered human follow-up queue, making it clear which declared deadlines were missed and which steps still need ownership or scheduling.

## Connected use

Use Project 7's existing **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile` with the same optional action assignments and timing policy. No new fields are required. The response adds `actionTriage`, displayed by the existing light/dark JSON interface.

Queue order is overdue, unassigned, unscheduled, then scheduled, with blocker-code lexical ties. Each row retains its timing fields and gains `priority` and `nextAction`. `attentionRequired` counts all nonscheduled rows. `timingPolicyMissing` remains explicit even for an empty queue. This is an inspectable product policy, not an inferred business-severity score.

## Architecture and acceptance criteria

Project 87 current steps → Project 88 declared owners → Project 89 explicit-clock timing → pure stable triage. The HTTP route only uses server-recomputed timing results. Preserve every row, keep missing policy visible, reject unknown states, retain deterministic ordering and never mutate upstream records. Unit tests cover ordering, missing policy, unknown states, ties and immutability. HTTP lifecycle coverage checks connected missing-policy visibility.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Existing Project 7 Worker bearer authentication, origin rules, request bounds, D1 setup and deployment configuration apply. No paid API, model, network call, runtime package, migration or storage service. Free quotas apply; merging source does not deploy.

## Trust and measures

The queue is a read-only snapshot based on manual owners, dates and observation time. No reminder, escalation, ticket update, scheduling, completion or remediation occurs. A scheduled row is not evidence that its task will be completed. Proposed measures: overdue and unscheduled follow-up requiring human attention; no telemetry or historical reporting is implemented.

Research: [Google SRE postmortem guidance](https://sre.google/workbook/postmortem-culture/) emphasizes actionable tracked follow-up. This timing-state ordering is a product-specific aid, not a Google-prescribed severity model.
