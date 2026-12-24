// Mechanics regression tests. These check momentum, units and pose sensitivity.
// They cannot validate an individual's internal loads.
import assert from 'node:assert/strict';
import {analyzeLoads} from './dist/body-loads.js';
import {kinematics,prepare} from './dist/movement.js';
import {serveState} from './dist/serve.js';
import {simulate} from './dist/soft-physics.js';
const close=(a,b,tol,label)=>assert.ok(Math.abs(a-b)<=tol,label+' '+a+' vs '+b);
const s=serveState(),q=prepare(s),k=kinematics(s,q),pose=k.at(.015);
const fixed={at:()=>pose};
const point={x:pose.right.wrist[0]/1000+.1,y:pose.right.wrist[1]/1000,z:pose.right.wrist[2]/1000};
const result=reaction=>({
 strikeStart:{...point,time:.01},handExit:{...point,time:.03},
 frames:[.01,.02,.03].map(time=>({...point,time,reaction}))
});
const resting=result([0,0,0,0,0,0]),still=analyzeLoads(s,resting,fixed);
close(still.ground.bw,1,1e-9,'Weight');
close(still.ground.horizontal,0,1e-9,'Horizontal force');
close(still.turnDeg,Math.abs(pose.rotation-pose.pelvicRotation),1e-9,'Relative turn');
assert(still.paths.every(l=>Math.abs(l.rate)<1e-9&&Math.abs(l.change)<1e-9));
assert(still.timing.every(l=>l.speed<.001));
// 10 N down at +100 mm produces +1 N·m about Y. Add a +2 N·m free couple.
// 20 ms of external force and moment, averaged over 50 ms.
const wrench=result([0,0,-10,0,2,0]),pushed=analyzeLoads(s,wrench,fixed);
close(pushed.force,10,1e-9,'Peak force');
close(pushed.joints[0].external,3,1e-9,'Moment translation');
close(pushed.joints[0].momentVector[1]-still.joints[0].momentVector[1],-1.2,1e-9,'Free couple sign');
for(const [i,joint] of pushed.joints.entries()){
 close(joint.forceVector[2]-still.joints[i].forceVector[2],4,1e-9,'Distal contact counted once');
}
close(pushed.ground.vertical-still.ground.vertical,4,1e-9,'Net ground force');
// A free drop gives zero resultant support across every cut of the chain.
const shift=t=>{
 const p=structuredClone(pose);
 for(const group of [p,p.left,p.right])for(const key of ['shoulder','wrist','elbow','hip','ankle','hand','knee','toe','heel','head','neck','chest','nose']){
   if(group[key])group[key][2]-=4905*t*t;
 }
 p.palm.center[2]-=4.905*t*t;
 return p;
};
const falling=analyzeLoads(s,resting,{at:shift});
close(falling.ground.vertical,0,1e-6,'Ballistic body');
for(const j of falling.joints){
 close(j.force,0,1e-6,'Ballistic force');close(j.moment,0,1e-6,'Ballistic moment');
}
assert.throws(()=>analyzeLoads(s,resting,k,{mass:0}),RangeError);
assert.throws(()=>analyzeLoads(s,resting,k,{steps:1}),RangeError);
assert.equal(analyzeLoads(s,{},k).valid,false);
for(const kind of ['cut','reverse','drop','push','dooley']){
 let first;
 for(const hand of ['R','L']){
   const s=serveState(kind,'P','P',hand,17,{clean:true}),q=prepare(s);
   const r=simulate({...q,probe:true},true),k=kinematics(s,q);
   const report=analyzeLoads(s,r,k),coarse=analyzeLoads(s,{...r,frames:[]},k);
   assert.ok(report.valid&&report.detailed&&report.force>0&&report.contactMs>0,kind);
   assert.ok(!coarse.detailed&&coarse.force===null&&coarse.joints.every(j=>j.external===null));
   assert.equal(report.timing.length,5);
   assert.equal(report.joints.length,4);
   assert.equal(report.paths.length,52);
   for(const side of ['Left leg','Right leg'])assert.equal(report.paths.filter(row=>row.group===side).length,10);
   assert.ok(report.paths.some(row=>row.name==='Wrist flexor line'&&row.axisArm>0));
   assert.ok(report.paths.some(row=>row.name==='Wrist extensor line'&&row.axisArm<0));
   for(const row of report.paths){
     assert.ok(row.length>0&&row.arm>=0);
     close(Math.hypot(...row.direction),1,1e-9,'Line direction');
   }
   JSON.stringify(report,(_,v)=>{if(typeof v==='number')assert.ok(Number.isFinite(v));return v});
   // The detailed contact trace is subsampled. Compare its integral with
   // independently measured momentum change, allowing for air over contact.
   const error=Math.hypot(...report.impulse.map((x,i)=>x-coarse.impulse[i]));
   assert.ok(error<.035,kind+' N s mismatch '+error);
   const scaled=analyzeLoads(s,r,k,{flex:1.2,strength:.8});
   close(scaled.demand,report.demand/.8,1e-9,'Moment scale');
   close(scaled.range,report.range/1.2,1e-9,'Motion scale');
   close(scaled.force,report.force,1e-9,'Identical impact');
   const finer=analyzeLoads(s,r,k,{steps:40});
   for(const [i,j] of report.joints.entries()){
     close(j.moment,finer.joints[i].moment,.03*j.moment+.25,kind+' temporal refinement');
   }
   if(kind==='dooley')assert.equal(report.ground.lead,hand==='R'?'right':'left');
   if(first){
     close(report.range,first.range,.01,kind+' reflected range');
     close(report.spine.twist,-first.spine.twist,1.5,kind+' reflected torque');
   }
   first=report;
 }
}
console.log('Verified gravity, ballistic motion, wrench transport, 10 serve traces, handedness, paths, budget scaling and time-step refinement.');
