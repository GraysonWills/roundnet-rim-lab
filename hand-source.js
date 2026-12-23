import * as T from 'three';
import {digits,handPads} from './dist/hand-pads.js';

// Right hand in the same local coordinates as the collision pads. Sweep the
// phalanges through their pad centers, then extract one continuous skin.
// Dimensions, pose and skin appearance are illustrative.
const {abs,sqrt,min,max,floor,exp,cos,sin,PI}=Math;
const V=(...p)=>new T.Vector3(...p);
const D=1.65, X=-197.4, Y=-64.4, Z=-17.1, nx=205, ny=98, nz=75, plane=nx*ny;
const at=(x,y,z)=>x+nx*y+plane*z;
const gauss=t=>exp(-t*t);
const clamp=t=>min(1,max(0,t));
const interpolate=(a,b,t)=>a+(b-a)*t;
function blend(a,b,w){
  const gap=max(0,w-abs(a-b));
  return min(a,b)-gap*gap/(4*w);
}

// Along the wrist, palm and metacarpals: x, y offset, half breadth,
// lower and upper surface, exponent of the cross section.
const sections=[
 [-195,-7,40,20,92,2.1],[-150,-4,37,13,78,2.08],
 [-110,-2,33,8.2,64,2.05],[-80,-1,30,5.8,51,2.12],
 [-60,-1,29.5,4.6,41,2.26],[-49,-1,30.5,3,36,2.37],
 [-37,0,32,1,32,2.5],[-21,1,35,.35,30,2.87],
 [-3,1.8,38,0,28.6,3.1],[17,.5,40.8,-.15,27.9,3.35],
 [29,.4,40,-.1,26.8,3],[37,1.7,37,.7,24,2.65],
 [43,3,33,2,21,2.5],[49,4,23,5,17,2.25],[52,5,13,7,13,2]
];
function profile(x){
  let j=0;
  while(j<sections.length-2&&x>sections[j+1][0])j++;
  const a=sections[j],b=sections[j+1],c=sections[max(0,j-1)],d=sections[min(sections.length-1,j+2)];
  const h=b[0]-a[0],u=clamp((x-a[0])/h),w=u*u*(3-2*u);
  return a.map((n,k)=>interpolate(n,b[k],w)+h*u*(1-u)*(
      (1-u)*(b[k]-c[k])/(b[0]-c[0])-u*(d[k]-a[k])/(d[0]-a[0])));
}
function field(){
  const out=new Float32Array(nx*ny*nz).fill(100);
  for(let i=1;i<nx-1;i++){
    const x=X+D*i;
    if(x< -185||x>57)continue;
    const [,cy,b,lo,hi,power]=profile(x);
    for(let j=1;j<ny-1;j++){
      const y=Y+D*j,side=(y-cy)/b;
      if(abs(side)>1.32)continue;
      // Extensor tendons and the prominent heads of the metacarpals.
      let top=hi;
      for(const [name,points] of Object.entries(digits)){
        if(name==='thumb')continue;
        const [cx,yy]=points[0];
        top+=1.25*gauss((y-yy*(.73+x/125))/3.9)*gauss((x+1)/43)
          +3.2*gauss((x-cx)/8)*gauss((y-yy)/7.5);
      }
      const bottom=lo+.13*gauss((x+11)/18)*gauss((y+3)/12)
        -.54*gauss((x+11)/23)*gauss((y+24)/10);
      const rz=(top-bottom)/2,cz=(top+bottom)/2,v=abs(side)**power;
      for(let k=max(1,floor((bottom-Z-12)/D));k<min(nz-1,(top-Z+12)/D);k++){
        const z=Z+k*D;
        const edge=rz*((v+abs((z-cz)/rz)**power)**(1/power)-1);
        out[at(i,j,k)]=max(edge+max(0,(-x-132)/11),-183-x,x-51);
      }
    }
  }
  // Piecewise tapered swept spheres. Only evaluate cells inside each
  // segment's local bounds so the lateral webbing blends without seams.
  function sweep(points,w){
    const f=new Map();
    for(let q=1;q<points.length;q++){
      const [x,y,z,r]=points[q-1], [u,v,t,s]=points[q];
      const dx=u-x,dy=v-y,dz=t-z,m=1/(dx*dx+dy*dy+dz*dz),pad=max(r,s)+w;
      for(let k=max(1,floor((min(z,t)-Z-pad)/D));k<min(nz-1,(max(z,t)-Z+pad)/D);k++){
        const c=Z+k*D-z;
        for(let j=max(1,floor((min(y,v)-Y-pad)/D));j<min(ny-1,(max(y,v)-Y+pad)/D);j++){
          const b=Y+j*D-y;
          for(let i=max(1,floor((min(x,u)-X-pad)/D));i<min(nx-1,(max(x,u)-X+pad)/D);i++){
            const a=X+i*D-x,h=clamp((a*dx+b*dy+c*dz)*m);
            const dist=sqrt((a-h*dx)**2+(b-h*dy)**2+(c-h*dz)**2)-interpolate(r,s,h);
            const idx=at(i,j,k);
            if(dist<w&&dist<(f.get(idx)??100))f.set(idx,dist);
          }
        }
      }
    }
    for(const [idx,value] of f)out[idx]=blend(out[idx],value,w);
  }
  sweep([[-36,18,14.8,12.5],[-23,23,13.6,13.3],[-8,26,12,13],[4,29,11.25,11.6],[15,28,11.8,10.7]],3.1);
  sweep([[-27,-18,13.7,12],[-9,-26,12.1,12.1],[8,-28,11.65,11.6],[15,-27,11.6,11]],3.25);
  sweep([[-10,33,14,11],[4,44,14,8.5],[20,36,14,7]],8);
  for(const path of Object.values(digits))sweep(path,3.55);
  return out;
}

// A surface-net vertex at each cut cell. The four cells sharing a crossing
// form one outward-facing quad, including the web between adjacent fingers.
function surface(f){
  const ids=new Int32Array(f.length),xyz=[],faces=[];
  const edges=[1,nx,plane],corners=[0,1,nx,nx+1,plane,plane+1,plane+nx,plane+nx+1];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const idx=at(i,j,k),negative=f[idx]<0;
    let cut=false;
    for(let c=1;c<8;c++)if((f[idx+corners[c]]<0)!==negative){cut=true;break}
    if(!cut)continue;
    let x=0,y=0,z=0,count=0;
    for(let c=0;c<7;c++){
      const q=idx+corners[c],a=f[q];
      for(let axis=0;axis<3;axis++){
        if(c&(1<<axis))continue;
        const b=f[q+edges[axis]];
        if((a<0)===(b<0))continue;
        const u=a/(a-b);
        x+=(c&1)+(axis===0?u:0);
        y+=((c>>1)&1)+(axis===1?u:0);
        z+=((c>>2)&1)+(axis===2?u:0);
        count++;
      }
    }
    const a=ids[idx]=xyz.length/3;
    xyz.push(X+D*(i+x/count),Y+D*(j+y/count),Z+D*(k+z/count));
    for(let axis=0;axis<3;axis++){
      if((f[idx+edges[axis]]<0)===negative)continue;
      const u=edges[(axis+1)%3],v=edges[(axis+2)%3];
      const b=ids[idx-u],c=ids[idx-u-v],d=ids[idx-v];
      if(negative)faces.push(a,b,c,a,c,d);else faces.push(a,d,c,a,c,b);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

function skinTone(g){
  const colors=[],p=g.attributes.position,n=g.attributes.normal;
  const base=new T.Color(0xb97550),warm=new T.Color(0xcf7b5c),inside=new T.Color(0xe49d76);
  const shade=base.clone(),axes=Object.values(digits).map(s=>[0,4,6,8].map(i=>s[i]));
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),flat=n.getZ(i),palm=clamp(-flat+.15)*clamp((x+84)/56);
    let blush=0,depth=0;
    if(x> -40){
      for(const path of axes)for(let j=0;j<path.length;j++){
        const [u,v,t,r]=path[j],a=x-u,b=y-v,c=z-t;
        if(abs(a)>21||abs(b)>17)continue;
        const d=sqrt(a*a+b*b+c*c);
        blush=max(blush,gauss(d/(1.55*r)));
        if(j>0&&j<3){
          const [pu,pv,pt]=path[j-1],dx=u-pu,dy=v-pv,dz=t-pt;
          const longitudinal=(a*dx+b*dy+c*dz)/sqrt(dx*dx+dy*dy+dz*dz);
          depth+=.13*gauss((d-r)/2.8)*(gauss(longitudinal/1.1)+.6*gauss((longitudinal+2.8)/1.2));
        }
      }
      depth+=.08*palm*(gauss((x-19+y*.15-.005*y*y)/1.4)*gauss((y+12)/26)
             +gauss((y-11-.46*x-.012*x*x)/1.45)*gauss((x+6)/25));
    }
    if(x<-40)depth+=.06*palm*(gauss((x+54+.015*y*y)/1.4)+gauss((x+59+.015*y*y)/1.5));
    shade.copy(base).lerp(warm,blush*.75).lerp(inside,palm*.8).multiplyScalar(1-depth);
    colors.push(shade.r,shade.g,shade.b);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
}

function nail(name,path,f){
  const tip=V(...path.at(-1).slice(0,3)),r=path.at(-1)[3];
  const along=tip.clone().sub(V(...path.at(-3).slice(0,3))).normalize();
  const up=name==='thumb'?V(-.52,.88,.44):V(0,0,1);
  const across=V().crossVectors(up,along).normalize(),normal=V().crossVectors(along,across);
  const xyz=[],faces=[],colors=[],segments=18;
  const bed=new T.Color(0xe29b84),edge=new T.Color(0xf8d3b4),shade=bed.clone();
  // Conform the nail bed to the same implicit surface used for the fingertip.
  function sample(p){
    const x=(p.x-X)/D,y=(p.y-Y)/D,z=(p.z-Z)/D,i=floor(x),j=floor(y),k=floor(z);
    const q=at(i,j,k);
    const row=b=>interpolate(f[q+b],f[q+b+1],x-i);
    return interpolate(interpolate(row(0),row(nx),y-j),interpolate(row(plane),row(plane+nx),y-j),z-k);
  }
  for(let i=0;i<=segments;i++)for(let j=0;j<=segments;j++){
    const u=2*i/segments-1,v=2*j/segments-1;
    const a=u*(1-.21*v**4), b=v*(1-.15*u**4);
    const p=tip.clone().addScaledVector(along,r*(.80*a-.33)).addScaledVector(across,r*.615*b);
    let lo=0,hi=2*r;
    for(let l=0;l<10;l++){
      const m=(lo+hi)/2;
      if(sample(p.clone().addScaledVector(normal,m))<0)lo=m;else hi=m;
    }
    p.addScaledVector(normal,lo+.12+.16*(1-b*b));
    xyz.push(...p.toArray());
    shade.copy(bed).lerp(edge,clamp(10*(u-.78))+.31*clamp(9*(-a-.78)));
    colors.push(shade.r,shade.g,shade.b);
    const n=i*(segments+1)+j;
    if(i*j)faces.push(n-segments-2,n-1,n,n-segments-2,n,n-segments-1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setIndex(faces);g.computeVertexNormals();
  return g;
}

// A soft, ribbed compression cuff marks the truncated forearm.
function cuff(){
  const vertices=[],faces=[],colors=[],edges=96;
  const dye=new T.Color(0x234354),seam=new T.Color(0x43898b),shade=dye.clone();
  const bands=[[-428,8],[-424,9],[-370,9.5],[-338,7.5],[-326,9.5],[-315,6],[-271,5.6],
               [-246,4.1],[-239,6],[-230,4.7],[-217,4],[-204,3],[-195,2.6],[-190,2.4],[-184,2.4],[-164,2.35],[-144,2.3],
               [-124,2.3],[-123,2.6],[-120,2.6],[-119,2.2],[-113,2.25],[-111,2.5],[-110,2],[-110,0],[-111,-4]];
  for(let i=0;i<bands.length;i++){
    const [x,margin]=bands[i],[,cy,r,lo,hi,power]=profile(x);
    const run=max(0,-x-195);
    for(let j=0;j<edges;j++){
      const a=2*PI*j/edges,d=margin+.19*(j%2),round=t=>Math.sign(t)*abs(t)**(2/power);
      vertices.push(x,cy-run*.12+(r+d)*round(cos(a)),(hi+lo)/2+run*.32+((hi-lo)/2+d)*round(sin(a)));
      shade.copy(x===-123||x===-120?seam:dye).multiplyScalar(1+.045*(j%2));
      colors.push(shade.r,shade.g,shade.b);
      const a1=i*edges+j,b1=i*edges+(j+1)%edges;
      if(i)faces.push(a1-edges,b1-edges,a1,a1,b1-edges,b1);
    }
  }
  for(let j=1;j<edges-1;j++)faces.push(0,j+1,j);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setIndex(faces);g.computeVertexNormals();
  return g;
}
// Blend the shell through the same moving phalanges as the collision pads.
// Cache neutral-skin weights once. Far from the web, adjacent fingers can
// flex independently. Nail beds move rigidly with the distal phalanx.
function bindSkin(geo){
  const p=geo.attributes.position,weights=[];
  const sorted=new Array(4),d=new Array(4);
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    if(x< -52)continue;
    d.fill(Infinity);
    for(let j=0;j<handPads.length;j++){
      const h=handPads[j],r=(x-h.x)**2+(y-h.y)**2+(z-h.z)**2-h.r*h.r;
      if(r>=d[3])continue;
      let k=3;
      for(;k&&r<d[k-1];k--){d[k]=d[k-1];sorted[k]=sorted[k-1]}
      d[k]=r;sorted[k]=j;
    }
    const fade=clamp((x+52)/24),web=clamp((84-max(x,y))/28),nearest=d[0];
    let sum=0;
    for(let j=0;j<4;j++){
      const related=handPads[sorted[j]].part===handPads[sorted[0]].part;
      sum+=d[j]=exp((nearest-d[j])/(56+80*web))*(related?1:web);
    }
    const row=[3*i,1-fade];
    for(let j=0;j<4;j++)if(d[j])row.push(sorted[j],fade*d[j]/sum);
    weights.push(row);
  }
  return weights;
}

function bendSkin(geo,source,weights,bones){
  const dst=geo.attributes.position,xyz=dst.array,rest=source.attributes.position.array;
  if(!bones)xyz.set(rest);
  else for(const row of weights){
    const i=row[0],x=rest[i],y=rest[i+1],z=rest[i+2];
    let a=row[1]*x,b=row[1]*y,c=row[1]*z;
    for(let j=2;j<row.length;j+=2){
      const m=bones[row[j]].m,f=row[j+1];
      a+=f*(m[0]*x+m[1]*y+m[2]*z+m[9]);
      b+=f*(m[3]*x+m[4]*y+m[5]*z+m[10]);
      c+=f*(m[6]*x+m[7]*y+m[8]*z+m[11]);
    }
    xyz[i]=a;xyz[i+1]=b;xyz[i+2]=c;
  }
  dst.needsUpdate=true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
}
let template,weights;
export function makeHand(){
  if(!template){
    const root=new T.Group();root.name='Striking hand';
    function add(name,geo,roughness){
      const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness}));
      m.name=name;m.castShadow=m.receiveShadow=true;root.add(m);
    }
    const f=field(),skin=surface(f);
    skinTone(skin);add('Skin',skin,.67);
    for(const [name,path] of Object.entries(digits))add(name+' nail',nail(name,path,f),.4);
    add('Cuff',cuff(),.9);
    template=root;
  }
  const root=template.clone(),skin=root.getObjectByName('Skin');
  const source=skin.geometry;
  skin.geometry=source.clone();
  const nails=Object.keys(digits).map(name=>[root.getObjectByName(name+' nail'),
    handPads.findIndex(p=>p.part===name&&p.station===8)]);
  let previous=null;
  root.applyPose=pose=>{
    const {center,u,v,w,sign=1,bones=null}=pose;
    // Keep the quaternion right-handed. Reflect through a local scale for
    // left-handed strokes so the skin, nails and forearm mirror together.
    root.scale.y=sign;
    root.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(...u),V(...v).multiplyScalar(sign),V(...w)));
    root.position.set(...center).multiplyScalar(1000);
    if(previous===bones)return;
    previous=bones;
    weights??=bindSkin(source);
    bendSkin(skin.geometry,source,weights,bones);
    for(const [mesh,id] of nails){
      mesh.matrixAutoUpdate=false;
      if(!bones)mesh.matrix.identity();
      else{
        const m=bones[id].m;
        mesh.matrix.set(m[0],m[1],m[2],m[9],m[3],m[4],m[5],m[10],m[6],m[7],m[8],m[11],0,0,0,1);
      }
      mesh.matrixWorldNeedsUpdate=true;
    }
  };
  return root;
}
