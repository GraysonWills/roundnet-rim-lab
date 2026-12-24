// Motion-dependent anatomical paths. All endpoints use the local frame of
// their attachment bone or a named, already posed landmark. These are paths
// for inspection. They do not prescribe force, stiffness or damage limits.
import * as T from 'three';

const V=(...p)=>new T.Vector3(...p),X=V(1,0,0),Z=V(0,0,1);
const bone=0xf0dcb6,tendon=0xf2d5bc,capsule=0x32b3c0,collateral=0xf4a347,cruciate=0xe46557;
export function tissuePaths(mode){
 const paths=[],ligaments=mode==='ligament',muscle=mode==='muscle',neural=mode==='neural';
 const local=(frame,x,y,z)=>(frames,p,out)=>out.set(x,y,z).applyMatrix4(frames[frame].matrix);
 const point=(name,side,delta=0)=>(frames,p,out)=>{
   const limb=p[side===1?'left':'right'];
   out.set(...limb[name]);
   if(delta)out.addScaledVector(V(...limb.radialAxis),delta*p.height/1800);
 };
 const route=(name,color,radius,a,b,c=null,channel=null,side=0)=>{
   paths.push({name,color:new T.Color(color),radius,a,b,c,channel,side});
 };
 const rib=(...v)=>local('trunk0',...v);
 const pel=(...v)=>local('pelvis0',...v);
 if(ligaments){
   route('Anterior longitudinal ligament',capsule,5,pel(-16,0,58),rib(-31,0,465),rib(-77,0,245));
   route('Supraspinous ligament',collateral,4,pel(-79,0,69),rib(-91,0,465),rib(-161,0,263));
 }
 for(const s of [-1,1]){
   const first=paths.length;
   const a=(...v)=>local('upper'+s,...v),f=(...v)=>local('fore'+s,...v);
   const t=(...v)=>local('thigh'+s,...v),c=(...v)=>local('shin'+s,...v),shoe=(...v)=>local('foot'+s,...v);
   const scap=(...v)=>local('scapula'+s,...v);
   const distalRadius=point('wrist',s,14),distalUlna=point('wrist',s,-9);
   // Distal radius follows the thumb as the forearm rotates. The proximal
   // radial head remains adjacent to the capitulum at the elbow.
   route('Radius',bone,8,distalRadius,f(4,s*13,262),f(13,s*13,134));
   route('Ulna',bone,8,distalUlna,f(-9,-s*10,276),f(-7,-s*5,129));
   route('Clavicle',bone,9,rib(74,s*8,450),scap(3,0,25),rib(56,s*108,481));
   route('Scapular spine',bone,8,scap(-65,-s*121,-11),scap(5,0,28),scap(-60,-s*42,16));
   if(ligaments){
     const band=(...args)=>route(...args);
     band('Acromioclavicular',collateral,5,rib(34,s*153,475),scap(7,0,32));
     band('Coracohumeral',capsule,6,scap(26,-s*42,16),a(16,s*18,302));
     band('Inferior glenohumeral',capsule,5,scap(-3,-s*21,-17),a(-3,-s*21,281));
     band('Ulnar collateral',collateral,5,a(3,-s*34,9),f(8,-s*22,235));
     band('Radial collateral',capsule,5,a(1,s*33,9),f(6,s*25,242));
     band('Annular ligament of radius',capsule,3,f(-4,s*7,247),f(14,s*9,248),f(1,s*44,248));
     band('Iliofemoral',collateral,7,pel(36,s*113,42),t(19,s*40,375));
     band('Pubofemoral',capsule,5,pel(53,s*60,-29),t(6,s*8,371));
     band('Ischiofemoral',capsule,6,pel(-28,s*82,-31),t(-20,s*29,383));
     band('Anterior cruciate',cruciate,6,t(-12,s*12,16),c(16,0,397));
     band('Posterior cruciate',cruciate,6,t(10,-s*9,21),c(-17,0,395));
     band('Tibial collateral',collateral,6,t(0,-s*39,16),c(-4,-s*34,354));
     band('Fibular collateral',collateral,5,t(0,s*40,18),c(-6,s*30,366));
     band('Patellar ligament',tendon,8,t(42,0,-2),c(25,0,350));
     band('Anterior talofibular',capsule,4,c(-2,s*27,0),shoe(102,s*19,50));
     band('Calcaneofibular',collateral,5,c(-4,s*29,2),shoe(43,s*23,28));
     band('Deltoid ligament',capsule,6,c(0,-s*26,5),shoe(91,-s*26,33));
     band('Long plantar',capsule,4,shoe(45,0,12),shoe(174,0,19));
   }
   if(muscle){
     const body=(name,key,r,from,to,via)=>route(name,0xec835e,r,from,to,via,key,s);
     body('Pectoralis major','shoulder',24,rib(94,s*15,400),a(17,-s*9,251),rib(140,s*118,435));
     body('Latissimus dorsi','shoulder',22,rib(-71,s*35,177),a(0,-s*14,262),rib(-132,s*148,321));
     body('Supraspinatus','shoulder',12,scap(-70,-s*92,14),a(6,s*16,304),scap(-50,-s*18,31));
     body('Long head of biceps','elbow',17,scap(14,-s*20,9),f(16,s*11,227),a(79,-s*13,160));
     body('Long head of triceps','elbow',19,scap(-20,-s*12,-22),f(-24,-s*8,258),a(-74,0,143));
     body('Brachioradialis','elbow',13,a(8,s*21,66),distalRadius,f(31,s*51,182));
     body('Pronator teres','wrist',12,a(5,-s*22,6),f(21,s*19,119),f(52,-s*4,192));
     body('Gluteus medius','hips',30,pel(-8,s*131,109),t(-8,s*46,390),pel(-33,s*173,46));
     body('Rectus femoris','legs',28,pel(47,s*106,55),t(44,0,7),t(125,-s*8,237));
     body('Biceps femoris','legs',23,pel(-45,s*81,-52),c(-2,s*26,365),t(-117,s*45,164));
     body('Gastrocnemius','legs',26,t(-20,s*15,30),c(-36,0,107),c(-91,s*13,301));
     route('Achilles tendon',tendon,8,c(-44,0,144),shoe(19,0,43),c(-39,0,45));
   }
   if(neural){
     route('Brachial plexus',0x6df8ee,4,rib(-45,s*28,475),a(0,0,318),scap(5,-s*52,-8),'arm',s);
     route('Sciatic nerve',0x6df8ee,5,pel(-32,s*48,53),t(-24,0,219),t(-45,s*6,394),'lower',s);
   }
   for(let i=first;i<paths.length;i++)paths[i].side=s;
 }
 const rows=10,cols=8,count=(rows+1)*cols;
 const geometry=new T.BufferGeometry(),indices=[];
 const pos=new T.BufferAttribute(new Float32Array(paths.length*count*3),3),rgb=new T.BufferAttribute(new Float32Array(pos.array.length),3);
 for(let i=0;i<paths.length;i++)for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){
   const start=i*count+j*cols,a=start+k,b=start+(k+1)%cols;
   indices.push(a,b,a+cols,b,b+cols,a+cols);
 }
 geometry.setAttribute('position',pos);geometry.setAttribute('color',rgb);geometry.setIndex(indices);
 const material=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.73,vertexColors:true});
 const mesh=new T.Mesh(geometry,material);mesh.frustumCulled=false;
 mesh.name='Anatomical paths';
 mesh.userData.trianglesPerPath=rows*cols*2;
 mesh.userData.structures=paths.map(p=>({name:p.name,side:p.side}));
 const A=V(),B=V(),C=V(),P=V(),N=V(),U=V(),W=V(),dir=V(),paint=new T.Color();
 const hot=new T.Color(0xffbd65),cool=new T.Color(0x9e3546);
 function update(frames,p){
   const channels=p.activation??{},level=p.command??{},strike=p.striking==='left'?1:-1;
   for(let i=0;i<paths.length;i++){
     const {color,radius,a,b,c,channel,side}=paths[i];
     a(frames,p,A);b(frames,p,B);
     if(c)c(frames,p,C);else C.copy(A).lerp(B,.5);
     const off=side!==strike&&['arm','shoulder','elbow','wrist'].includes(channel);
     const drive=off?0:neural?(channel==='arm'?Math.max(level.shoulder,level.wrist,level.elbow):Math.max(level.legs,level.hips)):channels[channel]??0;
     for(let j=0;j<=rows;j++){
       const t=j/rows,h=1-t,belly=Math.sin(t*Math.PI);
       const r=radius*p.height/1800*(channel&&muscle?.19+.81*belly**.75:1);
       P.copy(A).multiplyScalar(h*h).addScaledVector(C,2*t*h).addScaledVector(B,t*t);
       N.subVectors(C,A).multiplyScalar(h).addScaledVector(dir.subVectors(B,C),t).normalize();
       if(!j)U.crossVectors(N,Math.abs(N.z)>.86?X:Z).normalize();
       else U.addScaledVector(N,-N.dot(U)).normalize();
       W.crossVectors(N,U);
       paint.copy(color);
       if(channel&&muscle&&j>0&&j<rows)paint.copy(cool).lerp(hot,drive);
       else if(channel&&neural)paint.lerp(hot,drive);
       for(let k=0;k<cols;k++){
         const theta=2*Math.PI*k/cols,index=i*count+j*cols+k;
         dir.copy(P).addScaledVector(U,r*Math.cos(theta)).addScaledVector(W,r*Math.sin(theta));
         pos.setXYZ(index,dir.x,dir.y,dir.z);
         rgb.setXYZ(index,paint.r,paint.g,paint.b);
       }
     }
   }
   pos.needsUpdate=rgb.needsUpdate=true;geometry.computeVertexNormals();
 }
 return {mesh,update};
}
