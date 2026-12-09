const actions = {
  no_anchor_matching_copy:{step:'verify_source',action:'Obtain the intended copy and independently confirm the expected checksum.'},
  matching_selection_required:{step:'review_selection',action:'Declare a reviewer choice only after a copy matches the retained checksum.'},
  prepared_handoff_required:{step:'prepare_handoff',action:'Recompute handoff metadata from a matching reviewer selection.'},
  recipient_receipt_required:{step:'confirm_receipt',action:'Obtain an explicit recipient receipt for the prepared copy ID and digest.'},
};

/** Translate recomputed blockers into explicit human tasks, not automated fixes. */
export function planReviewNextActions(readiness) {
  const tasks = readiness.blockers.map((blocker,index) => {
    if (!Object.hasOwn(actions,blocker)) throw new Error('Unknown readiness blocker');
    return {order:index+1,blocker,...actions[blocker]};
  });
  return {status:tasks.length?'human_followup_required':'no_missing_review_steps',tasks,
    divergentCopyNotice:readiness.divergentCopiesRemain?'Divergent copies remain; no cleanup has been authorized.':null,
    warning:'Suggested next steps only. No checksum, choice, handoff, receipt or copy is changed.'};
}
