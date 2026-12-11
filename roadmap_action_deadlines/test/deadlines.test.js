import test from 'node:test';
import assert from 'node:assert/strict';
import {assessActionDeadlines as assess} from '../src/deadlines.js';
const ownership={tasks:[{blocker:'a',assignment:{owner:'Ops'}}]};
const input={asOf:'2027-01-02T00:00:00.000Z',deadlines:[{blocker:'a',dueAt:'2027-01-02T00:00:00.000Z'}]};
test('deadline boundary is overdue',()=>assert.equal(assess(ownership,input).overdue,1));
test('missing policy and dates stay visible',()=>{assert.equal(assess(ownership).status,'deadline_policy_missing');assert.equal(assess(ownership,{...input,deadlines:[]}).tasks[0].status,'unscheduled');});
test('rejects unknown, duplicate and unassigned deadlines',()=>{assert.throws(()=>assess(ownership,{...input,deadlines:[{...input.deadlines[0],blocker:'b'}]}));assert.throws(()=>assess(ownership,{...input,deadlines:[...input.deadlines,...input.deadlines]}));assert.throws(()=>assess({tasks:[{blocker:'a'}]},input));});
test('rejects impossible timestamps without mutating input',()=>{assert.throws(()=>assess(ownership,{...input,asOf:'2027-02-30T00:00:00.000Z'}));const before=JSON.stringify(input);assess(ownership,input);assert.equal(JSON.stringify(input),before);});
