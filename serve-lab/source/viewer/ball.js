import * as T from 'three';
import {balls,rowsFor} from '../physics/ball-specs.js';
import {layout} from '../physics/grip.js';
import {shell} from '../physics/soft-geometry.js';
const pi=Math.PI,tau=pi*2;
const {sin,cos,round,max,min}=Math;
const cache=new Map();
const color=t=>t?'#ffe014':'#f8fafc';
function surface(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  return c.getContext('2d',{willReadFrequently:true});
}

// The project’s original artwork and map function come from ball-source.js.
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

// Fixed skinning map from a material direction to the three vertices of the
// containing geodesic face. Solve [A B C] w = direction, without normalizing
// sum(w). This exactly reproduces the reference radius under rigid motion.
let surfaceMap;
export function shellLookup(){
  if(surfaceMap)return surfaceMap;
  // Both host balls use identical 642-vertex material topology.
  const {units, faces}=shell('T',3);
  const neighbors=Array.from({length:units.length/3},()=>new Set());
  const incident=neighbors.map(()=>[]), matrix=[];
  for(let k=0;k<faces.length;k+=3){
    const a=faces[k],b=faces[k+1],c=faces[k+2];
    for(const i of [a,b,c]){
      incident[i].push(k);
      for(const j of [a,b,c])if(i!==j)neighbors[i].add(j);
    }
    const m=new T.Matrix3().set(
      units[3*a],units[3*b],units[3*c],
      units[3*a+1],units[3*b+1],units[3*c+1],
      units[3*a+2],units[3*b+2],units[3*c+2]);
    matrix.push(m.invert().elements);
  }
  let vertex=0;
  function locate(x,y,z){
    const value=i=>x*units[3*i]+y*units[3*i+1]+z*units[3*i+2];
    let high=value(vertex),prev;
    do {
      prev=vertex;
      for(const j of neighbors[vertex]){
        const next=value(j);
        if(next>high){vertex=j; high=next;}
      }
    } while(prev!==vertex);
    for(const k of incident[vertex]){
      const m=matrix[k/3];
      const u=m[0]*x+m[3]*y+m[6]*z;
      const v=m[1]*x+m[4]*y+m[7]*z;
      const w=m[2]*x+m[5]*y+m[8]*z;
      if(min(u,v,w)>=-1e-10)return [k,u,v,w];
    }
    throw Error('Unmapped material direction');
  }
  surfaceMap={locate,units,faces};
  return surfaceMap;
}

// Same size, print and pip rows as the project GLB. Reduce each rounded cap
// to its actual apex and one shared fan of shoulders. The full-resolution
// material normal map supplies the curved slope across each shoulder.
function buildSkin(id){
  const grid=layout(id), {rows,count,R,a,h}=grid;
  const {locate,faces,units}=shellLookup();
  const position=[],uv=[],facesOut=[],vertexIds=[],weights=[];
  const directions=[],xOf=i=>3*i;
  function addPoint(x,y,z,r){
    const i=position.length/3, [k,u,v,w]=locate(x,y,z);
    vertexIds.push(xOf(faces[k]),xOf(faces[k+1]),xOf(faces[k+2]));
    weights.push(u*r/R,v*r/R,w*r/R);
    position.push(x*r*.001,z*r*.001,-y*r*.001);
    uv.push(.5+Math.atan2(x,-y)/tau,.5+Math.asin(min(1,max(-1,z)))/pi);
    return i;
  }
  // Register the cap apex indices in exactly the order used in grip.js.
  for(const row of rows)for(let i=0;i<row.n;i++){
    const x=row.x[i],y=row.y[i],z=row.z;
    addPoint(x,y,z,R);
    directions.push(new T.Vector3(x,y,z));
  }
  const shoulders=new Map(),seams=new Map();
  function shoulder(i,j){
    const key=i*count+j;
    if(shoulders.has(key))return shoulders.get(key);
    const pole=directions[i],other=directions[j],dot=pole.dot(other);
    const arc=min(a/R,Math.acos(min(1,dot))*.4925);
    const v=other.clone().addScaledVector(pole,-dot).normalize()
      .multiplyScalar(sin(arc)).addScaledVector(pole,cos(arc));
    const k=addPoint(v.x,v.y,v.z,R-h);
    shoulders.set(key,k);
    return k;
  }
  function duplicate(i,u){
    const id=position.length/3;
    for(let j=0;j<3;j++){
      position.push(position[3*i+j]);
      vertexIds.push(vertexIds[3*i+j]);
      weights.push(weights[3*i+j]);
    }
    uv.push(u,uv[2*i+1]);
    return id;
  }
  function tri(i,j,k){
    const ids=[i,j,k];
    // UVs wrap about the longitude seam. At either pole choose a separate
    // representative longitude per triangle to avoid a stretched stripe.
    const pole=ids.findIndex(a=>a===0||a===count-1);
    const lon=ids.map(a=>uv[2*a]);
    const others=pole<0?lon:lon.filter((_,i)=>i!==pole);
    if(max(...others)-min(...others)>.5)for(let m=0;m<3;m++){
      if(m===pole||lon[m]>.5)continue;
      const a=ids[m];
      lon[m]++;
      if(!seams.has(a))seams.set(a,duplicate(a,lon[m]));
      ids[m]=seams.get(a);
    }
    if(pole>=0)ids[pole]=duplicate(ids[pole],(lon[(pole+1)%3]+lon[(pole+2)%3])/2);
    facesOut.push(...ids);
  }
  function cell(i,j,k){
    if(i===k||j===k)return;
    if(directions[i].dot(new T.Vector3().crossVectors(directions[j],directions[k]))<0)[i,j]=[j,i];
    const ij=shoulder(i,j),ji=shoulder(j,i),jk=shoulder(j,k);
    const kj=shoulder(k,j),ki=shoulder(k,i),ik=shoulder(i,k);
    tri(i,ij,ik); tri(j,jk,ji); tri(k,ki,kj);
    // A central triangle and three surrounding triangles avoid skinny fans.
    tri(ij,jk,ki);tri(ij,ji,jk);tri(jk,kj,ki);tri(ki,ik,ij);
  }
  for(let i=1;i<rows.length;i++){
    const upper=rows[i-1],lower=rows[i];
    let j=0,k=0;
    while(j<upper.n||k<lower.n){
      const p=upper.start+j%upper.n,q=lower.start+k%lower.n;
      const u=(j+.5+upper.odd*.5)/upper.n,v=(k+.5+lower.odd*.5)/lower.n;
      const next=j<upper.n&&(k===lower.n||u<v)?upper.start+(++j)%upper.n:lower.start+(++k)%lower.n;
      cell(p,q,next);
    }
  }
  return {
    rest:Float32Array.from(position),uv:Float32Array.from(uv),
    index:Uint16Array.from(facesOut),anchors:Uint16Array.from(vertexIds),
    weights:Float32Array.from(weights),count,faces,units,radius:.001*R
  };
}

// Avoid faceting at the solver triangle boundaries. Normals follow the
// deformed material mesh, averaged across the faces sharing each vertex.
function shellNormals(p,faces,n){
  n.fill(0);
  for(let k=0;k<faces.length;k+=3){
    const i=3*faces[k],j=3*faces[k+1],l=3*faces[k+2];
    const ax=p[j]-p[i],ay=p[j+1]-p[i+1],az=p[j+2]-p[i+2];
    const bx=p[l]-p[i],by=p[l+1]-p[i+1],bz=p[l+2]-p[i+2];
    const x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;
    for(let h=k;h<k+3;h++){
      const a=3*faces[h];
      n[a]+=x;n[a+1]+=y;n[a+2]+=z;
    }
  }
  for(let i=0;i<n.length;i+=3){
    const scale=1/(Math.hypot(n[i],n[i+1],n[i+2])||1);
    n[i]*=scale;n[i+1]*=scale;n[i+2]*=scale;
  }
}

/**
 * Return an independent Three mesh in meters, +Y up. Input shell arrays are
 * center-relative Blender coordinates in meters, +Z up. Never deform with
 * a spun shell and then apply that same rotation again to mesh.quaternion.
 * The default print faces the server. printYaw=0 preserves the GLB's azimuth.
 */
export function makeBall(id,ghost=false,{printYaw=-pi/2}={}){
  if(id!=='P'&&id!=='T')throw RangeError('Choose P or T for the ball');
  const spec=balls[id];
  if(!cache.has(id))cache.set(id,{skin:buildSkin(id),maps:makeMaps(id,spec.diameter)});
  const {skin,maps}=cache.get(id);
  const {rest,anchors,weights,count,faces,units,radius}=skin;
  const geometry=new T.BufferGeometry();
  const pos=new T.BufferAttribute(rest.slice(),3).setUsage(T.DynamicDrawUsage);
  const nor=new T.BufferAttribute(new Float32Array(rest.length),3).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',pos);
  geometry.setAttribute('normal',nor);
  geometry.setAttribute('uv',new T.BufferAttribute(skin.uv,2));
  geometry.setIndex(new T.BufferAttribute(skin.index,1));
  geometry.boundingSphere=new T.Sphere(new T.Vector3(),radius*1.7);
  geometry.userData.pips=count;
  const map=(ghost?maps.ghost:maps.ink).clone();
  map.offset.x=-printYaw/tau;
  const material=new T.MeshStandardMaterial({
    map,normalMap:maps.normal,roughness:.54,
    transparent:ghost,opacity:ghost?.36:1,depthWrite:!ghost,
  });
  const mesh=new T.Mesh(geometry,material);
  mesh.name=spec.name;
  mesh.userData={ballId:id,diameterMM:spec.diameter,pips:count,pipHeightMM:spec.relief,printYaw};
  mesh.renderOrder=ghost?6:1;
  const nx=new Float32Array(units.length);
  let relaxed=false;
  mesh.deform=(p=null)=>{
    if(!p&&relaxed)return mesh;
    if(p&&p.length!==units.length)throw RangeError('Expected 642 center-relative xyz triplets');
    relaxed=!p;
    if(p)shellNormals(p,faces,nx);
    else pos.array.set(rest);
    const n=p?nx:units,q=pos.array,out=nor.array;
    for(let i=0;i<rest.length;i+=3){
      const a=anchors[i],b=anchors[i+1],c=anchors[i+2];
      const u=weights[i],v=weights[i+1],w=weights[i+2];
      if(p){
        q[i]=p[a]*u+p[b]*v+p[c]*w;
        q[i+1]=p[a+2]*u+p[b+2]*v+p[c+2]*w;
        q[i+2]=-(p[a+1]*u+p[b+1]*v+p[c+1]*w);
      }
      const x=n[a]*u+n[b]*v+n[c]*w,y=n[a+1]*u+n[b+1]*v+n[c+1]*w,z=n[a+2]*u+n[b+2]*v+n[c+2]*w;
      const norm=1/(Math.sqrt(x*x+y*y+z*z)||1);
      out[i]=x*norm;out[i+1]=z*norm;out[i+2]=-y*norm;
    }
    pos.needsUpdate=nor.needsUpdate=true;
    return mesh;
  };
  mesh.dispose=()=>{geometry.dispose();material.map.dispose();material.dispose()};
  return mesh.deform(null);
}
