# Project 83: Saved Copy Review Selection

Projects 81–82 compare copies and map variants without selecting one. This module assesses an explicit human choice against the recomputed checksum result, blocking a mismatched choice rather than silently treating it as authoritative.

## Connected use

Use Project 7's existing **Reconcile saved brief copies** form and authenticated `/api/brief-copy-reconcile` endpoint. Add optional `selection` to the existing Project 81 request:

```json
{"selection":{"copyId":"meeting-copy","reviewer":"Operations lead","rationale":"This copy matches the separately retained checksum"}}
```

This is an additional-fields example, not a complete request. The response adds `copySelection`. Missing selection returns `selection_pending`; a known matching copy returns `matching_copy_selected`; a known divergent copy returns `selection_blocked_mismatch`. Unknown IDs or blank reviewer/rationale labels return 422. Labels are trimmed and limited to 500 characters. The existing light/dark JSON interface displays the result.

## Architecture and requirements

Project 81 validates bounded copies and recomputes their hashes → Project 82 variant grouping → deterministic choice assessment using the same server-owned comparison rows. Never trust a client-supplied match flag, select by majority, mutate copies or convert a mismatch into an accepted choice. Preserve the selected ID and digest with the supplied rationale. Unit tests cover pending, matching, blocked and invalid choices plus input immutability.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. HTTP lifecycle coverage checks the pending default. Existing Project 7 bearer token, origin policy, body limits, D1 setup and deployment configuration apply. No new paid API, model, external call, runtime dependency, migration or storage service. Free quotas apply; merging does not deploy.

## Trust boundaries and measures

This is read-only assessment, not publication, promotion, identity verification, approval, a signature or remediation. Reviewer and rationale are human assertions and no choice history is persisted. A checksum match inherits the caller's responsibility to obtain the anchor independently. No copy is overwritten, deleted or sent elsewhere.

Proposed measures: pending choices and blocked mismatched choices. No telemetry is collected. Research: [Web Crypto digest documentation](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) supports exact-content comparison, not authorship. Requiring an explicit choice and refusing mismatched acceptance is this product's review policy.
