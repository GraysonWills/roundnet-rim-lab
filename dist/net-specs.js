import {meshPitchMM,cordRadiusMM} from './ball-specs.js';

// Premier specifies nylon for its replacement mesh. Spikeball identifies a
// TITAN-specific net without publishing its fiber or a force-extension curve.
// https://www.premierspike.com/products/replacement-netting
// https://www.spikeball.com/products/titan-set-net
// Each row is a sensitivity case for a finished, braided strand. Stretch is
// axial force per unit strain (N), dashpot is N s/m, damping is 1/s, friction
// is dimensionless, contactK is N/m. No row is a measured manufacturer law.
export const netMaterials={
 reference:{name:'Reference braid',stretch:16,dashpot:.035,damping:36,friction:.12,contactK:1200,massRatio:1},
 nylon:{name:'Nylon braid',stretch:16,dashpot:.035,damping:36,friction:.12,contactK:1200,massRatio:1},
 polyester:{name:'Firm polyester braid',stretch:24,dashpot:.030,damping:30,friction:.11,contactK:1450,massRatio:1.2},
 elastic:{name:'Elastic core',stretch:10,dashpot:.045,damping:48,friction:.16,contactK:870,massRatio:.95}
};
// Limits describe the model's adjustment range. Physical clip fit still
// requires checking the actual installed cord, seam, hook and jaw clearances.
export const netLimits={netRadius:[425,457.2],netCount:[23,39],cordDiameter:[1.5,3.5]};
function dimension(q,key,defaultValue){
 const value=q[key]??defaultValue,[lo,hi]=netLimits[key];
 if(!Number.isFinite(value)||value<lo||value>hi)throw RangeError(key+' must be between '+lo+' and '+hi);
 return value;
}
export function netSpec(q={}){
 const material=q.netMaterial??'reference';
 if(!Object.hasOwn(netMaterials,material))throw RangeError('Unknown net material');
 const base=netMaterials[material],radiusMM=dimension(q,'netRadius',457.2);
 const count=dimension(q,'netCount',31),diameter=dimension(q,'cordDiameter',2*cordRadiusMM);
 if(!Number.isInteger(count)||count%2!==1)throw RangeError('Choose an odd cord count');
 const half=(count-1)/2,pitchMM=radiusMM/(half+1);
 const scale=diameter/(2*cordRadiusMM),area=scale*scale,spacing=pitchMM/meshPitchMM;
 return {
   material,name:base.name,count,half,radius:radiusMM*.001,pitch:pitchMM*.001,
   cordRadius:diameter*.0005,tension:q.tension??2.3,
   // At fixed construction, EA and mass per length scale with area.
   // The legacy nodal mass includes both strands per pitch of weave.
   stretch:base.stretch*area,nodeMass:.000105*base.massRatio*area*spacing,
   dashpot:base.dashpot*area/spacing,damping:base.damping,friction:base.friction,
   // Keep the shell cell's footprint fixed and add the change in strand radius.
   contactK:base.contactK*scale,contactWidth:.0057+(diameter-2*cordRadiusMM)*.0005,
   bridge:(457.2-radiusMM)*.001
 };
}

// A circular field cut from two square arrays. Crossings share one vertical
// degree of freedom. The wrap carries each fixed end to the existing frame.
// Preserve the original run and node order for recorded 31-cord replays.
export function netWeave(q={}){
 const spec=netSpec(q),{half,pitch}=spec;
 const points=[],index=new Map(),edges=[],runs=[];
 const vertex=(x,y,locked)=>{
   const key=x+','+y;
   if(!index.has(key))index.set(key,points.push([x*pitch,y*pitch,locked?1:0])-1);
   return index.get(key);
 };
 for(const trans of [false,true])for(let j=-half;j<=half;j++){
   const extent=Math.sqrt((half+1)**2-j*j),line=[];
   const point=(u,k)=>trans?vertex(j,u,k):vertex(u,j,k);
   line.push(point(-extent,true));
   for(let i=1-Math.ceil(extent);i<extent;i++)line.push(point(i,false));
   line.push(point(extent,true));
   for(let i=1;i<line.length;i++){
     const a=points[line[i-1]],b=points[line[i]];
     edges.push([line[i-1],line[i],Math.hypot(b[0]-a[0],b[1]-a[1])]);
   }
   runs.push(line);
 }
 return {points,runs,edges:new Float64Array(edges.flat()),spec};
}
