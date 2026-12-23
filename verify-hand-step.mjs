// Compare the computed hand release against a half-step solve for each preset.
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {strict as assert} from 'node:assert';
import {simulate} from './dist/soft-physics.js';
import {spin,presets} from './dist/studio-inputs.js';
import {decode} from './dist/replay-codec.js';
const rows=['set,shot,dt_us,release_rpm,half_step_rpm,total_change_rpm,vector_change_rpm,peak_hand_dent_change_mm'];
for(const host of ['P','T'])for(const id of Object.keys(presets)){
 const {q,handExit,dt}=decode(gunzipSync(readFileSync('dist/replays/'+host+'-'+id+'.bin')));
 const base=simulate({...q,probe:true},false),fine=simulate({...q,probe:true,dt:dt/2},false);
 const a=spin(base.handExit),b=spin(fine.handExit);
 assert.deepEqual(base.handExit,handExit);
 const change=Math.abs(a.total-b.total);
 const error=Math.hypot(...['twist','top','side'].map(i=>a[i]-b[i]));
 assert(change<12&&error<15,'review timestep sensitivity for '+host+' '+id);
 rows.push([host,id,...[dt*1e6,a.total,b.total,change,error,Math.abs(base.peakDent-fine.peakDent)].map(x=>x.toFixed(4))].join(','));
}
const file='dist/hand-step.csv',data=rows.join('\n')+'\n';
if(process.argv.includes('--write'))writeFileSync(file,data);
else assert.equal(data,readFileSync(file,'utf8'));
console.log(data);
