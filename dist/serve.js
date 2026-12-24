// A repeatable service-line experiment. Only the initial pose and hand motion
// are stored. The shell solver computes every spin, force and contact event.
import {defaults,toss} from './feed.js';
import {options} from './soft-physics.js';
import {recipe} from './studio-inputs.js';

const strokes={
 // The pad offset starts contact high on the palm. Positive curl and flick
 // bring the digits around the moving ball as the forearm rotates.
 cut:{speed:7,brush:4,side:-4,twist:32,roll:110,body:2.5,curl:5,flick:5,pad:22},
 reverse:{speed:7,brush:1,side:4,twist:-32,roll:-60,body:2.5,curl:5,flick:5,pad:22},
 drop:{speed:3,brush:0,side:-.2,twist:0,roll:120,body:1,curl:0,flick:0,pad:0}
};

// Initial [pitch,yaw] in degrees, fitted with locate() once per ball and
// striking hand. The aim solver accounts for the toss, shell and air model.
// Keep these angles fixed when varying the lip, net, or user inputs.
const aim={
 cut:{
   P:{R:[8.232940,15.263951],L:[8.231881,15.259280]},
   T:{R:[8.282747,15.442739],L:[8.282336,15.442784]}
 },
 reverse:{
   P:{R:[-3.051150,-11.794750],L:[-3.037267,-11.797666]},
   T:{R:[-2.827054,-12.862132],L:[-2.833942,-12.847724]}
 },
 drop:{
   P:{R:[-17.625287,3.402464],L:[-17.625492,3.402770]},
   T:{R:[-17.301336,3.195882],L:[-17.299655,3.196088]}
 }
};

export function serveState(kind='cut',host='P',ballId=host,hand='R',angle=17,extras={}){
 if(!Object.hasOwn(strokes,kind))throw Error('Choose cut, reverse or drop.');
 return {...defaults('low'),serveKind:kind,shot:kind,host,ballId:ballId||host,hand,
   angle,lip:extras.withLip!==false,touch:'palm',apex:12,contact:85,reach:35,
   travel:20,phase:'down',aim:kind==='drop'?-10:36,across:0,
   ...(kind==='drop'?{turn:34,power:31,brush:4}:{})};
}

export function serveInput(kind='cut',host='P',ballId=host,hand='R',angle=17,extras={}){
 const s=serveState(kind,host,ballId,hand,angle,extras);
 const base=recipe(kind,options(host,s.ballId));
 const feed=toss(s,base),{pos,vel}=feed.at(0);
 const [pitch,yaw]=aim[kind][s.ballId][hand];
 return {...base,...strokes[kind],pitch,yaw,serveKind:kind,hand,touch:s.touch,
   angle,withLip:s.lip,height:pos[2],start:pos[0],lateral:pos[1],
   intercept:feed.center,incoming:vel,distance:-feed.center[0],offset:0,
   placement:'target',aim:s.aim*10,across:s.across*10};
}

// Multipliers and offsets are applied before contact. The same values can
// travel to Full body and back without baking in an exit spin.
export const sliders=[
 ['push','Forward speed','speed',.75,1.25],
 ['sweep','Side brush','side',-4,4],
 ['rise','Upward brush','brush',-4,4],
 ['snap','Wrist turn','twist',-32,32],
 ['flex','Finger curl speed','flick',-5,5]
];
export function modifyStroke(base,changes={}){
 const q={...base};
 for(const [id,,key,min,max] of sliders){
   const v=changes[id];
   if(Number.isFinite(v)&&v>=min&&v<=max)q[key]=id==='push'?q[key]*v:q[key]+v;
 }
 return q;
}
