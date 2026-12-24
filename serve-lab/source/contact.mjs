import {digits,radii,lengths} from './motion.js'
// A pressure field on a moving deformable shell and independently yielding digits.
// Coordinates in SI units. Input spin is a world axial vector in rpm.
import {centroid,volumeNormals,membrane,bending,angularState,shellForces,advance} from './physics/shell-kernels.js'
import {properties} from './physics/soft-physics.js'
import {shell} from './physics/soft-geometry.js'
import {balls} from './physics/ball-specs.js'
import {air} from './physics/air.js'
import {basis,settings,add,sub,dot,mul,cross,norm,unit} from './model.mjs'
const {max,min,abs,sqrt,PI}=Math
const grid=new Map(),rpm=30/PI
// Symmetric sub-triangle centroid quadrature, each point carries equal area.
function samples(n){
 const Q=[]
 for(let i=0;i<n;i++)for(let j=0;j<n-i;j++)for(let k=1;k<=(i+j+1<n?2:1);k++){
   const a=(i+k/3)/n,b=(j+k/3)/n
   Q.push(a,b,1-a-b)
 }
 return Q
}
function geom(id){
 if(!grid.has(id)){
   const s=shell(id,3)
   const elements=[]
   for(let i=0;i<s.faces.length;i+=3){
     const a=3*s.faces[i],b=3*s.faces[i+1],c=3*s.faces[i+2]
     const point=j=>[s.units[j],s.units[j+1],s.units[j+2]]
     const A=point(a),u=sub(point(b),A),v=sub(point(c),A)
     elements.push(a,b,c,norm(cross(u,v))*.5*s.R*s.R)
   }
   grid.set(id,{...s,elements:new Float64Array(elements)})
 }
 return grid.get(id)
}
export function strike(input,motion,save=false){
 const {origin,v:incoming}=motion
 const {ball='T',pre=[0,0,0],step=.000018,quad=3,grip=1,stiff=1}=input
 const cloth=settings(ball),{mass,E,R,inner,p0,t:th}=properties(cloth)
 const S=geom(ball),{area,links,units,faces,volume,elements}=S,sz=area.length,avg=mass/sz
 const m=area.reduce((a,b)=>a+b),q=samples(quad),tip=balls[ball],K=E*th*.73
 const bendingK=E*th**3/(12*(1-.47**2)),loss=cloth.loss
 const shellD=loss*.52*sqrt(avg*K),gasVolume=volume*(inner/R)**3
 const {world,local}=basis(origin)
 const pads=digits.map(name=>({name,normal:0,impulse:0,depth:0,maxDepth:0,peak:0,slide:0,J:[0,0,0],angularImpulse:[0,0,0]}))
 const p=mul(units,R),v=p.slice(),f=p.slice(),lap=p.slice(),im=area.slice(),normal=p.slice()
 const acc=[0,0,0],center=new Float64Array(6),omega=new Float64Array(9),peaks=[0,0]
 const preW=mul(pre,1/rpm),gravity=[0,0,-9.81],offset=-.003
 const offsetP=add(mul(incoming,offset),mul(gravity,.5*offset**2))
 for(let i=0;i<sz;i++){
   const j=i*3
   v.set(add(add(incoming,mul(gravity,offset)),cross(preW,p.slice(j,j+3))),j)
   for(let k=0;k<3;k++)p[j+k]+=offsetP[k]
   im[i]=m/(area[i]*mass)
 }
 let peak=0,peakTime=0,maxDent=0,first=null,last=null,slipWork=0,normalWork=0,maxPressure=0
 let J=[0,0,0],tau=[0,0,0],L0,dpError=0,dLError=0,startV,time
 const hist=[],snapshots=[]
 // Sample the moving bones on a fine grid. Differentiate individual sites in
 // world space. A moving patch cannot prescribe a ball angular velocity.
 const intervalPose=.00025
 const path=Array.from({length:201},(_,i)=>motion.pose(offset+i*intervalPose))
 function parts(k){
   const S=path[k],T=path[k+1]
   const inv=1/intervalPose,delta=(a,b)=>mul(sub(b,a),inv)
   const list=[]
   function part(id,p,d,a,r,k0,k1,l,p2,d2,a2){
     const dv=delta(d,d2),av=delta(a,a2),n=cross(d,a)
     const omega=mul(add(add(cross(d,dv),cross(a,av)),cross(n,delta(n,cross(d2,a2)))),.5)
     list.push({id,p:sub(p,origin),d,a,r,k0,k1,l,v:delta(p,p2),dv,av,omega})
   }
   part(0,S.w,S.d,S.a,.013,.018,.078,.026,T.w,T.d,T.a)
   for(let i=0;i<5;i++)for(let j=0;j<3;j++){
     const B=S.chains[i],C=T.chains[i],u=unit(sub(B[j+1],B[j])),w=unit(sub(C[j+1],C[j]))
     const side=(u,s)=>unit(sub(s.a,mul(u,dot(u,s.a))))
     part(i+1,B[j],u,side(u,S),radii[i]*.001*(1-j*.02),0,lengths[i][j]*.001,0,C[j],w,side(w,T))
   }
   return list
 }
 let frameId=-1,shapes=[]
 const near=[],sumF=new Float64Array(18),sumT=new Float64Array(18)
 function integrate(){
   const slice=min(path.length-2,Math.floor((time-offset)/intervalPose))
   if(slice!==frameId){shapes=parts(slice);frameId=slice}
   const dt=time-offset-slice*intervalPose
   for(const s of shapes){
     for(let j=0;j<3;j++){
       s[j]=s.p[j]+dt*s.v[j];s[j+3]=s.d[j]+dt*s.dv[j];s[j+6]=s.a[j]+dt*s.av[j]
     }
   }
   for(const pad of pads)pad.normal=pad.depth=0
   sumF.fill(0);sumT.fill(0)
   const boost=.35*tip.relief/tip.pipRadius
   for(let f0=0;f0<elements.length;f0+=4){
     const a=elements[f0],ax=p[a],ay=p[a+1],az=p[a+2]
     let m=0
     for(let i=0;i<shapes.length;i++){
       const s=shapes[i],x=ax-s[0],y=ay-s[1],z=az-s[2]
       if(i&&x*x+y*y+z*z>.080**2)continue
       const d=max(s.k0,min(s.k1,x*s[3]+y*s[4]+z*s[5])),h=i?0:max(-s.l,min(s.l,x*s[6]+y*s[7]+z*s[8]))
       if((x-d*s[3]-h*s[6])**2+(y-d*s[4]-h*s[7])**2+(z-d*s[5]-h*s[8])**2<(s.r+.021)**2)near[m++]=s
     }
     if(!m)continue
     const b=elements[f0+1],c=elements[f0+2],da=elements[f0+3]/(quad*quad)
     const coverage=min(.95,S.count[a/3]*PI*(tip.pipRadius*.001)**2/area[a/3])
     for(let l=0;l<q.length;l+=3){
       const A=q[l],B=q[l+1],C=q[l+2],x=A*ax+B*p[b]+C*p[c],y=A*ay+B*p[b+1]+C*p[c+1],z=A*az+B*p[b+2]+C*p[c+2]
       // One contact per quadrature point, even where two padded surfaces overlap.
       let d=0,nx,ny,nz,along,wide,part
       for(let i=0;i<m;i++){
         const s=near[i],rx=x-s[0],ry=y-s[1],rz=z-s[2]
         const h=max(s.k0,min(s.k1,rx*s[3]+ry*s[4]+rz*s[5])),b=s.id?0:max(-s.l,min(s.l,rx*s[6]+ry*s[7]+rz*s[8]))
         const u=rx-h*s[3]-b*s[6],v=ry-h*s[4]-b*s[7],w=rz-h*s[5]-b*s[8]
         const r2=u*u+v*v+w*w
         if(r2>=(s.r-d)**2)continue
         const r=sqrt(r2)
         if(s.r-r<=d)continue
         d=s.r-r;nx=u/r;ny=v/r;nz=w/r;along=h;wide=b;part=s
       }
       if(!part)continue
       const {id,omega:w,v:V,dv,av,r}=part,pad=pads[id],t=3*id
       const sx=A*v[a]+B*v[b]+C*v[c]-V[0]-along*dv[0]-wide*av[0]-(r-d)*(w[1]*nz-w[2]*ny)
       const sy=A*v[a+1]+B*v[b+1]+C*v[c+1]-V[1]-along*dv[1]-wide*av[1]-(r-d)*(w[2]*nx-w[0]*nz)
       const sz=A*v[a+2]+B*v[b+2]+C*v[c+2]-V[2]-along*dv[2]-wide*av[2]-(r-d)*(w[0]*ny-w[1]*nx)
       const vn=nx*sx+ny*sy+nz*sz
       const hard=1+(d/.0026)**2
       const pressure=stiff*max(0,4.1e7*d*hard-20000*vn*min(1,d/.00045))
       const cap=d<=tip.relief*.001?1:coverage+(1-coverage)*tip.relief*.001/d
       const fn=pressure*da
       const tx=sx-nx*vn,ty=sy-ny*vn,tz=sz-nz*vn
       const ft=(cloth.mu+boost*cap)*grip*fn/sqrt(.16**2+tx*tx+ty*ty+tz*tz)
       const fx=fn*nx-ft*tx,fy=fn*ny-ft*ty,fz=fn*nz-ft*tz
       f[a]+=A*fx;f[a+1]+=A*fy;f[a+2]+=A*fz
       f[b]+=B*fx;f[b+1]+=B*fy;f[b+2]+=B*fz
       f[c]+=C*fx;f[c+1]+=C*fy;f[c+2]+=C*fz
       const dx=x-center[0],dy=y-center[1],dz=z-center[2]
       sumF[t]+=fx;sumF[t+1]+=fy;sumF[t+2]+=fz
       sumT[t]+=dy*fz-dz*fy;sumT[t+1]+=dz*fx-dx*fz;sumT[t+2]+=dx*fy-dy*fx
       pad.normal+=fn;pad.depth=max(pad.depth,d);maxPressure=max(maxPressure,pressure)
       if(fn>0){
          pad.slide+=fn*step*sqrt(tx*tx+ty*ty+tz*tz)
       }
       slipWork-=ft*(tx*tx+ty*ty+tz*tz)*step;normalWork+=fn*vn*step
     }
   }
   for(let i=0;i<pads.length;i++){
     const pad=pads[i]
     for(let j=0;j<3;j++){
       const F=sumF[3*i+j]*step,T=sumT[3*i+j]*step
       pad.J[j]+=F;pad.angularImpulse[j]+=T;J[j]+=F;tau[j]+=T
     }
     if(pad.normal>.05){pad.first??=time;pad.last=time}
     pad.peak=max(pad.peak,pad.normal);pad.maxDepth=max(pad.maxDepth,pad.depth)
     pad.impulse+=pad.normal*step
   }
 }
 const interval=Math.round(.00045/step)
 for(let i=0;i<=Math.round(.048/step);i++){
   time=offset+i*step
   centroid(p,v,area,m,center)
   const [x,y,z,vx,vy,vz]=center
   f.fill(0);normal.fill(0);lap.fill(0)
   const vol=volumeNormals(p,faces,x,y,z,normal),rel=1+(vol-volume)/gasVolume
   if(!(rel>.5&&rel<1.45))throw Error('Volume check')
   const gas=(101325+p0)*rel**(-1.4)-101325
   membrane(p,v,links,K,shellD,p0*R/2,th,f,lap,null,false)
   bending(links,normal,lap,f,bendingK,area,R)
   angularState(p,v,area,f,x,y,z,vx,vy,vz,omega)
   air(acc,.5*1.225*PI*R*R/mass,R,cloth.cd,cloth.magnus,vx,vy,vz,omega[0],omega[1],omega[2])
   shellForces(p,v,area,f,im,center,omega,gas,normal,acc,loss*625,9.81,R,null,false,peaks)
   maxDent=max(maxDent,peaks[0])
   const angular=mul(Array.from(omega.slice(6)),mass/m)
   if(!i){L0=angular;startV=[vx,vy,vz]}
   dpError=max(dpError,norm(sub(mul(sub([vx,vy,vz],startV),mass),J)))
   dLError=max(dLError,norm(sub(sub(angular,L0),tau)))
   if(last!==null&&time-last>.0035)break
   integrate()
   const total=pads.reduce((v,s)=>v+s.normal,0)
   if(total>.01){first??=time;last=time}
   if(total>peak){peak=total;peakTime=time}
   if(save&&i%interval===0){
     hist.push({time,points:pads.map(p=>({load:p.normal,depth:p.depth})),total,dent:peaks[0],p:[x,y,z],v:[vx,vy,vz],w:Array.from(omega.slice(0,3))})
     snapshots.push(Int16Array.from(p,(a,j)=>Math.round((a-center[j%3])*4e5)))
   }
   J=add(J,mul(add(acc,gravity),step*mass))
   advance(p,v,f,im,step)
 }
 if(first===null||time-last<.003)throw Error('Incomplete separation')
 const pos=add(origin,center.slice(0,3)),vel=Array.from(center.slice(3,6))
 const spin=mul(Array.from(omega.slice(6)),rpm*1.5/(m*R*R))
 const result={input,origin,peak,peakTime,maxDent,first,last,time,pos,vel,spin,axes:local(spin),u:local(vel),pads,
   dpError,dLError,slipWork,normalWork,maxPressure,R,mass}
 if(save)Object.assign(result,{hist,xyz:Buffer.concat(snapshots.map(a=>Buffer.from(a.buffer))).toString('base64')})
 return result
}
