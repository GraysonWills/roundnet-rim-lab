// Split a Serve Lab review package into independently cacheable web replays.
// Usage: node pack-data.mjs <Swing-lab directory> <output directory>
import assert from 'node:assert/strict'
import {checkHardware} from './source/hardware.mjs'
import {createHash} from 'node:crypto'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {gzipSync} from 'node:zlib'
import {recordSurface} from './record-surface.mjs'
import {grip} from './source/profiles.mjs'

const [source,output]=process.argv.slice(2)
assert(source&&output,'Usage: node pack-data.mjs <Swing-lab directory> <output directory>')
mkdirSync(output,{recursive:true})
const read=(...parts)=>readFileSync(join(source,...parts))
const json=(...parts)=>JSON.parse(read(...parts))
const index={fps:120,sets:{},assets:{},study:{}}
let bytes=0

function save(prefix,data){
  // Opaque binary files keep the gzip framing intact on both static hosts.
  const packed=gzipSync(Buffer.isBuffer(data)?data:JSON.stringify(data),{level:6})
  const rev=createHash('sha256').update(packed).digest('hex').slice(0,16)
  const file=prefix+'.'+rev+'.bin'
  writeFileSync(join(output,file),packed)
  bytes+=packed.length
  return file
}

function checkContact(c,clip,ball,finish){
  assert.equal(c.input.hand,clip.hand==='R'?1:-1)
  assert.equal(c.input.j,Number(clip.id[1]))
  assert.equal(c.input.ball,ball)
  assert.equal(c.input.finish,finish)
  assert.equal(c.pads.length,6)
  assert.equal(Buffer.from(c.xyz,'base64').length,c.hist.length*642*3*2)
}

function checkFlight({shot,controls}){
  checkHardware(shot)
  for(const comparison of Object.values(controls))checkHardware(comparison)
}

for(const key of ['R','L','DR','DL','BR','BL']){
  const track=json('models',key,'track.json')
  const glb=read('models',key,'study.glb')
  assert.equal(glb.toString('ascii',0,4),'glTF')
  assert.equal(glb.readUInt32LE(8),glb.length)
  assert.equal(track.fps,index.fps)
  assert.equal(track.clips.length,key.length===2?1:2)
  for(const [i,clip] of track.clips.entries()){
    // Match the offline player's clip IDs and elbow landmark.
    const take=key[0]==='D'?2:key[0]==='B'?3:i
    clip.hand=key.at(-1)
    clip.id=clip.hand+take
    clip.elbow=clip.contact-7
    for(const ball of ['P','T'])for(const finish of [1,2,3])for(let variant=0;variant<4;variant++){
      const id=clip.id+ball+finish+variant
      const run=json('source','cases',id+'.json')
      assert.equal(run.id,id)
      checkContact(run.c,clip,ball,finish)
      checkFlight(run)
      recordSurface(run.shot,run.c,grip[0])
      if(take<2){
        run.extra=json('source','breaks',id+'.json')
        checkContact(run.extra.c,clip,ball,finish)
        for(const profile of ['ref','high','oldHigh']){
          const study=run.extra[profile]
          checkFlight(study)
          recordSurface(study.shot,profile==='oldHigh'?run.c:run.extra.c,grip[profile==='ref'?0:1])
        }
      }
      index.study[id]=save('case-'+id,run)
    }
  }
  index.sets[key]=save('track-'+key,track)
  index.assets[key]=save('rig-'+key,glb)
}

assert.equal(Object.keys(index.study).length,192)
// Publish the map last so an interrupted run leaves the previous map usable.
writeFileSync(join(output,'index.json'),JSON.stringify(index,null,2)+'\n')
console.log('Packed 6 rigs, 6 tracks and 192 replays ('+bytes+' compressed bytes).')
