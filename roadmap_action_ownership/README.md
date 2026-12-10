# Project 88: Copy Review Action Ownership

Project 87 explains missing review steps but does not identify who will follow them up. This module binds explicit owner and tracking labels to current missing gates, preserving unassigned work rather than implying that suggestions are already staffed.

## Connected use

Use Project 7's existing **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile`. Add optional `actionAssignments` to the existing comparison request:

```json
{"actionAssignments":[{"blocker":"recipient_receipt_required","owner":"Operations lead","ticket":"REVIEW-88"}]}
```

This is an additional-fields example, not a complete request. Only blockers in the current recomputed Project 87 task list may be assigned. Duplicate/unknown blockers, blank labels or more assignments than tasks return 422. Owner/ticket labels are trimmed and bounded to 120 characters. Omitted assignments remain null. The response adds `actionOwnership`, displayed in the existing light/dark JSON interface.

## Architecture and acceptance criteria

Projects 81–86 reconstruct comparison and review gates → Project 87 next-action plan → deterministic responsibility mapping. The HTTP route never accepts a client-computed task list. Preserve task order, action text and blocker identity; expose missing owners; reject assignments to no-longer-missing steps; do not mutate source tasks. Status is `no_missing_steps`, `action_ownership_incomplete`, or `action_ownership_declared`.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Unit tests cover missing/valid responsibility, order, immutability, invalid assignments and empty plans. HTTP lifecycle coverage checks missing ownership. Existing Project 7 bearer token, origin controls, body bounds, D1 setup and deployment configuration apply. No paid API, model, network call, runtime dependency, migration or storage service. Free quotas apply; merging does not deploy.

## Trust and measures

Owner and ticket labels are unverified human assertions, not authenticated identities, acceptance, actual ticket creation or completion. Nothing is persisted, assigned in an external system, sent or changed upstream. When a gate is resolved, remove its obsolete assignment before resubmitting; stale assignments deliberately fail instead of silently carrying forward.

Proposed measure: unassigned current review actions and assignment coverage (undefined for an empty plan). No telemetry or historical analytics is implemented. Research: [Google SRE postmortem guidance](https://sre.google/workbook/postmortem-culture/) emphasizes specific action items with owners and tracking. This module applies that principle to copy-review follow-up, not incident remediation certification.
