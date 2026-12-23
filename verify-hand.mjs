// Run with node verify-hand.mjs. Check prescribed hand kinematics against
// displacement, independently of how the ball responds to those inputs.
import assert from 'node:assert/strict';
import {handPads} from './dist/hand-pads.js';
import {strike,Z} from './dist/soft-geometry.js';
import {simulate,options,properties} from './dist/soft-physics.js';

const near=(a,b,eps,label)=>assert(Math.abs(a-b)<eps,`${label} ${a} vs ${b}`);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const base={...options(),start:-350,lateral:17,height:308,pad:0,pitch:5,roll:110,
            twist:12,yaw:10,brush:1,side:-2,speed:5,body:3,curl:7,flick:6};
const reflect=[1,-1,1];
for(const touch of ['palm','index','two','fingers','cup']){
 const hands=['R','L'].map(hand=>strike({...base,hand,touch},.054));
 for(const t of [.004,.013,.021,.028,.039,.050]){
   const [right,left]=hands.map(h=>h.pose(t));
   for(let k=0;k<3;k++){
     const origin=hands[0].ball[k];
     near(left.center[k]-origin,reflect[k]*(right.center[k]-origin),1e-12,'mirror position');
     near(left.velocity[k],reflect[k]*right.velocity[k],1e-12,'mirror velocity');
     near(left.omega[k],-reflect[k]*right.omega[k],1e-12,'mirror angular velocity');
   }
   for(const [index,pose] of [right,left].entries()){
     const eps=1e-7,before=hands[index].pose(t-eps),after=hands[index].pose(t+eps);
     assert.equal(pose.pads.length,handPads.length);
     for(const [i,p] of pose.pads.entries()){
       const [x,y,z,r,part]=p,local=pose.bones[i];
       assert.equal(part,handPads[i].part);
       assert(local.z*.001-r>=pose.minW-1e-12&&local.z*.001+r<=pose.maxW+1e-12);
       // Follow a material point on the dorsal side of each moving pad.
       const surface=f=>{
         const m=f.bones[i].m;
         return f.center.map((c,j)=>c+f.pads[i][j]+r*(m[2]*f.u[j]+m[5]*f.v[j]+m[8]*f.w[j]));
       };
       const a=surface(before),b=surface(after);
       const offset=surface(pose).map((v,j)=>v-pose.center[j]-p[j]);
       const rigid=add(pose.velocity,cross(pose.omega,add([x,y,z],offset)));
       const flex=add(p.slice(5,8),cross(p.slice(8,11),offset));
       for(let k=0;k<3;k++){
         near((b[k]-a[k])/(2*eps),rigid[k]+flex[k],1e-6,'pad velocity');
         near(left.pads[i][k],reflect[k]*right.pads[i][k],1e-12,'mirrored pad');
       }
     }
   }
 }
}

// A deliberate contact choice changes the articulated pose and initial
// alignment. All pads remain active. Check what actually applied force.
const cases={
 index:{roll:105,pitch:1,speed:4,flick:2},
 two:{},fingers:{},cup:{brush:1,side:-3.5,yaw:20}
};
const names={index:['index'],two:['index','middle'],fingers:['little','middle','ring']};
for(const host of ['P','T']){
 const subject={...options(host),start:-350,lateral:0,roll:110,pitch:5,pad:0,
   speed:5,brush:0,side:0,twist:0,yaw:0,curl:0,flick:4,body:0,probe:true};
 subject.height=1000*(Z+properties(subject).R+.0508);
 for(const [touch,patch] of Object.entries(cases)){
   const r=simulate({...subject,touch,...patch},false);
   assert(r.handExit&&r.handExit.vx>0&&!r.entry&&r.handClear>0);
   assert(r.impulseError<1e-9&&r.angularError<1e-10);
   near(Object.values(r.parts).reduce((a,p)=>a+p.impulse,0),r.stats[0].impulse,1e-10,'pad impulse');
   if(touch==='cup'){
     const {palm,index,little}=r.parts;
     assert(palm.first<=index.first&&palm.last<little.last,'upper palm to fingers');
   }else assert.deepEqual([...r.used].sort(),names[touch]);
   console.log(host,touch,r.used.join(', '),Math.round(1000*r.handExit.time)+' ms');
 }
}

// Remove texture asymmetry to isolate handedness through the ball solve.
const [right,left]=['R','L'].map(hand=>simulate({...base,hand,lateral:0,touch:'cup',yaw:20,
 side:-3.5,curl:0,flick:4,body:2,twist:3,probe:true,pips:false},false).handExit);
for(const [k,axis] of ['x','y','z'].entries()){
 near(left['v'+axis],reflect[k]*right['v'+axis],1e-8,'mirrored launch');
 near(left['w'+axis],-reflect[k]*right['w'+axis],1e-8,'mirrored spin');
}
