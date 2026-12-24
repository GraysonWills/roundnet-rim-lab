import {installed,isRest} from './hardware.js';
import fs from 'node:fs';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import {project} from './dist/trajectory.js';
import {OUTER_FT,INNER_FT,landingCall} from './dist/boundary.js';
assert.equal(OUTER_FT*304.8,8500);
assert(Math.abs(INNER_FT*304.8-1000)<1e-9);
assert.equal(landingCall(8.5/.3048).out,false);
assert.equal(landingCall(8.5001/.3048).out,true);
assert.equal(landingCall(27.89).out,true); // Never round the threshold to display precision.
assert.equal(landingCall(1/.3048).out,true);
assert.equal(landingCall(1.0001/.3048).out,false);
assert.equal(landingCall(32,32).out,false);
assert.equal(landingCall(32.01,32).out,true);
const files=fs.readdirSync('dist',{recursive:true}).filter(name=>fs.statSync('dist/'+name).isFile());
for(const name of files.filter(name=>name.endsWith('.html'))){
 const html=fs.readFileSync('dist/'+name,'utf8');
 const ids=Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1]);
 assert.equal(ids.length,new Set(ids).size,name);
 for(const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(ref.startsWith('https:'))continue;
   const file=ref.split(/[?#]/)[0];
   if(file&&file!=='./')assert(files.includes(file),name+' links to '+ref);
 }
}
for(const filename of files){
 const file=fs.readFileSync('dist/'+filename);
 for(const needle of ['/Users/','@gmail.com','127.0.0.1','PRIVATE KEY'])assert(!file.includes(needle),filename);
}
const mesh=JSON.parse(zlib.gunzipSync(fs.readFileSync('dist/solids.bin')));
assert.equal(Object.keys(mesh).length,27);
const t03=JSON.parse(zlib.gunzipSync(fs.readFileSync('dist/titan.bin')));
assert.equal(Object.keys(t03).length,12);
const p03=JSON.parse(zlib.gunzipSync(fs.readFileSync('dist/premier.bin')));
assert.equal(Object.keys(p03).length,9);
assert(p03.CarrierP&&p03.PremierJaw);
const all={...mesh,...t03,...p03};
for(const host of ['P','T'])for(const lock of ['pin','screw']){
 const ids=Object.keys(all).filter(id=>installed(id,host,lock));
 assert.equal(ids.filter(isRest).length,0);
 const t=host==='T',prefix=t?'Titan':'Premier';
 assert(ids.includes('Carrier'+host));
 assert.equal(ids.filter(id=>id.startsWith('Carrier')).length,1);
 assert(ids.includes(prefix+'Frame'+(lock==='screw'?'_M4':'')));
 assert.equal(ids.filter(id=>id.includes('Frame')).length,1);
 assert.equal(ids.filter(id=>id.includes('RootNut')).length,2);
 for(const j of [0,1])assert(ids.includes(prefix+'RootNut'+j));
 for(const k of ['TitanBolts','TitanJaw','TitanNuts','TitanPads'])assert.equal(ids.includes(k),t);
 for(const k of ['PremierBolts','PremierJaw','PremierNuts','PremierPads'])assert.equal(ids.includes(k),!t);
 for(const k of ['Knob','IndexBolt','IndexInsert'])assert.equal(ids.includes(k),lock==='screw');
 for(const k of ['Liner','Lock'])assert.equal(ids.includes(k),lock==='pin');
}
for(const [k,[v,f]] of Object.entries(all)){
 assert.ok(f.length%3===0&&f.length&&v.length%3===0&&v.every(Number.isFinite),k);
 assert.ok(f.every(t=>t>=0&&t<v.length/3),k);
}
const data=JSON.parse(fs.readFileSync('dist/shots.json'));
const cases=Object.entries(data.axes).reduce((a,[key,choices])=>a.flatMap(s=>choices.map(v=>({...s,[key]:v}))),[{}]);
assert.equal(cases.length,4860);
for(const drag of [true,false]){
 let n=0,small=0,m=0,long=0,short=0;
 for (const item of cases){
  const shot=project(data,{...item,drag});
  for(const p of [shot.free,shot.ramp]){
    assert(p.time>0&&p.range>0&&p.apex>0);
    assert.equal(p.path.at(-1)[3],0);
    assert.equal(p.range,Math.hypot(p.x,p.y));
    assert(p.path.every((row,i)=>row.every(Number.isFinite)&&(!i||p.path[i-1][0]<=row[0])));
  }
  if(landingCall(shot.ramp.range).out){
    if(shot.ramp.range<=INNER_FT)short++;else long++;
  }
  n+=shot.ramp.range>32;small+=shot.ramp.range>16;m=Math.max(m,shot.ramp.range)
 }
 assert.deepEqual([long,short],drag?[8,9]:[154,9]);
 assert.deepEqual([n,small,m.toFixed(2)],drag?[0,1053,'28.57']:[23,1128,'33.39']);
}
console.log('Checked 27 original, 12 TITAN and 9 Premier meshes, hardware selection, 4,860 launches with two drag modes, local assets and privacy.');

import {makeReplay,sample} from './dist/replay.js';
const spin=JSON.parse(fs.readFileSync('dist/spin.json'));
assert.equal(spin.length,cases.length);
let count=0;
for(const item of cases){
 const shot=project(data,item),f=makeReplay(data,shot,item,spin);
 const {begin,touch,bottom,enter,leave,end}=f;
 assert(begin<touch&&touch<bottom&&bottom<0&&enter>0&&enter<leave&&leave<end);
 assert.equal(f.time(0),begin);assert.equal(f.time(1),end);
 for(const frac of [0,.1,.18,.25,.4,.47,.6,.9,1]){
   const t=f.time(frac);
   assert(Math.abs(f.cursor(t)-frac)<1e-8);
   assert(Number.isFinite(f.rotation(t,true))&&Number.isFinite(f.rotation(t,false)));
 }
 for(const t of [touch,bottom]){
   const [,x,y,z]=sample(f.paths.ramp.path,t);
   assert(Math.hypot(x,y)*.3048<.4572);
   assert(Math.abs(z*.3048-(data.rim-(t===touch?0:.045)))<1e-9);
 }
 for(const name of ['ramp','free']){
   const path=f.paths[name].path;
   assert.deepEqual(path.at(-1),shot[name].path.at(-1));
   assert.deepEqual(sample(path,0),shot[name].path[0]);
   assert(path.every((p,i)=>p.every(Number.isFinite)&&(!i||p[0]>path[i-1][0])));
 }
 if(shot.hit){
   count++;
   const rates=spin[shot.index];
   assert.equal(rates.length,9);assert(rates.every(Number.isFinite));
   assert(Math.abs(rates[0]-Math.hypot(...shot.start.slice(4,6))*item.spin/data.radius)<.000501);
   assert(Math.abs(f.rotation(enter,true)-f.rotation(enter,false))<1e-8);
 } else {
   assert.equal(spin[shot.index],null);
   assert.equal(f.paths.ramp,f.paths.free);
 }
}
assert.equal(count,3303);
const roll=project(data,{speed:4,pitch:-6,spin:1});
assert.equal(roll.ramp.range.toFixed(2),'6.99');
assert.equal(roll.free.range.toFixed(2),'3.74');
assert(roll.rollPct>94&&roll.rollPct<95);
console.log('Checked shared net strike, playback timing, modeled spin and preserved landings on all 4,860 replays.');
