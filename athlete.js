// Original articulated adult athlete. Model coordinates are millimeters.
// Each rigid part is authored in a local anatomical frame. The caller owns
// the motion and all contacts. The surface anatomy is illustrative.
import * as T from 'three';
import {tissuePaths} from './tissue-paths.js';

const {sin,cos,abs,PI,min,max,sqrt}=Math,TAU=2*PI;
const V=(...a)=>new T.Vector3(...a),Y=V(0,1,0),Z=V(0,0,1);
const skin=0xb97550,blush=0xb16649,hair=0x221b1d;
const teal=0x10998e,aqua=0x58d7c7,navy=0x17354a,deep=0x10293d;
const chalk=0xffefcf,gold=0xffbe54,bone=0xf4dfb9,ivory=0xffefd2,joint=0x59cfca;
const sides=[-1,1],color=c=>new T.Color(c);
const dot=(v,w)=>v.dot(w);
function projected(v,z){
  const p=v.clone().addScaledVector(z,-dot(v,z));
  if(p.lengthSq()<1e-6)return projected(abs(z.z)<.9?Z:Y,z);
  return p.normalize();
}

// Combine the shaped surfaces in each anatomical frame into one draw call.
function builder(){
  const pos=[],rgb=[],ix=[],tint=new T.Color();
  function grid(m,n,hue,fn,loop=true){
    const base=pos.length/3,stride=loop?n:n+1;
    const variable=typeof hue==='function';
    if(!variable)tint.set(hue);
    for(let j=0;j<=m;j++)for(let i=0;i<stride;i++){
      const t=j/m,a=i/n*TAU,p=fn(t,a,j,i);
      pos.push(...p);
      if(variable)tint.set(hue(t,a,p,j,i));
      rgb.push(tint.r,tint.g,tint.b);
      if(j&&(loop||i<n)){
        const b=base+j*stride+i,c=base+j*stride+(i+1)%stride;
        ix.push(b-stride,c-stride,b,b,c-stride,c);
      }
    }
  }
  // Cross sections [height, front radius, lateral radius, forward, left].
  function loft(rows,hue,n=20,shape,sub=2){
    grid((rows.length-1)*sub,n,hue,(t,a)=>{
      const j=min(rows.length-2,Math.floor(t*(rows.length-1))),u=t*(rows.length-1)-j;
      function value(k){
        const b=rows[j][k]||0,c=rows[j+1][k]||0;
        if(!k||sub===1)return b+u*(c-b);
        const a=rows[max(0,j-1)][k]||0,d=rows[min(rows.length-1,j+2)][k]||0;
        return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));
      }
      const p=[value(3)+max(.08,value(1))*cos(a),value(4)+max(.08,value(2))*sin(a),value(0)];
      return shape?shape(p,a,t):p;
    });
  }
  function oval(p,r,hue,n=12,m=8,tilt=0){
    const c=cos(tilt),s=sin(tilt);
    grid(m,n,hue,(t,a)=>{
      const h=PI*(t-.5)*.9999,x=r[0]*cos(h)*cos(a),y=r[1]*cos(h)*sin(a),z=r[2]*sin(h);
      return [p[0]+x*c+z*s,p[1]+y,p[2]+z*c-x*s];
    });
  }
  function tube(points,r,hue,n=7,m=points.length*2){
    const curve=new T.CatmullRomCurve3(points.map(a=>V(...a)));
    const {normals,binormals}=curve.computeFrenetFrames(m,false);
    let p;
    grid(m,n,hue,(t,a,j,i)=>{
      if(!i)p=curve.getPointAt(t);
      const d=typeof r==='function'?r(t):r;
      return p.clone().addScaledVector(normals[j],d*cos(a)).addScaledVector(binormals[j],d*sin(a)).toArray();
    });
  }
  function ring(z,x,y,r,hue,dx=0,dy=0){
    tube(Array.from({length:21},(_,i)=>[dx+x*cos(TAU*i/20),dy+y*sin(TAU*i/20),z]),r,hue,6,32);
  }
  function finish(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    g.setIndex(ix);g.computeVertexNormals();
    return g;
  }
  return {grid,loft,oval,tube,ring,finish};
}

function face(b){
  const {oval,loft,tube,grid}=b;
  loft([[-111,1,1,47],[-108,20,26,48],[-99,42,44,35],[-84,55,55,26],[-65,76,62,7],
    [-49,85,65,-2],[-29,91,72,-5],[-15,92,73,-5],[-3,88,72,-6],[14,93,72,-6],
    [37,92,74,-7],[62,84,72,-10],[85,67,57,-12],[100,39,38,-14],[106,1,1,-14]],
    (t,a,p)=>p[2]<-85?blush:skin,56,([x,y,z],a)=>{
      // Broad cheekbones, recessed sockets and a narrower lower jaw.
      if(cos(a)>0){
        x+=6*sin(a)**2*cos(a)*Math.exp(-(((z+36)/50)**2));
        x-=6*Math.exp(-(((abs(y)-30)/17)**2+((z+5)/11)**2));
      }
      return [x,y,z];
    },3);
  loft([[-40,.5,1,85],[-36,8,13,88],[-31,11,11,90],[-26,12,10,92],[-15,8,8,88],[5,5,7,84],[14,1,6,82]],skin,16);
  for(const s of sides){
    oval([91,s*11,-34],[6,6,4],blush);
    oval([95,s*8,-36],[3.7,3,1.6],0x633427);
    oval([-9,s*72,-22],[14,9,26],skin,14,10,.16);
    oval([-6,s*79,-22],[9,4,16],blush);
    tube([[0,s*81,-36],[-6,s*82,-23],[1,s*79,-15]],1.8,skin);
    // Recessed almond-shaped eyes with turned lids and eyebrows.
    oval([70,s*30,-5],[6.4,14,5.6],0xe4d3bd,16,8);
    oval([75,s*29,-5],[2.4,5,5.6],0x452e21);
    oval([77,s*29,-5],[1.1,3.2,3.8],0x161a1e);
    oval([78,s*28,-3],[.72,1,1],ivory,6,4);
    tube([[79,s*16,-7],[76,s*28,.3],[70,s*37,-1],[65,s*45,-6]],1.55,hair);
    tube([[79,s*16,-7],[76,s*29,-10],[68,s*40,-8],[65,s*45,-6]],1.35,blush);
    tube([[86,s*12,8],[83,s*23,11],[78,s*35,14],[69,s*47,10],[61,s*52,7]],
      t=>.9+3.3*sin(PI*t)**.6,hair,8,15);
  }
  tube([[78,-23,-60],[82,-10,-57],[83,0,-58],[82,10,-57],[78,23,-60]],t=>1+2*sin(PI*t),0x91452e);
  tube([[78,-22,-60],[83,0,-64],[78,22,-60]],t=>.4+3*sin(PI*t),0xc2775a);
  tube([[79,-22,-60],[85,0,-60],[79,22,-60]],1.15,0x522d29);
  // Tapered hairline, close-cut sides and short textured crown.
  grid(23,64,(t,a)=>t<.12?0x3c2b25:hair,(t,a)=>{
    const line=-4+49*cos(a)+5*cos(2*a);
    const z=line+(126-line)*sin(PI*.5*t);
    const r=sqrt(max(.00001,1-max(0,(z-31)/95)**2))*(1+.012*sin(17*a+t*3)*sin(PI*t));
    return [-9+(101+min(0,z*.26))*cos(a)*r,(80+min(0,z*.13))*sin(a)*r,z];
  });
  for(let i=0;i<79;i++){
    const a=i*2.4,h=.46+1.08*i/79;
    oval([-10+91*cos(a)*cos(h),73*sin(a)*cos(h),30+87*sin(h)],[15,12,13],
      [0x2a1f1c,0x30231e,0x251e1c][i%3],8,5,.45);
  }
  loft([[20,102,82,-8],[23,103,83,-8],[35,103,83,-8],[42,103,83,-8],[45,101,82,-8]],
    (t)=>t<.28?aqua:navy,40,([x,y,z],a)=>[x,y,z+9*cos(a)]);
}

// Performance top with a bound neck and contrasting side panels.
function jersey({loft,ring,tube,oval}){
  loft([[6,64,94,0],[40,75,112,-4],[64,84,125,-4],[83,100,144,-2],
    [102,108,149,-1],[135,103,143,-5],[176,100,139,-6],[212,102,146,-6],
    [240,111,152,-9],[292,119,163,-10],[348,124,178,-10],[390,125,186,-6],
    [428,120,190,-4],[469,106,191,-7],[492,89,179,-8],[509,74,132,-9],
    [521,63,84,-6],[523,1,1,-6]],
    (t,a,[x,y,z])=>{
      const side=abs(sin(a));
      if(side>.94)return navy;
      if(side>.89)return aqua;
      if(z<55)return 0x0d736e;
      return cos(a)>.1?teal:0x0c8279;
    },44,([x,y,z],a)=>{
      const fold=(1.8*sin(11*a+z*.008)+2.7*sin(4*a-z*.023))*max(0,1-z/360);
      return [x+fold*cos(a),y+fold*sin(a),z];
    });
  ring(515,71,104,5,navy,-5);ring(518,69,100,2.8,aqua,-5);
  for(const s of sides){
    oval([-6,s*155,462],[72,62,63],teal,20,12);
    tube([[79,s*88,466],[54,s*144,466],[4,s*185,455],[-54,s*150,466],[-87,s*94,466]],3.4,0x0a655f);
  }
  for(let i=0;i<3;i++)tube([[116-3*i,39+i*10,360],[116-3*i,47+i*10,376+5*i]],3.1,chalk);
}

function trunks({loft,ring,tube}){
  loft([[-92,50,75,0],[-72,99,149,-9],[-40,121,168,-15],[3,125,175,-15],
    [48,118,169,-8],[81,105,153,0],[85,1,1]],navy,28);
  loft([[51,118,168,-9],[57,117,168,-8],[80,110,160],[88,109,159],[90,1,1]],
    t=>t<.2?0x33616c:deep,28);
  ring(83,111,161,2.5,0x498a90);
  for(const s of sides)tube([[112,0,71],[112,s*12,72],[117,s*11,58],[114,s*8,30]],2.1,chalk);
}

function upperArm({loft,ring,oval},s){
  oval([0,0,3],[40,41,38],skin,20,10);
  loft([[-38,1,1],[-27,28,26],[-9,41,41], [23,42,43,-4],[70,48,45,0],[136,55,51,3],
    [175,55,50,2],[221,54,51,-2],[248,50,47,0,s*4],[280,8,8]],skin,20);
  loft([[214,55,53,-2],[217,58,56,-2],[236,59,58,0,s*2],[253,63,61,0,s*4],
    [290,69,67,0,s*3],[322,67,69,0,-s*6],[349,58,57,0,-s*12],[371,36,35,0,-s*14],
    [382,1,1,0,-s*14]],(t,a,p)=>p[2]<231?navy:teal,24);
  ring(220,58,57,2.5,chalk,-2);
}
function forearm({loft,ring,tube},side){
  loft([[-12,19,26],[-3,24,30],[16,24,30],[50,26,31],[112,32,36,2],[164,41,42,4],
    [211,45,44,5],[242,44,41,3],[273,37,38,0],[299,23,29],[309,1,1]],skin);
  loft([[8,25,31],[12,26,32],[32,27,33],[43,27,33]],0x234354);
  ring(39,27,33,1.5,aqua);
  // Two subtle seams make pronation legible on the moving wristband.
  for(const y of [-8,1])tube([[26,y,15],[27,y+2,24],[25,y+4,34]],1.8,y<0?aqua:chalk);
  tube([[4,30*side,47],[6,32*side,87],[11,34*side,131]],1.15,blush);
}
function thigh({loft,ring},s){
  loft([[-42,1,1],[-31,43,39],[-7,54,49,4],[38,55,55,2],[91,60,59,-2],
    [155,76,72,2],[240,84,80],[329,92,83],[420,86,77]],skin,22);
  loft([[183,84,80,0,s*5],[188,92,90,-1,s*5],[210,91,89,-2,s*5],[244,96,87,-4,s*5],
    [301,99,92,-8],[371,110,94,-10],[430,106,89,-8],[464,86,70,-7],[476,1,1]],
    (t,a,p)=>sin(a)*s>.86?(sin(a)*s>.98?aqua:deep):p[2]<201?deep:navy,26);
  ring(189,92,90,2.4,aqua,-1,s*5);
}
function shin({loft,ring},s){
  loft([[57,1,1,-5],[89,28,24,-6],[112,31,28,-7],[144,37,34,-8],[217,49,45,-14],
    [269,58,51,-15],[311,57,50,-11],[358,48,46,-4],[397,47,46,1],[421,43,43],[449,1,1]],
    skin,20,([x,y,z],a)=>[x+4*max(0,cos(a))**5,y+s*3*sin(PI*z/410),z]);
  loft([[-12,38,36],[27,38,35],[60,35,32,-5],[95,37,35,-7],[101,38,36,-7],[113,38,36,-7]],chalk);
  for(const z of [88,100])ring(z,38,36,3,z===88?teal:navy,-7);
}

// Shoe authored heel to toe. The local sole is the ground contact plane.
function shoe({grid,tube,oval}){
  const rows=[[0,3,52,28],[6,24,88,18],[27,38,98,9],[61,42,105,6],[91,43,102,7],
    [123,43,84,8],[151,46,67,5],[187,52,56,4],[222,53,51,5],[248,46,48,8],
    [266,32,44,14],[277,14,35,20],[280,1,31,27]];
  const rounded=x=>Math.sign(x)*abs(x)**.68;
  grid(rows.length-1,24,(t,a)=>sin(a)>.2&&t<.55?navy:teal,(t,a,j)=>{
    const [x,w,h,l]=rows[j];return [x,w*rounded(cos(a)),l+(h-l)*(.5+.5*rounded(sin(a)))];
  });
  for(const [base,h,c] of [[2,16,chalk],[0,6,deep]]){
    grid(rows.length-1,20,c,(t,a,j)=>{
      const [x,w]=rows[j],z=t>.76?15*((t-.76)/.24)**2:0;
      return [x,(w+2)*rounded(cos(a)),base+z+h*(.5+.5*rounded(sin(a)))];
    });
  }
  oval([72,0,90],[47,44,18],navy,16);
  for(const d of sides){
    tube([[37,38*d,86],[56,43*d,95],[83,43*d,96],[108,40*d,87]],4,aqua);
    tube([[39,39*d,34],[73,43*d,27],[116,45*d,44],[160,48*d,31],[201,49*d,37]],
      t=>2+5*sin(PI*t),chalk,6,18);
    tube([[86,44*d,25],[117,46*d,35],[141,47*d,30]],3,gold,6,10);
    for(let i=0;i<5;i++){
      const x=113+i*16,z=89-i*7;
      tube([[x,d*24,z-5],[x+8,0,z],[x+16,-d*24,z-11]],2.7,chalk,6,5);
    }
  }
}

function palm({loft,tube,oval},s,bones){
  if(!bones)loft([[-23,1,1],[-14,18,20],[2,23,28],[29,25,38],[69,20,43],
    [89,15,40],[100,12,31],[104,1,1]],skin,16);
  // Local +X points out of the palm. Fingers relax into a shallow cup.
  for(let i=0;i<4;i++){
    const y=s*(i-1.5)*20,L=[74,85,80,62][i],h=[88,94,91,83][i],r=bones?4:[9.9,10.2,9.5,8.3][i];
    const path=[[0,y,h],[6,y*1.18,h+L*.43],[17,y*1.28,h+L*.75],[32,y*1.31,h+L*.9]];
    if(bones)tube([[0,.35*y,10],path[0]],4.6,ivory);
    tube(path,t=>r*(1-.3*t),bones?bone:skin,9,9);
    for(const j of bones?[0,1,2,3]:[3])oval(path[j],[r*.75,r*.76,r*.82],bones?ivory:skin,8,5);
  }
  const path=[[5,-16*s,16],[14,-38*s,41],[30,-56*s,62],[48,-62*s,78]];
  tube(path,t=>(bones?6:15)*(1-.43*t),bones?ivory:skin,10,10);
  oval(path.at(-1),bones?[5,5,5]:[9,9,10],bones?bone:skin);
  if(bones)for(const d of sides)oval([0,d*10,7],[9,10,12],ivory);
}

// Paired long bones have a flared joint surface and a narrower shaft.
function longBone(b,start,end,r,curve=[0,0,0]){
  const p=V(...start),q=V(...end),mid=p.clone().lerp(q,.5).add(V(...curve));
  b.tube([start,mid.toArray(),end],t=>r*(.75+.22*sin(PI*t)+.88*(abs(2*t-1)**6)),bone,10,14);
  for(const v of [start,end])b.oval(v,[1.46*r,1.7*r,1.48*r],ivory,10,6);
}
function skull({loft,oval,tube}){
  loft([[-65,1,1,25],[-57,58,40,19],[-38,81,58,1],[-12,91,67,-5],
    [9,95,70,-6],[46,92,72,-8],[75,79,66,-10],[96,56,51,-13],[104,1,1,-13]],bone,26);
  for(const s of sides){
    oval([72,31*s,-7],[11,18,20],0x402b2a,14,10);
    oval([53,48*s,-31],[17,13,10],ivory);
    tube([[-4,55*s,-31],[7,52*s,-72],[41,42*s,-87],[68,20*s,-92],[72,0,-92]],9,bone,9,12);
    tube([[80,9*s,12],[78,32*s,17],[67,50*s,9]],5,ivory);
  }
  oval([82,0,-32],[7,9,13],0x543b32);
  for(let i=-4;i<=4;i++)for(const z of [-70,-59])oval([78-.94*i*i,i*7,z],[6,4.1,6],ivory,7,5);
}
function spine({tube,oval}){
  const back=z=>-48-26*sin(PI*(z-100)/450);
  tube(Array.from({length:17},(_,i)=>[back(56+27*i),0,56+27*i]),9,ivory,8);
  for(let i=0;i<17;i++){
    const z=56+27*i,x=back(z),r=20-5*i/16;
    oval([x,0,z],[r,1.12*r,11],bone,10,6);
    oval([x,0,z+12],[r*.85,r,3.7],0x86aaa6,9,4);
    tube([[x+1,0,z],[x-20,0,z],[x-34,0,z-9]],6,bone,6,4);
    tube([[x-7,-28,z],[x-3,0,z],[x-7,28,z]],5,bone,6,4);
  }
  tube([[84,0,303],[87,0,364],[72,0,447]],t=>8+6*t,bone,10,9);
  for(const s of sides){
    for(let i=0;i<12;i++){
      const z=460-i*18,h=sin((i+1)*PI/15),r=75+74*h;
      const start=[back(z),s*15,z],end=[81,s*10,446-i*18];
      const path=[start,[-87,s*r*.53,z+5],[-44,s*r*.93,z-14],[4,s*r,z-34],[56,s*r*.68,z-51]];
      if(i<7)path.push(end);
      else if(i<10)path.push([77,s*39,304-8*(i-7)]);
      else path.pop();
      tube(path,6.1-.14*i,bone,7,16);
    }
  }
}
function basin({loft,tube,oval}){
  loft([[-51,6,6,-53],[8,32,49,-52],[66,22,39,-48],[77,11,10,-43]],bone,12);
  for(const s of sides){
    loft([[-35,8,16,2,s*94],[2,44,35,0,s*92],[35,68,26,-12,105*s],
      [76,73,23,-18,117*s],[113,52,15,-29,121*s],[124,8,6,-29,121*s]],bone,17);
    tube([[-66,0,45],[-70,s*57,45],[-38,s*87,6],[-8,s*94,-62],[39,s*55,-55],[70,s*10,-30],
      [47,s*50,-8],[7,s*90,0]],12,ivory,9,22);
    oval([0,92*s,0],[29,25,27],joint);
  }
}
function footBones(b){
  b.tube([[32,0,29],[72,0,59],[100,0,39]],18,bone);
  b.oval([40,0,34],[36,29,28],ivory);
  b.oval([69,0,63],[26,27,23],bone);
  for(let i=-2;i<=2;i++){
    b.oval([100,i*12,37],[19,8,17],bone,9,6);
    b.tube([[105,i*12,40],[153,i*17,33],[204,i*19,22]],6.8,bone);
    b.oval([204,i*19,22],[11,9,9],ivory);
    b.tube([[204,i*19,22],[231,i*19,17],[263-4*i*i,i*18,15]],6,bone);
    b.oval([231,i*19,17],[8,7,7],ivory,8,5);
    b.oval([263-4*i*i,i*18,15],[8,7,7],ivory,8,5);
  }
}

// Muscle bundles have tapered ends. Color illustrates group activation.
function muscle(b,a,c,r,bow=[0,0,0]){
  const p=V(...a),q=V(...c),v=V(...bow);
  const axis=q.clone().sub(p).normalize(),normal=projected(v.lengthSq()?v:Y,axis);
  const side=V().crossVectors(axis,normal);
  b.grid(12,14,(t,h)=>t<.07||t>.93?0xffdbbd:sin(7*h+.77*t)>.15?0xda907e:0xffc2a1,(t,h)=>{
    const w=sin(PI*t)**.71,R=r*(.09+.91*w);
    return p.clone().lerp(q,t).addScaledVector(v,w).addScaledVector(normal,R*.74*cos(h)).addScaledVector(side,R*sin(h)).toArray();
  });
}
function coreMuscles(b){
  for(const s of sides){
    // Rectus abdominis, obliques, latissimus and back extensors.
    for(let i=0;i<4;i++){
      const z=33+i*64;
      muscle(b,[64,35*s,z],[76,36*s,z+65],34,[10,0,0]);
    }
    for(let i=0;i<3;i++){
      muscle(b,[39-i*24,88*s,22],[61-i*26,112*s,272-i*18],27,[18,8*s,0]);
      muscle(b,[-72,(24+20*i)*s,67],[-38,(61+42*i)*s,434],34,[-35,0,0]);
    }
    for(let i=0;i<4;i++)muscle(b,[86,16*s,302+41*i],[44,s*149,416+5*i],36,[24,0,0]);
    muscle(b,[-39,s*64,110],[-8,s*134,282],32,[0,20*s,0]);
    muscle(b,[-43,s*17,518],[-35,s*165,451],28,[-29,0,4]);
  }
}
function bundles(b,k,s){
  const add=(a,c,r,d)=>muscle(b,a,c,r,d);
  if(k==='shoulder'){
    for(const f of [-1,1])add([12*f,s*8,226],[7*f,-8*s,341],49,[6*f,s*26,0]);
  }
  if(k==='upper'){
    add([12,-8,39],[9,8,270],35,[26,0,0]);
    add([-11,0,8],[-17,0,289],37,[-23,0,0]);
    add([2,s*13,17],[2,s*19,180],21,[10,s*11,0]);
  }
  if(k==='fore'){
    for(let i=0;i<6;i++){
      const d=TAU*i/6,x=cos(d),y=sin(d);
      add([x*15,y*18,2],[x*21,y*25,263],17,[x*14,y*14,-10]);
    }
  }
  if(k==='thigh'){
    for(let i=0;i<6;i++){
      const d=TAU*i/6,x=cos(d),y=sin(d);
      add([22*x,25*y,18],[29*x,s*10+32*y,408],38+6*x,[x*18,y*18,0]);
    }
    add([43,-s*31,56],[35,54*s,399],16,[22,0,0]);
  }
  if(k==='shin'){
    for(const f of sides){
      add([-33,0,69],[-16,f*18,402],28,[-27,f*8,0]);
      add([17,13*f,1],[9,f*20,373],18,[6,14*f,0]);
    }
    b.tube([[-30,0,-45],[-30,0,30],[-40,0,102]],9,ivory);
  }
}

const lengths={trunk:490,pelvis:1,neck:162,head:1,upper:321,fore:275,hand:1,thigh:433,shin:414,foot:280};
const channels={trunk:'core',pelvis:'hips',upper:'shoulder',fore:'elbow',hand:'wrist',thigh:'legs',shin:'legs',foot:'legs',neck:'shoulder'};
const nerve=0xffffff;
function makeRig(mode){
  const root=new T.Group(),frames={},tints=[];
  const player=mode==='player',neural=mode==='neural',anatomy=mode==='muscle'||neural;
  function add(key,s,fn,type='surface',channel=channels[key],signalSide=s){
    if(type==='nerve'&&!neural)return;
    const name=key+s;
    const g=frames[name]??=new T.Group();
    if(!g.parent){g.name=name;root.add(g)}
    const b=builder();fn(b,s);
    const signal=type==='nerve';
    const material=signal?new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.84,depthTest:false,depthWrite:false}):
      new T.MeshStandardMaterial({vertexColors:true,roughness:.7,side:T.DoubleSide});
    if(signal)material.color.set(0x65f7e5);
    if(neural){
      if(signal)tints.push([material,channel,true,signalSide]);
      else material.color.set(type==='tissue'?0x225164:0x4c7882);
    }else if(type==='tissue')tints.push([material,channel,false,s]);
    if(mode==='ligament'){material.transparent=true;material.opacity=.36;material.depthWrite=false}
    const mesh=new T.Mesh(b.finish(),material);
    mesh.name=name+' '+type;
    mesh.userData.region={key,side:s,type};
    if(signal)mesh.renderOrder=8;
    g.add(mesh);
  }
  add('head',0,player?face:skull);
  if(neural)add('head',0,b=>{
    for(const s of sides){
      for(let j=0;j<5;j++){
        const r=77-j*7,y=s*(7+j*11);
        const path=Array.from({length:15},(_,i)=>{
          const t=PI*i/14;
          return [-8+r*cos(t),y+3*sin(6*t),17+(r-8)*sin(t)+4*sin(t*8)];
        });
        b.tube(path,2.2,nerve,6,25);
      }
      b.tube([[0,0,0],[-11,s*6,9],[20,s*19,49],[23,s*8,84]],4,nerve);
    }
  },'nerve','central');
  add('trunk',0,player?jersey:spine);
  add('pelvis',0,player?trunks:basin);
  add('neck',0,b=>{
    if(player)b.loft([[-43,3,3],[-21,73,78],[19,57,62],[69,48,56],[111,51,57],[164,12,12]],skin,22);
    else {
      b.tube([[0,0,0],[0,0,119]],8,bone);
      for(let j=0;j<7;j++)b.oval([0,0,9+18*j],[15,17,8],bone,10,6);
    }
  });
  if(anatomy){
    add('trunk',0,coreMuscles,'tissue');
    add('pelvis',0,b=>{for(const s of sides)muscle(b,[-46,79*s,-61],[-36,72*s,108],69,[-48,s*23,0])},'tissue');
    add('neck',0,b=>{for(const s of sides)muscle(b,[37,14*s,1],[-12,35*s,104],21,[10,12*s,0])},'tissue');
    add('trunk',0,b=>{
      b.tube([[0,0,0],[-52,0,62],[-78,0,328],[-48,0,490]],4.9,nerve);
    },'nerve','central');
    for(const s of sides)add('trunk',0,b=>{
      b.tube([[-52,0,467],[-38,s*77,457],[0,s*200,490]],4,nerve);
    },'nerve','arm',s);
    add('trunk',0,b=>{
      for(const s of sides)for(const z of [129,190,251])b.tube([[-67,0,z],[-66,s*58,z-16],[-18,s*120,z-35]],2.7,nerve);
    },'nerve','core');
    add('pelvis',0,b=>{
      for(const s of sides)b.tube([[0,0,0],[-24,52*s,-3],[0,95*s,0]],4,nerve);
    },'nerve','lower');
    add('neck',0,b=>b.tube([[0,0,0],[-7,0,91],[0,0,162]],4.7,nerve),'nerve','central');
  }
  for(const s of sides){
    add('hand',s,b=>palm(b,s,!player));
    add('foot',s,player?shoe:footBones);
    if(player){
      add('upper',s,upperArm);add('fore',s,forearm);add('thigh',s,thigh);add('shin',s,shin);
    }else{
      add('scapula',s,b=>{
        b.oval([-62,-s*89,-57],[14,51,69],bone,12,9,.22);
        b.tube([[-71,-s*103,-18],[-49,-s*52,-4],[-24,-s*18,3]],12,bone);
        b.oval([0,0,0],[28,27,28],joint);
      });
      add('upper',s,b=>{
        longBone(b,[0,0,10],[0,0,311],14,[-6,-4*s,0]);
        b.oval([0,0,0],[19,27,18],joint);
        b.oval([0,0,318],[26,26,26],ivory);
      });
      add('fore',s,b=>{
        b.oval([0,11*s,263],[13,12,13],ivory);
        b.oval([0,0,0],[13,22,12],joint);
      });
      add('thigh',s,b=>{
        longBone(b,[0,0,23],[0,s*32,397],19,[11,5*s,0]);
        longBone(b,[0,s*32,397],[0,0,430],16);
        b.oval([0,0,0],[32,38,26],joint);
        b.oval([35,0,0],[14,21,24],ivory);
      });
      add('shin',s,b=>{
        longBone(b,[0,0,2],[0,-9*s,389],18,[6,-6*s,9]);
        longBone(b,[-5,s*23,0],[-5,s*23,369],8,[-4,6*s,0]);
        b.oval([0,0,0],[20,25,14],joint);
      });
      if(anatomy){
        add('upper',s,b=>bundles(b,'shoulder',s),'tissue','shoulder');
        for(const k of ['upper','fore','thigh','shin']){
          add(k,s,b=>bundles(b,k,s),'tissue',k==='upper'?'elbow':k==='fore'?'wrist':'legs');
          const L=lengths[k];
          const signal=k==='upper'?'arm':k==='fore'?'distalArm':'legs';
          add(k,s,b=>{
            b.tube([[0,0,0],[-13,s*10,.36*L],[-16,s*7,.78*L],[0,0,L]],3.9,nerve);
          },'nerve',signal);
          add(k,s,b=>{
            b.tube([[-9,5*s,.56*L],[0,s*21,.41*L],[10,s*32,.29*L]],1.75,nerve);
            b.oval([0,0,0],[5,5,5],nerve);
          },'nerve');
        }
        add('fore',s,b=>muscle(b,[8,s*9,-2],[2,s*15,201],14,[12,9*s,0]),'tissue','wrist');
        add('hand',s,b=>{
          muscle(b,[2,0,10],[27,-42*s,57],16,[10,-5*s,0]);
          muscle(b,[3,9*s,7],[7,26*s,80],13,[9,6*s,0]);
        },'tissue','wrist');
        if(neural){
          add('hand',s,b=>{
            b.tube([[0,0,0],[1,0,53]],3,nerve);
            for(const a of [-27,-8,8,27])b.tube([[1,0,49],[1,a,89],[12,a*1.3,137]],1.7,nerve);
          },'nerve','wrist');
          add('foot',s,b=>b.tube([[75,0,75],[93,0,34],[181,0,23],[233,0,22]],2.6,nerve),'nerve','legs');
        }
      }
    }
  }
  const paths=player?null:tissuePaths(mode);
  if(paths)root.add(paths.mesh);
  // Store the undeformed spine once. The same lumbar bend and axial
  // twist affect the jersey, ribs, muscles and cord in each display mode.
  function restSurface(m){
    const g=m.geometry;
    const position=g.attributes.position,normal=g.attributes.normal;
    m.frustumCulled=false;
    return {position,normal,base:position.array.slice(),normals:normal.array.slice()};
  }
  const spineLayers=frames.trunk0.children.map(restSurface);
  const forearms=player?sides.map(side=>restSurface(frames['fore'+side].children[0])):[];
  // The elbow frame orients the proximal ulna. Rotate progressively toward
  // the radius at the wrist, so the hand doesn't swivel on a stationary cuff.
  function twistSleeve(side,degrees){
    if(!player)return;
    const {position,normal,base,normals}=forearms[side<0?0:1];
    const theta=side*degrees*PI/180;
    for(let i=0;i<base.length;i+=3){
      const x=base[i],y=base[i+1],z=base[i+2],u=max(0,min(1,(z-42)/225));
      const angle=theta*(1-u*u*(3-2*u)),c=cos(angle),s=sin(angle);
      const nx=normals[i],ny=normals[i+1];
      const nz=normals[i+2]+theta*6*u*(1-u)*(x*ny-y*nx)/225;
      const r=1/(sqrt(nx*nx+ny*ny+nz*nz)||1);
      position.setXYZ(i/3,x*c-y*s,x*s+y*c,z);
      normal.setXYZ(i/3,(nx*c-ny*s)*r,(nx*s+ny*c)*r,nz*r);
    }
    position.needsUpdate=normal.needsUpdate=true;
  }
  function bendTrunk(p){
    const twist=p.spineTwist||0,bow=p.spineBow||0;
    for(const {position,normal,base,normals} of spineLayers){
      for(let i=0;i<base.length;i+=3){
        const z=base[i+2],u=max(0,min(1,z/490)),h=1-u;
        const a=twist*h*h,c=cos(a),s=sin(a),slope=-4*bow*(1-2*u),r=1/sqrt(1+slope*slope);
        const x=c*base[i]-s*base[i+1],y=s*base[i]+c*base[i+1];
        const nx=c*normals[i]-s*normals[i+1],ny=s*normals[i]+c*normals[i+1],nz=normals[i+2];
        position.setXYZ(i/3,x*r-1960*bow*u*h,y,z-x*slope*r);
        normal.setXYZ(i/3,(nx+nz*slope)*r,ny,(nz-nx*slope)*r);
      }
      position.needsUpdate=normal.needsUpdate=true;
    }
  }
  const cold=color(0x9e3d44),hot=color(0xff982d);
  return {root,frames,paths,bendTrunk,twistSleeve,tints,cold,hot,rest:color(0x48cacc),active:color(0xffd561)};
}

export function makeAthlete(){
  const group=new T.Group(),cache=new Map();
  group.name='Athlete';
  group.applyPose=(p,mode='player')=>{
    if(!cache.has(mode)){
      const rig=makeRig(mode);
      cache.set(mode,rig);group.add(rig.root);
    }
    for(const [key,rig] of cache)rig.root.visible=key===mode;
    const {frames,paths,bendTrunk,twistSleeve,tints,cold,hot,rest,active}=cache.get(mode),scale=p.height/1800;
    const pelvis=V(...p.hip),head=V(...p.head),nose=V(...p.nose),neck=V(...p.neck);
    const shoulderLine=V(...p.left.shoulder).sub(V(...p.right.shoulder));
    const hipLine=V(...p.left.hip).sub(V(...p.right.hip));
    const shoulderCenter=V(...p.chest);
    const trunkAxis=shoulderCenter.clone().sub(pelvis).normalize();
    const lateral=projected(p.chestLeft?V(...p.chestLeft):shoulderLine,trunkAxis),front=V().crossVectors(lateral,trunkAxis).normalize();
    function place(k,s,at,x,y,z,sz=scale,sy=scale,sx=scale){
      const g=frames[k+s];
      g.position.copy(at);
      g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
      g.scale.set(sx,sy,sz);
      return g;
    }
    function span(k,s,from,to,hint,sy=scale){
      const z=to.clone().sub(from),len=z.length();
      if(len<.01)z.copy(Z);else z.divideScalar(len);
      const x=projected(hint,z),y=V().crossVectors(z,x);
      return place(k,s,from,x,y,z,lengths[k]===1?scale:len/lengths[k],sy);
    }
    span('trunk',0,pelvis,shoulderCenter,front,shoulderLine.length()/400);
    bendTrunk(p);
    const up=V().lerpVectors(Z,trunkAxis,.56).normalize(),hips=projected(hipLine,up);
    place('pelvis',0,pelvis,V().crossVectors(hips,up),hips,up,scale,hipLine.length()/190);
    const base=mode==='player'?V().lerpVectors(shoulderCenter,neck,.19):shoulderCenter.clone().addScaledVector(front,-48*scale);
    span('neck',0,base,head,front);
    const gaze=nose.sub(head).normalize();
    if(gaze.lengthSq()<.9)gaze.copy(front);
    const left=projected(lateral,gaze);
    place('head',0,head,gaze,left,V().crossVectors(gaze,left));
    for(const s of sides){
      const id=s===1?'left':'right',side=p[id];
      const [shoulder,elbow,wrist,hand,hip,knee,ankle,toe,heel]=
        ['shoulder','elbow','wrist','hand','hip','knee','ankle','toe','heel'].map(k=>V(...side[k]));
      const foot=toe.clone().sub(heel),len=foot.length();foot.normalize();
      const fy=V().crossVectors(Z,foot).normalize();
      place('foot',s,heel,foot,fy,V().crossVectors(foot,fy),scale,scale,len/280);
      // Orient the front of each knee toward the outside of its bend.
      const bend=knee.clone().sub(ankle).normalize().add(knee.clone().sub(hip).normalize());
      if(bend.length()<.15)bend.copy(foot);
      span('thigh',s,knee,hip,bend);
      span('shin',s,ankle,knee,bend);
      const curl=shoulder.clone().sub(elbow).normalize().add(wrist.clone().sub(elbow).normalize());
      if(curl.length()<.08)curl.copy(front);
      if(paths)place('scapula',s,shoulder,front,lateral,trunkAxis);
      span('upper',s,elbow,shoulder,curl);
      span('fore',s,wrist,elbow,curl);
      const active=p.striking===id;
      twistSleeve(s,active?p.forearmRotation||0:0);
      const palmAxis=active&&p.palm?.w?V(...p.palm.w).negate():active?front:Z;
      span('hand',s,wrist,hand,palmAxis).visible=p.showHand!==false;
    }
    if(paths){
      for(const frame of Object.values(frames))frame.updateMatrix();
      paths.update(frames,p);
    }
    const command=p.command??{},striking=p.striking==='left'?1:-1;
    // Carry the excitation along the common pathways to each active group.
    // The stroke model exposes no independent command for the tossing arm.
    const excitation={...command,central:max(0,...Object.values(command)),lower:max(command.hips||0,command.legs||0),
      arm:max(command.shoulder||0,command.elbow||0,command.wrist||0),
      distalArm:max(command.elbow||0,command.wrist||0)};
    for(const [mat,key,signal,s] of tints){
      const offHand=s&&s!==striking&&['arm','distalArm','shoulder','elbow','wrist'].includes(key);
      const value=signal?excitation[key]:p.activation?.[key];
      const activation=offHand?0:T.MathUtils.clamp(value??0,0,1);
      if(signal){
        mat.opacity=.42+.56*activation;
        mat.color.copy(rest).lerp(active,activation);
      }
      else mat.color.copy(cold).lerp(hot,activation);
    }
    return group;
  };
  return group;
}
