import test from 'node:test';
import assert from 'node:assert/strict';
import {assessHandoffReceipt as assess} from '../src/receipt.js';
const handoff={record:{copyId:'a',digest:'a'.repeat(64)}};
const receipt={...handoff.record,recipient:'Ops',reference:'ACK-1'};
test('unavailable and pending handoffs remain distinct',()=>{assert.equal(assess({record:null}).status,'handoff_unavailable');assert.equal(assess(handoff).status,'receipt_pending');});
test('records matching declaration without mutating source',()=>{const before=JSON.stringify(receipt);assert.equal(assess(handoff,receipt).status,'receipt_recorded');assert.equal(JSON.stringify(receipt),before);});
test('rejects mismatched content identity and blank receipt labels',()=>{for(const patch of [{copyId:'b'},{digest:'b'.repeat(64)},{recipient:''},{reference:''}])assert.throws(()=>assess(handoff,{...receipt,...patch}));});
test('cannot acknowledge withheld handoff',()=>assert.throws(()=>assess({record:null},receipt)));
