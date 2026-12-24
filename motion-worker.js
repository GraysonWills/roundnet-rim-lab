import {defaults,solve,plan} from './movement.js';
import {decode} from './replay-codec.js';
import {ballFor} from './ball-specs.js';
const send=text=>self.postMessage({progress:text});
async function run(s){
 const ref={...defaults(s.style),host:s.host,ballId:s.ballId};
 const ballId=ballFor(s);
 // Preserve the original names for matched pairs only. A mixed setup can
 // fall back to a live solve if its own replay is missing or mismatched.
 if(!s.serveKind&&Object.keys(ref).every(key=>s[key]===ref[key])&&typeof DecompressionStream!=='undefined'){
   try{
     const suffix=ballId===s.host?'':'-'+ballId;
     const response=await fetch('replays/move-'+s.host+'-'+s.style+suffix+'.bin');
     if(response.ok){
       const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
       const result=decode(new Uint8Array(await new Response(stream).arrayBuffer()));
       if(result.q.host===s.host&&ballFor(result.q)===ballId)return result;
     }
   }catch{/* Missing cache or gzip support. Use the same solver below. */}
 }
 send('Calculating hand contact, spin and rebound…');
 return solve(s);
}
self.onmessage=async({data:{s,goal,base}})=>{
 try{
   const result=goal?plan(s,base,goal,send):{s,r:await run(s)};
   if(!result.r.handExit)throw Error('The ball did not leave the hand cleanly. Try more swing effort.');
   const buffers=result.r.frames.flatMap(f=>[f.xyz.buffer,f.net.buffer,f.press.buffer,f.stress.buffer]);
   self.postMessage(result,buffers);
 }catch(e){self.postMessage({error:e.message})}
};
