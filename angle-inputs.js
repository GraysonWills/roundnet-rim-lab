import {options,matchingWall,compounds} from './soft-physics.js';
export const strokes=[4.3,6,8],brushes=[-.5,.5,1.5],materials=['pvc','rubber','tpe'];
export function stroke(host,compound,speed,brush,angle){
 const q={...options(host),compound,...compounds[compound],speed,brush,height:340,
   start:[18,-26,-90][strokes.indexOf(speed)],angle:angle==='bare'?17:Number(angle),withLip:angle!=='bare'};
 return {...q,wall:matchingWall(q)};
}
export function assess(r){
 const [hand,net,rim,lip]=r.stats;
 if(r.clearance<=0)return 'hand clearance';
 if(hand.end===null||net.start===null||net.start<=hand.end||net.start>=Math.min(rim.start??Infinity,lip.start??Infinity))return 'invalid';
 if(!r.latest||r.range===null)return 'no flight';
 if(!r.q.withLip)return 'bare';
 if(lip.start===null)return 'miss';
 return r.flight.range<=1?'short':r.flight.range>8.5?'out':'in';
}
