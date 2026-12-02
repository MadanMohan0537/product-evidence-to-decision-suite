import {verifySavedBrief} from '../../roadmap_brief_verifier/src/verifier.js';

/** Ignore a bundled expectedDigest; require a separately supplied trust anchor. */
export async function compareTrustedBrief(input) {
  if (!input || typeof input.trustedDigest !== 'string') throw new Error('Separately retained trustedDigest required');
  const result = await verifySavedBrief({content:input.content,expectedDigest:input.trustedDigest});
  return {...result,comparisonBasis:'separately_supplied_digest',
    warning:'The supplied digest is not authenticated by this service. A match does not prove authorship, approval or remediation.'};
}
