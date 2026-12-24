import {simulate} from './dist/soft-physics.js';
import {comparison,dropCheck} from './dist/studio-inputs.js';
import {cachedLocator,matchesReplay} from './dist/shot-cache.js';
import {decode} from './dist/replay-codec.js';

const place=cachedLocator();
async function stored(bytes){
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 return decode(new Uint8Array(await new Response(stream).arrayBuffer()));
}
self.onmessage=async event=>{
 const {options,replay,bare}=event.data;
 try{
   if(event.data.drop){self.postMessage({bounce:dropCheck(options)});return}
   if(bare){
     self.postMessage({control:comparison(simulate({...options,withLip:false},'path'))});
     return;
   }
   let result;
   if(replay){
     try{
       const saved=await stored(replay);
       if(matchesReplay(saved.q,options))result=saved;
     }catch{/* Recompute if cached frames are unavailable. */}
   }
   if(!result){
     const q=place(options);
     self.postMessage({placed:q});
     result=simulate(q);
   }
   const buffers=result.frames.flatMap(f=>[f.xyz.buffer,f.net.buffer,f.press.buffer,f.stress.buffer]);
   self.postMessage({result},buffers);
 }catch(e){self.postMessage({error:e.message})}
};
