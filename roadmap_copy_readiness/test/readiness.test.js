import test from 'node:test';
import assert from 'node:assert/strict';
import {assessCopyReadiness as assess} from '../src/readiness.js';
test('lists all missing gates',()=>assert.equal(assess({matching:0,changed:2},{},{},{}).blockers.length,4));
test('complete declared workflow retains divergent-copy warning',()=>{
 const result=assess({matching:1,changed:2},{status:'matching_copy_selected'},{status:'handoff_prepared'},{status:'receipt_recorded'});assert.equal(result.status,'declared_review_complete');assert.equal(result.divergentCopiesRemain,true);
});
test('receipt cannot mask missing selection',()=>assert.ok(assess({matching:1,changed:0},{status:'selection_pending'},{status:'handoff_prepared'},{status:'receipt_recorded'}).blockers.includes('matching_selection_required')));
test('deterministic and read-only',()=>{
 const comparison={matching:1,changed:0};const before=JSON.stringify(comparison);assert.deepEqual(assess(comparison,{},{},{}),assess(comparison,{},{},{}));assert.equal(JSON.stringify(comparison),before);
});
