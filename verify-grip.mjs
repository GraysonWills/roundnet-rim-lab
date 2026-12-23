import assert from 'node:assert/strict';
import fs from 'node:fs';
import {run,trials} from './dist/impact.js';
import {layout,patch,parts} from './dist/grip.js';
const out=process.argv[2], group=process.argv[3]||'PT';
const rowData=[],keyContact=['net','rim','lip'];
const ratios=[-.5,0,.25,.5,1,1.5],levels=[0,.5,1,1.5];
let maxRpmError=0,unloaded=0;
function result(q,r){
 const stage=k=>r.stages[k];
 const diff=r.exit.rpm-r.incomingRpm-keyContact.reduce((v,k)=>v+stage(k).deltaRpm,0);
 maxRpmError=Math.max(Math.abs(diff),maxRpmError);
 assert(Math.abs(diff)<1e-7);
 assert(r.bounce&&r.landing&&r.under>0&&r.worstLimit<1e-8&&r.worstMomentum<1e-8&&r.peak.tilt<.015);
 assert(r.firstLandingEnergy<r.initialEnergy);
 if(!q.grip)assert(Math.abs(r.incomingRpm-r.exit.rpm)<1e-8);
 if(!q.withLip)assert.equal(stage('lip').normal,0);
 if(r.minFoot===0)unloaded++;
 const vals={set:q.host,shot:q.trial,base:q.base,drag:q.drag,total_kg:r.M,surface:q.pips?'pips':'smooth',lip_deg:q.withLip?q.angle:'bare',spin_ratio:q.spinRatio,grip:q.grip,start_rpm:r.incomingRpm,exit_rpm:r.exit.rpm,exit_deg:r.exit.angle,exit_m_s:r.exit.speed,first_ft:r.landing.range/.3048,peak_feet_N:r.peak.feet};
 for(const k of parts){
   const s=stage(k);
   assert(q.pips||!s.maxPips);
   if(!q.grip)assert.equal(s.shear,0);
   assert(s.slipWork>=0&&s.nearFraction>=0&&s.nearFraction<=1);
   for(const [name,val] of Object.entries({ms:s.duration*1000,max_pips:s.maxPips,delta_rpm:s.deltaRpm,shear_Ns:s.shear,low_slip_pct:s.duration?s.nearFraction*100:'',slip_mm:s.slide*1000}))vals[k+'_'+name]=val;
 }
 return vals;
}
for(const host of group){
 const grid=layout(host);
 assert.equal(grid.count,host==='P'?6744:6392);
 // Rotating by one complete turn preserves the textured footprint.
 const get=a=>patch(grid,host,'lip',[0,0,1],a,.002,0,0,true);
 const a=get(0),b=get(2*Math.PI),c=get(.029);
 assert.equal(a.count,a.dots.length/3);
 assert(a.count>0&&a.share>0&&a.share<1);
 assert(Math.abs(a.share-b.share)<1e-9&&Math.abs(a.share-c.share)>1e-5);
 for(const trial of ['roll','edge','line','high'])for(const base of ['hard','grass'])for(const drag of [true,false])for(const spinRatio of ratios){
  if(spinRatio===.25&&trials[trial].spin!==.25)continue;
  for(const grip of levels)for(const angle of [0,12,17,22,27,32]){
    // The no-lip solution is independent of dial setting.
    let control;
    for(const pips of [false,true]){
      const q={host,trial,base,drag,angle:angle||17,withLip:!!angle,pips,grip,spinRatio,record:false};
      try{
       const r=run(q);rowData.push(result(q,r));
       if(!pips)control=r;
       else if(grip===0)assert.equal(r.landing.range,control.landing.range);
      }catch(e){console.error(q,e);throw e}
    }
  }
 }
}
const rows=[Object.keys(rowData[0]).join(','),...rowData.map(row=>Object.values(row).map(v=>typeof v==='number'?+v.toFixed(7):v).join(','))];
console.log({group,cases:rowData.length,maxRpmError,unloaded});
if(out)fs.writeFileSync(out+'/grip-'+group+'.csv',rows.join('\n')+'\n');
