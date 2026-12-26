// Integrity and content checks for the public Serve Lab data.
import {readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {verify} from './serve-lab/source/viewer/verify.mjs'
import {checkHardware} from './serve-lab/source/hardware.mjs'
import {netWeave} from './serve-lab/source/physics/net-specs.js'
import {bedMap} from './serve-lab/source/viewer/surface.js'
const read=name=>readFileSync('dist/serve-data/'+name)
const idx=JSON.parse(read('index.json'))
const seen=new Set()
function data(file){
 assert.match(file,/^[\w-]+\.[a-f0-9]{16}\.bin$/)
 const b=read(file)
 assert.equal(createHash('sha256').update(b).digest('hex').slice(0,16),file.split('.')[1])
 seen.add(file)
 return gunzipSync(b)
}
assert.equal(idx.fps,120)
const angles=new Map()
const outcomes={Net:0,Rim:0,Lip:0,Miss:0}
let controls=0
function checkShot({shot,controls:matched}){
 checkHardware(shot)
 assert(shot.land)
 assert.equal(!!shot.surface,shot.lipTouch)
 if(shot.surface){
   const {t,data,stride}=shot.surface
   assert.equal(stride,642*3+netWeave().points.length)
   assert.equal(Buffer.from(data,'base64').length,2*stride*t.length)
   assert(t.includes(shot.contacts.lip.time))
   assert(t.every((v,i)=>!i||v>t[i-1]))
 }
 for(const control of Object.values(matched)){
   checkHardware(control)
   controls++
 }
}
for(const id of ['R','L','DR','DL','BR','BL']){
 const track=JSON.parse(data(idx.sets[id]))
 await verify(data(idx.assets[id]),track,(n,scene)=>{
   if(n===1)bedMap(scene.getObjectByName('Net').geometry.attributes.position.array)
 })
 for(const clip of track.clips){
   assert.equal(clip.hand,id.at(-1))
   const serve=Number(clip.id[1])
   for(const ball of ['T','P'])for(const digits of [1,2,3])for(const variant of [0,1,2,3]){
     const key=clip.id+ball+digits+variant
     const r=JSON.parse(data(idx.study[key]))
     assert.equal(r.id,key)
     assert.equal(!!r.extra,serve<2)
     for(const c of [r.c,r.extra?.c].filter(Boolean)){
       assert.equal(c.input.finish,digits)
       assert.equal(c.input.ball,ball)
       assert.equal(c.input.j,serve)
       assert.equal(Buffer.from(c.xyz,'base64').length,c.hist.length*642*6)
     }
     for(const trial of [r,r.extra?.high,r.extra?.ref,r.extra?.oldHigh].filter(Boolean)){
       checkShot(trial)
       outcomes[trial.shot.kind]++
     }
     if(!r.extra)continue
     const {ref,high,oldHigh}=r.extra
     for(const [swing,grip,{shot}] of [['Original',0.12,r],['Original',0.35,oldHigh],['Sharp',0.12,ref],['Sharp',0.35,high]]){
       angles.set([key,swing,grip].join('/'),shot.net?.turn)
       if(digits===2&&!variant&&swing==='Sharp'&&grip===0.35){
         assert(shot.net)
         assert.equal(Math.sign(shot.net.turn),(serve?-1:1)*(clip.hand==='R'?1:-1))
         assert(Math.abs(shot.net.turn)>=(serve?20:45))
       }
     }
   }
 }
}
assert.deepEqual(outcomes,{Net:270,Rim:80,Lip:2,Miss:128})
assert.equal(controls,200)
const edge=JSON.parse(data(idx.edge))
checkShot(edge)
assert.equal(edge.shot.kind,'Lip')
assert.equal(edge.bare.kind,'Rim')
assert.equal(edge.bare.hardware.angle,null)
for(const key of ['p','v','spin','handoff'])assert.deepEqual(edge.shot[key],edge.bare[key])
const paired=read('edge.csv').toString().trim().split('\n').slice(1).map(l=>l.split(','))
assert.equal(paired.length,4)
for(const [i,row] of paired.entries()){
 const shot=i%2?edge.shot:edge.bare
 assert.equal(row[1],i%2?'17':'bare')
 assert(Math.abs(+row[6]-shot.range)<.001&&Math.abs(+row[7]-shot.apex)<.001)
}
assert.equal(seen.size,205)
assert.deepEqual(new Set(readdirSync('dist/serve-data').filter(f=>f.endsWith('.bin'))),seen)
for(const [file,n] of [['original-trials',192],['original-controls',16],['breaks',384],['sensitivity',20]]){
 const [head,...lines]=read(file+'.csv').toString().trim().split(/\r?\n/)
 assert.equal(lines.length,n)
 if(file==='breaks')for(const l of lines){
   const row=l.split(','),key=[row[0],row[4],row[5]].join('/')
   assert(angles.has(key))
   const value=row[head.split(',').indexOf('turn_left_deg')]
   if(value==='')assert.equal(angles.get(key),undefined)
   else assert(Math.abs(+value-angles.get(key))<1e-6,key)
   angles.delete(key)
 }
}
assert.equal(angles.size,0)
console.log('Serve Lab passed. Checked 205 files, six P07 rigs, 480 outcomes, 200 spin controls, the paired cut and five tables.')
