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
assert(controlled.every(r=>r.best===r.half_best));
for(const [spin,lead,halfLead] of [[-.5,.02120,.01792],[0,.02106,.01777]]){
 const [nine,ten]=controlled.filter(r=>r.host==='P'&&r.vx===10&&r.spin===spin&&(r.angle===9||r.angle===10));
 assert(nine.status==='in'&&ten.status==='in'&&ten.best===1);
 assert(Math.abs(1000*(ten.apex_m-nine.apex_m)-lead)<.001);
 assert(Math.abs(1000*(ten.half_apex_m-nine.half_apex_m)-halfLead)<.001);
}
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
// The 6 m/s Premier backspin case misses the lip. With drag alone
// its 12° trajectory lands just inside the 1 m inner boundary.
const short=controlled.filter(r=>r.angle===12&&r.range_m<=1);
assert.deepEqual(short.map(r=>[r.host,r.vx,r.spin,r.status,r.call,r.lip_contact]),
                 [['P',6,-.5,'miss','short',0]]);
assert(Math.abs(short[0].range_m-.9819045251)<1e-8&&short[0].half_range_m<=1);
assert.equal(limit.filter(x=>x<=1).length,1);
assert(Math.max(...limit)<=8.5);
assert.equal(summary.length,54);assert.equal(summary.filter(r=>r.best_deg===17).length,44);
assert.deepEqual(summary.filter(r=>r.detent===null).map(r=>[r.host,r.compound,r.speed,r.brush]),[['P','tpe',4.3,-.5]]);
assert.equal(summary.filter(r=>r.detent===17).length,53);
assert.equal(summary.filter(r=>r.detent===12).length,0);
for(const w of summary){
 const rows=soft.filter(r=>r.host===w.host&&r.compound===w.compound&&r.speed===w.speed&&r.brush===w.brush);
 assert.equal(rows.length,19);assert.equal(rows[0].status,'bare');
 const sorted=rows.filter(r=>r.status==='in').sort((a,b)=>b.apex_m-a.apex_m);
 // One complete stroke group clears the P07 lip.
 if(w.detent===null){
   assert.equal(w.best_deg,null);assert.equal(sorted.length,0);
   assert(rows.slice(1).every(r=>r.status==='miss'&&r.lip_Ns===0));
   continue;
 }
 assert.equal(sorted.length,18);assert.equal(sorted[0].angle,w.best_deg);
 assert.equal(sorted[0].apex_m,w.apex_m);
 assert.equal(sorted.find(r=>r.angle===12||r.angle===17).angle,w.detent);
 const gap=w.apex_m-rows.at(-1).apex_m;
 const group=rows[0].group;
 assert(gap<.012);
 // Track gaps to the 17° stop and the signed change in peak height
 // where the first lip segment crosses the normal cutoff.
 const expected={
   14:['pvc',8,1.5,14,17,11.073,-117.460],
   18:['rubber',4.3,-.5,17,17,0,39.615],
   19:['rubber',4.3,.5,15,17,3.640,42.292],
   42:['tpe',6,-.5,15,17,1.412,169.990],
 }[group];
 if(expected){
   const [compound,speed,brush,best,detent,gapMM,jumpMM]=expected;
   assert.deepEqual([w.host,w.compound,w.speed,w.brush,w.best_deg,w.detent],['P',compound,speed,brush,best,detent]);
   assert(Math.abs(1000*gap-gapMM)<.001);
   const [before,after]=rows.filter(r=>r.angle===14||r.angle===15);
   assert(Math.abs(1000*(after.apex_m-before.apex_m)-jumpMM)<.001);
 }
}
const switches=[];
assert.equal(fine.length,24);
assert(fine.every(r=>r.status==='in'&&r.half_status==='in'));
for(const g of new Set(fine.map(r=>r.group))){
 const sub=fine.filter(r=>r.group===g).map(r=>({...r,mm:1000*soft.find(x=>x.group===g&&x.angle===r.angle).apex_m}));
 const coarse=sub.sort((a,b)=>b.mm-a.mm)[0],small=sub.sort((a,b)=>b.mm+b.peak_mm_delta-a.mm-a.peak_mm_delta)[0];
 if(coarse.angle!==small.angle){
   const lead=coarse.mm-small.mm,halfLead=small.mm+small.peak_mm_delta-coarse.mm-coarse.peak_mm_delta;
   const [baseMM,halfMM]=g===0?[2.067,7.391]:[.711,.119];
   assert(Math.abs(lead-baseMM)<.001&&Math.abs(halfLead-halfMM)<.001);
   switches.push([g,coarse.angle,small.angle]);
 }
}
assert.deepEqual(switches,[[0,17,15],[3,16,15]]);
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
