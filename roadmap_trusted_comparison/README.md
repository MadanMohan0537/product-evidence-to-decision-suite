# Project 80: Independently Anchored Brief Comparison

Project 79 makes bundled verification convenient, but replacing both content and its included digest can still yield a match. This workflow deliberately ignores bundled checksums and requires the user to supply a separately retained expected digest.

## Use

Select **Compare with separately retained digest** in Project 7. Upload a Project 79 verification JSON file and paste a lowercase SHA-256 digest retained through a separate trusted channel. The frontend sends only the file's `content` and the separate field as `trustedDigest` to authenticated `POST /api/brief-trusted-compare`. It never copies the file's bundled digest into the trusted field.

API request: `{"content":"saved Markdown","trustedDigest":"64 lowercase hexadecimal characters"}`. The result retains Project 78's `content_matches` or `content_changed` status, actual digest, encoding and byte count, plus `comparisonBasis`. Missing or malformed anchors return 422. Extra bundled `expectedDigest` is ignored. Mismatch is a valid comparison, not an HTTP failure.

## Architecture and requirements

Bounded upload + separate digest input → existing Worker authentication/origin policy → Project 78 verification wrapper → Project 77 exact UTF-8 hashing. No custom cryptography, normalization, paid API, model, runtime dependency or external fetch. Existing Project 7 D1 setup and deployment configuration apply; no migration is required. Free quotas remain finite and merging does not deploy.

Acceptance criteria: bundled checksum cannot substitute for a missing independent field; a conflicting independent field determines the comparison; malformed input fails; exact content is retained; inputs are not mutated. Unit tests cover these cases. Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. The HTTP lifecycle test checks the connected route. The interface inherits light/dark styles and displays results as text, never rendered Markdown.

## Trust and measures

The service cannot determine whether the user actually obtained the digest independently. This is an explicit trust-anchor workflow, not authenticated provenance, a signature, approval, legal evidence or remediation proof. No content, digest or verification history is persisted. Uploads may include internal information; use a trusted deployment. Proposed measure: mismatches found against independently retained digests. No telemetry is collected.

Research: [Web Crypto digest documentation](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) distinguishes hashing from keyed authentication. Requiring a separate comparison field improves workflow clarity but does not turn a hash into a signature.
