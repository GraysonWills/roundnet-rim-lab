// Run from source, with the original R and L Blender exports in ../models.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {AnimationMixer, Vector3, Quaternion} from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {makeMotion} from '../motion.js'
import {createToss} from './toss.js'
import {createArm} from './arm.js'
const folder=process.argv[2]??'../models'
const V=(...x)=>new Vector3(...x)
const world=([x,y,z])=>V(x,z,-y)
const degrees=180/Math.PI
import {sharp} from '../profiles.mjs'
const testDrive=sharp[0]
for(const side of ['R','L']){
 const free=side==='R'?'L':'R'
 const path=folder+'/'+side
 const b=readFileSync(path+'/study.glb')
 const {frames,clips}=JSON.parse(readFileSync(path+'/track.json'))
 const clip=clips[0]
 const m=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 const root=m.scene,mixer=new AnimationMixer(root)
 const actions=m.animations.map(t=>{const a=mixer.clipAction(t);a.play();a.paused=true;return a})
 const sample=t=>{
   const n=Math.max(0,Math.min(clip.end-1,clip.contact-1+120*t))
   const i=Math.floor(n),j=Math.min(i+1,frames.length-1)
   for(const a of actions){
     const times=a.getClip().tracks[0].times
     a.time=times[i]+(n-i)*(times[j]-times[i])
   }
   mixer.update(0)
 }
 const obj=n=>root.getObjectByName(n+free)
 const pos=n=>obj(n).getWorldPosition(V())
 const mesh=obj('Hand'),p=V()
 const nearest=center=>{
   let gap=Infinity
   for(let j=0;j<mesh.geometry.attributes.position.count;j++){
     mesh.getVertexPosition(j,p).applyMatrix4(mesh.matrixWorld)
     gap=Math.min(gap,p.distanceToSquared(center))
   }
   return Math.sqrt(gap)
 }
 const arm=createArm(root,side)
 const at=t=>{
   const result=motion.pose(t)
   arm(world(result.e),world(result.w))
   root.updateMatrixWorld(true)
 }
 const motion=makeMotion({frames,clip},{hand:side==='R'?1:-1,drive:testDrive})
 const t0=-motion.tau
 assert(world(motion.ballAt(t0)).distanceTo(world(frames[clip.release-1].ball))<1e-8)
 const velocity=(t,h)=>world(motion.ballAt(t+h)).sub(world(motion.ballAt(t))).multiplyScalar(1/h)
 assert(velocity(t0,-1e-6).distanceTo(velocity(t0,1e-6))<.001,'Toss velocity step')
 for(const radius of [.052578,.054]){
   const toss=createToss(root,side,frames,clip,motion,radius)
   const summary={holdMin:Infinity,holdMax:-Infinity,afterMin:Infinity,maxLengthError:0,maxWristBend:0,maxShoulderSwing:0,maxSpeed:0,maxForearmRate:0}
   const seek=t=>{
     sample(t)
     const pose=toss(t)
     at(t)
     return pose
   }
   let prev=null
   // 1 ms samples across the retimed swing, including both ends of follow-through.
   for(let i=-666;i<=150;i++){
     const t=i*.001
     sample(t)
     toss.reset()
     const source=obj('Clavicle').getWorldQuaternion(new Quaternion())
     const lengths=[pos('UpperArm').distanceTo(pos('Clavicle')),pos('Forearm').distanceTo(pos('UpperArm')),pos('Palm').distanceTo(pos('Forearm'))]
     const pose=toss(t)
     at(t)
     const S=pos('UpperArm'),E=pos('Forearm'),W=pos('Palm'),C=pos('Clavicle')
     const links=[C.distanceTo(S),S.distanceTo(E),E.distanceTo(W)]
     summary.maxLengthError=Math.max(summary.maxLengthError,...links.map((x,j)=>Math.abs(x-lengths[j])*1000))
     const finger=V(0,1,0).applyQuaternion(obj('Palm').getWorldQuaternion(new Quaternion()))
     summary.maxWristBend=Math.max(summary.maxWristBend,finger.angleTo(W.clone().sub(E))*degrees)
     summary.maxShoulderSwing=Math.max(summary.maxShoulderSwing,obj('Clavicle').getWorldQuaternion(new Quaternion()).angleTo(source)*degrees)
     const q=obj('Forearm').getWorldQuaternion(new Quaternion())
     if(prev){
       summary.maxSpeed=Math.max(summary.maxSpeed,W.distanceTo(prev.W)*1000)
       summary.maxForearmRate=Math.max(summary.maxForearmRate,q.angleTo(prev.q)*1000*degrees)
     }
     prev={W,q}
     if(t<=-.003&&(i%10===0||t>=t0-.01)){
       const gap=(nearest(world(motion.ballAt(t)))-radius)*1000
       if(t<=t0){
         summary.holdMin=Math.min(summary.holdMin,gap)
         summary.holdMax=Math.max(summary.holdMax,gap)
       }else summary.afterMin=Math.min(summary.afterMin,gap)
     }
     if(pose)assert(pose.W.distanceTo(W)<1e-6)
   }
   seek(t0)
   const atRelease=pos('Palm')
   summary.releaseGap=(nearest(world(motion.ballAt(t0)))-radius)*1000
   seek(t0+.010)
   summary.after10ms=(nearest(world(motion.ballAt(t0+.010)))-radius)*1000
   seek(.2);seek(t0)
   assert(atRelease.distanceTo(pos('Palm'))<1e-6,'Random seek drift')
   seek(t0)
   assert(atRelease.distanceTo(pos('Palm'))<1e-6,'Repeat drift')
   const unmodified=createToss(root,side,frames,clips[1],{tau:.275})
   sample(0);unmodified(0)
   assert(pos('Palm').distanceTo(world(frames[clip.contact-1].free))<1e-5,'Original clip was not restored')
   console.log(side,radius,Object.fromEntries(Object.entries(summary).map(([k,v])=>[k,+v.toFixed(5)])))
   assert(summary.maxLengthError<.001)
   assert(summary.maxWristBend<55&&summary.maxShoulderSwing<45)
   assert(summary.maxSpeed<10&&summary.maxForearmRate<1800)
   assert(summary.holdMin>-.1&&summary.holdMax<.3)
   assert(summary.afterMin>0&&summary.releaseGap>0&&summary.after10ms>3)
 }
}
console.log('Toss support checks passed. Lengths and clearances in mm, speed in m/s, angles and rates in degrees and degrees/s.')
