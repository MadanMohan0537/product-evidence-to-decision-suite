/** Turn recomputed timing gaps into a stable human follow-up queue. */
export function triageActionTiming(report) {
  const rank={overdue:1,unassigned:2,unscheduled:3,scheduled:4};
  const action={overdue:'Review the missed due date with the declared owner.',unassigned:'Identify an accountable owner before setting a due date.',unscheduled:'Declare a due date for this missing step.',scheduled:'Monitor against the declared due date.'};
  const queue=report.tasks.map(task=>{
    if (!Object.hasOwn(rank,task.status)) throw new Error('Unknown deadline state');
    return {...task,priority:rank[task.status],nextAction:action[task.status]};
  }).sort((a,b)=>a.priority-b.priority || (a.blocker<b.blocker?-1:a.blocker>b.blocker?1:0));
  return {queue,attentionRequired:queue.filter(task=>task.status!=='scheduled').length,
    timingPolicyMissing:report.status==='deadline_policy_missing',
    warning:'Human triage only. Priority is an explicit workflow policy, not business severity or automated escalation.'};
}
