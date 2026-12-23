// Verify raw offsets used by browser downloads and the current/archive split.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {inflateRawSync} from 'node:zlib';
const read=name=>readFileSync('dist/cad/'+name);
const digest=buf=>createHash('sha256').update(buf).digest('hex');
const catalog=JSON.parse(read('catalog.json')),seen=new Set();
const count=[0,0];
for(const pack of catalog.packs){
 const zip=read(pack.file);
 assert.equal(pack.sha256,digest(zip));
 assert.equal(zip.length,pack.bytes);
 assert.equal(pack.archived,['fixed-r01','titan-r02'].includes(pack.id));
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
   if(f.format==='STEP'){
     assert(data.includes('SI_UNIT(.MILLI.,.METRE.)'));
     assert(data.includes('END-ISO-10303-21;'));
   }
   if(f.format==='GLB'){
     assert.equal(data.subarray(0,4).toString(),'glTF');
     assert.equal(data.readUInt32LE(8),f.bytes);
   }
 }
}
assert.equal(seen.size,catalog.files.length);
assert.deepEqual(count,[catalog.all.count,catalog.archive.count]);
for(const [name,formats] of [['premier-net',['GLB','STEP']],['titan-net',['GLB','STEP']],['premier-ball',['GLB','STEP','STL']],['atlas-ball',['GLB','STEP','STL']]]){
 const group=catalog.packs.find(p=>p.id===name);
 assert(!group.archived);
 assert.deepEqual(catalog.files.filter(f=>f.pack===name).map(f=>f.format).sort(),formats);
}
console.log('Verified '+catalog.packs.length+' CAD packs with '+count[0]+' current and '+count[1]+' archived files.');
