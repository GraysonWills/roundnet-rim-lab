// Pose-driven estimates. Inputs use the rig's mm, ball's SI and seconds.
// Net intersegmental resultants and tensile PATH geometry have different
// meanings. Neither is a measurement of the load borne by a particular tissue.
import {handPads} from './hand-pads.js';
const {abs,PI,max,min,hypot,acos}=Math;
const D=PI/180,X=[1,0,0],Z=[0,0,1],zero=()=>[0,0,0],gravity=[0,0,-9.81];
const plus=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]];
const sub=(a,b)=>plus(a,b,-1),scale=(a,k)=>[k*a[0],k*a[1],k*a[2]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const norm=a=>hypot(...a),unit=a=>scale(a,1/(norm(a)||1)),mix=(a,b,t=.5)=>plus(a,sub(b,a),t);
const angle=(a,b)=>acos(max(-1,min(1,dot(unit(a),unit(b)))))/D;
const orth=(hint,n)=>{
 const v=plus(hint,n,-dot(hint,n));
 return norm(v)>1e-8?unit(v):unit(cross(abs(n[2])<.88?Z:X,n));
};
const metres=a=>scale(a,.001);
const center=f=>[f.x,f.y,f.z],velocity=f=>[f.vx,f.vy,f.vz];
const opposite=s=>s==='right'?'left':'right';
// Mean of two reference tables in de Leva 1996, table 4. Mass fraction,
// CoM fraction, symmetric transverse and axial radii as fractions of length.
// Hand ends near the third knuckle. A tip length here overestimates inertia.
const inertia={
 hand:[.00585,.7687,.5315,.368], fore:[.015,.45665,.26475,.1075],
 upper:[.0263,.5763,.273,.153], trunk:[.43015,.43185,.35375,.181],
 head:[.0681,.5935,.35675,.315], thigh:[.1447,.38535],
 shin:[.0457,.44375], foot:[.0133,.42145]
};
const fraction=Object.entries(inertia).reduce((v,[k,a])=>v+a[0]*(['trunk','head'].includes(k)?1:2),0);
// A complete frame, including a longitudinal reference for forearm roll.
function body(p,kg){
 const a=p[p.striking],b=p[opposite(p.striking)],parts=[];
 function add(key,start,end,hint){
   const [m,c,r,l]=inertia[key],mass=m*kg/fraction,com=metres(mix(start,end,c));
   if(!hint){parts.push({com,mass});return}
   const vector=sub(end,start),axis=unit(vector),x=orth(hint,axis),ml2=mass*dot(vector,vector)*1e-6;
   parts.push({com,mass,basis:[x,cross(axis,x),axis],trans:ml2*r*r,long:ml2*l*l});
 }
 for(const arm of [a,b]){
   const {wrist,hand,elbow,shoulder,radialAxis}=arm;
   add('hand',wrist,mix(wrist,hand,.52),arm===a?p.palm.v:p.freePalm.v);
   add('fore',elbow,wrist,radialAxis);
   add('upper',shoulder,elbow,sub(wrist,elbow));
 }
 add('trunk',p.neck,p.hip,p.chestFront);
 add('head',plus(p.head,unit(sub(p.head,p.neck)),103*p.height/1800),p.neck,sub(p.nose,p.head));
 for(const leg of [a,b]){
   add('thigh',leg.hip,leg.knee);
   add('shin',leg.knee,leg.ankle);
   add('foot',leg.heel,leg.toe);
 }
 return {parts,joints:[a.wrist,a.elbow,a.shoulder,p.hip].map(metres)};
}
// H about each CoM. For an orthonormal basis, Σ e_i × de_i/dt = 2ω.
function momentum(a,b,h){
 const v=scale(sub(b.com,a.com),1/h);
 if(!a.basis)return {v};
 const omega=scale(a.basis.reduce((sum,u,i)=>plus(sum,cross(u,b.basis[i])),zero()),.5/h);
 const axis=unit(plus(a.basis[2],b.basis[2]));
 const H=plus(scale(omega,a.trans),axis,(a.long-a.trans)*dot(omega,axis));
 return {v,H};
}
const names=['Wrist','Elbow','Shoulder','Trunk base'],distal=[1,2,3,8];
const loads=()=>({force:zero(),moment:zero(),external:null});
// Integrate Newton–Euler about each moving joint, summing each distal
// segment only once. The lower limbs enter the net ground force separately.
function balance(at,mid,kg,duration,n){
 const h=duration/n,structures=names.map(loads),ground=zero();
 const before=body(at(mid-duration/2-h/2),kg);
 let prev=body(at(mid-duration/2+h/2),kg);
 let rates=before.parts.map((part,i)=>momentum(part,prev.parts[i],h));
 for(let j=0;j<n;j++){
   const next=body(at(mid-duration/2+(j+1.5)*h),kg);
   const newRates=prev.parts.map((part,i)=>momentum(part,next.parts[i],h));
   for(const [i,{com,mass}] of prev.parts.entries()){
     const F=scale(plus(sub(newRates[i].v,rates[i].v),gravity,-h),mass);
     for(let d=0;d<3;d++)ground[d]+=F[d];
     if(i>=8)continue;
     const H=sub(newRates[i].H,rates[i].H);
     for(let u=0;u<structures.length;u++){
       if(i>=distal[u])continue;
       const row=structures[u],joint=prev.joints[u];
       row.force=plus(row.force,F);
       row.moment=plus(plus(row.moment,H),cross(sub(com,joint),F));
     }
   }
   prev=next;rates=newRates;
 }
 return {structures,ground};
}
function contact(at,r,a,b){
 const samples=(r.frames??[]).filter(f=>f.time>=a.time&&f.time<=b.time);
 const rows=names.map(loads);
 let force=null,peak=r.stats?.[0]?.time??(a.time+b.time)/2;
 const detailed=samples.some(f=>f.reaction);
 const push=(f,F,M,dt)=>{
   if(detailed&&(force===null||norm(F)>force)){
     peak=f.time;force=norm(F);
   }
   const p=at(f.time),side=p[p.striking];
   const joints=[side.wrist,side.elbow,side.shoulder,p.hip];
   for(const [i,row] of rows.entries()){
     // The stored free couple is already about the ball center in N m.
     const torque=plus(M,cross(sub(center(f),metres(joints[i])),F));
     row.force=plus(row.force,F,dt);row.moment=plus(row.moment,torque,dt);
     if(detailed)row.external=max(row.external??0,norm(torque));
   }
 };
 if(detailed){
   for(const [i,f] of samples.entries()){
     if(!f.reaction)continue;
     const dt=((samples[i+1]?.time??b.time)-(samples[i-1]?.time??a.time))*.5;
     push(f,f.reaction.slice(0,3),f.reaction.slice(3),dt);
   }
 }else{
   const hand=r.stats?.[0];
   // A short probe has velocity endpoints and integrated shell moments
   // only. Assume the impulse acts at mid-contact, neglect air over contact.
   const J=scale(plus(sub(velocity(a),velocity(b)),gravity,b.time-a.time),r.mass);
   const M=scale([hand?.rollImpulse??0,hand?.delta??0,hand?.sideImpulse??0],-1);
   push({x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2,time:(a.time+b.time)/2},J,M,1);
 }
 return {peak,force,rows,detailed};
}
// Attachment coordinates follow the axes of the displayed athlete. These
// polylines approximate routing, including a few additional deep stabilizers.
// Length and effective line leverage are purely geometric.
export function lines(p,lead){
 const size=p.height/1800,out=[];
 function frame(o,x,y,z,sx=size,sy=size,sz=size){
   return (i,j,k)=>plus(plus(plus(o,x,i*sx),y,j*sy),z,k*sz);
 }
 function span(o,e,h,l){
   const z=unit(sub(e,o)),x=orth(h,z);
   return frame(o,x,cross(z,x),z,size,size,norm(sub(e,o))/l);
 }
 function line(group,name,joint,role,...path){
   let length=0;
   for(let i=1;i<path.length;i++)length+=norm(sub(path[i],path[i-1]));
   const i=group==='Hand'&&path.length>3?2:path.length-1;
   const end=path[i],dir=unit(sub(path[i-1],end));
   const lever=cross(sub(end,joint),dir);
   const axisArm=group==='Hand'?dot(lever,unit(cross(p.palm.w,p.palm.u))):null;
   out.push({name,group,role,length,arm:norm(lever),axisArm,path,direction:dir});
 }
 const z=unit(sub(p.chest,p.hip)),front=p.chestFront,left=p.chestLeft;
 const up=unit(mix(Z,z,.56)),hips=orth(sub(p.left.hip,p.right.hip),up);
 const rib=frame(p.hip,front,left,z,size,norm(sub(p.left.shoulder,p.right.shoulder))/400,norm(sub(p.chest,p.hip))/490);
 const pel=frame(p.hip,cross(hips,up),hips,up,size,norm(sub(p.left.hip,p.right.hip))/190);
 const s=p.striking==='left'?1:-1,{shoulder,elbow,wrist,radialAxis}=p[p.striking];
 const curl=plus(unit(sub(shoulder,elbow)),unit(sub(wrist,elbow)));
 const ref=norm(curl)<.08?front:curl;
 const scap=frame(shoulder,front,left,z),a=span(elbow,shoulder,ref,321),f=span(wrist,elbow,ref,275);
 for(const leg of [lead,opposite(lead)]){
   const l=leg==='left'?1:-1,{hip,knee,ankle,toe,heel}=p[leg];
   const bend=plus(unit(sub(knee,ankle)),unit(sub(knee,hip))),forward=unit(sub(toe,heel));
   const hint=norm(bend)<.15?forward:bend,lat=unit(cross(Z,forward));
   const thigh=span(knee,hip,hint,433),shin=span(ankle,knee,hint,414);
   const foot=frame(heel,forward,lat,cross(forward,lat),norm(sub(toe,heel))/280);
   const g=leg==='left'?'Left leg':'Right leg';
   line(g,'Soleus and Achilles',ankle,'Plantar flexion',shin(-25,0,235),shin(-44,0,144),foot(19,0,43));
   line(g,'Gastrocnemius',ankle,'Knee flexion and plantar flexion',thigh(-20,l*15,30),shin(-56,l*13,201),foot(19,0,43));
   line(g,'Rectus femoris',knee,'Knee extension and hip flexion',pel(47,l*106,55),thigh(62,0,15),shin(25,0,350));
   line(g,'Biceps femoris',knee,'Knee flexion and hip extension',pel(-45,l*81,-52),thigh(-60,l*26,100),shin(-2,l*26,365));
   line(g,'Gluteus maximus',hip,'Hip extension',pel(-97,l*69,66),thigh(-27,l*28,348));
   line(g,'Gluteus medius',hip,'Lateral pelvic control',pel(-8,l*131,109),thigh(-8,l*46,390));
   line(g,'Tibialis anterior',ankle,'Lift forefoot',shin(25,l*14,289),shin(31,0,9),foot(151,-l*25,19));
   line(g,'Adductor longus',hip,'Draw thigh toward midline',pel(47,l*23,-21),thigh(-13,-l*24,208));
   line(g,'Iliacus',hip,'Flex hip',pel(52,l*96,97),pel(37,l*74,-9),thigh(5,-l*22,381));
   line(g,'Vastus lateralis',knee,'Straighten knee',thigh(15,l*31,355),thigh(52,l*17,9),shin(25,0,350));
   line('Ligament',g+' · anterior cruciate',knee,'Resist anterior tibial motion',thigh(-12,l*12,16),shin(16,0,397));
   line('Ligament',g+' · posterior cruciate',knee,'Resist posterior tibial motion',thigh(10,-l*9,21),shin(-17,0,395));
 }
 const lumbar=mix(p.hip,p.chest,.25);
 line('Trunk','External oblique',lumbar,'Turn away from striking side',rib(35,s*138,288),pel(93,s*63,34));
 line('Trunk','Opposite internal oblique',lumbar,'Assist the same turn',pel(61,-s*130,49),rib(102,-s*54,255));
 line('Trunk','Multifidus',lumbar,'Segmental control',pel(-70,s*46,65),rib(-76,s*11,174));
 line('Trunk','Erector spinae',lumbar,'Control forward lean',pel(-80,s*34,69),rib(-82,s*48,356));
 line('Shoulder','Pectoralis major',shoulder,'Bring arm across chest',rib(94,s*15,400),rib(125,s*118,435),a(17,-s*9,251));
 line('Shoulder','Latissimus dorsi',shoulder,'Arm adduction and extension',rib(-71,s*35,177),rib(-94,s*148,321),a(0,-s*14,262));
 line('Shoulder','Anterior deltoid',shoulder,'Lift arm forward',rib(57,s*115,456),scap(29,s*14,0),a(12,s*21,174));
 line('Scapula','Serratus anterior',shoulder,'Slide scapula around ribs',rib(71,s*122,287),rib(-20,s*149,360),scap(-72,-s*95,-95));
 line('Scapula','Lower trapezius',shoulder,'Support upward scapular rotation',rib(-67,0,207),scap(-61,-s*103,-8));
 line('Cuff','Supraspinatus',shoulder,'Assist elevation and centering',scap(-70,-s*92,14),scap(-50,-s*18,31),a(6,s*16,304));
 line('Cuff','Infraspinatus',shoulder,'External rotation',scap(-77,-s*97,-46),a(-20,s*19,307));
 line('Cuff','Teres minor',shoulder,'External rotation',scap(-62,-s*56,-52),a(-18,s*20,292));
 line('Cuff','Subscapularis',shoulder,'Internal rotation',scap(-28,-s*109,-44),a(21,-s*7,311));
 line('Arm','Long head of triceps',elbow,'Elbow extension',scap(-20,-s*12,-22),a(-52,0,143),f(-24,-s*8,258));
 line('Arm','Long head of biceps',elbow,'Elbow flexion and supination',scap(14,-s*20,9),a(46,-s*13,160),f(16,s*11,227));
 const radius=plus(wrist,radialAxis,14*size);
 line('Arm','Brachioradialis',elbow,'Control elbow flexion',a(8,s*21,66),f(31,s*33,182),radius);
 line('Arm','Pronator teres',elbow,'Rotate radius over ulna',a(5,-s*22,6),plus(f(17,0,119),radialAxis,17*size));
 line('Arm','Supinator',elbow,'Rotate palm outward',a(4,s*25,6),plus(f(-11,0,198),radialAxis,14*size));
 const guide=d=>plus(wrist,p.palm.w,d*size);
 const palm=frame(scale(p.palm.center,1000),p.palm.u,p.palm.v,p.palm.w,1,1,1);
 line('Hand','Wrist flexor line',wrist,'Palmward bend',a(8,-s*29,8),guide(-15),palm(0,20,2));
 line('Hand','Wrist extensor line',wrist,'Back-of-hand bend',a(7,s*29,29),guide(14),palm(0,15,37));
 for(const digit of ['index','middle','ring','little']){
   const controls=p.palm.bones??handPads;
   const joints=controls.filter(pt=>pt.part===digit&&[0,3,6,8].includes(pt.station)).map(pt=>{
     // Follow the palmar face of each moving phalanx, including its rotation.
     const depth=pt.r*.86;
     return palm(pt.x-depth*(pt.m?.[2]??0),pt.y-depth*(pt.m?.[5]??0),pt.z-depth*(pt.m?.[8]??1));
   });
   if(joints.length===4){
     const name=digit[0].toUpperCase()+digit.slice(1)+' flexor';
     line('Hand',name,wrist,'Close finger around ball',f(19,0,169),guide(-12),palm(-10,0,1),...joints);
   }
 }
 line('Ligament','Anterior longitudinal',lumbar,'Limit extension',pel(-16,0,58),rib(-47,0,230),rib(-31,0,465));
 line('Ligament','Supraspinous',lumbar,'Limit flexion',pel(-79,0,69),rib(-107,0,251),rib(-91,0,465));
 line('Ligament','Inferior glenohumeral',shoulder,'Support shoulder capsule',scap(-3,-s*21,-17),a(-3,-s*21,281));
 line('Ligament','Ulnar collateral',elbow,'Limit valgus motion',a(3,-s*34,9),f(8,-s*22,235));
 return out;
}
// These are comparison scales for this virtual participant. They are neither
// measured abilities nor detection thresholds for injury or tissue failure.
const scales=[10,55,130,350];
function scan(at,a,b,lead,flex){
 let turnDeg=0,wristDeg=0,elevation=0,kneeDeg=0,reachMm=0;
 const timing=['Pelvis','Thorax','Upper arm','Forearm','Hand'].map(name=>({name,ms:0,speed:0}));
 const axes=p=>{
   const arm=p[p.striking];
   return [sub(p.left.hip,p.right.hip),p.chestLeft,sub(arm.elbow,arm.shoulder),
     sub(arm.wrist,arm.elbow),sub(arm.hand,arm.wrist)];
 };
 let prev;
 for(let ms=-200;ms<=max(25,Math.ceil((b.time-a.time)*1000));ms+=5){
   const p=at(a.time+ms*.001),arm=p[p.striking],vectors=axes(p);
   if(ms<=0)kneeDeg=max(kneeDeg,p[lead].kneeAngle);
   turnDeg=max(turnDeg,abs(p.rotation-p.pelvicRotation));
   elevation=max(elevation,angle(sub(p.hip,p.chest),vectors[2]));
   if(ms>=0&&a.time+ms*.001<=b.time){
     wristDeg=max(wristDeg,p.wristBend);
     reachMm=max(reachMm,p.reachError,p.left.legError,p.right.legError);
   }
   if(prev&&ms-2.5<=(b.time-a.time)*1000){
     vectors.forEach((v,i)=>{
       const speed=angle(v,prev[i])/.005;
       if(speed>timing[i].speed)Object.assign(timing[i],{ms:ms-2.5,speed});
     });
   }
   prev=vectors;
 }
 for(const p of [at(b.time),at((a.time+b.time)/2)]){
   wristDeg=max(wristDeg,p.wristBend);
   reachMm=max(reachMm,p.reachError,p.left.legError,p.right.legError);
 }
 const ranges=[['Wrist bend',wristDeg,65],['Torso turn',turnDeg,50],['Arm elevation',elevation,160]]
   .map(([name,angle,base])=>({name,angle,reference:base*flex,ratio:angle/(base*flex)}))
   .sort((a,b)=>b.ratio-a.ratio);
 return {timing,kneeDeg,wristDeg,turnDeg,elevation,reachMm,range:ranges[0].ratio,ranges};
}
export function analyzeLoads(s,r,k,profile={}){
 const {mass=75,flex=1,strength=1}=profile;
 const steps=profile.steps??20;
 if(!Number.isInteger(steps)||steps<4||steps>400)throw RangeError('Use 4 to 400 integration steps.');
 if(![mass,flex,strength].every(x=>Number.isFinite(x)&&x>0))throw RangeError('Use positive body inputs.');
 const a=r?.strikeStart,b=r?.handExit,warnings=[];
 if(!a||!b||!(b.time>a.time)){
   return {valid:false,joints:[],paths:[],timing:[],force:null,range:null,demand:null,
     warnings:['A complete hand contact is required to calculate loads.']};
 }
 const cache=new Map();
 const at=t=>{
   if(!cache.has(t))cache.set(t,k.at(t));
   return cache.get(t);
 };
 const {peak,force,rows,detailed}=contact(at,r,a,b);
 const p=at(peak),support=p.planted??(p.left.toe[0]>p.right.toe[0]?'left':'right');
 const lead=support==='both'?p.striking:support;
 const span=b.time-a.time,dt=max(.05,span+.005),mid=(a.time+b.time)/2;
 const {structures,ground}=balance(at,mid,mass,dt,steps);
 const scanData=scan(at,a,b,lead,flex);
 const paths=lines(p,lead),old=lines(at(a.time-.12),lead);
 const prior=lines(at(peak-.0025),lead),next=lines(at(peak+.0025),lead);
 paths.forEach((line,i)=>{
   line.change=line.length-old[i].length;
   line.rate=(next[i].length-prior[i].length)/.005;
 });
 const joints=structures.map((s,i)=>{
   const F=scale(sub(s.force,rows[i].force),1/dt),M=scale(sub(s.moment,rows[i].moment),1/dt);
   const moment=norm(M),reference=scales[i]*strength;
   return {name:names[i],force:norm(F),moment,external:rows[i].external,ratio:moment/reference,
     reference,forceVector:F,momentVector:M};
 });
 joints[0].flexion=dot(joints[0].momentVector,unit(cross(p.palm.w,p.palm.u)));
 const base=joints.at(-1),axis=unit(sub(p.chest,p.hip)),axial=dot(base.forceVector,axis);
 const spine={axial,shear:norm(plus(base.forceVector,axis,-axial)),twist:dot(base.momentVector,axis)};
 const all=scale(sub(ground,rows[0].force),1/dt);
 if(scanData.reachMm>2)warnings.push('The rig cannot reach this stroke. The ball still follows the requested hand path.');
 if(!detailed)warnings.push('No contact force trace. Using the change in ball momentum.');
 if(scanData.range>1)warnings.push('This motion exceeds the selected range reference.');
 const horizontal=hypot(all[0],all[1]),traction=all[2]>0?horizontal/all[2]:null;
 if(traction>1)warnings.push('This pose needs more horizontal than vertical ground force. Check foot grip and braking.');
 if(all[2]<0)warnings.push('The prescribed motion would require a downward ground reaction.');
 return {...scanData,valid:scanData.reachMm<=2&&all[2]>=0,force,detailed,peakMs:(peak-a.time)*1000,
   contactMs:span*1000,windowMs:dt*1000,joints,paths,spine,warnings,
   demand:max(...joints.map(j=>j.ratio)),ground:{vertical:all[2],horizontal,traction,
     bw:all[2]/(mass*9.81),lead:support,leg:lead,vector:all},impulse:rows[0].force};
}
