/** Prepare minimal handoff metadata only after a recomputed matching choice. */
export function prepareCopyHandoff(selection) {
  if (selection.status !== 'matching_copy_selected') return {status:'handoff_withheld',record:null};
  const selected = selection.selected;
  if (!selected?.matchesAnchor || typeof selected.digest !== 'string' || !/^[a-f0-9]{64}$/.test(selected.digest)) throw new Error('Matching selection digest required');
  return {status:'handoff_prepared',record:{schemaVersion:'1.0',copyId:selected.copyId,
    digest:selected.digest,reviewer:selected.reviewer,rationale:selected.rationale},
    warning:'Portable declared review metadata, not a signature, persistent approval or publication.'};
}
