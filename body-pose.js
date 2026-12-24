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

// The toe is the pivot during heel lift. A later recovery step has a
// separate toe-off and landing. The opposite shoe remains on the floor.
function support(line,size,b,t,rally,roll){
 const rear=b===-1;
 const side=rally?254:roll?318:207;
 const step=rear&&roll?ease(t,.037,.335):0;
 const pivot=rear?pulse(t,-.115,.035,.062,.24):0;
 const elevation=step?98*sin(PI*step):0;
 const angle=(rear?(-20+28*step+14*pivot):9)*D,rock=12*D*pivot;
 const f=[cos(angle),sin(angle),0],lat=[-f[1],f[0],0];
 const toe=add([-line,0,0],[(rear?(roll?-378:-302):-32)+274*step,
   212+b*side+246*step,elevation],size);
 const axis=add(mul(f,cos(rock)),Z,-sin(rock));
 const up=add(mul(Z,cos(rock)),f,sin(rock));
 const heel=add(toe,axis,-280*size);
 const ankle=add(add(heel,axis,72*size),up,75*size);
 return {ankle,heel,toe,axis,up,lat,grounded:elevation<.001};
}

export function bodyPose(s,q,{feed,hand,hit,drive,R}){
 const size=s.height/180,sign=s.hand==='R'?1:-1,roll=s.style==='roll',rally=s.style==='rally';
 // Leave space in front of the shoulder for a downward, across-body
 // brush. Keep the strike location fixed in court coordinates.
 const sweep=!rally&&q.roll>110&&q.roll<145;
 const clearance=sweep?clamp((107-s.contact)/20,.35,1):0;
 const line=rally?1030:2630+112*size*clearance,striking=sign===1?'right':'left';
 const mirror=v=>[v[0],sign*v[1],v[2]];
 const scale=a=>mul(a,size);
 const dims={upper:329*size,fore:277*size,thigh:445*size,shin:434*size};
 const preHand=hand.pose(0),postHand=hand.pose(.058);
 const fingerAt=t=>mirror(hand.pose(t).u);
 // Keep the humeral bend plane independent of high-speed wrist flick.
 // The elbow follows the nominal swing with a slower palm-direction cue.
 const contactAxis=unit(add(fingerAt(hit-.009),fingerAt(hit+.009)));
 const lateralShift=70*size*clearance+(q.roll<0?145:q.roll>55?(rally?-265:roll?-138:-182):0)*size;
 const lowering=(rally?118:roll?55:(q.roll<60?124:85))*size*clamp((1080-s.contact*10)/290, .35,1);
 let anchor,windup,followThrough;
 function at(t){
   const d=t-hit,load=pulse(d,-.38,-.17,-.15,.06),plant=pulse(d,-.185,.013,.055,.34);
   const reach=pulse(d,-.153,.012,.103,.36);
   const step=roll?ease(d,.032,.305):0;
   const {activation,command}=drive(s,t);
   const driveTurn=q.body*(roll?.255:.215);
   // Pelvis leads the thorax. Both rotate into contact, then decelerate.
   const settle=ease(d,.162,.53);
   const pelvis=driveTurn*.68*(ease(d,-.252,.091)-.683-.24*settle);
   const yaw=driveTurn*(ease(d,-.183,.144)-.593-.36*settle)-10*D*clearance*(1-settle);
   const lean=((rally?61:28)+(rally?13:9)*plant+4*load+
     clamp((rally?310:930)-s.contact*10,-220,240)*.052-(rally?12:8)*settle)*D;
   const bank=(-.083*plant-(roll?.29*reach:0)+.045*settle);
   const axis=[sin(lean),sin(bank)*cos(lean),cos(bank)*cos(lean)];
   const left=[0,cos(bank),-sin(bank)],front=cross(left,axis);
   const across=turn(left,axis,yaw),facing=cross(across,axis);
   const transfer=pulse(d,-.247,.018,.095,.52);
   const driveUp=pulse(d,-.102,.076,.155,.53)*s.power/100;
   const hip=add([-line,0,0],scale([-(roll?382:348)+136*transfer+36*step,
     (roll?148:195)+54*transfer+51*step,
     (rally?608:818)-51*load+32*driveUp+(rally?116:20)*settle]));
   hip[1]+=lateralShift;
   hip[2]-=lowering*(.35+.65*plant);
   const chest=add(hip,axis,501*size),neck=add(chest,axis,61*size);
   const head=add(neck,unit(add(axis,[.40,0,.86])),126*size);
   const look=unit(sub(mirror(feed.at(min(t,hit)).pos),head));
   const gaze=unit(mix([1,-.18,-.34],look,.51*(1-ease(d,.02,.16))));
   const nose=add(head,gaze,102*size);
   const p={hip,chest,neck,head,nose,activation,command,height:s.height*10,
     striking,showHand:false,lean:acos(clamp(axis[2],-1,1))/D,rotation:sign*yaw/D,
     pelvicRotation:sign*pelvis/D,bank:sign*bank/D,spineBow:clamp(lean/.92)*.038,
     spineTwist:sign*(pelvis-yaw),chestFront:mirror(facing),chestLeft:mul(mirror(across),sign)};
   const handTime=t<0?.022*Math.tanh(t/.022):min(.058,t);
   const raw=t===0?preHand:t>=.058?postHand:hand.pose(handTime);
   const [u,v,w]=[raw.u,raw.v,raw.w].map(mirror);
   const pad=add(mul(u,-59),w,23);
   const during=pulse(t,-.143,0,.058,.301);
   const relax=1-pulse(t,-.12,0,.058,.196);
   for(const b of [-1,1]){
     const active=b===-1;
     const joint=add(hip,[-sin(pelvis),cos(pelvis),0],b*94*size);
     const {ankle,heel,toe,axis:footAxis,grounded}=support(line,size,b,d,rally,roll);
     for(const foot of [ankle,heel,toe])foot[1]+=lateralShift;
     const leg=chain(ankle,joint,add(footAxis,[.28,b*.14,0]),dims.shin,dims.thigh,148);
     const protract=(active?-15+43*reach:20-41*reach);
     const lift=active?(-7*load+12*ease(d,0,.144)):7*reach;
     const shoulder=add(add(add(chest,across,b*size*191),facing,size*protract),axis,size*lift);
     let goal,pole;
     if(active){
       const target=add(mul(mirror(raw.center),1000),pad);
       const back=add(shoulder,scale([114,-284,roll?181:101]));
       const finish=add(shoulder,scale([316,303,roll?77:18]));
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
       const balance=add(shoulder,scale([64-218*plant,328+91*reach,(roll?-113:-147)-73*settle]));
       const follow=max(0,t-feed.start);
       const target=add(release,mirror(feed.path[0].vel),1000*follow*Math.exp(-follow/.04));
       goal=rally?balance:mix(target,balance,ease(follow,0,min(.207,-feed.start+.005)));
       pole=[-.82,.94,-.88];
     }
     const arm=chain(shoulder,goal,pole,dims.upper,dims.fore,150);
     const wrist=arm.end,elbow=arm.mid;
     const neutral=unit(sub(wrist,elbow)),supportLift=rally?1:ease(t-feed.start,0,.14);
     const otherU=unit(mix([.88,-.42,.16],neutral,supportLift)),otherW=normal(mix([0,0,-1],[-.7,.3,-.4],supportLift),otherU);
     // In the canonical right-hand frame the tossing hand is the left.
     const frame=active?wristFrame(u,v,w,elbow,wrist,shoulder,relax,t<0?windup:t>.058?followThrough:null):
       {u:otherU,w:otherW,v:cross(otherU,otherW),radialAxis:normal(cross(otherU,otherW),neutral)};
     const wristOffset=add(mul(frame.u,-59),frame.w,23);
     const palm={center:mul(mirror(sub(wrist,wristOffset)),.001),
       u:mirror(frame.u),v:mirror(frame.v),w:mirror(frame.w),sign:-b*sign};
     if(active){
       if(t===0)windup=frame.grip;
       if(t===.058)followThrough=frame.grip;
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
 at(hit);at(0);at(.058);
 return {feed,at};
}
