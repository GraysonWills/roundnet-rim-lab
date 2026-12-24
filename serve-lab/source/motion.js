// All kinematics and solver coordinates use metres and seconds, Z up.
// Keep the horizontal aim axes fixed to the recorded ball mark.
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const mul=(a,t)=>[a[0]*t,a[1]*t,a[2]*t]
const sum=(...a)=>a.reduce(plus)
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const len=a=>Math.sqrt(dot(a,a))
const unit=a=>mul(a,1/len(a))
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
const reject=(a,n)=>sub(a,mul(n,dot(a,n)))
const blend=(a,b,t)=>plus(mul(a,1-t),mul(b,t))
const clamp=(x,l,h)=>Math.max(l,Math.min(x,h))
const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x))
const rot=(v,k,t)=>sum(mul(v,Math.cos(t)),mul(cross(k,v),Math.sin(t)),mul(k,dot(v,k)*(1-Math.cos(t))))
const rad=Math.PI/180
export const digits=['Palm','Index','Middle','Ring','Little','Thumb']
export const lengths=[[40,23,16],[44,25,17],[41,24,16],[35,19,14],[26,22,18]]
export const radii=[9,9.3,8.9,7.6,10.6]
// A two-link reach keeps the original shoulder and elbow plane. The desired
// wrist is constrained to the reach sphere before extracting contact speeds.
export function reach(S,E,W){
 const delta=sub(W,S),L=clamp(len(delta),.056,.604)
 const x=unit(delta),y=unit(reject(sub(E,S),x))
 const z=(.329**2-.277**2+L*L)/(2*L)
 return {s:S,e:sum(S,mul(x,z),mul(y,Math.sqrt(Math.max(0,.329**2-z*z)))),w:plus(S,mul(x,L))}
}
export function jointChains(w,d,n,a,flex,finish){
 const at=(along,across,push=0)=>sum(w,mul(d,.001*along),mul(a,.001*across),mul(n,.001*push))
 return lengths.map((seq,i)=>{
   const chain=[at([90,94,89,80,30][i],[28.5,9.5,-9.5,-28.5,29][i])]
   let y=0
   for(let j=0;j<3;j++){
     const thumb=i===4
     const open=thumb?[54,46,34][j]:[2,.5,-1,-6][i]
     const unused=i>=finish&&!thumb
     y+=rad*(thumb?[2,5,8][j]:unused?[-19,2,5][j]:[-7,1,2][j]+[13,12,6][j]*flex)
     const along=plus(mul(d,Math.cos(open*rad)),mul(a,Math.sin(open*rad)))
     const v=plus(mul(along,Math.cos(y)),mul(n,Math.sin(y)))
     chain.push(plus(chain[j],mul(v,seq[j]*.001)))
   }
   return chain
 })
}
// Derive a continuous pose from the same 120 Hz Blender track used by the viewer.
export function makeMotion(rig,input){
 const {frames,clip}=rig,{drive,hand:h,finish=2,arm=1,turn=1,curl=1}=input
 const [scale,yaw,loft,draw,brush,twist,pitch,flexRate,bend,roll=0,lateral=.010,along=.074,hightoss=0,rise=0]=drive
 const c=clip.contact-1,base=frames[c],fps=120
 const sample=(key,t)=>{
   const s=clamp(c+t*fps,clip.start-1,clip.end-1),j=Math.floor(s)
   const at=i=>frames[clamp(i,clip.start-1,clip.end-1)][key]
   const k=s-j,u=k*k
   return sum(mul(at(j-1),-.5*k*(1-k)**2),mul(at(j),1-2.5*u+1.5*k*u),mul(at(j+1),.5*k+2*u-1.5*k*u),mul(at(j+2),-.5*u*(1-k)))
 }
 const F=unit([-base.ball[0],-base.ball[1],0]),U=[0,0,1],L=mul(cross(U,F),h)
 const N=unit(sum(F,mul(L,yaw),mul(U,loft)))
 const D=unit(reject(plus(mul(L,-1),mul(U,pitch)),N))
 const A=mul(cross(D,N),h)
 const W=plus(base.wrist,mul(U,rise))
 const offset=sum(mul(N,.066),mul(D,along),mul(A,lateral))
 const origin=plus(W,offset)
 const tau=(clip.contact-clip.release)/fps+hightoss
 const gravity=[0,0,-9.81]
 const v=plus(mul(sub(origin,frames[clip.release-1].ball),1/tau),mul(gravity,tau/2))
 // Smooth the late toss into free flight. Keep the same release position
 // and the original motion through the beginning of the lift.
 const hold=.120,releaseTime=(clip.release-clip.contact)/fps
 const holdStart=sample('ball',releaseTime-hold)
 const holdVelocity=mul(sub(sample('ball',releaseTime-hold+.0001),sample('ball',releaseTime-hold-.0001)),5000)
 const releaseVelocity=sub(v,mul(gravity,tau))
 const ballAt=t=>{
   if(t>=-tau)return sum(origin,mul(v,t),mul(gravity,.5*t*t))
   if(t<=-tau-hold||Math.abs(hightoss)<1e-7)return sample('ball',t+hightoss)
   const u=1+(t+tau)/hold
   return sum(blend(holdStart,frames[clip.release-1].ball,smooth(u)),
     mul(holdVelocity,hold*u*(1-u)**2),mul(releaseVelocity,hold*u*u*(u-1)))
 }
 const Wv=mul(sub(frames[c+1].wrist,frames[c-1].wrist),fps/2)
 const speed=dot(Wv,N)*scale,stroke=sum(mul(N,speed),mul(D,-draw),mul(A,brush))
 const forward=mul(stroke,arm)
 function pose(t){
   // Sample the elbow plane independently of the target wrist to avoid
   // the singularity when the old elbow crosses the new line of reach.
   const delayPost=.049*smooth(t/.103)*(1-smooth((t-.117)/.24))
   const u=t-delayPost
   const S=sample('shoulder',t),oldS=sample('shoulder',u)
   const oldW=sample('wrist',u),oldE=sample('elbow',u)
   const oldArm=sub(oldW,oldS),oldPlane=unit(reject(sub(oldE,oldS),unit(oldArm)))
   const blendIn=smooth((t+.096)/.087)*smooth((.110-t)/.084)
   const late=Math.max(0,t-.004)
   const delay=late-.022*(1-Math.exp(-late/.022))
   const target=sum(W,mul(forward,t<0?.036*Math.tanh(t/.036):t-.77*delay),mul(N,-.19*delay*speed*arm))
   const x1=sub(target,S),dir1=unit(x1)
   const axis=unit(blend(unit(oldArm),dir1,blendIn))
   const reachLen=blendIn*len(x1)+(1-blendIn)*len(oldArm)
   // Start easing before the rising cut reaches full elbow extension.
   // Preserve the sampled stroke exactly from the start of the contact window.
   const onset=rise>0?.55:.586
   const reserve=rise>0?.054:.018
   const q=reachLen>onset?onset+reserve*Math.tanh((reachLen-onset)/reserve):reachLen
   const armPose=reach(S,plus(S,oldPlane),plus(S,mul(axis,q)))
   const w=armPose.w, fore=unit(sub(w,armPose.e))
   const palmRef=mul(unit(cross(fore,sub(armPose.e,S))),h)
   const phase=.030*Math.tanh(t/.030)*smooth((.083-t)/.057)*smooth((t+.068)/.059)
   const start=unit(blend(fore,D,blendIn))
   const norm=unit(reject(blend(palmRef,N,blendIn),start))
   const dir=rot(start,norm,h*turn*twist*phase)
   const a0=mul(cross(dir,norm),h)
   const n0=rot(norm,a0,h*bend*phase*turn)
   const d=rot(dir,a0,h*bend*phase*turn)
   const n=rot(n0,d,h*roll*phase*turn),a=rot(a0,d,h*roll*phase*turn)
   const amount=1/(1+Math.exp(-(t-.011)*flexRate))
   const flex=amount*curl*blendIn+.35*(1-blendIn)
   return {...armPose,d,n,a,chains:jointChains(w,d,n,a,flex,finish)}
 }
 return {pose,origin,v,ballAt,Wv,speed,tau}
}
