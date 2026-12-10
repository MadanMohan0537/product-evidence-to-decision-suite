import test from 'node:test';
import assert from 'node:assert/strict';
import {assignReviewActions as assign} from '../src/ownership.js';
const plan={tasks:[{blocker:'recipient_receipt_required',order:1}]};
const item={blocker:'recipient_receipt_required',owner:'Ops',ticket:'T-1'};
test('missing responsibility remains visible',()=>assert.equal(assign(plan).unassigned,1));
test('binds responsibility and retains order without mutation',()=>{const result=assign(plan,[item]);assert.equal(result.status,'action_ownership_declared');assert.equal(result.tasks[0].order,1);assert.equal(plan.tasks[0].assignment,undefined);});
test('rejects unknown, duplicate or blank assignments',()=>{for(const patch of [{blocker:'resolved'},{owner:''},{ticket:''}])assert.throws(()=>assign(plan,[{...item,...patch}]));assert.throws(()=>assign(plan,[item,item]));});
test('empty plan does not demand assignments',()=>assert.equal(assign({tasks:[]}).status,'no_missing_steps'));
