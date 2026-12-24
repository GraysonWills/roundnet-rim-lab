import assert from 'node:assert/strict';
import {options,simulate} from './dist/soft-physics.js';
import {recipe,locate,spin} from './dist/studio-inputs.js';
import {replayName,controlKey} from './dist/shot-cache.js';

// Place the swing once per pairing. Changing the target solver would confound the comparison.
for(const host of ['P','T'])for(const ball of ['P','T']){
 const base=recipe('cut',options(host,ball)),q=locate(base);
 const trial=extra=>{
   const r=simulate({...q,...extra,probe:true},false);
   assert.ok(r.angularError<1e-9&&r.impulseError<1e-9&&r.maxSlipWork===0);
   assert.ok(r.strikeStart.time<r.handExit.time);
   return [spin(r.strikeStart),spin(r.handExit)];
 };
 const zero=trial({});
 assert.deepEqual(trial({preSide:0,preTwist:0,preTop:0}),zero);
 const releases=[];
 for(const [axis,key] of [['top','preTop'],['side','preSide'],['twist','preTwist']]){
   const result=[];
   for(const rate of [-300,300]){
     const extra={[key]:rate};
     assert.equal(replayName('cut',{...base,...extra}),null);
     assert.notEqual(controlKey({...base,...extra}),controlKey(base));
     const [start,end]=trial(extra);
     assert.ok(Math.abs(start[axis]-rate)<2,axis+' '+start[axis]);
     result.push(end[axis]);
   }
   assert.ok(Math.abs(result[1]-result[0])>1);
   releases.push([axis,...result.map(Math.round)]);
 }
 console.log(host,ball,'Cut release rpm with −300 and +300 rpm on each axis',releases);
}
