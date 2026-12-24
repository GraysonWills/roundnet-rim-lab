/**
 * A closed skin surface from the wrist cuff through the interdigital webs,
 * flexion folds and pads. Positions follow caller-supplied world landmarks.
 * All dimensions inside the rest profile are in mm. Three coordinates use m.
 */
import * as T from 'three'

const V=()=>new T.Vector3()
const {PI,sin,cos,sqrt,max,min,abs,exp}=Math
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{const q=min(1,max(0,(x-a)/(b-a)));return q*q*(3-2*q)}
const bell=x=>exp(-x*x)
const profile=[
  [9,40,23,16], [9.3,44,25,17], [8.9,41,24,16], [7.6,35,19,14], [10.6,26,22,18]
]
const S=10,N=4*S,P=10*S
const angle=i=>(i-S/2)*PI*2/N
const array=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const key=(t,values)=>{
  for(let i=1;i<values.length;i++){
    const [x,a]=values[i-1],[y,b]=values[i]
    if(t<=y)return mix(a,b,(t-x)/(y-x))
  }
  return values.at(-1)[1]
}
const cuff=[[-13,16,11],[-10,24,15],[-6,28,17],[0,29.5,18],[10,30,17],[24,33,16],[44,36,14.5],[61,38.5,13],[77,40,12],[98,38.5,10]]
const width=cuff.map(([s,r])=>[s,r]),depth=cuff.map(([s,,r])=>[s,r])
const knuckles=[80,89,94,90]
const endX=[[-1,76],[-.75,80],[-.5,84],[-.25,89],[0,91],[.25,94],[.5,92],[.75,90],[1,87]]
const dorsum=[.577,.22,.112],palm=[.689,.286,.151]
const skin=(warm,shade,red=0)=>[
  (mix(dorsum[0],palm[0],warm)+.04*red)*shade,
  (mix(dorsum[1],palm[1],warm)-.019*red)*shade,
  (mix(dorsum[2],palm[2],warm)-.01*red)*shade
]
const tone=(a,b,t)=>a.map((x,j)=>mix(x,b[j],t))
const nailBed=(s,x)=>.729-.31*x*x-.086*(s-.07)**2+.068*s

function surface(name,hand,roughness){
 const geometry=new T.BufferGeometry(),idx=[],rgb=[]
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness,metalness:0})
 const mesh=new T.Mesh(geometry,material)
 mesh.name=name;mesh.frustumCulled=false;mesh.castShadow=true
 const vert=(color)=>{rgb.push(...color);return rgb.length/3-1}
 function tri(i,j,k){
   if(hand>0)idx.push(i,j,k)
   else idx.push(j,i,k)
 }
 function bridge(a,b){
   for(let i=0;i<a.length;i++){
     const j=(i+1)%a.length
     if(a[i]<0||a[j]<0||b[i]<0||b[j]<0)continue
     tri(a[i],a[j],b[i]);tri(b[i],a[j],b[j])
   }
 }
 let xyz,col,buffer,indices,neighbours,amount,stops
 const smoothRegions=new Map()
 function relax(j,v){smoothRegions.set(j,v)}
 function allocate(){
   xyz=new Float32Array(rgb.length);col=new Float32Array(rgb)
   for(const [key,data] of [['position',xyz],['color',col]])
     geometry.setAttribute(key,new T.BufferAttribute(data,3).setUsage(T.DynamicDrawUsage))
   geometry.setIndex(idx)
   geometry.setAttribute('normal',new T.BufferAttribute(new Float32Array(rgb.length),3).setUsage(T.DynamicDrawUsage))
   // Relax only the web and knuckle transitions, leaving crease detail intact.
   const graph=new Map([...smoothRegions].map(([i])=>[i,new Set()]))
   for(let i=0;i<idx.length;i+=3){
     for(let k=0;k<3;k++){
       const j=idx[i+k]
       graph.get(j)?.add(idx[i+(k+1)%3])
     }
   }
   indices=Int32Array.from(graph.keys(),j=>3*j)
   neighbours=Int32Array.from([...graph.values()].flatMap(q=>[...q].map(index=>3*index)))
   amount=Float64Array.from(graph.keys(),j=>smoothRegions.get(j))
   stops=new Int32Array(indices.length)
   let pos=0,n=0
   for(const q of graph.values())stops[n++]=pos+=q.size
   buffer=new Float32Array(indices.length*3)
 }
 function place(j,v){
   xyz[3*j]=v.x;xyz[3*j+1]=v.y;xyz[3*j+2]=v.z
 }
 const p=V(),light=[.919,.496,.308]
 function finish(constrain){
   for(let pass=0;pass<9&&indices.length;pass++){
     let k=0,start=0
     for(let r=0;r<indices.length;r++){
       const j=indices[r],w=amount[r],end=stops[r],num=end-start
       let x=0,y=0,z=0
       for(let h=start;h<end;h++){
         const i=neighbours[h]
         x+=xyz[i];y+=xyz[i+1];z+=xyz[i+2]
       }
       buffer[k++]=mix(xyz[j],x/num,w)
       buffer[k++]=mix(xyz[j+1],y/num,w)
       buffer[k++]=mix(xyz[j+2],z/num,w)
       start=end
     }
     k=0
     for(let r=0;r<indices.length;r++){
       const j=indices[r]
       xyz[j]=buffer[k++];xyz[j+1]=buffer[k++];xyz[j+2]=buffer[k++]
     }
   }
   col.set(rgb)
   if(constrain)for(let i=0;i<xyz.length;i+=3){
     p.fromArray(xyz,i)
     const delta=constrain(p)
     p.toArray(xyz,i)
     if(delta>0){
       const blanch=.6*smooth(0,.003,delta)
       for(let j=0;j<3;j++)col[i+j]=mix(rgb[i+j],light[j],blanch)
     }
   }
   geometry.attributes.position.needsUpdate=true
   geometry.attributes.color.needsUpdate=true
   const normal=geometry.attributes.normal,values=normal.array
   values.fill(0)
   for(let i=0;i<idx.length;i+=3){
     const j=3*idx[i],k=3*idx[i+1],l=3*idx[i+2]
     const ax=xyz[k]-xyz[j],ay=xyz[k+1]-xyz[j+1],az=xyz[k+2]-xyz[j+2]
     const bx=xyz[l]-xyz[j],by=xyz[l+1]-xyz[j+1],bz=xyz[l+2]-xyz[j+2]
     const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx
     values[j]+=nx;values[j+1]+=ny;values[j+2]+=nz
     values[k]+=nx;values[k+1]+=ny;values[k+2]+=nz
     values[l]+=nx;values[l+1]+=ny;values[l+2]+=nz
   }
   for(let i=0;i<values.length;i+=3){
     const x=values[i],y=values[i+1],z=values[i+2],len=sqrt(x*x+y*y+z*z)||1
     values[i]=x/len;values[i+1]=y/len;values[i+2]=z/len
   }
   normal.needsUpdate=true
   geometry.boundingBox=geometry.boundingSphere=null
 }
 return {vert,bridge,tri,place,allocate,finish,mesh,relax}
}

function makePalm(s){
 const rest=[]
 const add=(x,y,z,color)=>{
   const j=s.vert(color)
   rest.push([j,x*.001,y*.001,z*.001])
   const wrist=.22*smooth(10,2,y)
   const thumb=.82*smooth(16,27,x)*smooth(6,18,y)*smooth(60,43,y)
   const root=.73*smooth(65,82,y)
   const edge=.225*smooth(18,28,abs(x))
   const weight=max(wrist,thumb,root,edge)
   if(weight>.001)s.relax(j,weight)
   return j
 }
 // Two surfaces with rounded edges. A rectangular opening on the radial
 // side is stitched directly to the first thumb ring.
 const rows=[-13,-12,-10,-8,-6,-4,-2,0,2,4,6,8,10,12,14,16]
 const thumbBase=rows.length-1
 for(let j=1;j<=S;j++)rows.push(16+2.8*j)
 for(let v=45;v<=84;v+=1.3)rows.push(v)
 rows.push(85)
 const rings=[]
 for(const [r,t] of rows.entries()){
   const top=smooth(47,85,t)
   const points=array(P,k=>{
     if(r>thumbBase&&r<thumbBase+S&&k>4*S&&k<5*S)return -1
     const side=k>=4*S&&k<=5*S||k>=9*S
     const sign=k<4.5*S||k>9.5*S?1:-1
     const u=k<=4*S?k/(2*S)-1:k<=5*S?1:k<9*S?1-(k-5*S)/(2*S):-1
     const turn=(k<5.5*S?k-4*S:k-9*S)*PI/S
     const y=t+top*(key(u,endX)-85)
     const R=key(y,width),D=key(y,depth)
     const flat=mix(.71,.83,smooth(16,76,t))
     let x=R*(side?u*(flat+(1-flat)*sin(turn)):flat*u)
     let z=D*(side?(u>0?1:-1)*cos(turn):sign)*(1-.17*u*u)
     if(!side)x=mix(x,38*u,top)
     else x=mix(x,u*(38+1.8*sin(turn)),top)
     const creaseMask=smooth(-11,5,t)
     const front=smooth(-.4,.7,z/D)
     const sideFade=side?cos(turn)**2:1
     let shade=1,red=0
     // Palm heel, central hollow, metacarpal ridge, thenar and hypothenar pads.
     if(z>0){
       z+=sideFade*(4*bell((x-20)/14)*bell((y-35)/22)+2.7*bell((x+23)/12)*bell((y-30)/27)-2.2*bell(x/13)*bell((y-43)/19))
       const lines=[
        [(y-10+.004*x*x),.72,smooth(25,15,abs(x))],
        [(y-69-.15*x-.004*x*x),.85,smooth(23,4,x)],
        [(y-60+.23*x+.003*x*x),.8,smooth(-24,-9,x)],
        [(x-4-.01*(y-33)**2),.96,smooth(11,25,y)*smooth(74,59,y)]
       ]
       for(const [q,r,gain] of lines){
         const crease=bell(q/r)*gain*sideFade
         z-=.53*crease;shade-=.16*crease
       }
     }
     for(let j=0;j<4;j++){
       const along=x-(j-1.5)*19*mix(.68,1,smooth(5,77,y))
       const mound=bell(along/7)*bell((y-knuckles[j]+2)/9)*sideFade
       const cord=bell(along/2.8)*bell((y-56)/28)
       z+=sign*(1.45*mound+(z<0?.69*cord:0))
       shade-=z<0?.044*cord:0
       red+=mound*.56
     }
     const shadeEdge=1-.115*top*smooth(.65,1,abs(cos((x/19)*PI)))
     const color=skin(front,shade*shadeEdge,red)
     return add(x,y,z,tone([.49,.18,.08],color,creaseMask))
   })
   if(r)s.bridge(rings.at(-1),points)
   rings.push(points)
 }
 const center=add(0,-13.8,0,[.49,.18,.08])
 for(let j=0;j<P;j++)s.tri(center,rings[0][(j+1)%P],rings[0][j])
 const rim=rings.at(-1)
 const webs=[null]
 for(let i=1;i<4;i++){
   const x=(i-2)*19
   webs.push(array(S+1,j=>{
     if(j===0)return rim[i*S]
     if(j===S)return rim[(9-i)*S]
     const h=PI*j/S
     return add(x,key(x/38,endX)+4*sin(h),10.7*cos(h),skin(.5+.4*cos(h),1-.14*sin(h)))
   }))
 }
 const holes=array(4,j=>{
   const i=3-j
   return array(N,k=>{
     if(k<S)return rim[i*S+k]
     if(k<2*S)return i===3?rim[3*S+k]:webs[i+1][k-S]
     if(k<3*S)return rim[(8-i)*S+k-2*S]
     return i===0?rim[6*S+k]:webs[i][4*S-k]
   })
 })
 holes.push(array(N,k=>{
   if(k<S)return rings[thumbBase+S-k][4*S]
   if(k<2*S)return rings[thumbBase][4*S+k-S]
   if(k<3*S)return rings[thumbBase+k-2*S][5*S]
   return rings[thumbBase+S][5*S-(k-3*S)]
 }))
 const pos=V()
 const place=({w,d,n,a})=>{
   for(const [j,x,y,z] of rest)s.place(j,pos.copy(w).addScaledVector(a,x).addScaledVector(d,y).addScaledVector(n,z))
 }
 return {place,holes}
}


function finger(s,nails,hand,index,base){
 const [rad,pip,mid,end]=profile[index]
 const dip=pip+mid,total=dip+end
 const thumb=index===4
 const half=[.607,.628,.594,.579,.669][index]
 const high=thumb?.688:.712
 const loops=[]
 let previous=base
 const steps=[]
 if(thumb)steps.push(13,15,17)
 else steps.push(6.5,8,10)
 for(let t=steps.at(-1)+1.5;t<total;){
   steps.push(t)
   const edge=min(abs(t-pip),abs(t-dip))
   t+=edge<4?.56:total-t<10?.85:1.95
 }
 steps.push(total)
 for(let j=1;j<9;j++)steps.push(total+.96*rad*sin(j*PI/18))
 for(const t of steps){
   const q=(total-t)/rad
   const heel=smooth(22,4,t)
   const cap=q<0?sqrt(max(0,1-(q/.96)**2)):1
   const P=bell((t-pip)/5.5),D=bell((t-dip)/4.1)
   const shaft=.9+.057*smooth(13,2,total-t)+.082*P+.019*D+.073*heel
   const opening=thumb?smooth(21,12,t):smooth(14,6,t)
   const xSize=rad*cap*(shaft+(thumb?.21:.062)*opening)
   const zSize=rad*cap*(shaft+.04+.08*opening+.017*heel)
   const coords=[]
   const ring=array(N,k=>{
     const a=angle(k),u=sin(a),v=cos(a),pad=smooth(-.25,.88,v)
     const x=xSize*u
     let z=zSize*v,shade=1-.045*heel
     if(v<0&&q<1.15){
       const mask=smooth(-.81,-.57,q)*smooth(1.08,.76,q)*smooth(.923,.57,abs(x/rad))
       const clip=nailBed(q,x/rad)*rad
       const depth=min(clip,-z)-max(0,.7-abs(clip+z))**2/2.8
       z=mix(z,-depth,mask)
       const r=(abs((q-.08)/high)**3.4+abs(x/rad/half)**3.4)**(1/3.4)
       const edge=bell((r-1.059)/.064)*smooth(-.79,-.29,q)
       shade*=1-.188*edge-.087*bell((r-.97)/.048)
       z-=.26*edge
     }
     for(const j of [pip,dip]){
       if(abs(t-j)>7)continue
       const h=(t-j+.64*sin(2*a+index*.82)-1.2*u*u+.38*sin(3*a+index)*u)/(j===dip?1.72:2.2)
       const pulp=bell(h/.298)+.39*bell((h+.99)/.27)
       const back=.71*bell((h+.66)/.34)+.43*bell(h/.28)+.42*bell((h-.62)/.36)
       const crease=mix(back,pulp,pad)
       shade*=1-.216*crease
       z-=.44*crease*v
     }
     const dist=Math.hypot(x+.45*(index-2)+.45*sin(t*.8),(q*rad-6)*.79)
     shade*=1-.022*smooth(10,0,dist)*pad*cos(2*PI*dist/1.15)
     shade+=.009*sin(3.1*a+q+.3*index)*sin(17.1*q-2.5*a)
     coords.push(x*.001,z*.001)
     const j=s.vert(skin(.95*pad,shade,.6*P+.38*D+.82*bell((t-total+3)/10)))
     const weight=thumb?.84*smooth(24,12,t):.72*smooth(20,6,t)
     if(weight>.001)s.relax(j,weight)
     return j
   })
   s.bridge(previous,ring)
   previous=ring
   loops.push({t,ring,coords})
 }
 const tip=s.vert(skin(.83,1,.6))
 for(let k=0;k<N;k++)s.tri(previous[k],previous[(k+1)%N],tip)

 // Contoured nail plate with a pale free edge and a subdued lunula.
 const plates=[]
 previous=null
 const nr=13
 const nc=nails.vert([.767,.349,.254])
 for(let j=1;j<=nr;j++){
   const r=j/nr
   const ring=array(N,k=>{
     const a=angle(k),u=sin(a),v=cos(a)
     const scale=r/(abs(u)**3.4+abs(v)**3.4)**(1/3.4)
     const q=.08+high*v*scale, x=half*u*scale*(1-.056*q)
     const rim=smooth(.88,1,r)
     const z=-nailBed(q,x)-.04-.019*(1-r*r)+.04*rim
     const edge=smooth(.428,.519,-q-.17*x*x)
     const lunula=.28*smooth(.549,.655,q-.72*x*x)
     const color=tone([.777,.348,.252],[.963,.741,.576],max(edge,lunula))
     const id=nails.vert(color.map(value=>value*(1-.158*rim)+.008*sin(88*x+index+.21*q)))
     plates.push([id,rad*.001*x,-rad*.001*q,rad*.001*z])
     return id
   })
   if(previous)nails.bridge(previous,ring)
   else for(let k=0;k<N;k++)nails.tri(ring[(k+1)%N],ring[k],nc)
   previous=ring
 }
 plates.push([nc,0,-.08*rad*.001,(-nailBed(.08,0)-.059)*rad*.001])

 const axes=[V(),V(),V()],dir=V(),across=V(),pulp=V(),at=V(),vertex=V(),normal=V()
 const posAt=(points,t)=>{
   let i=t<pip?0:t<dip?1:2
   const offset=t-[0,pip,dip][i]
   at.copy(points[i]).addScaledVector(axes[i],offset*.001)
   dir.copy(axes[i])
   for(let m=1;m<=2;m++){
     const q=t-(m===1?pip:dip)
     const range=m===1?10.9:min(10.5,end-3)
     if(abs(q)>=range)continue
     // Round the joint over a finite length, keeping the distal plate rigid.
     const f=(q/range+1)*.5
     dir.lerpVectors(axes[m-1],axes[m],f).normalize()
     at.copy(points[m]).addScaledVector(axes[m-1],-.0005*range*(1-f)**2)
                        .addScaledVector(axes[m],.0005*range*f*f)
   }
   across.crossVectors(dir,normal).normalize().multiplyScalar(hand)
   pulp.crossVectors(across,dir).multiplyScalar(hand)
 }
 return ({d,n,a,chains})=>{
   const points=chains[index]
   for(let j=0;j<3;j++)axes[j].subVectors(points[j+1],points[j]).normalize()
   normal.copy(n)
   if(thumb)normal.addScaledVector(d,.73).addScaledVector(a,-.74)
   for(const {t,coords,ring} of loops){
     posAt(points,t)
     for(let j=0;j<N;j++){
       vertex.copy(at).addScaledVector(across,coords[2*j]).addScaledVector(pulp,coords[2*j+1])
       s.place(ring[j],vertex)
     }
   }
   posAt(points,total)
   s.place(tip,vertex.copy(at).addScaledVector(dir,rad*.00096))
   for(const [id,x,y,z] of plates){
     vertex.copy(at).addScaledVector(across,x).addScaledVector(dir,y).addScaledVector(pulp,z)
     nails.place(id,vertex)
   }
 }
}

/**
 * World-space wrist w and orthonormal directions d (distal), n (volar),
 * a (thumb side) must satisfy a = hand * (d cross n). chains contains
 * index, middle, ring, little, thumb. Each holds four Vector3 landmarks.
 * constrain(vertex) can displace a world-space vertex and return the depth
 * in metres for a local pressure tint. Its argument is a reused scratch value.
 */
export function makeHand(hand){
 if(hand!==1&&hand!==-1)throw RangeError('Hand sign must be +1 or -1')
 const group=new T.Group()
 group.name=hand===1?'Right hand':'Left hand'
 const s=surface('Hand skin',hand,.65),nails=surface('Nail plates',hand,.38)
 const palm=makePalm(s)
 const digits=palm.holes.map((hole,i)=>finger(s,nails,hand,i,hole))
 s.allocate();nails.allocate()
 group.add(s.mesh,nails.mesh)
 group.pose=(frame,constrain=null)=>{
   palm.place(frame)
   for(const digit of digits)digit(frame)
   s.finish(constrain)
   nails.finish(constrain)
   return group
 }
 group.dispose=()=>{
   for(const o of group.children){o.geometry.dispose();o.material.dispose()}
 }
 return group
}
