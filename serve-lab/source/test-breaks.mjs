import {checkHardware,contactRow,contactColumns} from './hardware.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {makeMotion} from './motion.js'
import {rigFor} from './load.mjs'
import {strike} from './contact.mjs'
import {sharp,grip} from './profiles.mjs'
import {run,norm,settings,sub,add,mul} from './model.mjs'
const files=fs.readdirSync('breaks').filter(f=>f.endsWith('.json')).sort()
assert.equal(files.length,96)
const rows=[['id','hand','serve','ball','swing','grip_before_pips','curl_selection','motion','outcome','contact_ms','palm_share_pct','last_finger','launch_forward_mps','launch_left_mps','launch_up_mps','launch_roll_rpm','launch_top_rpm','launch_vertical_rpm','entry_roll_rpm','entry_top_rpm','entry_vertical_rpm','entry_forward_mps','entry_up_mps','entry_lateral_slip_mps','lateral_mesh_impulse_Ns','exit_forward_mps','exit_left_mps','exit_up_mps','turn_left_deg','radius_m','zero_spin_deg','zero_roll_deg','zero_vertical_deg','flip_roll_deg','flip_vertical_deg',...contactColumns]]
const kinds={},baseline={},mirrors={}
const write=(f,rows)=>fs.writeFileSync(f,rows.map(r=>r.map(v=>typeof v==='number'?+v.toFixed(6):v).join(',')).join('\n')+'\n')
let dL=0,checked=0
for(const file of files){
 const read=dir=>JSON.parse(fs.readFileSync(dir+'/'+file))
 const x=read('breaks'),base=read('cases'),id=base.id
 const {ball,hand,j,finish,drive}=x.c.input
 assert(norm(sub(drive,sharp[j]))<1e-7)
 for(const [profile,c,low,high] of [['Original',base.c,base,x.oldHigh],['Sharp',x.c,x.ref,x.high]]){
  assert(c.pads[0].first<Math.min(...c.pads.slice(1).map(p=>p.first??1)))
  const last=c.pads.reduce((a,b)=>(a.last??-1)>(b.last??-1)?a:b)
  assert(last.last>c.pads[0].last)
  const p=c.pads.map(s=>s.angularImpulse).reduce(add)
  dL=Math.max(dL,norm(sub(c.spin,mul(p,45/Math.PI/c.mass/c.R**2))))
  assert(c.slipWork<=0&&c.dpError<1e-7&&c.dLError<1e-7)
  if(low.shot.entry&&high.shot.entry)assert.deepEqual(low.shot.entry,high.shot.entry)
  for(const [mu,{shot:s,controls:k}] of [[grip[0],low],[grip[1],high]]){
   const n=s.net
   assert.equal(!!n,s.kind==='Net')
   checkHardware(s)
   assert(norm(sub(s.frames[0].slice(1,4),c.pos))<1e-7)
   assert(norm(sub(mul(s.frames[0].slice(4,7),30/Math.PI),c.spin))<1e-6)
   assert(s.frames.every((r,i)=>r.every(Number.isFinite)&&(!i||r[0]>s.frames[i-1][0])),id)
   assert(s.impulseError<1e-7&&s.angularError<1e-7)
   if(n){
     const [x,y]=s.entry.vel,[u,v]=s.exit.vel
     const angle=180/Math.PI*Math.atan2(x*v-y*u,x*u+y*v)
     assert(Math.abs(angle-n.turn)<1e-6)
     assert(norm(sub(n.impulse,add(n.friction,n.normal)))<1e-7)
     assert(Math.abs(n.axis[2]-s.entry.spin[2])<1e-6)
   }
   const name=profile+' '+mu
   const counter=kinds[name]??={}
   counter[s.kind]=(counter[s.kind]||0)+1
   if(id.endsWith('20')){
     assert(n)
     const sign=hand*(j===1?-1:1)
     assert(n.turn*sign>0&&n.axis[0]*sign<0&&n.slip[1]*sign<0&&n.impulse[1]*sign>0)
     assert.equal(Object.keys(k).length,5)
     for(const r of Object.values(k)){
       checked++
       checkHardware(r)
       assert(r.net&&r.kind==='Net')
       assert.deepEqual(r.path[0],s.frames.find(f=>f[0]===s.handoff).slice(0,4))
       assert(r.path.every(f=>f.every(Number.isFinite)))
     }
     assert(n.axis[2]*k.flipvertical.net.axis[2]<0)
     assert(n.axis[0]*k.fliproll.net.axis[0]<0)
     if(profile==='Sharp'){
       assert(Math.abs(n.axis[0])>Math.abs(base.shot.net.axis[0]))
       assert(Math.abs(n.axis[2])>Math.abs(base.shot.net.axis[2]))
       assert(n.turn*k.fliproll.net.turn<0)
       if(mu===grip[1]){
          assert(n.turn*sign>=(j===0?45:20))
          baseline[id]=+n.turn.toFixed(4)
          mirrors[id.slice(1)]=(mirrors[id.slice(1)]||0)+n.turn
       }
     }
   }
   rows.push([id,id[0],j?'Reverse cut':'Cut',ball==='P'?'Premier Spike':'Atlas',profile,mu,finish,['Full','Slower arm','Less wrist','No curl'][+id[4]],s.kind,(c.last-c.first)*1000,c.pads[0].impulse*100/c.pads.reduce((a,p)=>a+p.impulse,0),last.name,...c.u,...c.axes,...(n?.axis||[null,null,null]),s.entry?.vel[0],s.entry?.vel[2],n?.slip[1],n?.impulse[1],...(s.exit?.vel||[null,null,null]),n?.turn,s.range,k.all?.net?.turn,k.roll?.net?.turn,k.vertical?.net?.turn,k.fliproll?.net?.turn,k.flipvertical?.net?.turn,...contactRow(s)])
  }
 }
}
assert(dL<.001&&checked===160&&rows.length===385)
const symmetry=Math.max(...Object.values(mirrors).map(Math.abs))
assert(symmetry<.3)
console.log({kinds,baseline,worstSpinResidualRPM:dL,maxMirrorDifferenceDeg:symmetry,matchedComparisons:checked})
write('breaks.csv',rows)
const convergence=[['case','mesh_mu','turn_deg','half_net_step_turn_deg','half_hand_step_turn_deg','finer_hand_sampling_deg','half_hand_step_delta_rpm','finer_hand_sampling_delta_rpm']]
if(!process.argv.includes('--quick')){
 for(const name of files.filter(n=>n.startsWith('R')&&n.endsWith('20.json'))){
  const {c}=JSON.parse(fs.readFileSync('breaks/'+name)),{j,ball}=c.input
  const simulate=opts=>{
    const input={...c.input,drive:sharp[j],...opts}
    return strike(input,makeMotion(rigFor(j),input))
  }
  const fine=simulate({step:.000009}),dense=simulate({quad:5})
  for(const meshMu of [.12,.2,.27,.35,.45]){
    const turn=(r,dt)=>run(r.pos,r.vel,r.spin,{...settings(ball),origin:r.origin,meshMu,dt}).net.turn
    const v=turn(c),n=turn(c,.0000125),h=turn(fine),q=turn(dense)
    const part=[name.slice(0,5),meshMu,v,n,h,q,norm(sub(c.spin,fine.spin)),norm(sub(c.spin,dense.spin))]
    console.log(part.map(a=>typeof a==='number'?+a.toFixed(4):a).join(' '))
    assert(part.slice(2).every(Number.isFinite))
    convergence.push(part)
  }
 }
 write('sensitivity.csv',convergence)
}
