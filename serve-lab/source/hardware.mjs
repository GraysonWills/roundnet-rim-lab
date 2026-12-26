// Rebuild guard for precomputed Serve Lab shots, measured in SI units.
// Check the per-trial metadata as well as the active main model so that
// unmodified old cases cannot be included by skipping --recompute.
import assert from 'node:assert/strict'
import {mounts,frameBalance} from './physics/mounts.js'

const expected=frameBalance({host:'P',withLip:true})
export const contactColumns=['mount_id','lip_angle_deg','rim_peak_N','lip_peak_N','rim_impulse_Ns','lip_impulse_Ns']
export function contactRow(s){
 return [s.hardware.id,s.hardware.angle,s.contacts.rim?.peak??0,s.contacts.lip?.peak??0,
   s.contacts.rim?.impulse??0,s.contacts.lip?.impulse??0]
}

export function checkHardware(s){
 assert.equal(mounts.P.id,'P07')
 assert.equal(s.hardware?.id,mounts.P.id,'Recompute on P07 before packing')
 assert.equal(s.hardware.angle,17)
 assert(Math.abs(s.hardware.mass-expected.mass)<1e-8)
 assert(Math.abs(s.hardware.xcg-expected.x)<1e-8)
 const {net,rim,lip}=s.contacts
 assert.equal(s.railTouch,!!rim)
 assert.equal(s.lipTouch,!!lip)
 assert.equal(s.kind,lip?'Lip':rim?'Rim':!net?'Miss':!s.exit?'On net':'Net')
 assert.equal(!!s.net,s.kind==='Net')
 const samples=s.frames??s.path
 const times=new Set(samples.map(r=>r[0]))
 assert(samples.length&&samples.every((row,i)=>row.length===(s.frames?13:4)&&
  row.every(Number.isFinite)&&(!i||row[0]>samples[i-1][0])))
 for(const hit of [net,rim,lip])if(hit){
   assert(hit.peak>=.05&&hit.impulse>0)
   assert.equal(hit.windows[0][0],hit.start)
   assert.equal(hit.windows.at(-1)[1],hit.end)
   assert(hit.windows.every(([a,b],i)=>a<=b&&(!i||a>hit.windows[i-1][1])))
   assert(hit.windows.some(([a,b])=>a<=hit.time&&hit.time<=b))
   assert([hit.start,hit.time,hit.end].every(t=>times.has(t)))
 }
 if(s.frames){
   assert.equal(s.duration,samples.at(-1)[0])
   assert.equal(s.land===null,s.range===null)
   if(s.land)assert(Math.abs(Math.hypot(s.land[0],s.land[1])-s.range)<1e-7)
   if(lip)assert(samples.some(f=>Math.abs(f[12])>1e-8))
   if(!lip)assert(samples.every(f=>Math.abs(f[12])<1e-6))
 }
}
