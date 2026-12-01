import {fingerprintBrief} from '../../roadmap_brief_integrity/src/integrity.js';

/** Produce a bounded request file accepted by Project 78, not a signed archive. */
export async function prepareVerificationDownload(exported) {
  const integrity = await fingerprintBrief(exported);
  const content = JSON.stringify({content:exported.content,expectedDigest:integrity.digest},null,2);
  if (new TextEncoder().encode(content).length > 2_000_000) throw new Error('Verification file exceeds upload limit');
  return {filename:'saved-brief-verification.json',mediaType:'application/json',content};
}
