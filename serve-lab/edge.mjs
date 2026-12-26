// Run from serve-lab/source after packing the standard data. This one extra
// target is separate from the unmodified grip and spin experiment.
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {makeMotion} from './source/motion.js'
import {setup,rigFor} from './source/load.mjs'
import {strike} from './source/contact.mjs'
import {run,settings,thin} from './source/model.mjs'
import {recordSurface} from './record-surface.mjs'
const destination=process.argv[2]
assert(destination,'Pass the directory containing the packed index.json')
const indexFile=join(destination,'index.json')
const index=JSON.parse(readFileSync(indexFile))
const round=data=>JSON.stringify(data,(k,v)=>typeof v==='number'?+v.toFixed(9):v)
const input=setup(0,{finish:2})
// Aim the ORIGINAL cut near the far cord line, keeping speed scale, wrist,
// toss and finger drive unchanged. Neither trajectory is steered in flight.
input.drive=input.drive.slice()
input.drive[1]=-.21794824963798495
input.drive[2]=.237889038514133
const c=JSON.parse(round(strike(input,makeMotion(rigFor(0),input),true)))
assert(c.dpError<1e-7 && c.dLError<1e-7 && c.slipWork<=0)
function solve(withLip,dt){
 const s=run(c.pos,c.vel,c.spin,{...settings('T'),origin:c.origin,withLip,dt})
 assert.equal(s.hardware.id,'P07')
 assert.equal(s.lipTouch,withLip)
 assert(s.railTouch && s.contacts.net && s.land && s.range>0)
 assert(s.impulseError<1e-7 && s.angularError<1e-7 && s.slip<=0)
 assert(s.frames.every((row,i)=>row.length===13 && row.every(Number.isFinite) && (!i||row[0]>s.frames[i-1][0])))
 if(withLip)assert(s.contacts.net.start<s.contacts.rim.start && s.contacts.rim.start<s.contacts.lip.start && s.contacts.lip.peak>1)
 return thin(s)
}
const results=[]
for(const step of [25,12.5]){
 const dt=step/1e6
 const shot=solve(true,dt),bare=solve(false,dt)
 assert.deepEqual(shot.p,bare.p)
 assert.deepEqual(shot.v,bare.v)
 assert.deepEqual(shot.spin,bare.spin)
 assert.equal(shot.handoff,bare.handoff)
 results.push({step,shot,bare})
}
const csv=['step_us,lip_angle_deg,net_peak_N,rim_peak_N,lip_peak_N,lip_impulse_Ns,landing_radius_m,flight_apex_m']
for(const {step,shot,bare} of results)for(const s of [bare,shot]){
 const {net,rim,lip}=s.contacts
 csv.push([step,s.hardware.angle??'bare',net.peak,rim.peak,lip?.peak??0,lip?.impulse??0,s.range,s.apex].map(x=>typeof x==='number'?+x.toFixed(8):x).join(','))
}
console.log(csv.join('\n'))
const {shot,bare}=results[0]
recordSurface(shot,c)
const bytes=gzipSync(round({id:'R0T20-edge',c,shot,bare,controls:{}}))
const rev=createHash('sha256').update(bytes).digest('hex').slice(0,16)
index.edge='edge.'+rev+'.bin'
writeFileSync(join(destination,index.edge),bytes)
writeFileSync(join(destination,'edge.csv'),csv.join('\n')+'\n')
writeFileSync(indexFile,JSON.stringify(index,null,2)+'\n')
