import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import profiles from './profiles.json' with {type:'json'};
export {profiles};

// Radial offsets start at the nominal inner radius. Each four-number
// instruction gives a point on a circular arc and the arc's end.
export function contour(commands){
 const xy=([x,z])=>new T.Vector2(x+profiles.R,z);
 const points=[xy(commands[0])];
 for(const part of commands.slice(1)){
   if(part.length===2){points.push(xy(part));continue}
   const a=points.at(-1), b=xy(part).sub(a), c=xy(part.slice(2)).sub(a);
   const d=2*b.cross(c), h=b.lengthSq(), k=c.lengthSq();
   const o=new T.Vector2((h*c.y-k*b.y)/d,(k*b.x-h*c.x)/d);
   const v=o.clone().negate();
   const angle=v.angleTo(c.clone().sub(o))*Math.sign(d);
   const steps=Math.ceil(Math.abs(angle)/.1);
   for(let i=1;i<=steps;i++)points.push(v.clone().rotateAround(new T.Vector2(),angle*i/steps).add(o).add(a));
 }
 return points;
}
export function railGeometry(k,start,end,{socket=true}={}){
 const outer=contour(profiles[k].outer);
 const loops=[outer];
 if(socket)loops.push(contour(profiles[k].socket).reverse());
 const shapes=new T.Shape(outer);
 if(socket)shapes.holes.push(new T.Path(loops[1]));
 const pieces=[];
 function add(g){
   const part=g.index?g.toNonIndexed():g;
   part.deleteAttribute('uv');pieces.push(part)
 }
 for(const loop of loops){
   // Lathe runs from +Y to +X after rotation. Reverse the clockwise outer loop.
   const wall=new T.LatheGeometry([...loop].reverse(),Math.max(24,Math.ceil(75*(end-start))),Math.PI/2-end,end-start);
   add(wall.rotateX(Math.PI/2));
 }
 for(const [ang,first] of [[start,true],[end,false]]){
   const face=new T.ShapeGeometry(shapes);
   if(!first){
     const ix=face.index.array;
     for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]];
     face.computeVertexNormals();
   }
   add(face.rotateX(Math.PI/2).rotateZ(ang));
 }
 return mergeGeometries(pieces);
}
