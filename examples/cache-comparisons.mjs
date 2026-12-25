// Build the reference comparison summaries after running compare-swings.mjs.
// node examples/cache-comparisons.mjs "output/PP-" "output/PT-"
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {alternatives,rank} from '../dist/compare.js';
import {names} from '../dist/approach.js';

export function solverVersion(){
 const hash=createHash('sha256');
 for(const file of ['compare','approach','movement','body-pose','body-loads','serve','feed','hand-pads','soft-geometry','soft-physics','air','ball-specs','net-specs','studio-inputs','sections','mounts','impact','grip'].sort()){
   hash.update(readFileSync('dist/'+file+'.js'));
 }
 return hash.digest('hex').slice(0,16);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const sets={};
 for(const prefix of process.argv.slice(2)){
   for(const name in names){
     const rows=readFileSync(prefix+name+'.log','utf8').trim().split('\n').map(x=>JSON.parse(x));
     const c=rows[0].c,ref=alternatives(c);
     assert.equal(c.serve,name);
     assert.equal(rows.length,ref.length);
     for(const [i,row] of rows.entries()){
       assert.deepEqual(row.c,ref[i]);assert.equal(i,row.index);
       assert.ok(row.result.reasons.length||Number.isFinite(row.result.score));
     }
     assert.ok(rank(rows).length);
     const key=c.set+c.ballId+c.hand+'-'+name;
     assert.ok(!sets[key]);sets[key]=rows;
     console.log(key,rows.length,'best trial',rank(rows)[0].index);
   }
 }
 assert.ok(Object.keys(sets).length);
 writeFileSync('dist/comparisons.json',JSON.stringify({version:solverVersion(),sets})+'\n');
}
