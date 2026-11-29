# Project 77: Portable Brief Integrity Check

Project 76 exports Markdown for sharing. This module adds an exact-content checksum so a saved copy can be compared with a separately retained expected digest. It does not authenticate the author or certify a review.

## Connected use

The existing Project 7 **Monitor escalation responses** form and authenticated `/api/escalation-responses` endpoint now return `reviewBriefIntegrity` alongside `reviewBriefExport`. No new request fields are needed. The existing light/dark JSON output displays algorithm, encoding, byte count and lowercase digest.

To verify a saved copy in JavaScript, import `verifyBrief` from `src/integrity.js` and call `await verifyBrief({content: savedMarkdown}, trustedDigest)`. A mismatch returns `matches: false`; a malformed expected digest throws. This verification helper is not a new HTTP route or upload verifier UI.

## Architecture and contract

Server-recomputed Project 75 agenda → Project 76 Markdown → UTF-8 TextEncoder → Web Crypto SHA-256. Hash the exact content only, not JSON metadata or filename. Whitespace, line endings and Unicode representation changes deliberately change the checksum; no normalization is performed. Content is bounded to 2,000,000 UTF-8 bytes. The helper uses no Node-only runtime APIs or third-party packages.

Acceptance criteria: known SHA-256 test vector, exact-copy match, edited-copy mismatch, correct UTF-8 byte length, bounded inputs and no source mutation. Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the repository root. The HTTP lifecycle test checks the connected digest format.

Existing Worker token, origin policy, body bounds, D1 setup and deployment configuration apply. No new migration, paid service, network request or runtime dependency. Free quotas apply and source merge does not deploy.

## Trust boundaries and measures

Keep the expected digest independently: an attacker who replaces both content and digest defeats this comparison. A checksum is not a signature, approval, confidentiality mechanism, timestamp, proof of origin or remediation. This module does not persist, publish, fetch or verify external evidence references. The Markdown can still contain internal information; review it before sharing.

Proposed measure: saved-copy mismatches detected during manual verification. No telemetry or historical reporting is collected. Research: [Web Crypto digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) documents SHA-256 over encoded bytes and distinguishes digesting from keyed authentication.
