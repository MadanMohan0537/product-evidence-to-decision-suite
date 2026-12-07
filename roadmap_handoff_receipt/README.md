# Project 85: Selected Copy Handoff Receipt

Project 84 prepares matching-copy handoff metadata but cannot show whether a recipient acknowledged that exact content. This module assesses an explicit manual receipt tied to the recomputed copy ID and digest.

## Connected use

Use Project 7's existing **Reconcile saved brief copies** form or authenticated `/api/brief-copy-reconcile` endpoint. Add optional `handoffReceipt` to the existing copies, trusted digest and matching selection:

```json
{"handoffReceipt":{"copyId":"meeting-copy","digest":"64 lowercase hexadecimal characters matching the selected copy","recipient":"Operations lead","reference":"ACK-85"}}
```

This is an additional-fields illustration, not a complete valid request. The digest must equal the actual prepared handoff digest. The response adds `handoffAcknowledgment`, displayed by the existing light/dark JSON interface. Missing handoff returns `handoff_unavailable`; prepared handoff without receipt returns `receipt_pending`; a matching receipt returns `receipt_recorded`. Unknown/mismatched IDs or digests, blank labels, and receipts for withheld handoffs return 422. Recipient/reference labels are trimmed and limited to 500 characters.

## Architecture and requirements

Project 81 exact comparisons → Project 83 explicit selection → Project 84 minimal handoff → deterministic receipt assessment. Never accept a client-computed handoff record. Require exact copy identity, retain missing states, reject acknowledgments of unavailable handoffs, and do not mutate inputs. Unit tests cover these boundaries; the HTTP lifecycle test checks the unavailable default.

Run `npm test` here or `node experiment-data-quality-auditor/scripts/test-all.mjs` from the root. Existing Project 7 Worker bearer authentication, origin rules, body bounds, D1 setup and deployment configuration apply. No new paid API, model, network request, runtime package, migration or storage. Free quotas remain finite; merging does not deploy.

## Trust boundaries and measures

This is a manual assertion, not verified message delivery, authenticated recipient identity, approval, timestamped audit history or remediation. No receipt is persisted and no message is sent. The caller can supply labels but cannot bypass the recomputed matching-copy prerequisite. Trusted digest provenance remains the user's responsibility.

Proposed measure: prepared handoffs lacking explicit receipt declarations; no telemetry or historical reporting is collected. Research: [Google SRE managing incidents](https://sre.google/sre-book/managing-incidents/) emphasizes explicit acknowledgment during handoff. This module applies that coordination principle to review artifacts, not incident command transfer.
