// Run with Node 23. Optional argument is a directory for summary.csv and checks.json.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {compounds,decks,options,properties,railContact,simulate,weave} from './dist/soft-physics.js';
import {shell} from './dist/soft-geometry.js';
import {fitCrownMM,layout,premierCrownMM} from './dist/grip.js';
import {surfaces} from './dist/sections.js';

// A narrow crown can reach its outer tangent before dropping 5 mm.
{
  const cap=[-78,-55,-30,0,20,40,62].map(angle=>{
    const theta=angle*Math.PI/180;
    return [.474+.007*Math.sin(theta),.007*(Math.cos(theta)-1)];
  });
  assert(Math.abs(fitCrownMM(cap)-7)<1e-10);
  assert.equal(fitCrownMM([[0,0],[1,0]]),Infinity);
}

// The Premier rail has an off-center crest and different wall inclinations.
// Check both sides at depth, at tangency, and across the crown.
{
  const at=railContact('P'),cap=surfaces.P.filter(p=>p[1]>-.043);
  const [crest,height]=cap.reduce((a,b)=>a[1]>b[1]?a:b);
  assert(Math.abs(crest-.47013966)<1e-7&&height===0);
  assert(Math.abs(premierCrownMM-7.867713)<.0001);
  assert(cap.at(-1)[1]>-.005);
  for(const [sign,angle,[x,z]] of [[-1,7,cap[0]],[1,31,cap.at(-1)]]){
    const theta=angle*Math.PI/180,nx=sign*Math.cos(theta),nz=Math.sin(theta);
    for(const dz of [0,-.015,-.025])for(const gap of [-.001,0,.001]){
      const [u,v,d]=at(x-dz*nz/nx+gap*nx,z+dz+gap*nz);
      assert(Math.hypot(u-nx,v-nz)<1e-5&&Math.abs(d-gap)<1e-7);
    }
  }
  const R=premierCrownMM/1000;
  for(let angle=-83;angle<=59;angle+=.5){
    const a=angle*Math.PI/180,nx=Math.sin(a),nz=Math.cos(a);
    const [u,v,d]=at(crest+R*nx,R*(nz-1));
    assert(Math.hypot(u-nx,v-nz)<1e-5&&Math.abs(d)<2e-7);
  }
}

const output=process.argv[2], rows=[], stages=['hand','net','rim','lip'];
const angles=[12,17,22,27,32], hosts=['P','T'];
const report={
  assumptions:'Sensitivity runs on assumed material and contact properties. Numerical checks do not validate physical performance.',
  coverage:{angles,compounds:Object.keys(compounds),decks:Object.keys(decks)},
  recorded:{},convergence:{},minVolumeRatio:1,minHandClearance_mm:Infinity,
  maxTranslationalEnergyFraction:0,maxFieldForceError_N:0,maxDentError_mm:0
};
const finite=a=>a.every(Number.isFinite);
const maxAbs=(a,b)=>Math.abs(a-b);
const nsum=a=>a.reduce((s,v)=>s+v,0);

function checkFrames(r){
  const {q,frames,units,faces}=r;
  const geom=shell(q.host), n=geom.area.length, radius=1000*geom.R;
  assert.equal(nsum(geom.count),layout(q.host).count);
  assert.equal(units.length,3*n);
  assert.equal(faces.length,geom.faces.length);
  assert(faces.every(i=>i<n));
  assert(frames.length>10);
  assert.equal(frames[0].time,0);
  assert(maxAbs(frames[0].gas,q.pressure)<1e-6);
  assert(frames[0].dent<1e-3);
  const hits=stages.map(()=>0);
  let prior=-1, mostDent=0, mostSag=0, mostStress=0;
  for(const f of frames){
    assert(f.time>prior&&f.time<=r.time);
    prior=f.time;
    assert(finite([f.x,f.y,f.z,f.vx,f.vy,f.vz,f.gas,f.dent,f.spin,f.sag,f.stressMax,f.feet,f.lipZ,f.X,f.H,f.tilt]));
    assert.equal(f.xyz.length,units.length);
    assert.equal(f.net.length,weave.points.length);
    assert.equal(f.loads.length,4);
    assert.equal(f.stress.length,n);assert.equal(f.press.length,n);
    assert(finite(f.xyz)&&finite(f.net)&&finite(f.stress)&&finite(f.press)&&finite(f.loads));
    assert(f.feet>=0&&f.press.every(a=>a>=0)&&f.stress.every(a=>a>=0));
    for(let i=0;i<f.net.length;i++)if(weave.points[i][2])assert.equal(f.net[i],0);
    let minRadius=Infinity,load=0;
    for(let i=0,j=0;i<n;i++,j+=3){
      // Use the saved surface itself to verify that deformation, pressure and
      // the displayed metrics have the same units and time index.
      minRadius=Math.min(minRadius,Math.hypot(f.xyz[j]-1000*f.x,f.xyz[j+1]-1000*f.y,f.xyz[j+2]-1000*f.z));
      load+=1000*f.press[i]*geom.area[i];
    }
    const dentError=maxAbs(f.dent,Math.max(0,radius-minRadius));
    const loadError=maxAbs(load,nsum(f.loads));
    report.maxDentError_mm=Math.max(report.maxDentError_mm,dentError);
    report.maxFieldForceError_N=Math.max(report.maxFieldForceError_N,loadError);
    assert(dentError<.001&&loadError<.0001);
    assert(maxAbs(f.stressMax,Math.max(...f.stress))<1e-5);
    mostDent=Math.max(mostDent,f.dent);
    mostSag=Math.max(mostSag,f.sag);
    mostStress=Math.max(mostStress,f.stressMax);
    f.loads.forEach((a,k)=>{if(a>.05)hits[k]++});
  }
  assert(hits.every(n=>n>0));
  assert(mostDent>1&&mostSag>1&&mostStress>0);
  assert(maxAbs(mostDent,r.peakDent)<.001);
  assert(mostSag<=r.peakSag+.001);
  assert(r.stats[0].end<r.stats[1].start&&r.stats[1].start<r.stats[2].start&&r.stats[2].start<r.stats[3].start);
  assert(r.latest.time<frames.at(-1).time&&r.range>0);
  assert(r.used.length>=2);
  return {frames:frames.length,nodes:n,triangles:faces.length/3,netNodes:weave.points.length,
          pips:nsum(geom.count),loadedFrames:Object.fromEntries(stages.map((k,i)=>[k,hits[i]])),handParts:r.used};
}

function check(r){
  const {q,stats,end}=r, p=properties(q);
  assert.equal(p.mass,r.mass);
  if(q.temperature===20)assert.equal(p.Ep,decks[q.lip].E);
  assert(finite([...end,r.dt,r.mass,p.R,p.inner,p.E,p.Ep,r.time,r.work,r.gripGain,r.peakDent,
    r.peakSag,r.peakStress,r.peakPress,r.peakGas,r.peakDeck,r.feetPeak,r.minVol,r.clearance]));
  assert(p.inner>0&&p.inner<p.R&&r.mass>0&&p.E>0&&p.Ep>0&&r.dt>0);
  assert(r.minVol>.45&&r.minVol<=1&&r.peakGas>=q.pressure);
  assert(maxAbs(r.peakGas,(101.325+q.pressure)*r.minVol**-1.4-101.325)<1e-6);
  assert(r.peakDent>0&&r.peakDent<1000*p.R&&r.peakStress>0&&r.peakPress>0);
  assert(r.peakSag>=0&&r.peakDeck>=0&&r.feetPeak>0&&r.work>0);
  assert.deepEqual(stats.map(s=>s.name),stages);
  for(const s of stats){
    assert(finite([s.impulse,s.peak,s.time,s.delta,s.shear,s.slip]));
    assert(s.impulse>=0&&s.peak>=0&&s.shear>=0&&s.slip>=0&&s.slip<=s.impulse+1e-12);
    if(s.start===null)assert(s.end===null&&s.peak===0);
    else assert(0<=s.start&&s.start<=s.time&&s.time<=s.end&&s.end<=r.time);
    if(!q.grip)assert.equal(s.shear,0);
  }
  assert(stats[0].impulse>0);
  if(!q.withLip)assert(stats[3].impulse===0&&stats[3].peak===0&&r.peakDeck===0);
  if(!q.pips)assert.equal(r.gripGain,0);
  if(r.latest)assert(finite(Object.values(r.latest))&&r.latest.time<=r.time);
  if(r.range!==null){
    assert(Number.isFinite(r.range)&&r.range>0&&r.path.length&&r.path.every(finite));
    const [x,y,z]=r.path.at(-1);
    assert.equal(z,p.R);
    assert.equal(r.range,Math.hypot(x,y)/.3048);
  }
  // From rest, final translation and change in gravitational potential cannot
  // cost more than the hand's input. This is a lower bound, not an energy balance.
  const fraction=r.mass*(.5*nsum(end.slice(3).map(v=>v*v))+9.81*(end[2]-q.height*.001))/r.work;
  assert(fraction<=1+1e-5);
  report.maxTranslationalEnergyFraction=Math.max(report.maxTranslationalEnergyFraction,fraction);
  report.minVolumeRatio=Math.min(report.minVolumeRatio,r.minVol);
  report.minHandClearance_mm=Math.min(report.minHandClearance_mm,1000*r.clearance);
}

function row(label,r){
  const {q,latest}=r,p=properties(q);
  const out={set:q.host,case:label,compound:q.compound,wall_mm:q.wall,density_kg_m3:q.rho,mass_g:1000*r.mass,
    E_MPa:p.E/1e6,loss:q.loss,base_mu:q.mu,temperature_C:q.temperature,pressure_kPa:q.pressure,
    deck:q.withLip?q.lip:'bare',angle_deg:q.withLip?q.angle:null,deck_E_MPa:q.withLip?p.Ep:null,
    hand_speed_m_s:q.speed,brush_m_s:q.brush,pitch_deg:q.pitch,grip:q.grip,pips:q.pips,
    ground:q.base,net_tension_N:q.tension,dt_us:r.dt*1e6,hand_clearance_mm:1000*r.clearance,
    hand_work_J:r.work,peak_gas_kPa:r.peakGas,min_volume_ratio:r.minVol,peak_dent_mm:r.peakDent,
    peak_stress_MPa:r.peakStress,peak_contact_kPa:r.peakPress,peak_sag_mm:r.peakSag,
    peak_deck_mm:r.peakDeck,peak_feet_N:r.feetPeak,release_ms:latest?1000*latest.time:null,
    release_rpm:latest?.spin??null,release_m_s:latest?Math.hypot(latest.vx,latest.vy,latest.vz):null,
    projected_ft:r.range};
  for(const s of r.stats)for(const [key,val] of Object.entries({
    start_ms:s.start===null?null:1000*s.start,end_ms:s.end===null?null:1000*s.end,
    peak_N:s.peak,normal_Ns:s.impulse,shear_Ns:s.shear,torque_impulse_Nms:s.delta,
    low_slip_impulse_fraction:s.impulse?s.slip/s.impulse:null
  }))out[s.name+'_'+key]=val;
  return out;
}

function run(label,input,record=false){
  try{
    const r=simulate(input,record);
    check(r);
    if(record)report.recorded[input.host]=checkFrames(r);
    else assert.equal(r.frames.length,0);
    const sample=row(label,r);
    rows.push(sample);
    return sample;
  }catch(error){
    console.error('Failed soft-body verification',label,input);
    throw error;
  }
}

function refinement(q,base){
  const samples=[base,...[2,4].map(f=>run('refine-'+f,{...q,dt:base.dt_us*1e-6/f}))];
  const values={};
  for(const key of ['projected_ft','release_rpm','release_m_s','peak_dent_mm','peak_sag_mm',
      'peak_contact_kPa','peak_stress_MPa','peak_deck_mm','peak_feet_N',...stages.map(k=>k+'_peak_N')]){
    const a=samples.map(r=>r[key]);
    assert(finite(a));
    values[key]={values:a,successiveAbsChanges:[maxAbs(a[0],a[1]),maxAbs(a[1],a[2])]};
  }
  return {dt_us:samples.map(r=>r.dt_us),metrics:values};
}

for(const host of hosts){
  const q=options(host);
  const baseline=run('default',q,true);
  report.convergence[host]=refinement(q,baseline);
  for(const [key,material] of Object.entries(compounds)){
    const selected={...q,compound:key,...material};
    const control=run('bare',{...selected,withLip:false});
    for(const lip of Object.keys(decks))for(const angle of angles){
      const v=(key===q.compound&&lip===q.lip&&angle===q.angle)?baseline:run('matrix',{...selected,lip,angle});
      // The add-on cannot change the pre-net strike.
      assert(maxAbs(v.hand_work_J,control.hand_work_J)<1e-8);
      assert(maxAbs(v.hand_normal_Ns,control.hand_normal_Ns)<1e-8);
    }
  }
  for(const [key,levels] of Object.entries({
    wall:[1.5,2.35],temperature:[5,40],pressure:[2,3.5],speed:[3.5,5.5],brush:[0,2.5],
    tension:[1.5,3],base:['grass'],pips:[false]
  })){
    const variations=levels.filter(v=>v!==q[key]).map(v=>run(key,{...q,[key]:v}));
    for(const v of variations)assert(['hand_work_J','net_normal_Ns','rim_normal_Ns','peak_feet_N','peak_dent_mm']
      .some(k=>maxAbs(v[k],baseline[k])>1e-9),key+' had no effect');
    if(key==='wall')assert(variations[0].mass_g<variations[1].mass_g);
    if(key==='temperature')assert(variations[0].E_MPa>variations[1].E_MPa);
  }
  const noGrip=[true,false].map(pips=>run('frictionless',{...q,pips,grip:0}));
  for(const k of ['hand_work_J','release_rpm','projected_ft'])assert.equal(noGrip[0][k],noGrip[1][k]);
  console.log(host,report.recorded[host].frames,'saved frames, landing (ft) by timestep',report.convergence[host].metrics.projected_ft.values);
}

report.runs=rows.length;
report.withoutRange=rows.filter(r=>r.projected_ft===null).length;
report.handBelowUndeformedPlane=rows.filter(r=>r.hand_clearance_mm<0).length;
report.contactCounts=Object.fromEntries(stages.map(k=>[k,rows.filter(r=>r[k+'_peak_N']>0).length]));
console.log('Simulated',rows.length,'cases, unprojected',report.withoutRange,'contact counts',report.contactCounts);
if(output){
  fs.mkdirSync(output,{recursive:true});
  const csv=[Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r)
    .map(x=>typeof x==='number'?+x.toPrecision(10):x).join(','))];
  fs.writeFileSync(path.join(output,'summary.csv'),csv.join('\n')+'\n');
  fs.writeFileSync(path.join(output,'checks.json'),JSON.stringify(report,null,2)+'\n');
}
