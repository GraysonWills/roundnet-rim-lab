import {ballFor} from './ball-specs.js';
import {simulate} from './soft-physics.js';
import {comparison,locate,dropCheck} from './studio-inputs.js';
import {decode} from './replay-codec.js';

async function stored(name){
 const response=await fetch('replays/'+name+'.bin');
 if(!response.ok)throw Error('No preset data');
 const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
 return decode(new Uint8Array(await new Response(stream).arrayBuffer()));
}
self.onmessage=async event=>{
 const {options,cache,bare}=event.data;
 try{
   if(event.data.drop){self.postMessage({bounce:dropCheck(options)});return}
   if(bare){
     self.postMessage({control:comparison(simulate({...options,withLip:false}))});
     return;
   }
   let result;
   if(cache&&typeof DecompressionStream!=='undefined'){
     try{
       const saved=await stored(cache);
       if(saved.q.host===options.host&&ballFor(saved.q)===ballFor(options))result=saved;
     }catch{/* Recompute if cached frames are unavailable. */}
   }
   if(!result){
     const q=locate(options);
     self.postMessage({placed:q});
     result=simulate(q);
   }
   const buffers=result.frames.flatMap(f=>[f.xyz.buffer,f.net.buffer,f.press.buffer,f.stress.buffer]);
   self.postMessage({result},buffers);
 }catch(e){self.postMessage({error:e.message})}
};
