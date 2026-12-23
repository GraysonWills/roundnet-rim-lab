// node verify-angles.mjs output_root [--write] after angle-runs.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {landingCall} from './dist/boundary.js';
import {stroke} from './dist/angle-inputs.js';
const root=process.argv[2],write=process.argv.includes('--write'),test=process.argv.includes('--preview');
const rows=[],summary=[],fine=[],read=f=>JSON.parse(fs.readFileSync(root+'/'+f+'.json'));
const round=x=>typeof x==='number'?+x.toPrecision(10):x;
function table(name,data){
 const keys=Object.keys(data[0]);
 const csv=[keys.join(','),...data.map(row=>keys.map(k=>round(row[k])).join(','))].join('\n')+'\n';
 if(write)fs.writeFileSync(name,csv);else assert.equal(csv,fs.readFileSync(name,'utf8'));
}
const status=(x,prefix='')=>{
 if(!['in','out','short'].includes(x.status))return x.status;
 const d=x[prefix+'range_m'];
 return landingCall(d/.3048).out?(d<=1?'short':'out'):'in';
};
const rank=(s,k='')=>s.filter(r=>status(r,k)==='in').sort((a,b)=>b[k+'apex_m']-a[k+'apex_m']);
const hist={};
for(let g=0;g<54;g++){
 if(test&&!fs.existsSync(root+'/main/'+g+'.json'))continue;
 const all=read('main/'+g),[bare,...a]=all;
 assert.equal(bare.angle,'bare');
 assert.deepEqual(a.map(x=>x.angle),Array.from({length:18},(_,i)=>i));
 const [best,next]=rank(a),detent=rank(a.filter(r=>[12,17].includes(r.angle)))[0];
 const {host,compound,speed,brush}=bare;
 for(const r of all){
   assert(Object.values(r).every(x=>typeof x!=='number'||Number.isFinite(x)));
   assert.equal(r.group,g);
   assert.deepEqual([r.host,r.compound,r.speed,r.brush],[host,compound,speed,brush]);
   const q=stroke(host,compound,speed,brush,r.angle);
   assert.equal(q.wall,r.wall_mm);assert.equal(q.E,r.modulus_MPa);
   assert(r.impulse_error_Ns<1e-8&&r.spin_error_Nms<1e-8&&r.trans_grav_J<=r.hand_J+1e-5);
   assert.equal(status(r),r.status);
   assert(Math.abs(r.hand_J-bare.hand_J)<1e-8);
   if(r.status==='in'){
     assert(r.entry_ms>r.hand_exit_ms&&r.exit_ms>r.entry_ms&&r.net_N>0&&r.lip_N>0&&r.clearance_mm>0);
     assert(r.range_m>1&&r.range_m<=8.5);
   }
   r.best=+(r===best);r.gain_m=bare.status==='bare'&&r.apex_m!=null?r.apex_m-bare.apex_m:null;
   r.margin_m=r.range_m==null?null:8.5-r.range_m;
   r.high_dent=+(r.dent_mm>.55*(host==='P'?54:52.578));
   r.graze=+(r.net_Ns<.01||r.angle!=='bare'&&r.lip_Ns<.01);
   hist[r.status]=(hist[r.status]||0)+1;
   rows.push(r);
 }
 const winner=k=>rank(a,k+'_')[0]?.angle;
 const top={host,compound,speed,brush,entry_mps:best?.entry_mps,entry_rpm:best?.entry_rpm,best_deg:best?.angle,
   bare_m:bare.apex_m,apex_m:best?.apex_m,gain_m:best?.gain_m,range_m:best?.range_m,margin_m:best?.margin_m,
   runner_up:next?.angle,gap_mm:next?1000*(best.apex_m-next.apex_m):null,detent:detent?.angle,
   no_lift_deg:winner('zero'),high_lift_deg:winner('full'),low_drag_deg:winner('lowdrag'),high_drag_deg:winner('highdrag'),high_dent:best?.high_dent,graze:best?.graze};
 summary.push(top);
 if(fs.existsSync(root+'/fine/'+g+'.json')){
   const sub=read('fine/'+g);
   for(const other of sub){
     const r=a[other.angle];assert.equal(other.dt_us,r.dt_us/2);
     fine.push({group:g,host,compound,speed,brush,angle:r.angle,status:r.status,half_status:other.status,
       peak_mm_delta:1000*(other.apex_m-r.apex_m),landing_mm_delta:1000*(other.range_m-r.range_m)});
   }
 }
}
if(!test){
 assert.equal(rows.length,1026);assert.equal(summary.length,54);
 assert.equal(new Set(rows.map(r=>[r.host,r.compound,r.speed,r.brush,r.angle].join('/'))).size,1026);
 assert.equal(fine.length,24);
 table('dist/refinement.csv',fine);
}
console.log(hist,summary.length,'groups',fine.length,'refinements');
table('dist/hand.csv',rows);table('dist/best.csv',summary);
