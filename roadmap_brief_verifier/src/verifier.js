import {verifyBrief} from '../../roadmap_brief_integrity/src/integrity.js';

/** Compare uploaded content with an independently retained expected checksum. */
export async function verifySavedBrief(input) {
  if (!input || typeof input.content !== 'string') throw new Error('Saved Markdown content required');
  const result = await verifyBrief({content:input.content}, input.expectedDigest);
  return {...result,status:result.matches?'content_matches':'content_changed',
    warning:'Comparison only. The expected digest must be trusted independently; no origin, approval or remediation is certified.'};
}
