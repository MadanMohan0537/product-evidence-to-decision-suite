/** Bind declared responsibility to current missing steps, not completed gates. */
export function assignReviewActions(plan, assignments = []) {
  if (!Array.isArray(assignments) || assignments.length > plan.tasks.length) throw new Error('Invalid action assignments');
  const expected = new Set(plan.tasks.map(task=>task.blocker));
  const mapped = new Map();
  const label = value => typeof value==='string' && Boolean(value.trim()) && value.length<=120;
  for (const item of assignments) {
    if (!item || !expected.has(item.blocker) || mapped.has(item.blocker) || !label(item.owner) || !label(item.ticket)) throw new Error('Unique current blocker, owner and ticket required');
    mapped.set(item.blocker,{owner:item.owner.trim(),ticket:item.ticket.trim()});
  }
  const tasks = plan.tasks.map(task=>({...task,assignment:mapped.get(task.blocker) ?? null}));
  const unassigned = tasks.filter(task=>!task.assignment).length;
  return {tasks,unassigned,status:!tasks.length?'no_missing_steps':unassigned?'action_ownership_incomplete':'action_ownership_declared',
    warning:'Manual responsibility labels only. No task, ticket or workflow state is changed.'};
}
