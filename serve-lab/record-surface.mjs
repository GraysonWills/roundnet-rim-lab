// Keep resolved 642-node shell and cord motion for the short lip close-up.
// Re-integrate only trajectories with contact. Verify against the compact path.
import assert from 'node:assert/strict'
import {approach,settings,shellInput} from './source/model.mjs'
import {simulate,weave} from './source/physics/soft-physics.js'
export function recordSurface(shot,c,meshMu=.12){
 if(!shot.lipTouch)return
 const q={...settings(c.input.ball),origin:c.origin,meshMu}
 const start=approach(c.pos,c.vel,c.spin,.38,q)
 const output=simulate(shellInput(q,start,c.spin),true)
 const lip=shot.contacts.lip
 assert(Math.abs(output.stats[3].peak-lip.peak)<.00001)
 const frames=output.frames
  .filter(f=>f.time+start.t>=lip.start-.025&&f.time+start.t<=lip.end+.029)
  .sort((a,b)=>a.time-b.time).filter((f,i,a)=>!i||a[i-1].time!==f.time)
 assert(frames.some(f=>Math.abs(start.t+f.time-lip.time)<1e-8))
 const stride=642*3+weave.points.length
 const data=new Int16Array(frames.length*stride)
 function put(i,mm){
   const n=Math.round(mm*100)
   assert(Number.isFinite(n)&&Math.abs(n)<32768)
   data[i]=n
 }
 const t=frames.map((f,i)=>{
   const p=[f.x,f.y,f.z]
   assert.equal(f.xyz.length,642*3)
   assert.equal(f.net.length,weave.points.length)
   for(let j=0;j<f.xyz.length;j++)put(i*stride+j,f.xyz[j]-1000*p[j%3])
   for(let j=0;j<f.net.length;j++)put(i*stride+f.xyz.length+j,f.net[j])
   return +(f.time+start.t).toFixed(9)
 })
 shot.surface={stride,t,data:Buffer.from(data.buffer).toString('base64')}
}
