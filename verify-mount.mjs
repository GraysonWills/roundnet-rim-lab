// Regression for the Premier clip that penetrated the rail and was visible
// inside its socket. Treat the hollow as filled so hidden parts fail too.
// This vertex test complements the solid intersections in the CAD generator.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {surfaces} from './dist/sections.js';
import {premierCrownMM} from './dist/grip.js';
import {profiles,contour} from './rail.js';
import {mounts,frameBalance} from './dist/mounts.js';
import {deck,run} from './dist/impact.js';
import {installed,clampPart} from './hardware.js';

const [original,titan,premier]=['solids','titan','premier'].map(k=>
 JSON.parse(gunzipSync(readFileSync('dist/'+k+'.bin'))));
const cad={...original,...titan,...premier};
const {radius}=mounts.P;
assert.equal(radius,498.2);
assert.equal(mounts.T.radius,484.2);
const points=surfaces.P.map(([x,z])=>[x*1000,z*1000]);
// Keep the collision hull, rendered section, pip curvature and jaw faces in sync.
assert.equal(mounts.P.id,'P07');
const rendered=contour(profiles.P.outer);
assert.equal(rendered.length,points.length);
for(const [i,[r,z]] of points.entries()){
 assert(Math.hypot(rendered[i].x-r,rendered[i].y-z)<.0001);
}
assert(Math.abs(premierCrownMM-7.867713)<.0001);
const outer=profiles.P.outer;
const crest=rendered.reduce((a,b)=>a.y>b.y?a:b);
assert(Math.abs(crest.x-profiles.R-12.93965882)<1e-6);
const socket=contour(profiles.P.socket).map(p=>p.x-profiles.R);
assert(Math.abs((Math.min(...socket)+Math.max(...socket))/2-19)<1e-6);
for(const [angle,a,b] of [[7,outer[1].slice(2),outer[2]],[-31,outer[4].slice(2),outer[5]]]){
 const slope=(b[0]-a[0])/(b[1]-a[1]);
 assert(Math.abs(Math.atan(slope)*180/Math.PI-angle)<1e-6);
}
// The upper outside corner of the provisional socket (radius 4 mm)
// lies just under 1 mm from the 31° tangent. Guard against breakthrough.
const normal=31*Math.PI/180, corner=profiles.P.socket[3];
const margin=(outer[5][0]-corner[0])*Math.cos(normal)
             +(outer[5][1]-corner[1]+4)*Math.sin(normal)-4;
assert(Math.abs(margin-.98155764)<1e-6);
// A 7°/31° jaw at the previous height barely cleared the web. Verify
// that both outer bearing patches actually moved down in the CAD asset.
const pads=cad.PremierPads[0];
for(const y of [-64,38.75]){
 const zs=[];
 for(let i=0;i<pads.length;i+=3){
   if(pads[i]>-16&&Math.abs(pads[i+1]-y)<4.01)zs.push(pads[i+2]);
 }
 assert.deepEqual([Math.min(...zs),Math.max(...zs)],[-44,-34]);
}
// Use finite segments for the sampled curved rail.
const edges=points.slice(1).map(([x,z],i)=>{
 const dx=points[i][0]-x,dz=points[i][1]-z;
 return [x,z,dx,dz,1/(dx*dx+dz*dz)];
});
function penetration([coords],offset,angle){
 const [cx,cz]=offset,c=Math.cos(angle),s=Math.sin(angle);
 let nearest=Infinity;
 for(let i=0;i<coords.length;i+=3){
   const dx=coords[i]-cx,dz=coords[i+2]-cz;
   const r=Math.hypot(radius+cx+dx*c-dz*s,coords[i+1]),z=cz+dx*s+dz*c;
   if(r>530||r<433||z>20||z< -75)continue;
   let inside=false,d2=Infinity;
   for(const [px,pz,u,v,inv] of edges){
     const x=r-px,y=z-pz,t=Math.max(0,Math.min(1,(u*x+v*y)*inv));
     if((pz>z)!==(pz+v>z)&&x<u*y/v)inside=!inside;
     d2=Math.min(d2,(x-t*u)**2+(y-t*v)**2);
   }
   nearest=Math.min((inside?-1:1)*Math.sqrt(d2),nearest);
 }
 return -nearest;
}
assert(penetration(original.CarrierP,[0,0],0)>1,'archived carrier must fail');
for(const h of ['T','P']){
 const f=frameBalance({host:h,withLip:true}),r=run({host:h,record:false});
 assert(Math.abs(f.mass-r.M)<1e-12&&Math.abs(f.x-r.cm[0])<1e-12);
}
for(const lock of ['pin','screw']){
 assert.equal(Object.keys(cad).filter(k=>clampPart(k,'P')).length,5);
 for(const angle of [12,17,22,27,32]){
   const a=(angle-12)*Math.PI/180;
   const theta=a+Math.asin((-44.4+44*Math.sin(a)+38*Math.cos(a))/9.5);
   for(const [k,mesh] of Object.entries(cad)){
     if(!installed(k,'P',lock))continue;
     const wheel=/^(Dial|Drive)/.test(k),ramp=/^(Deck|Rocker)/.test(k);
     const depth=penetration(mesh,wheel?[61,-51]:ramp?[17,-13]:[0,0],wheel?theta:ramp?a:0);
     assert(depth<.015,k+' entered Premier rail at '+angle+'° by '+depth+' mm');
     if(k==='PremierPads')assert(Math.abs(depth)<.015);
     if(k==='CarrierP'||k==='PremierJaw')assert(Math.abs(depth+1.5)<.02);
   }
   const p=deck(angle,'P'),t=deck(angle,'T');
   assert(p.every(([x,z],i)=>Math.abs(x-t[i][0]-.014)<1e-12&&z===t[i][1]));
 }
}
console.log('Both lock types and five stops clear the Premier section. Verified 14 mm contact offset and mass balance.');
