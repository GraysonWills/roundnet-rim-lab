// Run after generating the twelve caches. These checks exercise the solver
// and replay contract. They do not establish measured player spin rates.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decode} from './dist/replay-codec.js';
import {options,properties,simulate,weave} from './dist/soft-physics.js';
import {shell,Z} from './dist/soft-geometry.js';
import {flight} from './dist/air.js';
import {presets,recipe,spin} from './dist/studio-inputs.js';

const ids=['cut','reverse','top','side','drop','flat'];
const near=(x,y,tol,label)=>assert(Math.abs(x-y)<=tol,`${label}: ${x} vs ${y}`);
const point=s=>[s.x,s.y,s.z];
const sum=a=>a.reduce((s,x)=>s+x,0);
function balance(r){
 assert(r.impulseError>=0&&r.impulseError<1e-9,'linear impulse residual');
 assert(r.angularError>=0&&r.angularError<1e-10,'angular impulse residual');
 assert.equal(r.maxSlipWork,0,'friction cannot add work in the slip frame');
}
function checkSpin(id,h){
 const {top,side,twist,total}=spin(h);
 near(top,h.spin,1e-8,'topspin rpm');
 if(id==='cut')assert(top>0&&side>100&&twist< -100,'cut components');
 if(id==='reverse')assert(top<0&&side< -100&&twist>100,'reverse components');
 if(id==='top')assert(top>300&&Math.hypot(side,twist)<.05*top,'topspin axis');
 if(id==='side')assert(side>300&&Math.hypot(top,twist)<.05*side,'sidespin axis');
 if(id==='flat')assert(total<100,'flat release spin');
 if(id==='drop')assert(h.speed<8,'slower drop release');
}
function checkFlight(run,R,mass,q,label){
 const {flight:f,endState:s,range,frames}=run;
 assert(f&&f.time>0&&range>0,`missing ${label} flight`);
 assert(frames.length>1&&frames[0].time===0);
 for(const [i,frame] of frames.entries()){
   assert(point(frame).every(Number.isFinite));
   if(i)assert(frame.time>frames[i-1].time,'frame clock');
 }
 assert.equal(frames.at(-1).time,s.time);
 assert.deepEqual(point(frames.at(-1)),point(s));
 assert.deepEqual(f.path[0],point(s));
 assert.deepEqual(f.path.at(-1),[f.x,f.y,R]);
 assert(f.path.every(p=>p.length===3&&p.every(Number.isFinite)&&p[2]>=R));
 near(f.range,Math.hypot(f.x,f.y),1e-10,'radial distance');
 near(range*.3048,f.range,1e-10,'feet to meters');
 const predicted=flight(s,R,mass,q.cd,q.magnus);
 for(const k of ['x','y','time'])near(f[k],predicted[k],1e-8,`${label} landing ${k}`);
}
function checkFields(r,{R,area,units,faces}){
 assert.deepEqual(r.units,units);
 assert.deepEqual(r.faces,faces);
 let peak=0;
 for(const f of r.frames){
   assert.equal(f.xyz.length,units.length);
   assert.equal(f.net.length,weave.points.length);
   assert.equal(f.press.length,area.length);
   assert.equal(f.stress.length,area.length);
   assert(f.net.every(Number.isFinite)&&f.feet>=0);
   assert(f.loads.length===4&&f.loads.every((x,i)=>x>=0&&x<=r.stats[i].peak));
   let normal=0,minRadius=Infinity,stress=0;
   for(let i=0,j=0;i<area.length;i++,j+=3){
     assert(f.press[i]>=0&&f.stress[i]>=0);
     normal+=1000*f.press[i]*area[i];
     stress=Math.max(stress,f.stress[i]);
     const x=f.xyz[j]-1000*f.x,y=f.xyz[j+1]-1000*f.y,z=f.xyz[j+2]-1000*f.z;
     minRadius=Math.min(minRadius,Math.sqrt(x*x+y*y+z*z));
   }
   // The codec rounds pressure to 0.05 kPa, stress to 0.001 MPa and
   // each coordinate to 0.01 mm. Scalar metrics remain full precision.
   near(normal,sum(f.loads),.1,'integrated pressure vs contact force (N)');
   near(stress,f.stressMax,.00051,'peak stress (MPa)');
   near(Math.max(0,1000*R-minRadius),f.dent,.01,'surface dent (mm)');
   peak=Math.max(peak,f.dent);
 }
 near(peak,r.peakDent,1e-8,'retained peak dent');
}
function checkCache(host,id,geom){
 const data=readFileSync(new URL(`dist/replays/${host}-${id}.bin`,import.meta.url));
 const r=decode(gunzipSync(data));
 const {q,handExit:h,entry:e,latest,stats,control,frames,endState:s}=r;
 const {R,mass}=properties(q);
 assert.equal(r.mass,mass);
 near(R,geom.R,1e-12,'ball radius');
 const expected=recipe(id,options(host));
 // Only the initial horizontal placement is computed by the aiming solve.
 assert.deepEqual(q,{...expected,start:q.start,lateral:q.lateral});
 checkFlight(r,R,mass,q,'lip');
 checkFlight(control,R,mass,q,'bare');
 const initial=[q.start,q.lateral,q.height].map(x=>x/1000);
 for(const run of [r,control]){
   point(run.frames[0]).forEach((x,i)=>near(x,initial[i],1e-10,'initial ball position'));
 }
 assert.deepEqual(stats.map(k=>k.name),['hand','net','rim','lip']);
 const [hand,net,rim,lip]=stats;
 assert(hand.end<h.time&&h.time<e.time&&e.time===net.start);
 assert(h.vx>0&&h.vz<0&&e.vz<0&&net.impulse>0&&hand.impulse>0);
 for(const part of [rim,lip])if(part.start!==null)assert(part.start>net.start,'net must be first');
 near(e.x,q.aim/1000,.02,'first net contact x');
 near(e.y,0,.02,'first net contact y');
 near(e.z,Z+geom.R,.01,'first net contact z');
 for(const event of [h,e,latest,s]){
   const f=frames.find(a=>a.time===event.time);
   assert(f,'missing event frame');
   for(const k of ['x','y','z','vx','vy','vz','wx','wy','wz'])assert.equal(f[k],event[k]);
   near(event.speed,Math.hypot(event.vx,event.vy,event.vz),1e-10,'event speed');
 }
 for(const [i,surface] of stats.entries())if(surface.peak){
   const peak=frames.find(f=>f.time===surface.time);
   assert(peak,'missing peak frame '+surface.name);
   assert.equal(peak.loads[i],surface.peak);
 }
 assert(latest.time>Math.max(...stats.map(k=>k.end))&&latest.time<s.time);
 assert.deepEqual(r.end,[s.x,s.y,s.z,s.vx,s.vy,s.vz]);
 assert.deepEqual(point(control.frames.find(f=>f.time===h.time)),point(h),'same hand release');
 balance(r);
 checkSpin(id,h);
 checkFields(r,geom);
 return {host,id,rpm:Math.round(spin(h).total),frames:frames.length,
   lipN:Math.round(lip.peak),lipFt:r.range.toFixed(2),bareFt:control.range.toFixed(2)};
}

const rows=[],failures=[];
for(const host of ['P','T']){
 const geom=shell(host);
 for(const id of ids){
   assert(presets[id]);
   try{rows.push(checkCache(host,id,geom))}
   catch(error){failures.push(host+'-'+id);console.error(host,id,error)}
 }
}
console.table(rows);
assert.deepEqual(failures,[],'invalid replay caches');

// Isolate a wrist turn without changing either brush component. Even at
// zero grip, off-center normal forces can transfer angular momentum.
const q={...recipe('cut'),probe:true};
const turn=simulate(q,false),straight=simulate({...q,twist:0},false);
const smooth=simulate({...q,grip:0},false);
for(const r of [turn,straight,smooth]){
 balance(r);
 assert(r.handExit&&r.stats[0].impulse>0&&!r.entry);
}
assert(spin(straight.handExit).twist-spin(turn.handExit).twist>100,'wrist turn changes axial spin');
assert(turn.stats[0].shear>0&&straight.stats[0].shear>0);
assert.equal(smooth.stats[0].shear,0);
assert(spin(turn.handExit).total>spin(smooth.handExit).total,'grip transfers spin');
console.log('Verified all studio replays and the fixed-brush wrist and grip comparisons.');
