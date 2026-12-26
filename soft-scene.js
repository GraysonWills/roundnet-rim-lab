import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Line2} from 'three/addons/lines/Line2.js';
import {LineGeometry} from 'three/addons/lines/LineGeometry.js';
import {LineMaterial} from 'three/addons/lines/LineMaterial.js';
import {makeBall} from './ball-source.js';
import {makeHand} from './hand-source.js';
import {frame,wovenNet} from './net-host.js';
import {frameBalance,mounts} from './dist/mounts.js';
import {installed,loadHardware} from './hardware.js';
import {strike} from './dist/soft-geometry.js';
import {ballFor,diameterOf as diameter} from './dist/ball-specs.js';
const V=(...a)=>new T.Vector3(...a),{PI,cos,sin,min,max,asin,atan2,sqrt}=Math;
const mesh=(parent,g,m)=>{const obj=new T.Mesh(g,m);parent.add(obj);return obj};
const standard=(color,props)=>new T.MeshStandardMaterial({color,roughness:.58,...props});
const attr=(g,n,a,d=3)=>g.setAttribute(n,new T.BufferAttribute(a,d));
const tau=2*PI;
async function attachment(parent,hardware=loadHardware()){
 const parts=await hardware;
 const deck=new T.Group(),root=new T.Group(),dial=new T.Group();
 parent.add(root);root.position.z=203.2;
 root.add(deck,dial);deck.position.set(17,0,-13);dial.position.set(61,0,-51);
 const colors={Frame:0x243e58,Deck:0x11baac,Rocker:0x51718d,Dial:0xff6429,Lock:0xffb92c,CarrierP:0x153048,PremierJaw:0x28688a,PremierPads:0x24c8bc,PremierFrame:0x223e5b,CarrierT:0x173956,TitanJaw:0x28688a,TitanPads:0x24c8bc,TitanFrame:0x223e5b,Liner:0xfca328};
 const objects={};
 for(const [name,[v,t]] of Object.entries(parts)){
   if(!['P','T'].some(k=>installed(name,k,'pin')))continue;
   const group=/^Deck|^Rocker/.test(name)?deck:/^Dial|^Drive/.test(name)?dial:root;
   const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(v,3));
   geom.setIndex(t);geom.computeVertexNormals();
   if(group!==root)geom.translate(-group.position.x,0,-group.position.z);
   objects[name]=mesh(group,geom,standard(colors[name]??0xa7bac6,{side:T.DoubleSide}));
   objects[name].name=name;
 }
 return (q,f,see)=>{
    root.position.x=mounts[q.host].radius;root.visible=q.withLip;
    const real=[12,17,22,27,32].includes(q.angle);
    for(const [name,m] of Object.entries(objects)){
      m.visible=installed(name,q.host,'pin')&&(real||! /^(Dial|Drive|Rocker|Lock|Index|Knob|Liner)/.test(name));
      const translucent=see||name.startsWith('Deck');
      if(m.material.transparent!==translucent)m.material.needsUpdate=true;
      m.material.transparent=translucent;m.material.opacity=see?.24:translucent?.55:1;
      m.material.depthWrite=!translucent;
    }
    const a=(q.angle-12)*PI/180;
    deck.rotation.y=-a;deck.position.z=-13+1000*f.lipZ;
    dial.rotation.y=real?-a-Math.asin((-44.4+44*sin(a)+38*cos(a))/9.5):0;
 };
}

// The court marks indicate a fixed stance, not a legal-play decision.
function contactGuides(scene){
 const group=new T.Group();scene.add(group);
 const surface=(color,alpha=1)=>new T.MeshBasicMaterial({color,side:T.DoubleSide,transparent:true,opacity:alpha,depthWrite:false});
 const zone=mesh(group,new T.RingGeometry(992,1000,144),surface(0xffa057,.8));
 zone.position.z=2;
 const foot=mesh(group,new T.CircleGeometry(1,32),surface(0xf6e8d1,.76));
 const trail=mesh(group,foot.geometry,foot.material);
 for(const toe of [foot,trail])toe.scale.set(128,49,1);
 const target=mesh(group,new T.RingGeometry(17,23,48),surface(0x6ffff2));
 const first=mesh(group,new T.RingGeometry(9,14,48),surface(0xffb24b));
 return (r,show)=>{
   group.visible=show;
   if(!show)return;
   const q=r.q,stance=q.stance||1070,sign=q.hand==='L'?-1:1;
   foot.position.set(-stance-128,0,4);trail.position.set(-stance-238,sign*390,4);
   foot.material.color.setHex(stance<=1000?0xff6638:0xf6e8d1);
   target.visible=q.placement!=='manual'&&q.aim!=null;
   if(target.visible)target.position.set(q.aim,q.across||0,209);
   first.visible=!!r.entry;
   if(first.visible)first.position.set(r.entry.x*1000,r.entry.y*1000,211);
 };
}
function movingBall(scene){
 let geo,base,insideLoad,inner,outer,rim,tex,host,size,indices,position,normal,color,inside,quad,mid,rest,cut;
 const clip=new T.Plane();
 const heat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 // Draw the loaded inner face separately so contact on the far side can
 // be inspected through the unloaded shell, from any camera direction.
 const pressureBase=new T.MeshBasicMaterial({color:0x155381,opacity:.58,transparent:true,depthWrite:false});
 const pressureField=new T.ShaderMaterial({
   transparent:true,side:T.DoubleSide,depthTest:false,depthWrite:false,
   vertexShader:`attribute vec3 color;
     varying vec3 mapped;
     void main(){mapped=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 mapped;
     void main(){
       float strength=max(max(mapped.r,mapped.g),mapped.b);
       gl_FragColor=vec4(mapped,smoothstep(.0,.10,strength)*.96);
       #include <colorspace_fragment>
     }`
 });
 const ramp=[0x092f61,0x008ac6,0x3fe2c4,0xffde62,0xff6b35,0xf53760].map(c=>new T.Color(c));
 const solid=new T.MeshBasicMaterial({color:0xffbd59,side:T.DoubleSide});
 const shade=standard(0x28667b,{side:T.BackSide,clippingPlanes:[clip],roughness:.76});
 function init(r){
   if(host===ballFor(r.q)&&size===diameter(r.q))return;
   if(base){
     for(const m of [base,inner,outer,rim,insideLoad]){scene.remove(m);m.geometry.dispose()}
     tex.dispose();
   }
   host=ballFor(r.q);size=diameter(r.q);
   const {units,faces}=r;
   tex=makeBall(host,false,false,false,size).material;

   geo=new T.BufferGeometry();indices=[];mid=[];const uv=[],map=new Map(),restVerts=Array.from(units);
   function edge(a,b){
     const key=min(a,b)*10000+max(a,b);
     if(!map.has(key)){
       const v=V().fromArray(units,a*3).add(V().fromArray(units,b*3)).normalize();
       map.set(key,restVerts.length/3);restVerts.push(v.x,v.y,v.z);
       mid.push([a,b]);
     }
     return map.get(key)
   }
   const add=(i,j,k)=>{
     const ids=[i,j,k],angles=ids.map(a=>atan2(restVerts[a*3],-restVerts[a*3+1])/tau+.5);
     if(max(...angles)-min(...angles)>.5)for(let h=0;h<3;h++)if(angles[h]<.5)angles[h]++;
     for(let h=0;h<3;h++){
       const a=ids[h],z=restVerts[3*a+2];
       const u=Math.abs(z)>.999999?(angles[(h+1)%3]+angles[(h+2)%3])*.5:angles[h];
       uv.push(u,.5+asin(z)/PI);indices.push(a);
     }
   };
   for(let i=0;i<faces.length;i+=3){
     const a=faces[i],b=faces[i+1],c=faces[i+2],x=edge(a,b),y=edge(b,c),z=edge(a,c);
     add(a,x,z);add(b,y,x);add(c,z,y);add(x,y,z);
   }
   rest=Float32Array.from(restVerts);
   position=new Float32Array(indices.length*3);normal=position.slice();color=position.slice();inside=position.slice();
   attr(geo,'position',position);attr(geo,'normal',normal);attr(geo,'color',color);attr(geo,'uv',Float32Array.from(uv),2);
   base=mesh(scene,geo,tex);
   insideLoad=mesh(scene,geo,pressureField);insideLoad.renderOrder=9;insideLoad.frustumCulled=false;
   const gi=new T.BufferGeometry();
   attr(gi,'position',inside);gi.setAttribute('normal',geo.attributes.normal);
   inner=mesh(scene,gi,shade);
   const gr=new T.BufferGeometry();
   quad=new Float32Array(18*indices.length/3);
   attr(gr,'position',quad);rim=mesh(scene,gr,solid);
   outer=mesh(scene,new T.SphereGeometry(size/2,54,36),new T.MeshBasicMaterial({color:0x74e7ef,wireframe:true,transparent:true,opacity:.072,depthWrite:false}));
   for(const m of [base,inner,rim])m.frustumCulled=false;
   tex.userData.detail=tex.normalMap;
 }
 function section(camera,center){
   if(!cut)return;
   const dir=camera.getWorldDirection(V());
   clip.setFromNormalAndCoplanarPoint(dir,center);
   let pos=0;
   const points=Array.from({length:4},()=>V());
   for(let j=0;j<position.length;j+=9){
     let ct=0;
     for(let k=0;k<9;k+=3){
       const a=j+k,b=j+(k+3)%9;
       const A=dir.x*position[a]+dir.y*position[a+1]+dir.z*position[a+2]+clip.constant;
       const B=dir.x*position[b]+dir.y*position[b+1]+dir.z*position[b+2]+clip.constant;
       if((A<0)===(B<0))continue;
       for(const [o,values] of [[0,position],[2,inside]]){
         const u=A/(A-B);
         for(let h=0;h<3;h++)points[ct+o].setComponent(h,values[a+h]*(1-u)+values[b+h]*u);
       }
       ct++;
     }
     if(ct===2)for(const k of [0,1,2,2,1,3]){points[k].toArray(quad,pos);pos+=3}
   }
   const g=rim.geometry;
   g.setDrawRange(0,pos/3);g.attributes.position.needsUpdate=true;
 }
 function update(r,f,mode,center){
   init(r);
   cut=mode==='section';
   const map=mode==='press'||mode==='stress',ghost=mode==='clear';
   inner.visible=rim.visible=cut;outer.visible=ghost||cut;
   outer.position.copy(center);
   base.material=mode==='press'?pressureBase:map?heat:tex;insideLoad.visible=mode==='press';
   tex.clippingPlanes=cut?[clip]:[];tex.transparent=ghost;tex.opacity=ghost?.39:1;tex.depthWrite=!ghost;
   tex.side=ghost?T.DoubleSide:T.FrontSide;
   const pipMap=r.q.pips?tex.userData.detail:null;
   if(tex.normalMap!==pipMap||tex.userData.mode!==mode)tex.needsUpdate=true;
   tex.normalMap=pipMap;tex.userData.mode=mode;
   const p=new Float32Array(rest.length),n=p.slice(),s=new Float32Array(rest.length/3);
   const {faces}=r;p.set(f.xyz);
   if(map)s.set(f[mode]);
   for(let i=0;i<faces.length;i+=3){
     const a=faces[i]*3,b=faces[i+1]*3,c=faces[i+2]*3;
     const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],X=p[c]-p[a],Y=p[c+1]-p[a+1],Z=p[c+2]-p[a+2];
     for(const h of [a,b,c]){n[h]+=y*Z-z*Y;n[h+1]+=z*X-x*Z;n[h+2]+=x*Y-y*X}
   }
   for(let i=0;i<f.xyz.length;i+=3){
     const len=Math.hypot(n[i],n[i+1],n[i+2])||1;
     for(let j=i;j<i+3;j++)n[j]/=len;
   }
   let id=f.xyz.length/3;
   for(const [a,b] of mid){
     const i=3*a,j=3*b,k=3*id;
     let dotA=0,dotB=0;
     for(let m=0;m<3;m++){const d=p[j+m]-p[i+m];dotA+=d*n[i+m];dotB+=d*n[j+m]}
     for(let m=0;m<3;m++){
       n[k+m]=(n[i+m]+n[j+m])*.5;
       p[k+m]=(p[i+m]+p[j+m])*.5+(n[j+m]*dotB-n[i+m]*dotA)*.125;
     }
     s[id++]=(s[a]+s[b])*.5;
   }
   let idx=0;
   const val=new T.Color();
   for(const index of indices){
     const i=3*index;
     if(map){
       const h=min(4.999,5*sqrt(max(0,s[index])/(mode==='press'?max(.01,r.peakPress):max(.001,r.peakStress))));
       if(mode==='press'&&s[index]<.01)val.setRGB(0,0,0);
       else val.copy(ramp[Math.floor(h)]).lerp(ramp[Math.floor(h)+1],h%1);
       val.toArray(color,idx);
     }
     for(let j=0;j<3;j++,idx++){
       position[idx]=p[i+j];normal[idx]=n[i+j];
       if(cut)inside[idx]=position[idx]-r.q.wall*normal[idx];
     }
   }
   for(const a of ['position','normal','color'])geo.attributes[a].needsUpdate=true;
   if(cut)inner.geometry.attributes.position.needsUpdate=true;
 }
 return {update,section,clip};
}
const ease=x=>T.MathUtils.smoothstep(x,0,1);
const mm=f=>V(f.x,f.y,f.z).multiplyScalar(1000);
// air.flight saves every fifth 0.5 ms step, then the exact first ground crossing.
function airPosition(r,t){
 const {path,time}=r.flight,dt=T.MathUtils.clamp(t-r.endState.time,0,time);
 const step=.0025,i=min(path.length-2,Math.floor(dt/step));
 const h=i===path.length-2?time-i*step:step;
 return V(...path[i]).lerp(V(...path[i+1]),h>0?(dt-i*step)/h:1).multiplyScalar(1000);
}
function airFrame(r,t){
 const last=r.frames.at(-1),origin=mm(last),{wx,wy,wz}=r.endState;
 const time=min(t,r.endState.time+r.flight.time),center=airPosition(r,time);
 // Retain the simulated material points and the full world-space spin vector.
 // Smooth only the visual transition to the flight solver's relaxed sphere.
 const axis=V(wx,wy,wz),angle=axis.length()*(time-last.time);
 const spin=new T.Quaternion().setFromAxisAngle(axis.normalize(),angle);
 const radius=diameter(r.q)/2,relax=ease((time-r.endState.time)/.010);
 const xyz=new Float32Array(last.xyz.length),d=V();
 for(let i=0;i<xyz.length;i+=3){
   d.fromArray(last.xyz,i).sub(origin).applyQuaternion(spin);
   d.setLength(T.MathUtils.lerp(d.length(),radius,relax)).add(center).toArray(xyz,i);
 }
 return {...last,xyz,time,x:center.x*.001,y:center.y*.001,z:center.z*.001,wx,wy,wz};
}
function spinGuide(scene){
 const guide=new T.Group(),ink=new T.MeshBasicMaterial({color:0x23e5dc,transparent:true,depthWrite:false});
 scene.add(guide);
 mesh(guide,new T.CylinderGeometry(.018,.018,3.12,10),ink).rotation.x=PI/2;
 const tip=mesh(guide,new T.ConeGeometry(.090,.2,16),ink);
 tip.rotation.x=PI/2;tip.position.z=1.56;
 const sweep=PI*1.36;
 mesh(guide,new T.TorusGeometry(1.24,.021,8,80,sweep),ink).rotation.z=-sweep;
 mesh(guide,new T.ConeGeometry(.10,.25,16),ink).position.set(1.24,.08,0);
 return (camera,r,f,center,resolution,fade)=>{
    const z=V(f.wx,f.wy,f.wz),speed=z.length(),radius=diameter(r.q)/2;
    ink.opacity=ease((speed-.5)/3)*ease((radius/resolution-3)/4)*(1-fade);
    guide.visible=!!r.axis&&ink.opacity>.01;
    if(!guide.visible)return;
    // Bias the arrowhead toward screen right to clear the striking hand,
    // then keep it clear of the ball. Positive rotation goes from x into y.
    z.normalize();
    const eye=V(0,0,1).applyQuaternion(camera.quaternion);
    const x=V(1.15,0,1).applyQuaternion(camera.quaternion).projectOnPlane(z);
    if(x.lengthSq()<1e-6||x.dot(eye)<-.40*x.length())x.copy(eye).projectOnPlane(z);
    x.normalize();
    guide.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,V().crossVectors(z,x),z));
    guide.position.copy(center);guide.scale.setScalar(max(radius,resolution*23));
 };
}
function ballShadow(scene){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=96;
 const ctx=canvas.getContext('2d'),shade=ctx.createRadialGradient(48,48,0,48,48,48);
 shade.addColorStop(0,'#020d18');shade.addColorStop(.38,'#020d1877');shade.addColorStop(1,'#020d1800');
 ctx.fillStyle=shade;ctx.fillRect(0,0,96,96);
 const shadow=mesh(scene,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(canvas),depthWrite:false,transparent:true
 }));
 return (r,t,center)=>{
    shadow.visible=t!=null&&!!r.flight&&t>=r.endState.time;
    if(!shadow.visible)return;
    const height=max(0,center.z-diameter(r.q)/2);
    shadow.position.set(center.x,center.y,.6);
    shadow.scale.setScalar(150+min(170,height*.37));
    shadow.material.opacity=.82/(1+height/145);
 };
}
// Keep the entire hand-to-net approach in view on wide, including serves
// that start more than a meter behind the set. The crop only changes with
// camera direction or when the ball heads out into the court.
function approachGuide(hand){
 const local=new T.Box3().setFromObject(hand),points=[];
 function prepare(r,pose){
    points.length=0;
    for(const f of r.frames)points.push(mm(f));
    if(r.q.placement){
       points.push(V(-(r.q.stance||1070)-380,r.q.hand==='L'?-450:450,0));
       for(let i=0;i<24;i++)points.push(V(1000*cos(i*tau/24),1000*sin(i*tau/24),0));
    }
    for(const t of [0,r.handExit?.time??.025,.055]){
       const palm=pose.pose(t),origin=V(...palm.center).multiplyScalar(1000);
       const basis=new T.Matrix4().makeBasis(...['u','v','w'].map(k=>V(...(palm[k]||pose[k]))));
       for(const a of [local.min,local.max])for(const b of [local.min,local.max])for(const c of [local.min,local.max]){
          points.push(V(a.x,b.y,c.z).applyMatrix4(basis).add(origin));
       }
    }
 }
 function fit(camera,target,center,aspect){
    const x=V(1,0,0).applyQuaternion(camera.quaternion),y=V(0,1,0).applyQuaternion(camera.quaternion);
    const box=new T.Box2(new T.Vector2(-600,-375),new T.Vector2(600,375)),p=new T.Vector2();
    const dx=target.dot(x),dy=target.dot(y);
    for(const v of points)box.expandByPoint(p.set(v.dot(x)-dx,v.dot(y)-dy));
    box.expandByPoint(p.set(center.dot(x)-dx,center.dot(y)-dy));
    const mid=box.getCenter(p),size=box.getSize(new T.Vector2());
    target.addScaledVector(x,mid.x).addScaledVector(y,mid.y);
    return max((size.x+180)/aspect,size.y+180);
 }
 return {prepare,fit};
}
function flightGuide(scene){
 const layer=new T.Group(),traces=new T.Group(),gold=0xffc650,ice=0xd1ecfa;
 scene.add(layer);layer.add(traces);
 const ring=(group,radius,thickness,color)=>mesh(group,
   new T.RingGeometry(radius-thickness/2,radius+thickness/2,192),
   new T.MeshBasicMaterial({color,transparent:true,side:T.DoubleSide,depthWrite:false}));
 const boundary=ring(layer,8500,38,0x53d9be),noHit=ring(layer,1000,17,0xc1dde7);
 boundary.position.z=noHit.position.z=1;
 const grid=new T.GridHelper(30000,60,0x628597,0x517889);
 grid.rotation.x=PI/2;grid.material.transparent=true;grid.material.depthWrite=false;layer.add(grid);
 const ghost=mesh(layer,new T.SphereGeometry(1,32,20),
   new T.MeshBasicMaterial({color:ice,transparent:true,depthWrite:false}));
 const anchors=[V(-550,-550,240),V(550,-550,240),V(-550,550,240),V(550,550,240)];
 for(let i=0;i<32;i++)anchors.push(V(1000*cos(i*tau/32),1000*sin(i*tau/32),0));
 let main,control,points;
 function addTrace(r,dashed){
    if(!r?.flight?.path?.length)return;
    const color=dashed?ice:gold;
    const pts=r.frames.filter(f=>f.x>=.36&&f.time<r.endState.time).map(mm);
    for(const p of r.flight.path)pts.push(V(...p).multiplyScalar(1000));
    points.push(...pts);
    const g=new LineGeometry().setPositions(pts.flatMap(v=>v.toArray()));
    const mat=new LineMaterial({color,dashed,linewidth:dashed?1.7:2.3,transparent:true,depthWrite:false});
    const line=new Line2(g,mat);line.computeLineDistances();line.renderOrder=dashed?3:4;
    traces.add(line);
    const touch=ring(traces,90,16,color),end=pts.at(-1);
    touch.position.set(end.x,end.y,2);
 }
 function update(r,t,center,fade,resolution){
    layer.visible=fade>0;
    if(!layer.visible)return;
    grid.material.opacity=.18*fade;boundary.material.opacity=.84*fade;noHit.material.opacity=.55*fade;
    for(const o of traces.children){
       const m=o.material;
       m.opacity=(m.dashed?.66:.90)*fade;
       if(m.dashed){m.dashSize=8*resolution;m.gapSize=6*resolution}
    }
    ghost.visible=!!r.control?.flight&&t>=r.control.endState.time;
    if(ghost.visible){
       ghost.position.copy(airPosition(r.control,t));
       ghost.scale.setScalar(diameter(r.q)/2);
       ghost.material.opacity=.40*fade*ease(ghost.position.distanceTo(center)/100);
    }
 }
 // Project onto the current camera's screen axes. Both landing points stay
 // in the shot even when spin bends one trajectory out of the other plane.
 function fit(r,camera,target,range,aspect,fade){
    if(!fade)return range;
    if(main!==r||control!==r.control){
       main=r;control=r.control;points=[...anchors];
       for(const o of traces.children){o.geometry.dispose();o.material.dispose()}
       traces.clear();addTrace(main,false);addTrace(control,true);
    }
    const x=V(1,0,0).applyQuaternion(camera.quaternion),y=V(0,1,0).applyQuaternion(camera.quaternion);
    const box=new T.Box2(),p=new T.Vector2();
    for(const v of points)box.expandByPoint(p.set(v.dot(x),v.dot(y)));
    const size=box.getSize(new T.Vector2()),mid=box.getCenter(p);
    const goal=x.multiplyScalar(mid.x).addScaledVector(y,mid.y);
    target.lerp(goal,fade);
    return T.MathUtils.lerp(range,max((size.x+310)*1.12/aspect,(size.y+300)*1.4),fade);
 }
 return {fit,update};
}
export async function setupScene(view){
 const hardware=loadHardware();
 const scene=new T.Scene(),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 const canvas=renderer.domElement;
 renderer.localClippingEnabled=true;renderer.setPixelRatio(min(2,devicePixelRatio));view.prepend(canvas);
 const camera=new T.OrthographicCamera(-1,1,1,-1,1,90000);camera.up.set(0,0,1);
 const orbit=new OrbitControls(camera,canvas);orbit.enablePan=false;orbit.minZoom=.55;orbit.maxZoom=4;
 const fill=new T.DirectionalLight(0xadcfee,1.35),key=new T.DirectionalLight(0xfff6ec,2.18);
 fill.position.set(150,240,168);key.position.set(-60,-250,440);
 scene.add(new T.HemisphereLight(0xffffff,0xb4cdd9,1.53),key,fill);
 const set=new T.Group(),hand=makeHand(),ball=movingBall(scene);
 scene.add(set,hand);
 const stanceGuide=contactGuides(scene);
 let net,host,fitKey;
 function fitSet(q){
    const key=[q.host,q.netCount,q.netRadius,q.cordDiameter].join('/');
    if(fitKey===key)return;
    if(net)for(const o of [net.mesh,host]){
       set.remove(o);o.geometry.dispose();o.material.dispose();
    }
    fitKey=key;net=wovenNet(q);host=frame(q.host==='T',q);set.add(host,net.mesh);
 }
 const parts=await attachment(set,hardware);
 const grid=new T.GridHelper(3000,24,0x456675,0x42626e);
 grid.rotation.x=PI/2;grid.material.transparent=true;grid.material.opacity=.26;scene.add(grid);
 const spin=spinGuide(scene),air=flightGuide(scene),shadow=ballShadow(scene),approach=approachGuide(hand);
 let record,current,pose,mode='skin',style='follow',target=V(),center=V(),lock=false,time,fade=0;
 const render=()=>{
    if(lock||!record)return;
    const resolution=(camera.top-camera.bottom)/camera.zoom/view.clientHeight;
    spin(camera,record,current,center,resolution,fade);
    air.update(record,time,center,fade,resolution);
    shadow(record,time,center);
    if(mode==='section')ball.section(camera,center);
    renderer.render(scene,camera);
 };
 orbit.addEventListener('change',()=>{if(!lock)frameCamera()});
 function reset(viewMode,contact){
    // Look past the ball toward the finger pads when inspecting a precision strike.
    const fingers=viewMode==='detail'&&['index','two','fingers'].includes(contact);
    const direction=fingers?V(-.93,-.38,.26):V(.075,-1,.26);
    camera.position.copy(orbit.target).add(direction.normalize().multiplyScalar(38000));
    camera.zoom=1;camera.updateProjectionMatrix();orbit.update();
 }
 reset();
 function frameCamera(){
    if(!record)return;
    const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;
    const full=style==='wide',near=style==='detail';
    const atHand=current.time<.033?1:max(0,1-(current.time-.033)/.028);
    const span=full?1380:near?257:414+45*atHand;
    let range=max(full?930:near?202:278+37*atHand,span*h/w);
    if(full){
       target.set(0,0,190);
       if(time!=null)range=approach.fit(camera,target,center,w/h);
    }else target.copy(center).add(V(near?0:38-atHand*56,0,near?0:atHand*38-12));
    fade=!near&&time!=null&&record.flight?ease((time-record.endState.time)/min(.34,.55*record.flight.time)):0;
    stanceGuide(record,full&&fade<.1&&!!record.q.placement);
    grid.visible=fade<1;grid.material.opacity=.26*(1-fade);
    if(near&&time!=null&&time>=record.endState.time)grid.position.set(125*Math.round(center.x/125),125*Math.round(center.y/125),0);
    else grid.position.set(0,0,0);
    const hh=air.fit(record,camera,target,range,w/h,fade)*.5,ww=hh*w/h;
    camera.position.add(target.clone().sub(orbit.target));orbit.target.copy(target);
    Object.assign(camera,{left:-ww,right:ww,bottom:-hh,top:hh});
    camera.updateProjectionMatrix();lock=true;orbit.update();lock=false;render();
 }
 const size=new ResizeObserver(()=>{renderer.setSize(view.clientWidth,view.clientHeight,false);frameCamera()});
 size.observe(view);
 function draw(r,f,m,s,t){
    const q=r.q;
    if(r!==record){
       record=r;pose=strike(q,diameter(q)/2000);
       approach.prepare(r,pose);
       fitSet(q);
    }
    time=t;
    if(t!=null&&r.flight&&t>=r.endState.time){f=airFrame(r,t);m='skin'}
    current=f;mode=m;style=s;
    const heat=m==='press'||m==='stress';
    const palm=pose.pose(time??f.time);
    const handAlpha=time!=null&&r.handExit?1-ease((time-r.handExit.time-.035)/.045):1;
    hand.visible=handAlpha>0;
    hand.applyPose(palm);
    hand.traverse(o=>{
      if(o.isMesh){
         if(o.material.clippingPlanes?.length!==Number(m==='section')){
            o.material.clippingPlanes=m==='section'?[ball.clip]:[];o.material.needsUpdate=true;
         }
         const transparent=heat||m==='clear'||handAlpha<1;
         if(o.material.transparent!==transparent)o.material.needsUpdate=true;
         o.material.transparent=transparent;o.material.opacity=handAlpha*(heat?.17:m==='clear'?.38:1);
         o.material.depthWrite=!transparent;
      }
    });
    set.rotation.y=f.tilt;
    const cg=1000*frameBalance(q).x;
    set.position.set(1000*f.X-139*f.tilt,0,1000*f.H+cg*f.tilt);
    for(const part of [host,net.mesh]){
      if(part.material.transparent!==(heat||m==='clear'))part.material.needsUpdate=true;
      part.material.transparent=heat||m==='clear';part.material.opacity=heat?.24:m==='clear'?.4:1;part.material.depthWrite=!part.material.transparent;
    }
    net.updateFrame(f);parts(q,f,heat||m==='clear');
    if(set.userData.cut!==(m==='section')){
       set.userData.cut=m==='section';
       set.traverse(o=>{if(o.isMesh){o.material.clippingPlanes=set.userData.cut?[ball.clip]:[];o.material.needsUpdate=true}});
    }
    center.set(1000*f.x,1000*f.y,1000*f.z);
    ball.update(r,f,m,center);frameCamera();
 }
 return {draw,reset};
}

// Shared geometry for the whole-body court and close-up contact viewer.
export {movingBall,attachment,airFrame,ballShadow};
