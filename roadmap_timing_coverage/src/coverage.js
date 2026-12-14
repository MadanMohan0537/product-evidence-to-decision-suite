/** Report timing coverage without treating absent policy as successful timing. */
export function summarizeTimingCoverage(triage) {
  const counts={overdue:0,unassigned:0,unscheduled:0,scheduled:0};
  for (const row of triage.queue) {
    if (!Object.hasOwn(counts,row.status)) throw new Error('Unknown timing status');
    counts[row.status]++;
  }
  const total=triage.queue.length;
  const dated=counts.overdue+counts.scheduled;
  return {counts,total,dated,timingPolicyMissing:triage.timingPolicyMissing,
    deadlineCoverage:total && !triage.timingPolicyMissing ? dated/total : null,
    overdueShareOfDated:dated && !triage.timingPolicyMissing ? counts.overdue/dated : null,
    warning:'Snapshot timing coverage, not task completion, effort, capacity or remediation.'};
}
