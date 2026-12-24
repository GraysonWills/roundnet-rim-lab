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
// Preserve these four retired cad-v2 ZIPs byte for byte.
const legacy=new Map([
 ['premier-p03','9cf4f9fb08e13926b9f4588a19cc51c14d308c7fb6727a9bd619dc5006485a55'],
 ['premier-net','8ad754aab60ea8051b5b499b1adde3a1830bc7028fe4c34d4bc2a822e391c730'],
 ['sections','3f257b967cf893ae226fc8f70e3d34f0cfa540cb6096a5a76d36b518a81707ea'],
 ['sources','47f8200102901340837e9d57580e0097254e9450e265b85831e27954d1ee5da9']
]);
const archived=new Set(['fixed-r01','titan-r02','premier-r02',...legacy.keys()]);
assert.deepEqual(new Set(catalog.packs.filter(p=>p.archived).map(p=>p.id)),archived);
for(const [id,hash] of legacy)assert.equal(catalog.packs.find(p=>p.id===id)?.sha256,hash,id);
const current=catalog.packs.filter(p=>!p.archived);
const page=readFileSync('dist/downloads.html','utf8');
for(const pack of ['premier-net-v2','titan-net','premier-ball','atlas-ball']){
 const collection=current.find(p=>p.id===pack);
 assert(collection&&page.includes('href="cad/'+collection.file+'"'),pack);
}
for(const key of ['all','archive'])assert(page.includes('/releases/download/cad-v3/'+catalog[key].file+'"'));
for(const set of ['sections-v2','sources-v3'])assert(current.some(p=>p.id===set),set);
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
   if(pack.id==='sources-v3'){
     if(f.name==='profiles.json')assert(data.equals(readFileSync('profiles.json')),f.path);
     if(f.path.startsWith('sources-v3/nets/')&&['JS','MJS'].includes(f.format)){
       assert(data.equals(readFileSync(f.path.slice('sources-v3/nets/'.length))),f.path);
     }
   }
   if(f.format==='STEP'){
     assert(data.includes('SI_UNIT(.MILLI.,.METRE.)'));
     assert(data.includes('END-ISO-10303-21;'));
   }
   if(f.format==='GLB'){
     assert.equal(data.subarray(0,4).toString(),'glTF');
     assert.equal(data.readUInt32LE(8),f.bytes);
     if(pack.id==='premier-net-v2')await checkPremier(data);
   }
 }
}
for(const name of ['sections/profiles.json','sections/gauges/gauges.py','nets/profiles.json','nets/export_sets.py','nets/export-sets.mjs','P04/build.py','P04/assembled.py','P04/section.py']){
 assert(seen.has('sources-v3/'+name),name);
}
for(const name of ['Premier_section.step','Premier_section.dxf','gauges/Premier_gauge.stl','gauges/Premier_gauge.step']){
 assert(seen.has('sections-v2/'+name),name);
}
for(const key of ['premier-p04','titan-t03']){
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
for(const [name,formats] of [['premier-net-v2',['GLB','STEP']],['titan-net',['GLB','STEP']],['premier-ball',['GLB','STEP','STL']],['atlas-ball',['GLB','STEP','STL']]]){
 const group=catalog.packs.find(p=>p.id===name);
 assert(!group.archived);
 assert.deepEqual(catalog.files.filter(f=>f.pack===name).map(f=>f.format).sort(),formats);
}
console.log('Verified '+catalog.packs.length+' CAD packs with '+count[0]+' current and '+count[1]+' archived files.');
