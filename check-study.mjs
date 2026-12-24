import fs from 'node:fs';
import assert from 'node:assert/strict';
import {compare} from './dist/loads.js';
import {trials} from './dist/impact.js';
const read=name=>{
 const [h,...lines]=fs.readFileSync('dist/'+name+'.csv','utf8').trim().split('\n');
 const keys=h.split(',');
 return lines.map(s=>Object.fromEntries(s.split(',').map((a,i)=>[keys[i],a===''?null:Number.isFinite(+a)?+a:a])));
};
const controlled=read('controlled'),soft=read('hand'),summary=read('best'),fine=read('refinement');
assert.equal(controlled.length,456);assert.equal(soft.length,1026);
assert(controlled.every(r=>r.status===r.half_status));
assert.deepEqual(controlled.filter(r=>r.best!==r.half_best).map(r=>[r.host,r.vx,r.spin,r.angle,r.best,r.half_best]),
 [['P',10,0,8,1,0],['P',10,0,9,0,1]]);
const [eight,nine]=controlled.filter(r=>r.best!==r.half_best);
assert(eight.status==='in'&&nine.status==='in');
assert(eight.apex_m>nine.apex_m&&eight.apex_m-nine.apex_m<.00001);
assert(nine.half_apex_m>eight.half_apex_m&&nine.half_apex_m-eight.half_apex_m<.00001);
const angleTable=[];
for(const host of ['P','T'])for(const vx of [6,10,14])for(const spin of [-.5,0,.5,1]){
 const subset=controlled.filter(r=>r.host===host&&r.vx===vx&&r.spin===spin);
 const [bare,...rows]=subset;
 assert.equal(bare.angle,'bare');assert.deepEqual(rows.map(r=>r.angle),Array.from({length:18},(_,j)=>j));
 const out={host,vx,spin,start_rpm:bare.entry_rpm};
 for(const p of ['','mid_','full_']){
   const rank=a=>a.filter(r=>r[p+'status']==='in').sort((u,v)=>v[p+'apex_m']-u[p+'apex_m']);
   const [w,b]=rank(rows);
   assert.equal(rows.filter(r=>r[p+'best']).length,Number(!!w));
   if(w)assert(w[p+'best']===1&&w[p+'lip_contact']&&w[p+'net_first']&&w[p+'range_m']>1&&w[p+'range_m']<=8.5);
   const label=p||'drag_';
   for(const k of ['angle','apex_m','range_m','gain_m'])out[label+k]=w?.[k==='angle'?k:p+k]??'';
   out[label+'runner_up_gap_mm']=b?1000*(w[p+'apex_m']-b[p+'apex_m']):'';
   out[label+'current_dial_deg']=rank(rows.filter(r=>r.angle===12||r.angle===17))[0]?.angle??'';
 }
 const robust=rows.filter(r=>['','mid_','full_'].every(p=>r[p+'status']==='in'));
 const floor=r=>Math.min(r.apex_m,r.mid_apex_m,r.full_apex_m);
 const upper=r=>Math.max(r.range_m,r.mid_range_m,r.full_range_m);
 robust.sort((a,b)=>floor(b)-floor(a));
 out.maximin_angle=robust[0]?.angle??'';
 out.minimum_peak_m=robust.length?floor(robust[0]):'';
 out.farthest_m=robust.length?upper(robust[0]):'';
 angleTable.push(out);
}
const csv=[Object.keys(angleTable[0]).join(','),...angleTable.map(r=>Object.values(r).join(','))].join('\n')+'\n';
if(process.argv.includes('--write'))fs.writeFileSync('dist/choices.csv',csv);
else assert.equal(fs.readFileSync('dist/choices.csv','utf8'),csv);
const limit=controlled.filter(r=>r.angle===12).flatMap(r=>[r.range_m,r.mid_range_m,r.full_range_m]);
assert(Math.min(...limit)>1&&Math.max(...limit)<=8.5);
assert.equal(summary.length,54);assert.equal(summary.filter(r=>r.best_deg===17).length,43);
assert.deepEqual(summary.filter(r=>r.detent===null).map(r=>[r.host,r.compound,r.speed,r.brush]),[['P','tpe',4.3,-.5]]);
assert.equal(summary.filter(r=>r.detent===17).length,51);
assert.deepEqual(summary.filter(r=>r.detent===12).map(r=>[r.host,r.compound,r.speed,r.brush,r.best_deg]),
 [['P','rubber',4.3,-.5,15],['P','rubber',4.3,.5,6]]);
for(const w of summary){
 const rows=soft.filter(r=>r.host===w.host&&r.compound===w.compound&&r.speed===w.speed&&r.brush===w.brush);
 assert.equal(rows.length,19);assert.equal(rows[0].status,'bare');
 const sorted=rows.filter(r=>r.status==='in').sort((a,b)=>b.apex_m-a.apex_m);
 // P04's outward offset lets one complete stroke group clear the lip.
 if(w.detent===null){
   assert.equal(w.best_deg,null);assert.equal(sorted.length,0);
   assert(rows.slice(1).every(r=>r.status==='miss'&&r.lip_Ns===0));
   continue;
 }
 assert.equal(sorted.length,18);assert.equal(sorted[0].angle,w.best_deg);
 assert.equal(sorted[0].apex_m,w.apex_m);
 assert.equal(sorted.find(r=>r.angle===12||r.angle===17).angle,w.detent);
 const gap=w.apex_m-rows.at(-1).apex_m;
 if(rows[0].group===19){
   // The rubber stroke peaks near 6°. A separate half-step run retained
   // that peak and the physical 12° stop also beat 17° at both steps.
   assert.deepEqual([w.host,w.compound,w.speed,w.brush,w.best_deg,w.detent],['P','rubber',4.3,.5,6,12]);
   assert(gap>.0169&&gap<.0170);
 }else assert(gap<.012);
}
const switches=[];
assert.equal(fine.length,24);
assert(fine.every(r=>r.status==='in'&&r.half_status==='in'));
for(const g of new Set(fine.map(r=>r.group))){
 const sub=fine.filter(r=>r.group===g).map(r=>({...r,mm:1000*soft.find(x=>x.group===g&&x.angle===r.angle).apex_m}));
 const coarse=sub.sort((a,b)=>b.mm-a.mm)[0],small=sub.sort((a,b)=>b.mm+b.peak_mm_delta-a.mm-a.peak_mm_delta)[0];
 if(coarse.angle!==small.angle){
   const lead=coarse.mm-small.mm,halfLead=small.mm+small.peak_mm_delta-coarse.mm-coarse.peak_mm_delta;
   assert(lead>0&&lead<.75&&halfLead>0&&halfLead<.5);
   switches.push([g,coarse.angle,small.angle]);
 }
}
assert.deepEqual(switches,[[0,15,17],[3,16,15]]);
console.log('Controlled and hand tables validated. 12 deg maximum',Math.max(...limit),'m. Half-step order changes',switches);
for(const host of ['P','T'])for(const vx of [6,10,14]){
 const trial=({6:'six',10:'ten',14:'line'})[vx];
 if(!trials[trial])trials[trial]={...trials.line,vx};
 const check=compare({host,trial,base:'hard',drag:true,pips:true,spinRatio:1,magnus:.5},[0,12,16,17]);
 for(const run of check){
  const row=controlled.find(r=>r.host===host&&r.vx===vx&&r.spin===1&&r.angle===[0,12,16,17][check.indexOf(run)]);
  assert(Math.abs(run.ramp.range*.3048-row.mid_range_m)<1e-8);
  assert(Math.abs(run.ramp.apex*.3048-row.mid_apex_m)<1e-8);
 }
}
console.log('24 replay and CSV pairs agree on peak height and landing.');
