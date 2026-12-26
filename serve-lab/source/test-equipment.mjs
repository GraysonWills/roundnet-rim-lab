// Run from serve-lab/source after unpacking. These are contact regressions,
// not additional serve outcomes or predictions about a physical mount.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {simulate} from './physics/soft-physics.js'
import {shell} from './physics/soft-geometry.js'
import {approach,run,settings,shellInput,thin} from './model.mjs'
import {checkHardware} from './hardware.mjs'
import {grip} from './profiles.mjs'

// The same radial descent lands on the installed +X segment only. The
// ball has finite width, so probe well beyond its radius on either side.
for(const degrees of [0,14,-14,180]){
 const c=Math.cos(degrees*Math.PI/180),s=Math.sin(degrees*Math.PI/180)
 const shot=thin(run([.32*c,.32*s,.41],[6*c,6*s,-4],[0,0,0],settings('T')))
 checkHardware(shot)
 assert.equal(shot.lipTouch,degrees===0)
 assert.equal(shot.railTouch,false)
 assert.equal(shot.kind,degrees===0?'Lip':'Miss')
 if(degrees===0)assert(shot.contacts.lip.impulse>0&&shot.frames.some(f=>f[12]<0))
}

// Separate solves for the full material mesh and the stored reduced path.
// Check all 642 shell vertices in every full display frame. Float32 export
// and decimal rounding in the stored paths account for the tolerances.
for(const id of ['R1T11','L1T11']){
 const {c,high:{shot}}=JSON.parse(readFileSync('breaks/'+id+'.json'))
 checkHardware(shot)
 assert(shot.lipTouch&&shot.railTouch&&shot.contacts.net)
 const q={...settings(c.input.ball),meshMu:grip[1],origin:c.origin}
 const start=approach(c.pos,c.vel,c.spin,.38,q)
 const r=simulate(shellInput(q,start,c.spin),true)
 const {area}=shell(c.input.ball,3,q.diameter)
 const A=area.reduce((a,b)=>a+b)
 const path=new Map(shot.frames.map(row=>[Math.round(row[0]*1e9),row]))
 let maxCenter=0,matched=0
 const observed=new Set()
 for(const f of r.frames){
   const center=[0,0,0]
   assert.equal(f.xyz.length,3*area.length)
   for(let j=0;j<f.xyz.length;j++)center[j%3]+=f.xyz[j]*.001*area[Math.floor(j/3)]/A
   maxCenter=Math.max(maxCenter,Math.hypot(center[0]-f.x,center[1]-f.y,center[2]-f.z))
   const t=Math.round((f.time+start.t)*1e9),row=path.get(t)
   if(!row)continue
   observed.add(t)
   matched++
   const actual=[f.x,f.y,f.z,f.wx,f.wy,f.wz,f.sag*.001,f.dent*.001,f.X,f.H,f.tilt,f.lipZ]
   assert(actual.every((v,i)=>Math.abs(v-row[i+1])<1e-8))
 }
 assert(maxCenter<1e-7&&matched>100)
 for(const hit of Object.values(shot.contacts))assert(observed.has(Math.round(hit.time*1e9)))
 console.log(id,'full mesh frames',r.frames.length,'stored path matches',matched,'max center error (m)',maxCenter)
}
