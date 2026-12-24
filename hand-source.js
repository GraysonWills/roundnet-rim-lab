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
function field(wristOnly){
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
        // On the player, stop inside the forearm's wrist joint. This leaves
        // a rounded overlap without a second forearm following the palm.
        const end=wristOnly?-72:-183;
        const taper=wristOnly?max(0,(-x-59)/4)**2:max(0,(-x-132)/11);
        out[at(i,j,k)]=max(edge+taper,end-x,x-51);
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
  // A short cutaway in the hand-only view. A rigid 37 cm sleeve would
  // otherwise rotate the entire apparent lower arm around the palm.
  const bands=[[-194,1],[-192,2.5],[-190,2.4],[-184,2.4],[-164,2.35],[-144,2.3],
               [-124,2.3],[-123,2.6],[-120,2.6],[-119,2.2],[-113,2.25],[-111,2.5],[-110,2],[-110,0],[-111,-4]];
  for(let i=0;i<bands.length;i++){
    const [x,margin]=bands[i],[,cy,r,lo,hi,power]=profile(x);
    for(let j=0;j<edges;j++){
      const a=2*PI*j/edges,d=margin+.19*(j%2),round=t=>Math.sign(t)*abs(t)**(2/power);
      vertices.push(x,cy+(r+d)*round(cos(a)),(hi+lo)/2+((hi-lo)/2+d)*round(sin(a)));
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
export function bindSkin(geo){
  const p=geo.attributes.position,weights=[];
  const sorted=new Array(4),d=new Array(4);
  // Blend on either side of the physical joint center. Interpolating
  // the four nearest pad rotations directly moves each apparent hinge
  // toward the wrist by roughly half a pad spacing.
  const bends={};
  for(const [name,path] of Object.entries(digits)){
    const y=path[0][1];
    bends[name]=[{
      id:padId('palm',y>11?2:y< -11?0:1)
    },...[0,4,6].map(i=>{
      const [a,b,c,radius]=path[i],v=path[i+1],u=path[max(0,i-1)];
      const dx=v[0]-u[0],dy=v[1]-u[1],dz=v[2]-u[2];
      const scale=.5/(radius*Math.hypot(dx,dy,dz));
      return {a,b,c,kx:dx*scale,ky:dy*scale,kz:dz*scale,id:padId(name,i)};
    })];
  }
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
    function bind(id,weight){
      if(weight<=0)return;
      for(let k=2;k<row.length;k+=2)if(row[k]===id){row[k+1]+=weight;return}
      row.push(id,weight);
    }
    for(let j=0;j<4;j++)if(d[j]){
      const id=sorted[j],chain=bends[handPads[id].part];
      let weight=fade*d[j]/sum;
      if(!chain){bind(id,weight);continue}
      for(let k=1;k<chain.length&&weight>0;k++){
        const {a,b,c,kx,ky,kz}=chain[k];
        const t=clamp(.5+(x-a)*kx+(y-b)*ky+(z-c)*kz);
        const distal=weight*t*t*(3-2*t);
        bind(chain[k-1].id,weight-distal);
        weight=distal;
      }
      bind(chain[3].id,weight);
    }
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
// Anatomical layers share the skin's collision-pad transforms. Stay in
// right-hand millimeters until the final reflection in applyPose.
const padId=(part,station)=>handPads.findIndex(p=>p.part===part&&p.station===station);
const wrist=[-59,0,23];
function makeAnatomy(){
  const root=new T.Group(),layers={},nodes=[],batches=[];
  root.name='Hand anatomy';
  function node(p,index=-1){
    const n={rest:V(...p),point:V(...p),index};
    nodes.push(n);return n;
  }
  const part=(key,label,a,b,width,depth=width,extra=0)=>{
    (layers[key]??=[]).push({label,a,b,width,depth,extra});
  };
  const bead=(key,label,a,r)=>part(key,label,a,a,r,r,r);
  function track(key,label,points,width){
    for(let j=1;j<points.length;j++)part(key,label,points[j-1],points[j],width,width,width*.9);
  }
  // A stylized two-row carpus. The pisiform sits on the palmar
  // face of the triquetrum. These bones share the wrist frame.
  const carpals={};
  for(const [name,x,y,z,r] of [
    ['Scaphoid',-49,14,20,8],['Lunate',-51,0,19,7],['Triquetrum',-50,-13,18,6],
    ['Pisiform',-48,-17,10,4],['Trapezium',-35,21,16,7],['Trapezoid',-34,10,16,5.7],
    ['Capitate',-34,-1,18,8.3],['Hamate',-35,-15,16,7.5]
  ]){
    const p=node([x,y,z]);carpals[name]=p;bead('bone',name,p,r);
  }
  const origin=node(wrist);
  for(const [name,proximal,distal] of [
    ['Radiocarpal',origin,carpals.Scaphoid],['Ulnocarpal',origin,carpals.Triquetrum],
    ['Scapholunate',carpals.Scaphoid,carpals.Lunate],['Lunotriquetral',carpals.Lunate,carpals.Triquetrum],
    ['Transverse carpal',node([-42,20,9]),node([-43,-18,9])]
  ])part('ligament',name,proximal,distal,2.5,1,2);
  const median=node([-31,5,10]),ulnar=node([-32,-19,9]);
  track('nerve','Median nerve',[node([-62,6,16]),node([-42,5,12]),median],1.55);
  track('nerve','Ulnar nerve',[node([-61,-18,14]),node([-44,-21,9]),ulnar],1.38);
  track('nerve','Recurrent thenar branch',[median,node([-22,17,8]),node([-26,25,12])],1.2);
  track('nerve','Deep ulnar branch',[ulnar,node([-23,-12,14]),node([-15,5,18]),node([-3,18,13])],1.24);
  const rays={};
  for(const [name,path] of Object.entries(digits)){
    const thumb=name==='thumb',ids=[0,4,6,8].map(i=>padId(name,i));
    const [x,y]=path[0],end=path[8],len=Math.hypot(end[0]-x,end[1]-y);
    const ux=(end[0]-x)/len,uy=(end[1]-y)/len;
    // Digit-longitudinal, radial and dorsal displacement. Use the
    // parent transform on one side of each joint and the child on the other.
    const local=(i,along,radial,dorsal,id=ids[i])=>{
      const p=path[[0,4,6,8][i]];
      return node([p[0]+along*ux-radial*uy,p[1]+along*uy+radial*ux,p[2]+dorsal],id);
    };
    const points=ids.map((id,i)=>local(i,i===3?1.8:0,0,0));
    rays[name]=points;
    const base=node([-26,y*.6,16]);
    const names=thumb?['Metacarpal','Proximal phalanx','Distal phalanx']:
      ['Proximal phalanx','Middle phalanx','Distal phalanx'];
    const joints=thumb?['CMC','MCP','IP']:['MCP','PIP','DIP'];
    const scale=path[0][3]/11;
    if(!thumb){
      part('bone',name+' metacarpal',base,points[0],4.4*scale,5*scale,2.5);
      bead('joint',name+' CMC',base,5*scale);
    }
    const flex=[node([-44,thumb?12:y*.27,12])],extend=[node([-47,y*.7,28])];
    // Display the conventional sensory split at the ring finger.
    // Digital sensory fibers do not light up with the motor command.
    const radial=[name==='little'?ulnar:median],ulnarSide=[y<0?ulnar:median];
    if(!thumb){
      radial.push(node([0,(y+7)*.8,6]));
      ulnarSide.push(node([0,(y-7)*.8,6]));
    }
    for(let i=0;i<3;i++){
      const radius=[5.8,4.9,4][i]*scale,id=i?ids[i-1]:padId('palm',y>11?2:y< -11?0:1);
      const joint=name+' '+joints[i];
      part('bone',name+' '+names[i],points[i],points[i+1],radius*.68,radius*.75,2);
      bead('joint',joint,points[i],radius);
      // Paired side restraints span the moving joint, so their shape
      // follows flexion. No strain or ligament forces are inferred.
      if(thumb&&i===0){
        part('ligament','Thumb CMC dorsoradial',node([-32,25,21]),local(0,5,4,4),1.7,1.3,1.3);
        part('ligament','Thumb CMC anterior oblique',node([-34,21,10]),local(0,6,-3,-5),1.7,1.3,1.3);
      }else for(const side of [-1,1]){
        const r=radius*side*.96;
        part('ligament',joint+(side>0?' radial':' ulnar')+' collateral',
          local(i,-5,r,1.4,id),local(i,5,r,-1.8),1.18,1.36,1.5);
      }
      if(!thumb||i>0)part('plate',joint+' volar plate',
        local(i,-4,0,-radius,id),local(i,5,0,-radius),radius*.69,1.2,1.5);
      flex.push(local(i,0,0,-radius-1.4));
      extend.push(local(i,0,0,radius+1.2));
      radial.push(local(i,0,radius*.95,-2.4));
      ulnarSide.push(local(i,0,-radius*.95,-2.4));
    }
    bead('joint',name+' distal tuft',points[3],2.8*scale);
    flex.push(local(3,-6,0,-3.4));
    extend.push(local(3,-6,0,3.4));
    radial.push(local(3,-1,2,-2.4));
    ulnarSide.push(local(3,-1,-2,-2.4));
    track('tendon',thumb?'Flexor pollicis longus':name+' deep flexor',flex,1.55);
    track('tendon',thumb?'Extensor pollicis longus':name+' extensor',extend,1.03);
    track('sensory',name+' radial digital branch',radial,.86);
    track('sensory',name+' ulnar digital branch',ulnarSide,.86);
    if(!thumb){
      // Flexor digitorum superficialis splits to the two sides of the
      // middle phalanx. The profundus continues to the distal phalanx.
      for(const side of [-1,1])track('tendon',name+' superficial flexor',
        [flex[0],local(0,8,side*2.5,-6),local(1,-3,side*3,-5,ids[0]),local(1,7,side*3,-3)],.94);
      part('muscle',name+' lumbrical',node([-14,y*.6+3,8]),local(0,8,6,-3),2.55,3.1);
    }
  }
  const {thumb,index,middle,ring,little}=rays;
  part('muscle','Thenar mound',node([-38,18,11]),thumb[1],8,6);
  part('muscle','Adductor pollicis',node([8,5,11]),thumb[1],5.9,4);
  part('muscle','Hypothenar mound',carpals.Pisiform,little[0],7.1,5);
  for(const [a,b] of [[thumb,index],[index,middle],[middle,ring],[ring,little]]){
    const mid=a[0].rest.clone().lerp(b[0].rest,.5);
    part('muscle','Dorsal interosseous',node([-23,mid.y*.53,16]),node([24,mid.y,14],b[0].index),5,4.3);
  }
  // One instanced draw per material. Landmark motion is shared between
  // bones, tendon guides, ligaments and schematic nerve branches.
  const geo=new T.SphereGeometry(1,10,7),cold=new T.Color(0xa84946),hot=new T.Color(0xffa45d);
  for(const [k,color] of Object.entries({bone:0xf4dfb9,joint:0xffefd2,ligament:0x5ad6c7,
      plate:0x409c99,tendon:0xf4d5ad,muscle:0xc76150,nerve:0x65f7e5,sensory:0x89c9ef})){
    const list=layers[k],signal=k==='nerve'||k==='sensory';
    const mat=signal?new T.MeshBasicMaterial({color,transparent:true,opacity:.9,depthTest:false,depthWrite:false}):
      new T.MeshStandardMaterial({color,roughness:.64});
    const mesh=new T.InstancedMesh(geo,mat,list.length);
    mesh.name='Hand '+(k==='muscle'?'muscles':k);
    mesh.userData.landmarks=list.map(item=>item.label);
    mesh.frustumCulled=false;
    if(signal)mesh.renderOrder=9;
    root.add(mesh);batches.push({k,color,mesh,list});
  }
  const temp=new T.Object3D(),axis=V(0,0,1),direction=V(),firing=new T.Color(0xffd561);
  let prior;
  root.update=(bones,mode,activation,signal)=>{
    const moving=prior!==bones;prior=bones;
    if(moving)for(const {point:p,rest:v,index:id} of nodes){
      const m=bones?.[id]?.m;
      if(!m)p.copy(v);
      else p.set(m[0]*v.x+m[1]*v.y+m[2]*v.z+m[9],m[3]*v.x+m[4]*v.y+m[5]*v.z+m[10],
        m[6]*v.x+m[7]*v.y+m[8]*v.z+m[11]);
    }
    for(const {k,color,mesh,list} of batches){
      const neural=mode==='neural',muscle=mode==='muscle',ligaments=mode==='ligament';
      const constraint=k==='ligament'||k==='plate',tissue=k==='muscle'||k==='tendon';
      mesh.visible=k==='nerve'||k==='sensory'?neural:constraint?ligaments:tissue?muscle||neural:true;
      const tint=mesh.material.color;
      if(k==='nerve')tint.set(0x48cacc).lerp(firing,clamp(signal));
      else if(neural&&k!=='sensory')tint.set(0x386477);
      else if(ligaments&&!constraint)tint.set(0x6d858d);
      else if(k==='muscle')tint.copy(cold).lerp(hot,clamp(activation));
      else tint.set(color);
      if(!moving)continue;
      for(let i=0;i<list.length;i++){
        const {a,b,width,depth,extra}=list[i];
        temp.position.lerpVectors(a.point,b.point,.5);
        direction.subVectors(b.point,a.point);
        const length=direction.length();
        if(length>1e-5)temp.quaternion.setFromUnitVectors(axis,direction.divideScalar(length));
        else temp.quaternion.identity();
        temp.scale.set(width,depth,length/2+extra);
        temp.updateMatrix();mesh.setMatrixAt(i,temp.matrix);
      }
      mesh.instanceMatrix.needsUpdate=true;
    }
  };
  return root;
}

const templates=new Map();
// A stationary free hand can receive a freshly allocated copy of the
// same pose on each animation frame. Avoid rebinding the entire skin.
function sameBones(a,b){
  if(a===b)return true;
  if(!a||!b||a.length!==b.length)return false;
  for(let j=0;j<a.length;j++){
    const x=a[j].m,y=b[j].m;
    if(x===y)continue;
    for(let k=0;k<x.length;k++)if(x[k]!==y[k])return false;
  }
  return true;
}
export function makeHand({wristOnly=false}={}){
  let template=templates.get(wristOnly);
  if(!template){
    const root=new T.Group();root.name='Striking hand';
    function add(name,geo,roughness){
      const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness}));
      m.name=name;m.castShadow=m.receiveShadow=true;root.add(m);
    }
    const f=field(wristOnly),skin=surface(f);
    skinTone(skin);add('Skin',skin,.67);
    for(const [name,path] of Object.entries(digits))add(name+' nail',nail(name,path,f),.4);
    if(!wristOnly)add('Cuff',cuff(),.9);
    template={root};templates.set(wristOnly,template);
  }
  const root=new T.Group(),surfaceGroup=template.root.clone(),skin=surfaceGroup.getObjectByName('Skin');
  root.name='Articulated hand';
  root.add(surfaceGroup);
  const source=skin.geometry;
  skin.geometry=source.clone();
  const nails=Object.keys(digits).map(name=>[root.getObjectByName(name+' nail'),
    handPads.findIndex(p=>p.part===name&&p.station===8)]);
  let previous=null,anatomy;
  root.applyPose=(pose,mode='player',activation=0,signal=0)=>{
    const {center,u,v,w,sign=1,bones=null}=pose;
    // Keep the quaternion right-handed. Reflect through a local scale for
    // left-handed strokes so the skin, nails and forearm mirror together.
    root.scale.y=sign;
    root.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(...u),V(...v).multiplyScalar(sign),V(...w)));
    root.position.set(...center).multiplyScalar(1000);
    surfaceGroup.visible=mode==='player';
    if(!surfaceGroup.visible){
      if(!anatomy){anatomy=makeAnatomy();root.add(anatomy)}
      anatomy.visible=true;anatomy.update(bones,mode,activation,signal);return;
    }
    if(anatomy)anatomy.visible=false;
    if(sameBones(previous,bones))return;
    previous=bones;
    template.weights??=bindSkin(source);
    bendSkin(skin.geometry,source,template.weights,bones);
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
