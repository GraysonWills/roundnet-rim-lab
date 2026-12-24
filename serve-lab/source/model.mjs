import {simulate,options,properties,matchingWall} from './physics/soft-physics.js'
import {balls} from './physics/ball-specs.js'
import {air} from './physics/air.js'
export function settings(id){
 const q={...options('P',id),ballId:id,diameter:balls[id].diameter,E:6.2,netLoss:4.31,launched:true,withLip:false,placement:true}
 return q
}
const base=settings('T'),rpm=30/Math.PI
export const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0),mul=(a,x)=>a.map(v=>v*x),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>add(a,mul(b,-1))
export const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],norm=a=>Math.hypot(...a),unit=a=>mul(a,1/norm(a))
const up=[0,0,1]
export function basis(p){
 const F=unit([-p[0],-p[1],0]),L=cross(up,F)
 return {F,L,local:a=>[dot(a,F),dot(a,L),a[2]],world:([x,y,z])=>add(add(mul(F,x),mul(L,y)),[0,0,z])}
}
// Midpoint integration down to the requested height. No live target steering.
export function approach(p,v,spin,stop,q=base,frames=[]){
 q={...base,...q}
 const {R,mass}=properties(q)
 let t=0
 const w=mul(spin,1/rpm)
 function accel(vel){
   const f=air([],1.225*.5*Math.PI*R**2/mass,R,q.cd,q.magnus,...vel,...w)
   f[2]-=9.81;return f
 }
 for(let i=0;i<4000;i++){
   if(i%5===0) frames.push([t,...p,...w,0,0])
   let dt=.0005
   const a=accel(v)
   let mid=add(v,mul(a,dt*.5))
   if(p[2]+dt*mid[2]<stop) {dt=(stop-p[2])/mid[2];mid=add(v,mul(a,dt*.5))}
   p=add(p,mul(mid,dt));v=add(v,mul(accel(mid),dt));t+=dt
   if(p[2]<=stop+1e-7)return {p,v,t,frames}
 }
 throw Error('Approach did not cross handoff height.')
}
export function run(p,v,spin,settings={}){
 const q={...base,...settings}, {F,L,local}=basis(settings.origin||p),{R}=properties(q)
 const start=approach(p,v,spin,.38,q)
 const [x,y,z]=mul(start.p,1000)
 if(q.omit){
   const b=unit([start.v[0],start.v[1],0])
   const flip=q.omit.startsWith('flip')
   const axis=q.omit.replace(/^flip/,'')
   const d=axis==='vertical'?up:axis==='roll'?b:cross(up,b)
   spin=axis==='all'?[0,0,0]:sub(spin,mul(d,(flip?2:1)*dot(spin,d)))
 }
 const r=simulate({...q,stopAtRim:true,start:x,lateral:y,height:z,incoming:start.v,preTwist:spin[0],preTop:spin[1],preSide:spin[2]},'path')
 const frames=start.frames
 for(const a of r.frames)frames.push([a.time+start.t,a.x,a.y,a.z,a.wx,a.wy,a.wz,a.sag,a.dent])
 if(r.flight){
  const {wx,wy,wz}=r.endState
  for(const [i,a] of r.flight.path.entries())if(i)frames.push([r.endState.time+start.t+(i===r.flight.path.length-1?r.flight.time:i*.0025),...a,wx,wy,wz,0,0])
 }
 function plane(d){
 for(let j=1;j<frames.length;j++){
  const a=local(frames[j-1].slice(1,4)),b=local(frames[j].slice(1,4))
  if(b[0]>=d&&a[0]<d)return add(a,mul(sub(b,a),(d-a[0])/(b[0]-a[0])))
 }
 return null}
 const at2=plane(2),at1=plane(1)
 const event=a=>{
   if(!a)return null
   const pos=local([a.x,a.y,a.z]),vel=local([a.vx,a.vy,a.vz])
   return {t:a.time+start.t,pos,vel,heading:Math.atan2(vel[1],vel[0])*180/Math.PI,spin:local(mul([a.wx,a.wy,a.wz],rpm))}
 }
 const mesh=r.measure
 const planeXY=(v,L)=>[dot(v,cross(L,[0,0,1])),dot(v,L),v[2]]
 const A=event(r.entry),B=event(r.latest)
 const direction=A?unit([A.vel[0],A.vel[1],0]):[1,0,0]
 const left=cross(up,direction)
 const project=x=>planeXY(local(x),left)
 const clean=!r.railTouch&&A&&B
 const axis=clean?planeXY(A.spin,left):null
 const net=clean?{axis,underside:axis[0]*R/rpm,
   turn:Math.atan2(dot(left,B.vel),dot(direction,B.vel))*180/Math.PI,
   impulse:project(mesh.j),friction:project(mesh.friction),normal:project(mesh.normal),
   slip:project(mul(mesh.slip,1/mesh.weight)),rotation:project(mul(mesh.rotation,1/mesh.weight))}:null
 const result={handoff:start.t,railTouch:r.railTouch,net,p,v,spin,axes:local(spin),entry:event(r.entry),exit:event(r.latest),at1,at2,land:frames.at(-1).slice(1,4),duration:frames.at(-1)[0],apex:r.flight?.apex??null,
 peaks:r.stats.map(s=>s.peak),sag:r.peakSag,dent:r.peakDent,impulseError:r.impulseError,angularError:r.angularError,slip:r.maxSlipWork,frames}
 return result
}
export function drop(settings={}){const r=simulate({...base,start:0,height:330,drop:true,...settings},false)
 return {bounce:r.flight?.apex-.2032,peak:r.stats[1].peak,mass:r.mass,wall:r.q.wall}}
