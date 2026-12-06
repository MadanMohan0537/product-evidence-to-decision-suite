import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareCopyHandoff as prepare} from '../src/handoff.js';
const selection={status:'matching_copy_selected',selected:{copyId:'a',digest:'a'.repeat(64),matchesAnchor:true,reviewer:'Ops',rationale:'Matches retained anchor'}};
test('withholds pending and mismatched choices',()=>{for(const status of ['selection_pending','selection_blocked_mismatch'])assert.equal(prepare({status}).record,null);});
test('prepares explicit minimal metadata without source content',()=>{const result=prepare(selection);assert.equal(result.record.copyId,'a');assert.equal(result.record.schemaVersion,'1.0');assert.equal(Object.hasOwn(result.record,'content'),false);});
test('rejects inconsistent matching selection',()=>assert.throws(()=>prepare({...selection,selected:{...selection.selected,matchesAnchor:false}})));
test('does not mutate input',()=>{const before=JSON.stringify(selection);prepare(selection);assert.equal(JSON.stringify(selection),before);});
