import * as T from 'three'
import {makeHand} from './hand.js'
import {jointChains} from '../motion.js'
import assert from 'node:assert/strict'
function pose(hand,flex,finish){
 const w=new T.Vector3(),d=new T.Vector3(0,1,0),n=new T.Vector3(0,0,1),a=new T.Vector3(hand,0,0)
 const chains=jointChains(...[w,d,n,a].map(p=>p.toArray()),flex,finish).map(row=>row.map(p=>new T.Vector3(...p)))
 return {w,d,n,a,chains}
}
const hands=[1,-1].map(makeHand)
for(let finish=1;finish<=3;finish++){
 for(let f of [0,.25,.5,.75,1,1.25]){
   hands.forEach((h,i)=>h.pose(pose(i?-1:1,f,finish)))
   for(let i=0;i<2;i++){
     const g=hands[0].children[i].geometry,mirror=hands[1].children[i].geometry
     const P=g.attributes.position,PM=mirror.attributes.position,N=g.attributes.normal,NM=mirror.attributes.normal
     for(let j=0;j<P.count;j++){
       assert(Math.max(Math.abs(P.getX(j)+PM.getX(j)),Math.abs(P.getY(j)-PM.getY(j)),Math.abs(P.getZ(j)-PM.getZ(j)))<1e-6)
       assert(Math.max(Math.abs(N.getX(j)+NM.getX(j)),Math.abs(N.getY(j)-NM.getY(j)),Math.abs(N.getZ(j)-NM.getZ(j)))<1e-5)
     }
     const idx=g.index.array,V=()=>new T.Vector3(),A=V(),B=V(),C=V(),normal=V(),e=V(),v=V()
     let vol=0,m=1,flips=0
     const edges=new Set()
     for(let j=0;j<idx.length;j+=3){
       A.fromBufferAttribute(P,idx[j]);B.fromBufferAttribute(P,idx[j+1]);C.fromBufferAttribute(P,idx[j+2])
       vol+=A.dot(v.crossVectors(B,C))/6
       normal.crossVectors(B.sub(A),C.sub(A));m=Math.min(m,normal.length());normal.normalize()
       const q=[idx[j],idx[j+1],idx[j+2]]
       if(q.every(k=>v.fromBufferAttribute(N,k).dot(normal)<0))flips++
       for(let k=0;k<3;k++){
         const a=q[k],b=q[(k+1)%3],u=a*1e6+b,w=b*1e6+a
         if(!edges.delete(w)){assert(!edges.has(u));edges.add(u)}
       }
     }
     if(i===0){assert(!edges.size);assert(vol>0);assert(m>0)}
     if(f===1&&finish===2||flips)console.log({i,f,finish,vertices:P.count,edges:edges.size,volume:Math.round(vol*1e6),min:m*1e6,flips})
   }
 }
}
console.log('checks passed')
