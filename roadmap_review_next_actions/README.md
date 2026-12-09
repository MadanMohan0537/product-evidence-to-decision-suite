# Project 87: Copy Review Next-Action Planner

Project 86 lists missing review gates. This module translates those technical blocker codes into explicit human next steps, reducing ambiguity without silently fixing or advancing the workflow.

## Connected use

Use Project 7's existing **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile` endpoint. No new request fields are required. The response adds `reviewNextActions`, rendered by the existing light/dark JSON interface.

The four mappings are source/checksum verification, explicit matching-copy selection, handoff preparation and recipient acknowledgment. Each task retains its blocker, ordinal, step identifier and plain-language action. Order follows Project 86's recomputed blocker order. With no missing gates, status is `no_missing_review_steps`, not product approval. A separate notice preserves divergent-copy visibility and explicitly does not authorize cleanup.

## Architecture and requirements

Projects 81–85 reconstruct comparison, selection, handoff and receipt → Project 86 computes blockers → pure deterministic action mapping. The HTTP route never accepts client-supplied readiness statuses. Preserve every blocker, reject unknown codes, do not mutate readiness, and never execute tasks. Unit tests cover all mappings, ordering, unknown codes, remaining divergence and immutability.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. HTTP lifecycle coverage checks the connected pending workflow produces tasks. Existing Project 7 Worker bearer token, origin rules, request limits, D1 setup and deployment configuration apply. No paid API, model, network call, runtime dependency, migration or storage service. Free quotas apply; merging does not deploy.

## Trust and measures

These are suggested human steps, not verified delivery, identity, approval, chronology, automatic recovery or remediation. Digest provenance and receipt labels remain manual assertions. No task is assigned, persisted, sent, completed or used to delete copies. Proposed measure: clarity and completion of missing review steps; no telemetry or measured time-savings claims are implemented.

Research: [Google SRE managing incidents](https://sre.google/sre-book/managing-incidents/) emphasizes clear responsibilities and explicit handoff communication. Applying plain-language next steps to artifact-review blockers is this product's design, not a Google-prescribed checklist.
