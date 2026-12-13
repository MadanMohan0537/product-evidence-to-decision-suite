/** Prepare owner-focused follow-up from recomputed timing triage, never notify. */
export function buildFollowupBrief(triage) {
  const owners = new Map();
  const missingOwner = [];
  for (const row of triage.queue) {
    if (row.status==='scheduled') continue;
    const task={blocker:row.blocker,status:row.status,dueAt:row.dueAt??null,nextAction:row.nextAction};
    if (!row.owner) {missingOwner.push(task);continue;}
    if (!owners.has(row.owner)) owners.set(row.owner,[]);
    owners.get(row.owner).push(task);
  }
  return {owners:[...owners].map(([owner,tasks])=>({owner,tasks})),missingOwner,
    timingPolicyMissing:triage.timingPolicyMissing,
    warning:'Meeting preparation only. No messages, tickets, assignments or deadlines are changed.'};
}
