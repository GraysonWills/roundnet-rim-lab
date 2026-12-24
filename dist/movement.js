// Millimeters, seconds, +X toward net, +Y player's left. Time zero begins
// shell integration. Nominal contact is 13 ms later, actual onset is measured.
import {properties,options,simulate} from './soft-physics.js';
import {recipe,locate,spin} from './studio-inputs.js';
import {strike} from './soft-geometry.js';
import {hit,toss} from './feed.js';
import {serveInput,serveState,modifyStroke} from './serve.js';
export {hit,toss,styles,defaults} from './feed.js';
const {abs,min,max,hypot,sqrt,exp}=Math;
const minus=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(x=>x*k),norm=a=>hypot(...a);
const clamp=(a,b=0,c=1)=>max(b,min(c,a));
// A piecewise-constant excitation delayed by a nominal conduction time.
// Closed form solution of da/dt=(excitation-a)/tau, rise 10 ms, decay 40 ms.
export const groups=[
 ['legs','Knee extensors',-225,-54],['hips','Hip extensors',-173,-34],
 ['core','Obliques',-131,-17],['shoulder','Shoulder rotators',-98,-8],
 ['elbow','Elbow extensors',-78,0],['wrist','Wrist & fingers',-56,3]
];
export function drive(s,t){
 const d=(t-hit)*1000,activation={},command={};
 for(const [key,,on,off] of groups){
   const shift=key==='wrist'?s.snap:0;
   const a=on+shift,b=off+shift,dt=d-s.delay;
   const effort=({wrist:s.brush,core:s.turn,hips:(s.turn+s.power)/2})[key]??s.power;
   command[key]=d>=a&&d<b?effort/100:0;
   activation[key]=effort/100*(1-exp(-max(0,min(dt,b)-a)/10))*exp(-max(0,dt-b)/40);
 }
 return {command,activation};
}
// Keep the demonstrated service-line strike when entering Full body. Scale
// its components by the change in modeled activation from the reference.
function driveFactors(s){
 const now=drive(s,hit).activation,seq=drive(s,hit-.072).activation;
 return {arm:(.18*seq.legs+.17*seq.hips+.37*now.shoulder+.28*now.elbow)*sqrt(s.height/180),
   hand:.8*now.wrist+.2*now.elbow,wrist:now.wrist,body:now.core};
}
function serviceStroke(s){
 const args=[s.serveKind,s.host,s.ballId||s.host,s.hand,s.angle,{withLip:s.lip,clean:s.clean}];
 const q=modifyStroke(serveInput(...args),s.variation);
 const reference=serveState(...args),ref=driveFactors(reference),edit=driveFactors(s);
 const {center,at}=toss(s,q),{pos,vel}=at(0);
 const relative=id=>edit[id]/ref[id];
 const shot={...q,speed:q.speed*relative('arm'),body:q.body*relative('body'),
   brush:q.brush*relative('hand'),side:q.side*relative('hand'),
   twist:q.twist*relative('wrist'),flick:q.flick*relative('wrist'),
   height:pos[2],start:pos[0],lateral:pos[1],intercept:center,incoming:vel,
   distance:-center[0],aim:s.aim*10,across:s.across*10};
 // Hold the arm swing relative to the moving shoulder. Only add the change
 // in translation from the original stance, whose speed is already in q.
 // Use a centered derivative, mm / ms = m/s. Keep the same nominal hand
 // intercept. For non-standard limb lengths assume equal angular speeds.
 const natural=reference.stance||(s.serveKind==='dooley'?'same':'classic');
 if((s.stance&&s.stance!==natural)||s.height!==180||s.armSpan&&s.armSpan!==s.height){
   function velocity(state){
     const rig=kinematics(state,shot);
     const point=t=>{const p=rig.at(t);return p[p.striking].shoulder};
     return mul(minus(point(hit+.005),point(hit-.005)),.1);
   }
   const own=velocity(s),standard=velocity({...s,stance:natural,height:180,armSpan:180});
   const ratio=clamp((s.armSpan||s.height)/s.height,.95,1.05);
   const arm=minus(strike(shot,properties(shot).R).pose(hit).velocity,standard);
   shot.carrier=minus(own,standard).map((v,i)=>v+arm[i]*(ratio-1)*1800/(2*606));
 }
 return shot;
}
export function needsAim(s){
 if(!s.serveKind)return true;
 const ref=serveState(s.serveKind,s.host,s.ballId||s.host,s.hand,s.angle,{clean:s.clean});
 return s.aim!==ref.aim||s.across!==0||!!s.retarget;
}
export function prepare(s){
 if(s.serveKind)return serviceStroke(s);
 // The set determines net and rail geometry. Carry the selected ball into
 // both the toss calculation and the subsequent shell/contact model.
 const base=recipe(s.shot,options(s.host,s.ballId??s.host)),a=drive(s,hit).activation;
 const seq=drive(s,hit-.072).activation;
 const size=s.height/180,rally=s.style==='rally',roll=s.style==='roll';
 const arm=(.18*seq.legs+.17*seq.hips+.37*a.shoulder+.28*a.elbow)*sqrt(size);
 const hand=.8*a.wrist+.2*a.elbow;
 const feed=toss(s,base),{pos,vel}=feed.at(0);
 return {...base,hand:s.hand,touch:s.touch,curl:s.touch==='palm'?0:9,
   flick:s.touch==='palm'?0:6*a.wrist,body:a.core*(roll?4.7:3.4),
   speed:base.speed*arm*1.29,brush:base.brush*hand*1.16,side:base.side*hand*1.16,
   twist:base.twist*a.wrist*1.05,roll:rally?({cut:98,top:65,drop:65})[s.shot]??base.roll:base.roll,
   height:pos[2],start:pos[0],lateral:pos[1],intercept:feed.center,incoming:vel,
   distance:-feed.center[0],offset:0,placement:'target',aim:s.aim*10,across:s.across*10,
   withLip:s.lip,angle:s.angle};
}
export function solve(s,record=true){
 const q=prepare(s);
 return simulate(needsAim(s)?locate(q):q,record);
}

export {chain} from './body-pose.js';
import {bodyPose} from './body-pose.js';
export function kinematics(s,q,netTime){
 const R=properties(q).R;
 return bodyPose(netTime?{...s,netTime}:s,q,{feed:toss(s,q),hand:strike(q,R),hit,drive,R});
}

export function assess(s,r){
 const k=kinematics(s,r.q,r.entry?.time),a=r.strikeStart,b=r.handExit;
 const release=k.at(k.feed.start),contact=k.at(a?.time??hit);
 let error=s.style==='rally'?0:release.tossError,bend=0;
 for(let j=0;j<=10;j++){
   const p=k.at((a?.time??hit)+j*((b?.time??hit)-(a?.time??hit))/10);
   error=max(error,p.left.legError,p.right.legError,p.reachError);bend=max(bend,p.wristBend);
 }
 const distance=a?norm(minus([a.x*1000,a.y*1000,a.z*1000],k.feed.release)):0;
 const warnings=[];
 if(error>2)warnings.push('Reach is short by '+Math.ceil(error/10)+' cm. Move contact closer or adjust its height. The ball solve assumes the requested hand path.');
 if(bend>90)warnings.push('The hand bends over 90° from the forearm. Try changing height or spin.');
 if(s.style!=='rally'&&distance<100)warnings.push('Less than 10 cm from toss to strike. Add toss travel.');
 if(!r.entry)warnings.push('No net contact. Try a higher strike or move the aim toward center.');
 if(!r.flight)warnings.push('No clean flight to landing was resolved.');
 if(r.handClear!=null&&r.handClear<0)warnings.push('Hand passes below the net plane. Raise contact.');
 return {contact,error,bend,distance,warnings,valid:!warnings.length};
}
// Correct hand inputs using isolated contact trials near the current palm
// orientation. Only score and return complete, independently re-aimed shots.
export function plan(s,base,goal,progress=()=>{}){
 const score=r=>Math.hypot((r.handExit.speed-goal.speed)/1.5,(spin(r.handExit).total-goal.spin)/160);
 let best={s,r:base},loss=assess(s,base).valid?score(base):Infinity;
 let candidate={...s},current=base.handExit,tests=0;
 if(!current)throw Error('Pick a swing with hand contact before finding a match.');
 const original=score(base);
 for(let j=0;j<4;j++){
   progress('Testing hand motion '+(j+1)+' of 4…');
   const speed=goal.speed/current.speed,twist=goal.spin/max(50,spin(current).total);
   const adjust=(key,f,minValue)=>candidate[key]=Math.round(clamp(candidate[key]*clamp(f,.63,1.42),minValue,100));
   adjust('power',speed**.93,35);adjust('turn',speed**.56,0);adjust('brush',twist**.8,0);
   const q={...prepare(candidate),pitch:base.q.pitch,yaw:base.q.yaw,probe:true,shortProbe:true};
   const trial=simulate(q,false);tests++;
   if(!trial.handExit)break;
   current=trial.handExit;
 }
 const variants=[candidate];
 if(goal.low){
   const aims=s.aim>-9?[-21,s.aim-11]:[max(-28,s.aim-10),s.aim+11];
   if(aims[0]===s.aim)aims[0]=-22;
   for(const aim of aims)variants.push({...candidate,aim});
 }
 const rank=r=>score(r)+(goal.low?r.flight.apex/1.5:0);
 if(Number.isFinite(loss))loss=rank(base);
 for(const [i,v] of variants.entries()){
   progress('Checking the full flight '+(i+1)+' of '+variants.length+'…');
   const r=solve(v);
   tests++;
   if(r.handExit&&assess(v,r).valid&&rank(r)<loss){best={s:v,r};loss=rank(r)}
 }
 return {...best,tests,original,matched:best.r!==base,valid:Number.isFinite(loss)};
}

// Translate the ball-on-hand wrench from the ball center to a joint:
// M_joint = M_center + (center - joint) × F. These are external moments.
export function reactionAt(f,p){
 if(!f?.reaction)return null;
 const [fx,fy,fz,mx,my,mz]=f.reaction;
 const moments={force:hypot(fx,fy,fz)};
 for(const name of ['wrist','elbow','shoulder']){
   const [x,y,z]=minus([f.x,f.y,f.z],mul(p[p.striking][name],.001));
   moments[name]=hypot(mx+y*fz-z*fy,my+z*fx-x*fz,mz+x*fy-y*fx);
 }
 return moments;
}
