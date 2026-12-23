// RRP1 stores every frame. Only the four display fields are quantized.
// Distances are mm, pressure is kPa and stress is MPa. Gzip runs outside
// the codec so the browser and the offline cache builder share this format.
const fields=[['xyz',100],['net',100],['press',20],['stress',1000]];
const magic=0x52525031;

export function encode(r){
 const {units,faces,frames,path,...meta}=r;
 const widths=fields.map(([name])=>frames[0]?.[name].length??0);
 const header=new TextEncoder().encode(JSON.stringify({
   widths,meta,units:units&&Array.from(units),faces:faces&&Array.from(faces),
   frames:frames.map(({xyz,net,press,stress,...frame})=>frame)
 }));
 const count=frames.length*widths.reduce((a,b)=>a+b,0);
 const out=new Uint8Array(8+header.length+5*count),view=new DataView(out.buffer);
 view.setUint32(0,magic);
 view.setUint32(4,header.length);
 out.set(header,8);
 let at=8+header.length;
 for(const [k,[name,scale]] of fields.entries()){
   const n=widths[k],last=new Int32Array(n),delta=new Int32Array(n);
   for(const frame of frames){
     const field=frame[name];
     if(field.length!==n)throw Error('Replay mesh changed during recording');
     for(let i=0;i<n;i++){
       // Predict the next position from the last displacement. Quantize
       // absolute samples before differencing to avoid cumulative drift.
       const value=Math.round(field[i]*scale),step=value-last[i],d=step-delta[i];
       if(value!==(value|0)||step!==(step|0)||d!==(d|0))throw RangeError('Replay sample outside numeric range');
       last[i]=value;
       if(k<2)delta[i]=step;
       // Signed residuals are zigzag-coded into one to five bytes.
       let u=((d<<1)^(d>>31))>>>0;
       while(u>=128){out[at++]=(u&127)|128;u>>>=7}
       out[at++]=u;
     }
   }
 }
 return out.slice(0,at);
}

export function decode(bytes){
 const data=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);
 const view=new DataView(data.buffer,data.byteOffset,data.byteLength);
 if(data.length<8||view.getUint32(0)!==magic)throw Error('Unknown replay format');
 let at=8+view.getUint32(4);
 if(at>data.length)throw Error('Incomplete replay header');
 const {widths,meta,units,faces,frames}=JSON.parse(new TextDecoder().decode(data.subarray(8,at)));
 if(widths.length!==fields.length||!widths.every(n=>Number.isSafeInteger(n)&&n>=0)||
    frames.length*widths.reduce((a,b)=>a+b,0)>data.length-at)throw Error('Invalid replay field lengths');
 for(const [k,[name,scale]] of fields.entries()){
   const n=widths[k],last=new Int32Array(n),delta=new Int32Array(n);
   for(const frame of frames){
     const field=frame[name]=new Float32Array(n);
     for(let i=0;i<n;i++){
       let u=0,shift=0,b;
       do{
         if(at>=data.length)throw Error('Incomplete replay data');
         b=data[at++];
         if(shift===28&&b>15)throw Error('Invalid replay sample');
         u|=(b&127)<<shift;
         shift+=7;
       }while(b&128);
       const step=((u>>>1)^-(u&1))+delta[i];
       last[i]+=step;
       if(k<2)delta[i]=step;
       field[i]=last[i]/scale;
     }
   }
 }
 if(at!==data.length)throw Error('Unexpected trailing replay data');
 if(units)meta.units=Float64Array.from(units);
 if(faces)meta.faces=Uint16Array.from(faces);
 return {...meta,frames,path:meta.flight?.path||[]};
}
