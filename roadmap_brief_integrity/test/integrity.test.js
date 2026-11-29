import test from 'node:test';
import assert from 'node:assert/strict';
import {fingerprintBrief as hash,verifyBrief as verify} from '../src/integrity.js';
test('matches known SHA-256 UTF-8 vector',async()=>assert.equal((await hash({content:'abc'})).digest,'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'));
test('detects content edits and line-ending changes',async()=>{
 const digest=(await hash({content:'text\n'})).digest;assert.equal((await verify({content:'text\n'},digest)).matches,true);assert.equal((await verify({content:'text\r\n'},digest)).matches,false);
});
test('counts UTF-8 bytes and leaves export unchanged',async()=>{
 const exported={content:'é'};assert.equal((await hash(exported)).bytes,2);assert.equal(exported.content,'é');
});
test('rejects invalid input and unbounded content',async()=>{
 await assert.rejects(()=>hash({}));await assert.rejects(()=>hash({content:'x'.repeat(2_000_001)}));await assert.rejects(()=>verify({content:'x'},'bad'));
});
