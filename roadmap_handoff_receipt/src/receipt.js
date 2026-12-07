/** Assess declared receipt against a recomputed prepared handoff. */
export function assessHandoffReceipt(handoff, receipt) {
  if (!handoff.record) {
    if (receipt !== undefined) throw new Error('Receipt requires a prepared matching-copy handoff');
    return {status:'handoff_unavailable',receipt:null};
  }
  if (receipt === undefined) return {status:'receipt_pending',receipt:null};
  const label = value => typeof value==='string' && Boolean(value.trim()) && value.length<=500;
  if (!receipt || receipt.copyId!==handoff.record.copyId || receipt.digest!==handoff.record.digest ||
      !label(receipt.recipient) || !label(receipt.reference)) throw new Error('Receipt must match copy and digest with recipient and reference');
  return {status:'receipt_recorded',receipt:{copyId:receipt.copyId,digest:receipt.digest,
    recipient:receipt.recipient.trim(),reference:receipt.reference.trim()},
    warning:'Manual receipt assertion, not verified delivery, identity, approval or remediation.'};
}
