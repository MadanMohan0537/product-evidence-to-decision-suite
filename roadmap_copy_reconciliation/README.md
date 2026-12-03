# Project 81: Saved Brief Copy Reconciliation

Project 80 compares one brief against a separately supplied checksum. This module compares up to ten labeled saved copies against the same anchor, so a reviewer can identify divergent copies without repeating manual comparisons or choosing a version by filename alone.

## Use

In Project 7 choose **Reconcile saved brief copies** and upload JSON:

```json
{"trustedDigest":"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad","copies":[{"id":"meeting-copy","content":"abc"},{"id":"edited-copy","content":"abcd"}]}
```

Authenticated `POST /api/brief-copy-reconcile` returns each ID, actual digest, UTF-8 byte count and match result, plus matching/changed totals. Status is `all_copies_match`, `copies_diverged`, or `no_copy_matches`. Content is not echoed in the response. IDs are trimmed, unique, nonblank and at most 120 characters. There must be 1–10 copies with combined UTF-8 content at most 1 MB. Host JSON limits still apply. Invalid requests return 422; changed content is a valid comparison.

## Architecture and verification

Bounded upload → existing Worker authentication/origin policy → Project 80 independent-anchor comparison → Project 77 Web Crypto hashing → deterministic row summary. Preserve input order and distinct IDs even for identical content. Do not mutate source data, infer the latest version, auto-select, merge, delete or overwrite copies.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Tests cover divergent sets, identical content with distinct IDs, duplicate labels, empty batches, aggregate limits, missing anchors and immutability. HTTP coverage verifies the connected route. The frontend inherits light/dark styling and renders JSON as text.

Existing Project 7 token, origin controls, D1 setup, body bounds and deployment configuration apply. No paid API, model, external call, runtime package, migration or storage service. Free quotas apply; merging source does not deploy.

## Trust boundaries and measures

The caller must obtain the expected digest independently; this service cannot authenticate its provenance. Hash matches are not signatures, approvals, semantic equivalence or proof of remediation. Whitespace, line endings and Unicode representation changes count as edits. No copy or comparison history is persisted. Uploads can contain internal information; review before sharing.

Proposed measure: divergent saved copies identified during review, not automatic version-resolution success. No telemetry is implemented. Research: [Web Crypto digest documentation](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) supports exact-byte checksums; applying one explicit anchor to a bounded copy set is this project's workflow design.
