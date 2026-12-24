// Integrity and content checks for the public Serve Lab data.
import {readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {verify} from './serve-lab/source/viewer/verify.mjs'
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
for(const id of ['R','L','DR','DL','BR','BL']){
 const track=JSON.parse(data(idx.sets[id]))
 await verify(data(idx.assets[id]),track)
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
assert.equal(seen.size,204)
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
console.log('Serve Lab passed. Verified all 204 data files, all six rigs, four tables and 384 signed turns or unavailable outcomes.')
