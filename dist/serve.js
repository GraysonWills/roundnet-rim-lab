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
 drop:{speed:3,brush:0,side:-.2,twist:0,roll:120,body:1,curl:0,flick:0,pad:0},
 // A broad forward palm hit. The small brushes counter the incoming toss.
 push:{speed:6,brush:-1,side:-1,twist:2,roll:108,body:1.5,curl:2,flick:1,pad:2},
 // A low, same-side roll with the hand brushing up and across the ball.
 dooley:{speed:6.5,brush:5.5,side:-4,twist:38,roll:145,body:3,curl:6,flick:7,pad:22}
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
 },
 push:{
   P:{R:[3.068297,3.695913],L:[3.068233,3.694979]},
   T:{R:[2.860919,3.509069],L:[2.860620,3.508539]}
 },
 dooley:{
   P:{R:[19.667914,13.953144],L:[19.666481,13.950833]},
   T:{R:[20.211625,14.577868],L:[20.209354,14.589955]}
 }
};

// At the original cut speed even a central strike can compress the mesh
// long enough to catch the outgoing rim. Change the forward hand speed and
// refit the initial palm angles. No controller runs during the flight.
const cleanSpeed={cut:3.2,reverse:3.6,drop:3.3,push:4.5,dooley:3};
const cleanAim={
 cut:{
   P:{R:[4.724958,23.338971],L:[4.715909,23.332578]},
   T:{R:[5.331192,23.500583],L:[5.331206,23.500973]}
 },
 reverse:{
   P:{R:[-12.320955,-17.021939],L:[-12.320726,-17.019476]},
   T:{R:[-11.799647,-17.966220],L:[-11.799601,-17.965277]}
 },
 drop:{
   P:{R:[-16.292291,3.449991],L:[-16.292303,3.450541]},
   T:{R:[-15.939816,3.139220],L:[-15.937837,3.139007]}
 },
 push:{
   P:{R:[-2.760682,3.565176],L:[-2.760679,3.565431]},
   T:{R:[-2.735879,3.441524],L:[-2.736524,3.441000]}
 },
 dooley:{
   P:{R:[13.182309,23.013085],L:[13.178123,23.037966]},
   T:{R:[15.141319,23.324533],L:[15.149388,23.328114]}
 }
};

export function serveState(kind='cut',host='P',ballId=host,hand='R',angle=17,extras={}){
 if(!Object.hasOwn(strokes,kind))throw Error('Choose cut, reverse, drop, push or dooley.');
 const roll=kind==='dooley',push=kind==='push',clean=extras.clean??(push||roll);
 const shot=push?'flat':roll?'cut':kind;
 return {...defaults(roll?'roll':'low'),serveKind:kind,shot,clean,host,ballId:ballId||host,hand,
   angle,lip:extras.withLip!==false,touch:'palm',apex:12,contact:85,reach:35,
   travel:20,phase:'down',aim:clean?10:kind==='drop'?-10:36,across:0,
   ...(roll?{stance:'same'}:{}),
   ...(push?{turn:60,power:54,brush:18}:{}),
   ...(kind==='drop'?{turn:34,power:31,brush:4}:{})};
}

export function serveInput(kind='cut',host='P',ballId=host,hand='R',angle=17,extras={}){
 const s=serveState(kind,host,ballId,hand,angle,extras);
 const base=recipe(s.shot,options(host,s.ballId));
 const feed=toss(s,base),{pos,vel}=feed.at(0);
 const [pitch,yaw]=(s.clean?cleanAim:aim)[kind][s.ballId][hand];
 const speed=s.clean?cleanSpeed[kind]:strokes[kind].speed;
 return {...base,...strokes[kind],speed,pitch,yaw,serveKind:kind,hand,touch:s.touch,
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
 ['flex','Finger curl speed','flick',-7,5]
];
export function modifyStroke(base,changes={}){
 const q={...base};
 for(const [id,,key,min,max] of sliders){
   const v=changes[id];
   if(Number.isFinite(v)&&v>=min&&v<=max)q[key]=id==='push'?q[key]*v:q[key]+v;
 }
 return q;
}
