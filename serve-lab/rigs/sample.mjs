// Sample the Serve Lab player, including its actual toss and hand solver, at 120 Hz.
import assert from 'node:assert/strict'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {AnimationMixer,Quaternion,Vector3,Object3D} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {makeMotion} from '../source/motion.js'
import {shell} from '../source/physics/soft-geometry.js'
import {contactScene,endRotation} from '../source/viewer/impact.js'
import {createToss} from '../source/viewer/toss.js'
import {createArm} from '../source/viewer/arm.js'

const [lab,output,...keys]=process.argv.slice(2)
assert(lab && output,'Usage: node serve-lab/rigs/sample.mjs <unpacked lab> <output> [R L DR DL BR BL]')
const read=(...parts)=>JSON.parse(readFileSync(join(lab,...parts)))
const vec=([x,y,z])=>new Vector3(x,z,-y)
const xyz=p=>[p.x,-p.z,p.y]
const quat=q=>[q.w,q.x,-q.z,q.y]
const round=(key,v)=>typeof v==='number'?Number(v.toFixed(10)):v
const fps=120
const {units,faces}=shell('T',3)

// Integrate the recorded spin on the same time grid as player.js, independent
// of the coarser 120 Hz sampling grid used for Blender and the GLB.
function trace(rows,c,mesh){
 const q=endRotation(c)
 const poses=rows.map((a,i)=>{
   if(i){
     const b=rows[i-1],w=vec(a.slice(4)).add(vec(b.slice(4))).multiplyScalar((a[0]-b[0])*.5)
     const angle=w.length()
     if(angle)q.premultiply(new Quaternion().setFromAxisAngle(w.normalize(),angle))
   }
   return q.clone()
 })
 return t=>{
   let i=1
   while(i<rows.length-1&&rows[i][0]<t)i++
   const a=rows[i-1],b=rows[i],f=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]||1)))
   const sample=a.map((x,k)=>x+f*(b[k]-x))
   mesh.position.copy(vec(sample.slice(1,4)))
   mesh.quaternion.copy(poses[i-1]).slerp(poses[i],f)
   return sample
 }
}

for(const key of keys.length?keys:['R','L','DR','DL','BR','BL']){
 const track=read('models',key,'track.json')
 assert.equal(track.fps,fps)
 const buf=readFileSync(join(lab,'models',key,'study.glb'))
 const {scene,animations}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 const mixer=new AnimationMixer(scene)
 const acts=animations.map(track=>{const a=mixer.clipAction(track);a.play();a.paused=true;return a})
 const side=key.at(-1),other=side==='R'?'L':'R'
 const arm=createArm(scene,side)
 const samples=[],clips=[],frames=[],stats=[]
 let sourceFrame=1
 for(const original of track.clips){
   const id=original.id+'T20'
   const trial=read('source',+original.id[1]<2?'breaks':'cases',id+'.json')
   const c=trial.c,shot=(trial.high??trial).shot
   assert.equal(shot.hardware?.id,'P07',id+' needs a new run')
   assert.equal(shot.hardware.angle,17)
   assert.equal(shot.frames[0].length,13)
   assert.equal(c.input.ball,'T')
   const motion=makeMotion({clip:original,frames:track.frames},c.input)
   const toss=createToss(scene,side,track.frames,original,motion,c.R)
   let skin
   const ball=new Object3D()
   ball.deform=xyz=>{skin=xyz&&Array.from(xyz)}
   const impact=contactScene(c,ball,motion)
   const flight=trace(shot.frames,c,ball)
   const shift=frames.length+1-original.start
   const clip={...original}
   for(const field of ['start','contact','release','elbow'])clip[field]+=shift
   clip.poseEnd=(original.poseEnd??original.end)+shift
   clip.end=Math.max(clip.poseEnd,clip.contact+Math.ceil(fps*(c.time+shot.duration)))
   clips.push(clip)
   const markers={Set:clip.start,Toss:clip.contact-Math.round(motion.tau*fps),Strike:clip.contact,
     Release:clip.contact+Math.round(fps*c.last),End:clip.end}
   if(shot.entry)markers.Net=clip.contact+Math.round(fps*(c.time+shot.entry.t))
   if(shot.exit)markers.Exit=clip.contact+Math.round(fps*(c.time+shot.exit.t))
   stats.push({id,angle:17,radius:c.R,markers,xcg:shot.hardware.xcg,kind:shot.kind})
   for(let i=clip.start;i<=clip.end;i++){
     const t=(i-clip.contact)/fps,k=Math.min(i,clip.poseEnd)-shift-1
     for(const a of acts)a.time=a.getClip().tracks[0].times[k]
     mixer.update(0);toss(t)
     const pos=motion.pose(t)
     const {elbow,wrist}=arm(vec(pos.e),vec(pos.w))
     const delta=wrist.clone().sub(vec(pos.w))
     const pose={w:wrist,d:vec(pos.d),a:vec(pos.a),n:vec(pos.n),
       chains:pos.chains.map(row=>row.map(v=>vec(v).add(delta)))}
     const {phase}=impact(t,{pose(){}},pose,flight)
     const p=xyz(ball.position)
     const f=phase??Array(13).fill(0)
     const [x,h,tilt,lipZ]=f.slice(9,13)
     const depth=f[7]>.0001?Math.max(f[7],.2032+c.R-p[2]+h-tilt*(p[0]-x-shot.hardware.xcg)):0
     const d=Math.max(0,Math.min(f[8]/c.R,.26))
     const armPose={}
     for(const bone of ['Clavicle'+other,'UpperArm'+other,'Forearm'+other,'Palm'+other,'UpperArm'+side,'Forearm'+side]){
       const o=scene.getObjectByName(bone),{w,x,y,z}=o.getWorldQuaternion(new Quaternion())
       // glTF's bone-local axes are unchanged. Apply the Y-up to Z-up basis
       // to the world matrix on the left, unlike a mesh rotation.
       armPose[bone.slice(0,-1)+'.'+bone.at(-1)]={
         p:xyz(o.getWorldPosition(new Vector3())),
         q:[w-x,w+x,y-z,y+z].map(v=>v*Math.SQRT1_2)
       }
     }
     const sample={source:sourceFrame+Math.min(i,clip.poseEnd)-clip.start,p,q:quat(ball.quaternion),skin,d,
       offset:[x-.139*tilt,0,h+tilt*shot.hardware.xcg],tilt,lipZ,x,depth,
       arm:{e:xyz(elbow),w:xyz(wrist),d:pos.d,n:pos.n,a:pos.a,
         chains:pose.chains.map(row=>row.map(xyz)),armPose}}
     samples.push(sample)
     frames.push({...track.frames[k],p07Ball:p})
   }
   assert(Math.hypot(...samples.at(-1).p.map((v,j)=>v-shot.frames.at(-1)[j+1]))<1e-7)
   sourceFrame+=clip.poseEnd-clip.start+1
   toss.reset();arm.reset()
 }
 const folder=join(output,key)
 mkdirSync(folder,{recursive:true})
 const out={fps,clips,frames}
 writeFileSync(join(folder,'track.json'),JSON.stringify(out))
 writeFileSync(join(folder,'samples.json'),JSON.stringify({
   samples,stats,sphere:{units:Array.from(units),faces:Array.from(faces)}
 },round))
 console.log(key,stats.map(m=>[m.id,m.markers,m.kind]))
}
