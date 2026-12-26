import {centroid,volumeNormals,membrane,bending,angularState,shellForces,strandForces,advance,scaled} from './shell-kernels.js';
// A dynamic pressurized triangular membrane with lumped inertia. All
// calculations are SI. Render coordinates are converted to mm on export.
import {air,flight} from './air.js';
import {balls,ballFor,diameterOf} from './ball-specs.js';
import {netWeave} from './net-specs.js';
import {shell,strike,Z} from './soft-geometry.js';
import {railContact} from '../../../dist/soft-physics.js';
import {frameBalance} from './mounts.js';
import {deck,feetOf} from './impact.js';
const {min,max,abs,sqrt,PI,round,exp}=Math,clamp=(x,a,b)=>max(a,min(x,b));
const g=9.81,atmos=101325;
export const compounds={
 pvc:{name:'Flexible PVC',rho:1220,E:2.1,loss:.21,mu:.52,temp:.014},
 rubber:{name:'Soft rubber',rho:1040,E:1.35,loss:.13,mu:.74,temp:.007},
 tpe:{name:'Firm TPE',rho:1120,E:3.5,loss:.26,mu:.61,temp:.011},
};
export const decks={
 petg:{name:'PETG HF',E:2050,grip:.34,temp:.005},
 asa:{name:'ASA',E:1920,grip:.31,temp:.004},
 pa:{name:'Dry CoPA nylon',E:2510,grip:.26,temp:.006},
 tpu:{name:'TPU 95A on PETG',E:2050,grip:.61,temp:.005}
};
// R02 pad-fixed plate FE compliance mm/N at 4 mm increments from the toe.
const flex=[.02235,.017419,.013412,.010137,.007472,.005330,.003641,.002352,.001409,.000761,.000359,.000148,.000064,.000039,.000034,.000034,.000038,.000046,.000071,.000155,.000438];
export function options(host='P',ballId=host){
 if(!Object.hasOwn(balls,ballId))throw Error('Unknown ball model');
 return {host,...(ballId===host?{}:{ballId}),cd:.47,magnus:.5,compound:'pvc',wall:ballId==='T'?2.03:1.92,pressure:2.75,temperature:20,angle:17,lip:'petg',grip:1,tension:2.3,speed:4.3,brush:1.5,pitch:13,pad:12,roll:125,start:80,height:329,withLip:true,pips:true,base:'hard',...compounds.pvc};
}
export function matchingWall(q){
 const R=diameterOf(q)*.0005;
 return round(1e5*(R-Math.cbrt(R**3-.083*3/(4*PI*q.rho))))/100;
}
export function properties(q){
 const R=diameterOf(q)*.0005,t=.001*q.wall,inner=R-t;
 const mass=q.rho*4*PI/3*(R**3-inner**3)+.002;
 const E=q.E*1e6*exp(-q.temp*(q.temperature-20)),p0=q.pressure*1000;
 const plate=decks[q.lip],Ep=plate.E*exp(-plate.temp*(q.temperature-20));
 return {R,inner,mass,E,p0,Ep,t};
}
const shellCache=new Map(),weave=netWeave();
export {weave};
function closestPath(path){
 const seg=[];
 for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],dx=path[i][0]-x,dz=path[i][1]-z;
   seg.push(x,z,dx,dz,1/max(1e-20,dx*dx+dz*dz));
 }
 const a=Float64Array.from(seg),out=[0,0,0];
 return (x,z)=>{
   let d=1e6;
   for(let i=0;i<a.length;i+=5){
     const dx=x-a[i],dz=z-a[i+1],u=a[i+2],v=a[i+3];
     const f=clamp((dx*u+dz*v)*a[i+4],0,1),X=dx-f*u,Y=dz-f*v,h=X*X+Y*Y;
     if(h<d){d=h;const len=sqrt(a[i+4]);out[0]=-v*len;out[1]=u*len;out[2]=X*out[0]+Y*out[1]}
   }
   return out;
 };
}

// 'path' retains every contact and peak time but omits display buffers
// for the comparison ghost, which uses the center of mass only.
export function simulate(input={},record=true,probeReport=null){
 const fullFrames=!!record&&record!=='path';
 const q={...options(input.host,input.ballId),...compounds[input.compound||'pvc'],...input};
 const {R,inner,mass,E,p0,Ep,t:th}=properties(q);
 const ball=ballFor(q),key=ball+R;
 if(!shellCache.has(key)){
   if(shellCache.size>=4)shellCache.delete(shellCache.keys().next().value);
   shellCache.set(key,shell(ball,3,q.diameter));
 }
 const geom=shellCache.get(key);
 const textile=q.netCount||q.netMaterial||q.netRadius||q.cordDiameter?netWeave(q):weave;
 const {spec:net,points,runs,edges}=textile;
 const {half,pitch,radius:L,contactWidth}=net;
 const {units,area,links,faces,volume,count}=geom,N=area.length;
 const p=new Float64Array(3*N),v=p.slice(),f=p.slice(),normal=p.slice(),im=new Float64Array(N);
 const hand=q.launched?null:strike(q,R),offset=q.launched?[q.start/1000,(q.lateral||0)/1000,q.height/1000]:hand.ball,press=area.slice(),stress=area.slice();
 const A=area.reduce((a,b)=>a+b),shellK=E*th*.73,pre=p0*R/2;
 const avg=mass/N,loss=q.loss,edgeD=q.loss*.52*sqrt(avg*shellK);
 // Plate flexure regularizes local folds. Apply the cotangent Laplacian
 // twice, subtracting the sphere's reference curvature along each normal.
 const bend=E*th**3/(12*(1-.47**2)),lap=p.slice();
 const dt=q.dt||min(.000025,.32*sqrt(avg/shellK));
 const ratio=inner/R,comp=ratio**3;
 for(let i=0;i<N;i++){
   for(let k=0;k<3;k++)p[3*i+k]=units[3*i+k]*R+offset[k];
   im[i]=A/(area[i]*mass);
 }
 // Centered drop test. Integrate drag analytically through the undisturbed
 // vertical approach, then switch to the resolved shell above the mesh.
 // Translational velocity at the beginning of shell integration.
 const incoming=q.drop?[0,0,0]:q.incoming??[0,0,0];
 let dropV=incoming[2];
 if(q.incoming&&!q.drop)for(let i=0;i<N;i++)v.set(incoming,3*i);
 if(q.drop){
   const k=.5*1.225*PI*R*R*q.cd/mass,fall=1.5+R-q.height*.001;
   dropV=-sqrt(k>0?g*(-Math.expm1(-2*k*fall))/k:2*g*fall);
   for(let i=0;i<N;i++)v[3*i+2]=dropV;
 }
 const h=new Float64Array(points.length),hv=h.slice(),hf=h.slice();
 const measure={j:[0,0,0],friction:[0,0,0],normal:[0,0,0],slip:[0,0,0],rotation:[0,0,0],weight:0}
 const skin=balls[ball],tip=skin.relief/skin.pipRadius;
 const surface=deck(q.angle,q.host),toe=surface[0][0];
 const rail=railContact(q.host),lip=closestPath(surface);
 // A single 14.16° sector. The original 484.2 mm deck radius is translated
 // by the 14 mm Premier offset and 8 mm from mount origin to ramp toe.
 // Test the actual sector in the untilted deck frame. Retain the common
 // solver's conservative transverse limit and meridional contact law.
 const angle=(q.angle-12)*PI/180,ca=Math.cos(angle),sa=Math.sin(angle);
 const pivot=.5152,halfSpan=Math.tan((360/25-.24)*PI/360);
 function onDeck(dx,dy,dz){
   const localX=pivot+(dx-pivot)*ca+(dz+.013)*sa-.022;
   return localX>0&&abs(dy)<=localX*halfSpan;
 }
 const feet=feetOf(q.host),{mass:frameM,x:xcg}=frameBalance(q);
 const frameI=.2912+frameM*xcg*(.53-xcg),K=q.base==='grass'?19000:55000;
 const rest=feet.map(a=>frameM*g/5*(1+2*xcg*a[0]/(a[0]**2+a[1]**2)));
 const startGas=volume*comp,normalK=2900;
 const frames=[],contactPeaks=[],contactEnds=[],stats=['hand','net','rim','lip'].map(name=>({name,peak:0,time:0,start:null,end:null,windows:[],impulse:0,shear:0,slip:0,delta:0,rollImpulse:0,sideImpulse:0}));
 const used=new Set(),parts={};
 let strikeStart=null,netSpot=null,hitX=0,hitY=0,handClear=Infinity;
 let x=0,y=0,z=0,vx=0,vy=0,vz=0,spin=0,wt=0,wy=0,wx=0;
 let X=0,V=0,H=0,W=0,tilt=0,rate=0,rimF=0,rimT=0,rimS=0,feetPeak=0;
 let lipFz=0,clearance=Infinity,lipZ=0,lipVel=0,lipX=0,peakDeck=0,peakSag=0,peakDent=0,peakPress=0,peakStress=0;
 let time=0,storeAt=0,gas=p0,peakGas=p0,latest=null,energy=0,work=0,minVol=1,impactUnder=9;
 let sum=0,stressMax=0,dent=0,active=false,landed=false;
 const loads=[0,0,0,0],tangent=[0,0,0,0],slow=[0,0,0,0],moment=[0,0,0,0],rollTorque=moment.slice(),sideTorque=moment.slice();
 const rpm=30/PI,faceK=q.lip==='tpu'?0.000263:0;
 let peakFrame=null,gripGain=0,handExit=null,entry=null,wasHand=false,wasSet=false;
 const airK=.5*1.225*PI*R*R/mass,acc=[0,0,0];
 let handFx=0,handFy=0,handFz=0;
 let fxTotal=0,fyTotal=0,fzTotal=0,jx=mass*incoming[0],jy=mass*incoming[1],jz=mass*dropV,jSpin=0,jRoll=0,jSide=0;
 // Prescribed pre-contact rotation about the fixed court axes. Initialize
 // velocities and momentum together. Friction determines the subsequent spin.
 if(!q.drop&&(q.preTwist||q.preTop||q.preSide)){
   const [ox,oy,oz]=[q.preTwist??0,q.preTop??0,q.preSide??0].map(rate=>rate*PI/30);
   for(let i=0,j=0;i<N;i++,j+=3){
     const a=units[j]*R,b=units[j+1]*R,c=units[j+2]*R,m=1/im[i];
     const u=oy*c-oz*b,w=oz*a-ox*c,r=ox*b-oy*a;
     v[j]+=u;v[j+1]+=w;v[j+2]+=r;
     jRoll+=m*(b*r-c*w);jSpin+=m*(c*u-a*r);jSide+=m*(a*w-b*u);
   }
 }
 let impulseError=0,angularError=0,maxSlipWork=0,afterRelease=0;
 const instant=()=>({time,x,y,z,vx,vy,vz,wx,wy,wz:wt,spin,dent:dent*1000,
   speed:Math.hypot(vx,vy,vz),angle:Math.atan2(vz,Math.hypot(vx,vy))*180/PI});
 function contact(k,i,nx,ny,nz,d,ux,uy,uz,mu,weight=1){
   const j=i*3,sx=v[j]-ux,sy=v[j+1]-uy,sz=v[j+2]-uz;
   const vn=sx*nx+sy*ny+sz*nz;
   const stiffness=k===0?1480:k===1?net.contactK:normalK;
   const fn=max(0,weight*(stiffness*d-(.46+loss)*sqrt(stiffness/im[i])*vn));
   if(!fn)return 0;
   const dx=sx-nx*vn,dy=sy-ny*vn,dz=sz-nz*vn,slip=sqrt(dx*dx+dy*dy+dz*dz);
   // Estimated cap versus interstitial contact area at a loaded shell node.
   const h=skin.relief*.001,areaFrac=clamp(count[i]*PI*(skin.pipRadius*.001)**2/area[i],0,.95);
   const frac=d>h?areaFrac*(d-.6*h)/(areaFrac*(d-.6*h)+(1-areaFrac)*(d-h)):1;
   const add=q.pips?(k===1?.6:.35)*tip*frac:0;
   const ft=min(q.grip*(mu+add)*fn,slip*.68/(dt*im[i])),r=ft/(slip+1e-12);
   const fx=nx*fn-r*dx,fy=ny*fn-r*dy,fz=nz*fn-r*dz;
   f[j]+=fx;f[j+1]+=fy;f[j+2]+=fz;
   fxTotal+=fx;fyTotal+=fy;fzTotal+=fz;
   maxSlipWork=max(maxSlipWork,-ft*slip);
   if(k===0){
     work+=dt*(fx*ux+fy*uy+fz*uz);
     handFx+=fx;handFy+=fy;handFz+=fz;
   }
   if(k>=2){rimF-=fz;rimS-=fx;rimT-=(p[j+2]-.139-H)*fx-(p[j]-X-xcg)*fz}
   if(k===1){
     // Average the measured surface slip and rotational velocity at loaded
     // sites using the normal impulse of each site as its weight.
     const w=dt*fn
     measure.weight+=w
     const a=measure.j,b=measure.friction,c=measure.normal,e=measure.slip,g=measure.rotation
     a[0]+=fx*dt;a[1]+=fy*dt;a[2]+=fz*dt
     b[0]-=r*dx*dt;b[1]-=r*dy*dt;b[2]-=r*dz*dt
     c[0]+=w*nx;c[1]+=w*ny;c[2]+=w*nz
     e[0]+=w*dx;e[1]+=w*dy;e[2]+=w*dz
     const rx=p[j]-x,ry=p[j+1]-y,rz=p[j+2]-z
     g[0]+=w*(wy*rz-wt*ry);g[1]+=w*(wt*rx-wx*rz);g[2]+=w*(wx*ry-wy*rx)
     rimS-=fx;hitX+=fn*p[j];hitY+=fn*p[j+1]}
   if(k===3){lipX+=fn*clamp(sqrt((p[j]-X)**2+p[j+1]**2)-toe,0,.088);lipFz+=fz}
   press[i]+=fn/area[i];
   loads[k]+=fn;tangent[k]+=ft;slow[k]+=fn*(slip<.1?1:0);
   rollTorque[k]+=(p[j+1]-y)*fz-(p[j+2]-z)*fy;
   sideTorque[k]+=(p[j]-x)*fy-(p[j+1]-y)*fx;
   moment[k]+=(p[j+2]-z)*fx-(p[j]-x)*fz;
   gripGain+=add*fn*dt;
   return fz;
 }
 function cord(i,along,across,trans){
   const b=round(across/pitch);
   if(abs(b)>half)return;
   const gap=abs(across-b*pitch);
   if(gap>contactWidth)return;
   const line=runs[b+half+trans*net.count],idx=clamp(Math.floor(along/pitch)+(line.length-1)/2,0,line.length-2);
   const a=line[idx],c=line[idx+1],len=points[c][trans]-points[a][trans];
   const beta=(along-points[a][trans])/len;
   if(beta<0||beta>1)return;
   const springZ=(h[c]-h[a])/len;
   const depth=Z+H-tilt*(p[3*i]-X-xcg)+h[a]*(1-beta)+h[c]*beta-p[3*i+2]-.0004+(net.cordRadius-.00125)-.0015*(gap/contactWidth)**2;
   if(depth<=0)return;
   const kx=tilt-(trans?0:springZ),ky=trans?-springZ:0;
   const inv=1/sqrt(1+kx*kx+ky*ky);
   const vn=W-rate*(p[3*i]-X-xcg)+hv[a]*(1-beta)+hv[c]*beta;
   const F=contact(1,i,kx*inv,ky*inv,inv,depth*inv,V,0,vn,(q.meshMu??net.friction)*q.mu/.52,1-(gap/contactWidth)**2);
   hf[a]-=F*(1-beta);hf[c]-=F*beta;
 }
 function contacts(pose,nearNet,nearRail){
   const hp=pose?.center,hs=pose?.velocity,pads=pose?.pads;
   for(let i=0,j=0;i<N;i++,j+=3){
     if(active){
       const dx=p[j]-hp[0],dy=p[j+1]-hp[1],dz=p[j+2]-hp[2];
       const local=dx*pose.w[0]+dy*pose.w[1]+dz*pose.w[2];
       if(local>(pose.minW??-.014)&&local<(pose.maxW??.038)){
         let best=0,index=-1,nx,ny,nz;
         for(let d=0;d<pads.length;d++){
           const s=pads[d],a=dx-s[0],b=dy-s[1],c=dz-s[2],dist=a*a+b*b+c*c;
           if(dist>s[3]*s[3])continue;
           const len=sqrt(dist),hit=s[3]-len;
           if(hit>best){best=hit;index=d;nx=a/len;ny=b/len;nz=c/len}
         }
         if(index>=0){
           // Velocity of the moving hand at this point, including wrist roll.
           const [ox,oy,oz]=pose.omega;
           let ux=hs[0]+oy*dz-oz*dy,uy=hs[1]+oz*dx-ox*dz,uz=hs[2]+ox*dy-oy*dx;
           const pad=pads[index],part=pad[4];
           if(pad.length>5){
             const a=dx-pad[0],b=dy-pad[1],c=dz-pad[2];
             ux+=pad[5]+pad[9]*c-pad[10]*b;
             uy+=pad[6]+pad[10]*a-pad[8]*c;
             uz+=pad[7]+pad[8]*b-pad[9]*a;
           }
           const before=loads[0];
           contact(0,i,nx,ny,nz,best,ux,uy,uz,q.mu);
           if(loads[0]>before){
             used.add(part);
             const key=parts[part]??={first:time,last:time,impulse:0};
             key.last=time;key.impulse+=(loads[0]-before)*dt;
           }
         }
       }
     }
     if(nearNet||nearRail){
       const dx=p[j]-X,dy=p[j+1],r=sqrt(dx*dx+dy*dy),dz=p[j+2]-Z-H+tilt*(dx-xcg);
       if(nearNet&&dz<.003&&r<L&&(z>Z+H-.003||netMoving)){
         cord(i,dx,dy,0);cord(i,dy,dx,1);
         impactUnder=min(impactUnder,p[j+2]);
       }
       if(nearRail&&r>.453&&r<.606&&dz<.045){
         for(let k=2;k<=(q.withLip?3:2);k++){
           if(k===2&&(r>.509||dz>.001||dz<-.037))continue;
           if(k===3&&(dx<=0||r<.471||abs(dy)>.122*r||!onDeck(dx,dy,dz-lipZ)))continue;
           const n=k===2?rail(r,dz):lip(r,dz-lipZ);
           if(n[2]>=0||n[2]<-.013||n[1]<=.03)continue;
           const vel=W-rate*(dx-xcg)+(k===3?lipVel:0);
           contact(k,i,n[0]*dx/r,n[0]*dy/r,n[1],-n[2],V+rate*(p[j+2]-.139-H),0,vel,(k===2?.35:decks[q.lip].grip)*q.mu/.52)
         }
       }
     }
     peakPress=max(peakPress,press[i]);
   }
 }
 const center=new Float64Array(6),angular=new Float64Array(9),peaks=new Float64Array(2);
 // Constant topology keeps volume, normals and stresses on the very same mesh.
 // Aiming only changes the initial translation. The complete contact
 // solve includes approach, shell oscillation and all subsequent contacts.
 const aimed=Number.isFinite(q.aim)||q.placement||q.drop;
 const duration=q.probe ? (q.shortProbe?.041:.058) : (aimed||q.start < -200) ? .60 : .245;
 let departed=false,checkAt=0,netMoving=false;
 for(let step=0;step*dt<=duration;step++){
   time=step*dt;
   const snap=time+dt*.25>=storeAt,pose=time<.058&&!q.drop&&!q.launched?hand.pose(time):null;
   const hp=pose?.center,pads=pose?.pads;

   centroid(p,v,area,A,center);
   x=center[0];y=center[1];z=center[2];vx=center[3];vy=center[4];vz=center[5];
   if(!Number.isFinite(z)||z<-.05||z>4)throw Error('Shell moved outside the solver range.');
   active=!!pose;
   if(active)for(const pad of pads){
     const gap=hp[2]+pad[2]-pad[3]-Z;
     clearance=min(clearance,gap);
     if(gap<handClear&&(hp[0]+pad[0]-X)**2+(hp[1]+pad[1])**2<(.507+pad[3])**2)handClear=gap;
   }
   hitX=hitY=0;
   const nearNet=abs(x)<L+R+.015&&z<Z+R+.03;
   const nearRail=x*x+y*y>.37**2&&x*x+y*y<.68**2&&z<Z+R+.065;
   if(nearRail&&probeReport)probeReport.nearRail=true;
   handFx=handFy=handFz=fxTotal=fyTotal=fzTotal=0;
   loads.fill(0);tangent.fill(0);slow.fill(0);moment.fill(0);rollTorque.fill(0);sideTorque.fill(0);
   press.fill(0);stress.fill(0);normal.fill(0);lap.fill(0);f.fill(0);hf.fill(0);
   rimF=rimS=rimT=lipX=lipFz=0;
   const vol=volumeNormals(p,faces,x,y,z,normal);
   const rel=(startGas+vol-volume)/startGas;
   minVol=min(minVol,rel);
   if(rel<.45||rel>1.4)throw Error('Change the strike or shell parameters. Volume outside the model range.');
   gas=(atmos+p0)*rel**(-1.4)-atmos;peakGas=max(peakGas,gas);
   const reportStress=fullFrames||(!record&&snap);
   membrane(p,v,links,shellK,edgeD,pre,th,f,lap,stress,reportStress);
   bending(links,normal,lap,f,bend,area,R);
   angularState(p,v,area,f,x,y,z,vx,vy,vz,angular);
   wx=angular[0];wy=angular[1];wt=angular[2];
   const lx=angular[6],ly=angular[7],lz=angular[8];
   spin=wy*rpm;
   air(acc,airK,R,q.cd,q.magnus,vx,vy,vz,wx,wy,wt);
   impulseError=max(impulseError,abs(mass*vx-jx),abs(mass*vy-jy),abs(mass*vz-jz));
   angularError=max(angularError,abs(mass*ly/A-jSpin),abs(mass*lx/A-jRoll),abs(mass*lz/A-jSide));
   shellForces(p,v,area,f,im,center,angular,gas,normal,acc,loss*625,g,R,stress,reportStress,peaks);
   dent=peaks[0];stressMax=peaks[1];
   if(active||nearNet||nearRail)contacts(pose,nearNet,nearRail);
   const newPeak=record&&dent>peakDent;
   peakDent=max(peakDent,dent);peakStress=max(peakStress,stressMax);
   const pos=clamp(lipX/max(1e-9,loads[3])/.004-1,0,19.999),s=Math.floor(pos);
   const C=(flex[s]+(pos-s)*(flex[s+1]-flex[s]))*2050/Ep+faceK;
   const klip=1000/(C+1/18);
   const lipAcc=(-lipFz-klip*lipZ-18*lipVel)/.032;
   // Vertical waves on pinned, pretensioned strands. Shared crossings,
   // fixed in-plane locations. End reactions enter the moving frame.
   // Before the first nonzero cord impulse the relaxed weave is exactly
   // stationary. Keep integrating its waves after separation.
   if(loads[1]>0)netMoving=true;
   let sag=0;
   if(netMoving){
     strandForces(edges,h,hv,hf,net,q.tension);
     for(let j=0;j<h.length;j++){
       if(points[j][2]){rimF+=hf[j];rimT-=(points[j][0]-xcg)*hf[j]}
       else {hv[j]+=dt*(hf[j]/net.nodeMass-net.damping*(q.netLoss??1)*hv[j]);h[j]+=dt*hv[j];sag=max(sag,-h[j])}
     }
   }
   peakSag=max(sag,peakSag);peakDeck=max(peakDeck,-lipZ);
   let foot=0;
   for(let k=0;k<5;k++){
      const d=feet[k][0]-xcg,normal=max(0,rest[k]-K*(H-tilt*d)-90*(W-rate*d));
      foot+=normal;rimT-=normal*d;
   }
   feetPeak=max(feetPeak,foot);sum=foot;
   for(let k=0;k<4;k++){
     const a=stats[k],n=loads[k];a.impulse+=n*dt;a.shear+=tangent[k]*dt;a.slip+=slow[k]*dt;a.delta+=moment[k]*dt;
     a.rollImpulse+=rollTorque[k]*dt;a.sideImpulse+=sideTorque[k]*dt;
     jRoll+=rollTorque[k]*dt;jSide+=sideTorque[k]*dt;
     if(n>.05){
       // Retain separate intervals even for two touches on the same
       // surface. Each pair bounds consecutive loaded solver samples.
       if(a.end===null||time-a.end>1.5*dt)a.windows.push([time,time]);
       else a.windows.at(-1)[1]=time;
       a.start??=time;a.end=time;
       if(n>a.peak){a.peak=n;a.time=time}
     }
   }
   jx+=dt*(fxTotal+mass*acc[0]);jy+=dt*(fyTotal+mass*acc[1]);jz+=dt*(fzTotal+mass*(acc[2]-g));
   jSpin+=dt*(moment[0]+moment[1]+moment[2]+moment[3]);
   const onHand=loads[0]>0,onSet=loads[1]+loads[2]+loads[3]>0;
   if(!strikeStart&&onHand)strikeStart=instant();
   if(loads[1]>.05&&(!netSpot||netSpot.load<loads[1])){
     netSpot={x:hitX/loads[1],y:hitY/loads[1],time,load:loads[1]};
   }
   if(wasHand&&!onHand)handExit=instant();
   if(!entry&&loads[1]>.05){
     entry=instant();
     entry.patch=[hitX/loads[1],hitY/loads[1]];
   }
   // The first unloaded state includes the last impulse. Reset on recontact.
   if(wasSet&&!onSet){latest=instant();afterRelease=z-R}
   if(onSet)latest=null;
   if(latest)afterRelease=max(afterRelease,z-R);
   wasHand=onHand;wasSet=onSet;
   // A spinning shot can also leave sideways or double back. Stop the
   // mesh only if the projected descent clears the entire set envelope.
   if(aimed&&latest&&time-latest.time>.028&&time>checkAt&&z>.34){
     checkAt=time+.055;
     const forecast=flight(instant(),R,mass,q.cd,q.magnus,.0005,true);
     departed=q.drop||forecast.path.every(([a,b,c])=>c>.33||a*a+b*b>.66**2);
   }
   const done=departed||(x>.68&&time>.075&&vx>0)||z<R||(!aimed&&x<-.25&&vx<0&&time>.03)||time+dt>duration;
   const event=record&&(done||stats.some(a=>a.start===time)||strikeStart?.time===time||handExit?.time===time||entry?.time===time||latest?.time===time);
   const pathSample=()=>({time,x,y,z,wx,wy,wz:wt,sag,dent,X,H,tilt,lipZ});
   if(record==='path'&&onSet){
     const sample=pathSample();
     for(let k=1;k<4;k++)if(loads[k]>.05)contactEnds[k]=sample;
   }
   if(snap||newPeak||event||(record&&stats.some(a=>a.peak>0&&a.time===time))){
     if(snap)storeAt+=(time<.065||nearNet||nearRail)?.00055:.0015;
     if(record){
       const xyz=fullFrames?scaled(p,1000):null;
       const saved=fullFrames?{time,xyz,net:scaled(h,1000),press:scaled(press,.001),stress:scaled(stress,1e-6),
         x,y,z,vx,vy,vz,spin,wx,wy,wz:wt,gas:gas*.001,dent:dent*1000,sag:sag*1000,stressMax:stressMax*1e-6,feet:foot,tilt,X,H,lipZ,loads:[...loads]}:pathSample();
       // Equal and opposite contact wrench about the ball center. Keep
       // the free couple when transferring this wrench to each joint.
       if(fullFrames&&q.intercept&&loads[0]>0){
         saved.reaction=[-handFx,-handFy,-handFz,-rollTorque[0],-moment[0],-sideTorque[0]];
       }
       if(snap||event)frames.push(saved);
       if(newPeak)peakFrame=saved;
       for(let k=0;k<stats.length;k++){
         if(stats[k].peak>0&&stats[k].time===time)contactPeaks[k]=saved;
       }
     }
   }
   if(done){landed=z<R;break}
   advance(p,v,f,im,dt);
   V+=dt*(rimS-clamp(850*V+42000*X,-.56*foot,.56*foot))/frameM;X+=dt*V;
   W+=dt*((rimF+foot)/frameM-g);H+=dt*W;
   rate+=dt*rimT/frameI;tilt+=dt*rate;
   lipVel+=dt*lipAcc;lipZ+=dt*lipVel;
 }
 for(const sample of [peakFrame,...contactPeaks]){
   if(sample&&!frames.includes(sample))frames.push(sample);
 }
 for(const sample of contactEnds){
   if(sample&&!frames.some(a=>a.time===sample.time))frames.push(sample);
 }
 if(record)frames.sort((a,b)=>a.time-b.time);
 const clear=z>R&&(departed||(x>.655&&vx>0));
 const endState=instant();
 const tail=clear?flight(endState,R,mass,q.cd,q.magnus,.0005,true):null;
 const range=tail?tail.range/.3048:null,path=tail?.path||[];
 if(tail)tail.apex=max(tail.apex,afterRelease);
 const result={landed,xcg,frameM,measure,q,dt,strikeStart,netSpot,parts,handClear:Number.isFinite(handClear)?handClear:null,entry,handExit,flight:tail,afterRelease,endState,impulseError,angularError,maxSlipWork,clearance,frames,stats,peakGas:peakGas/1000,peakDent:peakDent*1000,peakSag:peakSag*1000,peakStress:record==='path'?null:peakStress/1e6,peakPress:peakPress/1000,peakDeck:peakDeck*1000,feetPeak,range,latest,work,gripGain,used:[...used],time,minVol,impactUnder,mass,end:[x,y,z,vx,vy,vz],path};
 if(fullFrames)Object.assign(result,{units,faces});
 return result;
}
