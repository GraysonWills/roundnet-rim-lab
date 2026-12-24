// Check every stored combination and isolate pip geometry with short live strikes.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decode} from './dist/replay-codec.js';
import {ballFor,diameterOf} from './dist/ball-specs.js';
import {layout} from './dist/grip.js';
import {shell} from './dist/soft-geometry.js';
import {netWeave} from './dist/net-specs.js';
import {feetOf,run} from './dist/impact.js';
import {options,matchingWall,compounds,properties,simulate} from './dist/soft-physics.js';
import {lowHit,presets,recipe} from './dist/studio-inputs.js';
import {defaults,prepare,styles} from './dist/movement.js';
import {stroke} from './dist/angle-inputs.js';

// These are model inputs. The cap dimensions and wall gauges are estimates.
const specs={
  P:{diameter:108,wall:1.92,pip:1,relief:.28,count:6744},
  T:{diameter:105.156,wall:2.03,pip:.80,relief:.22,count:6392}
};
const sets={
  P:{material:'nylon',footRadius:.445,mass:2.9213126},
  T:{material:'reference',footRadius:.478,mass:2.903}
};
const near=(v,expected,tol,label)=>assert(Math.abs(v-expected)<tol,
  `${label} got ${v}, expected ${expected}`);
const total=values=>values.reduce((sum,value)=>sum+value,0);

function checkFlight(r,R,name){
  assert(r.flight?.time>0&&r.range>0,name);
  near(r.flight.range,r.range*.3048,1e-9,name+' landing range');
  near(r.flight.path.at(-1)[2],R,1e-10,name+' ball center at ground');
}

let replays=0,controls=0;
const releases=new Map();
function checkReplay(key,expected,ballId,movement=false){
  const {host}=expected,ball=specs[ballId],set=sets[host];
  const name=key.replace('@',host)+(host===ballId?'':'-'+ballId);
  const path=new URL(`dist/replays/${name}.bin`,import.meta.url);
  const r=decode(gunzipSync(readFileSync(path)));
  const {q,handExit,entry,control}=r,first=r.frames[0];
  // The aim solver changes either the palm angles or the launch position.
  const aimed=expected.placement==='target'?{pitch:q.pitch,yaw:q.yaw}:{start:q.start,lateral:q.lateral};
  assert.deepEqual(q,{...expected,...aimed},name+' stale recipe');
  assert.equal(q.host,host,name);
  assert.equal(q.ballId,host===ballId?undefined:ballId,name);
  assert.equal(ballFor(q),ballId,name);
  assert.equal(q.diameter,ball.diameter,name);
  assert.equal(q.wall,ball.wall,name);
  assert(q.pips&&r.gripGain>0,name);
  const {R,mass}=properties(q);
  near(R,ball.diameter/2000,1e-12,name+' nominal radius');
  near(r.mass,mass,1e-12,name+' mass');
  // Frame coordinates are rounded to 0.01 mm per axis. Check the actual
  // saved shell against the unrounded center, independent of the metadata.
  const a=first.xyz;
  assert.equal(a.length,r.units.length,name);
  for(let i=0;i<a.length;i+=3){
    const radius=Math.hypot(a[i]-1000*first.x,a[i+1]-1000*first.y,a[i+2]-1000*first.z);
    near(radius,ball.diameter/2,.01,name+' initial shell (mm)');
  }
  const weave=netWeave(q);
  assert.equal(weave.spec.material,set.material,name);
  assert.equal(first.net.length,weave.points.length,name);
  near(first.feet,set.mass*9.81,1e-8,name+' static foot load');
  assert(handExit.time<entry.time&&r.stats[1].impulse>0,name);
  // Original studio replays save the center at mesh entry. Later records
  // also locate the first contact patch on the cords.
  assert(Math.hypot(entry.x,entry.y)<weave.spec.radius,name);
  if(movement||host!==ballId)assert(Math.hypot(...entry.patch)<weave.spec.radius,name);
  assert(r.impulseError<1e-9&&r.angularError<1e-10,name);
  checkFlight(r,R,name);
  // Identical hands striking the same ball must agree before any net contact.
  const id=key+ballId;
  if(releases.has(id)){
    const other=releases.get(id);
    for(const field of ['time','vx','vy','vz','wx','wy','wz'])
      near(handExit[field],other[field],1e-8,name+' release '+field);
  }else releases.set(id,handExit);
  if(!movement){
    assert(control,name+' needs bare-rim control');
    checkFlight(control,R,name+' bare');
    for(const point of [first,handExit]){
      const same=control.frames.find(f=>f.time===point.time);
      assert(same,name+' missing control sample');
      for(const field of ['x','y','z'])near(same[field],point[field],1e-10,name+' control '+field);
    }
    controls++;
  }
  replays++;
}

function checkImpact(host,ballId){
  const set=sets[host],R=specs[ballId].diameter/2000;
  for(const withLip of [true,false]){
    const r=run({host,ballId,withLip,trial:'roll',record:false});
    assert.equal(r.host,host);
    assert.equal(r.ballId,ballId);
    near(r.R,R,1e-12,'impact radius');
    assert(r.pips&&r.stages.net.maxPips>0&&r.landing?.range>0);
    assert.deepEqual(r.feet,feetOf(host));
    assert.equal(r.feet.length,5);
    for(const foot of r.feet)near(Math.hypot(...foot),set.footRadius,1e-12,'foot radius');
    near(r.M,withLip?set.mass:2.6,1e-12,'frame mass');
    near(total(r.preload),9.81*r.M,1e-10,'impact static load');
  }
}

const probes={};
for(const ballId of ['P','T']){
  const ball=specs[ballId],grid=layout(ballId),mesh=shell(ballId);
  assert.deepEqual([grid.R,grid.a,grid.h,grid.count],[ball.diameter/2,ball.pip,ball.relief,ball.count]);
  assert.equal(total(mesh.count),grid.count);
  for(const host of ['P','T']){
    const base=options(host,ballId);
    if(host===ballId)assert.deepEqual(base,options(host));
    assert.equal(diameterOf(base),ball.diameter);
    assert.equal(base.wall,ball.wall);
    assert.equal(base.pips,true);
    checkImpact(host,ballId);
    // Historical angle tables use each set's original ball. A custom stroke
    // with another ball must recalculate the wall for the selected density.
    for(const compound of Object.keys(compounds))for(const angle of ['bare',0,17]){
      const old=stroke(host,compound,6,.5,angle);
      assert.equal(ballFor(old),host);
      assert.equal(old.withLip,angle!=='bare');
      const q={...old,ballId};
      q.wall=matchingWall(q);
      assert.equal(q.wall,stroke(ballId,compound,6,.5,angle).wall);
      near(properties(q).mass,.085,.00025,'matched mass');
    }
    for(const id of Object.keys(presets))checkReplay('@-'+id,recipe(id,base),ballId);
    for(const hand of ['L','R']){
      const low=lowHit({...recipe('cut',base),hand});
      near(low.height-ball.diameter/2-203.2,50.8,1e-9,'low hit clearance');
      checkReplay('@-cut-low-'+hand,{...low,start:-low.distance,lateral:low.offset},ballId);
    }
    for(const style of Object.keys(styles)){
      const s={...defaults(style),host,ballId};
      checkReplay('move-@-'+style,prepare(s),ballId,true);
    }
    // With diameter and wall equal, the two skins still have different cap
    // dimensions. The host must have no effect during the isolated strike.
    const probe=simulate({...recipe('cut',base),diameter:108,wall:1.92,probe:true,shortProbe:true},false);
    assert(probe.handExit&&!probe.entry&&probe.gripGain>0);
    const summary={release:probe.handExit,gain:probe.gripGain};
    if(host==='P')probes[ballId]=summary;
    else assert.deepEqual(summary,probes[ballId]);
  }
}
assert(probes.P.gain>probes.T.gain);
assert(Math.abs(probes.P.release.wz-probes.T.release.wz)>.001);
assert.equal(replays,48);
assert.equal(controls,32);
assert.equal(releases.size,24);
console.log('All four ball and set combinations passed.',replays,'replays,',controls,'controls, 8 impact runs and 4 live strikes.');
