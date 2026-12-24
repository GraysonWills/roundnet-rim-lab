// Pose and contact-geometry checks. No shell integration or rendering required.
import assert from 'node:assert/strict';
import {serveState} from './dist/serve.js';
import {defaults,kinematics,prepare} from './dist/movement.js';
import {strike} from './dist/soft-geometry.js';
import {properties} from './dist/soft-physics.js';

const sides=['right','left'];
const mirror=([x,y,z])=>[x,-y,z];
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
function near(a,b,msg){assert(Math.abs(a-b)<1e-6,msg+' '+a+' vs '+b)}
const feet={classic:421,square:0,rp:169,power:492,same:-359};
const shapes=new Set();
let tracks=0;
for(const kind of ['cut','reverse','drop','push','dooley']){
 for(const stance of kind==='dooley'?['same']:Object.keys(feet)){
   for(const clean of [true,false])for(const ball of ['P','T']){
     const setup=hand=>({...serveState(kind,'P',ball,hand,17,{clean}),stance});
     const s=setup('R'),l=setup('L'),q=prepare(s);
     // Eliminate the small per-hand aiming difference before comparing poses.
     const other={...prepare(l),pitch:q.pitch,yaw:q.yaw};
     if(q.carrier)other.carrier=mirror(q.carrier);
     const net=clean?.535:.22;
     const right=kinematics(s,q,net),left=kinematics(l,other,net);
     const h=strike(q,properties(q).R),id=[kind,stance,ball,clean].join(' ');
     const planted=right.at(.013);
     assert.equal(planted.stance,stance);
     assert.equal(planted.planted,stance==='same'?'right':stance==='square'?'both':'left');
     near(planted.left.toe[0]-planted.right.toe[0],feet[stance],id+' stagger');
     if(clean&&ball==='P'&&kind==='cut'){
       const load=right.at(-.14);
       shapes.add([load.rotation,load.pelvicRotation,load.right.kneeAngle,load.hip[1]].map(Math.round).join(','));
     }
     let prior;
     for(let ms=-380;ms<=850;ms+=5){
       const t=ms/1000,a=right.at(t),tag=id+' at '+ms;
       assert(a.left.grounded||a.right.grounded,tag+' support');
       near(Math.max(a.left.legError,a.right.legError,a.reachError,a.tossError),0,tag+' reach');
       for(const side of sides){
         const limb=a[side];
         assert(limb.heel[2]>=-1e-7&&limb.toe[2]>=-1e-7,tag+' ground');
         assert(limb.toe[0]<-2600&&limb.heel[0]<-2600,tag+' service line');
         // A classic lead step finishes before the strike. The pivot
         // never slides. A Dooley trailing step needs a prior net event.
         if((side==='right'||stance!=='classic'||t>=-.15)&&
            (kind!=='dooley'||side==='right'||t<=net)){
           near(distance(limb.toe,planted[side].toe),0,tag+' fixed toe');
         }
         for(const [i,j,mm] of [['shoulder','elbow',329],['elbow','wrist',277],
           ['hip','knee',445],['knee','ankle',434],['toe','heel',280]]){
           near(distance(limb[i],limb[j]),mm,tag+' '+i+' to '+j);
         }
       }
       if(t>=0&&t<=.035){
         near(distance(a.palm.center,h.pose(t).center),0,tag+' strike alignment');
       }
       if(prior){
         assert(dot(a.right.radialAxis,prior.right.radialAxis)>.8,tag+' forearm continuity');
         assert(dot(a.palm.u,prior.palm.u)>.8,tag+' hand continuity');
       }
       prior=a;
       if(ms%40===0||ms===15){
         const b=left.at(t);
         for(const [u,v] of [[a.right,b.left],[a.left,b.right]]){
           for(const key of ['shoulder','elbow','wrist','hip','knee','ankle','toe','heel']){
             near(distance(mirror(u[key]),v[key]),0,tag+' mirror '+key);
           }
         }
       }
     }
     if(kind==='dooley'){
       assert(right.at(net+.15).left.toe[2]>130,id+' recovery');
       assert(left.at(net+.15).right.toe[2]>130,id+' left-handed recovery');
       assert(right.at(net+.31).left.grounded,id+' landing');
     }
     tracks+=2;
   }
 }
}
assert.equal(shapes.size,5,'Distinct lower-body and trunk preparations');
for(const hand of ['L','R']){
 const s={...defaults('roll'),stance:'classic',hand};
 const k=kinematics(s,prepare(s)),p=k.at(.013);
 assert.equal(p.stance,'same');
 assert.equal(p.planted,p.striking);
 assert(k.at(.65).left.grounded&&k.at(.65).right.grounded);
}
for(const height of [150,180,205])for(const delta of [-20,-7,0,7,20]){
 const s={...serveState('cut'),height,armSpan:height+delta};
 const p=kinematics(s,prepare(s)).at(.013);
 const mm=Math.max(-height*.05,Math.min(height*.05,delta))*5;
 near(p.armSpan,height+mm/5,'Clamped span');
 for(const side of sides){
   const {shoulder,elbow,wrist}=p[side];
   near(distance(shoulder,elbow)+distance(elbow,wrist),606*height/180+mm,'Arm length');
 }
}
console.log('Verified '+tracks+' stance and serve tracks, mirrored joints, contact, footwork and arm span.');
