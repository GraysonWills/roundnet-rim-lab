import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {solverVersion} from './examples/cache-comparisons.mjs';
import {serveSetup,stances,names} from './dist/approach.js';
import {alternatives,evaluate,rank} from './dist/compare.js';
import {kinematics} from './dist/movement.js';
import {strike} from './dist/soft-geometry.js';
import {properties} from './dist/soft-physics.js';
const {version,sets}=JSON.parse(readFileSync('dist/comparisons.json'));
assert.equal(version,solverVersion(),'Regenerate cached comparison summaries after model changes.');
let count=0;
for(const [name,rows] of Object.entries(sets)){
 const ref=alternatives(rows[0].c);
 assert.equal(rows.length,ref.length);
 for(const [i,{index,c,result}] of rows.entries()){
   assert.equal(index,i);
   assert.equal(name,c.set+c.ballId+c.hand+'-'+c.serve);
   assert.deepEqual(c,ref[i]);
   count++;
   if(result.reasons.length){assert.equal(result.score,null);continue}
   assert.ok(result.exit.peak<=1.4&&result.reach<=2&&result.bend<=90);
   assert.ok([result.load,result.exit.turn,result.score,result.rangeRatio].every(Number.isFinite));
 }
 const kept=rank(rows);
 assert.ok(kept.length);
 assert.ok(kept.every(({result:r},i)=>!i||kept[i-1].result.score>=r.score));
 for(const goal of ['turn','effort','pace','short']){
   const picked=rank(rows,goal)[0];
   assert.ok(!picked.result.reasons.length);
 }
}
const first=sets['PTR-cut'][0].c;
for(const kind of Object.keys(names)){
 const c={...first,serve:kind};
 const base=serveSetup({...c,stance:kind==='dooley'?'same':'classic'});
 const heavier=serveSetup({...c,mass:105});
 assert.deepEqual(base.q,heavier.q);
 const longer=serveSetup({...c,spanDelta:5});
 assert.ok(longer.q.carrier.every(Number.isFinite)&&longer.aim);
 const {s,q}=base;
 assert.deepEqual(kinematics(s,q).at(.013).striking,'right');
 for(const stance in stances){
   const state=serveSetup({...c,stance});
   const actual=kinematics(state.s,state.q).at(.013);
   assert.equal(actual.stance,kind==='dooley'?'same':stance);
   if(!state.q.carrier)continue;
   // World-space change of shoulder speed must reach the contact solver
   // without moving the palm away from the planned point of contact.
   const {R}=properties(q),pose=x=>strike(x,R).pose(.013);
   const before=pose({...state.q,carrier:null}),after=pose(state.q);
   assert.deepEqual(before.center,after.center);
   for(let i=0;i<3;i++)assert.ok(Math.abs(after.velocity[i]-before.velocity[i]-state.q.carrier[i])<1e-9);
 }
}
const fresh=rank(sets['PTR-dooley'])[0],result=evaluate(fresh.c);
assert.ok(!result.reasons.length);
assert.ok(Math.abs(fresh.result.score-result.score)<1e-6,'Check cached reach, loads and handoff');
console.log(count,'compared serves checked, fresh same-side roll and player input tests passed.');
