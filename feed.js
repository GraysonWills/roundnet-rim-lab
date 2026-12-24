// The service-line demo and full-body editor share one toss reference.
import {properties} from './soft-physics.js';
const {min,max,hypot,PI,abs,sqrt}=Math;
export const hit=.013;
const plus=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),minus=(a,b)=>plus(a,b,-1);
const mul=(a,k)=>a.map(x=>x*k),norm=a=>hypot(...a);
const clamp=(a,b=0,c=1)=>max(b,min(c,a)),mix=(a,b,t)=>plus(a,minus(b,a),t);
export const styles={
 low:{name:'Low toss',apex:8,contact:78,reach:39,turn:84,power:71,brush:98,aim:-21},
 high:{name:'High toss',apex:64,contact:105,reach:39,turn:65,power:71,brush:82,aim:-21},
 roll:{name:'Dooley-inspired roll',apex:23,contact:83,reach:37,turn:94,power:66,brush:95,aim:-18},
 rally:{name:'Low rally',apex:8,contact:31,reach:61,turn:48,power:59,brush:66,aim:14}
};
export function defaults(style='low'){
 const {name,...s}=styles[style];
 return {style,host:'P',shot:'cut',hand:'R',touch:'palm',phase:'down',height:180,delay:20,snap:0,
   angle:17,lip:true,across:0,travel:20,...s};
}
// Shoot from a chosen apex with gravity and quadratic drag. Backtrack to
// release, then solve the horizontal speed for the requested displacement.
export function toss(s,q){
 const {R,mass}=properties(q),k=.5*1.225*PI*R*R*q.cd/mass,sign=s.hand==='L'?-1:1;
 const rally=s.style==='rally',center=[-(rally?1030:2630)+s.reach*10,0,s.contact*10];
 const span=s.travel*.01,rise=s.apex*.01,offset=s.phase==='up'?rise*.88:min(.045,rise*.55);
 function leg(speed,end,dir,save){
   const samples=[],h=dir*.001;
   let u=speed,w=0,x=0,z=0,t=0;
   for(let j=0;j<1500;j++){
     if(save)samples.push({t,x,z,u,w});
     const g=k*hypot(u,w);
     const U=u-.5*h*g*u,W=w-.5*h*(g*w+9.81),G=k*hypot(U,W);
     const f=z+h*W<=-end?clamp((-end-z)/(h*W)):1;
     x+=h*f*U;z+=h*f*W;u-=h*f*G*U;w-=h*f*(9.81+G*W);t+=h*f;
     if(f<1)break;
   }
   if(save)samples.push({t,x,z,u,w});
   return {t,x,samples};
 }
 let path,apexTime;
 if(rally){
   const v=[-1.1,0,-1.05],samples=[];
   let pos=center.slice(),vel=v.slice();
   for(let i=0;i<=175;i++){
     samples.push({t:hit-i*.001,pos,vel});
     const acc=plus(mul(vel,-k*norm(vel)),[0,0,-9.81]);
     pos=plus(plus(pos,vel,-1),acc,.0005);vel=plus(vel,acc,-.001);
   }
   path=samples.reverse();
 }else{
   const dir=s.phase==='down'?1:-1;
   let lo=0,hi=25;
   for(let j=0;j<23;j++){
     const v=(lo+hi)/2;
     if(leg(v,rise-offset,dir).x-leg(v,rise,-1).x<span)lo=v;else hi=v;
   }
   if(hi>8)throw Error('Try less horizontal travel for a rising strike, or a higher toss.');
   const up=leg(hi,rise,-1,true),end=leg(hi,rise-offset,dir,true);
   const points=up.samples.reverse().filter(p=>p.t<min(0,end.t)-1e-8);
   if(dir>0)points.push(...end.samples);else points.push(end.samples.at(-1));
   apexTime=hit-end.t;
   path=points.map(p=>({t:p.t+apexTime,pos:plus(center,[.8*(p.x-end.x),-.6*sign*(p.x-end.x),p.z+rise-offset],1000),
     vel:[.8*p.u,-.6*sign*p.u,p.w]}));
 }
 function at(t){
   if(t<path[0].t&&!rally){
     // The non-striking hand carries the ball before release. Accelerate
     // smoothly to the solved release velocity in the final 90 ms.
     const first=path[0],dt=max(-.09,t-first.t);
     return {pos:plus(first.pos,first.vel,1000*dt*(1+dt/.18)),vel:mul(first.vel,1+dt/.09)};
   }
   let a=0,b=path.length-1;
   while(b-a>1){const m=(a+b)>>1;if(path[m].t<=t)a=m;else b=m}
   const u=path[a],v=path[b],f=clamp((t-u.t)/(v.t-u.t));
   return {pos:mix(u.pos,v.pos,f),vel:mix(u.vel,v.vel,f)};
 }
 return {at,path,center,apexTime,start:path[0].t,release:path[0].pos};
}
