function instant(value) {
  if (typeof value!=='string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value)) throw new Error('Use UTC ISO timestamps with milliseconds');
  const time=Date.parse(value);
  if (!Number.isFinite(time) || new Date(time).toISOString()!==value) throw new Error('Invalid timestamp');
  return time;
}
/** Assess declared due dates using an explicit observation clock. */
export function assessActionDeadlines(ownership, input) {
  if (input===undefined) return {status:'deadline_policy_missing',tasks:ownership.tasks.map(task=>({blocker:task.blocker,status:'unscheduled'}))};
  const now=instant(input?.asOf);
  if (!Array.isArray(input.deadlines) || input.deadlines.length>ownership.tasks.length) throw new Error('Invalid deadlines');
  const expected=new Set(ownership.tasks.filter(task=>task.assignment).map(task=>task.blocker));
  const mapped=new Map();
  for (const item of input.deadlines) {
    if (!item || !expected.has(item.blocker) || mapped.has(item.blocker)) throw new Error('Unique assigned current blocker required');
    mapped.set(item.blocker,{dueAt:item.dueAt,time:instant(item.dueAt)});
  }
  const tasks=ownership.tasks.map(task=>{const deadline=mapped.get(task.blocker);return {blocker:task.blocker,owner:task.assignment?.owner??null,dueAt:deadline?.dueAt??null,
    status:!task.assignment?'unassigned':!deadline?'unscheduled':now>=deadline.time?'overdue':'scheduled'};});
  return {asOf:input.asOf,tasks,overdue:tasks.filter(task=>task.status==='overdue').length,
    status:tasks.some(task=>task.status!=='scheduled')?'deadline_followup_required':'current_deadlines',
    warning:'Declared deadlines and observation clock only. No reminders, task completion or state changes.'};
}
