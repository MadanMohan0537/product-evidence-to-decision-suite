/** Group already-hashed copies without selecting a canonical or latest version. */
export function groupCopyVariants(report) {
  const groups = new Map();
  for (const copy of report.copies) {
    if (!groups.has(copy.digest)) groups.set(copy.digest,{digest:copy.digest,matchesAnchor:copy.matches,copyIds:[]});
    groups.get(copy.digest).copyIds.push(copy.id);
  }
  const variants = [...groups.values()].map(group=>({...group,count:group.copyIds.length}));
  return {variants,distinctVariants:variants.length,
    duplicateCopies:report.copies.length-variants.length,
    warning:'Identical hashes group exact content only. Majority, chronology, authority and semantic equivalence are not inferred.'};
}
