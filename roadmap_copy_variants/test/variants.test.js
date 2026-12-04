import test from 'node:test';
import assert from 'node:assert/strict';
import {groupCopyVariants as group} from '../src/variants.js';
test('groups duplicate content while retaining every copy label',()=>{
 const result=group({copies:[{id:'a',digest:'one',matches:true},{id:'b',digest:'one',matches:true},{id:'c',digest:'two',matches:false}]});assert.equal(result.distinctVariants,2);assert.equal(result.duplicateCopies,1);assert.deepEqual(result.variants[0].copyIds,['a','b']);
});
test('does not select a divergent majority as authoritative',()=>{
 const result=group({copies:[{id:'a',digest:'changed',matches:false},{id:'b',digest:'changed',matches:false},{id:'c',digest:'trusted',matches:true}]});assert.equal(result.variants[0].matchesAnchor,false);assert.equal(result.variants[1].matchesAnchor,true);
});
test('empty report has no variants',()=>assert.equal(group({copies:[]}).distinctVariants,0));
test('retains stable input order and leaves source unchanged',()=>{
 const source={copies:[{id:'z',digest:'two',matches:false},{id:'a',digest:'one',matches:true}]};const before=JSON.stringify(source);assert.equal(group(source).variants[0].digest,'two');assert.equal(JSON.stringify(source),before);
});
