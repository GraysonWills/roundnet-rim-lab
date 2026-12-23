import {simulate,properties} from './dist/soft-physics.js';
import {stroke,strokes,brushes,materials,assess} from './dist/angle-inputs.js';
import {flight} from './dist/air.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const groups=[];
for(const mat of materials)for(const speed of strokes)for(const host of ['P','T'])for(const brush of brushes)groups.push([host,mat,speed,brush]);
export function calculate(group,angle,refine=false){
 const [host,compound,speed,brush]=groups[group];
 const q=stroke(host,compound,speed,brush,angle),{mass,R}=properties(q);
 if(refine)q.dt=.0000125;
 const r=simulate(q,false),l=r.latest,h=r.handExit,e=r.entry;
 const status=assess(r);
 const [hand,net,rim,lip]=r.stats;
 const energy=mass*(.5*(r.end[3]**2+r.end[4]**2+r.end[5]**2)+9.81*(r.end[2]-q.height*.001));
 const row={host,compound,speed,brush,angle,apex_m:r.flight?.apex,range_m:r.flight?.range,status,
    exit_mps:l?.speed,exit_deg:l?.angle,exit_rpm:l?.spin,entry_mps:e?.speed,entry_deg:e?.angle,entry_rpm:e?.spin,
    entry_x_m:e?.x,hand_exit_dent_mm:h?.dent,entry_dent_mm:e?.dent,exit_dent_mm:l?.dent,
    hand_exit_mps:h?.speed,hand_exit_rpm:h?.spin,hand_exit_deg:h?.angle,hand_exit_ms:h?.time*1e3,entry_ms:e?e.time*1e3:null,exit_ms:l?l.time*1e3:null,
    hand_N:hand.peak,net_N:net.peak,rim_N:rim.peak,lip_N:lip.peak,net_Ns:net.impulse,lip_Ns:lip.impulse,pressure_kPa:r.peakGas,stress_MPa:r.peakStress,dent_mm:r.peakDent,
    start_mm:q.start,clearance_mm:1e3*r.clearance,mass_g:1e3*mass,wall_mm:q.wall,modulus_MPa:q.E,loss:q.loss,friction:q.mu,hand_J:r.work,trans_grav_J:energy,
    impulse_error_Ns:r.impulseError,spin_error_Nms:r.angularError,min_volume:r.minVol,dt_us:r.dt*1e6,group};
 assert(r.impulseError<1e-8 && r.angularError<1e-8 && r.maxSlipWork===0);
 assert(energy<=r.work+1e-5&&r.minVol>.45&&Math.abs(mass-.085)<.00025&&h);
 for(const [mode,cd,scale] of [['zero',.47,0],['full',.47,1],['lowdrag',.35,.5],['highdrag',.55,.5]]){
   const s=r.flight?flight(r.endState,R,mass,cd,scale):null;
   row[mode+'_apex_m']=s?Math.max(r.afterRelease,s.apex):null;
   row[mode+'_range_m']=s?.range;
 }
 return row;
}
const [out,g,angleList]=process.argv.slice(2);
if(out&&g!==undefined){
 const rows=[];
 const angles=angleList?angleList.split(',').map(Number):['bare',...Array.from({length:18},(_,j)=>j)];
 for(const angle of angles)rows.push(calculate(+g,angle,!!angleList));
 fs.writeFileSync(out+'/'+g+'.json',JSON.stringify(rows));
 console.log(g,groups[g].join('/'),rows.length,rows.filter(r=>r.status==='in').length,'in');
}
