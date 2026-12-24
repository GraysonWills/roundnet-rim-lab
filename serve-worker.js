import {locate} from './dist/studio-inputs.js';
import {simulate} from './dist/soft-physics.js';
import {decode} from './dist/replay-codec.js';
import {shotKey} from './dist/shot-cache.js';
self.onmessage=async({data:{q,bytes,aim}})=>{
 try{
   let r;
   if(bytes)try{
     const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
     const saved=decode(new Uint8Array(await new Response(stream).arrayBuffer()));
     if(shotKey(saved.q)===shotKey(q))r=saved;
   }catch{/* Missing codec or corrupt replay. Compute exactly the same stroke. */}
   const cached=!!r;
   if(!r)r=simulate(aim?locate(q):q);
   if(!r.handExit)throw Error('No clean release. Reset the swing or use less wrist turn.');
   const buffers=r.frames.flatMap(f=>[f.xyz.buffer,f.net.buffer,f.press.buffer,f.stress.buffer]);
   self.postMessage({r,cached},buffers);
 }catch(e){self.postMessage({error:e.message})}
};
