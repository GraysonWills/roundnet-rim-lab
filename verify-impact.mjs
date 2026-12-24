import assert from 'node:assert/strict';
import fs from 'node:fs';
import {run,bases,timeStep} from './dist/impact.js';
import {surfaces} from './dist/sections.js';
import {compare,impactFilm} from './dist/loads.js';
import {OUTER_FT,landingCall} from './dist/boundary.js';
const pips=process.argv[3]!=='smooth';
const angles=[12,17,22,27,32],hosts=['P','T'];
const output=process.argv[2],report={pips,runs:0,drop_m:{},maxImpulseResidual_Ns:0,maxAngularResidual_Nms:0,maxRollPitchYaw_rad:0,maxTouchdownEnergyFraction:0,minStatic_N:Infinity,unloading:0,maxDiff:{}};
const rows=[],sensitivity=[];
const cfg=JSON.parse(fs.readFileSync('profiles.json'));
const check=(q,r)=>{
 assert.equal(r.R,q.host==='P'?.054:.052578);
 assert.equal(r.pips,pips);assert(r.worstLimit<1e-10);
 const a=r.preload,mg=r.M*9.81;
 assert(Math.abs(a.reduce((x,y)=>x+y)-mg)<1e-11);
 for(const j of [0,1])assert(Math.abs(a.reduce((total,n,i)=>total+(r.feet[i][j]-r.cm[j])*n,0))<1e-11);
 assert(r.minFoot>=0&&r.peakGroundRatio<=bases[q.base].mu+1e-9);
 assert(r.worstMomentum<1e-9);
 assert(r.under>0&&r.landing?.time>0&&r.bounce.t>r.landing.time);
 assert(r.bounce.speed>=0&&r.bounce.speed<r.landing.speed);
 assert(r.firstLandingEnergy<r.initialEnergy);
 assert(r.peak.tilt<.015);
 assert(r.peak.penetration<.06);
 if(!q.withLip)assert.equal(r.peak.lip,0);
 assert(r.peak.floor>0&&r.peak.net>0&&r.peak.feet>mg);
};
function summary(q,r){
 const value={host:q.host,shot:q.trial,base:q.base,drag:q.drag,lip_deg:q.withLip?q.angle:'bare',
  pressure_Pa:q.pressure??2750,frame_kg:q.frameMass??2.6,net_factor:q.netScale??1,leg_N_per_m:q.legK??64000,
  mass_kg:r.M,first_ft:r.landing.range/.3048,first_s:r.landing.time,peak_bottom_m:r.apex,
  sag_mm:1000*r.peak.deflect,max_net_N:r.peak.net,max_rim_N:r.peak.rim,max_lip_N:r.peak.lip,
  peak_sum_vertical_N:r.peak.feet,min_any_foot_N:r.minFoot,ball_ground_N:r.peak.floor,
  foot1_N:r.peak.peakEach[0],foot2_N:r.peak.peakEach[1],foot3_N:r.peak.peakEach[2],foot4_N:r.peak.peakEach[3],foot5_N:r.peak.peakEach[4],
  rebound_vz:r.bounce.speed,near_rolling_fraction:r.peak.lip?r.rolling:''};
 return value;
}
for(const host of hosts){
 const coords=surfaces[host];
 assert(Math.abs(1000*Math.max(...coords.map(p=>p[0]))-cfg.R-cfg[host].width)<.01);
 assert(Math.abs(-1000*Math.min(...coords.map(p=>p[1]))-cfg[host].depth)<.01);
 assert(Math.abs(Math.max(...coords.map(p=>p[1])))<.0001);
 const drop=run({pips,host,trial:'drop',withLip:false,record:false});
 report.drop_m[host]=drop.apex-.2032;
 assert(Math.abs(report.drop_m[host]-.50)<.003);
 for(const base of ['hard','grass'])for(const drag of [true,false])for(const trial of ['roll','edge','high','line']){
   const runs=compare({pips,host,trial,base,drag},angles);
   for(const [i,shot] of runs.entries()){
     const film=impactFilm(shot);
     assert(Math.abs(film.radius*2-(host==='P'?108:105.156))<1e-10);
     assert.equal(shot.lip.R,shot.bare.R);
     for(const [side,r] of [[true,shot.lip],[false,shot.bare]]){
       const f=film.at(r.peakAt.feet,side);
       assert(Math.abs(f.slice(17,22).reduce((sum,n)=>sum+n,0)-f[16])<1e-8);
       assert.equal(f.length,35);
       const start=film.at(0,side);
       assert(Math.abs(start[16]-r.M*9.81)<1e-9);
       assert(start.slice(22).every(n=>n===0));
     }
     if(base==='hard'&&drag&&trial==='line'){
       assert.equal(landingCall(shot.ramp.range).out,i>0);
       assert.equal(landingCall(shot.free.range).out,false);
       assert.equal(shot.lip.landing.range>8.5,shot.ramp.range>OUTER_FT);
       if(i===1)assert(shot.ramp.range<32);
       if(i===2)assert(shot.ramp.range>32);
     }
     for(let k=0;k<=100;k++){
       const t=film.time(k/100);
       assert(Math.abs(film.cursor(t)-k/100)<1e-7);
       assert(film.at(t).every(Number.isFinite)&&film.at(t,false).every(Number.isFinite));
     }
     for(const withLip of (i?[true]:[false,true])){
       const q={pips,base,drag,trial,host,angle:angles[i],withLip};
       const r=withLip?shot.lip:shot.bare;
       check(q,r);
       for(const k of ['net','rim','lip','floor']){
          const stage=r.stages[k];
          if(stage.maxPips){
            const peak=r.frames.find(f=>f.t===stage.peakTime);
            assert.equal(peak.detail[k].count,stage.maxPips);
          }
          if(stage.duration)assert.equal(r.frames.find(f=>f.t===r.peakAt[k]).loads[k],r.peak[k]);
       }
       const small=run({...q,record:false,audit:true,dt:timeStep(trial,host,q.angle)/2});check(q,small);
       assert(small.worstAngular<1e-9);
       report.maxAngularResidual_Nms=Math.max(report.maxAngularResidual_Nms,small.worstAngular);
       report.runs++;
       if(r.minFoot===0)report.unloading++;
       report.maxImpulseResidual_Ns=Math.max(report.maxImpulseResidual_Ns,r.worstMomentum);
       report.maxRollPitchYaw_rad=Math.max(report.maxRollPitchYaw_rad,r.peak.tilt);
       report.maxTouchdownEnergyFraction=Math.max(report.maxTouchdownEnergyFraction,r.firstLandingEnergy/r.initialEnergy);
       report.minStatic_N=Math.min(...r.preload,report.minStatic_N);
       const baseRow=summary(q,r),fineRow=summary(q,small);
       for(const k of ['first_ft','sag_mm','max_net_N','max_rim_N','max_lip_N','peak_sum_vertical_N','ball_ground_N','foot1_N','foot2_N','foot3_N','foot4_N','foot5_N'])
         report.maxDiff[k]=Math.max(report.maxDiff[k]||0,Math.abs(baseRow[k]-fineRow[k]));
       rows.push(baseRow);
     }
   }
 }
 for(const trial of ['roll','edge','high','line'])for(const base of ['hard','grass'])for(const withLip of [false,true]){
   for(const [key,a] of [['frameMass',[2,2.6,3.2]],['netScale',[.75,1.25]],['legK',[32000,128000]],['pressure',[2000,3500]]]){
     for(const value of a){
       const q={pips,host,trial,base,withLip,angle:17,drag:true,[key]:value,record:false};
       const r=run(q);check(q,r);sensitivity.push(summary(q,r));
     }
   }
 }
}
assert.equal(report.runs,192);
assert.equal(sensitivity.length,288);
report.sensitivityRuns=sensitivity.length;
console.log(JSON.stringify(report,null,2));
assert(report.maxDiff.first_ft<.03&&report.maxDiff.peak_sum_vertical_N<.5&&report.maxDiff.max_lip_N<.3);
if(output){
 for(const [name,data] of [['impact',rows],['sensitivity',sensitivity]]){
   const lines=[Object.keys(data[0]).join(','),...data.map(row=>Object.values(row).map(v=>typeof v==='number'?+v.toFixed(7):v).join(','))];
   fs.writeFileSync(output+'/'+name+'.csv',lines.join('\n')+'\n');
 }
 fs.writeFileSync(output+'/checks.json',JSON.stringify(report,null,2)+'\n');
}
