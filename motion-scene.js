import {pathFocus} from './path-focus.js';
import {frameBalance} from './dist/mounts.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {makeAthlete} from './athlete.js';
import {makeHand} from './hand-source.js';
import {movingBall,attachment,airFrame,ballShadow} from './soft-scene.js';
import {wovenNet,frame} from './net-host.js';
const V=(...xyz)=>new T.Vector3(...xyz),mm=f=>V(f.x,f.y,f.z).multiplyScalar(1000);

function sample(r,feed,t){
 if(t<0){
   const first=r.frames[0],{pos}=feed.at(t),delta=V(...pos).sub(mm(first)).toArray();
   return {...first,x:pos[0]*.001,y:pos[1]*.001,z:pos[2]*.001,time:t,
     xyz:first.xyz.map((x,i)=>x+delta[i%3])};
 }
 if(r.flight&&t>=r.endState.time)return airFrame(r,t);
 let a=0,b=r.frames.length-1;
 while(b>a+1){const m=(a+b)>>1;if(r.frames[m].time<t)a=m;else b=m}
 return t-r.frames[a].time<r.frames[b].time-t?r.frames[a]:r.frames[b];
}
export async function makeCourt(element,studio=false){
 const scene=new T.Scene(),renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));
 element.prepend(renderer.domElement);
 const camera=new T.OrthographicCamera(-1,1,1,-1,1,70000);
 camera.up.set(0,0,1);camera.position.set(1500,-9200,2000);
 const orbit=new OrbitControls(camera,renderer.domElement);
 orbit.enablePan=false;orbit.minZoom=.48;orbit.maxZoom=6;
 const key=new T.DirectionalLight(0xfff2df,2.15),rim=new T.DirectionalLight(0xaadfff,1.65);
 key.position.set(3,-5,6);rim.position.set(-2,3,4);
 const person=makeAthlete(),hand=makeHand({wristOnly:true}),freeHand=makeHand({wristOnly:true}),set=new T.Group();
 scene.add(new T.HemisphereLight(0xffffff,0x8eafc1,1.48),key,rim,person,hand,freeHand,set);
 const ball=movingBall(scene),parts=await attachment(set),shadow=ballShadow(scene);
 const grid=new T.GridHelper(22000,88,0x599591,0x619893);
 grid.rotation.x=Math.PI/2;grid.material.transparent=true;grid.material.opacity=.13;
 grid.material.depthWrite=false;scene.add(grid);
 let shade;
 if(studio){
   // A matte surface for the service line, ball and player to share.
   grid.material.opacity=.062;
   const floor=new T.Mesh(new T.PlaneGeometry(35000,35000),new T.MeshStandardMaterial({color:0x19404d,roughness:.91}));
   floor.position.z=-3;scene.add(floor);
   const zone=new T.Mesh(new T.CircleGeometry(2585,160),new T.MeshBasicMaterial({color:0x276070,transparent:true,opacity:.26,depthWrite:false}));
   zone.position.z=-1;scene.add(zone);
   key.position.set(-2,-3,5);rim.position.set(2,3,3);
   shade=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:0x061621,transparent:true,opacity:.25,depthWrite:false}));
   shade.scale.set(390,225,1);scene.add(shade);
 }
 const ring=(radius,thickness,color,opacity)=>{
   const obj=new T.Mesh(new T.RingGeometry(radius-thickness,radius,320),new T.MeshBasicMaterial({
     color,transparent:true,opacity,side:T.DoubleSide,depthWrite:false}));
   obj.position.z=1;scene.add(obj);return obj;
 };
 const service=ring(2600,24,0x91d8c5,.5),nhz=ring(1000,19,0x93ede2,.65);
 ring(8500,28,0x649baf,.52);
 const target=ring(58,11,0xffad6f,.95);
 ring(460,460,0x041723,.34);
 const footShadows=[0,1].map(()=>ring(160,160,0x000b14,.44));
 const paths=new T.Group();scene.add(paths);
 function trace(points,color,dashed=false){
   const material=dashed?new T.LineDashedMaterial({color,dashSize:28,gapSize:14,transparent:true,opacity:.8}):
     new T.LineBasicMaterial({color,transparent:true,opacity:.9});
   const obj=new T.Line(new T.BufferGeometry().setFromPoints(points),material);
   if(dashed)obj.computeLineDistances();
   paths.add(obj);
 }
 let current,net,host,center=V(),time=0,view='court',fitting=false,pose,mirror=1;
 function load(r,feed){
   const q=r.q;
   current=r;mirror=q.hand==='L'?-1:1;
   if(net)for(const part of [net.mesh,host]){set.remove(part);part.geometry.dispose();part.material.dispose()}
   net=wovenNet(q);host=frame(q.host==='T',q);set.add(net.mesh,host);
   for(const o of paths.children){o.geometry.dispose();o.material.dispose()}
   paths.clear();
   trace(feed.path.map(p=>V(...p.pos)),0xffbf72);
   trace(r.frames.map(mm),0x90f3e0,true);
   if(r.flight)trace(r.flight.path.map(p=>V(...p).multiplyScalar(1000)),0x8ee7de,true);
   target.position.set(q.aim,q.across,209);
   const rally=q.distance<1000;
   service.material.opacity=rally?.12:.56;nhz.material.opacity=rally?.62:.23;
 }
 const route=pathFocus(scene,element,()=>reset(studio?'serve':'body'));
 function focusPath(v){route.select(v,pose);reset('path')}
 function fit(){
   if(fitting||!current)return;
   fitting=true;
   const width=element.clientWidth,height=element.clientHeight,aspect=width/height;
   const rally=current.q.distance<1000;
   const aim=V(rally?-585:-1300,100,735);
   let h=Math.max(2220,(rally?3000:4420)/aspect);
   if(view==='path'&&route.focus){
     aim.copy(route.focus.center);h=route.focus.h*Math.max(1,1/aspect);
   }else if(view==='fingers'){
     aim.copy(center);
     const s=current.q.serveKind==='reverse'?-1:1;
     aim.x-=29;aim.z+=s*17;
     h=Math.max(246,343/aspect);
   }else if(view==='rim'){
     aim.copy(center);
     aim.lerp(V(466,0,202),.27);
     h=Math.max(257,436/aspect);
   }else if(view==='net'){
     aim.copy(center).lerp(V(126,0,225),.39);
     h=Math.max(529,887/aspect);
   }else if(view==='serve'){
     // Track a little toward the set once the hand releases the ball.
     const w=T.MathUtils.smoothstep(time,.02,.26);
     const prep=1-T.MathUtils.smoothstep(time,-.185,.11);
     aim.set(-1430-900*prep+135*w,0,827-85*w);
     const sideSpan=T.MathUtils.lerp(4400,2160,prep);
     h=Math.max(2110,sideSpan/aspect);
   }else if(view==='hand'){aim.copy(center);h=Math.max(395,630/aspect)}
   else if(view==='body'){
     aim.copy(V(...pose.hip));aim.x+=210;aim.z=pose.height*(rally?.32:.44);
     h=Math.max(pose.height*(rally?.93:1.25),2020/aspect);
   }else if(view==='above'){
     aim.z=280;h=Math.max(2420,(rally?3000:4410)/aspect);
   }
   if(current.flight&&(view==='court'||view==='above'||view==='serve')){
     const w=T.MathUtils.smoothstep(time,current.endState.time,current.endState.time+Math.min(.32,current.flight.time*.55));
     aim.lerp(V(0,0,view==='serve'?920:210).lerp(center,view==='serve'?.48:.6),w);
     h=T.MathUtils.lerp(h,Math.max(2200,center.z*1.46+650,center.length()*1.6/aspect+1000,Math.hypot(center.x,center.y)*1.32),w);
   }
   camera.position.add(aim.clone().sub(orbit.target));orbit.target.copy(aim);
   Object.assign(camera,{left:-aspect*h/2,right:aspect*h/2,top:h/2,bottom:-h/2});
   camera.updateProjectionMatrix();orbit.update();renderer.render(scene,camera);fitting=false;
 }
 function reset(id){
   if(id!=='path')route.select(null);
   view=id;
   const sign=current?.q.serveKind==='reverse'?-1:1;
   const dir=id==='rim'?V(.28,-mirror,.225):id==='net'?V(.56,-mirror,.62):
     id==='fingers'?V(sign<0?-.85:-.23,-mirror,.19):id==='serve'?V(.34,-mirror,.26):id==='above'?V(.001,-.025,1):id==='body'?V(.66,-mirror,.18):id==='hand'?V(.55,-mirror,.44):V(.13,-mirror,.24);
   camera.zoom=1;camera.position.copy(orbit.target).addScaledVector(dir.normalize(),20000);fit();
 }
 orbit.addEventListener('change',fit);
 new ResizeObserver(()=>{renderer.setSize(element.clientWidth,element.clientHeight,false);fit()}).observe(element);
 function draw(r,k,t,mode,lines,contactMap=false){
   if(r!==current){
     const flip=(r.q.hand==='L'?-1:1)!==mirror;
     if(view==='path')reset(studio?'serve':'body');
     load(r,k.feed);
     if(flip)camera.position.y=2*orbit.target.y-camera.position.y;
   }
   time=t;pose=k.at(t);route.update(pose);
   const f=sample(r,k.feed,t),q=r.q;center=mm(f);
   pose.showHand=false;
   person.applyPose(pose,mode);
   hand.applyPose(pose.palm,mode,pose.activation.wrist,pose.command.wrist);
   freeHand.applyPose(pose.freePalm,mode,0,0);
   if(shade)shade.position.set(pose.hip[0],pose.hip[1],1);
   [pose.left,pose.right].forEach(({toe,heel},i)=>{
     const o=footShadows[i];
     o.scale.y=.39;o.rotation.z=Math.atan2(toe[1]-heel[1],toe[0]-heel[0]);o.position.copy(V(...toe).lerp(V(...heel),.5));
     o.material.opacity=.43/(1+o.position.z/55);o.position.z=1;
   });
   const cg=1000*frameBalance(q).x;
   set.rotation.y=f.tilt;set.position.set(1000*f.X-139*f.tilt,0,1000*f.H+cg*f.tilt);
   net.updateFrame(f);parts(q,f,false);paths.visible=target.visible=lines;
   ball.update(r,f,contactMap&&t>=0&&t<r.endState.time?'press':'skin',center);shadow(r,t,center);fit();
   return pose;
 }
 // Hit-test only on taps. Dynamic branches and hand instances can move
 // outside their previous bounds. Hidden layers must never intercept a tap.
 function identify(clientX,clientY){
   const rect=renderer.domElement.getBoundingClientRect();
   const ray=new T.Raycaster(),visible=[];
   ray.setFromCamera(new T.Vector2(2*(clientX-rect.left)/rect.width-1,1-2*(clientY-rect.top)/rect.height),camera);
   for(const root of [person,hand,freeHand])root.traverseVisible(o=>{
     if(!o.isMesh)return;
     if(o.isInstancedMesh)o.computeBoundingSphere();
     else o.geometry.computeBoundingSphere();
     visible.push(o);
   });
   const hits=ray.intersectObjects(visible,false);
   // The nerves are drawn on top. In ligament view the bones are translucent.
   const hit=hits.find(h=>!h.object.material.depthTest||!h.object.material.transparent)??hits[0];
   if(!hit)return '';
   const {object,faceIndex,instanceId}=hit;
   const {structures,trianglesPerPath,landmarks,region}=object.userData;
   const label=(name,side)=> (side===1?'Left · ':side===-1?'Right · ':'')+name;
   if(structures){
     const item=structures[Math.floor(faceIndex/trianglesPerPath)];
     return label(item.name,item.side);
   }
   if(landmarks){
     let root=object;
     while(root.parent&&root.parent!==scene)root=root.parent;
     const striking=pose.striking==='left'?1:-1;
     return label(landmarks[instanceId],root===hand?striking:-striking);
   }
   if(!region)return '';
   const {key,side,type}=region;
   const bones={head:'Skull',neck:'Cervical spine',trunk:'Spine and rib cage',pelvis:'Pelvis',scapula:'Scapula',
     upper:'Humerus and joint ends',fore:'Forearm joints',thigh:'Femur and knee',shin:'Tibia and fibula',foot:'Foot bones',hand:'Hand bones'};
   const parts={head:'Cranial',neck:'Neck',trunk:'Trunk',pelvis:'Hip',scapula:'Shoulder',upper:'Upper arm',fore:'Forearm',thigh:'Thigh',shin:'Lower leg',foot:'Foot',hand:'Hand'};
   return label(type==='surface'?bones[key]:parts[key]+(type==='nerve'?' nerve paths':' muscles'),side);
 }
 return {draw,reset,identify,focusPath};
}
