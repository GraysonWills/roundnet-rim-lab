// Smoke-test the opening service-line shots. --all exercises both striking
// hands, both balls, both frames and the steeper dial setting on rim shots.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decode} from './dist/replay-codec.js';
import {shotKey} from './dist/shot-cache.js';
import {serveInput,serveState,modifyStroke} from './dist/serve.js';
import {simulate} from './dist/soft-physics.js';
import {prepare,toss} from './dist/movement.js';
import {locate,presets,spin} from './dist/studio-inputs.js';

const all=process.argv.includes('--all'),refit=process.argv.includes('--refit');
const pairs=all?['PP','PT','TP','TT']:refit?['PP','PT']:['PP'];
let cases=0;
if(!refit)for(const host of ['P','T'])for(const ball of ['P','T']){
 const q=serveInput('cut',host,ball);
 assert.deepEqual(prepare(serveState('cut',host,ball)),q,'full-body handoff');
 const variation={flex:-5};
 const held=modifyStroke(q,variation);
 assert.deepEqual(held,{...q,flick:0});
 assert.deepEqual(prepare({...serveState('cut',host,ball),variation}),held);
 assert.notEqual(shotKey(held),shotKey(q));
 const pair=q.host+(q.ballId??q.host);
 const saved=decode(gunzipSync(readFileSync('dist/serves/'+pair+'.bin')));
 assert.equal(shotKey(q),shotKey(saved.q),pair+' stale replay');
 assert.ok(saved.entry&&saved.flight&&saved.stats.every(event=>event.peak>0),pair);
 assert.ok(saved.frames.some(f=>f.time===saved.handExit.time),pair+' missing release frame');
 assert.notEqual(shotKey({...q,twist:q.twist+1}),shotKey(saved.q),pair);
}
for(const kind of ['cut','reverse','drop'])for(const [host,ball] of pairs)
for(const hand of all||refit?['R','L']:['R'])for(const angle of all&&kind!=='drop'?[17,32]:[17]){
 const args=[kind,host,ball,hand,angle],id=args.join('/');
 const q=serveInput(...args),s=serveState(...args),feed=toss(s,q);
 if(refit){
   // Restore the original yaw seed, since locate() adds its correction to it.
   const fit=locate({...q,yaw:presets[kind].yaw});
   console.log(id,[fit.pitch,fit.yaw].map(v=>+v.toFixed(6)));
   continue;
 }
 assert.equal(q.hand,hand);
 assert.equal(q.ballId??q.host,ball);
 assert.equal(q.host,host);
 assert.equal(q.angle,angle);
 assert.deepEqual(serveInput(...args,{withLip:false}),{...q,withLip:false});
 assert.deepEqual([q.start,q.lateral,q.height],feed.at(0).pos);
 assert.deepEqual(q.incoming,feed.at(0).vel);
 assert.deepEqual(q.intercept,feed.center);
 const r=simulate(q,false),{strikeStart:first,handExit:h,entry:e,stats,parts}=r;
 assert.ok(first&&h&&e&&r.latest&&r.flight,id+' incomplete flight');
 assert.ok(first.time<h.time&&h.time<e.time&&e.time<=r.latest.time,id);
 assert.ok(Math.hypot(first.x*1000-feed.release[0],first.y*1000-feed.release[1],
    first.z*1000-feed.release[2])>=100,id+' toss displacement');
 assert.ok(Math.hypot(e.x*1000-q.aim,e.y*1000-q.across)<14,id+' net entry');
 assert.ok(r.impulseError<1e-9&&r.angularError<1e-9&&r.maxSlipWork===0,id);
 const w=spin(h),share=(...names)=>names.reduce((a,n)=>a+(parts[n]?.impulse||0),0)/stats[0].impulse;
 assert.ok(Math.abs(share(...Object.keys(parts))-1)<1e-9,id);
 if(kind==='drop'){
   assert.ok(share('palm','thenar')>.65&&h.speed<7&&w.total<200,id);
   assert.ok(!stats[2].impulse&&!stats[3].impulse&&r.flight.range<2.1,id);
 }else{
   const cut=kind==='cut',sign=(cut?1:-1)*(hand==='R'?1:-1);
   assert.ok(h.speed>10&&w.side*sign>300&&w.twist*sign< -300,id);
   assert.ok(stats[1].start<stats[2].start&&stats[2].start<stats[3].start&&stats[3].impulse>0,id);
   const digits=cut?['index','middle']:['ring','little'];
   assert.ok(share(...digits)>.4&&digits.every(n=>parts[n].first>parts.palm.first&&parts[n].last>parts.palm.last),id);
 }
 console.log(id,h.speed.toFixed(2)+' m/s',...[w.top,w.side,w.twist].map(Math.round),'rpm',r.flight.range.toFixed(2)+' m');
 cases++;
}
if(!refit)console.log('Verified service-line launch, finger contact and flight for',cases,'shots.');
