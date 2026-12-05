import test from 'node:test';
import assert from 'node:assert/strict';
import {assessCopySelection as assess} from '../src/selection.js';
const report={copies:[{id:'a',digest:'one',matches:true},{id:'b',digest:'two',matches:false}]};
const choice={copyId:'a',reviewer:'Ops',rationale:'Matches retained checksum'};
test('missing choice stays pending',()=>assert.equal(assess(report).status,'selection_pending'));
test('accepts explicit matching copy without mutation',()=>{const before=JSON.stringify(report);assert.equal(assess(report,choice).status,'matching_copy_selected');assert.equal(JSON.stringify(report),before);});
test('mismatched selection is blocked regardless of rationale',()=>assert.equal(assess(report,{...choice,copyId:'b'}).status,'selection_blocked_mismatch'));
test('rejects unknown copy and missing review fields',()=>{for(const patch of [{copyId:'x'},{reviewer:''},{rationale:''}])assert.throws(()=>assess(report,{...choice,...patch}));});
