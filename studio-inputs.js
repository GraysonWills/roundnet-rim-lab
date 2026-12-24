import {options,properties,simulate} from './soft-physics.js';
import {flight} from './air.js';
import {diameterOf} from './ball-specs.js';
import {Z} from './soft-geometry.js';

// Each recipe prescribes hand motion in SI, degrees and mm. No input RPM.
export const presets={
 cut:{name:'Cut',tip:'Sweep across and up. The ball curves in flight and twists into the net.',speed:7,brush:4,side:-4,twist:32,roll:125,pitch:23,yaw:9,aim:342},
 reverse:{name:'Reverse cut',tip:'Sweep back the other way and brush under the ball to reverse the twist.',speed:7,brush:-1,side:4,twist:-32,roll:-55,pitch:10,yaw:-8,aim:350},
 drop:{name:'Drop',tip:'Ease off the swing and aim closer to the middle for a short return.',speed:4,brush:-.5,side:-.2,twist:0,roll:125,pitch:18,yaw:0,aim:265,height:650,pad:12},
 top:{name:'Topspin',tip:'Brush up the back of the ball. Forward rotation bends its flight down.',speed:6,brush:6,side:0,twist:0,roll:180,pitch:28,yaw:0,aim:325},
 side:{name:'Sidespin',tip:'Brush sideways with a small wrist turn. Aim for a nearly vertical spin axis.',speed:6,brush:.1,side:-6,twist:18,roll:0,pitch:15,yaw:13,aim:380},
 flat:{name:'Flat hit',tip:'Push straight through with no deliberate brush. The hand shape can still add a little spin.',speed:6,brush:0,side:0,twist:0,roll:0,pitch:17,yaw:0,aim:355}
};
export function recipe(id,base=options()){
 const {name,tip,...swing}=presets[id];
 const q={...base,start:0,lateral:0,pad:0,height:790,...swing,
   netLoss:base.netLoss??4.3,hand:base.hand??'R',touch:base.touch??'palm',
   curl:base.curl??0,flick:base.flick??0,body:base.body??0,
   netMaterial:base.netMaterial??(base.host==='P'?'nylon':'reference'),
   netCount:base.netCount??31,netRadius:base.netRadius??457.2,cordDiameter:base.cordDiameter??2.5,
   diameter:diameterOf(base),across:base.across??0};
 if(base.placement)Object.assign(q,{height:base.height,aim:base.aim});
 return q;
}
export function spin(s){
 const k=30/Math.PI;
 return s&&{top:k*s.wy,side:k*s.wz,twist:k*s.wx,total:k*Math.hypot(s.wx,s.wy,s.wz)};
}
// Translate the starting hand and ball as a pair, using an isolated trial
// at the selected height. Rerun all contacts without any steering forces.
export function locate(q,probeReport){
 if(q.placement==='manual')return {...q,start:-q.distance,lateral:q.offset};
 if(q.placement==='target')return aimFrom(q,probeReport);
 if(!Number.isFinite(q.aim))return q;
 const {R,mass}=properties(q);
 const test=simulate({...q,start:0,lateral:0,probe:true},false,probeReport);
 const s=test.endState;
 if(!test.handExit||s.z<=Z+R||s.vx<=0)throw Error('The ball did not leave the hand cleanly. Try a higher contact or a smaller brush.');
 const p=flight({...s,z:s.z-Z},R,mass,q.cd,q.magnus);
 if(p.time>.44)throw Error('This swing sends the ball too high for the contact window. Tilt the palm down or reduce the upward brush.');
 return {...q,start:q.aim-1000*p.x,lateral:(q.across||0)-1000*p.y};
}
export function comparison(r){
 const {endState,flight,range,frames}=r;
 return {endState,flight,range,frames:frames.map(({time,x,y,z})=>({time,x,y,z}))};
}

// Retain the user's contact location. Aim by changing palm orientation
// before the stroke. Velocities and actual net impact are never overwritten.
function aimFrom(q,probeReport){
 const {R,mass}=properties(q),rad=Math.PI/180,sign=q.hand==='L'?-1:1;
 const dx=(q.aim+q.distance)/1000,dy=(q.across-q.offset)/1000;
 const D=Math.hypot(dx,dy),height=(q.intercept?.[2]??q.height)/1000-Z-R;
 if(dx<.075)throw Error('Pick a target at least 3 inches ahead of the ball, or move the contact back.');
 if(Math.hypot(q.across,q.aim)>q.netRadius-2)throw Error('Move the target inside the active net circle.');
 const target=Math.atan2(dy,dx)/rad;
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const speed=Math.max(2,1.5*(q.speed+.35*(q.body||0)));
 let pitch=Math.atan2(height-4.905*(D/speed)**2,D)/rad+q.brush*3;
 let yaw=q.yaw+sign*target;
 let best=null;
 for(let i=0;i<4;i++){
   pitch=clamp(pitch,-18,72);yaw=clamp(yaw,-85,85);
   // The isolated copy is raised so that an early mesh contact cannot
   // contaminate the trial. Gravity and the hand trajectory are unchanged.
   const shift=q.intercept?{start:q.start-q.intercept[0],lateral:q.lateral-q.intercept[1],
     height:q.height-q.intercept[2]+730,intercept:[0,0,730]}:{start:0,lateral:0,height:730};
   const probe=simulate({...q,...shift,pitch,yaw,probe:true,shortProbe:q.touch==='palm'},false,probeReport);
   const h=probe.handExit;
   if(!h)throw Error('No clean hand release. Try less finger curl or a smaller wrist turn.');
   const z=h.z-.73+height;
   const horiz=Math.hypot(h.vx,h.vy);
   const left=Math.max(.015,D-(h.x*dx+h.y*dy)/D);
   const time=left/Math.max(.4,horiz);
   let turn=target-Math.atan2(h.vy,h.vx)/rad;
   let down=Math.atan2(z-4.905*time*time,left)/rad+Math.atan2(h.vz,horiz)/rad;
   let error=Infinity;
   if(z>0){
     const p=flight({...h,z:z+R},R,mass,q.cd,q.magnus);
     error=Math.hypot(p.x-dx,p.y-dy);
     turn=target-Math.atan2(p.y,p.x)/rad;
     const projected=left/Math.max(.015,p.range-Math.hypot(h.x,h.y));
     if(projected>.35&&projected<2.8){
       // Include the measured drag and lift in the next angle correction.
       const a=(z+h.vz*p.time)/Math.max(1e-6,p.time*p.time);
       // During a long approach, estimate time from mean horizontal
       // velocity over the simulated flight to account for drag.
       const travel=q.intercept?p.time*projected:time;
       down=(q.intercept?Math.atan2((z-a*travel*travel)/travel,horiz):Math.atan2(z-a*time*time,left))/rad+Math.atan2(h.vz,horiz)/rad;
     }
   }
   if(!best||error<best.error)best={pitch,yaw,error};
   if(error<.008)break;
   pitch+=clamp(down,-24,24);yaw+=sign*clamp(turn,-35,35);
 }
 return {...q,start:q.intercept?q.start:-q.distance,lateral:q.intercept?q.lateral:q.offset,pitch:best.pitch,yaw:best.yaw};
}
export function dropCheck(q){
 const r=simulate({...q,drop:true,placement:undefined,aim:undefined,withLip:false,start:0,lateral:0,height:340},false);
 if(!r.flight||r.stats[1].peak===0)throw Error('No clean rebound on this build.');
 return {height:r.flight.apex-Z,sag:r.peakSag,force:r.stats[1].peak};
}

// Common low attack. Distance is from court center to ball center in plan.
// Height is above the ground. Keep a two-inch gap below either ball.
export function lowHit(q,id='cut'){
 const roll=({cut:98,reverse:-55,top:65,side:0,flat:0,drop:65})[id]??95;
 return {...q,placement:'target',distance:355.6,offset:0,stance:1070,
   height:203.2+q.diameter/2+50.8,aim:170,across:0,body:2,roll};
}
