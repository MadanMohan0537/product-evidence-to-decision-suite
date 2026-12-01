import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareVerificationDownload as prepare} from '../src/download.js';
import {verifySavedBrief} from '../../roadmap_brief_verifier/src/verifier.js';
test('download round trips directly into Project 78',async()=>{
 const file=await prepare({content:'Review\n"é"'});assert.equal(file.filename,'saved-brief-verification.json');assert.equal((await verifySavedBrief(JSON.parse(file.content))).matches,true);
});
test('rejects JSON escaping expansion beyond upload limit',async()=>await assert.rejects(()=>prepare({content:'\n'.repeat(1_100_000)})));
test('does not include API credentials or unrelated export metadata',async()=>{
 const file=await prepare({content:'abc',token:'not-exported'});assert.deepEqual(Object.keys(JSON.parse(file.content)),['content','expectedDigest']);
});
test('is deterministic and leaves source unchanged',async()=>{
 const input={content:'abc'};assert.deepEqual(await prepare(input),await prepare(input));assert.deepEqual(input,{content:'abc'});
});
