// The same points as the numerical length table. Inward arrows indicate
// potential tension at the two anchors, never force magnitude or activation.
import * as T from 'three';
import {lines} from './dist/body-loads.js';
export function pathFocus(scene,element,close){
 const group=new T.Group();group.visible=false;scene.add(group);
 const badge=document.createElement('button');badge.className='pathBadge';badge.hidden=true;
 badge.onclick=close;badge.title='Exit path view';element.append(badge);
 const nodes=[],Y=new T.Vector3(0,1,0);
 const tube=new T.CylinderGeometry(1,1,1,10),tip=new T.ConeGeometry(1,1,12),dot=new T.SphereGeometry(1,12,8);
 const bright=new T.MeshBasicMaterial({color:0x5ffde0,depthTest:false,depthWrite:false,transparent:true});
 const warm=new T.MeshBasicMaterial({color:0xffca4b,depthTest:false,depthWrite:false,transparent:true});
 const dark=new T.MeshBasicMaterial({color:0x062c3d,depthTest:false,depthWrite:false,transparent:true});
 let active=null,count=0,focus;
 function node(shape,color,order){
   let m=nodes[count];
   if(!m){m=new T.Mesh(shape,color);group.add(m);nodes.push(m)}
   count++;m.visible=true;m.geometry=shape;m.material=color;m.renderOrder=order;return m;
 }
 function update(pose){
   if(!active)return;
   const v=lines(pose,pose.planted==='both'?pose.striking:pose.planted||pose.striking)
     .find(v=>v.group===active.group&&v.name===active.name);
   if(!v){group.visible=false;return}
   group.visible=true;count=0;
   const pts=v.path.map(p=>new T.Vector3(...p)),box=new T.Box3().setFromPoints(pts);
   const h=Math.max(405,box.getSize(new T.Vector3()).length()*1.75);
   focus={center:box.getCenter(new T.Vector3()),h};
   const size=h/515;
   for(let i=1;i<pts.length;i++){
     const a=pts[i-1],b=pts[i],axis=b.clone().sub(a),length=axis.length();
     if(length<1e-6)continue;
     axis.normalize();
     for(const [radius,material,order] of [[4.5,dark,501],[2.5,bright,502]]){
       const m=node(tube,material,order);m.position.copy(a).lerp(b,.5);
       m.quaternion.setFromUnitVectors(Y,axis);m.scale.set(size*radius,length,size*radius);
     }
   }
   for(const end of [0,pts.length-1]){
     const a=pts[end],b=pts[end?end-1:1];
     const anchor=node(dot,warm,503);anchor.position.copy(a);anchor.scale.setScalar(5*size);
     const height=Math.min(a.distanceTo(b)*.32,22*size);
     const m=node(tip,warm,504);m.position.copy(a).lerp(b,.31);
     m.quaternion.setFromUnitVectors(Y,b.clone().sub(a).normalize());m.scale.set(.39*height,height,.39*height);
   }
   nodes.slice(count).forEach(n=>n.visible=false);
   badge.textContent=v.name+' · '+Math.round(v.length)+' mm  ×';
 }
 function select(v,p){
   active=v;badge.hidden=!v;group.visible=!!v;focus=null;
   if(v)update(p);
 }
 return {update,select,get focus(){return focus}};
}
