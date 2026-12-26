import * as T from 'three'

import {shell} from '../physics/soft-geometry.js'
const V=(...p)=>new T.Vector3(...p)
const world=([x,y,z])=>V(x,z,-y)
const Q=()=>new T.Quaternion()
const shapes={}
const topology=id=>shapes[id]??=shell(id,3)
function loadShell(c){
 if(c.samples)return
 const binary=atob(c.xyz)
 const bytes=Uint8Array.from(binary,x=>x.charCodeAt(0))
 c.samples=new Int16Array(bytes.buffer)
}
const size=642*3
function decode(dst,c,index,k){
 let a=index*size
 const b=Math.min(index+1,c.hist.length-1)*size
 for(let i=0;i<size;i++)dst[i]=(c.samples[a+i]*(1-k)+c.samples[b+i]*k)/400000
}
// Fit a residual rigid rotation at the end of the pressure window to keep
// material coordinates (ink and pip centers) continuous during free flight.
export function endRotation(c){
 loadShell(c)
 const src=topology(c.input.ball).units,points=new Float32Array(size)
 decode(points,c,c.hist.length-1,0)
 let x=V(),y=V()
 for(let i=0;i<size;i+=3){
   const p=V(points[i],points[i+2],-points[i+1])
   x.addScaledVector(p,src[i]);y.addScaledVector(p,src[i+2])
 }
 x.normalize()
 const z=V().crossVectors(x,y).normalize()
 y.crossVectors(z,x)
 return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
}
// Rasterize the near face of the instantaneous shell along the palm normal.
// The visual skin can then be seated against it without a full vertex-pair search.
function surface(xyz,faces,origin,{n,a,d}){
 const tri=Array.from({length:256},()=>[])
 const v=V(),points=[]
 for(let i=0;i<size;i+=3){
   v.set(xyz[i],xyz[i+2],-xyz[i+1])
   points.push([v.dot(d),v.dot(a),v.dot(n)])
 }
 const cell=x=>Math.min(15,Math.max(0,Math.floor(x*100+8)))
 for(let i=0;i<faces.length;i+=3){
   const [x,y,z]=points[faces[i]],[xb,yb,zb]=points[faces[i+1]],[xc,yc,zc]=points[faces[i+2]]
   if(Math.min(z,zb,zc)>.008)continue
   const dx=xb-x,dy=yb-y,ex=xc-x,ey=yc-y
   const det=dx*ey-dy*ex
   if(Math.abs(det)<1e-12)continue
   const p=[x,y,z,ey/det,-ex/det,-dy/det,dx/det,zb-z,zc-z]
   const X=cell(Math.max(x,xb,xc)),Y=cell(Math.max(y,yb,yc))
   for(let i=cell(Math.min(x,xb,xc));i<=X;i++)for(let j=cell(Math.min(y,yb,yc));j<=Y;j++)tri[16*i+j].push(p)
 }
 return point=>{
    v.subVectors(point,origin)
    if(v.lengthSq()>.078**2)return 0
    const x=v.dot(d),y=v.dot(a),z=v.dot(n)
    let bound=z
    for(const p of tri[16*cell(x)+cell(y)]){
      const u=x-p[0],v=y-p[1],b=p[3]*u+p[4]*v,c=p[5]*u+p[6]*v
      if(b<0||c<0||b+c>1)continue
      bound=Math.min(bound,p[2]+p[7]*b+p[8]*c-.0002)
    }
    if(bound<z)point.addScaledVector(n,bound-z)
    return z-bound
 }
}
export function contactScene(c,mesh,motion){
 const xyz=new Float32Array(size),origin=world(c.origin)
 const H=c.hist,topo=topology(c.input.ball),interval=H[1].time-H[0].time,last=H.at(-1)
 const q=endRotation(c),relaxed=xyz.slice()
 for(let i=0;i<size;i+=3){
   const r=topo.units,p=V(r[i],r[i+2],-r[i+1]).multiplyScalar(c.R).applyQuaternion(q)
   relaxed.set([p.x,-p.z,p.y],i)
 }
 return (t,hand,pose,flight)=>{
   const loads=[0,0,0,0,0,0]
   let dent=0,skin=null,depth=0,phase
   mesh.scale.setScalar(1)
   if(t<H[0].time){
     mesh.position.copy(world(motion.ballAt(t)))
     mesh.quaternion.identity();mesh.deform()
   }else if(t<=c.time){
     const s=Math.min((t-H[0].time)/interval,H.length-1),i=Math.min(Math.floor(s),H.length-2),k=s-i
     const A=H[i],B=H[i+1]
     mesh.position.copy(world(A.p)).lerp(world(B.p),k).add(origin)
     if(t>last.time)mesh.position.addScaledVector(world(c.vel),t-last.time)
     decode(xyz,c,i,k);mesh.quaternion.identity();mesh.deform(xyz)
     for(let j=0;j<loads.length;j++){
       loads[j]=A.points[j].load*(1-k)+B.points[j].load*k
       depth=Math.max(depth,A.points[j].depth*(1-k)+B.points[j].depth*k)
     }
     dent=A.dent*(1-k)+B.dent*k
     skin=surface(xyz,topo.faces,mesh.position,pose)
   }else{
     const delta=t-c.time
     phase=flight(delta)
     dent=phase[8]
     if(delta<.006){
       decode(xyz,c,H.length-1,0)
       for(let i=0;i<size;i++)xyz[i]+=(relaxed[i]-xyz[i])*delta/.006
       mesh.quaternion.multiply(q.clone().invert());mesh.deform(xyz)
       dent=last.dent*(1-delta/.006)
     }else if(!phase.bed)mesh.deform()
   }
   hand.pose(pose,skin)
   return {loads,dent,depth,phase}
 }
}
