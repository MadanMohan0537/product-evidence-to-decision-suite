/** Consolidate recomputed review gates without changing any underlying state. */
export function assessCopyReadiness(comparison, selection, handoff, acknowledgment) {
  const blockers = [];
  if (!comparison.matching) blockers.push('no_anchor_matching_copy');
  if (selection.status !== 'matching_copy_selected') blockers.push('matching_selection_required');
  if (handoff.status !== 'handoff_prepared') blockers.push('prepared_handoff_required');
  if (acknowledgment.status !== 'receipt_recorded') blockers.push('recipient_receipt_required');
  return {status:blockers.length?'review_incomplete':'declared_review_complete',blockers,
    matchingCopies:comparison.matching,changedCopies:comparison.changed,
    divergentCopiesRemain:comparison.changed>0,
    warning:'Declared workflow completeness only. No authenticated approval, publication, cleanup or remediation is performed.'};
}
