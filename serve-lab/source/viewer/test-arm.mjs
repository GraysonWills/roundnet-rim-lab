import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3, Matrix4, Quaternion} from 'three'
import {readFileSync} from 'node:fs'
import {AnimationMixer} from 'three'
import assert from 'node:assert/strict'
import {trimHand} from './trim.js'
import {createArm} from './arm.js'
const V=(...p)=>new Vector3(...p)
const w=([x,y,z])=>V(x,z,-y)
const directory=process.argv[2]??'../models'
let framesChecked=0
const max={landmark:0,original:0,skin:0,repeat:0,twist:0,reset:0}
const same=(a,b,k)=>{const d=a.distanceTo(b);assert(Number.isFinite(d)&&d<1e-5,k+' differs by '+d);max[k]=Math.max(max[k],d)}
for(const key of ['R','L','DR','DL','BR','BL']){
 const side=key.at(-1),free=side==='R'?'L':'R'
 const b=readFileSync(directory+'/'+key+'/study.glb')
 const {frames}=JSON.parse(readFileSync(directory+'/'+key+'/track.json'))
 const m=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 const root=m.scene
 const updateArm=createArm(root,side)
 const g=name=>root.getObjectByName(name+side)
 const mesh=root.getObjectByName('Forearm'+side+'_1')
 const hidden=[]
 root.traverse(o=>{if(o.isSkinnedMesh)assert(o.visible)})
 trimHand(root,side)
 trimHand(root,side)
 root.traverse(o=>{if(o.isSkinnedMesh&&!o.visible)hidden.push(o.name)})
 assert.equal(hidden.length,6)
 assert(hidden.every(k=>k.endsWith(side)))
 assert.equal(mesh.geometry.index.count,5082)
 assert(root.getObjectByName('Hand'+free).visible)
 const mixer=new AnimationMixer(root)
 const actions=m.animations.map(t=>{const a=mixer.clipAction(t);a.play();a.paused=true;return a})
 const spin=(a,b)=>new Quaternion().setFromUnitVectors(a.normalize(),b.normalize())
 // Sample the actual Float32 timestamps as the viewer does. Reconstructing
 // them in double precision steps just past some fast reverse-cut keyframes.
 const keyTime=i=>{
   const lo=Math.floor(i),hi=Math.ceil(i)
   for(const a of actions){
     const times=a.getClip().tracks[0].times
     a.time=times[lo]+(times[hi]-times[lo])*(i-lo)
   }
   mixer.update(0)
 }
 const skin=()=>mesh.getVertexPosition(2,V()).applyMatrix4(mesh.matrixWorld)
 for(let j=0;j<frames.length;j++){
  const i=(j*17)%frames.length
  const f=frames[i]
  keyTime(i)
  const original=updateArm(w(f.elbow),w(f.wrist))
  same(original.shoulder,w(f.shoulder),'original')
  same(original.elbow,w(f.elbow),'original')
  same(original.wrist,w(f.wrist),'original')
  root.updateMatrixWorld(true)
  const before=skin()
  const a=V(.5,.3,.7).normalize(), b=V(.5,.8,.2).normalize()
  const Q1=new Quaternion().setFromAxisAngle(a,.48*Math.cos(i*.06))
  const Q2=new Quaternion().setFromAxisAngle(b,.71*Math.sin(i*.07))
  const E=original.elbow.clone().sub(original.shoulder).applyQuaternion(Q1).add(original.shoulder)
  const W=original.wrist.clone().sub(original.elbow).applyQuaternion(Q2).add(E)
  const rotated=spin(original.wrist.clone().sub(original.elbow),W.clone().sub(E))
  const skinExpected=before.clone().sub(original.elbow).applyQuaternion(rotated).add(E)
  const T0=g('Twist3').getWorldPosition(V())
  const local=g('Twist3').quaternion.clone()
  const expected=T0.sub(original.elbow).applyQuaternion(rotated).add(E)
  keyTime(i)
  const p=updateArm(E,W)
  root.updateMatrixWorld(true)
  same(p.elbow,E,'landmark')
  same(p.wrist,W,'landmark')
  same(p.shoulder,original.shoulder,'landmark')
  same(g('Forearm').getWorldPosition(V()),E,'landmark')
  same(g('Palm').getWorldPosition(V()),W,'landmark')
  same(g('Twist3').getWorldPosition(V()),expected,'twist')
  assert(local.equals(g('Twist3').quaternion))
  same(skin(),skinExpected,'skin')
  keyTime(i)
  const q=updateArm(E,W)
  same(q.elbow,p.elbow,'repeat')
  same(q.wrist,p.wrist,'repeat')
  same(skin(),skinExpected,'repeat')
  updateArm.reset()
  same(g('Forearm').getWorldPosition(V()),w(f.elbow),'reset')
  same(g('Palm').getWorldPosition(V()),w(f.wrist),'reset')
  framesChecked++
 }
 // Also seek through half frames and repeat them with modified target angles.
 for(let i=.5;i<frames.length-1;i+=1) {
  keyTime(i)
  updateArm.reset()
  const ee=g('Forearm').getWorldPosition(V()),ww=g('Palm').getWorldPosition(V())
  updateArm(ee.clone().add(V(.04,-.01,.02)),ww.clone().add(V(-.07,.04,.02)))
  keyTime(i)
  const repeated=updateArm(ee,ww)
  same(repeated.elbow,ee,'repeat')
  same(repeated.wrist,ww,'repeat')
 }
 console.log(key,frames.length,'frames checked.')
}
console.log({framesChecked,errors_m:max})
