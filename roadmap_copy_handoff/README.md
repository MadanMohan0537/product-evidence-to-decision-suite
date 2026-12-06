# Project 84: Selected Copy Review Handoff

Project 83 assesses an explicit saved-copy choice. This module prepares a small portable handoff record only when that recomputed choice matches the separately supplied checksum. Pending or mismatched choices produce no record.

## Connected use

Use Project 7's **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile`, with the existing Project 81 copies/anchor and Project 83 `selection`. The response adds `copyHandoff`. No new input fields are required. The existing light/dark JSON interface displays the result for manual saving or sharing.

Status is `handoff_prepared` or `handoff_withheld`. A prepared record contains `schemaVersion: "1.0"`, copy ID, exact-content digest, declared reviewer and rationale. It excludes the source Markdown and all other copies. This minimizes shared data but reviewer/rationale labels can still contain internal information: inspect before sharing. No automatic download or sending is implemented.

## Architecture and requirements

Project 81 recomputed comparison → Project 83 selection assessment → deterministic metadata projection. The HTTP endpoint never accepts a client-computed selection result. A pending/blocked choice must not yield a handoff; a prepared record must retain the exact digest and declared reviewer rationale; no source mutation or content copying. The pure helper expects Project 83 output and validates its matching flag/digest consistency.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Unit tests cover withheld outcomes, minimal metadata, inconsistent matching flags and immutability. HTTP coverage checks the pending default. Existing Worker bearer authentication, origin controls, body bounds, D1 setup and deployment configuration apply. No paid API, model, network call, runtime dependency, migration or storage service. Free quotas apply; merging source does not deploy.

## Trust and measures

This is unsigned, unpersisted metadata—not identity verification, authenticated provenance, durable approval, promotion, publication or remediation. Replacing the record can replace its labels and digest. Independently retain trusted evidence when needed. No copy is overwritten or deleted. Proposed measure: withheld handoffs caused by unresolved or mismatched choices; no telemetry is collected.

Research: [Web Crypto digest documentation](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) distinguishes content hashing from keyed authentication. This module deliberately preserves that distinction in the handoff contract.
