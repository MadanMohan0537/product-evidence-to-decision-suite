import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeTimingCoverage as summarize} from '../src/coverage.js';
test('keeps undated work in coverage denominator',()=>{const result=summarize({queue:['overdue','scheduled','unscheduled','unassigned'].map(status=>({status}))});assert.equal(result.deadlineCoverage,.5);assert.equal(result.overdueShareOfDated,.5);});
test('empty denominators are undefined',()=>{const result=summarize({queue:[]});assert.equal(result.deadlineCoverage,null);assert.equal(result.overdueShareOfDated,null);});
test('missing policy prevents authoritative ratios',()=>assert.equal(summarize({timingPolicyMissing:true,queue:[{status:'unscheduled'}]}).deadlineCoverage,null));
test('rejects unknown states without mutating source',()=>{assert.throws(()=>summarize({queue:[{status:'done'}]}));const source={queue:[{status:'overdue'}]};const before=JSON.stringify(source);summarize(source);assert.equal(JSON.stringify(source),before);});
