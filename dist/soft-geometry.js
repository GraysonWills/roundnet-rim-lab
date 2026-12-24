// SI coordinates. Indexed geodesic sphere with equal area lumping per face.
import {handPads,articulate,contactOffset} from './hand-pads.js';
import {layout} from './grip.js';
import {balls,meshPitchMM} from './ball-specs.js';
const {PI,cos,sin,sqrt,hypot}=Math;
export function shell(host,level=3,diameter=balls[host].diameter){
 const R=diameter/2000,g=(1+sqrt(5))/2;
 const unit=([x,y,z])=>{const l=hypot(x,y,z);return [x/l,y/l,z/l]};
 const vs=[[-1,g,0],[1,g,0],[-1,-g,0],[1,-g,0],[0,-1,g],[0,1,g],[0,-1,-g],[0,1,-g],[g,0,-1],[g,0,1],[-g,0,-1],[-g,0,1]].map(unit);
 let faces=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
 const mids=new Map(),key=(a,b)=>Math.min(a,b)*100000+Math.max(a,b);
 const mid=(a,b)=>{
   const k=key(a,b);if(mids.has(k))return mids.get(k);
   const i=vs.push(unit(vs[a].map((x,j)=>x+vs[b][j])))-1;mids.set(k,i);return i;
 };
 for(let l=0;l<level;l++)faces=faces.flatMap(([a,b,c])=>{
   const x=mid(a,b),y=mid(b,c),z=mid(c,a);
   return [[a,x,z],[b,y,x],[c,z,y],[x,y,z]];
 });
 const links=new Map(),area=new Float64Array(vs.length),units=Float64Array.from(vs.flat());
 let volume=0;
 for(const [i,j,k] of faces){
   const a=vs[i],b=vs[j],c=vs[k];
   const x=b.map((v,d)=>v-a[d]),y=c.map((v,d)=>v-a[d]);
   const X=x[1]*y[2]-x[2]*y[1],Y=x[2]*y[0]-x[0]*y[2],Z=x[0]*y[1]-x[1]*y[0],A=hypot(X,Y,Z);
   for(const id of [i,j,k])area[id]+=A*R*R/6;
   volume+=R**3*(a[0]*X+a[1]*Y+a[2]*Z)/6;
   for(const [u,v,w] of [[i,j,k],[j,k,i],[k,i,j]]){
     const id=key(u,v),edge=vs[u].map((s,h)=>s-vs[v][h]);
     if(!links.has(id))links.set(id,[3*u,3*v,R*hypot(...edge),0]);
     // Half cotangent stencil. The prestress balances the initial pressure.
     links.get(id)[3]+=.5*vs[u].reduce((s,f,h)=>s+(f-vs[w][h])*(vs[v][h]-vs[w][h]),0)/A;
   }
 }
 // Partition every estimated raised cap into its nearest shell cell. The
 // phase of the texture and the ink follows the material vertices.
 const grid=layout(host,diameter),count=new Uint16Array(vs.length);
 for(const row of grid.rows)for(let i=0;i<row.n;i++){
   let hi=-2,best=0;
   for(let j=0;j<units.length;j+=3){
     const val=row.x[i]*units[j]+row.y[i]*units[j+1]+row.z*units[j+2];
     if(val>hi){hi=val;best=j/3}
   }
   count[best]++;
 }
 return {R,volume,units,area,count,links:Float64Array.from([...links.values()].flat()),faces:Uint16Array.from(faces.flat())};
}
export const pitch=meshPitchMM*.001,Z=.2032,L=.4572;
export function strings(){
 const points=[],index=new Map(),edges=[],runs=[];
 const vertex=(x,y,locked)=>{
   const key=x+','+y;
   if(!index.has(key))index.set(key,points.push([x*pitch,y*pitch,locked?1:0])-1);
   return index.get(key);
 };
 for(const trans of [false,true])for(let j=-15;j<=15;j++){
   const extent=sqrt(256-j*j),line=[];
   const point=(u,k)=>trans?vertex(j,u,k):vertex(u,j,k);
   line.push(point(-extent,true));
   for(let i=1-Math.ceil(extent);i<extent;i++)line.push(point(i,false));
   line.push(point(extent,true));
   for(let i=1;i<line.length;i++){
     const a=points[line[i-1]],b=points[line[i]];
     edges.push([line[i-1],line[i],hypot(b[0]-a[0],b[1]-a[1])]);
   }
   runs.push(line);
 }
 return {points,runs,edges:new Float64Array(edges.flat())};
}
export function strike(opts,R){
 const tilt=opts.pitch*PI/180,roll=opts.roll*PI/180,yaw=(opts.yaw||0)*PI/180;
 const sign=opts.hand==='L'?-1:1,body=opts.body||0,twist=opts.twist||0;
 const touch=opts.touch||'palm',curl=(opts.curl||0)*PI/180,flick=opts.flick||0;
 const bent=touch!=='palm'||curl||flick;
 const rest=bent?articulate(touch,curl,flick):handPads;
 const across=[-sin(yaw),cos(yaw),0],up=[sin(tilt)*cos(yaw),sin(tilt)*sin(yaw),cos(tilt)];
 const n=[cos(tilt)*cos(yaw),cos(tilt)*sin(yaw),-sin(tilt)],w=n.map(x=>-x);
 const basis=a=>[up.map((x,k)=>x*cos(a)+across[k]*sin(a)),up.map((x,k)=>-x*sin(a)+across[k]*cos(a))];
 const [u,v]=basis(roll);
 const ball=[opts.start/1000,(opts.lateral||0)/1000,opts.height/1000];
 const [sx,sy,gap]=bent?contactOffset(touch,rest,1000*R,opts.pad):[opts.pad,0,1000*R];
 const target=opts.intercept?.map(x=>x*.001)??ball;
 const pos=target.map((b,j)=>b-n[j]*(bent?gap/1000:R)-u[j]*sx/1000-v[j]*sy/1000);
 const speed=n.map((a,k)=>opts.speed*a+opts.brush*up[k]+(opts.side||0)*across[k]);
 const first=.013;
 function geometry(distance,rate){
   const [a,b]=twist?basis(roll+twist*distance):[u,v];
   const c=cos(body*distance),s=sin(body*distance);
   const orient=([x,y,z])=>[c*x-s*y,sign*(s*x+c*y),z];
   const U=orient(a),V=orient(b),W=orient(w);
   const local=flick?articulate(touch,curl+flick*distance,flick*rate):rest;
   const project=(i,x,y,z)=>U[i]*x+V[i]*y+W[i]*z;
   const component=(i,p)=>project(i,p[0],p[1],p[2]);
   let minW=-.014,maxW=.038;
   const pads=local.map(p=>{
     const {x,y,z,vel,omega}=p;
     const row=[project(0,x,y,z)*.001,project(1,x,y,z)*.001,project(2,x,y,z)*.001,.001*p.r,p.part];
     if(bent){
       minW=Math.min(minW,.001*(p.z-p.r));
       maxW=Math.max(maxW,.001*(p.z+p.r));
       // Flexion velocities relative to the rotating palm. Under reflection
       // axial vectors gain an extra minus sign, ordinary vectors do not.
       if(flick)row.push(component(0,vel)*.001,component(1,vel)*.001,component(2,vel)*.001,
                         component(0,omega)*sign,component(1,omega)*sign,component(2,omega)*sign);
     }
     return row;
   });
   const omega=W.map(x=>sign*x*twist*rate);
   omega[2]+=sign*body*rate;
   return {u:U,v:V,w:W,pads,omega,sign,minW,maxW,bones:bent?local:null};
 }
 const initial=geometry(0,1);
 function pose(t){
    const d=t-first,dt=Math.max(0,d-.009),s=Math.min(dt/.021,1);
    const distance=d-(dt-.021*s*(1-.5*s));
    const lift=Math.min(1,Math.max(0,(d-.030)/.073));
    const retreat=lift*lift*(3-2*lift);
    const center=pos.map((b,i)=>b+distance*speed[i]+retreat*[-.19,.06,.18][i]);
    const velocity=speed.map((a,i)=>a*(1-s)+6*lift*(1-lift)/.073*[-.19,.06,.18][i]);
    if(body){
      // The hand swings in a rotating torso frame. At contact the modeled
      // right hand is 14 cm ahead of the trunk axis and 35 cm to its right.
      const theta=body*distance,c=cos(theta),sn=sin(theta),rate=body*(1-s);
      const x=center[0]-pos[0]+.14,y=center[1]-pos[1]-.35;
      const X=c*x-sn*y,Y=sn*x+c*y,[vx,vy]=velocity;
      center[0]=pos[0]-.14+X;center[1]=pos[1]+.35+Y;
      velocity[0]=c*vx-sn*vy-rate*Y;
      velocity[1]=sn*vx+c*vy+rate*X;
    }
    if(sign<0){
      center[1]=2*target[1]-center[1];
      velocity[1]*=-1;
    }
    // Additional shoulder translation in world space. The zero offset at
    // nominal contact preserves the requested intercept and palm direction.
    if(opts.carrier)for(let i=0;i<3;i++){
      center[i]+=distance*opts.carrier[i];
      velocity[i]+=(1-s)*opts.carrier[i];
    }
    const hand=twist||body||flick?geometry(distance,1-s):initial;
    return {center,velocity,...hand};
 }
 return {pose,...initial,ball};
}
