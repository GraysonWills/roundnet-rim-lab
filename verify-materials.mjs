import fs from 'node:fs';
import assert from 'node:assert/strict';
import {simulate,matchingWall,options,properties,compounds} from './dist/soft-physics.js';
const rows=[];
for(const host of ['P','T']){
 const baseline=options(host);
 for(const rho of [900,1400]){
   const wall=matchingWall({host,rho});
   assert(wall<=2.9&&wall>=1.3);
 }
 for(const [compound,params] of Object.entries(compounds)){
   const q={...baseline,...params,compound};
   for(const [mode,o] of [
       ['match_mass',{...q,wall:matchingWall(q)}],
       ['same_wall',q],
       ['stiffness_only',{...baseline,E:params.E}]
   ]){
      const {mass}=properties(o);
      if(mode==='match_mass')assert(Math.abs(mass-.085)<.00025);
      if(mode==='stiffness_only')assert.equal(mass,properties(baseline).mass);
      const r=simulate(o,false);
      assert(r.stats.every(k=>k.peak>0)&&r.range>0);
      const row={set:host,variation:mode,parameter_source:compound,E_MPa:o.E,rho_kg_m3:o.rho,loss:o.loss,mu:o.mu,wall_mm:o.wall,mass_g:1000*r.mass,
        dent_mm:r.peakDent,gas_kPa:r.peakGas,sag_mm:r.peakSag,lip_N:r.stats[3].peak,exit_rpm:r.latest.spin,first_ft:r.range};
      rows.push(row);
      if(mode==='match_mass')console.log(host,compound,o.wall,...[mass*1000,r.peakDent,r.range].map(n=>n.toFixed(2)));
   }
 }
}
if(process.argv[2])fs.writeFileSync(process.argv[2]+'/materials.csv',[Object.keys(rows[0]).join(','),...rows.map(row=>Object.values(row).join(','))].join('\n')+'\n');
if(process.argv[3]){
 const data=rows.filter(r=>r.variation==='stiffness_only')
   .map(r=>({set:r.set,E:r.E_MPa,dent:r.dent_mm,spin:r.exit_rpm,ft:r.first_ft})).sort((a,b)=>a.E-b.E);
 fs.writeFileSync(process.argv[3],JSON.stringify(data,null,2)+'\n');
}
