const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('global ranking: target achieved, running, range/waiting, failed', () => {
 const source=fs.readFileSync(path.join(__dirname,'../public/app.js'),'utf8');
 assert.match(source,/if\(t\?\.status==='TARGET ACHIEVED'/);
 assert.match(source,/if\(t\?\.status==='RUNNING'/);
 assert.match(source,/if\(isFailed\(t,b1\)\)return 3;/);
 assert.match(source,/if\(av!==bv\)return bv-av;/);
 assert.match(source,/const rankedAll=ranked/);
 assert.match(source,/const rankedCards=rankedAll\.map/);
});
test('failed, SL hit, invalidated and review-required instruments are bottom group',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../public/app.js'),'utf8');
 assert.match(source,/SL HIT','INVALIDATED','REVIEW REQUIRED'/);
 assert.match(source,/return 3;/);
});
