// Reduced-order dynamic model, SI units throughout. Shared, explicitly
// hypothetical stiffness, inertia and loss values. No fit/strength prediction.
import {layout,patch,parts,rpm} from './grip.js';
import {balls} from './ball-specs.js';
import {surfaces} from './sections.js';
import {mounts} from './mounts.js';
import {air} from './air.js';
const g=9.81, H=.2032, L=.4572, m=.085, pi=Math.PI, d2r=pi/180;
const v=(x=0,y=0,z=0)=>[x,y,z], add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const mul=(a,f)=>[a[0]*f,a[1]*f,a[2]*f];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>Math.sqrt(dot(a,a));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>mul(a,1/Math.max(norm(a),1e-12));
const zero=v(), hz=v(0,0,1);
const spinVel=(w,r)=>cross(w,r);
const rotate=(w,r)=>add(r,cross(w,r)); // small frame rotations
export const bases={
 hard:{name:'Firm floor',k:400000,c:88,mu:.60,loss:.16},
 grass:{name:'Yielding turf',k:27000,c:115,mu:.75,loss:.32}
};
export const trials={
 roll:{x:.30,vx:6.5,vz:-.55,spin:1},
 edge:{x:.34,vx:5.5,vz:-3.5,spin:.5},
 line:{x:.35,vx:14,vz:-3,spin:1},
 high:{x:.05,vx:5,vz:-4.6,spin:.25},
 drop:{x:0,vx:0,vz:0,spin:0}
};
export function feetOf(host){
 const r=host==='P'?.445:.478;
 return Array.from({length:5},(_,j)=>{
   const a=d2r*((host==='P'?18:36)+72*j);
   return v(r*Math.cos(a),r*Math.sin(a),0)
 });
}
export function deck(angle,host='T'){
 // R02 meridian with 2 mm entry and exit rounds, tilted about the actual pivot.
 const a=(angle-12)*d2r,c=Math.cos(a),s=Math.sin(a),b=Math.tan(12*d2r)/.088;
 const pivot=(mounts[host].radius+17)/1000,pts=[];
 function point(x,z){pts.push([pivot+(x-.009)*c-(z+.015)*s,-.013+(x-.009)*s+(z+.015)*c])}
 function fillet(xc){
   let x=xc;
   for(let i=0;i<10;i++)x=xc-.002*b*x/Math.hypot(1,b*x);
   return [x,b*x*x/2-.002/Math.hypot(1,b*x),pi/2+Math.atan(b*x)]
 }
 const [q0,z0,a0]=fillet(.002),[q1,z1,a1]=fillet(.086);
 for(let j=0;j<10;j++){const u=pi+(a0-pi)*j/10;point(.002+.002*Math.cos(u),z0+.002*Math.sin(u))}
 for(let j=0;j<65;j++){const x=q0+(q1-q0)*j/64;point(x,b*x*x/2)}
 for(let j=0;j<=10;j++){const u=a1*(1-j/10);point(.086+.002*Math.cos(u),z1+.002*Math.sin(u))}
 return pts;
}
function nearest(p,points){
 const r=Math.hypot(p[0],p[1]);
 let best=Infinity,bx,bz;
 for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],dx=points[i][0]-x,dz=points[i][1]-z;
   const t=Math.min(1,Math.max(0,((r-x)*dx+(p[2]-z)*dz)/(dx*dx+dz*dz||1)));
   const d=(r-x-t*dx)**2+(p[2]-z-t*dz)**2;
   if(d<best){best=d;bx=x+t*dx;bz=z+t*dz}
 }
 return [Math.sqrt(best),v(bx*p[0]/r,bx*p[1]/r,bz)]
}
// R02 sealed-ball compressibility and compliant backing in series.
function spring(R,pressure,support){
 const table=[],volume=4*pi*R**3/3;
 for(let i=0;i<=600;i++){
   const D=i/10000;let lo=0,hi=Math.min(D,R);
   for(let j=0;j<18;j++){
     const d=(hi+lo)/2;
     const cap=pi*d*d*(R-d/3);
     const p=(101325+pressure)*(1-.7*cap/volume)**(-1.4)-101325;
     if(p*pi*d*(2*R-d)+1500*d>support*(D-d))hi=d;else lo=d;
   }
   table.push(support*(D-(hi+lo)/2));
 }
 return d=>{
   const u=Math.min(600,d*10000),i=Math.min(599,Math.floor(u));
   return table[i]+(u-i)*(table[i+1]-table[i]);
 };
}
const cached=new Map();
function stiffness(R,p,k){
 const key=[R,p,k].join('/');
 if(!cached.has(key))cached.set(key,spring(R,p,k));
 return cached.get(key)
}
// The steeper Premier entries have a narrow peak as the contact moves
// from the rounded toe onto the deck during a 14 m/s line drive.
export function timeStep(trial,host,angle){
 if(trial==='line'&&host==='P'&&angle>=27)return .000025/8;
 return ['line','roll','six','ten'].includes(trial)?.000025:.00005;
}
export function run(o={}){
 const {host='P',angle=17,withLip=true,trial='roll',base='hard',drag=true,dt=timeStep(trial,host,angle),
   netScale=1,loss=.1515,frameMass=2.6,legK=64000,pressure=2750,addon=.17,record=true,audit=false}=o;
 const ground=bases[base],shot=o.shot||trials[trial];
 const {pips=true,grip=1,spinRatio=shot.spin,phase=0}=o;
 if(!Number.isFinite(grip)||grip<0||!Number.isFinite(spinRatio))throw new Error('Invalid grip or spin');
 const ballId=o.ballId||host,grid=layout(ballId);
 const stages=Object.fromEntries(parts.map(k=>[k,{duration:0,near:0,maxPips:0,
   shear:0,normal:0,angular:0,slipWork:0,slide:0,peakMu:0,peakSlip:0,peakTime:0}]));
 let exit=null,worstLimit=0;
 const R=balls[ballId].diameter/2000,I=2*m*R*R/3;
 const lip=deck(angle,host),hard=stiffness(R,pressure,18000),floor=stiffness(R,pressure,ground.k);
 // The asymmetric P05 pad stations also shift the transverse center.
 const {addonX,clampX,clampY,clampZ,clampMass:nominal}=mounts[host];
 const extra=withLip?addon:0,clampMass=withLip?(o.clampMass??nominal):0,M=frameMass+extra+clampMass;
 const cm=v((extra*addonX+clampMass*clampX)/M,clampMass*clampY/M,.139+clampMass*(clampZ-.139)/M);
 const dz2=clampMass*(clampZ-cm[2])**2+(frameMass+extra)*(.139-cm[2])**2;
 const dy2=clampMass*(clampY-cm[1])**2+(frameMass+extra)*cm[1]**2;
 const dx2=frameMass*cm[0]**2+extra*(addonX-cm[0])**2+clampMass*(clampX-cm[0])**2;
 const Ix=frameMass*.112+dz2+dy2,Iy=frameMass*.112+dz2+dx2,Iz=2*frameMass*.112+dx2+dy2;
 const feet=feetOf(host),footArms=feet.map(p=>sub(p,cm));
 const ks=1/(1/legK+1/ground.k),rr=dot(feet[0],feet[0]);
 const preload=feet.map(p=>M*g/5*(1+2*(cm[0]*p[0]+cm[1]*p[1])/rr));
 const isDrop=trial==='drop', lead=isDrop?0:.032;
 const b=v(shot.x-shot.vx*lead,0,isDrop?1.5+R:H+R-shot.vz*lead-.5*g*lead**2);
 const vel=v(shot.vx,0,shot.vz+g*lead),omega=v(0,spinRatio*shot.vx/R,0);
 const incomingRpm=omega[1]*rpm;
 const disp=v(),rot=v(),move=v(),turn=v();
 const initial=mul(vel,m),J=v(),initialEnergy=m*g*b[2]+.5*m*dot(vel,vel)+.5*I*dot(omega,omega);
 // Verify the moment balance in the same small-angle model. The angular
 // impulse of external forces about the floor origin must match the total
 // change in spin and orbital angular momentum.
 const axes=[Ix,Iy,Iz];
 const angular=()=>add(add(mul(cross(b,vel),m),mul(omega,I)),
    add(mul(cross(add(cm,disp),move),M),turn.map((w,i)=>w*axes[i])));
 const expected=angular();
 let worstAngular=0;
 const events={},last={},peak={net:0,rim:0,lip:0,floor:0,feet:0,deflect:0,tilt:0,drift:0,slip:0,penetration:0,peakEach:[...preload]};
 const frames=[],peakAt={net:0,rim:0,lip:0,floor:0,feet:0,each:[0,0,0,0,0]},impulse={net:v(),rim:v(),lip:v(),floor:v()};
 let spin=phase,apex=-1,apexAt=0,landing=null,bounce=null,lipRolling=0,lipTime=0,under=Infinity;
 let nearEdge=false,peakGroundRatio=0,minFoot=Infinity,worstMomentum=0,firstLandingEnergy=null;
 const aero=drag?.5*1.225*.47*pi*R*R:0,wind=[0,0,0];
 for(let step=0;step<=2/dt;step++){
   const t=step*dt;
   const loads={net:0,rim:0,lip:0,floor:0},reactions=[],shears=[],directions={net:zero,rim:zero,lip:zero,floor:zero};
   const f=add(v(0,0,-m*g),mul(vel,-aero*norm(vel))),moment=v();
   if(drag&&o.magnus){
     air(wind,.5*1.225*pi*R*R, R,0,o.magnus,vel[0],vel[1],vel[2],omega[0],omega[1],omega[2]);
     for(let i=0;i<3;i++)f[i]+=wind[i];
   }
   const frame=v(0,0,-M*g),torque=v();
   let sag=0;
   const ext=add(f,frame);
   const origin=add(cm,disp);
   const externalMoment=audit?add(cross(b,f),cross(origin,frame)):null;
   const local=sub(add(cm,rotate(mul(rot,-1),sub(b,origin))),v(0,0,H));
   const r=Math.hypot(local[0],local[1]);
   let snapshot=record&&step%Math.max(1,Math.round((r<.68||b[2]<R+.01?.00025:.002)/dt))===0;
   // Keep exact peaks in the replay even between the regular saved frames.
   const detail=record?{}:null;
   function transmit(name,normal,depth,elastic,damping,fric,atGround=false){
     const n=unit(normal),arm=mul(n,-(R-(name==='net'?0:Math.min(depth*.8,.8*R))));
     const lever=sub(add(b,arm),origin);
     const dv=sub(add(vel,spinVel(omega,arm)),atGround?zero:add(move,cross(turn,lever)));
     const vn=dot(n,dv),fn=Math.max(0,elastic*(1-damping*vn));
     if(!fn)return;
     const slip=sub(dv,mul(n,vn)),speed=norm(slip);
     // Estimate the compressed footprint separately from the total motion
     // of the net or the backing. The macro spring retains its normal law.
     const support=atGround?ground.k:18000;
     const indent=name==='net'?Math.min(depth,elastic/(1500+2*pi*R*pressure)):Math.max(0,depth-elastic/support);
     const cx=local[0]*1000,cy=local[1]*1000;
     const contact=pips?patch(grid,host,name,n,spin,indent,cx,cy):null;
     const mu=grip*(fric+(contact?.extra||0));
     const friction=Math.min(mu*fn,speed/(dt*(1/m+dot(arm,arm)/I+(atGround?0:1/M))));
     const force=add(mul(n,fn),mul(unit(slip),-friction));
     const ma=cross(arm,force),mb=cross(lever,force);
     for(let j=0;j<3;j++){
       f[j]+=force[j];moment[j]+=ma[j];
       if(atGround)ext[j]+=force[j];
       else{frame[j]-=force[j];torque[j]-=mb[j]}
     }
     if(audit&&atGround){
       const tau=cross(add(b,arm),force);
       for(let j=0;j<3;j++)externalMoment[j]+=tau[j];
     }
     const st=stages[name];
     if(!st.duration)st.inRpm=omega[1]*rpm;
     st.duration+=dt;st.shear+=friction*dt;st.normal+=fn*dt;st.angular+=ma[1]*dt;
     st.slipWork+=speed*friction*dt;st.slide+=dt*speed;
     if(speed<.1)st.near+=dt;
     st.peakMu=Math.max(st.peakMu,mu);st.peakSlip=Math.max(st.peakSlip,speed);
     if((contact?.count||0)>st.maxPips){st.maxPips=contact.count;st.peakTime=t;snapshot=record}
     worstLimit=Math.max(worstLimit,friction-mu*fn);
     if(detail)detail[name]={n,indent,cx,cy,count:contact?.count||0,share:contact?.share||0,mu,speed,friction,fn};
     loads[name]=norm(force);
     if(loads[name]>peak[name]){peak[name]=loads[name];peakAt[name]=t;snapshot=record}
     directions[name]=force;
     if(name!=='net')peak.penetration=Math.max(peak.penetration,depth);
     for(let j=0;j<3;j++)impulse[name][j]+=force[j]*dt;
     if(name==='lip'){lipTime+=dt;if(speed<.1)lipRolling+=dt}
     events[name]??=t;last[name]=t;
   }
   if(local[2]<R&&r<L){
     const d=R-local[2],coeff=.84/(L*L),A=1/(1-coeff*r*r);
     const energy=(130*d*d+4650*d**4)*netScale;
     const elastic=v(-2*coeff*A*A*energy*local[0],-2*coeff*A*A*energy*local[1],netScale*A*(260*d+18600*d**3));
     // Let the cords unload across the final 12 mm instead of releasing
     // stored elastic energy into a ball that has already reached the rail.
     const u=Math.min(1,(L-r)/.012),weight=u*u*(3-2*u);
     transmit('net',rotate(rot,elastic),d,norm(elastic)*weight,loss,.12);
     sag=d*weight;peak.deflect=Math.max(peak.deflect,sag);under=Math.min(under,b[2]-R);
   }
   if(r>.38&&r<.66&&local[2]<R+.05){
     for(const name of (withLip?['rim','lip']:['rim'])){
       if(name==='lip'&&Math.abs(Math.atan2(local[1],local[0]))>7.08*d2r)continue;
       const [dist,pt]=nearest(local,name==='lip'?lip:surfaces[host]);
       if(dist>=R)continue;
       if(name==='lip'&&Math.abs(local[1])>.045)nearEdge=true;
       transmit(name,rotate(rot,sub(local,pt)),R-dist,hard(R-dist),.20,.35);
     }
   }
   if(b[2]<R){
     if(!landing){
       const frac=(R-b[2])/Math.max(1e-12,-vel[2]);
       landing={time:t-frac,x:b[0]-vel[0]*frac,y:b[1]-vel[1]*frac,speed:-vel[2]};
       landing.range=Math.hypot(landing.x,landing.y);
       firstLandingEnergy=m*g*b[2]+.5*m*dot(vel,vel)+.5*I*dot(omega,omega);
     }
     transmit('floor',hz,R-b[2],floor(R-b[2]),ground.loss,.45,true)
   }else if(landing&&!bounce)bounce={t,speed:vel[2]};
   // Only count the outbound arc after the final contact with the set.
   if(loads.net||loads.rim||loads.lip)apex=-1;
   else if(exit&&!landing&&b[2]-R>apex){apex=b[2]-R;apexAt=t}
   for(let j=0;j<5;j++){
     const u=rotate(rot,footArms[j]);
     const vf=add(move,cross(turn,u));
     const penetration=preload[j]/ks-disp[2]-(u[2]-footArms[j][2]);
     const N=penetration>0?Math.max(0,ks*penetration-ground.c*vf[2]):0;
     const tang=Math.hypot(vf[0],vf[1]),factor=Math.min(340,ground.mu*N/Math.max(tang,1e-10));
     const reaction=v(-factor*vf[0],-factor*vf[1],N),mt=cross(u,reaction);
     if(audit){
       const tau=cross(add(origin,u),reaction);
       for(let i=0;i<3;i++)externalMoment[i]+=tau[i];
     }
     const ratio=N?factor*tang/N:0;
     peakGroundRatio=Math.max(peakGroundRatio,ratio);
     for(let i=0;i<3;i++){frame[i]+=reaction[i];torque[i]+=mt[i];ext[i]+=reaction[i]}
     if(peak.peakEach[j]<N){peak.peakEach[j]=N;peakAt.each[j]=t}minFoot=Math.min(minFoot,N);
     reactions.push(N);shears.push(reaction[0],reaction[1]);
   }
   const sum=reactions.reduce((a,b)=>a+b,0);
   if(sum>peak.feet){peak.feet=sum;peakAt.feet=t}
   peak.tilt=Math.max(peak.tilt,norm(rot));peak.drift=Math.max(peak.drift,norm(disp));
   if(snapshot||record&&t===bounce?.t)
     frames.push({t,b:b.slice(),spin,sag,detail:detail||{},rpm:omega[1]*rpm,loads,reactions,shears,directions,disp:disp.slice(),rot:rot.slice()});
   if(bounce)break;
   if(isDrop&&apex>.35&&vel[2]<0)break;
   for(let j=0;j<3;j++){
     vel[j]+=dt*f[j]/m;omega[j]+=dt*moment[j]/I;
     move[j]+=dt*frame[j]/M;
     turn[j]+=dt*torque[j]/axes[j];
     b[j]+=dt*vel[j];disp[j]+=dt*move[j];rot[j]+=dt*turn[j];J[j]+=dt*ext[j];
     worstMomentum=Math.max(worstMomentum,Math.abs(m*vel[j]+M*move[j]-initial[j]-J[j]));
   }
   if(audit){
     const actual=angular();
     for(let i=0;i<3;i++){
       expected[i]+=dt*externalMoment[i];
       worstAngular=Math.max(worstAngular,Math.abs(actual[i]-expected[i]));
     }
   }
   if(loads.net||loads.rim||loads.lip){
     exit={time:t+dt,rpm:omega[1]*rpm,angle:Math.atan2(vel[2],Math.hypot(vel[0],vel[1]))/d2r,speed:norm(vel)};
   }
   if(loads.net||loads.rim||loads.lip||loads.floor){
     for(const name of parts)if(loads[name])stages[name].outRpm=omega[1]*rpm;
   }
   spin+=dt*omega[1];
 }
 for(const name of parts){
   const st=stages[name];st.deltaRpm=st.angular/I*rpm;
   st.nearFraction=st.duration?st.near/st.duration:0;
 }
 return {pips,host,ballId,spinRatio,grip,phase,stages,exit,incomingRpm,worstLimit,events,last,peak,peakAt,apex,apexAt,landing,bounce,frames,R,M,cm,feet,preload,impulse,under,
   rolling:lipTime?lipRolling/lipTime:0,lipTime,minFoot,peakGroundRatio,worstMomentum,worstAngular,nearEdge,firstLandingEnergy,initialEnergy}
}
