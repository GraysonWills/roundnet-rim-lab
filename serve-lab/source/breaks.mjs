import fs from 'node:fs'
import assert from 'node:assert/strict'
import {sharp,grip} from './profiles.mjs'
import {makeMotion} from './motion.js'
import {rigFor} from './load.mjs'
import {strike} from './contact.mjs'
import {settings,run,thin,control} from './model.mjs'
const worker=Number(process.argv[2]||0),jobs=Number(process.argv[3]||1)
const encode=x=>JSON.stringify(x,(k,v)=>typeof v==='number'?+v.toFixed(9):v)
const folder='breaks'
fs.mkdirSync(folder,{recursive:true})
const names=fs.readdirSync('cases').filter(x=>/^[RL][01][PT][1-3][0-3]\.json$/.test(x))
assert.equal(names.length,96)
names.sort((a,b)=>+!a.endsWith('20.json')- +!b.endsWith('20.json') || a.localeCompare(b))
for(const [i,name] of names.entries()){
 if(i%jobs!==worker)continue
 const file=folder+'/'+name
 if(fs.existsSync(file)&&!process.argv.includes('--recompute'))continue
 try{
 const base=JSON.parse(fs.readFileSync('cases/'+name))
 const {hand,j,ball}=base.c.input
 const a={...base.c.input,drive:sharp[j]}
 const motion=makeMotion(rigFor(j,hand),a)
 const c=JSON.parse(encode(strike(a,motion,true)))
 assert(c.dpError<1e-7&&c.dLError<1e-7&&c.slipWork<=0)
 assert(c.hist[0].total===0&&c.hist.at(-1).total===0)
 const std=name.endsWith('20.json')
 function flight(h,mu,omit){
   const s=run(h.pos,h.vel,h.spin,{...settings(ball),origin:h.origin,meshMu:mu,omit})
   assert(s.impulseError<1e-7&&s.angularError<1e-7)
   thin(s)
   return s
 }
 function trial(h,mu){
   const shot=flight(h,mu,null),controls={}
   if(std){
     assert(shot.net)
     for(const k of ['all','vertical','roll','flipvertical','fliproll']){
       const r=flight(h,mu,k)
       controls[k]=control(r)
     }
   }
   return {shot,controls}
 }
 const ref=trial(c,grip[0]),high=trial(c,grip[1]),oldHigh=trial(base.c,grip[1])
 fs.writeFileSync(file,encode({c,ref,high,oldHigh}))
 console.log(base.id,c.axes.map(Math.round).join(' '),...[ref,high,oldHigh].map(x=>x.shot.net?.turn.toFixed(3)??x.shot.kind))
 }catch(e){console.error(name,e);process.exitCode=1}
}
