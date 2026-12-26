import {checkHardware,contactRow,contactColumns} from './hardware.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {makeMotion} from './motion.js'
import {rigFor,drives} from './load.mjs'
import {strike} from './contact.mjs'
import {norm,sub,add,mul,basis,run,settings} from './model.mjs'
const all=fs.readdirSync('cases').filter(x=>/^[LR][0-3][PT][123][0-3]\.json$/.test(x)).sort()
assert.equal(all.length,192)
const labels=['Cut','Reverse cut','Dooley cut','Drop']
const csv=[['case','hand','serve','ball','curl_selection','variation','contact_ms','finger_after_palm_ms','last_pad','dent_mm','peak_N','palm_pct','index_pct','middle_pct','ring_pct','little_pct','thumb_pct','speed_mps','launch_roll_rpm','launch_top_rpm','launch_vertical_rpm','outcome','entry_roll_rpm','entry_top_rpm','entry_vertical_rpm','loaded_skin_left_mps','slip_left_mps','friction_left_Ns','normal_left_Ns','push_left_Ns','turn_left_deg','land_radius_m',...contactColumns]]
const tests=[['case','serve','turn_left_deg','no_vertical_deg','no_roll_deg','no_transverse_deg','no_spin_deg','entry_top_rpm','exit_top_rpm','cross_1m_left_cm','no_vertical_1m_left_cm','no_roll_1m_left_cm','no_transverse_1m_left_cm','no_spin_1m_left_cm','flip_vertical_deg','flip_roll_deg','flip_transverse_deg','flip_vertical_1m_left_cm','flip_roll_1m_left_cm','flip_transverse_1m_left_cm']]
let worstTorque=0,worstTurn=0,minLead=Infinity,minAfter=Infinity,checked=0
const kinds={},dtTests=[],std={}
for(const f of all){
 const {id,c,shot:s,controls:k}=JSON.parse(fs.readFileSync('cases/'+f))
 const {hand,j,ball,finish}=c.input,h=c.pads[0],other=c.pads.slice(1).filter(p=>p.impulse>0)
 const last=other.reduce((a,b)=>a.last>b.last?a:b)
 const after=1000*(last.last-h.last)
 minAfter=Math.min(minAfter,after)
 minLead=Math.min(minLead,...other.map(p=>1e3*(p.first-h.first)))
 assert(h.impulse>0&&minLead>0&&minAfter>0,id)
 assert(c.hist[0].total===0&&c.hist.at(-1).total===0&&c.slipWork<=0&&s.slip<=0)
 assert([s.angularError,s.impulseError,c.dpError,c.dLError].every(v=>v>=0&&v<1e-7))
 const fromTorque=mul(c.pads.map(p=>p.angularImpulse).reduce(add),45/(Math.PI*c.mass*c.R**2))
 worstTorque=Math.max(worstTorque,norm(sub(c.spin,fromTorque)))
 const n=s.net
 kinds[s.kind]=(kinds[s.kind]||0)+1
 assert.equal(Boolean(n),s.kind==='Net')
 assert.equal(s.railTouch,!!s.contacts.rim)
 checkHardware(s)
 assert(s.frames.every((a,i)=>a.every(Number.isFinite)&&(!i||a[0]>s.frames[i-1][0])),id+' timeline')
 assert(norm(sub(s.frames[0].slice(1,4),c.pos))<1e-7)
 assert(norm(sub(mul(s.frames[0].slice(4,7),30/Math.PI),c.spin))<1e-6)
 if(n){
  assert(norm(sub(add(n.friction,n.normal),n.impulse))<1e-7)
  const [x,y]=s.entry.vel,[u,v]=s.exit.vel
  const expected=180/Math.PI*Math.atan2(x*v-y*u,x*u+y*v)
  worstTurn=Math.max(worstTurn,Math.abs(n.turn-expected))
  assert(Math.abs(n.axis[2]-s.entry.spin[2])<1e-6)
  assert(Math.abs(n.axis[0]-(x*s.entry.spin[0]+y*s.entry.spin[1])/Math.hypot(x,y))<1e-5)
 }
 const total=c.pads.reduce((a,p)=>a+p.impulse,0)
 csv.push([id,id[0],labels[j],ball==='T'?'Atlas':'Premier Spike',finish,['Full','Slower arm','Less wrist','No curl'][+id[4]],(c.last-c.first)*1000,after,last.name,1000*c.maxDent,c.peak,...c.pads.map(p=>100*p.impulse/total),norm(c.vel),...c.axes,s.kind,...(n?.axis??[null,null,null]),n?.rotation[1],n?.slip[1],n?.friction[1],n?.normal[1],n?.impulse[1],n?.turn,s.range,...contactRow(s)])
 if(id.endsWith('20')){
   assert(n&&k.vertical.net&&k.all.net&&(k.roll||k.top).net)
   std[id]=n
   const one=r=>r?.at1?100*r.at1[1]:null
   tests.push([id,labels[j],n.turn,k.vertical.net.turn,k.roll?.net.turn,k.top?.net.turn,k.all.net.turn,n.axis[1],s.exit.spin[1],one(s),one(k.vertical),one(k.roll),one(k.top),one(k.all),k.flipvertical.net.turn,k.fliproll?.net.turn,k.fliptop?.net.turn,one(k.flipvertical),one(k.fliproll),one(k.fliptop)])
   assert.equal(Object.keys(k).length,5)
   for(const trial of Object.values(k)){
      checkHardware(trial)
      assert(trial.net&&trial.kind==='Net')
      assert.deepEqual(trial.path[0],s.frames.find(p=>p[0]===s.handoff).slice(0,4))
      assert(trial.path.every(r=>r.every(Number.isFinite)))
   }
   assert(n.axis[2]*k.flipvertical.net.axis[2]<0)
   const axis=j===3?1:0
   assert(n.axis[axis]*(k.fliproll||k.fliptop).net.axis[axis]<0)
   checked+=5
   if(j!==3){
     const expected=hand*(j===1?-1:1)
     assert(n.axis[0]*expected<0&&n.slip[1]*expected<0&&n.impulse[1]*expected>0&&n.turn*expected>0,id)
   }else assert(n.axis[1]<0,id)
   if(hand===1&&!process.argv.includes('--quick')){
      const opt={...c.input,drive:drives[j],step:.000009}
      const hit=strike(opt,makeMotion(rigFor(j,hand),opt))
      const precise=run(hit.pos,hit.vel,hit.spin,{...settings(ball),origin:hit.origin})
      const dw=norm(sub(hit.spin,c.spin)),dv=norm(sub(hit.vel,c.vel)),diff=Math.abs(n.turn-precise.net.turn)
      dtTests.push({id,rpm:dw,mps:dv,turn_deg:diff})
      assert(hit.dpError<1e-7&&hit.dLError<1e-7&&dw<5&&dv<.04&&diff<1,id)
   }
 }
}
assert.equal(checked,80)
assert(worstTorque<.001&&worstTurn<1e-6)
assert(std.R0T20.axis[2]<0&&std.R1T20.axis[2]<0)
const write=(file,rows)=>fs.writeFileSync(file,rows.map(r=>r.map(v=>typeof v==='number'?+v.toFixed(6):v).join(',')).join('\n')+'\n')
write('trials.csv',csv);write('spin-controls.csv',tests)
console.log({kinds,controls:checked,minLead_ms:minLead,minAfter_ms:minAfter,worstTorque_rpm:worstTorque,worstTurn_deg:worstTurn})
if(dtTests.length)console.log('Halving the hand time step from 18 to 9 microseconds. Absolute differences.',dtTests)
