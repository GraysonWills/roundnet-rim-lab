// Exact reuse only. Exercise real saved replays as well as custom requests.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {options} from './dist/soft-physics.js';
import {decode} from './dist/replay-codec.js';
import {presets,recipe,lowHit,locate} from './dist/studio-inputs.js';
import {Recent,shotKey,controlKey,replayName,matchesReplay,cachedLocator} from './dist/shot-cache.js';

const recent=new Recent(2);
recent.set('A',1).set('B',2);
assert.equal(recent.get('A'),1);
recent.set('C',3);
assert.deepEqual([...recent.keys()],['A','C']);
recent.set('A',4).set('D',5);
assert.deepEqual([...recent.values()],[4,5]);

const cut=recipe('cut',options('P'));
assert.equal(shotKey(cut),shotKey({...Object.fromEntries(Object.entries(cut).reverse()),stance:2000,ballId:'P'}));
assert.equal(replayName('study',cut),null);
for(const [key,value] of Object.entries({
 host:'T',ballId:'T',pressure:2.7,wall:1.93,diameter:109,compound:'rubber',pips:false,temperature:24,
 hand:'L',touch:'two',curl:4,twist:31,body:1,roll:120,aim:343,across:3,side:4,brush:3,height:770,
 netMaterial:'reference',cordDiameter:3,netCount:29,netRadius:459,tension:2.1,base:'grass',magnus:0,
 angle:22,lip:'asa',withLip:false
})){
 const edit={...cut,[key]:value};
 assert.notEqual(shotKey(edit),shotKey(cut),key);
 assert.equal(replayName('cut',edit),null,key);
 assert.equal(controlKey(edit)===controlKey(cut),['angle','lip','withLip'].includes(key),key);
}
for(const key of ['start','lateral','yaw','pitch']){
 assert.notEqual(controlKey(cut),controlKey({...cut,[key]:cut[key]+.001}),key);
}

let n=0;
for(const host of ['P','T'])for(const ball of ['P','T']){
 for(const id of Object.keys(presets))for(const hand of (id==='cut'?[null,'L','R']:[null])){
   const base=recipe(id,options(host,ball));
   const q=hand?lowHit({...base,hand}):base;
   const name=host+'-'+id+(hand?'-low-'+hand:'')+(host===ball?'':'-'+ball);
   assert.equal(replayName(id,q),name);
   assert.equal(replayName(id,{...q,ballId:ball,stance:1570}),name);
   const file=readFileSync('dist/replays/'+name+'.bin');
   const saved=decode(gunzipSync(file));
   assert(matchesReplay(saved.q,q),name);
   assert(!matchesReplay({...saved.q,start:NaN},q),name);
   if(hand)assert(!matchesReplay({...saved.q,lateral:100},q),name);
   for(const change of [{speed:q.speed+.1},{touch:'index'},{angle:16},{pips:false},{ballId:ball==='P'?'T':'P'}]){
     assert(!matchesReplay({...saved.q,...change},q),name);
   }
   n++;
 }
}
assert.equal(n,32);
let calls=0;
const place=cachedLocator((q,report)=>{calls++;return locate(q,report)});
for(const swing of [cut,lowHit({...cut,hand:'L'})]){
 const first=place(swing),before=calls;
 const adjusted={...swing,angle:22,lip:'asa'};
 assert.deepEqual(place(adjusted),locate(adjusted));
 assert.equal(calls,before);
 assert.equal(controlKey(first),controlKey(place(adjusted)));
 place({...swing,pressure:2.6});
 assert.equal(calls,before+1);
}
// If a probe could have interacted with the lip, every change must re-aim.
const unsafe=cachedLocator((q,report)=>{report.nearRail=true;return {...q,start:q.angle}});
assert.equal(unsafe(cut).start,17);
assert.equal(unsafe({...cut,angle:22}).start,22);
console.log('Verified bounded reuse, guarded aiming and all',n,'studio replay identities.');
