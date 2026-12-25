// The same staggered rows drive the 3D skin and the contact integration.
// Patch coordinates and shoe dimensions here are in mm, unlike impact.js.
import {balls,rowsFor,meshPitchMM,cordRadiusMM} from './ball-specs.js';
const {PI,cos,sin,max,min,acos,atan2,ceil,floor,round,sqrt,abs}=Math;
import {surfaces} from './sections.js';
// Fit dx² + sag² = 2 R sag on both sides of the actual crest. A fixed
// 5 mm drop may already be on the straight outer wall of a steep rail.
// Use the same upper arc samples as the deformable rail contact model.
export function fitCrownMM(cap){
 const [cx,cz]=cap.reduce((a,b)=>a[1]>b[1]?a:b);
 let numerator=0,denominator=0;
 for(const [x,z] of cap){
   const sag=cz-z;
   numerator+=sag*((x-cx)**2+sag*sag);
   denominator+=2*sag*sag;
 }
 // An entirely flat top contributes no curvature to the grip patch.
 return denominator?1000*numerator/denominator:Infinity;
}
export const premierCrownMM=fitCrownMM(surfaces.P.filter(p=>p[1]>-.043));
const tau=2*PI;
const cache=new Map();
export function layout(host,diameter=balls[host].diameter){
 const key=host+diameter;
 if(cache.has(key))return cache.get(key);
 const rows=rowsFor(host,diameter);
 let count=0;
 for(const row of rows){
   const {n,a,odd}=row;
   row.x=new Float64Array(n);row.y=new Float64Array(n);row.z=cos(a);row.s=sin(a);
   row.start=count;count+=n;
   for(let j=0;j<n;j++){
     const f=tau*(j+.5*odd)/n;
     row.x[j]=row.s*sin(f);row.y[j]=-row.s*cos(f);
   }
 }
 const {pipRadius:a,relief:h}=balls[host];
 const R=diameter/2, area=PI*a*a,cell=4*PI*R*R/count;
 const result={rows,count,R,a,h,area,cell};
 if(cache.size>=4)cache.delete(cache.keys().next().value);
 cache.set(key,result);return result;
}
const clamp=x=>min(1,max(-1,x));
const strand=x=>abs(x-meshPitchMM*round(x/meshPitchMM));
// Soft strip across a cord. Integral is the cord diameter, independent of
// footprint. The skin between caps samples the broader cell.
function strip(dist,r){
 return min(1,cordRadiusMM/r,max(0,(cordRadiusMM+r-dist)/(2*r)));
}
// Coupling to the cap sidewalls is a sensitivity assumption. No measured
// friction data for either ball/rail pair are available.
export const coupling={net:.6,rim:.35,lip:.35,floor:.2};
export const parts=['net','rim','lip','floor'];
export const rpm=30/PI;
export function patch(grid,host,name,n,angle,indent,cx,cy,collect=false){
 const {rows,R,a,h,area,cell}=grid;
 const d=min(R*.8,1000*indent), c=cos(angle),s=sin(angle);
 // Back-rotate the outward contact axis to the material coordinates.
 const X=-c*n[0]+s*n[2],Y=-n[1],Z=-s*n[0]-c*n[2];
 const rho=sqrt(X*X+Y*Y),theta=acos(clamp(Z)),phi=atan2(X,-Y);
 const lower=1-d/R, span=acos(lower), K=(rows.length-1)/PI;
 const from=max(0,ceil((theta-span)*K-1e-9)),to=min(rows.length-1,floor((theta+span)*K+1e-9));
 const onNet=name==='net',cellRadius=sqrt(cell/PI);
 const crest=name==='rim'?1/(2*(host==='T'?5.125:premierCrownMM)):0;
 let load=0,background=0,count=0;
 const dots=collect?[]:null;
 for(let i=from;i<=to;i++){
   const row=rows[i],nCol=row.n,delta=(lower-row.z*Z)/(rho*row.s||1e-25);
   if(delta>1&&rho*row.s>1e-14)continue;
   const half=rho*row.s<1e-14?nCol/2:acos(clamp(delta))*nCol/tau;
   const center=phi*nCol/tau-.5*row.odd;
   const first=ceil(center-half-1e-9),last=min(first+nCol-1,floor(center+half+1e-9));
   for(let k=first;k<=last;k++){
     const j=(k+nCol*2)%nCol,x=row.x[j],y=row.y[j],z=row.z;
     const gap=R*(1-(X*x+Y*y+Z*z));
     const wx=c*x+s*z,wz=c*z-s*x;
     const along=R*(n[2]*wx-n[0]*wz);
     const u=d-gap-crest*along*along;
     if(u<=0)continue;
     let tip=1,skin=1;
     if(onNet){
       const dist=min(strand(cx+R*wx),strand(cy+R*y));
       tip=strip(dist,a);skin=strip(dist,cellRadius);
       if(tip===0&&skin===0)continue;
     }
     // Integral of positive compression over h(1-r²/a²)^(3/2).
     // Shared normal stiffness cancels in the load ratio.
     const v=u>=h?u-.6*h:u-.6*h*(1-(1-u/h)**(5/3));
     const capLoad=area*max(0,v)*tip;
     background+=(cell-area)*max(0,u-h)*skin;
     if(capLoad>0){
       load+=capLoad;count++;
       if(dots)dots.push(along,R*(y+n[1]),capLoad);
     }
   }
 }
 const share=load>0?load/(load+background):0;
 return {count,share,extra:coupling[name]*h/a*share,dots};
}
