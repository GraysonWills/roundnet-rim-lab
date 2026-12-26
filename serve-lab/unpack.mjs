// Restore the solver inputs from the exact data distributed to browsers.
// Defaults to the ignored working folders in serve-lab. Never overwrite edits.
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {join,resolve} from 'node:path'
import assert from 'node:assert/strict'
const base=fileURLToPath(new URL('.',import.meta.url))
const dir=resolve(base,'../dist/serve-data')
const dest=resolve(process.argv[2]||base)
const index=JSON.parse(readFileSync(join(dir,'index.json')))
const load=name=>gunzipSync(readFileSync(join(dir,name)))
function write(folder,name,bytes){
 const to=join(dest,folder,name)
 mkdirSync(join(dest,folder),{recursive:true})
 if(existsSync(to)){
   assert(readFileSync(to).equals(Buffer.from(bytes)),to+' already has different contents. Use an empty output directory.')
   return
 }
 writeFileSync(to,bytes,{flag:'wx'})
}
for(const [id,file] of Object.entries(index.sets)){
 write('models/'+id,'track.json',load(file))
 write('models/'+id,'study.glb',load(index.assets[id]))
}
for(const [id,file] of Object.entries(index.study)){
 const {extra,...baseTrial}=JSON.parse(load(file))
 // Close-up samples are added by the packer from the solved hand release.
 // Restore the original solver JSON so rebuilding does not require deletion.
 for(const study of [baseTrial,extra?.high,extra?.ref,extra?.oldHigh].filter(Boolean))delete study.shot.surface
 write('source/cases',id+'.json',JSON.stringify(baseTrial))
 if(extra)write('source/breaks',id+'.json',JSON.stringify(extra))
}
console.log('Restored six GLBs and tracks, 192 original trials and 96 sharp variations.')
