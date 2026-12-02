import test from 'node:test';
import assert from 'node:assert/strict';
import {compareTrustedBrief as compare} from '../src/compare.js';
const digest='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
test('matches a separately supplied digest',async()=>assert.equal((await compare({content:'abc',trustedDigest:digest})).matches,true));
test('bundled checksum cannot replace missing anchor',async()=>await assert.rejects(()=>compare({content:'abc',expectedDigest:digest})));
test('ignores bundled checksum when trusted anchor disagrees',async()=>assert.equal((await compare({content:'abc',expectedDigest:digest,trustedDigest:'0'.repeat(64)})).matches,false));
test('rejects malformed anchor and leaves inputs intact',async()=>{
 await assert.rejects(()=>compare({content:'abc',trustedDigest:'bad'}));const input={content:'abc',trustedDigest:digest};const before=JSON.stringify(input);await compare(input);assert.equal(JSON.stringify(input),before);
});
