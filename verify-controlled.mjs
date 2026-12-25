// Run with node verify-controlled.mjs. Use --write to regenerate the published table.
// The reduced solver starts 32 ms before nominal net entry. Speed and spin are
// prescribed there, unlike the deformable model where the hand creates both.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {run,timeStep,bases} from './dist/impact.js';
import {landingCall,FOOT_M} from './dist/boundary.js';

const angles=['bare',...Array.from({length:18},(_,i)=>i)];
const dt=timeStep('line');
const rows=[],report={cases:0,groups:0,noEligible:0,unstableWinners:0,changedStatus:0,
  maxApexDiff_m:0,maxRangeDiff_m:0,maxMomentumResidual_Ns:0,maxAngularResidual_Nms:0};

function solve(host,vx,spin,angle,step,magnus){
  const withLip=angle!=='bare';
  const r=run({host,trial:'line',shot:{x:.35,vx,vz:-3,spin},angle:withLip?angle:17,
    withLip,base:'hard',drag:true,magnus,pips:true,pressure:2750,grip:1,dt:step,record:false,audit:true});
  report.cases++;
  report.maxMomentumResidual_Ns=Math.max(report.maxMomentumResidual_Ns,r.worstMomentum);
  report.maxAngularResidual_Nms=Math.max(report.maxAngularResidual_Nms,r.worstAngular);
  assert(r.worstMomentum<1e-9&&r.worstAngular<1e-9&&r.worstLimit<1e-10);
  assert(r.minFoot>=0&&r.peakGroundRatio<=bases.hard.mu+1e-9);
  assert(r.under>0&&r.landing?.time>0&&r.bounce?.t>r.landing.time);
  assert(r.firstLandingEnergy<r.initialEnergy&&r.peak.penetration<.06&&r.peak.tilt<.015);
  assert(!r.nearEdge);
  if(!withLip)assert.equal(r.peak.lip,0);
  const {events,exit,landing,apex,apexAt}=r;
  const netFirst=events.net<Math.min(events.rim??Infinity,events.lip??Infinity);
  const hit=r.stages.lip.duration>0;
  // impact.js restarts the maximum on contact. It is only
  // a free-flight peak when this time lies between release and landing.
  const released=exit&&apexAt>=exit.time&&apexAt<landing.time;
  assert(released);const verdict=landingCall(landing.range/FOOT_M);
  const call=verdict.out?(landing.range<=1?'short':'out'):'in';
  assert.equal(call==='in',landing.range>1&&landing.range<=8.5);
  const status=!netFirst||!released?'invalid':!withLip?'bare':!hit?'miss':call;
  return {host,vx,spin,angle,apex_m:released?apex:null,range_m:landing.range,gain_m:null,
    exit_mps:exit?.speed,exit_deg:exit?.angle,exit_rpm:exit?.rpm,status,best:0,entry_rpm:r.incomingRpm,
    call,net_first:+netFirst,lip_contact:+hit,lip_peak_N:r.peak.lip,net_s:events.net,rim_s:events.rim,
    lip_s:events.lip,exit_s:exit?.time,apex_s:released?apexAt:null,land_s:landing.time,
    margin_m:8.5-landing.range,dt_s:step};
}

function sweep(host,vx,spin,step,magnus=0){
  const group=angles.map(a=>solve(host,vx,spin,a,step,magnus));
  const valid=group.filter(r=>r.status==='in');
  const top=Math.max(...valid.map(r=>r.apex_m));
  for(const row of group){
    if(row.apex_m!==null&&group[0].apex_m!==null)row.gain_m=row.apex_m-group[0].apex_m;
    if(row.status==='in'&&Math.abs(row.apex_m-top)<1e-10)row.best=1;
  }
  return group;
}

// Air response is a sensitivity assumption shared with the deformable solver.
// Re-run the approach as well as the outbound path at each Magnus setting.
function sensitivity(prefix,row){
  const columns=['apex_m','range_m','gain_m','status','best','exit_mps','exit_deg','exit_rpm',
    'entry_rpm','call','net_first','lip_contact','lip_peak_N','margin_m'];
  return Object.fromEntries(columns.map(key=>[prefix+'_'+key,row[key]]));
}

for(const host of ['P','T'])for(const vx of [6,10,14])for(const spin of [-.5,0,.5,1]){
  const group=sweep(host,vx,spin,dt),fine=sweep(host,vx,spin,dt/2);
  const mid=sweep(host,vx,spin,dt,.5),full=sweep(host,vx,spin,dt,1);
  const wins=g=>g.filter(r=>r.best).map(r=>r.angle).join('/');
  report.groups++;
  if(!wins(group))report.noEligible++;
  if(wins(group)!==wins(fine))report.unstableWinners++;
  // The two closest P06 drag-only comparisons both favor 10° at both
  // time steps. Their small differences are numerical regression checks.
  if(host==='P'&&vx===10&&(spin===-.5||spin===0)){
    const gaps=spin===0?[.02432,.01942]:[.02564,.02180];
    for(const [i,trial] of [group,fine].entries()){
      const [nine,ten]=trial.filter(r=>r.angle===9||r.angle===10);
      assert(nine.status==='in'&&ten.status==='in'&&wins(trial)==='10');
      assert(Math.abs(1000*(ten.apex_m-nine.apex_m)-gaps[i])<.001);
    }
  }
  for(const [i,row] of group.entries()){
    const other=fine[i];
    if(row.status!==other.status)report.changedStatus++;
    report.maxRangeDiff_m=Math.max(report.maxRangeDiff_m,Math.abs(row.range_m-other.range_m));
    if(row.apex_m!==null&&other.apex_m!==null)
      report.maxApexDiff_m=Math.max(report.maxApexDiff_m,Math.abs(row.apex_m-other.apex_m));
    rows.push({...row,half_apex_m:other.apex_m,half_range_m:other.range_m,
      half_status:other.status,half_best:other.best,
      ...sensitivity('mid',mid[i]),...sensitivity('full',full[i])});
  }
  console.log(host,vx,spin,...[group,fine,mid,full].map(g=>wins(g)||'none'));
}
assert.equal(rows.length,456);
assert.equal(report.cases,1824);
assert.equal(new Set(rows.map(r=>[r.host,r.vx,r.spin,r.angle].join('/'))).size,rows.length);
assert(rows.every(r=>Object.values(r).every(n=>typeof n!=='number'||Number.isFinite(n))));
console.log(report);
// Numerical regression limits for this specific grid. Physical uncertainty
// includes the estimated friction, aerodynamic and frame parameters.
assert.equal(report.changedStatus,0);
assert.equal(report.unstableWinners,0);
assert(report.maxApexDiff_m<.002&&report.maxRangeDiff_m<.01);
const lines=[Object.keys(rows[0]).join(','),...rows.map(row=>Object.values(row)
  .map(x=>typeof x==='number'?+x.toFixed(10):x).join(','))];
const csv=lines.join('\n')+'\n',file=new URL('./dist/controlled.csv',import.meta.url);
if(process.argv.includes('--write'))fs.writeFileSync(file,csv);
else assert(fs.readFileSync(file,'utf8')===csv,'Controlled sweep differs from the saved results');
