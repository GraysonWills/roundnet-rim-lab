// From the app root, after npm ci: node export-sets.mjs <output-directory>
// These are the app's photo-based approximations of the unmodified sets.
// Hardware, hook spacing and cord geometry still need physical measurements.
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {frame,wovenNet} from './net-host.js';
import {profiles} from './rail.js';
import {netSpec} from './dist/net-specs.js';

const folder=process.argv[2];
if(!folder)throw new Error('Usage: node export-sets.mjs <output-directory>');
await mkdir(folder,{recursive:true});

// Three's binary writer uses this browser API for in-memory blobs, even
// when all materials are texture-free. Node supplies Blob.arrayBuffer().
globalThis.FileReader??=class {
  async readAsArrayBuffer(blob){
    this.result=await blob.arrayBuffer();
    this.onloadend();
  }
};

// The app batches each frame in one draw call. Split it at the original
// material boundaries so the five sectors can be inspected independently.
// Each sector starts with a rail and ends with hooks of the same color.
// In the batch those hooks are contiguous with the NEXT rail.
function separate(geometry){
  assert.equal(geometry.index,null);
  const tint=geometry.getAttribute('color'),color=new T.Color(),runs=[];
  for(let i=0;i<tint.count;i+=3){
    const hex=color.fromBufferAttribute(tint,i).getHex();
    if(runs.at(-1)?.hex!==hex)runs.push({hex,start:i});
    runs.at(-1).end=i+3;
  }
  const lace=runs.pop();
  assert.equal(lace.hex,0x232b34,'Expected perimeter lacing after the sectors');
  const rails=runs.filter(r=>r.hex===runs[0].hex);
  assert.equal(rails.length,6,'Expected five rails followed by their hook rows');
  const railSize=rails[0].end,hookSize=rails.at(-1).end-rails.at(-1).start;
  const sectors=rails.slice(0,5).map((r,i)=>{
    const next=rails[i+1];
    assert.equal(next.end-next.start,hookSize+(i<4?railSize:0));
    const rail={...r,start:r.end-railSize,label:'Rail'};
    const hooks={...next,end:next.start+hookSize,label:'Hook row'};
    const fixtures=runs.filter(p=>p.start>=r.end&&p.end<=next.start);
    return [rail,...fixtures,hooks];
  });
  assert.equal([...sectors.flat(),lace].reduce((n,r)=>n+r.end-r.start,0),tint.count);
  return {sectors,lace};
}

const fixtureLabels=new Map([
  [0x9eabb9,'Rim joint'],[0xe6ebef,'Leg clip'],[0x0a0f14,'Fasteners'],
  [0x0f141b,'Fold latch'],[0x3d4651,'Latch tab']
]);

// Bake Z-up millimeters into Y-up meters. A CAD importer's choice to ignore
// a root transform cannot change the physical size or the ground plane.
function meters(g){
  g.rotateX(-Math.PI/2).scale(.001,.001,.001);
  g.normalizeNormals();
  return g;
}
function extract(source,run){
  const g=new T.BufferGeometry();
  for(const key of ['position','normal']){
    const a=source.getAttribute(key).array.slice(run.start*3,run.end*3);
    g.setAttribute(key,new T.BufferAttribute(a,3));
  }
  // Keep discontinuous normals at seams. Weld duplicate vertices to 10 nm
  // in model space, then drop zero-area triangles from closed section ends.
  const indexed=mergeVertices(g,1e-5),ix=indexed.index.array;
  const pos=indexed.getAttribute('position'),valid=[];
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
  for(let i=0;i<ix.length;i+=3){
    a.fromBufferAttribute(pos,ix[i]);
    b.fromBufferAttribute(pos,ix[i+1]).sub(a);
    c.fromBufferAttribute(pos,ix[i+2]).sub(a);
    if(b.cross(c).lengthSq()>1e-18)valid.push(ix[i],ix[i+1],ix[i+2]);
  }
  indexed.setIndex(valid);
  return meters(indexed);
}

function assemble(titan,name){
  const stock=frame(titan),bed=wovenNet().mesh,spec=netSpec();
  const {hookCount,wrapCount}=stock.userData.netFit;
  const {sectors,lace}=separate(stock.geometry);
  const root=new T.Group(),materials=new Map();
  root.name=name;
  root.userData={
    description:'Reference model of the unmodified set. Dimensions and hardware are estimates.',
    openingMM:2*profiles.R,rimHeightMM:profiles.height,
    strandsPerDirection:spec.count,pitchMM:spec.pitch*1000,cordDiameterMM:spec.cordRadius*2000,
    hookCount,wrapCount
  };
  const bounds=new T.Box3().setFromObject(stock).union(new T.Box3().setFromObject(bed));
  const expected=bounds.applyMatrix4(new T.Matrix4().makeRotationX(-Math.PI/2).scale(new T.Vector3(.001,.001,.001)));
  function add(parent,run,label){
    if(!materials.has(run.hex)){
      const m=stock.material.clone();
      m.vertexColors=false;
      m.color.setHex(run.hex);
      m.name='Finish '+m.color.getHexString();
      materials.set(run.hex,m);
    }
    const part=new T.Mesh(extract(stock.geometry,run),materials.get(run.hex));
    part.name=label;
    parent.add(part);
  }
  for(const [i,runs] of sectors.entries()){
    const group=new T.Group();
    group.name='Sector '+(i+1);
    root.add(group);
    let trim=0,uprights=0;
    for(const [j,r] of runs.entries()){
      let label=r.label||fixtureLabels.get(r.hex);
      if(r.hex===0x20272f)label=titan?'Folding leg':['Foot and first upright','Second upright'][uprights++];
      if(r.hex===0x151c24)label=titan?['Folding hub','Leg seat','Pivot and hub hook'][trim++]:'Clip seat';
      assert(label,'Unrecognized frame material');
      add(group,r,group.name+' - '+(j+1)+' '+label);
    }
  }
  add(root,lace,'Hem and perimeter lacing');
  meters(bed.geometry);
  bed.material.name='Mesh cord';
  root.add(bed);
  return {root,expected};
}

async function verify(bytes,expected){
  // Read the final binary, including its index and attribute buffers.
  const {scene}=await new GLTFLoader().parseAsync(bytes,'');
  const bounds=new T.Box3().setFromObject(scene);
  assert(bounds.min.distanceTo(expected.min)<1e-6&&bounds.max.distanceTo(expected.max)<1e-6);
  assert(Math.abs(bounds.min.y)<1e-7,'Feet must sit on the ground');
  assert.equal(scene.children[0].children.length,7);
  let meshes=0,triangles=0;
  scene.traverse(node=>{
    if(!node.isMesh)return;
    const {index,attributes:{position,normal}}=node.geometry;
    assert(position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite));
    assert(index.count>0&&index.count%3===0&&index.array.every(i=>i<position.count));
    triangles+=index.count/3;meshes++;
  });
  const span=bounds.getSize(new T.Vector3()).multiplyScalar(1000).toArray().map(x=>+x.toFixed(3));
  return {meshes,triangles,spanMM_XYZ:span};
}

for(const [titan,name] of [[false,'Premier Spike'],[true,'Spikeball TITAN']]){
  const {root,expected}=assemble(titan,name);
  const bytes=await new GLTFExporter().parseAsync(root,{binary:true});
  const report=await verify(bytes,expected);
  const file=name.replaceAll(' ','_')+'_Full_Set.glb';
  await writeFile(join(folder,file),new Uint8Array(bytes));
  console.log(file,{...report,bytes:bytes.byteLength});
}
