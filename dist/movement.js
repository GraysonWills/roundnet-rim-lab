// Millimeters, seconds, +X toward net, +Y player's left. Time zero begins
// shell integration. Nominal contact is 13 ms later, actual onset is measured.
import {properties,options,simulate} from './soft-physics.js';
import {recipe,locate,spin} from './studio-inputs.js';
import {strike} from './soft-geometry.js';
const {abs,min,max,hypot,sin,cos,sqrt,PI,exp}=Math,deg=PI/180;
export const hit=.013;
const plus=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),minus=(a,b)=>plus(a,b,-1);
const mul=(a,k)=>a.map(x=>x*k),norm=a=>hypot(...a),unit=a=>mul(a,1/(norm(a)||1));
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const clamp=(a,b=0,c=1)=>max(b,min(c,a)),mix=(a,b,t)=>plus(a,minus(b,a),t);
function ease(t,a,b){const u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
export const styles={
 low:{name:'Low toss',apex:8,contact:78,reach:39,turn:84,power:71,brush:98,aim:-21},
 high:{name:'High toss',apex:64,contact:105,reach:39,turn:65,power:71,brush:82,aim:-21},
 roll:{name:'Dooley roll',apex:23,contact:83,reach:37,turn:94,power:66,brush:95,aim:-18},
 rally:{name:'Low rally',apex:8,contact:31,reach:61,turn:48,power:59,brush:66,aim:14}
};
export function defaults(style='low'){
 const {name,...s}=styles[style];
 return {style,host:'P',shot:'cut',hand:'R',touch:'palm',phase:'down',height:180,delay:20,snap:0,
   angle:17,lip:true,across:0,travel:20,...s};
}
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
export function prepare(s){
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
export const solve=(s,record=true)=>simulate(locate(prepare(s)),record);

// Two-link inverse kinematics. The pole sets the bend plane. An unreachable
// endpoint is projected onto the reach sphere and its residual is reported.
export function chain(a,goal,pole,l1,l2,limit){
 const direction=unit(minus(goal,a)),distance=norm(minus(goal,a));
 const d=clamp(distance,sqrt(l1*l1+l2*l2+2*l1*l2*cos(limit*deg)),l1+l2-.01);
 const along=(l1*l1-l2*l2+d*d)/(2*d);
 const bend=unit(plus(pole,direction,-dot(pole,direction)));
 return {end:plus(a,direction,d),mid:plus(plus(a,direction,along),bend,sqrt(max(0,l1*l1-along*along))),
    error:abs(distance-d),angle:Math.acos(clamp((d*d-l1*l1-l2*l2)/(2*l1*l2),-1,1))/deg};
}
export function kinematics(s,q){
 const feed=toss(s,q),size=s.height/180,sign=s.hand==='R'?1:-1;
 const roll=s.style==='roll',rally=s.style==='rally',line=rally?1030:2630;
 const hand=strike(q,properties(q).R),striking=sign===1?'right':'left';
 const scale=a=>mul(a,size),side=(v,k)=>mul(v,k*size);
 function at(t){
   const d=t-hit,load=ease(d,-.38,-.14)-ease(d,-.14,.1);
   const rollIn=roll?ease(d,-.27,-.018)-ease(d,.06,.37):0;
   const plant=ease(d,-.15,.02)-ease(d,.04,.30);
   const swing=ease(d,-.2,.14),a=drive(s,t);
   const trunk=q.body*.22*(swing-.637),pelvis=trunk*.56;
   const lean=((rally?67:32)+(rally?9:6)*plant+load*4+clamp((rally?310:930)-s.contact*10,-190,240)*.055)*deg;
   const bank=(roll?-.45*rollIn:-.09*plant),co=cos(lean),si=sin(lean);
   const axis=[si,sin(bank)*co,cos(bank)*co],lat=[0,cos(bank),-sin(bank)];
   const forward=[co,-si*sin(bank),-si*cos(bank)];
   const across=plus(mul(lat,cos(trunk)),forward,-sin(trunk));
   const hip=[-line+size*(-309+100*plant),size*(roll?264:228),
     size*((rally?600:808)-38*load+24*s.power/100*ease(d,-.09,.045))];
   const chest=plus(hip,axis,501*size),neck=plus(chest,axis,61*size);
   const head=plus(neck,unit(plus(axis,[.40,0,.86])),126*size);
   const nose=plus(head,unit([1,-.40,-.38-(rally?.48:0)]),102*size);
   const p={hip,chest,neck,head,nose,activation:a.activation,command:a.command,height:s.height*10,
     striking,showHand:false,lean:lean/deg,rotation:trunk/deg,bank:bank/deg};
   const raw=hand.pose(t<0?.032*Math.tanh(t/.032):min(t,.058)),palm={...raw};
   // Work in a right-hand frame until the last reflection.
   const reflect=v=>[v[0],sign*v[1],v[2]];
   const u=reflect(raw.u),w=reflect(raw.w),pad=plus(mul(u,-59),w,23);
   for(const b of [-1,1]){
     const active=b===-1;
     const joint=plus(hip,[-sin(pelvis),cos(pelvis),0],b*size*94);
     const shoulder=plus(chest,across,b*size*191);
     const kick=active?rollIn:0;
     const foot=[-line+size*((active?-405:-190)+180*kick),hip[1]+size*(b*200+311*kick),
       size*(75+342*kick)];
     const leg=chain(foot,joint,[1,b*.27,0],434*size,445*size,148);
     const ankle=foot,heel=plus(ankle,scale([-70,-b*11,-75]));
     const toe=plus(ankle,scale([190,b*31,-75-61*kick]));
     let goal,tip;
     if(active){
       const target=plus(mul(reflect(raw.center),1000),pad);
       const back=plus(shoulder,scale([-264,-293,-116]));
       const finish=plus(shoulder,scale([292,307,roll?314:116]));
       goal=mix(mix(back,target,ease(t,-.215,0)),finish,ease(t,.058,.30));
       if(!rally)goal=plus(goal,[140,-30,-110],size*sin(PI*ease(t,-.14,0)));
       tip=mul(u,179);
     }else{
       const release=plus(reflect(feed.at(min(t,feed.start)).pos),[-91,48,-properties(q).R*1000-35]);
       const balance=plus(shoulder,scale([120,405,roll?83:-181]));
       const follow=t-feed.start;
       const target=plus(release,reflect(feed.path[0].vel),1000*max(0,follow)*exp(-max(0,follow)/.04));
       goal=rally?balance:mix(target,balance,ease(follow,0,min(.205,-feed.start+.005)));
       tip=mix([158,-89,24],[117,114,-77],rally?1:ease(follow,0,.13));
     }
     // Bias the elbow toward a continuation of the fingers. At fixed
     // lengths only the bend plane is free, so retain a wrist-angle check.
     const pole=active?plus([-.95,b*1.34,-.32],u,-1.35):[-1,b,-.55];
     const arm=chain(shoulder,goal,pole,329*size,277*size,150);
     const wrist=arm.end,elbow=arm.mid;
     if(active){
       // Outside the solver contact window, relax the entire palm frame
       // toward the forearm while preserving the wrist attachment.
       const fore=unit(minus(wrist,elbow)),axis=unit(cross(u,fore));
       const angle=Math.acos(clamp(dot(fore,u),-1,1));
       const change=max(0,angle-42*deg)*(1-ease(t,-.115,0)+ease(t,.058,.22));
       const relax=v=>change?plus(plus(mul(v,cos(change)),cross(axis,v),sin(change)),axis,dot(axis,v)*(1-cos(change))):v;
       palm.center=mul(reflect(minus(wrist,relax(pad))),.001);
       for(const key of ['u','v','w'])palm[key]=reflect(relax(reflect(raw[key])));
       tip=relax(tip);
       p.reachError=arm.error;
       p.wristBend=(angle-change)/deg;
     }else p.tossError=arm.error;
     const limb={shoulder,elbow,wrist,hand:plus(wrist,tip),hip:joint,knee:leg.mid,ankle,toe,heel};
     p[active?striking:sign===1?'left':'right']={...Object.fromEntries(Object.entries(limb).map(([k,v])=>[k,reflect(v)])),
       kneeAngle:leg.angle,elbowAngle:arm.angle,legError:leg.error};
   }
   for(const k of ['hip','chest','neck','head','nose'])p[k]=reflect(p[k]);
   p.palm=palm;
   return p;
 }
 return {feed,at};
}

export function assess(s,r){
 const k=kinematics(s,r.q),a=r.strikeStart,b=r.handExit;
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
