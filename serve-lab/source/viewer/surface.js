import {Vector3} from 'three'
import {shellLookup} from './ball.js'
import {netWeave} from '../physics/net-specs.js'

const size=642*3
const {points}=netWeave()

// GLB export can re-index a station. Match each cord vertex back to the
// nearest solved crossing or pinned end in the horizontal plane.
export function bedMap(rest){
 const map=new Uint16Array(rest.length/3)
 for(let i=0;i<map.length;i++){
   const x=rest[3*i],y=-rest[3*i+2]
   let best=Infinity
   for(let j=0;j<points.length;j++){
     const p=points[j],d=(p[0]-x)**2+(p[1]-y)**2
     if(d<best){best=d;map[i]=j}
   }
   if(best>.002**2)throw Error('Net station is outside the recorded weave')
 }
 return map
}

// Material coordinates restart at the 38 cm solver handoff. Map the incoming
// print onto that sphere once, then follow the same material triangles through
// contact. Renderer axes are (X,Z,-Y), solver axes are (X,Y,Z).
export function contactSkin(shot,rotations){
 const {stride,t,data}=shot.surface
 const bytes=Uint8Array.from(atob(data),v=>v.charCodeAt(0))
 const values=new Int16Array(bytes.buffer)
 if(stride!==size+points.length||values.length!==t.length*stride)throw Error('Invalid contact recording')
 const {units,faces,locate}=shellLookup()
 const q=rotations[shot.frames.findIndex(f=>f[0]===shot.handoff)]
 if(!q)throw Error('Missing shell handoff')
 const tri=new Uint16Array(size),w=new Float32Array(size)
 const p=new Vector3()
 for(let j=0;j<size;j+=3){
   p.set(units[j],units[j+2],-units[j+1]).applyQuaternion(q)
   const [k,a,b,c]=locate(p.x,-p.z,p.y)
   tri.set([3*faces[k],3*faces[k+1],3*faces[k+2]],j)
   w.set([a,b,c],j)
 }
 const xyz=new Float32Array(size),sample=new Float32Array(stride)
 return (time,mesh,row)=>{
   if(time<t[0]||time>t.at(-1))return false
   let i=1
   while(time>t[i])i++
   const mix=(time-t[i-1])/(t[i]-t[i-1])
   const a=(i-1)*stride,b=i*stride
   for(let j=0;j<stride;j++)sample[j]=(values[a+j]+mix*(values[b+j]-values[a+j]))*.00001
   // Blend to uncompressed flight only at the margins of the recording.
   const f=Math.min(1,(time-t[0])/.006,(t.at(-1)-time)/.006)
   for(let j=0;j<size;j+=3){
     for(let axis=0;axis<3;axis++)xyz[j+axis]=sample[tri[j]+axis]*w[j]+sample[tri[j+1]+axis]*w[j+1]+sample[tri[j+2]+axis]*w[j+2]
     if(f<1){
       p.set(units[j],units[j+2],-units[j+1]).multiplyScalar(mesh.userData.diameterMM*.0005).applyQuaternion(mesh.quaternion)
       xyz[j]=xyz[j]*f+(1-f)*p.x
       xyz[j+1]=xyz[j+1]*f-(1-f)*p.z
       xyz[j+2]=xyz[j+2]*f+(1-f)*p.y
     }
   }
   row.bed=sample.subarray(size)
   mesh.quaternion.identity()
   mesh.matrixAutoUpdate=true
   mesh.deform(xyz)
   return true
 }
}
