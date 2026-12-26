// Sample the same joint frames, blended finger weights and shell as the court.
// Usage from repo root: node examples/export-rig.mjs output-directory [all|cut|reverse|drop|push|dooley] [R|L] [P|T] [P|T] [17]
import {createRequire,registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {kinematics} from '../dist/movement.js';
import {shell} from '../dist/soft-geometry.js';
import {simulate} from '../dist/soft-physics.js';
import {digits,handPads} from '../dist/hand-pads.js';
import {netWeave} from '../dist/net-specs.js';
import {mounts,frameBalance} from '../dist/mounts.js';
import {installed} from '../hardware.js';
const require=createRequire(import.meta.url);
registerHooks({resolve(id,ctx,next){
 if(id!=='three'&&!id.startsWith('three/addons/'))return next(id,ctx);
 return {url:pathToFileURL(require.resolve(id).replace('/three.cjs','/three.module.js')).href,shortCircuit:true};
}});
const T=await import('three');
const {makeAthlete}=await import('../athlete.js');
const {makeHand,bindSkin}=await import('../hand-source.js');
const {attachment,airFrame}=await import('../soft-scene.js');
const {frame,wovenNet}=await import('../net-host.js');
const [out,selection='all',hand='R',host='P',ball='T',degree='17']=process.argv.slice(2);
if(!out||!['all','cut','reverse','drop','push','dooley'].includes(selection)||!['R','L'].includes(hand)||![host,ball].every(s=>/^[PT]$/.test(s))||![12,17,22,27,32].includes(+degree))
 throw Error('Expected output directory, all/cut/reverse/drop/push/dooley, R/L, P/T set, P/T ball, dial stop');
mkdirSync(out,{recursive:true});
const V=(...xyz)=>new T.Vector3(...xyz),mat=()=>new T.Matrix4();
const point=(m,p)=>V(...p).applyMatrix4(m).multiplyScalar(.001).toArray();
const meters=m=>{const a=m.toArray();for(const i of [12,13,14])a[i]*=.001;return a};
const bones=[],meshes=[],clips=[],ref={},fps=120;
const padName=p=>digits[p.part]?p.part+'.'+(p.station<4?1:p.station<6?2:3):
  p.y>11?'Arch.radial':p.y< -11?'Arch.ulnar':'Palm';
const padMatrix=b=>{
 if(!b)return mat();
 const {m}=b;
 return mat().set(m[0],m[1],m[2],m[9],m[3],m[4],m[5],m[10],m[6],m[7],m[8],m[11],0,0,0,1);
};
function mesh(o,name,joint,weights){
 const g=o.geometry,p=g.attributes.position,col=g.attributes.color;
 const vertices=[],colors=[],indices=g.index?Array.from(g.index.array):Array.from({length:p.count},(_,i)=>i);
 const base=o.material.color;
 for(let i=0;i<p.count;i++){
   vertices.push(...point(o.matrixWorld,[p.getX(i),p.getY(i),p.getZ(i)]));
   colors.push(...(col?[col.getX(i)*base.r,col.getY(i)*base.g,col.getZ(i)*base.b]:base.toArray()));
 }
 if(o.matrixWorld.determinant()<0)for(let i=0;i<indices.length;i+=3)[indices[i+1],indices[i+2]]=[indices[i+2],indices[i+1]];
 meshes.push({name,vertices,colors,indices,joint,weights});
}
const athlete=makeAthlete(),glove=makeHand({wristOnly:true});
const skin=glove.getObjectByName('Skin');
const bindings=bindSkin(skin.geometry);
function skinWeights(suffix){
 const rows=Array.from({length:skin.geometry.attributes.position.count},()=>({'Palm':1}));
 for(const row of bindings){
   const w={Palm:row[1]};
   for(let i=2;i<row.length;i+=2){
     const key=padName(handPads[row[i]]);
     w[key]=(w[key]??0)+row[i+1];
   }
   rows[row[0]/3]=w;
 }
 return rows.map(w=>Object.entries(w).filter(([,v])=>v>1e-6).map(([key,v])=>[key+suffix,v]));
}

const {serveState,serveInput}=await import('../dist/serve.js');
const kinds=selection==='all'?['cut','reverse','drop','push','dooley']:[selection];
// Keep the armature rigid. The jersey and neck can stretch slightly in
// Three.js, but transferring their scale would shear every child joint.
const at=name=>{
 const m=athlete.getObjectByName(name).matrixWorld;
 return mat().extractRotation(m).copyPosition(m);
};
for(const kind of kinds){
 const targets={},samples=[];
 const args=[kind,host,ball,hand,+degree];
 const s=serveState(...args),q=serveInput(...args),run=simulate(q);
 const rig=kinematics(s,run.q,run.entry?.time),hit=run.strikeStart.time;
 const start=hit-Math.ceil((hit-Math.min(rig.feed.start-.13,-.36))*fps)/fps;
 const end=run.endState.time+Math.min(.22,run.flight?.time||0);
 function pose(t,rest=false){
  const p=rig.at(t);p.showHand=false;athlete.applyPose(p);athlete.updateMatrixWorld(true);
  const frame={};
  function bone(name,parent,a,b,m){
    if(rest){
      bones.push({name,parent,head:a.map(x=>x*.001),tail:b.map(x=>x*.001)});
      ref[name]=m.clone().invert();
    }
    const delta=m.clone().multiply(ref[name]);
    frame[name]=meters(delta);
  }
  function part(key,name,parent,a,b){
    const m=at(key);
    bone(name,parent,a,b,m);
    if(rest)athlete.getObjectByName(key).traverseVisible(o=>{if(o.isMesh)mesh(o,name,name)});
  }
  bone('Root',null,[0,0,0],[0,0,130],mat());
  part('pelvis0','Pelvis','Root',p.hip,V(...p.hip).add(V(0,0,115)).toArray());
  part('trunk0','Spine','Pelvis',p.hip,p.chest);
  part('neck0','Neck','Spine',p.chest,p.head);
  part('head0','Head','Neck',p.head,p.nose);
  for(const [side,suffix,d] of [['right','.R',-1],['left','.L',1]]){
    const limb=p[side],palm=p.striking===side?p.palm:p.freePalm;
    const {hip,knee,ankle,shoulder,elbow,wrist,toe}=limb;
    part('thigh'+d,'Thigh'+suffix,'Pelvis',hip,knee);
    part('shin'+d,'Shin'+suffix,'Thigh'+suffix,knee,ankle);
    part('foot'+d,'Foot'+suffix,'Shin'+suffix,ankle,toe);
    const y=V(...shoulder).sub(V(...p.chest)).normalize();
    const x=V().crossVectors(y,V(...p.chest).sub(V(...p.hip))).normalize();
    const clav=mat().makeBasis(x,y,V().crossVectors(x,y)).setPosition(...p.chest);
    bone('Clavicle'+suffix,'Spine',p.chest,shoulder,clav);
    part('upper'+d,'UpperArm'+suffix,'Clavicle'+suffix,shoulder,elbow);
    part('fore'+d,'Forearm'+suffix,'UpperArm'+suffix,elbow,wrist);
    const handM=mat().makeBasis(V(...palm.u),V(...palm.v),V(...palm.w)).setPosition(V(...palm.center).multiplyScalar(1000));
    const local=a=>V(...a.slice(0,3)).applyMatrix4(handM).toArray();
    bone('Palm'+suffix,'Forearm'+suffix,wrist,local([33,0,12]),handM);
    for(const key of ['Arch.radial','Arch.ulnar']){
      const y=key==='Arch.radial'?29:-29;
      const id=handPads.findIndex(h=>padName(h)===key);
      bone(key+suffix,'Palm'+suffix,local([0,0,12]),local([20,y,12]),handM.clone().multiply(padMatrix(!rest&&palm.bones?.[id])));
    }
    for(const [finger,path] of Object.entries(digits)){
      let parent=padName({part:'palm',y:path[0][1]})+suffix;
      for(const [j,station] of [0,4,6].entries()){
        const id=handPads.findIndex(h=>h.part===finger&&h.station===station);
        const name=padName(handPads[id])+suffix;
        bone(name,parent,local(path[station]),local(path[[4,6,8][j]]),handM.clone().multiply(padMatrix(!rest&&palm.bones?.[id])));
        parent=name;
      }
    }
    if(rest){
      glove.applyPose({...palm,bones:null});glove.updateMatrixWorld(true);
      mesh(skin,'Hand'+suffix,'Palm'+suffix,skinWeights(suffix));
      for(const key of Object.keys(digits))mesh(glove.getObjectByName(key+' nail'),key+' nail'+suffix,key+'.3'+suffix);
    }
    if(!rest)for(const key of ['index','middle','thumb']){
      const pad=handPads.findIndex(h=>h.part===key&&h.station===8);
      const v=V(...digits[key][8].slice(0,3)).applyMatrix4(padMatrix(palm.bones?.[pad])).applyMatrix4(handM);
      (targets[key+'.3'+suffix]??=[]).push(v.multiplyScalar(.001).toArray());
    }
  }
  return frame;
 }
 if(!bones.length)pose(start,true);
 function sample(t){
  const f=run.frames;
  if(t<=0){
    const {pos}=rig.feed.at(t),origin=[f[0].x,f[0].y,f[0].z];
    return {...f[0],xyz:f[0].xyz.map((x,i)=>x+pos[i%3]-1000*origin[i%3])};
  }
  if(t>=run.endState.time)return run.flight?airFrame(run,t):f.at(-1);
  let i=1;
  while(i<f.length-1&&f[i].time<t)i++;
  const a=f[i-1],b=f[i],mix=Math.min(1,(t-a.time)/(b.time-a.time));
  const lerp=key=>a[key].map((x,j)=>x+(b[key][j]-x)*mix);
  const scalar=k=>a[k]+(b[k]-a[k])*mix;
  return {xyz:lerp('xyz'),net:lerp('net'),X:scalar('X'),H:scalar('H'),tilt:scalar('tilt'),lipZ:scalar('lipZ')};
 }
 for(let i=0;i<=Math.floor((end-start)*fps);i++){
  const t=start+i/fps,shot=sample(t);
  // Match the web scene's support motion about the frame's center of mass.
  const {X,H,tilt,lipZ}=shot;
  const support={position:[X-.139*tilt,0,H+frameBalance(q).x*tilt],tilt,lipZ};
  assert([X,H,tilt,lipZ].every(Number.isFinite));
  samples.push({time:t,pose:pose(t),support,shell:Array.from(shot.xyz,x=>x*.001),net:Array.from(shot.net,x=>x*.001)});
 }
 const markers={Toss:rig.feed.start,Contact:hit,Release:run.handExit.time,Net:run.entry?.time,Rim:run.stats[2]?.start,Lip:run.stats[3]?.start};
 const events=Object.entries(markers).filter(([,t])=>Number.isFinite(t)&&t>start&&t<end).map(([name,t])=>[name,Math.round((t-start)*fps)+1]);
 clips.push({kind,samples,events,targets});
 console.log(kind,events,samples.length,'frames');
}
const args=[selection,host,ball,hand,+degree];
const q=serveInput(kinds[0],host,ball,hand,+degree);
const set=new T.Group(),hardware={};
for(const file of ['solids','premier','titan'])Object.assign(hardware,JSON.parse(gunzipSync(readFileSync(new URL('../dist/'+file+'.bin',import.meta.url)))));
const attach=await attachment(set,hardware);
attach(q,{lipZ:0},false);
const hostFrame=frame(host==='T',q);
set.add(hostFrame);set.updateMatrixWorld(true);
set.traverseVisible(o=>{if(o.isMesh)mesh(o,o.name,null)});
const mount={id:mounts[host].id,radiusMM:mounts[host].radius,angle:+degree,lock:'pin',...hostFrame.userData.netFit};
const actual=meshes.filter(m=>!m.joint).map(m=>m.name).sort();
const expected=[hostFrame.name,...Object.keys(hardware).filter(id=>installed(id,host,mount.lock))].sort();
assert.deepEqual(actual,expected);
console.log('Hardware',mount,actual);
// The rest mesh and fixed ends come from the same weave as Shot Studio.
const bed=wovenNet(q).mesh;
mesh(bed,bed.name,null);
const restNet=meshes.pop();
const {points,runs}=netWeave(q),sphere=shell(ball);
const doc={args,fps,bones,meshes,mount,restNet,clips,sphere:{indices:Array.from(sphere.faces),units:Array.from(sphere.units)},points,runs};
const json=JSON.stringify(doc,(_,v)=>typeof v==='number'?Math.round(v*1e8)/1e8:v);
const path=join(out,'serve-'+selection+'.json');
writeFileSync(path,json);
assert.equal(bones.length,53);
console.log(path,bones.length,'bones,',meshes.length,'meshes');
const {writeRigGLB}=await import('./write-rig-glb.mjs');
await writeRigGLB(T,doc,join(out,'serve-'+selection+'.glb'));
