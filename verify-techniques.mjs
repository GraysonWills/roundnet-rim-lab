// Run the actual shell solver. --all covers every set, ball and hand.
// --refit reproduces the palm angles using the isolated aim solver.
import assert from 'node:assert/strict';
import {serveInput,serveState,sliders,modifyStroke} from './dist/serve.js';
import {locate,presets,recipe,spin} from './dist/studio-inputs.js';
import {prepare,needsAim,toss} from './dist/movement.js';
import {simulate} from './dist/soft-physics.js';

const all=process.argv.includes('--all'),refit=process.argv.includes('--refit');
const pairs=refit?['PP','PT']:all?['PP','PT','TP','TT']:['PP'];
const kinds=['cut','reverse','drop','push','dooley'];
let count=0;
for(const kind of kinds)for(const clean of ['push','dooley'].includes(kind)?[true,false]:[true])
for(const [host,ball] of pairs)for(const hand of (all||refit)?['R','L']:['R']){
 const args=[kind,host,ball,hand,host==='P'?17:32],id=[...args,clean?'net':'edge'].join('/');
 const s=serveState(...args,{clean}),q=serveInput(...args,{clean});
 if(refit){
   const fit=locate({...q,yaw:presets[s.shot].yaw});
   console.log(id,[fit.pitch,fit.yaw].map(v=>+v.toFixed(6)));
   continue;
 }
 assert.equal(s.clean,clean);
 assert.equal(q.aim,clean?100:360);
 assert.equal(s.aim*10,q.aim);
 assert.equal(q.serveKind,kind);
 assert.equal(s.serveKind,kind);
 assert.equal(needsAim(s),false);
 assert.deepEqual(prepare(s),q,id+' full-body transfer');
 if(kind==='dooley')assert.equal(s.stance,'same');
 const cleanDefault=kind==='push'||kind==='dooley';
 assert.deepEqual(serveInput(...args),serveInput(...args,{clean:cleanDefault}));
 assert.deepEqual(serveInput(...args,{clean,withLip:false}),{...q,withLip:false});
 for(const [key,,axis,,max] of sliders){
   const variation={[key]:max},modified=modifyStroke(q,variation);
   assert.notEqual(modified[axis],q[axis]);
   assert.deepEqual(prepare({...s,variation}),modified,id+' '+key);
 }
 const feed=toss(s,q);
 assert.deepEqual(q.incoming,feed.at(0).vel);
 assert.deepEqual(q.intercept,feed.center);
 const r=simulate(q,false),{strikeStart:first,handExit:h,entry:e,flight,parts}=r;
 const [palm,net,rim,lip]=r.stats;
 assert.ok(first&&h&&e&&flight&&first.time<h.time&&h.time<e.time,id+' incomplete stroke');
 assert.ok(Math.hypot(...[first.x,first.y,first.z].map((v,i)=>v*1000-feed.release[i]))>100,id+' toss travel');
 assert.ok(Math.hypot(e.x*1000-q.aim,e.y*1000)<14,id+' entry off target');
 assert.ok(r.impulseError<1e-9&&r.angularError<1e-9&&r.maxSlipWork===0,id+' impulse balance');
 assert.ok(net.impulse>0,id+' missed net');
 const rpm=spin(h),sign=hand==='R'?1:-1;
 const share=(...digits)=>digits.reduce((v,n)=>v+(parts[n]?.impulse??0),0)/palm.impulse;
 if(clean){
   assert.ok(rim.peak===0&&lip.peak===0,id+' touched rail or lip');
   assert.ok(flight.range>1&&flight.x>.52&&flight.apex<1.4,id+' check bounce');
 }else{
   assert.ok(net.start<rim.start&&rim.start<lip.start&&lip.impulse>0,id+' expected net, rim, lip');
 }
 if(kind==='push'||kind==='drop'){
   assert.ok(share('palm','thenar')>.6,id+' expected broad palm contact');
   if(kind==='push')assert.ok(h.speed>7&&rpm.total<90&&Math.abs(flight.y)<.2,id+' push');
   else assert.ok(h.speed<6&&rpm.total<180&&flight.range<2.7,id+' drop');
   if(kind==='push'&&clean&&host==='P'&&ball==='P'&&hand==='R'){
     // Same toss and target. Refit a flat hand and a second control with
     // the push's forward speed and orientation but no brushing or curl.
     const flat=recipe('flat'),plain={...q,curl:0,flick:0,pad:0,body:0,twist:0,brush:0,side:0,yaw:0};
     for(const control of [plain,{...plain,roll:flat.roll,speed:flat.speed}]){
       const result=simulate(locate(control),false),w=spin(result.handExit);
       assert.ok(Math.abs(result.entry.x*1000-q.aim)<14&&w.total>rpm.total*2);
       console.log(control===plain?'Plain palm':'Flat hit',Math.round(w.total),'rpm vs push',Math.round(rpm.total),'rpm');
     }
   }
 }else{
   const dir=kind==='reverse'?-sign:sign;
   assert.ok(rpm.side*dir>270&&rpm.twist*dir< -270,id+' incorrect brush');
   if(kind==='dooley')assert.ok(rpm.top>250&&rpm.side*dir>450&&share('middle','ring','little')>.6,id+' roll');
   else if(kind==='cut')assert.ok(share('index','middle')>.5,id+' cut');
   else assert.ok(share('ring','little')>.5,id+' reverse');
 }
 console.log(id,h.speed.toFixed(2)+' m/s',...[rpm.top,rpm.side,rpm.twist].map(Math.round),'rpm',
  (e.x*1000).toFixed(1)+' mm',flight.apex.toFixed(2)+' m apex',flight.range.toFixed(2)+' m landing');
 count++;
}
if(!refit)console.log('Verified',count,'service-line trajectories.');
