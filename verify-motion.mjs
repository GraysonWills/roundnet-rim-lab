// The default checks use the same gzip replays as the movement page.
// Pass --solve to include live contact trials and a fresh goal search.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decode} from './dist/replay-codec.js';
import {properties} from './dist/soft-physics.js';
import {strike} from './dist/soft-geometry.js';
import {spin} from './dist/studio-inputs.js';
import {assess,defaults,drive,groups,hit,kinematics,plan,reactionAt,prepare,styles,toss} from './dist/movement.js';

const distance=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
const near=(a,b,tol,label)=>assert(Math.abs(a-b)<tol,`${label} got ${a}, expected ${b}`);
const match=(a,b,tol,label)=>near(distance(a,b),0,tol,label);
const mirror=([x,y,z])=>[x,-y,z];
const xyz=f=>[1000*f.x,1000*f.y,1000*f.z];
const velocity=f=>[f.vx,f.vy,f.vz];
const load=(host,style)=>decode(gunzipSync(readFileSync(
  new URL(`dist/replays/move-${host}-${style}.bin`,import.meta.url))));

function checkFeed(s,feed){
  const {path,center,start,release}=feed;
  assert(start<0&&path.length>2);
  near(path.at(-1).t,hit,1e-10,'intercept time');
  match(feed.at(hit).pos,center,1e-8,'intercept position');
  near(center[2],10*s.contact,1e-8,'contact height');
  // Positions are in mm, velocities in m/s. Compare the displacement of
  // each sample to the integrated velocity, including the partial last step.
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],dt=b.t-a.t;
    assert(dt>0&&dt<=.00100001);
    const predicted=a.pos.map((x,j)=>x+500*dt*(a.vel[j]+b.vel[j]));
    match(predicted,b.pos,.002,'feed continuity (mm)');
    assert(distance(a.vel,b.vel)/dt<12,'incoming acceleration');
  }
  if(s.style==='rally'){
    assert(feed.at(hit).vel[0]<0&&feed.at(hit).vel[2]<0);
    return;
  }
  near(distance(release.slice(0,2),center.slice(0,2)),10*s.travel,.01,'horizontal toss travel');
  const rising=s.phase==='up';
  assert.equal(feed.at(hit).vel[2]>0,rising);
  assert.equal(feed.apexTime>hit,rising);
  if(!rising){
    const apex=feed.at(feed.apexTime);
    near(apex.vel[2],0,1e-9,'apex speed');
    near(apex.pos[2]-release[2],10*s.apex,1e-7,'toss height');
  }
}

function checkBody(s,q,r){
  const right=kinematics(s,q),ls={...s,hand:'L'};
  const left=kinematics(ls,{...prepare(ls),pitch:q.pitch,yaw:q.yaw});
  const palm=strike(q,properties(q).R),scale=s.height/180;
  checkFeed(s,right.feed);
  const times=[right.feed.start,hit-.150,0,r.strikeStart.time,hit,r.handExit.time,.15,.31];
  for(const t of times){
    const a=right.at(t),b=left.at(t);
    assert.equal(a.striking,'right');
    assert.equal(b.striking,'left');
    match(mirror(right.feed.at(t).pos),left.feed.at(t).pos,1e-7,'mirror toss');
    match(mirror(right.feed.at(t).vel),left.feed.at(t).vel,1e-9,'mirror incoming speed');
    match(mirror(a.palm.center),b.palm.center,1e-9,'mirror hand');
    if(t>=0&&t<=r.handExit.time)match(a.palm.center,palm.pose(t).center,1e-8,'solver and wrist placement');
    for(const [side,opposite] of [['right','left'],['left','right']]){
      const limb=a[side];
      for(const k of ['shoulder','elbow','wrist','hip','knee','ankle','toe','heel'])
        match(mirror(limb[k]),b[opposite][k],1e-7,'mirror '+k);
      for(const [from,to,length] of [['shoulder','elbow',329],['elbow','wrist',277],
        ['hip','knee',445],['knee','ankle',434]])
        near(distance(limb[from],limb[to]),length*scale,1e-7,from+' to '+to+' length');
      assert(limb.elbowAngle<=150.00001&&limb.kneeAngle<=148.00001);
    }
  }
}

function checkShot(s,r){
  const expected=prepare(s),{q,frames,strikeStart,handExit,entry,flight}=r;
  // Placement can adjust the palm orientation only.
  assert.deepEqual(q,{...expected,pitch:q.pitch,yaw:q.yaw});
  const feed=toss(s,q),zero=feed.at(0);
  match(zero.pos,[q.start,q.lateral,q.height],1e-8,'initial center');
  match(zero.vel,q.incoming,1e-10,'initial velocity');
  assert.equal(frames[0].time,0);
  match(xyz(frames[0]),zero.pos,1e-7,'first shell position');
  match(velocity(frames[0]),zero.vel,1e-9,'first shell velocity');
  for(const f of frames){
    if(f.time>=Math.min(hit,strikeStart.time))break;
    const sample=feed.at(f.time);
    match(xyz(f),sample.pos,.01,'free approach (mm)');
    match(velocity(f),sample.vel,.0001,'free approach (m/s)');
  }
  assert(strikeStart.time<handExit.time&&handExit.time<entry.time&&entry.time<r.latest.time);
  assert(Math.hypot(...entry.patch)<q.netRadius*.001);
  assert(handExit.speed>0&&spin(handExit).total>0&&r.stats[1].impulse>0);
  assert(r.impulseError<1e-9&&r.angularError<1e-10);
  assert(flight&&flight.time>0);
  near(flight.range,r.range*.3048,1e-9,'first landing radius');
  near(flight.path.at(-1)[2],properties(q).R,1e-10,'ground contact');
  const report=assess(s,r);
  assert(report.valid,report.warnings.join(', '));
}

// A 2 N transverse load one meter from a joint and a 3 N m
// couple about +Z produce a 5 N m external moment.
const pivot={striking:'left',left:{wrist:[0,0,0],elbow:[1000,0,0],shoulder:[2000,0,0]}};
assert.deepEqual(reactionAt({x:1,y:0,z:0,reaction:[0,2,0,0,0,3]},pivot),
 {force:2,wrist:5,elbow:3,shoulder:1});
const s=defaults('low');
for(const [key,,on,off] of groups){
  const at=ms=>drive(s,hit+ms*.001);
  const level=at(on+1).command[key];
  assert(level>0&&level<=1);
  assert.equal(at(on+s.delay-1).activation[key],0);
  near(at(on+s.delay+10).activation[key],level*(1-Math.exp(-1)),1e-10,'activation rise');
  near(at(off+s.delay+40).activation[key],at(off+s.delay).activation[key]/Math.E,1e-10,'activation decay');
  const late=drive({...s,delay:s.delay+15},hit);
  near(late.activation[key],at(-15).activation[key],1e-10,'command delay');
  assert.equal(late.command[key],at(0).command[key]);
}
const delayed={...s,snap:15};
assert(prepare(delayed).twist<prepare(s).twist);
assert.equal(prepare(delayed).speed,prepare(s).speed);
assert.equal(prepare(delayed).body,prepare(s).body);
const up={...s,phase:'up'};
checkFeed(up,toss(up,prepare(up)));

assert.deepEqual(Object.keys(styles).sort(),['high','low','rally','roll']);
for(const host of ['P','T'])for(const style of Object.keys(styles)){
  const input={...defaults(style),host},r=load(host,style);
  checkShot(input,r);
  checkBody(input,r.q,r);
  const miss=distance(r.entry.patch.map(x=>x*1000),[r.q.aim,r.q.across]);
  assert(miss<15,'default first-touch aim drift exceeds 15 mm');
  const peak=r.frames.find(f=>f.time===r.stats[0].time);
  const wrench=reactionAt(peak,kinematics(input,r.q).at(peak.time));
  assert(wrench&&Object.values(wrench).every(v=>Number.isFinite(v)&&v>0));
  console.log(host,style,'first contact offset',miss.toFixed(1),'mm');
}

if(process.argv.includes('--solve')){
  const base=load('P','low'),goal={speed:10,spin:450,low:false};
  const result=plan(s,base,goal,console.log);
  assert(result.valid&&result.matched&&result.tests>1);
  checkShot(result.s,result.r);
  const {handExit:h}=result.r;
  const loss=Math.hypot((h.speed-goal.speed)/1.5,(spin(h).total-goal.spin)/160);
  assert(loss<result.original,'goal search must improve the starting shot');
  for(const key of ['host','style','hand','shot','contact','apex','travel','aim','across'])
    assert.equal(result.s[key],s[key]);
  console.log('Matched release',h.speed.toFixed(2),'m/s',Math.round(spin(h).total),'rpm');
}
