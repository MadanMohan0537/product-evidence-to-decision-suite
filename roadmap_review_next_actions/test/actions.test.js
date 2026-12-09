import test from 'node:test';
import assert from 'node:assert/strict';
import {planReviewNextActions as plan} from '../src/actions.js';
test('maps all missing gates to explicit ordered steps',()=>{const result=plan({blockers:['no_anchor_matching_copy','matching_selection_required','prepared_handoff_required','recipient_receipt_required']});assert.equal(result.tasks.length,4);assert.equal(result.tasks[0].step,'verify_source');assert.equal(result.tasks[3].order,4);});
test('complete declarations retain divergent-copy notice',()=>{const result=plan({blockers:[],divergentCopiesRemain:true});assert.equal(result.status,'no_missing_review_steps');assert.ok(result.divergentCopyNotice);});
test('unknown blockers fail closed',()=>assert.throws(()=>plan({blockers:['approve_everything']})));
test('does not mutate readiness',()=>{const source={blockers:['recipient_receipt_required']};const before=JSON.stringify(source);plan(source);assert.equal(JSON.stringify(source),before);});
