# Project 86: Copy Review Readiness Summary

Projects 81–85 expose comparison, selection, handoff and receipt separately. This module provides one explicit blocker list so a reviewer can see what is missing without mistaking a checksum match or receipt alone for a completed review workflow.

## Connected use

Use Project 7's existing **Reconcile saved brief copies** upload form or authenticated `/api/brief-copy-reconcile`. No additional inputs are required. The JSON response adds `copyReadiness`, rendered by the existing light/dark interface.

Required gates are an anchor-matching copy, explicit matching selection, prepared handoff and recorded recipient receipt. Missing gates produce `review_incomplete` and a stable blocker list. Passing all gates produces `declared_review_complete`. Matching/changed copy counts and `divergentCopiesRemain` stay visible: completeness never means divergent copies were deleted or resolved.

## Architecture and acceptance criteria

Project 81 recomputes content comparisons → Project 83 assesses selection → Project 84 prepares handoff → Project 85 checks receipt → pure consolidated readiness function. The HTTP route uses only these server-recomputed results, not client-provided gate statuses. List every missing gate; do not let a receipt override missing selection; preserve divergent-copy visibility; never mutate state. The helper expects trusted upstream contracts, not arbitrary client reports.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Unit tests cover all missing gates, complete declarations with remaining divergence, inconsistent gate combinations, determinism and immutability. HTTP lifecycle coverage verifies the pending workflow is incomplete.

Existing Project 7 Worker token, origin policy, body limits, D1 setup and deployment configuration apply. No new paid API, model, network request, runtime dependency, migration or storage. Free quotas remain finite; merging does not deploy.

## Trust boundaries and measures

This is declared workflow completeness, not authenticated identity, approval, publication readiness, legal compliance or remediation. Digest provenance and manual receipt labels remain caller responsibilities. Nothing is persisted, promoted, sent, deleted or overwritten. Proposed measure: missing review-gate frequency, not a measured business outcome. No telemetry is collected.

Research: [Google SRE managing incidents](https://sre.google/sre-book/managing-incidents/) emphasizes clear responsibilities and explicit handoff acknowledgment. This module's four-gate checklist is a product-specific artifact-review policy, not incident command transfer or a Google certification.
