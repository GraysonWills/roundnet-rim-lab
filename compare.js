// Bounded comparison of exact net returns. Never feed a requested RPM to the solver.
import {serveSetup,profile,direction,vars} from './approach.js';
import {solve,kinematics,assess} from './movement.js';
import {spin} from './studio-inputs.js';
import {analyzeLoads} from './body-loads.js';

export function alternatives(c){
 const id=c.serve,dir=c.hand==='L'?-1:1;
 const sign=id==='reverse'?-1:1;
 const base={...c,...vars,target:'net',across:0};
 const stance=id==='dooley'?['same']:['classic','square','rp','power','same'];
 const variants=stance.map(stance=>({...base,stance,trial:'Standard'}));
 // Expose each change in the results. The net-height check is applied after
 // the full contact solve, never by flattening the flight.
 const changed=id==='drop'?[{push:.95},{sweep:-.5},{rise:-.5}]:
   id==='push'?[{push:1.05},{rise:.5},{flex:2}]:
   [{sweep:-.5*sign},{snap:4*sign},{rise:.5,flex:1}];
 const plus=dir*sign;
 const preferred=id==='dooley'?'same':id==='push'?'power':id==='drop'?'square':'classic';
 for(const [i,v] of changed.entries())variants.push({...base,stance:preferred,...v,
    trial:Object.keys(v).map(key=>({push:'Pace',sweep:'Sweep',rise:'Lift',snap:'Turn',flex:'Curl'})[key]).join(' + ')});
 // Same-side rolling can widen the angle through placement as well as spin.
 for(const cm of id==='dooley'?[-12,-6,6,12]:[-9,9]){
   variants.push({...base,stance:preferred,across:cm*plus,trial:'Aim '+(cm*plus>0?'+':'')+cm*plus+' cm'});
 }
 if(id==='drop'){
   variants.push({...base,stance:'square',push:.90,rise:-.5,trial:'Soft + low'},
     {...base,stance:'classic',push:.90,trial:'Soft'});
 }else if(id==='push'){
   variants.push({...base,stance:'rp',push:1.05,sweep:.5,trial:'Pace + sweep'},
     {...base,stance:'square',push:1.05,trial:'Pace'});
 }else{
   for(const stance of id==='dooley'?['same']:['classic','power','rp']){
     variants.push({...base,stance,across:-6*plus,sweep:-.5*sign,trial:'Sweep + aim'},
       {...base,stance,across:-6*plus,snap:3*sign,trial:'Turn + aim'});
   }
 }
 return variants;
}

export function evaluate(c){
 const {s}=serveSetup(c);
 const r=solve(s,true);
 if(!r.handExit||!r.entry||!r.flight)return {reasons:['No net return']};
 const k=kinematics(s,r.q,r.entry?.time),a=analyzeLoads(s,r,k,profile(s)),fit=assess(s,r);
 const d=direction(r),w=spin(r.handExit),reasons=[];
 if(r.stats[2].peak||r.stats[3].peak)reasons.push('Rim or lip');
 if(fit.distance<100)reasons.push('Short toss');
 if(!a.valid||fit.error>2||fit.bend>90||a.reachMm>2)reasons.push('Reach or joint fit');
 if(d.peak>1.4)reasons.push('High return');
 if(r.flight.x<=.52)reasons.push('Short of set');
 if(Math.hypot(r.entry.x*1000-r.q.aim,r.entry.y*1000-r.q.across)>50)reasons.push('Target missed');
 // Track the actual foot trajectories instead of using only the contact pose.
 let fixed=true,clear=true;
 for(let t=-.09;t<Math.max(.55,r.entry.time)+.001;t+=.01){
   const p=k.at(t);
   for(const side of [p.left,p.right]){
     if(t<=r.entry.time&&side.toe[2]>1)fixed=false;
     for(const v of [side.toe,side.heel])if(v[2]<1&&Math.hypot(v[0],v[1])<=2600)clear=false;
   }
 }
 if(!fixed||!clear)reasons.push('Feet');
 const speed=r.handExit.speed,hand=c.hand==='L'?-1:1,kind=c.serve;
 const orient=hand*(kind==='reverse'?-1:1);
 const signed=(w.side-w.twist)*orient/800;
 const width=Math.abs(d.lateral)/Math.max(.5,d.range);
 let value;
 if(kind==='drop')value=-d.range/2-.3*d.peak;
 else if(kind==='push')value=d.speed/7-.4*d.peak-w.total/1400;
 else {
   if(signed<0)reasons.push('Other spin direction');
   value=.48*signed+.24*orient*d.turn/20+.23*d.speed/7+.16*width-.24*d.peak;
 }
 const cost=.15*Math.max(0,a.ground.traction-1)**2+.09*a.range+.07*a.demand+.35*Math.max(0,a.range-1)**2+.12*Math.max(0,a.demand-1)**2;
 if(!Number.isFinite(value-cost))reasons.push('Unresolved load');
 return {reasons,score:reasons.length?null:value-cost,speed,side:w.side,twist:w.twist,spin:w.total,
   bend:a.wristDeg,load:a.demand,traction:a.ground.traction,rangeRatio:a.range,reach:fit.error,elbow:fit.contact[fit.contact.striking].elbowAngle,
   lean:fit.contact.lean,rotation:a.turnDeg,pitch:r.q.pitch,yaw:r.q.yaw,exit:d,entry:[r.entry.x,r.entry.y]};
}
export function rank(rows,goal='balance'){
 function value(r){
   if(goal==='turn')return Math.abs(r.exit.turn);
   if(goal==='effort')return -Math.max(r.load,r.rangeRatio);
   if(goal==='pace')return r.exit.speed;
   if(goal==='short')return -r.exit.range;
   return r.score;
 }
 return rows.filter(row=>Number.isFinite(row.result.score)&&!row.result.reasons.length)
   .sort((a,b)=>value(b.result)-value(a.result)||a.index-b.index);
}
