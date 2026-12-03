import test from 'node:test';
import assert from 'node:assert/strict';
import {reconcileCopies as reconcile} from '../src/reconcile.js';
const trustedDigest='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
test('distinguishes matching and divergent saved copies',async()=>{
 const result=await reconcile({trustedDigest,copies:[{id:'one',content:'abc'},{id:'two',content:'abcd'}]});assert.equal(result.status,'copies_diverged');assert.equal(result.matching,1);assert.equal(result.changed,1);
});
test('keeps distinct labels for identical copies',async()=>assert.equal((await reconcile({trustedDigest,copies:[{id:'a',content:'abc'},{id:'b',content:'abc'}]})).copies.length,2));
test('rejects duplicate IDs, empty batches and aggregate bounds',async()=>{
 await assert.rejects(()=>reconcile({trustedDigest,copies:[]}));await assert.rejects(()=>reconcile({trustedDigest,copies:[{id:'a',content:''},{id:' a ',content:''}]}));await assert.rejects(()=>reconcile({trustedDigest,copies:[{id:'a',content:'x'.repeat(1_000_001)}]}));
});
test('rejects bundled-only anchors without mutating inputs',async()=>{
 const input={trustedDigest,copies:[{id:'a',content:'abc'}]};const before=JSON.stringify(input);await reconcile(input);assert.equal(JSON.stringify(input),before);await assert.rejects(()=>reconcile({copies:input.copies,expectedDigest:trustedDigest}));
});
