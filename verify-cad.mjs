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
// Preserve all superseded cad-v2 through cad-v5 collections byte for byte.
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
 ['sources-v4','cfbcf92d3817bd2769ffb314daee044e70eeeb08d7455dbf2438ce9d23a3636e'],
 ['premier-p06','635094dab4d417e1c84d8217a4343b60aeb59c77ae6240a42de0934d7b3bc9bd'],
 ['sections-v4','2f0f96b86ccf835c772a9f8642108a99c244087a7c33881efd10a5fe5e6169ae'],
 ['premier-net-v4','06611e061726f75a20363cc21b0037ade6153192626c4413c8de2b5f9910199a'],
 ['sources-v5','8efb1490d6709ae687f3d25dd504735d33679fa7ccdfcd942683cfdc95728d1c']
]);
const archived=new Set(['fixed-r01','titan-r02','premier-r02',...legacy.keys()]);
assert.deepEqual(new Set(catalog.packs.filter(p=>p.archived).map(p=>p.id)),archived);
for(const [id,hash] of legacy)assert.equal(catalog.packs.find(p=>p.id===id)?.sha256,hash,id);
const current=catalog.packs.filter(p=>!p.archived);
const page=readFileSync('dist/downloads.html','utf8');
// Read these small, locally generated, deflated files directly from their
// ZIP headers. Measure the sensing edge between 10 and 30 mm on the STL.
function checkGauge(name,part,angle,sign){
 assert(page.includes('href="'+name+'" download'),name);
 const zip=readFileSync('dist/'+name),files=new Map();
 for(let i=0;zip.readUInt32LE(i)===0x04034b50;){
   assert.equal(zip.readUInt16LE(i+6)&8,0,'Expected sizes in the local header');
   assert.equal(zip.readUInt16LE(i+8),8);
   const end=i+30+zip.readUInt16LE(i+26),start=end+zip.readUInt16LE(i+28);
   const filename=zip.toString('utf8',i+30,end);
   i=start+zip.readUInt32LE(i+18);
   if(filename.startsWith(part+'.'))files.set(filename,inflateRawSync(zip.subarray(start,i)));
 }
 assert(files.get(part+'.step')?.includes('END-ISO-10303-21;'),part+' STEP');
 const mesh=files.get(part+'.stl');
 assert(mesh,part+' STL');
 assert.equal(mesh.length,84+50*mesh.readUInt32LE(80));
 const edge=[-Infinity,-Infinity];
 for(let i=84;i<mesh.length;i+=50)for(let p=i+12;p<i+48;p+=12){
   const y=mesh.readFloatLE(p+4),x=sign*mesh.readFloatLE(p);
   if(Math.abs(y-10)<.001)edge[0]=Math.max(edge[0],x);
   if(Math.abs(y-30)<.001)edge[1]=Math.max(edge[1],x);
 }
 assert(Math.abs(edge[0])<.001&&Math.abs(edge[1]-20*Math.tan(angle*Math.PI/180))<.001,part);
}
checkGauge('Premier-inner-tools.zip','Inside-7',7,1);
checkGauge('Premier-slope-tools.zip','Outside-31',31,-1);
assert(page.includes('src="P07-expanded.png"'));
assert(page.includes('7° inner wall')&&page.includes('31° outer wall'));
const socketX=profiles.P.socket.map(c=>c.at(-2));
const offset=(Math.min(...socketX)+Math.max(...socketX)-profiles.P.width)/2;
assert(Math.abs(offset+4)<1e-6,'Premier socket must be 4 mm toward the net');
const socketZ=profiles.P.socket.map(c=>c.at(-1)+profiles.P.depth);
assert.deepEqual([Math.min(...socketX),Math.max(...socketX)],[8,30]);
assert.deepEqual([Math.min(...socketZ),Math.max(...socketZ)],[5,34]);
// The upper outer socket corner is a 4 mm arc about (26, -24).
// Measure its distance along the 31° wall normal at the lower tangency.
const [outerX,outerZ]=profiles.P.outer[5],slope=31*Math.PI/180;
const minimumWeb=(outerX-26)*Math.cos(slope)+(outerZ+24)*Math.sin(slope)-4;
assert(Math.abs(minimumWeb-.981557638)<1e-6,'Unexpected Premier socket clearance');
// Catch a v5 rim packaged with stale jaws or pads. The independently
// exported parts must also contain the correct pair of conical seats.
// The carrier nose starts 45 mm below the crest. Its conical seat
// is offset 1.5 mm normal to the outside wall.
const carrierSeat=profiles.R+outerX+(45+outerZ)*Math.tan(slope)+1.5/Math.cos(slope);
const seatCounts=new Map([
 ['CarrierP.step',[0,2]],['PremierJaw.step',[2,0]],['PremierPads.step',[4,4]]
]);
function checkSeats(text,file,expected){
 const cones=[...text.matchAll(/CONICAL_SURFACE\('',#\d+,([\d.E+-]+),([\d.E+-]+)\)/g)];
 const seats=cones.filter(([,r])=>Number(r)>440);
 assert.equal(seats.length,expected[0]+expected[1],file);
 const actual=[7,31].map(angle=>seats.filter(([,,a])=>Math.abs(a*180/Math.PI-angle)<1e-6).length);
 assert.deepEqual(actual,expected,file+' inside and outside seats');
 if(file.endsWith('/CarrierP.step')||file.includes('/assemblies/')){
   assert.equal(seats.filter(([,r])=>Math.abs(r-carrierSeat)<.001).length,2,file+' outer seat height');
 }
}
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
 for(const [idx,angle] of [[1,7],[4,31]]){
   const x=profiles.P.outer[idx].at(-2);
   assert.equal(cones.filter(([,r,a])=>near(r,x)&&Math.abs(a*180/Math.PI-angle)<1e-6).length,count,file+' wall at '+angle);
 }
}
for(const pack of ['premier-net-v5','titan-net','premier-ball','atlas-ball']){
 const collection=current.find(p=>p.id===pack);
 assert(collection&&page.includes('href="cad/'+collection.file+'"'),pack);
}
for(const key of ['all','archive'])assert(page.includes('/releases/download/cad-v6/'+catalog[key].file+'"'));
for(const set of ['sections-v5','sources-v6'])assert(current.some(p=>p.id===set),set);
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
   if(pack.id==='sources-v6'){
     if(f.name==='profiles.json')assert(data.equals(readFileSync('profiles.json')),f.path);
     if(f.path.startsWith('sources-v6/nets/')&&['JS','MJS'].includes(f.format)){
       assert(data.equals(readFileSync(f.path.slice('sources-v6/nets/'.length))),f.path);
     }
   }
   if(f.format==='STEP'){
     assert(data.includes('SI_UNIT(.MILLI.,.METRE.)'));
     assert(data.includes('END-ISO-10303-21;'));
     if(pack.id==='premier-p07'){
       const expected=f.kind==='assembly'?[7,7]:seatCounts.get(f.name);
       if(expected)checkSeats(data.toString('ascii'),f.path,expected);
     }
     if(pack.id==='premier-net-v5')checkPremierSolids(data,f.path,10);
     if((pack.id==='sections-v5'&&f.name==='Premier_section.step')||
        (pack.id==='premier-p07'&&f.kind==='assembly')){
       checkPremierSolids(data,f.path,1);
     }
   }
   if(f.format==='GLB'){
     assert.equal(data.subarray(0,4).toString(),'glTF');
     assert.equal(data.readUInt32LE(8),f.bytes);
     if(pack.id==='premier-net-v5')await checkPremier(data);
   }
 }
}
for(const name of seatCounts.keys())assert(seen.has('premier-p07/parts/'+name),name);
for(const name of ['sections/profiles.json','sections/gauges/gauges.py','nets/profiles.json','nets/export_sets.py','nets/export-sets.mjs','P07/build.py','P07/assembled.py','P07/section.py']){
 assert(seen.has('sources-v6/'+name),name);
}
for(const name of ['Premier_section.step','Premier_section.dxf','gauges/Premier_gauge.stl','gauges/Premier_gauge.step']){
 assert(seen.has('sections-v5/'+name),name);
}
for(const key of ['premier-p07','titan-t03']){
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
for(const [name,formats] of [['premier-net-v5',['GLB','STEP']],['titan-net',['GLB','STEP']],['premier-ball',['GLB','STEP','STL']],['atlas-ball',['GLB','STEP','STL']]]){
 const group=catalog.packs.find(p=>p.id===name);
 assert(!group.archived);
 assert.deepEqual(catalog.files.filter(f=>f.pack===name).map(f=>f.format).sort(),formats);
}
console.log('Verified '+catalog.packs.length+' CAD packs with '+count[0]+' current and '+count[1]+' archived files.');
