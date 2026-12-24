// Check that retaining a smaller replay for the ghost doesn't change any
// physical result. Compare on the same engine without hardware timing limits.
import assert from 'node:assert/strict';
import {simulate,options,matchingWall,compounds} from './dist/soft-physics.js';
import {locate,recipe,lowHit,comparison} from './dist/studio-inputs.js';

const stroke=(kind,set,ball=set)=>recipe(kind,options(set,ball));
const custom={...stroke('reverse','P','T'),twist:-29,netCount:35,cordDiameter:2.2,
 netMaterial:'polyester',netRadius:435,temperature:24,angle:12,lip:'asa',
 pressure:2.6,compound:'rubber',...compounds.rubber};
custom.wall=matchingWall(custom);
const requests=[
 {...stroke('cut','P'),speed:7.3,brush:4.2,twist:31,angle:22},
 {...lowHit(stroke('cut','T')),across:70,hand:'L'},
 custom,
 {...lowHit(stroke('cut','T','P')),placement:'manual',pitch:11,yaw:6,offset:-90,
   grip:.95,angle:27,pips:false,base:'grass'}
];
// Display stress is only evaluated for full recordings. The ghost and
// displayed model must still agree on all contacts, timing and trajectory.
function physics({frames,faces,units,peakStress,...values}){return values}
let samples=0;
for(const request of requests){
 const q={...locate(request),withLip:false};
 const full=simulate(q),ghost=simulate(q,'path');
 assert(full.handExit&&full.entry&&full.netSpot&&full.flight);
 assert(full.handExit.time<full.entry.time&&full.stats[1].impulse>0);
 assert(full.peakStress>0&&full.peakDent>0&&full.frames.length>0);
 assert.deepEqual(physics(ghost),physics(full));
 assert.deepEqual(comparison(ghost),comparison(full));
 assert(!ghost.faces&&!ghost.units);
 assert.equal(ghost.peakStress,null);
 for(const frame of ghost.frames)assert.deepEqual(Object.keys(frame).sort(),['time','x','y','z']);
 samples+=ghost.frames.length;
}

// Simulate transfer from a warm worker, change the ball and net, and then
// return to the initial shot. All deformation fields must survive reuse.
const first=locate(requests[0]),shot=simulate(first);
const transfer=shot.frames.flatMap(f=>[f.xyz.buffer,f.net.buffer,f.press.buffer,f.stress.buffer]);
assert(transfer.every(buffer=>buffer.byteLength>0));
const sent=structuredClone(shot,{transfer});
assert(transfer.every(buffer=>buffer.byteLength===0));
assert(sent.stats[3].peak>0);
simulate({...custom,probe:true},false);
const repeat=simulate(locate(requests[0]));
assert.deepEqual(repeat,sent);
console.log('Exact control samples',samples,'across four pairings. Exact repeated deformation frames',repeat.frames.length);
