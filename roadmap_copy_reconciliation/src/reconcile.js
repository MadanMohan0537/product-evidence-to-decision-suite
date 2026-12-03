import {compareTrustedBrief} from '../../roadmap_trusted_comparison/src/compare.js';

/** Compare a bounded set of saved copies to one separately retained checksum. */
export async function reconcileCopies(input) {
  if (!Array.isArray(input?.copies) || !input.copies.length || input.copies.length > 10) throw new Error('Provide 1 to 10 saved copies');
  const ids = new Set();
  let bytes = 0;
  for (const copy of input.copies) {
    if (!copy || typeof copy.id !== 'string' || !copy.id.trim() || copy.id.length > 120 || ids.has(copy.id.trim()) || typeof copy.content !== 'string') throw new Error('Unique copy IDs and text content required');
    ids.add(copy.id.trim());
    bytes += new TextEncoder().encode(copy.content).length;
  }
  if (bytes > 1_000_000) throw new Error('Combined copy content exceeds 1 MB');
  const copies = [];
  for (const copy of input.copies) {
    const result = await compareTrustedBrief({content:copy.content,trustedDigest:input.trustedDigest});
    copies.push({id:copy.id.trim(),digest:result.digest,bytes:result.bytes,matches:result.matches});
  }
  const matching = copies.filter(copy=>copy.matches).length;
  return {copies,matching,changed:copies.length-matching,
    status:matching===copies.length?'all_copies_match':matching?'copies_diverged':'no_copy_matches',
    warning:'One user-supplied trust anchor; no copy is selected, deleted, overwritten or authenticated.'};
}
