# Project 82: Saved Copy Variant Map

Project 81 identifies which saved briefs disagree with an explicit checksum. This module shows whether divergent copies are identical to each other, reducing repeated inspection without treating the most common copy as authoritative.

## Connected use

Use Project 7's **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile` endpoint with the existing Project 81 request. No new fields are needed. The response adds `variantMap`, displayed by the existing light/dark JSON interface.

Each variant contains a digest, `matchesAnchor`, all associated copy IDs and a count. `distinctVariants` counts exact-content groups; `duplicateCopies` counts additional copies beyond one per group. First-seen group order and input copy order are retained. Divergent majorities remain divergent; no canonical, latest or recommended version is selected.

## Architecture and requirements

Project 81 bounded input validation and exact SHA-256 comparisons → pure grouping of recomputed digest rows → JSON variant map. Never accept client-computed digest rows at the HTTP boundary. Preserve every ID and anchor comparison, avoid mutating inputs, and do not infer chronology or semantic equivalence. The helper expects a trusted Project 81 result, not arbitrary unvalidated JSON.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Tests cover duplicate grouping, minority anchor matches, empty reports, stable order and immutability. HTTP lifecycle coverage checks the connected variant count.

No paid API, model, external call, runtime package, migration or new service. Existing Project 7 Worker authentication, origin policy, D1 setup and deployment instructions apply. Project 81 retains its ten-copy and combined-content bounds. Free quotas remain finite; merging does not deploy.

## Trust and measures

Exact SHA-256 equality is used operationally as content equality, not authorship proof. Hash collisions are not independently checked, and labels/anchor provenance remain user assertions. No content is echoed, copied, merged, overwritten, deleted or persisted. Proposed measure: repeated divergent variants requiring inspection; no telemetry is implemented. Different whitespace, line endings and Unicode representation remain different variants.

Research: [Web Crypto digest documentation](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) explains collision-resistant content digests. Grouping recomputed digests is this workflow's design choice, not signature verification or semantic version analysis.
