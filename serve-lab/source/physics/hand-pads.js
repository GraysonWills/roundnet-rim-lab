// Illustrative adult right hand in mm, palm down. +X toward fingertips,
// +Y toward the thumb. The origin lies on the palm's contact plane.
// Each finger station is a collision sphere and a control for the skin.
export const digits={
 index:[[33,28,11,10.8],[46,30,9.6,10.1],[60,33,9.2,9.5],[74,36,8.7,9.1],[83,37.5,8.4,9.4],[93,39,7.2,8.5],[102,40,5.9,8.3],[111,40.7,4.2,7.8],[118,41,2.6,7.7]],
 middle:[[34,9,12,11.8],[48,9,10.1,10.6],[64,9,9.1,9.9],[78,9,8.1,9.4],[88,9,7.5,9.9],[99,9,5.9,8.8],[109,9,4.3,8.6],[118,8.6,2.2,8.1],[125,8,0,8]],
 ring:[[33,-10,11,11.1],[46,-11,9.3,10],[60,-12.3,8.3,9.4],[74,-13.8,7.3,9],[82,-14.5,6.7,9.5],[93,-15.4,4.8,8.4],[102,-16.1,2.8,8.2],[111,-16.4,.1,7.7],[117,-16.4,-2.3,7.6]],
 little:[[27,-28,10.8,10.1],[39,-30.7,9.3,9.1],[50,-33.6,8.1,8.4],[61,-36.6,6.9,8],[68,-38.2,6.1,8.4],[76,-39.9,4.3,7.3],[84,-41.2,2.3,7.3],[91,-42.2,-.4,6.9],[96,-42.6,-3.5,6.7]],
 thumb:[[-24,27,14,14],[-16,37,13.2,13.5],[-8,46,11.8,12.1],[0,54.5,10.2,11.2],[7,60.8,9,11.6],[15,66.7,6.5,10.4],[23,71.2,3.7,10.2],[30,74.6,1.3,9.7],[36,77,-1,9.4]]
};
const palm=[
 [-31,-15,13.5,12],[-31,0,13,12],[-31,15,13.7,12.5],
 [-16,-25,11.5,11],[-16,-10,12,11.6],[-16,6,12.5,12.5],
 [0,-27,11.5,11.5],[0,-14,12,12],[0,0,13,13],[0,14,12.4,12.2],
 [15,-27,11.1,11],[15,-13,11.8,12],[15,1,12.6,12.8],[15,15,12.1,12.4],[15,28,11.2,10.7],
 [27,-17,11.1,11.2],[28,-2,11.5,11.8],[28,14,11.6,11.8]
];
const thenar=[[-29,24,12.7,12.1],[-16,21,12.4,13],[-6,26,11.5,12.6],[4,29,11,11.6]];
export const handPads=Object.entries({palm,thenar,...digits})
 .flatMap(([part,path])=>path.map(([x,y,z,r],station)=>({x,y,z,r,part,station})));

// Bone transforms operate on the original hand in mm. Angular velocities
// are in rad/s. Each child inherits both parent rotation and pivot motion.
const identity={m:[1,0,0,0,1,0,0,0,1,0,0,0],omega:[0,0,0],v:[0,0,0]};
const rotate=(m,[x,y,z])=>[m[0]*x+m[1]*y+m[2]*z,m[3]*x+m[4]*y+m[5]*z,m[6]*x+m[7]*y+m[8]*z];
const point=(m,p)=>rotate(m,p).map((x,i)=>x+m[9+i]);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
function hinge(parent,pivot,axis,angle,rate){
 if(!angle&&!rate)return parent;
 const [x,y]=axis,c=Math.cos(angle),s=Math.sin(angle),b=1-c;
 // All hinge axes are transverse to their digit in the rest palm plane.
 const local=[c+b*x*x,b*x*y,y*s,b*x*y,c+b*y*y,-x*s,-y*s,x*s,c];
 const m=[],a=parent.m;
 for(let i=0;i<9;i+=3)for(let j=0;j<3;j++)
   m.push(a[i]*local[j]+a[i+1]*local[3+j]+a[i+2]*local[6+j]);
 const p=point(a,pivot),r=rotate(m,pivot);
 m.push(p[0]-r[0],p[1]-r[1],p[2]-r[2]);
 const dw=rotate(a,axis).map(k=>k*rate);
 const omega=parent.omega.map((k,i)=>k+dw[i]);
 // A joint adds dw × (position - pivot) to its parent's velocity field.
 const v=cross(p,dw).map((k,i)=>k+parent.v[i]);
 return {m,omega,v};
}

// Illustrative metacarpal arch, knuckle and interphalangeal flexion.
// Unselected fingers remain physical and extend slightly out of the way.
const paths=Object.entries(digits).map(([name,path])=>{
 const dx=path[8][0]-path[0][0],dy=path[8][1]-path[0][1],len=Math.hypot(dx,dy);
 return {name,path,axis:[-dy/len,dx/len,0]};
});
const extension=[[0,1],[4,0],[6,0]],flexion=[[0,.45],[4,.35],[6,.20]];
const restAngles={
 index:{index:21,middle:-24,ring:-15,little:-9,thumb:0},
 two:{index:19,middle:15,ring:-12,little:-8,thumb:0},
 fingers:{index:-10,middle:20,ring:12,little:20,thumb:0},
 cup:{index:32,middle:28,ring:30,little:36,thumb:0}
};
export function articulate(touch,curl,rate){
 const gainArch=.12,arch=(touch==='cup'?.21:0)+gainArch*curl;
 const knuckles=[1,0,-1].map(sign=>hinge(identity,[0,0,12],[1,0,0],sign*arch,sign*gainArch*rate));
 const archAt=y=>knuckles[y< -11?0:y>11?2:1];
 const bones={};
 for(const {name,path,axis} of paths){
   const rest=restAngles[touch]?.[name]??0;
   const gain=rest<0?0:name==='thumb'?.5:1;
   const angle=rest*Math.PI/180+gain*curl;
   const joints=bones[name]=[];
   let b=archAt(path[0][1]);
   for(const [i,f] of (rest<0?extension:flexion)){
     b=hinge(b,path[i],axis,angle*f,gain*rate*f);
     joints.push(b);
   }
 }
 return handPads.map(p=>{
   const {m,omega,v}=bones[p.part]?.[p.station<4?0:p.station<6?1:2]??archAt(p.y);
   // In the time-step loop avoid allocating three scratch vectors per pad.
   const x=m[0]*p.x+m[1]*p.y+m[2]*p.z+m[9];
   const y=m[3]*p.x+m[4]*p.y+m[5]*p.z+m[10];
   const z=m[6]*p.x+m[7]*p.y+m[8]*p.z+m[11];
   const vel=[omega[1]*z-omega[2]*y+v[0],omega[2]*x-omega[0]*z+v[1],omega[0]*y-omega[1]*x+v[2]];
   return {x,y,z,r:p.r,part:p.part,station:p.station,m,omega,vel};
 });
}

// Seat the selected region at first tangency with the undeformed ball.
// Nothing is removed from collision detection, even for a one-finger hit.
export function contactOffset(touch,pads,radius,pad){
 let x=pad,y=0;
 if(touch==='cup')x=22;
 else if(touch!=='palm'){
   const names=touch==='index'?['index']:touch==='two'?['index','middle']:['middle','ring','little'];
   const tips=pads.filter(p=>p.station===8&&names.includes(p.part));
   x=tips.reduce((a,p)=>a+p.x,0)/tips.length-24;
   y=tips.reduce((a,p)=>a+p.y,0)/tips.length;
 }
 let gap=0;
 for(const p of pads){
   const d=(radius+p.r)**2-(p.x-x)**2-(p.y-y)**2;
   if(d>0)gap=Math.max(gap,Math.sqrt(d)-p.z);
 }
 return [x,y,gap];
}
