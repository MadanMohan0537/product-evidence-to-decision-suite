# Project 92: Review Timing Coverage Summary

Projects 89–91 expose timing gaps and owner follow-up. This module gives a denominator-aware snapshot so a reviewer can see how much missing work has declared dates without overlooking unscheduled or unassigned rows.

Use Project 7's existing **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile` endpoint. No new request fields are required. The response adds `timingCoverage`, displayed in the existing light/dark JSON interface.

Counts distinguish overdue, unassigned, unscheduled and scheduled rows. `deadlineCoverage` is dated/total, including overdue dates as dates—not successful completion. `overdueShareOfDated` is overdue/dated. Zero denominators return null. Missing timing policy suppresses both ratios rather than implying that missing information is a passing result. Rows remain available upstream for inspection.

Architecture: server-recomputed Project 89 timing → Project 90 triage → pure bounded count/ratio calculation. Reject unknown states, retain all rows in the total, preserve missing policy and never mutate input. The helper expects trusted triage output; HTTP clients cannot supply precomputed counts. Tests cover denominator behavior, empty input, missing policy, unknown states and immutability. HTTP lifecycle coverage checks connected missing-policy ratios.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Existing Project 7 Worker authentication, origin controls, request limits, D1 setup and deployment configuration apply. No paid API, model, external call, runtime package, migration or new storage. Free quotas apply; source merge does not deploy.

These are declared snapshot measures, not historical trends, measured productivity, task completion, effort, capacity or remediation. Dates and observation time remain caller assertions. No telemetry is collected, no deadline changed and no reminders sent. When timing policy is absent, upstream timing rows do not establish whether owners were declared elsewhere; inspect Project 88 ownership separately.

Research: [Google SRE postmortem guidance](https://sre.google/workbook/postmortem-culture/) emphasizes actionable tracked follow-up. These coverage formulas are explicit product definitions, not a Google-prescribed success metric.
