import test from 'node:test';
import assert from 'node:assert/strict';
import {buildFollowupBrief as brief} from '../src/brief.js';
test('groups overdue and unscheduled rows by owner',()=>{const result=brief({queue:[{owner:'Ops',status:'overdue',blocker:'a'},{owner:'Ops',status:'unscheduled',blocker:'b'}]});assert.equal(result.owners.length,1);assert.equal(result.owners[0].tasks.length,2);});
test('does not hide missing responsibility or timing policy',()=>{const result=brief({timingPolicyMissing:true,queue:[{status:'unassigned',blocker:'a'}]});assert.equal(result.missingOwner.length,1);assert.equal(result.timingPolicyMissing,true);});
test('scheduled rows are not follow-up gaps',()=>assert.equal(brief({queue:[{owner:'Ops',status:'scheduled'}]}).owners.length,0));
test('leaves source unchanged',()=>{const source={queue:[{owner:'Ops',status:'overdue',blocker:'a'}]};const before=JSON.stringify(source);brief(source);assert.equal(JSON.stringify(source),before);});
