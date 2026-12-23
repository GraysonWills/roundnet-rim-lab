import assert from 'node:assert/strict';
import {options,properties,simulate,matchingWall} from './dist/soft-physics.js';
import {locate,recipe,dropCheck,spin} from './dist/studio-inputs.js';
import {netSpec,netWeave} from './dist/net-specs.js';

for(const host of ['P','T']){
 const standard=recipe('cut',options(host));
 const drop=dropCheck(standard);
 console.log(host,'reference bounce above mesh',drop);
 assert(Math.abs(drop.height-.50)<.002);
 const base={...standard,placement:'target',distance:355.6,offset:0,body:2,roll:98,
   height:203.2+standard.diameter/2+50.8,aim:170,across:host==='P'?0:70,hand:host==='P'?'R':'L',stance:1070};
 const q=locate(base);
 const r=simulate(q,false);
 assert.equal(q.start,-355.6);
 assert.equal(q.lateral,0);
 assert(r.strikeStart&&r.handExit&&r.entry&&r.netSpot&&r.flight);
 assert(r.handExit.time<r.entry.time);
 assert(Math.abs(r.strikeStart.z*1000-203.2-standard.diameter/2-50.8)<1.5);
 const miss=Math.hypot(r.entry.x*1000-q.aim,r.entry.y*1000-q.across);
 console.log(host,'first entry error mm',miss,'peak load radius m',Math.hypot(r.netSpot.x,r.netSpot.y));
 assert(miss<35);
 assert.equal(spin(r.handExit).side>0,host==='P');
 const work=Object.values(r.parts).reduce((sum,s)=>sum+s.impulse,0);
 assert(Math.abs(r.stats[0].impulse-work)<1e-8);
 assert(r.angularError<1e-10&&r.impulseError<1e-9);
 const manual=locate({...q,placement:'manual',offset:-90,yaw:6,pitch:11});
 assert.equal(manual.lateral,-90);assert.equal(manual.pitch,11);assert.equal(manual.yaw,6);
 const custom={...standard,netRadius:435,cordDiameter:2.2,netCount:35,diameter:111,netMaterial:'polyester'};
 custom.wall=matchingWall(custom);
 assert(Math.abs(properties(custom).mass-.085)<.0004);
 const altered=dropCheck(custom);
 console.log(host,'custom bounce above mesh',altered);
 assert(Math.abs(altered.height-drop.height)>.001);
 assert.equal(netWeave(custom).runs.length,70);
 assert(Math.abs(netSpec(custom).pitch-.435/18)<1e-10);
 assert.throws(()=>netWeave({...custom,netCount:26}));
 assert.throws(()=>locate({...q,across:390,aim:370}));
}

const {readFileSync}=await import('node:fs');
const {gunzipSync}=await import('node:zlib');
const {decode}=await import('./dist/replay-codec.js');
for(const host of ['P','T'])for(const hand of ['R','L']){
 const a=decode(gunzipSync(readFileSync('dist/replays/'+host+'-cut-low-'+hand+'.bin')));
 assert(a.flight&&a.control.flight&&a.q.hand===hand);
 assert(a.q.host===host&&a.q.placement==='target');
 assert(a.handClear>0&&a.strikeStart.time<a.entry.time&&a.netSpot.time>=a.entry.time);
 assert(Math.abs(1000*a.strikeStart.z-203.2-a.q.diameter/2-50.8)<1.5);
 const [x,y]=a.entry.patch;
 assert(Math.hypot(x-.17,y)<.01);
 assert.equal(Math.sign(a.handExit.wz),hand==='R'?1:-1);
}
console.log('Verified stance inputs, contact targeting, both handednesses and two build configurations per host.');
