/** Assess an explicit review choice; never promote a mismatched copy. */
export function assessCopySelection(report, choice) {
  if (choice === undefined) return {status:'selection_pending',selected:null};
  const copy = report.copies.find(row=>row.id===choice?.copyId);
  const label = value => typeof value==='string' && Boolean(value.trim()) && value.length<=500;
  if (!copy || !label(choice.reviewer) || !label(choice.rationale)) throw new Error('Known copy, reviewer and rationale required');
  return {status:copy.matches?'matching_copy_selected':'selection_blocked_mismatch',
    selected:{copyId:copy.id,digest:copy.digest,matchesAnchor:copy.matches,reviewer:choice.reviewer.trim(),rationale:choice.rationale.trim()},
    warning:'Declared review choice only. No copy is promoted, modified or authenticated.'};
}
