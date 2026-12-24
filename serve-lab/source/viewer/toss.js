import { Matrix4, Quaternion, Vector3 } from 'three'
const V=(...a)=>new Vector3(...a)
const vec=([x,y,z])=>V(x,z,-y)
const Q=()=>new Quaternion()
const smooth=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x))
const dir=(a,b)=>b.clone().sub(a).normalize()
const position=o=>V().setFromMatrixPosition(o.matrixWorld)
const orientation=o=>Q().setFromRotationMatrix(o.matrixWorld).normalize()
const rot=(a,b)=>Q().setFromUnitVectors(a,b)
const clamp=x=>Math.min(1,Math.max(-1,x))

// Support side of the authored cut. Solve after the animation mixer at each time.
// Keep animation channels untouched so a repeated seek cannot compound a change.
export function createToss(root,side,frames,clip,motion,radius=.052578){
 const side2=side==='R'?'L':'R'
 const [collar,upper,lower,palm]=['Clavicle','UpperArm','Forearm','Palm'].map(n=>root.getObjectByName(n+side2))
 const chain=[collar,upper,lower,palm]
 function reset(){
   for(const o of chain)o.matrixAutoUpdate=true
   collar.parent.updateWorldMatrix(true,false)
   collar.updateMatrixWorld(true)
 }
 reset()
 const tau=motion.tau,base=(clip.contact-clip.release)/120
 if(!Number.isFinite(tau)||Math.abs(tau-base)<1e-7||clip.j===1||clip.name==='Reverse cut'){
   const keep=()=>{}
   keep.reset=reset
   return keep
 }
 const right=side==='R'
 // Measured from the two source cut clips. Anchor is the center of the held
 // ball in the local palm frame. The endpoints are world-space palm poses.
 const anchor=V(right?-.027834:.027834,.09439,.058799)
 anchor.addScaledVector(V(right?-.41:.41,.15,.9).normalize(),radius-.052578)
 const startQ=right?new Quaternion(.027537,.63706,.633511,-.438246):new Quaternion(-.633511,-.438246,-.027537,.63706)
 const endQ=right?new Quaternion(-.000715,.702837,.629267,-.331726):new Quaternion(-.629267,-.331726,.000715,.702837)
 startQ.normalize();endQ.normalize()
 const origin=vec(frames[clip.release-1].ball)
 const velocity=vec(motion.v)
 velocity.y+=9.81*tau
 const matrix=new Matrix4()
 function setBone(b,point,q){
   b.matrixAutoUpdate=false
   matrix.makeRotationFromQuaternion(q).setPosition(point)
   b.matrix.copy(b.parent.matrixWorld).invert().multiply(matrix)
   b.matrixWorld.copy(matrix)
 }
 function pose(t){
   reset()
   const time=t+tau
   if(time>=.20)return
   const ease=smooth(time/.20)
   const C=position(collar),S0=position(upper),E0=position(lower),W0=position(palm)
   const a=C.distanceTo(S0),b=S0.distanceTo(E0),c=E0.distanceTo(W0)
   const rest=orientation(palm)
   const target=Q().slerpQuaternions(startQ,endQ,smooth(1+time/.28)).slerp(rest,ease)
   // The support hand follows through briefly, then rejoins the source clip.
   const center=time<=0?vec(motion.ballAt(t)):origin.clone().addScaledVector(velocity,-.024*Math.expm1(-time/.024))
   const W=center.sub(anchor.clone().applyQuaternion(target)).lerp(W0,ease)
   // Protract the clavicle as the torso turns away from release. The elbow
   // keeps a reserve of flexion instead of snapping to full extension.
   const raw=S0.distanceTo(W),goal=raw<=.50?raw:.50+.094*Math.tanh((raw-.50)/.094)
   const axis=dir(C,W),line=dir(C,S0),span=C.distanceTo(W)
   const angle=Math.acos(clamp((span*span+a*a-goal*goal)/(2*a*span)))
   const S=C.clone().addScaledVector(axis,a*Math.cos(angle)).addScaledVector(line.clone().projectOnPlane(axis).normalize(),a*Math.sin(angle))
   const towards=dir(S,W),d=S.distanceTo(W)
   const along=(d*d+b*b-c*c)/(2*d)
   const across=Math.sqrt(Math.max(0,b*b-along*along))
   const baseline=E0.clone().sub(S0).projectOnPlane(dir(S0,W0)).normalize().applyQuaternion(rot(dir(S0,W0),towards))
   const pole=V(0,-1,0).applyQuaternion(target).projectOnPlane(towards).normalize().lerp(baseline,ease).normalize()
   const E=S.clone().addScaledVector(towards,along).addScaledVector(pole,across)
   const cq=rot(line,dir(C,S)).multiply(orientation(collar))
   const uq=rot(dir(S0,E0),dir(S,E)).multiply(orientation(upper))
   const fore=dir(E,W)
   const lq=rot(dir(E0,W0),fore).multiply(orientation(lower))
   // Distribute axial palm orientation through the forearm.
   const x0=V(1,0,0).applyQuaternion(palm.quaternion).applyQuaternion(lq).projectOnPlane(fore).normalize()
   const x1=V(1,0,0).applyQuaternion(target).projectOnPlane(fore).normalize()
   lq.premultiply(rot(x0,x1))
   setBone(collar,C,cq)
   setBone(upper,S,uq)
   setBone(lower,E,lq)
   setBone(palm,W,target)
   collar.updateMatrixWorld(true)
   return {C,S,E,W,target,raw,d,goal,reach:S.distanceTo(W),clavicle:cq}
 }
 pose.reset=reset
 return pose
}
