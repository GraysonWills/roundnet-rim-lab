// Run with node verify-air.mjs. These are numerical checks, not product measurements.
import assert from 'node:assert/strict';
import {air,flight} from './dist/air.js';
import {shell} from './dist/soft-geometry.js';
import {simulate} from './dist/soft-physics.js';

const g=9.81, R=.054, mass=.085, k=.5*1.225*Math.PI*R**2/mass;
const sum=a=>a.reduce((s,n)=>s+n,0);
const near=(a,b,tol,label)=>assert(Math.abs(a-b)<=tol,`${label} expected ${b} ± ${tol}, got ${a}`);
const accel=(v,w,cd=.47,scale=.5)=>air([],k,R,cd,scale,...v,...w);
const horizontal=[10,0,0],top=[0,80,0],back=[0,-80,0];
const down=accel(horizontal,top),up=accel(horizontal,back);
near(down[0],-k*.47*100,1e-12,'quadratic drag');
assert(down[2]<0&&up[2]>0);
near(down[2],-up[2],1e-12,'spin reversal');
assert(accel(horizontal,[0,0,80])[1]>0);
assert(accel(horizontal,[80,0,0],0).every(v=>v===0));
assert(accel([0,0,0],top).every(v=>v===0));
const v=[10,-3,2],lift=accel(v,[8,48,-15],0);
near(sum(lift.map((a,i)=>a*v[i])),0,1e-12,'Magnus power');

const initial={x:.53,y:-.05,z:.31,vx:8.1,vy:2.2,vz:4.71,wx:4,wy:80,wz:9};
const ballistic=flight(initial,R,mass,0,0);
const t=(initial.vz+Math.sqrt(initial.vz**2+2*g*(initial.z-R)))/g;
near(ballistic.time,t,1e-7,'ballistic landing time');
near(ballistic.apex,initial.z-R+initial.vz**2/(2*g),4e-7,'underside apex');
near(ballistic.range,Math.hypot(initial.x+t*initial.vx,initial.y+t*initial.vy),1e-6,'landing radius');
const [coarse,normal,fine]=[.004,.0005,.000125].map(h=>flight(initial,R,mass,.47,.5,h));
for(const key of ['range','time','apex']){
  assert(Math.abs(normal[key]-fine[key])<Math.abs(coarse[key]-fine[key]));
  near(normal[key],fine[key],1e-6,'step refinement '+key);
}

// Reconstruct translation from saved points, omitting the shorter touchdown interval.
for(const cd of [0,.47]){
  const step=.0005,{path}=flight(initial,R,mass,cd,.5,step,true);
  const E0=mass*(g*initial.z+.5*(initial.vx**2+initial.vy**2+initial.vz**2));
  let last=E0;
  assert(path.length>100);
  for(let i=1;i<path.length-2;i++){
    const speed=Math.hypot(...path[i+1].map((x,j)=>(x-path[i-1][j])/(10*step)));
    const E=mass*(g*path[i][2]+.5*speed**2);
    if(cd)assert(E<last,'drag must dissipate energy');
    else near(E,E0,2e-6,'unpowered flight with lift only');
    last=E;
  }
}
console.log('Flight checks passed for drag, spin, ballistic motion, step refinement and energy.');

for(const host of ['P','T']){
  const {area,R}=shell(host),A=sum(area);
  const r=simulate({host}),{handExit,entry,latest,endState,stats,frames,mass,q}=r;
  const [hand,net,rim,lip]=stats;
  assert(hand.end<handExit.time&&handExit.time<entry.time);
  assert(entry.time===net.start&&net.start<rim.start&&rim.start<lip.start);
  assert(latest.time>Math.max(net.end,rim.end,lip.end)&&latest.time<endState.time);
  assert(handExit.vx>0&&entry.vz<handExit.vz&&handExit.vz<0&&latest.vz>0);
  for(const state of [handExit,entry,latest,endState]){
    near(state.spin,state.wy*30/Math.PI,1e-9,'pitch rpm');
    near(state.speed,Math.hypot(state.vx,state.vy,state.vz),1e-10,'speed');
  }
  const free=frames.filter(f=>handExit.time<f.time&&f.time<entry.time);
  assert(free.length>10&&free.every(f=>sum(f.loads)===0));
  assert(handExit.dent>0&&entry.dent<handExit.dent&&free.some(f=>f.dent>0));
  let peak=0,patch=0;
  for(const f of frames){
    let normal=0,loaded=0;
    for(let i=0;i<area.length;i++){
      assert(f.press[i]>=0);
      normal+=1000*f.press[i]*area[i]; // kPa × m² → N
      if(f.press[i]>0)loaded+=area[i];
      const j=3*i;
      const radius=Math.hypot(f.xyz[j]-1000*f.x,f.xyz[j+1]-1000*f.y,f.xyz[j+2]-1000*f.z);
      peak=Math.max(peak,1000*R-radius);
    }
    near(normal,sum(f.loads),1e-4,'integrated contact pressure');
    if(f.loads[0]>0)patch=Math.max(patch,loaded);
  }
  assert(patch>Math.max(...area)&&patch<A/2,'localized hand contact across multiple vertices');
  assert(peak>handExit.dent&&peak<1000*R);
  near(peak,r.peakDent,.1,'sampled versus every-step peak dent in mm');

  // Recover angular momentum directly from rotating vertices while external
  // torque is zero. The spin rate alone can change as the shell recovers.
  let maxError=0;
  for(let i=1;i<free.length;i++){
    const a=free[i-1],b=free[i],dt=b.time-a.time;
    let Ly=0;
    for(let j=0;j<area.length;j++){
      const x=a.xyz[3*j]*.001-a.x,z=a.xyz[3*j+2]*.001-a.z;
      const X=b.xyz[3*j]*.001-b.x,Z=b.xyz[3*j+2]*.001-b.z;
      Ly+=area[j]*(z*X-x*Z);
    }
    maxError=Math.max(maxError,Math.abs(Ly*mass/(A*dt)-hand.delta));
  }
  assert(hand.delta>0&&maxError<.01*hand.delta,'free shell angular momentum');
  const acceleration=s=>air([],.5*1.225*Math.PI*R**2/mass,R,q.cd,q.magnus,
    s.vx,s.vy,s.vz,s.wx,s.wy,s.wz);
  const a=acceleration(handExit),b=acceleration(entry);
  for(const [i,key] of ['vx','vy','vz'].entries()){
    const mean=(a[i]+b[i])*.5-(i===2?g:0);
    near(mass*(entry[key]-handExit[key]),mass*mean*(entry.time-handExit.time),2e-5,'pre-net impulse '+key);
  }
  assert(r.impulseError<1e-9&&r.angularError<1e-10&&r.maxSlipWork<=0);
  // Translation and potential energy alone are a lower bound on total work.
  const required=s=>mass*(.5*s.speed**2+g*(s.z-frames[0].z));
  assert(r.work>0&&[handExit,entry,latest,endState].every(s=>required(s)<=r.work+1e-6));
  assert.deepEqual(r.path[0],[endState.x,endState.y,endState.z]);
  const [x,y,z]=r.path.at(-1);
  near(z,R,1e-12,'ground contact');
  near(Math.hypot(x,y),r.range*.3048,1e-12,'landing radius in meters');
  console.log(host,{frames:frames.length,peakDent_mm:r.peakDent,entryDent_mm:entry.dent,
    impulseError_Ns:r.impulseError,angularError_Nms:r.angularError,handWork_J:r.work});
}
