// Articulated, right-hand reference rig in mm. +X faces the net, +Y is
// player left, +Z is up. Reflect polar vectors once, at the API boundary.
// Durations, lengths and stance widths are adjustable model assumptions.
import {articulate} from './hand-pads.js';
const {min,max,abs,sqrt,cos,sin,hypot,atan2,acos,asin,PI}=Math,D=PI/180;
const clamp=(x,a=0,b=1)=>max(a,min(b,x));
const add=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k);
const sub=(a,b)=>add(a,b,-1),mul=(a,k)=>a.map(v=>v*k);
const mix=(a,b,t)=>add(a,sub(b,a),t);
const norm=a=>hypot(...a),unit=(a,b=[1,0,0])=>norm(a)>1e-9?mul(a,1/norm(a)):b;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const along=(a,n)=>add(a,n,-dot(a,n));
const Z=[0,0,1],Y=[0,1,0];
const ease=(t,a,b)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
const pulse=(t,a,b,c,d)=>ease(t,a,b)-ease(t,c,d);
function turn(v,n,r){
 return add(add(mul(v,cos(r)),cross(n,v),sin(r)),n,dot(n,v)*(1-cos(r)));
}
function normal(v,axis){
 const n=along(v,axis);
 return unit(n,unit(along(abs(axis[2])>.8?Y:Z,axis)));
}

// The hinge is on the intersection circle of the two spheres. Clamp
// genuinely unreachable targets, including singular folded postures.
export function chain(a,goal,pole,l1,l2,limit){
 const travel=sub(goal,a),direction=unit(travel),distance=norm(travel);
 const d=clamp(distance,sqrt(l1*l1+l2*l2+2*l1*l2*cos(limit*D)),l1+l2-.01);
 const h=(l1*l1-l2*l2+d*d)/(2*d);
 const bend=normal(pole,direction);
 return {end:add(a,direction,d),mid:add(add(a,direction,h),bend,sqrt(max(0,l1*l1-h*h))),
   error:abs(distance-d),angle:acos(clamp((d*d-l1*l1-l2*l2)/(2*l1*l2),-1,1))/D};
}

// Rotate the hand about the wrist outside contact. During contact the
// prescribed palm drives the arm, including the exact pad orientation.
function wristFrame(u,v,w,elbow,wrist,shoulder,relax,boundary){
 const fore=unit(sub(wrist,elbow)),hinge=normal(sub(shoulder,elbow),fore),outside=cross(fore,hinge);
 let grip=boundary;
 if(!grip){
   const bend=acos(clamp(dot(fore,u),-1,1)),axis=unit(cross(u,fore),normal(w,u));
   const radial=turn(v,axis,bend);
   grip={bend,twist:atan2(dot(radial,outside),dot(radial,hinge)),
     x:dot(axis,hinge),y:dot(axis,outside)};
 }
 // Resolve pronation in the rotating forearm frame. Outside contact,
 // use the nearest endpoint as a single continuous angle branch. This
 // prevents the hand snapping through 180° as the elbow plane changes.
 const twist=grip.twist*(1-.76*relax);
 const radialAxis=turn(hinge,fore,twist);
 if(boundary){
   const axis=unit(add(mul(hinge,grip.x),outside,grip.y));
   const extend=a=>turn(a,axis,-grip.bend*(1-.86*relax));
   u=extend(fore);v=extend(radialAxis);w=cross(u,v);
 }
 return {u,v,w,radialAxis,grip,
   forearmRotation:twist/D,
   wristBend:acos(clamp(dot(u,fore),-1,1))/D,
   wristFlexion:atan2(dot(w,fore),dot(u,fore))/D,
   wristDeviation:asin(clamp(dot(v,fore),-1,1))/D};
}

// The right-handed reference has b=-1 on the striking side. Each shoe
// rotates about its toe. Only a roll releases its trailing foot for a
// recovery step, timed from the first contact with the net.
function support(line,size,b,t,rally,stance,recovery){
 const hitting=b===-1;
 const turn=pulse(t,-.157,.057,.135,.37);
 const plant=ease(t,-.355,-.17);
 let position,heading,lift;
 if(stance==='same'){
   position=hitting?[-19,-282,0]:[-378+312*recovery,251-105*recovery,142*sin(PI*recovery)];
   heading=hitting?-13+7*turn:28-23*turn-22*recovery;
   lift=hitting?0:29*turn+13*sin(PI*recovery);
 }else if(stance==='square'){
   position=[-92,b*263,0];
   heading=b*13+5*turn;
   lift=hitting?8*turn:0;
 }else if(stance==='power'){
   position=hitting?[-514,-163,0]:[-22,163,0];
   heading=hitting?-65+34*turn:-3+4*turn;
   lift=hitting?31*turn:0;
 }else if(stance==='rp'){
   position=hitting?[-202,-218,0]:[-33,218,0];
   heading=hitting?-23+19*turn:9;
   lift=hitting?16*turn:0;
 }else if(stance==='classic'){
   position=hitting?[-437,-246,0]:[-181+165*plant,95+163*plant,37*sin(PI*plant)];
   heading=hitting?-37+17*turn:12-9*plant;
   lift=hitting?22*turn:5*(1-plant);
 }else{
   position=[hitting?-302:-32,212+b*(rally?254:207),0];
   heading=hitting?-20:9;
   lift=0;
 }
 const angle=heading*D,rock=lift*D;
 const f=[cos(angle),sin(angle),0],toe=add([-line,0,0],position,size);
 const axis=add(mul(f,cos(rock)),Z,-sin(rock));
 const up=add(mul(Z,cos(rock)),f,sin(rock));
 const heel=add(toe,axis,-280*size);
 const ankle=add(add(heel,axis,72*size),up,75*size);
 return {ankle,heel,toe,axis,grounded:toe[2]<.001};
}

// Fit a single bend-plane cue to several samples of the prescribed
// strike. Only the elbow moves around the shoulder-to-wrist axis.
// Optimizing one frame in isolation can force a wrist flip at release.
function servePole(samples,dims,compact){
 const {upper,fore}=dims;
 const center=samples[2];
 const aim=unit(sub(center.goal,center.shoulder));
 const base=normal([-.72,-1,-.5],aim);
 let best=Infinity,anchor=base;
 for(let theta=-180;theta<180;theta+=4){
   const pole=turn(base,aim,theta*D);
   let cost=0,prev;
   for(const {goal,shoulder,u,v,w,weight} of samples){
     const {mid,end,angle}=chain(shoulder,goal,pole,upper,fore,150);
     const m=wristFrame(u,v,w,mid,end,shoulder,0);
     const [x,y,z]=mul(sub(mid,shoulder),329/upper);
     if(compact)cost+=compact*weight*((max(0,mid[0]-goal[0]+25)/21)**2+(max(0,z+50)/23)**2);
     cost+=weight*((max(0,m.wristBend-55)/12)**2+
       (max(0,abs(m.wristDeviation)-21)/8)**2+
       (max(0,abs(m.forearmRotation)-85)/12)**2+
       (max(0,y+5)/55)**2+(max(0,z-5)/50)**2+(max(0,-10-x)/125)**2+
       (max(0,angle-95)/20)**2+(max(0,15-angle)/10)**2+
       (prev==null?0:(max(0,abs(m.forearmRotation-prev)-26)/7)**2));
     if(cost>best)break;
     prev=m.forearmRotation;
   }
   if(cost<best){best=cost;anchor=pole}
 }
 return anchor;
}

// Interpolate direction keys rather than joint coordinates. Each link
// retains its anatomical length through the load and recovery arcs.
function direction(keys,t,slope){
 if(t<=keys[0][0])return keys[0][1];
 for(let i=1;i<keys.length;i++){
   const [b,v]=keys[i];
   if(t>b)continue;
   const [a,u]=keys[i-1],h=b-a,x=clamp((t-a)/h);
   const [pre,r]=keys[i-2]??[a,u],[post,s]=keys[i+1]??[b,v];
   const tangentA=i===1?(t>0?mul(slope,h):[0,0,0]):mul(sub(v,r),h/(b-pre));
   const tangentB=i===keys.length-1?(t<0?mul(slope,h):[0,0,0]):mul(sub(s,u),h/(post-a));
   const d=mix(u,v,x*x*(3-2*x));
   return unit(add(add(d,tangentA,x*(1-x)**2),tangentB,x*x*(x-1)));
 }
 return keys.at(-1)[1];
}

// After the ball leaves the fingers the solver's retreat is a contact
// exclusion device. Continue the arm from the release pose independently.
function armOutside(shoulder,t,prior,kind,dims){
 const key=(t,a,b)=>[t,unit(a),unit(b)];
 const reverse=kind==='reverse',drop=kind==='drop';
 const edge=[prior.t,prior.upper,prior.fore];
 // A compact push drives the palm forward from a bent elbow. On a roll
 // the elbow leads from the side and the arm wraps across the trunk.
 const keys=kind==='push'?t<0?[
   key(-.47,[.13,-.41,-.9],[.89,.32,.24]),
   key(-.28,[-.23,-.51,-.84],[.82,.18,.53]),
   key(-.116,[.2,-.64,-.78],[.83,.51,.19]),
   key(-.049,[.67,-.5,-.54],[.39,.85,-.41]),edge
 ]:[
   edge,key(.093,[.89,.04,-.47],[.97,.31,-.22]),
   key(.199,[.78,.24,-.58],[.98,.25,.14]),
   key(.38,[.4,-.11,-.86],[.9,.37,.1]),
   key(.62,[.18,-.23,-.978],[.53,.14,-.86])
 ]:kind==='dooley'?t<0?[
   key(-.47,[.29,-.44,-.82],[.91,.36,.11]),
   key(-.276,[-.19,-.92,-.21],[.87,.26,.49]),
   key(-.168,[.21,-.91,.24],[.82,.53,.17]),
   key(-.092,[.56,-.84,.08],[.69,.65,.39]),
   key(-.042,[.79,-.56,-.21],[.11,.95,-.29]),edge
 ]:[
   edge,key(.081,[.96,.32,-.36],[.48,.81,-.47]),
   key(.177,[.42,.86,-.29],[-.26,.94,.41]),
   key(.272,[.16,.99,-.03],[-.82,.28,.54]),
   key(.414,[.56,.31,-.71],[.67,.66,-.15]),
   key(.62,[.18,-.23,-.978],[.53,.14,-.86])
 ]:t<0?[
   key(-.47,[.33,-.37,-.92],[.87,.39,.24]),
   key(-.295,[-.18,-.95,-.26],[.57,-.1,.87]),
   key(-.165,[.35,-.94,.15],[.74,.55,.57]),
   key(-.112,[.70,-.72,-.06],reverse?[.68,-.2,.79]:[.24,.52,.84]),
   key(-.064,reverse?[.42,-.45,-.85]:[.87,-.43,-.25],reverse?[.56,-.74,.22]:[-.19,.53,.87]),
   key(-.032,reverse?[.23,-.25,-.95]:[.95,-.22,-.26],reverse?[.52,-.85,.07]:[-.40,.86,-.28]),
   edge
 ]:[
   edge,
   key(.075,reverse?[.89,.17,-.45]:[.80,.53,-.32],reverse?[.91,.34,-.17]:[.25,.91,drop?-.38:-.21]),
   key(.154,drop||reverse?[.76,.68,-.39]:[.16,.94,-.30],drop?[.33,.91,-.36]:reverse?[.22,.95,.11]:[-.58,.61,.68]),
   key(.251,drop?[.65,.42,-.57]:reverse?[.53,.76,-.29]:[.16,.98,.045],drop?[.55,.82,-.04]:reverse?[-.21,.78,.7]:[-.65,.27,.85]),
   key(.402,[.53,.22,-.85],[.83,.49,-.27]),
   key(.62,[.18,-.23,-.978],[.53,.14,-.86])
 ];
 const U=direction(keys.map(([time,v])=>[time,v]),t,prior.dU);
 const F=direction(keys.map(([time,,v])=>[time,v]),t,prior.dF);
 const angle=clamp(acos(clamp(dot(U,F),-1,1))/D,5,150);
 const mid=add(shoulder,U,dims.upper);
 const elbowDir=add(mul(U,cos(angle*D)),normal(F,U),sin(angle*D));
 return {mid,end:add(mid,elbowDir,dims.fore),angle,error:0};
}

export function bodyPose(s,q,{feed,hand,hit,drive,R}){
 const size=s.height/180,sign=s.hand==='R'?1:-1,rally=s.style==='rally';
 // Leave space in front of the shoulder for a downward, across-body
 // brush. Keep the strike location fixed in court coordinates.
 const kind=q.serveKind??s.serveKind??s.shot;
 const roll=!rally&&(s.style==='roll'||kind==='dooley');
 const toeOff=Number.isFinite(s.netTime)?max(.16,s.netTime+.016):.65;
 const serve=!rally&&(roll||['cut','reverse','drop','push'].includes(kind));
 const stance=rally?'rally':roll?'same':['square','power','same','rp'].includes(s.stance)?s.stance:serve?'classic':'neutral';
 const same=stance==='same',square=stance==='square',power=stance==='power',rp=stance==='rp';
 const reverse=kind==='reverse',drop=kind==='drop',push=kind==='push';
 const rise=clamp((s.contact-85)/20,-1,1);
 const sweep=!serve&&!rally&&q.roll>110&&q.roll<145;
 const clearance=sweep?clamp((107-s.contact)/20,.35,1):0;
 const line=rally?1030:2630+112*size*clearance,striking=sign===1?'right':'left';
 const mirror=v=>[v[0],sign*v[1],v[2]];
 const scale=a=>mul(a,size);
 const span=Number.isFinite(s.armSpan)?clamp(s.armSpan,s.height*.95,s.height*1.05):s.height;
 // Split the change in span between the two arms. Keep the original
 // hand surfaces and shoulder width so the contact geometry is stable.
 const armScale=size+(span-s.height)*5/(329+277);
 const short=max(0,(s.height-span)*5);
 const heightDelta=(s.height-180)*10;
 const dims={upper:329*armScale,fore:277*armScale,thigh:445*size,shin:434*size};
 const exit=serve?(drop?.040:.036):.058;
 const preHand=hand.pose(0),postHand=hand.pose(exit);
 const fingerAt=t=>mirror(hand.pose(t).u);
 // Keep the humeral bend plane independent of high-speed wrist flick.
 // The elbow follows the nominal swing with a slower palm-direction cue.
 const contactAxis=unit(add(fingerAt(hit-.009),fingerAt(hit+.009)));
 const lateralShift=serve?((reverse?515:drop?-87:-108)+(same?178:square?42:rp?15:0)+(roll?39:0))*size:
   70*size*clearance+(q.roll<0?145:q.roll>55?(rally?-265:-182):0)*size;
 const lowering=(rally?118:roll?55:(q.roll<60?124:85))*size*clamp((1080-s.contact*10)/290, .35,1);
 let anchor,windup,followThrough,startArm,endArm;
 function at(t,sample=false){
   const d=t-hit,load=pulse(d,-.38,-.17,-.15,.06),plant=pulse(d,-.185,serve?.062:.013,.091,.34);
   const reach=pulse(d,-.153,.021,.103,.36);
   const {activation,command}=drive(s,t);
   const driveTurn=q.body*.215;
   // Pelvis leads the thorax. Both rotate into contact, then decelerate.
   const settle=ease(d,.162,.53);
   const unwind=pulse(d,.064,.224,.265,.53);
   const coil=pulse(d,-.46,-.226,-.171,.018);
   const hipTurn=ease(d,-.232,.076);
   const pelvis=serve?((same?-10+34*hipTurn-5*coil-16*settle:
     square?-5+13*hipTurn-8*coil-8*settle:
     rp?-14+25*hipTurn-5*coil-11*settle:
     power?-43+56*hipTurn-6*coil-29*settle:
     -28+43*hipTurn-13*settle)+(drop||push?4:square?7:14)*unwind)*D:driveTurn*.68*(ease(d,-.252,.091)-.683-.24*settle);
   const turnAmount=q.serveKind?(drop?64:push?51:roll?87:74):clamp(44+q.body*10,40,83);
   const yaw=serve?(-47+turnAmount*ease(d,-.144,.168)-21*settle+(drop||push?6:22)*unwind+
     (same?13+14*settle-12*coil:square?14*(1-unwind)-6*coil:power?-14*coil-4:rp?7*(1-unwind)-5*coil:0)+
     (push?9*(1-unwind):0))*D:
     driveTurn*(ease(d,-.183,.144)-.593-.36*settle)-10*D*clearance*(1-settle);
   const carry=1-ease(t,feed.start,feed.start+.155);
   const lean=serve?(22+(14-8*rise+(reverse?5:0))*plant+8*load+(reverse?8:4)*carry-5*settle-17*unwind)*D:((rally?61:28)+(rally?13:9)*plant+4*load+
     clamp((rally?310:930)-s.contact*10,-220,240)*.052-(rally?12:8)*settle)*D;
   const sideLean=pulse(d,-.222,.096,.134,.407);
   const bank=serve?-(reverse?.23:roll?.29:same?.21:.135)*(same?sideLean:reach)+(roll?.105*unwind:0)-
     (reverse?(same?.27:square?.076:rp?.042:0)*carry:0):-.083*plant+.045*settle;
   const axis=[sin(lean),sin(bank)*cos(lean),cos(bank)*cos(lean)];
   const left=[0,cos(bank),-sin(bank)],front=cross(left,axis);
   const across=turn(left,axis,yaw),facing=cross(across,axis);
   // Keep horizontal drive and knee extension going through contact.
   // A common end time at impact forces a sudden stop in the torso.
   const transfer=serve?pulse(d,-.277,.12,.14,.52):pulse(d,-.247,.018,.095,.52);
   const driveUp=(serve?pulse(d,-.009,.14,.195,.53):pulse(d,-.102,.076,.155,.53))*s.power/100;
   const legLoad=pulse(d,-.38,-.17,-.053,.149);
   const stride=pulse(d,-.314,.138,.165,.52);
   const recovery=roll?ease(t,toeOff,toeOff+.279):0;
   const hip=serve?add([-line,0,0],scale([-435+129*transfer+84*settle+(32+26*rise+(reverse?14:0))*plant,
     -52+99*(same?stride:transfer)-9*settle-(reverse?94:0)*carry,
     818-27*legLoad-((reverse?31:19)-51*rise)*plant+24*driveUp+19*settle-
       ((reverse?29:-8)+clamp(-rise)*110)*carry])):
     add([-line,0,0],scale([-348+136*transfer,
     195+54*transfer,
     (rally?608:818)-51*load+32*driveUp+(rally?116:20)*settle]));
   // Shift the pelvis toward the actual lead leg. The feet are independent
   // anchors and never follow this weight shift across the service line.
   const shift=same?[-10+(reverse?12:roll?-34:-33)*transfer,64-233*stride-(reverse?120*carry:0),-8*legLoad+16*driveUp-(reverse?52*carry:0)]:
     square?[47-(reverse?56:93)*transfer,41-86*transfer,-16*legLoad-10*plant-(reverse?46*carry:0)]:
     rp?[16-(reverse?20:38)*transfer,23-42*transfer,-5*load+3*driveUp-(reverse?18*carry:0)]:
     power?[-55+50*transfer,-17+22*transfer,-39*legLoad+6*driveUp-18*carry]:null;
   if(shift)for(let i=0;i<3;i++)hip[i]+=size*shift[i];
   if(serve){
     hip[0]+=short*plant*.8;
     hip[2]-=short*(1.12*carry+.37*plant)+(reverse?size*52*plant:0);
     // The contact height is a court coordinate. A taller athlete needs
     // extra knee flexion to deliver the same toss. A shorter one stands up.
     hip[2]-=heightDelta*(heightDelta>0?.53*carry+.37*plant:(roll?.32:.19)*plant);
     if(roll){
       hip[0]+=size*64*recovery;
       hip[1]-=size*(103*sin(PI*recovery)+56*recovery);
     }
   }
   hip[1]+=lateralShift;
   if(!serve)hip[2]-=lowering*(.35+.65*plant);
   const feet=[-1,1].map(b=>support(line,size,b,d,rally,stance,recovery));
   const hips=[-sin(pelvis),cos(pelvis),0];
   for(const [i,shoe] of feet.entries()){
     for(const foot of [shoe.ankle,shoe.heel,shoe.toe])foot[1]+=lateralShift;
     // A higher pelvis would pop the knee straight near the end of a
     // wide follow-through. Limit both hips together, with a 10° reserve.
     const offset=sub(add(hip,hips,(2*i-1)*94*size),shoe.ankle);
     const reach2=dims.thigh**2+dims.shin**2+2*dims.thigh*dims.shin*cos(10*D);
     const ceiling=shoe.ankle[2]+sqrt(max(0,reach2-offset[0]**2-offset[1]**2));
     const overlap=max(0,12-abs(hip[2]-ceiling));
     hip[2]=min(hip[2],ceiling)-overlap*overlap/48;
   }
   const chest=add(hip,axis,501*size),neck=add(chest,axis,61*size);
   const head=add(neck,unit(add(axis,[.40,0,.86])),126*size);
   const look=unit(sub(mirror(feed.at(min(t,hit)).pos),head));
   const gaze=unit(mix([1,-.18,-.34],look,.51*(1-ease(d,.02,.16))));
   const nose=add(head,gaze,102*size);
   const p={hip,chest,neck,head,nose,activation,command,height:s.height*10,
     striking,stance,armSpan:span,planted:square?'both':same?striking:sign===1?'left':'right',
     showHand:false,lean:acos(clamp(axis[2],-1,1))/D,rotation:sign*yaw/D,
     pelvicRotation:sign*pelvis/D,bank:sign*bank/D,spineBow:clamp(lean/.92)*.038,
     spineTwist:sign*(pelvis-yaw),chestFront:mirror(facing),chestLeft:mul(mirror(across),sign)};
   const handTime=t<0?.022*Math.tanh(t/.022):min(exit,t);
   const raw=t===0?preHand:t>=exit?postHand:hand.pose(handTime);
   const [u,v,w]=[raw.u,raw.v,raw.w].map(mirror);
   const pad=add(mul(u,-59),w,23);
   const during=pulse(t,-.143,0,.058,.301);
   const relax=1-pulse(t,-.12,0,exit,.196);
   for(const b of [-1,1]){
     const active=b===-1;
     const joint=add(hip,hips,b*94*size);
     const {ankle,heel,toe,axis:footAxis,grounded}=feet[active?0:1];
     const leg=chain(ankle,joint,add(footAxis,[.28,b*.14,0]),dims.shin,dims.thigh,148);
     const protract=(active?-15+43*reach:20-41*reach);
     const lift=active?(-7*load+12*ease(d,0,.144)):7*reach-(serve?74*carry:0);
     const shoulder=add(add(add(chest,across,b*size*191),facing,size*protract),axis,size*lift);
     let goal,pole;
     if(active&&serve){
       goal=add(mul(mirror(raw.center),1000),pad);
       if(sample)return {goal,shoulder,u,v,w};
       pole=anchor;
     }else if(active){
       const target=add(mul(mirror(raw.center),1000),pad);
       const back=add(shoulder,scale([114,-284,101]));
       const finish=add(shoulder,scale([316,303,18]));
       const recover=add(shoulder,scale([235,-105,-423]));
       const rest=mix(back,mix(finish,recover,ease(d,.26,.582)),ease(d,-.06,.044));
       goal=mix(rest,target,during);
       // Track the lateral side of the same elbow. Strong wrist rotation
       // must not flip the elbow through the torso or spin the humerus.
       const aim=unit(sub(goal,shoulder));
       const outside=normal([-.78,-1.34,-.45+.53*pulse(t,-.42,-.21,-.112,-.042)],aim);
       const aligned=along(mul(contactAxis,-1),aim);
       pole=add(outside,aligned,.93*during);
       if(!anchor){
         let best=Infinity;
         for(let theta=-180;theta<180;theta+=4){
           const bias=turn(outside,aim,theta*D);
           const {mid,end,angle}=chain(shoulder,goal,bias,dims.upper,dims.fore,150);
           const m=wristFrame(u,v,w,mid,end,shoulder,0);
           const [x,y,z]=sub(mid,shoulder).map(v=>v/size);
           const cost=(max(0,m.wristBend-55)/13)**2+
             (max(0,abs(m.wristDeviation)-20)/(6+clearance))**2+
             (max(0,abs(m.forearmRotation)-80)/9)**2+
             (max(0,y+20)/50)**2+(max(0,z-50)/70)**2+
             clearance*(((z+132)/45)**2+((x-240)/40)**2)+
             .4*(angle/130)**2+.35*(theta/120)**2;
           if(cost<best){best=cost;anchor=bias}
         }
       }
       pole=mix(outside,anchor,pulse(t,-.121,-.025,.035,.183));
     }else{
       const release=add(mirror(feed.at(min(t,feed.start)).pos),[-91,48,-R*1000-35]);
       const balance=serve?
         add(shoulder,scale([52-157*plant-96*unwind,238+123*reach-94*unwind,
           -195-98*settle+136*unwind+(roll?226*reach:0)])):
         add(shoulder,scale([64-218*plant,328+91*reach,-147-73*settle]));
       const follow=max(0,t-feed.start);
       const target=add(release,mirror(feed.path[0].vel),1000*follow*Math.exp(-follow/.04));
       goal=rally?balance:mix(target,balance,ease(follow,0,min(.207,-feed.start+.005)));
       pole=[-.82,.94,-.88];
     }
     const outsideArm=active&&serve&&(t<0||t>exit);
     const arm=outsideArm?armOutside(shoulder,t,t<0?startArm:endArm,roll?'dooley':kind,dims):
       chain(shoulder,goal,pole,dims.upper,dims.fore,150);
     const wrist=arm.end,elbow=arm.mid;
     const neutral=unit(sub(wrist,elbow)),supportLift=rally?1:ease(t-feed.start,0,.14);
     const otherU=unit(mix([.88,-.42,.16],neutral,supportLift)),otherW=normal(mix([0,0,-1],[-.7,.3,-.4],supportLift),otherU);
     // In the canonical right-hand frame the tossing hand is the left.
     let boundary=t<0?windup:t>exit?followThrough:null;
     if(outsideArm){
       const edge=t<0?startArm:endArm,dt=t-edge.t;
       // A short Hermite tail matches angular rate at the hand-off.
       const span=dt*max(0,1-abs(dt)/.009)**2;
       boundary=Object.fromEntries(Object.keys(boundary).map(k=>[k,boundary[k]+span*edge.dGrip[k]]));
     }
     const frame=active?wristFrame(u,v,w,elbow,wrist,shoulder,relax,boundary):
       {u:otherU,w:otherW,v:cross(otherU,otherW),radialAxis:normal(cross(otherU,otherW),neutral)};
     const wristOffset=add(mul(frame.u,-59),frame.w,23);
     const palm={center:mul(mirror(sub(wrist,wristOffset)),.001),
       u:mirror(frame.u),v:mirror(frame.v),w:mirror(frame.w),sign:-b*sign};
     if(active){
       if(t===0)windup=frame.grip;
       if(t===exit)followThrough=frame.grip;
       p.palm={...raw,...palm};
       if(!raw.bones&&relax>0)p.palm.bones=articulate('palm',relax*.29,0);
       p.reachError=arm.error;
       for(const k of ['wristBend','wristFlexion','wristDeviation','forearmRotation'])p[k]=frame[k];
     }else{
       p.freePalm={...palm,bones:articulate('palm',.33-.2*supportLift,0)};
       p.tossError=arm.error;
     }
     const limb={shoulder,elbow,wrist,hand:add(wrist,frame.u,179),hip:joint,knee:leg.mid,ankle,toe,heel,
       radialAxis:frame.radialAxis};
     p[active?striking:sign===1?'left':'right']={...Object.fromEntries(Object.entries(limb).map(([k,v])=>[k,mirror(v)])),
       kneeAngle:leg.angle,elbowAngle:arm.angle,legError:leg.error,grounded};
   }
   for(const k of ['hip','chest','neck','head','nose'])p[k]=mirror(p[k]);
   return p;
 }
 // Establish the contact-plane solution and both exact boundary poses
 // before random-access scrubbing. No previous frame is required.
 if(serve){
   // At a steep brush angle an elbow held low forces the wrist to fold
   // back. Let that elbow rise as the striking hand rolls over the ball.
   const lowElbow=roll?1-ease(q.roll,125,145):Number(push||stance!=='classic');
   anchor=servePole([0,.008,hit,.018,.023,.028,exit].map((t,i)=>({...at(t,true),weight:[.25,.52,1,.95,.82,.68,.25][i]})),dims,lowElbow);
   const sampleArm=t=>{
     const {shoulder,elbow,wrist}=at(t)[striking];
     const {u,v,w}=at(t,true);
     const grip=wristFrame(u,v,w,mirror(elbow),mirror(wrist),mirror(shoulder),0).grip;
     return {t,upper:unit(mirror(sub(elbow,shoulder))),fore:unit(mirror(sub(wrist,elbow))),grip};
   };
   const snapshot=t=>{
     const step=t===0?.0001:-.0001,a=sampleArm(t),b=sampleArm(t+step);
     return {...a,dU:mul(sub(b.upper,a.upper),1/step),dF:mul(sub(b.fore,a.fore),1/step),
       dGrip:Object.fromEntries(Object.keys(a.grip).map(k=>[k,(b.grip[k]-a.grip[k])/step]))};
   };
   startArm=snapshot(0);endArm=snapshot(exit);
 }else{at(hit);at(0);at(exit)}
 return {feed,at};
}
