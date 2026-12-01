# Project 79: Saved Brief Verification Download

Projects 76–78 export a brief and verify saved content, but users still need to assemble verification JSON manually. This module closes that usability gap with a downloadable request file accepted directly by Project 78.

## Use

Run **Monitor escalation responses** in Project 7. After a successful assessment, select **Download verification JSON** beside the result. Upload the saved file in **Verify saved brief**. The authenticated API also returns `reviewVerificationDownload` with a fixed filename, media type and JSON content.

The file contains only `content` and `expectedDigest`. Exact Markdown bytes survive JSON serialization, including Unicode, quotes and newlines. The module recomputes SHA-256 using Project 77 and rejects serialized files over the host's 2 MB upload limit, including JSON escaping overhead. The browser creates a local Blob URL only after assessment and downloads only when the user clicks. Previous URLs are revoked on rerun or page exit.

## Architecture, requirements and tests

Recomputed Project 76 Markdown → Project 77 digest → bounded JSON serializer → existing authenticated Worker response → user-clicked Blob download → Project 78 upload. Never include credentials or unrelated metadata; preserve exact content; enforce the actual upload limit; use a constant safe filename; do not publish or automatically download.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Tests cover round-trip verification, Unicode/escaping, serialized-size bounds, data minimization, determinism and immutability. The HTTP lifecycle test checks download metadata. Frontend syntax is checked by CI; automated browser download behavior is not claimed.

No paid API, model, external call, runtime package, migration or separate deployment. Existing Project 7 bearer authentication, origin controls, body limit, D1 setup and deployment configuration apply. Free quotas remain finite; source merge does not deploy.

## Important trust boundary

A bundled digest makes accidental-corruption checks convenient but is not independently trusted. Anyone replacing both content and digest can produce a matching pair. Retain an independent checksum when adversarial tampering matters. This is not a signed archive, approval, origin proof or remediation certificate. Files can contain owner names/internal references: review before sharing. Nothing is automatically published, emailed or persisted server-side.

Proposed measure: reduced manual assembly errors in verification uploads. No telemetry is collected. Research: [MDN anchor download documentation](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#download) documents Blob download links and browser-dependent save behavior.
