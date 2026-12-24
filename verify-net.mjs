// Node 23.9+. Use the same NODE_PATH as bundle.mjs to load Three.js.
import assert from 'node:assert/strict';
import {createRequire,registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {netSpec,netWeave} from './dist/net-specs.js';

const require=createRequire(import.meta.url);
registerHooks({resolve(id,ctx,next){
  if(id!=='three'&&!id.startsWith('three/addons/'))return next(id,ctx);
  const path=require.resolve(id).replace('/three.cjs','/three.module.js');
  return {url:pathToFileURL(path).href,shortCircuit:true};
}});
const {frame,wovenNet}=await import('./net-host.js');
const {contour,profiles}=await import('./rail.js');
const baseline=netWeave();
assert.deepEqual([baseline.points.length,baseline.runs.length,baseline.edges.length/3],[917,62,1648]);
assert.deepEqual(netWeave({netRadius:457.2,netCount:31,cordDiameter:2.5}),baseline);
const stock=netSpec();
assert.deepEqual([stock.pitch,stock.stretch,stock.nodeMass,stock.contactK,stock.friction,stock.dashpot,stock.damping],
  [.028575,16,.000105,1200,.12,.035,36]);
for(const q of [{netCount:32},{netCount:21},{netRadius:458},{netRadius:400},{cordDiameter:4},{cordDiameter:0},{netMaterial:'__proto__'}]){
  assert.throws(()=>netSpec(q),RangeError);
}
assert(netSpec({netMaterial:'polyester'}).stretch>stock.stretch);
assert(netSpec({netMaterial:'elastic'}).stretch<stock.stretch);
assert(netSpec({cordDiameter:3.5}).nodeMass>stock.nodeMass);
assert(netSpec({cordDiameter:1.5}).contactWidth<stock.contactWidth);

function checkWeave(q){
  const {points,runs,edges,spec}=netWeave(q),uses=new Uint8Array(points.length);
  assert.equal(runs.length,2*spec.count);
  for(const [i,run] of runs.entries()){
    const d=i<spec.count?0:1;
    for(const [j,id] of run.entries()){
      const p=points[id];
      assert.equal(Boolean(p[2]),j===0||j===run.length-1);
      if(j)assert(p[d]>points[run[j-1]][d]);
      if(p[2])assert(Math.abs(Math.hypot(p[0],p[1])-spec.radius)<1e-12);
      uses[id]++;
    }
  }
  for(let i=0;i<points.length;i++)assert(uses[i]===2||(points[i][2]&&uses[i]===1));
  for(let i=2;i<edges.length;i+=3)assert(edges[i]>0&&edges[i]<=spec.pitch+1e-12);
  const woven=wovenNet(q),position=woven.mesh.geometry.attributes.position.array;
  const rest=position.slice(),net=Float32Array.from(points,([x,y,pin])=>pin?0:-47*(1-Math.hypot(x,y)/spec.radius));
  woven.updateFrame({net});
  assert(position.every(Number.isFinite));
  assert(woven.mesh.geometry.attributes.normal.array.every(Number.isFinite));
  // A strand's six-sided ring is centered on its own displaced solver node.
  let offset=0;
  for(const run of runs)for(const id of run){
    let dz=0;
    for(let k=0;k<6;k++,offset+=3)dz+=(position[offset+2]-rest[offset+2])/6;
    assert(Math.abs(dz-net[id])<3e-5);
  }
  assert.equal(offset,position.length);
  assert.throws(()=>woven.updateFrame({net:net.slice(1)}),RangeError);
  woven.mesh.geometry.dispose();woven.mesh.material.dispose();
}
for(let netCount=23;netCount<=39;netCount+=2)for(const netRadius of [425,457.2])checkWeave({netCount,netRadius});

function checkSeat(host,q){
  const rim=frame(host==='T',q),{wrapCount,hookCount}=rim.userData.netFit;
  const pins=netWeave(q).points.filter(p=>p[2]).sort((a,b)=>Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]));
  assert.equal(wrapCount,pins.length);
  assert.equal(hookCount,host==='T'?30:60);
  const xyz=rim.geometry.attributes.position.array;
  assert(xyz.every(Number.isFinite));
  // Wraps are the final non-indexed TubeGeometry strips. Compare their
  // start rings to the solver pins and end rings to the hook-seat radius.
  const strip=24*6*6*3,start=xyz.length-strip*wrapCount;
  function center(i){
    const p=[0,0,0];
    for(let j=0;j<6;j++)for(let k=0;k<3;k++)p[k]+=xyz[i+18*j+k]/6;
    return p;
  }
  for(const [i,[x,y]] of pins.entries()){
    const idx=start+i*strip,[u,v,z]=center(idx);
    assert(Math.hypot(u-1000*x,v-1000*y,z-profiles.height+1.65)<.0001);
    const [a,b,c]=center(idx+strip-108+3);
    const seat=profiles.R+profiles[host].width+1000*netSpec(q).cordRadius;
    assert(Math.abs(Math.hypot(a,b)-seat)<.751);
    assert(c<profiles.height-profiles[host].depth);
  }
  // Both modeled cross-sections are convex. A wrap vertex must be on or
  // outside at least one supporting plane of the sampled outer profile.
  const profile=contour(profiles[host].outer);
  const planes=profile.slice(1).map((p,i)=>{
    const a=profile[i],v=p.clone().sub(a).normalize();
    return [a.x,a.y,-v.y,v.x];
  });
  for(let i=start;i<xyz.length;i+=3){
    const r=Math.hypot(xyz[i],xyz[i+1]),z=xyz[i+2]-profiles.height;
    assert(planes.some(([a,b,x,y])=>(r-a)*x+(z-b)*y>=0),'Wrap vertex inside modeled rail');
  }
  // A chord can enter the sloped wall even if all three corners are clear.
  // Require one supporting plane per Premier triangle. The radial difference
  // between a barycentric blend of radii and the radius of the blended point
  // is bounded by d²/(6*rMin), from the weighted pairwise distance identity.
  if(host==='P')for(let i=start;i<xyz.length;i+=9){
    const vertices=[0,3,6].map(j=>[Math.hypot(xyz[i+j],xyz[i+j+1]),xyz[i+j+2]-profiles.height]);
    const d2=Math.max(...[0,3,6].map(j=>{
      const a=i+j,b=i+(j+3)%9;
      return (xyz[a]-xyz[b])**2+(xyz[a+1]-xyz[b+1])**2;
    }));
    const rMin=Math.min(...vertices.map(([r])=>r))-Math.sqrt(d2);
    assert(rMin>0);
    assert(planes.some(([a,b,x,y])=>vertices.every(([r,z])=>
      (r-a)*x+(z-b)*y>=Math.max(0,x)*d2/(6*rMin))),'Premier wrap facet crosses the rail');
  }
  rim.geometry.dispose();rim.material.dispose();
}
for(const host of ['P','T'])for(const q of [
  {},{netRadius:425,netCount:23,cordDiameter:3.5},{netRadius:425,netCount:39,cordDiameter:1.5},
  {netRadius:457.2,netCount:39,cordDiameter:3.5}
])checkSeat(host,q);
console.log('Verified 18 weave layouts and 8 modeled rail fits. Real hook spacing and clamp clearance remain unverified.');
