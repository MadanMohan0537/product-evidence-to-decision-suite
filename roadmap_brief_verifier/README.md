# Project 78: Saved Brief Verification Workspace

Project 77 supplies a checksum helper but no HTTP verification workflow. This module makes saved-copy comparison accessible through the authenticated workspace rather than requiring a developer to import JavaScript.

## Use

Select **Verify saved brief** in Project 7. Upload JSON containing the exact saved Markdown string and a separately retained expected checksum:

```json
{"content":"abc","expectedDigest":"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"}
```

The form calls authenticated `POST /api/review-brief-verify`. Results are `content_matches` or `content_changed`, with actual SHA-256 digest and UTF-8 byte count. Invalid content/checksum returns 422. A mismatch is a successful comparison, not a validation error. The responsive interface inherits Project 7's light/dark styles and renders results with textContent.

## Architecture and requirements

Bounded JSON upload → existing Worker authentication/origin policy → Project 77 exact-byte verification → deterministic status. No content is persisted, rendered as Markdown, fetched or published. Whitespace, line endings and Unicode representation changes deliberately count as edits. The host's 2 MB JSON request limit applies; the decoded content is also bounded by Project 77. Existing D1 setup remains required by the host. No new migration, deployment configuration, paid API, model or runtime package is introduced.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Unit tests cover known-copy match, changed-copy mismatch, malformed input, determinism and immutability. HTTP tests cover the connected route. Existing Worker setup/deployment instructions are in Project 7. Free quotas remain finite; merging source does not deploy.

## Trust and measures

Retain the expected digest independently. A substituted content/digest pair can still match. Checksums are not signatures, approvals, proof of origin or remediation. This route can compare arbitrary text; it does not prove the content came from ProdMind or validate the upstream evidence. Uploaded briefs may contain internal information; use only the trusted workspace and do not publish them accidentally.

Proposed measure: saved-copy mismatches identified before sharing. No telemetry, analytics store or historical verification log is implemented. Research: [Cloudflare Web Crypto documentation](https://developers.cloudflare.com/workers/runtime-apis/web-crypto/) confirms native digest support, allowing this feature without paid services or custom cryptography.
