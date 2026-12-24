// One contract for the player, the editor, and offline technique comparisons.
import {serveState,sliders} from './serve.js';
import {prepare,needsAim} from './movement.js';

export const names={cut:'Cut',reverse:'Reverse cut',drop:'Drop',push:'Push',dooley:'Dooley roll'};
export const stances={classic:'Opposite step',square:'Square · either hand',rp:'RP · staggered',power:'Power',same:'Same side'};
export const build={
 height:['Height',150,205,180,' cm'],spanDelta:['Arm span vs. height',-7,7,0,' cm'],
 mass:['Body mass',45,120,75,' kg'],mobility:['Motion range',80,120,100,'%'],
 capacity:['Moment capacity',80,120,100,'%']
};
export const vars={push:1,sweep:0,rise:0,snap:0,flex:0};
export const natural=id=>id==='dooley'?'same':'classic';
export const usualTarget=id=>['dooley','push'].includes(id)?'net':'edge';
export const profile=s=>({mass:s.mass??75,flex:(s.mobility??100)/100,strength:(s.capacity??100)/100});
export function readBuild(params){
 return Object.fromEntries(Object.entries(build).map(([id,[,lo,hi,value]])=>{
   const v=Number(params.get(id));
   return [id,params.has(id)&&Number.isInteger(v)&&v>=lo&&v<=hi?v:value];
 }));
}
export function addBuild(s,values){
 for(const [id,[,,,value]] of Object.entries(build))s[id]=values[id]??value;
 s.armSpan=s.height+s.spanDelta;
 return s;
}
export function aimChanges(s){
 return !!s.clean&&(s.stance!==natural(s.serveKind)||s.height!==180||s.spanDelta!==0||
   sliders.some(([id])=>(s.variation?.[id]??vars[id])!==vars[id]));
}
export function serveSetup(c){
 const {set,hand,serve,angle,ballId,lipOn}=c;
 const clean=(c.target??usualTarget(serve))==='net';
 const s=addBuild(serveState(serve,set,ballId||set,hand,angle,{withLip:lipOn,clean}),c);
 s.clean=clean;
 s.stance=serve==='dooley'?'same':c.stance||natural(serve);
 s.across=c.across||0;
 s.variation=Object.fromEntries(sliders.map(([id])=>[id,c[id]??vars[id]]));
 s.retarget=aimChanges(s);
 return {s,q:prepare(s),aim:needsAim(s)};
}
export function lead(p){
 return p.planted==='both'?p[p.striking]:p[p.planted||(p.striking==='right'?'left':'right')];
}
// Across-net deflection measured in the incoming horizontal frame. Lateral
// placement from a straight shot is reported separately from spin-induced turn.
export function direction(r){
 const a=r.entry,b=r.endState;
 if(!a||!b||!r.flight)return {};
 const d=180/Math.PI;
 const heading=(x,y)=>Math.atan2(y,x)*d;
 return {turn:heading(a.vx*b.vx+a.vy*b.vy,a.vx*b.vy-a.vy*b.vx),
   pitch:heading(Math.hypot(b.vx,b.vy),b.vz),lateral:r.flight.y,range:r.flight.range,
   peak:r.flight.apex,speed:Math.hypot(b.vx,b.vy,b.vz)};
}
