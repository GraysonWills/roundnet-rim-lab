import assert from 'node:assert/strict';
import {gzipSync,gunzipSync} from 'node:zlib';
import {simulate,options} from './dist/soft-physics.js';
import {encode,decode} from './dist/replay-codec.js';

const scale={xyz:100,net:100,stress:1000,press:20};
function verify(r){
 const bytes=encode(r),gzip=gzipSync(bytes);
 assert(bytes instanceof Uint8Array);
 const start=performance.now();
 const copy=decode(gunzipSync(gzip));
 const ms=performance.now()-start;
 const {frames,...meta}=r,{frames:saved,...actual}=copy;
 assert.deepEqual(actual,meta);
 if(r.flight)assert.equal(copy.flight.path,copy.path);
 assert.equal(saved.length,frames.length);
 const max={xyz:0,net:0,stress:0,press:0};
 const details=({xyz,net,press,stress,...f})=>f;
 for(const [index,f] of frames.entries()){
   const g=saved[index];
   assert.deepEqual(details(g),details(f));
   for(const [name,factor] of Object.entries(scale)){
     const a=f[name],b=g[name];
     assert(b instanceof Float32Array);
     assert.equal(b.length,a.length);
     for(let i=0;i<a.length;i++){
       assert.equal(b[i],Math.fround(Math.round(a[i]*factor)/factor)||0);
       max[name]=Math.max(max[name],Math.abs(b[i]-a[i]));
     }
   }
 }
 assert.throws(()=>decode(bytes.subarray(0,-1)),/replay/i);
 assert.throws(()=>decode(new Uint8Array(8)),/format/);
 const offset=new Uint8Array(bytes.length+3);
 offset.set(bytes,3);
 assert.deepEqual(decode(offset.subarray(3)).endState,r.endState);
 console.log(r.q.host,{frames:frames.length,gzipBytes:gzip.length,loadMs:Math.round(ms),max});
}

const standard=simulate(options('P'));
assert(standard.flight);
verify(standard);
const shot=simulate({...options('T'),height:790,start:-700,side:-6,twist:18,brush:.1,
                     roll:0,speed:6,pitch:15,pad:0,yaw:13});
const {endState,range,flight,frames}=standard;
shot.control={endState,range,flight,frames:frames.map(({x,y,z,time})=>({x,y,z,time}))};
verify(shot);

// A short hand-only solve has no ground crossing. Include samples outside
// the int16 range to catch clipping in extreme displacement or load fields.
const probe=simulate({...options('P'),probe:true,start:-1400,height:790});
assert.equal(probe.flight,null);
probe.frames[0].press[0]=9000;
probe.frames[0].stress[0]=75;
verify(probe);
probe.frames[0].net[0]=Infinity;
assert.throws(()=>encode(probe),/numeric range/);
