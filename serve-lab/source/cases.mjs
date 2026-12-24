import fs from 'node:fs'
import assert from 'node:assert/strict'
import {makeMotion} from './motion.js'
import {setup,rigFor} from './load.mjs'
import {strike} from './contact.mjs'
import {settings,run} from './model.mjs'
const worker=Number(process.argv[2]||0),jobs=Number(process.argv[3]||1)
const variants=[{}, {arm:.91}, {turn:.55}, {curl:0}]
let index=0
fs.mkdirSync('cases',{recursive:true})
for(const finish of [2,1,3])for(let change=0;change<4;change++)for(const hand of [1,-1])for(let j=0;j<4;j++)for(const ball of ['T','P']){
 if(index++%jobs!==worker)continue
 const id=(hand===1?'R':'L')+j+ball+finish+change,file='cases/'+id+'.json'
 const refresh=process.argv.includes('--controls')&&finish===2&&change===0&&fs.existsSync(file)
 if(fs.existsSync(file)&&!refresh&&!process.argv.includes('--recompute'))continue
 try{
 const a=setup(j,{hand,ball,finish,...variants[change]})
 const motion=makeMotion(rigFor(j,hand),a)
 const c=refresh?JSON.parse(fs.readFileSync(file)).c:JSON.parse(JSON.stringify(strike(a,motion,true),(k,v)=>typeof v==='number'?+v.toFixed(9):v))
 assert(c.dpError<1e-7&&c.dLError<1e-7&&c.slipWork<=0)
 assert(c.hist[0].total===0&&c.hist.at(-1).total===0)
 function trajectory(omit){
 const shot=run(c.pos,c.vel,c.spin,{...settings(ball),origin:c.origin,omit})
 assert(shot.impulseError<1e-7&&shot.angularError<1e-7)
 if(finish!==2||change!==0)delete shot.handoff
 shot.frames=shot.frames.filter((r,i,A)=>i===A.length-1||r[0]===shot.handoff||i%3===0||r[7]>.0002&&i%2===0)
 shot.range=Math.hypot(...shot.land.slice(0,2))
 shot.kind=shot.railTouch?'Rim':!shot.entry?'Miss':!shot.exit?'On net':'Net'
 if(shot.railTouch){shot.land=null;shot.range=null}
 return shot
 }
 const shot=trajectory(null),controls={}
 if(finish===2&&change===0&&shot.net){
   const component=j===3?'top':'roll'
   for(const k of ['all','vertical',component,'flipvertical','flip'+component]){
     const reference=trajectory(k)
     // No paths prior to the handoff are shown for the matched comparisons.
     assert(reference.net&&reference.handoff===shot.handoff)
     const path=reference.frames.filter(p=>p[0]>=reference.handoff).map(p=>p.slice(0,4))
     controls[k]={path,net:reference.net,entry:reference.entry,exit:reference.exit,at1:reference.at1,kind:reference.kind,range:reference.range}
   }
 }
 const axis=j===3?1:0
 console.log(id,shot.kind,Math.round(c.axes[axis]),Math.round(1000*c.last),Math.round(1000*(c.last-c.pads[0].last)),shot.range?.toFixed(2),shot.at1?.[1]?.toFixed(2))
 fs.writeFileSync(file,JSON.stringify({id,c,shot,controls},(k,v)=>typeof v==='number'?+v.toFixed(9):v))
 }catch(e){console.error('FAIL',id,e.stack);process.exitCode=1}
}
