// Verify the two glTF exports at each frame, including the loaded net and rigid tilt.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {verify} from '../source/viewer/verify.mjs'
const [output,...keys]=process.argv.slice(2)
assert(output,'Usage: node serve-lab/rigs/check.mjs <output> [R L DR DL BR BL]')
for(const id of keys.length?keys:['R','L','DR','DL','BR','BL']){
 const read=file=>readFileSync(join(output,id,file))
 const {samples}=JSON.parse(read('samples.json'))
 const track=JSON.parse(read('track.json'))
 const side=id.at(-1)
 assert.equal(track.frames.length,samples.length)
 for(const name of ['study.glb','standalone.glb']){
   const rig=read(name)
   const raw=JSON.parse(rig.subarray(20,20+rig.readUInt32LE(12)))
   assert(!raw.nodes.some(n=>n.name?.startsWith('Attachment')))
   assert.deepEqual(raw.nodes.find(n=>n.name==='P07').extras.hardware.id,'P07')
   if(name==='standalone.glb'){
     assert.equal(raw.animations.length,1)
     // Standalone receivers do not run the browser's elbow/palm retargeter.
     for(const [i,f] of track.frames.entries()){
       const a=samples[i].arm
       f.wrist=a.w;f.elbow=a.e
       f.free=a.armPose['Palm.'+(side==='R'?'L':'R')].p
     }
   }
   let events=0,maxSag=0
   await verify(rig,track,(n,scene,T)=>{
     const s=samples[n-1],body=scene.getObjectByName('P07'),deck=scene.getObjectByName('P07Lip')
     const coords=body.position
     assert(Math.hypot(coords.x-s.offset[0],coords.y-s.offset[2],coords.z)<1e-7)
     assert(Math.abs(body.rotation.z+s.tilt)<1e-7)
     assert(Math.abs(deck.position.y-s.lipZ)<1e-7)
     if(!s.depth)return
     events++
     const net=scene.getObjectByName('Net')
     const pos=net.geometry.attributes.position
     const v=new T.Vector3()
     for(let k=0;k<pos.count;k+=29){
       const x=pos.getX(k),y=pos.getY(k),z=pos.getZ(k)
       const edge=Math.min(1,Math.max(0,(.4572-Math.hypot(x,z))/.034))
       const sag=s.depth*edge*Math.exp(-.5*((x+s.x-s.p[0])**2+(z+s.p[1])**2)/.108**2)
       net.getVertexPosition(k,v)
       assert(Math.abs(v.y-y+sag)<1e-6,'Unexpected sag at '+n+'/'+k)
       maxSag=Math.max(maxSag,sag)
     }
   })
   assert(events&&maxSag>.001)
   console.log('Verified',id,name,'loaded frames',events,'sampled sag (mm)',1000*maxSag)
 }
}
