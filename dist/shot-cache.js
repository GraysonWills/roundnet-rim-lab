// A stance marker and the way a ball was selected do not affect contact.
// Keep every other physical input, including the hand and the target.
import {ballFor} from './ball-specs.js';
import {options} from './soft-physics.js';
import {recipe,lowHit,presets,locate} from './studio-inputs.js';

export function shotKey(q){
 const {stance,...inputs}=q;
 inputs.ballId=ballFor(q);
 return JSON.stringify(Object.keys(inputs).sort().map(k=>[k,inputs[k]]));
}

// The ghost always runs on a bare set at the actual solved hand position.
export function controlKey({angle,lip,withLip,...placed}){
 return shotKey(placed);
}
export class Recent extends Map{
 constructor(limit){super();this.limit=limit}
 get(key){
   const value=super.get(key);
   if(this.has(key))this.set(key,value);
   return value;
 }
 set(key,value){
   this.delete(key);super.set(key,value);
   if(this.size>this.limit)this.delete(this.keys().next().value);
   return this;
 }
}

// Only reuse the aim when every isolated hand trial stayed away from the
// rail. A new dial setting still gets a complete shot, including contact.
export function cachedLocator(solve=locate){
 const recent=new Recent(4);
 return q=>{
   const {angle,lip,...inputs}=q;
   const key=shotKey(inputs),hit=recent.get(key);
   if(hit)return {...q,...hit};
   const report={},placed=solve(q,report);
   if(!report.nearRail&&Number.isFinite(q.aim)){
     const {start,lateral,pitch,yaw}=placed;
     recent.set(key,{start,lateral,pitch,yaw});
   }
   return placed;
 };
}

export function replayName(id,q){
 if(!Object.hasOwn(presets,id))return null;
 const ball=ballFor(q),ref=recipe(id,options(q.host,ball));
 let name=q.host+'-'+id;
 if(shotKey(q)!==shotKey(ref)){
   if(id!=='cut'||shotKey(q)!==shotKey(lowHit({...ref,hand:q.hand})))return null;
   name+='-low-'+q.hand;
 }
 return name+(ball===q.host?'':'-'+ball);
}

// Saved replays carry solved hand coordinates. All unsolved inputs must
// match the request, even when the same ball and set appear in both.
export function matchesReplay(saved,q){
 if(![saved.start,saved.lateral,saved.pitch,saved.yaw].every(Number.isFinite))return false;
 const expected=q.placement==='target'
   ?{...q,start:-q.distance,lateral:q.offset,pitch:saved.pitch,yaw:saved.yaw}
   :{...q,start:saved.start,lateral:saved.lateral};
 return shotKey(saved)===shotKey(expected);
}
