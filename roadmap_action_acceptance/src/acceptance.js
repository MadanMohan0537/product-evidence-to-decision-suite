/** Assess declared acceptance of current responsibility, not task completion. */
export function assessActionAcceptance(ownership, receipts = []) {
  if (!Array.isArray(receipts) || receipts.length>ownership.tasks.length) throw new Error('Invalid action receipts');
  const expected=new Map(ownership.tasks.map(task=>[task.blocker,task.assignment]));
  const received=new Map();
  for (const receipt of receipts) {
    const assignment=expected.get(receipt?.blocker);
    if (!assignment || received.has(receipt.blocker) || receipt.owner!==assignment.owner || receipt.ticket!==assignment.ticket ||
        typeof receipt.reference!=='string' || !receipt.reference.trim() || receipt.reference.length>500) throw new Error('Receipt must match a unique current assignment with reference');
    received.set(receipt.blocker,receipt.reference.trim());
  }
  const tasks=ownership.tasks.map(task=>({blocker:task.blocker,assignment:task.assignment,
    status:!task.assignment?'unassigned':received.has(task.blocker)?'acceptance_declared':'acceptance_pending',reference:received.get(task.blocker)??null}));
  return {tasks,pending:tasks.filter(task=>task.status!=='acceptance_declared').length,
    warning:'Manual acceptance assertion only, not authenticated identity, delivery, completion or remediation.'};
}
