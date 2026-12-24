// Static joint fixtures only. No toss, solver, replay or contact integration.
import assert from 'node:assert/strict';
import {createRequire,registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {bodyPose,chain} from './dist/body-pose.js';
import {strike} from './dist/soft-geometry.js';

const require=createRequire(import.meta.url);
registerHooks({resolve(id,ctx,next){
 if(id!=='three')return next(id,ctx);
 return {url:pathToFileURL(require.resolve(id).replace('/three.cjs','/three.module.js')).href,shortCircuit:true};
}});
const {makeAthlete}=await import('./athlete.js');
const {makeHand}=await import('./hand-source.js');
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const close=(a,b,label)=>assert.ok(Math.abs(a-b)<1e-6,label+' '+a+' vs '+b);
const mirror=([x,y,z])=>[x,-y,z];
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
const hit=.013,R=.054;
const fixture=(style,left=false)=>{
 const sign=left?-1:1,hand=left?'L':'R';
 const [x,z]=({low:[-2240,780],high:[-2240,1050],roll:[-2260,830],rally:[-420,310]})[style];
 const origin=[x,0,z],rest=[x-160,120*sign,z-45];
 const feed={start:-.22,path:[{vel:[0,0,0]}],at:t=>({pos:t<-.01?rest:origin})};
 const q={hand,intercept:origin,height:z,start:x,pad:0,roll:style==='rally'?98:125,
   speed:6,pitch:style==='rally'?5:13,yaw:9,brush:3,side:-3,twist:28,body:2.5};
 const s={style,hand,power:70,height:180,contact:z/10};
 const drive=()=>({activation:{wrist:.33,legs:.8},command:{legs:1,hips:0,shoulder:0,elbow:1,wrist:0}});
 const h=strike(q,R);
 return {at:bodyPose(s,q,{hand:h,feed,hit,drive,R}).at,hand:h};
};
const rig=makeAthlete(),palm=makeHand({wristOnly:true}),offHand=makeHand({wristOnly:true});
const stages=['player','skeleton','muscle','neural','ligament'];
for(const style of ['low','high','roll','rally']){
 const right=fixture(style),left=fixture(style,true);
 let last;
 for(let i=-70;i<=90;i++){
   const t=i*.005,r=right.at(t),l=left.at(t);
   for(const [u,v] of [[r.right,l.left],[r.left,l.right]]){
     for(const key of ['elbow','wrist','shoulder','ankle','heel','toe','hip','knee','radialAxis']){
       close(distance(mirror(u[key]),v[key]),0,'Mirror '+key);
     }
     for(const [a,b,length] of [['shoulder','elbow',329],['elbow','wrist',277],['hip','knee',445],['knee','ankle',434],['heel','toe',280]]){
       close(distance(u[a],u[b]),length,a+' to '+b);
     }
     assert(u.heel[2]>=-1e-8&&u.toe[2]>=-1e-8);
     assert(u.elbowAngle<=150.0001&&u.kneeAngle<=148.0001);
     assert(u.radialAxis.every(Number.isFinite));
   }
   assert(r.left.grounded||r.right.grounded);
   close(r.left.toe[2],0,'Support');
   for(const [hand,wrist] of [[r.palm,r.right.wrist],[r.freePalm,r.left.wrist]]){
     for(const key of ['u','v','w'])close(dot(hand[key],hand[key]),1,'Unit axis');
     close(dot(hand.u,hand.v),0,'Orthogonal axes');
     const center=hand.center.map((v,i)=>v*1000-59*hand.u[i]+23*hand.w[i]);
     close(distance(wrist,center),0,'Wrist to palm connection');
   }
   // In these low cut fixtures the elbow should clear the shoulder
   // downward as the wrist moves ahead of it. This is a pose regression
   // check, not a technique prescription for every spin or player.
   if(i===3&&(style==='low'||style==='roll')){
     assert(r.right.shoulder[2]-r.right.elbow[2]>20,style+' elbow clearance');
     assert(r.right.wrist[0]>r.right.elbow[0],style+' forward brush');
   }
   if(t>=0&&t<=.027){
     close(distance(r.palm.center,right.hand.pose(t).center),0,'Prescribed geometry');
     assert(r.wristBend<90);
   }
   if(last){
     assert(dot(r.right.radialAxis,last.right.radialAxis)>.85,style+' radius orientation '+t);
     assert(dot(r.palm.u,last.palm.u)>.85,style+' finger direction '+t);
   }
   last=r;
 }
 for(const [t,setup] of [[hit,right],[.165,left]])for(const mode of stages){
   const p=setup.at(t);
   rig.applyPose(p,mode);
   palm.applyPose(p.palm,mode,.3,0);offHand.applyPose(p.freePalm,mode,0,0);
   for(const group of [rig,palm,offHand]){
     group.updateMatrixWorld(true);
     group.traverseVisible(o=>{
       assert(o.matrixWorld.elements.every(Number.isFinite),o.name+' transform');
       if(!o.isMesh)return;
       for(const key of ['position','normal','color']){
         const data=o.geometry.attributes[key];
         if(data)assert(data.array.every(Number.isFinite),o.name+' '+key);
       }
     });
   }
   if(mode==='ligament'){
     const active=rig.children.find(c=>c.visible),paths=active.getObjectByName('Anatomical paths');
     for(const name of ['Anterior cruciate','Posterior cruciate','Ulnar collateral','Anterior talofibular','Radius']){
       assert.equal(paths.userData.structures.filter(f=>f.name===name).length,2);
     }
   }
 }
}
// A collinear target and bend cue must still make a real, finite joint.
const folded=chain([0,0,0],[0,0,0],[1,0,0],329,277,150);
close(Math.hypot(...folded.mid),329,'Singular pole');
console.log('Verified paired static arm, leg, foot and hand fixtures in all five anatomy layers.');
