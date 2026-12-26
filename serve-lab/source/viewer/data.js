// The manifest is small enough to bundle. A cold visit needs just the
// selected rig, its landmark track and one replay for a standard strike.
import index from '../../../dist/serve-data/index.json'
export const fps=index.fps

export async function rig(id){
 return (await read(index.assets[id])).arrayBuffer()
}

async function read(name){
 const response=await fetch('serve-data/'+name)
 if(!response.ok||!response.body)throw new Error('Replay asset unavailable: '+name)
 return new Response(response.body.pipeThrough(new DecompressionStream('gzip')))
}

// Merge in-flight requests. Keep recent data bounded when browsing the grid.
// Failed loads can be retried without a full page reload.
function recent(files,limit){
 const cache=new Map()
 return id=>{
   const task=cache.get(id)??read(files[id]).then(res=>res.json()).catch(err=>{
     if(cache.get(id)===task)cache.delete(id)
     throw err
   })
   cache.delete(id)
   cache.set(id,task)
   if(cache.size>limit)cache.delete(cache.keys().next().value)
   return task
 }
}

export const track=recent(index.sets,6)
export const trial=recent({...index.study,edge:index.edge},10)
