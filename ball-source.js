import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {balls,rowsFor} from './dist/ball-specs.js';
const pi=Math.PI,tau=pi*2;
const {sin,cos,round,max,min}=Math;
const cache=new Map();
const color=t=>t?'#ffe014':'#f8fafc';
function surface(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  return c.getContext('2d',{willReadFrequently:true});
}

// Approximate the printed graphics in the orthographic front view. The
// outline, ink and rubber then share one surface coordinate system.
function artwork(host,ghost){
  const atlas=host==='T',c=surface(1024,1024);
  const base=ghost?'#bcecff':color(atlas),ink=ghost?'#256296':atlas?'#111114':'#0970e4';
  c.fillStyle=base;c.fillRect(0,0,1024,1024);
  c.translate(512,512);c.scale(5.12,5.12);
  const fill=(path,col)=>{c.fillStyle=col;c.fill(new Path2D(path))};
  if(atlas){
    fill('M-4 -92 C-44 -92 -76 -63 -75 -13 C-74 9 -44 69 -82 44 C-61 85 -14 92 21 66 C48 46 77 -1 77 46 C101 7 82 -37 48 -55 C27 -67 -49 -59 -4 -92Z',ink);
    fill('M-56 -34 L-9 -43 C17 -47 40 -28 43 -2 L35 0 L43 6 C40 28 20 44 -2 44 C-26 44 -43 26 -44 3 L-36 3 L-44 -4 L-41 -17 Z',base);
    fill('M-30 -26 L-5 -30 Q16 -32 28 -15 L-1 -12 L29 9 Q18 31 -3 32 Q-20 32 -29 17 L0 16 L-31 -6 L-25 -18 L-32 -25Z',ink);
  }else{
    c.strokeStyle=ink;c.lineWidth=4.6;
    for(let i=0;i<12;i++){
      c.beginPath();c.arc(0,0,72.8,i*pi/6+.054,(i+1)*pi/6-.054);c.stroke();
    }
    fill('M0 -32 C10 -32 18 -48 33 -48 Q48 -48 48 -33 C48 -19 32 -10 32 0 C32 10 48 18 48 33 Q48 48 33 48 C19 48 9 32 0 32 C-9 32 -19 48 -33 48 Q-48 48 -48 33 C-48 19 -32 10 -32 0 C-32 -10 -48 -19 -48 -33 Q-48 -48 -33 -48 C-18 -48 -10 -32 0 -32 Z',ink);
    c.transform(1,0,-.176,1,0,0);
    fill('M-21 -25 H6 Q14 -25 14 -17 Q14 -9 6 -9 H-14 V0 H-21 V-14 H5 Q8 -14 8 -17 Q8 -20 5 -20 H-17 Q-20 -20 -21 -25Z',base);
    fill('M25 -3 Q23 2 18 2 H3 Q0 2 0 5 Q0 8 3 8 H17 Q23 8 23 13 H2 Q-6 13 -6 5 Q-6 -3 2 -3Z M-7 18 H25 Q23 24 17 24 H-7Z',base);
  }
  return c.getImageData(0,0,1024,1024).data;
}

function texture(canvas,sRGB=false){
  const map=new T.CanvasTexture(canvas);
  if(sRGB)map.colorSpace=T.SRGBColorSpace;
  map.wrapS=T.RepeatWrapping;map.anisotropy=4;
  return map;
}

// One material atlas. The detailed mesh uses the pure ink map. At the
// smaller replay scale the matching normal map avoids shimmering subpixels.
function makeMaps(host,diameter){
  const w=2048,h=w/2,rows=rowsFor(host,diameter),bands=rows.length-1;
  const {pipRadius,relief}=balls[host],R=diameter/2;
  const ink=artwork(host,false),ice=artwork(host,true);
  const ctx=[surface(w,h),surface(w,h),surface(w,h)];
  const pixels=ctx.map(c=>c.createImageData(w,h)),[a,b,n]=pixels.map(x=>x.data);
  const phi=Array.from({length:w},(_,i)=>tau*((i+.5)/w-.5));
  const xx=phi.map(sin);
  for(let y=0;y<h;y++){
    const t=(y+.5)/h,theta=pi*t,rad=sin(theta),z=cos(theta),row=rows[round(t*bands)];
    const length=R*rad*tau/row.n,dy=R*(row.a-theta);
    const iy=1024*min(1023,max(0,Math.floor((1-z)*512)));
    for(let x=0;x<w;x++){
      const u=(x+.5)/w-.5;
      const q=u*row.n-row.odd/2,dx=(q-round(q))*length;
      const v=(dx*dx+dy*dy)/(pipRadius*pipRadius);
      const slope=v<1?3*relief*Math.sqrt(1-v)/(pipRadius*pipRadius):0;
      const nx=dx*slope,ny=dy*slope,nz=127.5/Math.sqrt(1+nx*nx+ny*ny);
      const j=(x+y*w)*4;
      n[j]=128+nx*nz;n[j+1]=128+ny*nz;n[j+2]=128+nz;n[j+3]=255;
      const k=Math.abs(u)>.25?0:4*(iy+min(1023,max(0,Math.floor((1+xx[x]*rad)*512))));
      for(let f=0;f<3;f++){a[j+f]=ink[k+f];b[j+f]=ice[k+f]}
      a[j+3]=b[j+3]=255;
    }
  }
  ctx.forEach((c,i)=>c.putImageData(pixels[i],0,0));
  return {ink:texture(ctx[0].canvas,true),ghost:texture(ctx[1].canvas,true),normal:texture(ctx[2].canvas)};
}
const V=(...p)=>new T.Vector3(...p);
const low=new T.SphereGeometry(1,120,64).rotateX(pi/2).rotateZ(-pi/2);

// Build a watertight skin. Each pair of staggered rows is triangulated.
// Split each triangle at the edge midpoints and centroid, then draw a
// rounded pip within each resulting cell. Welded positions are shared at
// cell boundaries. Only the UV seam duplicates positions.
export function detailedSkin(host){
  const {diameter,pipRadius,relief}=balls[host],R=diameter/2;
  const rows=rowsFor(host),points=[],neighbors=[],faces=[];
  for(const row of rows){
    row.start=points.length;
    for(let j=0;j<row.n;j++){
      const a=tau*(j+row.odd*.5)/row.n;
      points.push(V(sin(row.a)*sin(a),-sin(row.a)*cos(a),cos(row.a)));
      neighbors.push([]);
    }
  }
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i];
    let j=0,k=0;
    while(j<a.n||k<b.n){
      const p=a.start+j%a.n,q=b.start+k%b.n;
      const na=(j+.5+a.odd*.5)/a.n,nb=(k+.5+b.odd*.5)/b.n;
      const next=(j<a.n&&(k===b.n||na<nb))?a.start+(++j)%a.n:b.start+(++k)%b.n;
      if(next!==p&&next!==q)faces.push([p,q,next]);
    }
  }
  const positions=[],normals=[],uv=[],indices=[],seams=new Map();
  const vert=(v,rad,normal=v)=>{
    positions.push(v.x*rad,v.y*rad,v.z*rad);
    normals.push(normal.x,normal.y,normal.z);
    uv.push(.5+Math.atan2(v.x,-v.y)/tau,.5+Math.asin(min(1,max(-1,v.z)))/pi);
    return positions.length/3-1;
  };
  function tri(a,b,c){
    const lo=min(uv[a*2],uv[b*2],uv[c*2]),hi=max(uv[a*2],uv[b*2],uv[c*2]);
    if(hi-lo<.5){indices.push(a,b,c);return}
    for(const j of [a,b,c]){
      if(uv[j*2]>.5){indices.push(j);continue}
      if(!seams.has(j)){
        seams.set(j,positions.length/3);
        positions.push(positions[j*3],positions[j*3+1],positions[j*3+2]);
        normals.push(normals[j*3],normals[j*3+1],normals[j*3+2]);
        uv.push(uv[j*2]+1,uv[j*2+1]);
      }
      indices.push(seams.get(j));
    }
  }
  const bottom=1-relief/R, edges=new Set();
  function shared(ids){
    const dir=ids.reduce((d,i)=>d.add(points[i]),V()).normalize();
    const ref={dir,id:vert(dir,bottom)};
    for(const id of ids)neighbors[id].push(ref);
  }
  for(const face of faces){
    shared(face);
    for(let k=0;k<3;k++){
      const p=face[k],q=face[(k+1)%3],key=min(p,q)*points.length+max(p,q);
      if(!edges.has(key)){shared([p,q]);edges.add(key)}
    }
  }
  for(let i=0;i<points.length;i++){
    const pole=points[i],apex=vert(pole,1),around=neighbors[i];
    const east=V().crossVectors(Math.abs(pole.z)>.98?V(0,1,0):V(0,0,1),pole).normalize();
    const north=V().crossVectors(pole,east);
    const angle=({dir})=>Math.atan2(north.dot(dir),east.dot(dir));
    around.sort((p,q)=>angle(p)-angle(q));
    const rings=around.map(({dir,id})=>{
      const proj=dir.dot(pole),unit=dir.clone().addScaledVector(pole,-proj).normalize();
      const width=min(pipRadius,R*Math.acos(min(proj,1))*.985);
      const row=[apex];
      for(const f of [.44,.78,1]){
        const a=width*f/R,cap=(1-f*f)**1.5;
        const d=pole.clone().multiplyScalar(cos(a)).addScaledVector(unit,sin(a));
        const slope=3*relief*f*Math.sqrt(1-f*f)/width;
        const normal=d.clone().addScaledVector(unit,slope).normalize();
        row.push(vert(d,bottom+cap*relief/R,normal));
      }
      row.push(id);return row;
    });
    for(let j=0;j<rings.length;j++){
      const a=rings[j],b=rings[(j+1)%rings.length];
      tri(apex,a[1],b[1]);
      for(let k=1;k<a.length-1;k++){
        tri(a[k],a[k+1],b[k+1]);tri(a[k],b[k+1],b[k]);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);geo.userData.pips=points.length;
  return geo;
}
export function makeBall(host,ghost=false,detail=false,smooth=false,diameter=balls[host].diameter){
  const key=host+diameter;
  if(!cache.has(key)){
    if(cache.size>=4){
      const first=cache.keys().next().value,old=cache.get(first);
      for(const m of [old.ink,old.ghost,old.normal])m.dispose();
      cache.delete(first);
    }
    cache.set(key,makeMaps(host,diameter));
  }
  const maps=cache.get(key);
  if(detail&&!maps.skin)maps.skin=detailedSkin(host);
  const m=new T.MeshStandardMaterial({
    map:ghost?maps.ghost:maps.ink,normalMap:detail||smooth?null:maps.normal,
    roughness:.54,transparent:ghost,opacity:ghost?.63:1,depthWrite:!ghost
  });
  const ball=new T.Mesh(detail?maps.skin:low,m);
  ball.name=balls[host].name;
  ball.renderOrder=ghost?6:1;
  return ball;
}

// glTF is Y up and uses meters. Bake the transformation into a private
// copy so a download cannot alter the viewer's normalized geometry.
export async function saveBall(host){
  const shape=makeBall(host,false,true);
  const r=balls[host].diameter/2000;
  shape.geometry=shape.geometry.clone().scale(r,r,r).rotateX(-Math.PI/2);
  try{
    return await new GLTFExporter().parseAsync(shape,{binary:true,trs:false});
  }finally{
    shape.geometry.dispose();shape.material.dispose();
  }
}
