import test from 'node:test';
import assert from 'node:assert/strict';
import {assessActionAcceptance as assess} from '../src/acceptance.js';
const ownership={tasks:[{blocker:'a',assignment:{owner:'Ops',ticket:'T'}}]};
const receipt={blocker:'a',owner:'Ops',ticket:'T',reference:'ACK-1'};
test('missing acceptance remains pending',()=>assert.equal(assess(ownership).pending,1));
test('matching receipt records acceptance without mutation',()=>{assert.equal(assess(ownership,[receipt]).pending,0);assert.equal(ownership.tasks[0].status,undefined);});
test('rejects stale or mismatched assignment and blank reference',()=>{for(const patch of [{blocker:'x'},{owner:'Other'},{ticket:'Other'},{reference:''}])assert.throws(()=>assess(ownership,[{...receipt,...patch}]));assert.throws(()=>assess(ownership,[receipt,receipt]));});
test('unassigned work cannot accept receipts',()=>{assert.equal(assess({tasks:[{blocker:'a',assignment:null}]}).tasks[0].status,'unassigned');assert.throws(()=>assess({tasks:[{blocker:'a',assignment:null}]},[receipt]));});
