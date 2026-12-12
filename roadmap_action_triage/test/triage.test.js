import test from 'node:test';
import assert from 'node:assert/strict';
import {triageActionTiming as triage} from '../src/triage.js';
test('orders overdue, unassigned, unscheduled then scheduled work',()=>{const result=triage({tasks:['scheduled','unscheduled','unassigned','overdue'].map(status=>({blocker:status,status}))});assert.equal(result.queue[0].status,'overdue');assert.equal(result.attentionRequired,3);});
test('missing timing policy stays explicit',()=>assert.equal(triage({status:'deadline_policy_missing',tasks:[]}).timingPolicyMissing,true));
test('unknown states fail closed',()=>assert.throws(()=>triage({tasks:[{status:'done'}]})));
test('stable blocker ties do not mutate input',()=>{const report={tasks:[{blocker:'z',status:'overdue'},{blocker:'a',status:'overdue'}]};const before=JSON.stringify(report);assert.equal(triage(report).queue[0].blocker,'a');assert.equal(JSON.stringify(report),before);});
