import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const require=createRequire(import.meta.url)
const threePath=resolve(dirname(require.resolve("three",{paths:[dirname(fileURLToPath(import.meta.url)),resolve(dirname(fileURLToPath(import.meta.url)),'../js')]})),'..')
const T=await import(pathToFileURL(threePath+'/build/three.module.js'))
const {GLTFLoader}=await import(pathToFileURL(threePath+'/examples/jsm/loaders/GLTFLoader.js'))
export async function verify(buf,{fps,clips,frames},onFrame) {
const model=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
console.log('Animations',model.animations.map(a=>[a.name,a.duration,a.tracks.length]))
const player=model.scene
const hardware=player.getObjectByName('P07')
assert(hardware,'Missing P07 reference set')
for(const name of ['CarrierP','PremierFrame','PremierPads','PremierJaw','Dial','Lock','Net','P07Lip','Deck']){
 const part=hardware.getObjectByName(name)
 assert(part?.visible,'Missing P07 component '+name)
}
assert.equal(hardware.getObjectByName('P07Lip').getObjectByName('Deck'),hardware.getObjectByName('Deck'))
assert.equal(hardware.getObjectByName('Net').parent,hardware)
const mixer=new T.AnimationMixer(player)
const actions=model.animations.map(track=>{
 const times=track.tracks[0].times
 assert.equal(times.length,frames.length,'Use frame-by-frame GLB sampling')
 for(let i=0;i<times.length;i++)assert(Math.abs((times[i]-times[0])*fps-i)<.0001,'GLB key times differ from the expected frame rate')
 const action=mixer.clipAction(track)
 action.play()
 action.paused=true
 return action
})
const names=[]
player.traverse(o=>{names.push(o.name)})
const locate=key=>player.getObjectByName(T.PropertyBinding.sanitizeNodeName(key))
const hand=clips[0].hand??'R',free=hand==='R'?'L':'R'
const objects={hip:locate('Pelvis'),shoulder:locate('UpperArm.'+hand),elbow:locate('Forearm.'+hand),wrist:locate('Palm.'+hand),free:locate('Palm.'+free),ball:locate('Ball')}
const errors={}
for(const [name,o] of Object.entries(objects)) {
 assert(o,'Missing '+name+' in GLB. Available names include '+names.join(', '))
 errors[name]={max:0,frame:0}
}
for(let n=1;n<=frames.length;n++) {
 for(const action of actions)action.time=action.getClip().tracks[0].times[n-1]
 mixer.update(0)
 player.updateMatrixWorld(true)
 if(onFrame)onFrame(n,player,T)
 for(const [name,o] of Object.entries(objects)) {
  // The old toss landmark remains an input to the stroke solver, while
  // the baked study ball now follows the actual 17 degree recording.
  const [x,y,z]=frames[n-1][name==='ball'?'p07Ball':name]
  const target=new T.Vector3(x,z,-y)
  const actual=o.getWorldPosition(new T.Vector3())
  const diff=target.distanceTo(actual)*1000
  assert(Number.isFinite(diff),'Invalid position for '+name+' at frame '+n)
  if(diff>errors[name].max)errors[name]={max:diff,frame:n}
 }
}
console.log('Peak landmark error in mm',errors)
for(const c of clips){
 const a=frames[c.release-1],b=frames[c.contact-1]
 const r=Math.hypot(...a.hip.slice(0,2))
 const f=[-a.hip[0]/r,-a.hip[1]/r]
 const right=[f[1],-f[0]]
 const projected=(x,y,u)=>Math.round(((x[0]-y[0])*u[0]+(x[1]-y[1])*u[1])*1000)
 console.log(c.name,'original pose guide in mm',{tossRight:projected(b.ball,a.ball,right),tossForward:projected(b.ball,a.ball,f),hipRight:projected(b.hip,a.hip,right),releaseOffset:projected(a.ball,a.hip,right),contactOffset:projected(b.ball,b.hip,right)})
}
for(const [k,e] of Object.entries(errors))assert(e.max<.01,k+' mismatch at frame '+e.frame)
return errors
}
if(import.meta.url===pathToFileURL(process.argv[1]).href) {
 const [path='study.glb',manifest='track.json']=process.argv.slice(2)
 await verify(readFileSync(path),JSON.parse(readFileSync(manifest)))
}
