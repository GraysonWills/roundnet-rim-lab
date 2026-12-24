import {mounts} from './dist/mounts.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {run,timeStep} from './dist/impact.js';
// Isolate starting orientation, timestep and the estimated additional holder mass.
const rows=[];
for(const host of ['P','T'])for(const spinRatio of [0,1]){
 const partial={host,trial:'roll',angle:17,grip:1,base:'hard',drag:true,record:false,spinRatio};
 function one(pips,phase,clampMass,dt=timeStep('roll')){
   const r=run({...partial,pips,phase,clampMass,dt});
   assert(r.firstLandingEnergy<r.initialEnergy&&r.landing&&r.bounce);
   const row={host,spinRatio,pips,phase_deg:phase*180/Math.PI,added_mass_g:1000*clampMass,dt_us:dt*1e6,
     first_ft:r.landing.range/.3048,exit_rpm:r.exit.rpm,exit_m_s:r.exit.speed,exit_deg:r.exit.angle,
     peak_feet_N:r.peak.feet,lip_low_slip_pct:100*r.rolling};
   rows.push(row);
   return row;
 }
 const mass=mounts[host].clampMass;
 const smooth=one(false,0,mass);
 assert.equal(smooth.first_ft,one(false,.41,mass).first_ft);
 const res=Array.from({length:16},(_,i)=>one(true,i*2*Math.PI/16,mass));
 const fine=[false,true].map(p=>one(p,0,mass,timeStep('roll')/4));
 for(const i of [0,1])assert(Math.abs(fine[i].first_ft-(i?res[0]:smooth).first_ft)<.002);
 if(mass)for(const g of [0,mass/2])one(true,0,g);
 const range=res.map(x=>x.first_ft),rpm=res.map(x=>x.exit_rpm);
 console.log(host,spinRatio,'delta cm',30.48*(range[0]-smooth.first_ft),'phase spread cm',30.48*(Math.max(...range)-Math.min(...range)),'rpm spread',Math.max(...rpm)-Math.min(...rpm));
}
if(process.argv[2])fs.writeFileSync(process.argv[2]+'/phase.csv',[Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r).join(','))].join('\n')+'\n');
