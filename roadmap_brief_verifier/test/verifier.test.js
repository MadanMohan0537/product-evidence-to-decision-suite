import test from 'node:test';
import assert from 'node:assert/strict';
import {verifySavedBrief as verify} from '../src/verifier.js';
const expectedDigest='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
test('accepts an exact saved copy',async()=>assert.equal((await verify({content:'abc',expectedDigest})).status,'content_matches'));
test('reports edits without throwing',async()=>assert.equal((await verify({content:'abcd',expectedDigest})).status,'content_changed'));
test('rejects missing content and malformed checksums',async()=>{
 await assert.rejects(()=>verify({expectedDigest}));await assert.rejects(()=>verify({content:'abc',expectedDigest:'bad'}));
});
test('retains deterministic read-only behavior',async()=>{
 const input={content:'abc',expectedDigest};const before=JSON.stringify(input);assert.deepEqual(await verify(input),await verify(input));assert.equal(JSON.stringify(input),before);
});
