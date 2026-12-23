// Run from the checkout with node examples/compare-lip.mjs P 17 cut R
import assert from 'node:assert/strict';
import {options,simulate} from '../dist/soft-physics.js';
import {locate,presets,recipe,spin} from '../dist/studio-inputs.js';
import {landingCall} from '../dist/boundary.js';

const [host='P',degrees='17',id='cut',hand='R']=process.argv.slice(2);
const angle=Number(degrees);
assert(['P','T'].includes(host),'Choose P for Premier Spike or T for TITAN.');
assert(/^\d+$/.test(degrees)&&(angle<=17||[22,27,32].includes(angle)),'Use a whole degree from 0 to 17, or 22, 27 or 32.');
assert(Object.hasOwn(presets,id),'Choose a preset from '+Object.keys(presets).join(', '));
assert(['R','L'].includes(hand),'Choose R or L for the striking hand.');
const swing=recipe(id,options(host));
// Solve placement once. Both trials use the same hand motion and starting point.
const q=locate({...swing,hand,angle});
const rows=[];
let release;
for(const withLip of [false,true]){
  const result=simulate({...q,withLip},false);
  const {handExit,entry,stats,flight,range}=result;
  assert(handExit&&entry&&entry.time>handExit.time,'Check the hand release and net contact.');
  assert(flight&&range>0,'The solver did not resolve the first landing.');
  assert(result.impulseError<1e-9&&result.angularError<1e-10,'Check impulse residuals.');
  release??=handExit;
  assert.deepEqual(handExit,release,'The two runs must start with the same release.');
  const rpm=spin(handExit);
  if(!withLip){
    console.log(`Release speed ${handExit.speed.toFixed(2)} m/s`);
    console.log(`Spin in rpm   top ${Math.round(rpm.top)}   side ${Math.round(rpm.side)}   twist ${Math.round(rpm.twist)}`);
  }
  const lip=stats.find(s=>s.name==='lip');
  if(!withLip)assert.equal(lip.impulse,0);
  rows.push({
    set:host,shot:id,hand,trial:withLip?`${angle}° lip`:'Bare rim',
    release_rpm:Math.round(rpm.total),
    lip_peak_N:lip.peak.toFixed(1),
    apex_m:flight.apex.toFixed(3),
    landing_m:flight.range.toFixed(3),
    rally:landingCall(range).status
  });
}
console.table(rows);
