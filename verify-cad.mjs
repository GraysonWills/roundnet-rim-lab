// Verify raw offsets used by browser downloads and the current/archive split.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {inflateRawSync} from 'node:zlib';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {profiles} from './rail.js';
const read=name=>readFileSync('dist/cad/'+name);
const digest=buf=>createHash('sha256').update(buf).digest('hex');
const catalog=JSON.parse(read('catalog.json')),seen=new Set();
const count=[0,0];
// Check the actual GLB cross sections so that repackaging a stale net with
// fresh source files cannot silently restore the earlier upright rim.
async function checkPremier(data){
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'');
 const counts={Rail:0,'Rim joint':0};
 // net-host.js suppresses internal cavities in the assembled view.
 const ends=profiles.P.outer.map(part=>part.slice(-2));
 scene.traverse(obj=>{
   const kind=obj.userData.name?.split(/ - \d+ /)[1];
   if(!Object.hasOwn(counts,kind))return;
   counts[kind]++;
   const p=obj.geometry.attributes.position;
   const offsets=Array.from({length:p.count},(_,i)=>[
     Math.hypot(p.getX(i),p.getZ(i))*1000-profiles.R,p.getY(i)*1000-profiles.height
   ]);
   for(const [x,z] of ends){
     assert(offsets.some(([r,h])=>Math.abs(x-r)<.001&&Math.abs(z-h)<.001),obj.name+' missing '+[x,z]);
   }
 });
 assert.deepEqual(counts,{Rail:5,'Rim joint':5});
}
// Preserve all superseded cad-v2 through cad-v4 collections byte for byte.
const legacy=new Map([
 ['premier-p03','9cf4f9fb08e13926b9f4588a19cc51c14d308c7fb6727a9bd619dc5006485a55'],
 ['premier-net','8ad754aab60ea8051b5b499b1adde3a1830bc7028fe4c34d4bc2a822e391c730'],
 ['sections','3f257b967cf893ae226fc8f70e3d34f0cfa540cb6096a5a76d36b518a81707ea'],
 ['sources','47f8200102901340837e9d57580e0097254e9450e265b85831e27954d1ee5da9'],
 ['premier-p04','4bfe3c74fe4cd39eebcf0e264f97340c30a6280e3359d3ab0bd4a0e8d0f30416'],
 ['sections-v2','17a5b154ff7dc91401a3d3f5dff0cac6629ad7a178012b1045cb57f978695089'],
 ['premier-net-v2','a1f7e59950f1489c9263610e8a1065bd8330608a766b84bbdca42407bec65a03'],
 ['sources-v3','15c18b29e5a30fe2e79977fffb8f7ea08bb6d69f0abb7ad6d9394a21815bf3e4'],
 ['premier-p05','d631fd0cadbeeab30cbaa0df077dd9a8de820da2c59e997939277fee831516bb'],
 ['sections-v3','dcd6d84bbf57f2620f2f0fe6bcfe6eaaf26b031c710cf35fd9fbbaf8f8993e15'],
 ['premier-net-v3','be0059ea16db4a9e6b9bd9e35181d58e8c32f6bd5740ac1e52bc17b476fad594'],
 ['sources-v4','cfbcf92d3817bd2769ffb314daee044e70eeeb08d7455dbf2438ce9d23a3636e']
]);
const archived=new Set(['fixed-r01','titan-r02','premier-r02',...legacy.keys()]);
assert.deepEqual(new Set(catalog.packs.filter(p=>p.archived).map(p=>p.id)),archived);
for(const [id,hash] of legacy)assert.equal(catalog.packs.find(p=>p.id===id)?.sha256,hash,id);
const current=catalog.packs.filter(p=>!p.archived);
const page=readFileSync('dist/downloads.html','utf8');
for(const name of ['Premier-slope-tools.zip','Premier-inner-tools.zip']){
 assert(page.includes('href="'+name+'" download'),name);
 assert.equal(readFileSync('dist/'+name).readUInt32LE(0),0x04034b50,name);
}
const socketX=profiles.P.socket.map(c=>c.at(-2));
const offset=(Math.min(...socketX)+Math.max(...socketX)-profiles.P.width)/2;
assert(Math.abs(offset+4)<1e-6,'Premier socket must be 4 mm toward the net');
const socketZ=profiles.P.socket.map(c=>c.at(-1)+profiles.P.depth);
assert.deepEqual([Math.min(...socketX),Math.max(...socketX)],[8,30]);
assert.deepEqual([Math.min(...socketZ),Math.max(...socketZ)],[5,34]);
// Inspect Open CASCADE's analytic STEP surfaces, including the hidden socket.
// Each rail or short seam has two cylindrical socket walls and two flanks.
function checkPremierSolids(data,file,count){
 const text=data.toString('ascii');
 const cylinders=[...text.matchAll(/CYLINDRICAL_SURFACE\('',#\d+,([\d.E+-]+)\)/g)];
 const cones=[...text.matchAll(/CONICAL_SURFACE\('',#\d+,([\d.E+-]+),([\d.E+-]+)\)/g)];
 const near=(radius,x)=>Math.abs(Number(radius)-profiles.R-x)<.001;
 for(const x of [Math.min(...socketX),Math.max(...socketX)]){
   assert.equal(cylinders.filter(([,r])=>near(r,x)).length,count,file+' socket at '+x);
 }
 // The socket sweeps arcs at known heights. Verify the vertical position
 // as well as the radius since the assembled GLB hides this opening.
 const centers=new Map(),axes=new Map();
 for(const [,id,z] of text.matchAll(/#(\d+) = CARTESIAN_POINT\('',\([^,]+,[^,]+,([\d.E+-]+)\)\)/g))centers.set(id,Number(z));
 for(const [,id,center] of text.matchAll(/#(\d+) = AXIS2_PLACEMENT_3D\('',#(\d+),/g))axes.set(id,center);
 const rings=[...text.matchAll(/CIRCLE\('',#(\d+),([\d.E+-]+)\)/g)];
 const crest=count===10?profiles.height:0;
 for(const c of profiles.P.socket.slice(1)){
   const [x,z]=c.slice(-2);
   const match=rings.filter(([,axis,r])=>near(r,x)&&Math.abs(centers.get(axes.get(axis))-crest-z)<.001);
   assert(match.length>=count,file+' socket arc at '+[x,z]);
 }
 for(const [idx,angle] of [[1,12],[4,28]]){
   const x=profiles.P.outer[idx].at(-2);
   assert.equal(cones.filter(([,r,a])=>near(r,x)&&Math.abs(a*180/Math.PI-angle)<1e-6).length,count,file+' wall at '+angle);
 }
}
for(const pack of ['premier-net-v4','titan-net','premier-ball','atlas-ball']){
 const collection=current.find(p=>p.id===pack);
 assert(collection&&page.includes('href="cad/'+collection.file+'"'),pack);
}
for(const key of ['all','archive'])assert(page.includes('/releases/download/cad-v5/'+catalog[key].file+'"'));
for(const set of ['sections-v4','sources-v5'])assert(current.some(p=>p.id===set),set);
for(const pack of catalog.packs){
 const zip=read(pack.file);
 assert.equal(pack.sha256,digest(zip));
 assert.equal(zip.length,pack.bytes);
 assert.equal(pack.archived,archived.has(pack.id));
 const members=catalog.files.filter(f=>f.pack===pack.id);
 assert.equal(members.length,pack.count);
 count[+pack.archived]+=pack.count;
 for(const f of members){
   assert(f.path.startsWith(pack.id+'/')&&!f.path.includes('..')&&!seen.has(f.path));
   seen.add(f.path);
   assert.equal(f.method,8);
   const chunk=zip.subarray(f.offset,f.offset+f.compressed);
   const data=inflateRawSync(chunk);
   assert.equal(data.length,f.bytes);
   assert.equal(digest(data),f.sha256,f.path);
   if(pack.id==='sources-v5'){
     if(f.name==='profiles.json')assert(data.equals(readFileSync('profiles.json')),f.path);
     if(f.path.startsWith('sources-v5/nets/')&&['JS','MJS'].includes(f.format)){
       assert(data.equals(readFileSync(f.path.slice('sources-v5/nets/'.length))),f.path);
     }
   }
   if(f.format==='STEP'){
     assert(data.includes('SI_UNIT(.MILLI.,.METRE.)'));
     assert(data.includes('END-ISO-10303-21;'));
     if(pack.id==='premier-net-v4')checkPremierSolids(data,f.path,10);
     if((pack.id==='sections-v4'&&f.name==='Premier_section.step')||
        (pack.id==='premier-p06'&&f.kind==='assembly')){
       checkPremierSolids(data,f.path,1);
     }
   }
   if(f.format==='GLB'){
     assert.equal(data.subarray(0,4).toString(),'glTF');
     assert.equal(data.readUInt32LE(8),f.bytes);
     if(pack.id==='premier-net-v4')await checkPremier(data);
   }
 }
}
for(const name of ['sections/profiles.json','sections/gauges/gauges.py','nets/profiles.json','nets/export_sets.py','nets/export-sets.mjs','P06/build.py','P06/assembled.py','P06/section.py']){
 assert(seen.has('sources-v5/'+name),name);
}
for(const name of ['Premier_section.step','Premier_section.dxf','gauges/Premier_gauge.stl','gauges/Premier_gauge.step']){
 assert(seen.has('sections-v4/'+name),name);
}
for(const key of ['premier-p06','titan-t03']){
 const pack=catalog.packs.find(p=>p.id===key);
 assert(pack&&!pack.archived,key);
 const models=catalog.files.filter(f=>f.pack===key);
 for(const lock of ['Pin','M4'])for(const angle of [12,17,22,27,32]){
   assert.equal(models.filter(f=>f.name.endsWith('_'+lock+'_'+angle+'.step')).length,1);
 }
 for(const format of ['3MF','STL'])assert.equal(models.filter(f=>f.format===format).length,4);
}
assert.equal(seen.size,catalog.files.length);
assert.deepEqual(count,[catalog.all.count,catalog.archive.count]);
for(const [name,formats] of [['premier-net-v4',['GLB','STEP']],['titan-net',['GLB','STEP']],['premier-ball',['GLB','STEP','STL']],['atlas-ball',['GLB','STEP','STL']]]){
 const group=catalog.packs.find(p=>p.id===name);
 assert(!group.archived);
 assert.deepEqual(catalog.files.filter(f=>f.pack===name).map(f=>f.format).sort(),formats);
}
console.log('Verified '+catalog.packs.length+' CAD packs with '+count[0]+' current and '+count[1]+' archived files.');
