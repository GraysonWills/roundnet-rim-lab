// The two carriers occupy the same local mechanism coordinates but use
// different rail datums. Keep the archived frame and nuts out of every view.
export const isRest=id=>['RestT','PadT','StrapT'].includes(id);
export function clampPart(id,host){
 const prefix=host==='T'?'Titan':'Premier';
 return id==='Carrier'+host||['Jaw','Pads','Bolts','Nuts'].some(k=>id===prefix+k);
}
export function installed(id,host,lock){
 if(isRest(id)||/^(Frame|RootNut)/.test(id))return false;
 if(id.startsWith('Carrier'))return id==='Carrier'+host;
 if(id.startsWith(host==='T'?'Premier':'Titan'))return false;
 if(id.endsWith('Frame')||['Lock','Liner'].includes(id))return lock==='pin';
 if(id.endsWith('Frame_M4')||['Knob','IndexInsert','IndexBolt'].includes(id))return lock==='screw';
 return true;
}
export async function loadHardware(){
 const load=async name=>{
  const response=await fetch(name);
  if(!response.ok)throw Error('Unable to load '+name);
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
 };
 const [cad,titan,premier]=await Promise.all(['solids.bin','titan.bin','premier.bin'].map(load));
 // Do not silently draw the legacy clip if the P06 asset is incomplete.
 if(!premier.CarrierP||!premier.PremierJaw)throw Error('Missing Premier parts');
 return {...cad,...titan,...premier};
}
