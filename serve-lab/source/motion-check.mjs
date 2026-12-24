// From the source directory run node motion-check.mjs. Tests hand clearance
// outside the soft contact interval, using a relaxed spherical envelope.
// The two forearm checks use approximate radii. The skin test below covers
// all vertices of the rendered active hand and nails at four critical times.
import {makeMotion,radii} from './motion.js'
import {rigFor} from './load.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const models=fs.existsSync('models/R/track.json')?'models':'../models'
const v=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],w=(a,f)=>[a[0]*f,a[1]*f,a[2]*f]
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=v=>Math.sqrt(dot(v,v)),clamp=(a,b,c)=>Math.max(b,Math.min(c,a))
function closer(B,p){
 let r=v(B,p.w)
 let u=clamp(dot(r,p.d),.018,.078),a=clamp(dot(r,p.a),-.026,.026)
 let gap=len(v(v(r,w(p.d,u)),w(p.a,a)))-.013,id='palm'
 function cap(A,C,radius,name){
  const x=v(B,A),d=v(C,A),g=len(v(x,w(d,clamp(dot(x,d)/dot(d,d),0,1))))-radius
  if(g<gap){gap=g;id=name}
 }
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)cap(p.chains[i][j],p.chains[i][j+1],radii[i]*.001*(1-j*.02),i+'.'+j)
 cap(p.e,p.w,.032,'arm');cap(p.s,p.e,.052,'upper')
 return {gap,id}
}
const angle=(v1,v2)=>Math.acos(clamp(dot(v1,v2)/len(v1)/len(v2),-1,1))*180/Math.PI
const sharp=process.argv.includes('--sharp'),folder=sharp?'breaks':'cases'
function readTrial(f){
 const r=JSON.parse(fs.readFileSync(folder+'/'+f))
 return sharp?{id:f.split('.')[0],c:r.c,shot:r.high.shot}:r
}
let records=[]
for (const f of fs.readdirSync(folder)){
 if(!f.match(/^[RL]/))continue
 const {id,c,shot}=readTrial(f)
 const rig=rigFor(c.input.j,c.input.hand,models),{pose,ballAt}=makeMotion(rig,c.input)
 const dt=.0005
 const e={id}
 function max(k,val,t){if(!e[k]||e[k][0]<val)e[k]=[+val.toFixed(3),+(t*1e3).toFixed(2)]}
 function min(k,val,t,name){if(!e[k]||e[k][0]>val)e[k]=[+val.toFixed(3),+(t*1e3).toFixed(2),name]}
 let last,vel,prevf=1
 for(let i=-1000;i<=1000;i++){
  const t=i*dt,p=pose(t)
  let B
  if(t<-.003)B=ballAt(t)
  else if(t>=c.time){
   const tf=t-c.time
   while(prevf<shot.frames.length-1&&shot.frames[prevf][0]<tf)prevf++
   const a=shot.frames[prevf-1],b=shot.frames[prevf]
   const k=(tf-a[0])/(b[0]-a[0])
   B=[1,2,3].map(j=>(1-k)*a[j]+k*b[j])
  }
  if(B){const {gap,id}=closer(B,p);min(t<0?'pre':t<c.time+.01?'release':'after',(gap-c.R)*1e3,t,id)}
  const fore=v(p.w,p.e),upper=v(p.e,p.s)
  max('wristBend',angle(fore,p.d),t);max('elbowBend',angle(upper,fore),t)
  if(last){
   const speed={w:v(p.w,last.w),e:v(p.e,last.e),tip:v(p.chains[1][3],last.chains[1][3])}
   for(let k in speed){
    speed[k]=w(speed[k],1/dt)
    max(k,len(speed[k]),t)
    if(vel)max(k+'acc',len(v(speed[k],vel[k]))/dt,t)
   }
   vel=speed
   max('palmDegSec',angle(p.n,last.n)/dt,t)
   max('digitDegSec',angle(p.d,last.d)/dt,t)
  }
  last=p
 }
 records.push(e)
}

assert.equal(records.length,sharp?96:192)
const worst={}
for(const k of Object.keys(records[0]).slice(1)){
  const sign=['pre','release','after'].includes(k)?1:-1
  const row=records.reduce((a,b)=>sign*a[k][0]<sign*b[k][0]?a:b)
  worst[k]=[row.id,...row[k]]
  assert(Number.isFinite(row[k][0]))
}
assert(records.every(r=>r.pre[0]>0&&r.release[0]>0&&r.after[0]>0))
// Loose regression checks catch a sudden sign inversion, not physiological limits.
assert(records.every(r=>r.wristBend[0]<90&&Math.max(r.palmDegSec[0],r.digitDegSec[0])*.0005<10))
console.log('Worst kinematics among',records.length,'trials. Each metric gives case, value and milliseconds relative to contact.')
console.log('Clearances in mm, speed in m/s, acceleration in m/s², angles in degrees or degrees/s.')
console.log(worst)

import {makeHand} from './viewer/hand.js'
import {Vector3} from 'three'
const world=([x,y,z])=>new Vector3(x,z,-y)
const surfaces={L:makeHand(-1),R:makeHand(1)}
let minimum=[1],previous=[1],before=[1]
for(const f of fs.readdirSync(folder)){
 const {id,c,shot}=readTrial(f)
 const hand=surfaces[id[0]],motion=makeMotion(rigFor(c.input.j,c.input.hand,models),c.input)
 for(const t of [-.003,c.time,c.time+.002,c.time+.005]){
   const {w,d,n,a,chains}=motion.pose(t)
   hand.pose({w:world(w),d:world(d),n:world(n),a:world(a),chains:chains.map(ch=>ch.map(world))})
   const alpha=(t-c.time)/shot.frames[1][0]
   const B=t<0?world(motion.ballAt(t)):world(c.pos).lerp(world(shot.frames[1].slice(1,4)),alpha)
   for(const child of hand.children){
    const xyz=child.geometry.attributes.position.array
    let min=10
    for(let i=0;i<xyz.length;i+=3){
      const D=(xyz[i]-B.x)**2+(xyz[i+1]-B.y)**2+(xyz[i+2]-B.z)**2
      if(D<min)min=D
    }
    const gap=Math.sqrt(min)-c.R
    let row=[gap,id,t,child.name]
    if(t<0){if(gap<before[0])before=row}
    else if(t===c.time){if(gap<minimum[0])minimum=row}
    else if(gap<previous[0])previous=row
   }
 }
}
const label=([gap,id,t,name])=>[id,+(gap*1000).toFixed(3),+(t*1000).toFixed(3),name]
console.log('Skin gaps vs a relaxed sphere in mm and time in ms',{before:label(before),handoff:label(minimum),later:label(previous)})
assert(before[0]>0&&minimum[0]>0&&previous[0]>0)
