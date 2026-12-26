import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {root,host,initial,connect} from './studio.js'
import {track,trial,rig,fps} from './data.js'
const $=s=>root.querySelector(s)
const each=(s,fn)=>root.querySelectorAll(s).forEach(fn)
import {makeBall} from './ball.js'
import {createToss} from './toss.js'
import {lens} from './lens.js'
import {makeHand} from './hand.js'
import {createArm} from './arm.js'
import {trimHand} from './trim.js'
import {makeMotion} from '../motion.js'
import {contactScene,endRotation} from './impact.js'
import {contactSkin,bedMap} from './surface.js'
const world=([x,y,z])=>new T.Vector3(x,z,-y)
const V=(...p)=>new T.Vector3(...p)
const up=V(0,1,0)
let study,toss,zoomBall
let {stroke,grip,hand,take,brand,variant,count,mode,edge}=initial
function option(key,fast=stroke,sticky=grip){
 const base=study[key],x=base.extra
 if(!x)return base
 const out=fast?(sticky?x.high:x.ref):(sticky?x.oldHigh:base)
 return {id:key,c:fast?x.c:base.c,shot:out.shot,controls:out.controls}
}
function result(s){
 return s.net?turn(s.net.turn):s.lipTouch?'Lip hit':s.railTouch?'Rim hit':s.kind==='Miss'?'Miss':'No exit'
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const smooth=t=>(t=clamp(t,0,1),t*t*(3-2*t))
const stage=$('.stage'),canvas=$('#scene'),notice=$('#notice')
let camera,scene,renderer,orbit,dirty=true,view='wide',playing=false,start=0,end=0,time=0,stamp,loadId=0
let shapes,clip,frames,c,run,shot,ball,actor,motion,handScene,flight,jumps,overlay,previousTarget,manual=false,transparent=false,watch,nav
const hands={},balls={}
const show=(s,on)=>$(s).toggleAttribute('hidden',!on)
const render=()=>dirty=true
function addLight(){
  const hemi=new T.HemisphereLight(0xfaffff,0xe6e8dd,1.72)
  const key=new T.DirectionalLight(0xfff3dc,1.92)
  key.position.set(-4,5,2.5)
  key.target.position.set(-2.85,.7,0)
  key.castShadow=true
  key.shadow.mapSize.set(1024,1024)
  Object.assign(key.shadow.camera,{left:-2.3,right:2.3,bottom:-2.3,top:2.3,near:.1,far:12})
  key.shadow.normalBias=.007
  key.shadow.bias=-.0006
  key.shadow.radius=4
  const fill=new T.DirectionalLight(0xebf5ff,1.08)
  fill.position.set(4,4,-3)
  const floor=new T.Mesh(new T.PlaneGeometry(28,28),new T.ShadowMaterial({color:0x274448,opacity:.16}))
  floor.rotation.x=-Math.PI/2
  floor.position.y=-.001
  floor.receiveShadow=true
  scene.add(key,key.target,hemi,fill,floor)
}
const models=new Map()
async function parse(id){
 const model=await new GLTFLoader().parseAsync(await rig(id),'')
 model.scene.traverse(o=>{
   if(o.isLight||/^Floor$/i.test(o.name))o.visible=false
   if(!o.isMesh)return
   o.castShadow=o.isSkinnedMesh
   o.frustumCulled=!o.isSkinnedMesh
 })
 const mix=new T.AnimationMixer(model.scene)
 const acts=model.animations.map(t=>{const a=mix.clipAction(t);a.paused=true;a.play();return a})
 const set=model.scene.getObjectByName('P07')
 const deck=set.getObjectByName('P07Lip'),net=set.getObjectByName('Net')
 const lip=deck.getObjectByName('Deck')
 lip.material=lip.material.clone()
 Object.assign(lip.material,{transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide})
 net.geometry=net.geometry.clone()
 const coords=net.geometry.attributes.position
 const rest=coords.array.slice()
 const side=id.at(-1)
 trimHand(model.scene,side)
 model.scene.getObjectByName('Ball').visible=false
 return {root:model.scene,mix,acts,set,deck,net,coords,rest,arm:createArm(model.scene,side)}
}
function trace(){
 const rows=shot.frames,rot=endRotation(c)
 const rotations=rows.map((r,i)=>{
   if(i){
     const a=rows[i-1]
     const w=world(r.slice(4,7)).add(world(a.slice(4,7))).multiplyScalar(.5*(r[0]-a[0]))
     const angle=w.length()
     if(angle)rot.premultiply(new T.Quaternion().setFromAxisAngle(w.normalize(),angle))
   }
   return rot.clone()
 })
 const contact=shot.surface&&contactSkin(shot,rotations)
 return t=>{
   let i=1
   while(i<rows.length-1&&rows[i][0]<t)i++
   const a=rows[i-1],b=rows[i],k=clamp((t-a[0])/(b[0]-a[0]||1),0,1)
   const f=a.map((x,j)=>x+(b[j]-x)*k)
   ball.position.copy(world(f.slice(1,4)));ball.quaternion.copy(rotations[i-1]).slerp(rotations[i],k)
   if(contact&&contact(t,ball,f))return f
   const d=clamp(f[8]/c.R,0,.26)
   // Compress along the gravity direction independently of the printed ball's rotation.
   ball.matrixAutoUpdate=!d
   if(d){
     const stretch=1/Math.sqrt(1-d)
     ball.matrix.makeScale(stretch,1-d,stretch).multiply(new T.Matrix4().makeRotationFromQuaternion(ball.quaternion)).setPosition(ball.position)
     ball.matrixWorldNeedsUpdate=true
   }
   return f
 }
}
function updateNet(a){
 const {net,coords,rest,set,deck}=shapes
 // Override the baked default stroke even on a seek back to the toss.
 const X=a?.[9]??0,H=a?.[10]??0,tilt=a?.[11]??0,cg=shot.hardware.xcg
 set.position.set(X-.139*tilt,H+cg*tilt,0)
 set.rotation.set(0,0,-tilt)
 deck.position.set(0,a?.[12]??0,0)
 if(net.morphTargetInfluences)net.morphTargetInfluences.fill(0)
 const sag=a&&a[7]>.0001?Math.max(a[7],.2032+c.R-a[3]+H-tilt*(a[1]-X-cg)):0
 if(a?.bed){
   const map=shapes.bedMap??=bedMap(rest)
   for(let i=0;i<coords.count;i++)coords.setY(i,rest[i*3+1]+a.bed[map[i]])
   coords.needsUpdate=true;shapes.moving=true
   return
 }
 if(sag||shapes.moving){
   for(let i=0;i<coords.count;i++){
     const x=rest[3*i],z=rest[3*i+2],e=clamp((.4572-Math.hypot(x,z))/.034,0,1)
     coords.setY(i,rest[i*3+1]-(sag?sag*Math.exp(-.5*((x+X-a[1])**2+(z+a[2])**2)/.108**2)*e:0))
   }
   coords.needsUpdate=true;shapes.moving=sag>0
 }
}
let ghost,ghostPath
function comparePath(key){
 if(ghost){
   ghost.removeFromParent()
   ghost.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
   ghost=ghostPath=null
 }
 each('[data-test]',b=>b.setAttribute('aria-pressed',key===b.dataset.test))
 if(!key){render();return}
 const rows=key==='bare'?run.bare.frames:run.controls[key].path
 const points=rows.map(a=>world(a.slice(1,4)))
 ghost=new T.Group()
 const line=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineDashedMaterial({color:0x5630bc,dashSize:.023,gapSize:.013,depthTest:key==='bare',transparent:true}))
 line.renderOrder=6
 line.computeLineDistances()
 const echo=new T.Mesh(new T.SphereGeometry(c.R,36,24),new T.MeshBasicMaterial({color:0x7049ca,transparent:true,opacity:.32,depthWrite:false}))
 ghost.add(line,echo)
 overlay.add(ghost)
 ghostPath=t=>{
   echo.visible=t>=(key==='bare'?shot.contacts.rim.start:rows[0][0])
   t=Math.min(t,rows.at(-1)[0])
   if(!echo.visible)return
   let i=1
   while(i<rows.length-1&&t>rows[i][0])i++
   echo.position.copy(points[i-1]).lerp(points[i],(t-rows[i-1][0])/(rows[i][0]-rows[i-1][0]))
   if(key==='bare')echo.material.opacity=.36*smooth((echo.position.distanceTo(ball.position)-.036)/.06)
 }
 ghostPath(time-c.time)
 render()
}
function guide(){
 ghost=ghostPath=null
 if(overlay){overlay.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});overlay.removeFromParent()}
 overlay=new T.Group();scene.add(overlay)
 function path(points,r,color){
   const tube=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),192,r,6,false),
       new T.MeshBasicMaterial({color,transparent:true,opacity:.68,depthWrite:false}))
   overlay.add(tube)
 }
 const pts=shot.frames.map(a=>world(a.slice(1,4)))
 path(pts,shot.lipTouch?.0035:.008,0xd4551d)
 if(shot.net){
   const p=world(shot.frames.reduce((a,b)=>Math.abs(a[0]-shot.entry.t)<Math.abs(b[0]-shot.entry.t)?a:b).slice(1,4))
   const F=incoming()
   const line=new T.Line(new T.BufferGeometry().setFromPoints([p.clone().addScaledVector(F,-1),p.clone().addScaledVector(F,2.6)]),new T.LineDashedMaterial({color:0x526d7c,dashSize:.038,gapSize:.026}))
   line.computeLineDistances();overlay.add(line)
 }
}
function incoming(){
 const f=world(c.origin).setY(0).normalize().negate()
 return !shot.entry?f:f.clone().multiplyScalar(shot.entry.vel[0]).addScaledVector(up.clone().cross(f),shot.entry.vel[1]).normalize()
}
function poseAt(t){
 const p=motion.pose(t)
 return {w:world(p.w),e:world(p.e),d:world(p.d),a:world(p.a),n:world(p.n),chains:p.chains.map(chain=>chain.map(world))}
}
function drawBody(t){
 const {acts,mix,arm}=shapes
 const n=clamp(clip.contact+fps*t,clip.start,clip.end)-1
 const lo=Math.floor(n),hi=Math.min(frames.length-1,lo+1)
 for(const act of acts){
   const times=act.getClip().tracks[0].times
   act.time=times[lo]+(times[hi]-times[lo])*(n-lo)
 }
 mix.update(0)
 toss(t)
 const p=poseAt(t),actual=arm(p.e,p.w)
 const shift=actual.wrist.clone().sub(p.w)
 p.w.copy(actual.wrist)
 for(const chain of p.chains)for(const v of chain)v.add(shift)
 const metrics=handScene(t,actor,p,flight)
 updateNet(metrics.phase)
 return {p,...metrics}
}
function size(){
 renderer.setSize(stage.clientWidth,stage.clientHeight,false)
 if(c)position(time,true)
}
function position(t,resize=false){
 const w=stage.clientWidth,h=stage.clientHeight,aspect=w/h
 const f=incoming(),right=f.clone().cross(up),sgn=hand==='R'?1:-1
 const near=world(c.origin),hip=world(frames[clip.contact-1].hip)
 const body=hip.clone().lerp(near,.34);body.y=.90
 const rightSide=right.clone().multiplyScalar(sgn)
 const fullOffset=f.clone().multiplyScalar(1.32).addScaledVector(rightSide,.85).addScaledVector(up,.37).normalize()
 const closeOffset=world(motion.pose(.008).a).addScaledVector(world(motion.pose(.008).d),.55).addScaledVector(f,.3).normalize()
 const center=V(0,.23,0)
 const span=Math.max(shot.range||0,1.2)+4.12
 const broadcast=mode==='move'&&view==='wide'
 const z=broadcast?(smooth((t+.066)/.059)*(1-smooth((t-c.time-.025)/.078))):mode==='touch'?1:0
 const wide=broadcast?smooth((t-c.time-.003)/.123):mode==='fly'?1:0
 const follow=ball.position.clone()
 let offset=fullOffset.clone().lerp(closeOffset,z).normalize()
 let target=body.clone().lerp(follow,z)
 let height=Math.max(2.34,2.37/aspect),closeH=Math.max(.302,.34/aspect)
 height*=Math.pow(closeH/height,z)
 const half=V(0,.71,0).addScaledVector(f,(Math.max(shot.range||0,1.2)-2.65)/2)
 if(wide){
    target.lerp(half,wide)
    height+=(Math.max(2.87,span/aspect)-height)*wide
    offset.lerp(rightSide.clone().addScaledVector(up,.39).addScaledVector(f,-.14).normalize(),wide).normalize()
 }
 if(view==='rear')offset=f.clone().negate().addScaledVector(up,mode==='touch'?0:.24)
 if(view==='front')offset=f.clone().addScaledVector(up,.12)
 if(view==='side')offset=right.clone().addScaledVector(up,mode==='touch'?0:.2)
 if(view==='top')offset=up.clone().addScaledVector(f,-.001)
 if(view==='net')offset=right.clone().multiplyScalar(1.1).addScaledVector(up,.44).addScaledVector(f,-.28)
 if(mode==='fly'&&view!=='side'){
    target.copy(center);height=Math.max(1.72,1.88/aspect)
    if(view==='rear')offset.y=.62
    // Keep a landing or an off-center miss in frame after the net close-up.
    const u=shot.exit?smooth((t-c.time-shot.exit.t)/.135):1
    target.lerp(follow,u)
    height+=u*(view==='top'?.38:.52)
 }
 if(mode==='fly'&&view==='lip'){
    const hit=shot.contacts.lip
    // Frame the one installed module. Pull back to follow the departure.
    const u=hit?smooth((t-c.time-hit.end)/.21):0
    const landing=world(shot.land||[0,0,0])
    target.set(.519,.201,0).lerp(landing.multiplyScalar(.5).setY(.44),u)
    offset.set(.38,.4,-1)
    height=Math.max(.31,.41/aspect)+u*Math.max(1.64,(shot.range+.98)/aspect)
 }
 if(mode==='move'&&!broadcast&&t>c.time){
    const ease=smooth((t-c.time)/.28)
    target.lerp(half,ease)
    height+=(Math.max(3.4,span/(view==='top'?1:aspect))-height)*ease
 }
 // Follow the ball through the turn with the arrival course pointing up.
 const bird=broadcast&&shot.net?smooth((t-c.time-.11)/.2):0
 if(bird||mode==='fly'&&view==='top'&&shot.net){
    const g=bird||1
    const centerAt=V(0,.2,0)
    const arrive=c.time+shot.entry.t
    const depart=c.time+shot.exit.t
    const before=1-smooth((t-arrive+.235)/.21)
    centerAt.lerp(follow,before*.78)
    const passed=smooth((t-depart)/.23)
    centerAt.lerp(follow,passed*.49)
    const reach=Math.max(0,follow.clone().setY(0).length())
    const open=Math.max(1.87,2.03/aspect,(1.52+reach)*passed*Math.max(1,1/aspect))
    target.lerp(centerAt,g)
    height+=(open-height)*g
    // Interpolate polar angle so the orbit does not spin around the pole.
    if(broadcast){
      const phi=Math.atan2(offset.dot(right),-offset.dot(f))*(1-g)
      const tilt=Math.acos(clamp(offset.clone().normalize().y,-1,1))*(1-g)+.001*g
      offset.copy(up).multiplyScalar(Math.cos(tilt)).addScaledVector(f,-Math.cos(phi)*Math.sin(tilt)).addScaledVector(right,Math.sin(phi)*Math.sin(tilt))
    }
 }
 if(mode==='touch'&&view==='detail')offset.copy(closeOffset)
 const shift=(mode==='move'&&z<.01?.022:Math.min(22/h,.07))*height
 target.y+=shift
 if(!manual){
   camera.position.copy(target).addScaledVector(offset.normalize(),5)
   orbit.target.copy(target);orbit.update()
 }else if(previousTarget){
   camera.position.add(target.clone().sub(previousTarget));orbit.target.add(target.clone().sub(previousTarget));orbit.update()
 }
 previousTarget=target.clone()
 camera.top=height*.5;camera.bottom=-height*.5;camera.left=-height*aspect/2;camera.right=height*aspect/2
 camera.updateProjectionMatrix()
 overlay.visible=mode==='fly'||(mode==='move'&&t>c.time+.135)
 render()
}
const direction=n=>Math.abs(n)<.005?'straight':n>0?'left':'right'
const rpm=n=>Math.round(Math.abs(n))+' rpm'
const roll=n=>n<0?'↺':'↻'
const overhead=n=>n>0?'↺':'↻'
const row=(label,val)=>'<div class="force"><span>'+label+'</span><b>'+val+'</b></div>'
const ms=t=>Math.round(t*10000)/10
const turn=n=>Math.abs(n)<.05?'Straight':Math.abs(n).toFixed(1)+'° '+direction(n)
const fmt=n=>Math.round(n)>0?'+'+Math.round(n):String(Math.round(n))
const text=(s,v)=>$(s).textContent=v
function pressure(){
 const x=t=>5+310*clamp((t-c.first)/(c.last-c.first),0,1)
 const data=c.hist.filter(f=>f.time>=c.first&&f.time<=c.last)
 const path=(fn,color)=>{
   const pts=data.map(f=>x(f.time).toFixed(2)+' '+(99-87*fn(f)/c.peak).toFixed(2)).join(' L')
   return '<path d="M5 99 L'+pts+' L315 99" stroke="'+color+'" stroke-width="2.2" fill="'+color+'" fill-opacity=".11"/>'
 }
 let svg=[26,62,99].map(y=>'<path d="M5 '+y+'H315" stroke="#dbe8e5"/>').join('')
 svg+=path(f=>f.points[0].load,'#008377')+path(f=>f.total-f.points[0].load,'#d05b27')
 $('#pressChart').innerHTML=svg+'<path id="marker" d="M0 6V105" stroke="#143348" stroke-width="1.7"/>'
 const final=c.pads.reduce((a,b)=>(a.last??-2)>(b.last??-2)?a:b)
 const palm=c.pads[0]
 text('#last',!palm.last?'The palm stays clear. '+final.name+' releases last.':final===palm?'The palm releases last.':final.name+' releases last, '+ms(final.last-palm.last)+' ms after the palm lets go.')
 const total=c.pads.reduce((s,p)=>s+p.impulse,0)
 const f=world(c.origin).setY(0).normalize().negate(),left=up.clone().cross(f)
 $('#pads').innerHTML=c.pads.map(p=>{
   const w=world(p.angularImpulse).multiplyScalar(45/Math.PI/c.mass/c.R**2)
   return '<tr><td>'+p.name+'</td><td>'+(p.impulse/total*100).toFixed(1)+'%</td><td>'+fmt(w.dot(f))+'</td><td>'+fmt(w.y)+'</td><td>'+fmt(w.dot(left))+'</td></tr>'
 }).join('')
 text('#touchSummary','The ball starts without spin. Contact lasts '+ms(c.last-c.first)+' ms. Peak ball dent is '+(c.maxDent*1000).toFixed(1)+' mm. Each row shows its contribution at release.')
 return x
}
function describe(){
 const net=shot.net,drop=take===3
 const launch=c.axes[2]
 text('#releaseArrow',overhead(launch)+' ')
 text('#releaseRate',rpm(launch))
 text('#axis','Vertical spin at release')
 text('#deflection',result(shot))
 text('#sideName',net?'Turn at the net':shot.lipTouch?'17° ramp':shot.railTouch?'Rim contact':'No clean return')
 show('#edgeView',edge);show('#strokeControls',!edge);show('#tryEdge',!edge)
 text('#defaults',edge?'Exit example':'Reset swing')
 if(edge){
   const pair=key=>run.bare[key].toFixed(2)+' → '+shot[key].toFixed(2)+' m'
   $('#pairResults').innerHTML=row('Bare → P07','17°')+row('Peak height',pair('apex'))+row('Landing distance',pair('range'))
   $('#showBare').setAttribute('aria-pressed','true')
   comparePath('bare')
 }
 const hardware=['rim','lip'].flatMap(k=>shot.contacts[k]?[k+' '+shot.contacts[k].peak.toFixed(1)+' N']:[])
 text('#hardwareReadout',hardware.length?'Peak load · '+hardware.join(' · '):net?'The ball clears the rim and lip.':'No hardware contact.')
 text('#why',['The palm touches first, then the fingers take over.','The arm moves 9% slower at contact.','Wrist turn and bend are reduced by 45%.','Active curl is off. The starting finger positions still apply.'][variant]+' '+(variant===3?'':(['','The index curls.','Index and middle curl.','Index, middle and ring curl.'][count]))+' Other fingers can still touch.')
 const standard=option(hand+take+brand+'20'),ref=standard.c.axes[2]
 show('#experiment',take<2&&!edge);show('#contrast',take<2&&!edge)
 if(take<2&&!edge){
   const caption=stroke?(take===0?'Early rising toss with a fast brush.':'Longer brush through the index finger.'):'Original swing and toss.'
   const other=option(run.id,stroke,1-grip)
   const test=other.shot.net?result(other.shot):other.shot.kind.toLowerCase()
   text('#matchNote',caption+' With '+(grip?'original':'higher')+' grip, this swing gives '+test+'.')
   $('#matrix').innerHTML=[0,1].map(k=>{
     const low=option(run.id,k,0),high=option(run.id,k,1),[r,b,v]=low.c.axes
     return '<tr><td>'+(k?'Sharp':'Original')+'</td><td><span class="spinDetail">'+overhead(v)+' </span>'+rpm(v)+'</td><td><span class="spinDetail">'+roll(r)+' </span>'+rpm(r)+'</td><td>'+result(low.shot)+'</td><td>'+result(high.shot)+'</td></tr>'
   }).join('')
 }
 const release=drop?(c.axes[1]<0?'Backspin':'Topspin')+' at release · '+rpm(c.axes[1]):'Roll at release, facing the net · '+roll(c.axes[0])+' '+rpm(c.axes[0])
 const compare=run.id===standard.id?release:'Standard from above · '+overhead(ref)+' '+rpm(ref)+' · '+result(standard.shot)+' at the net.'
 text('#compare',compare)
 show('#pressure',mode!=='fly');show('#ground',mode==='fly')
 if(net){
   const [r,b,y]=net.axis
   text('#clock',(y>0?'↺ Counterclockwise':'↻ Clockwise')+' · '+rpm(y))
   const side=v=>Math.abs(v)<1e-5?'Centered':v>0?'← Left':'Right →'
   $('#forces').innerHTML=row('Roll, facing the net',roll(r)+' '+rpm(r))+row(b<0?'Backspin':'Topspin',rpm(b))+row('Skin motion from spin',side(net.rotation[1]))+row('Slide across the cords',side(net.slip[1]))+row('Sideways net push',side(net.impulse[1]))
   text('#result','The dashed line continues the approach. Orange traces the shot. Both are drawn to scale.')
   if(drop)$('#forces').insertAdjacentHTML('beforeend',row(shot.exit.spin[1]>0?'Exit topspin':'Exit backspin',rpm(shot.exit.spin[1])))
   text('#components','The loaded part of the ball slides '+Math.abs(net.slip[1]).toFixed(2)+' m/s '+direction(net.slip[1])+' on average. Friction supplies '+(net.friction[1]*1000).toFixed(1)+' mN·s sideways and the sloped cords add '+(net.normal[1]*1000).toFixed(1)+' mN·s. Left is positive.')
 }else{
   text('#clock','No clean rebound')
   $('#forces').replaceChildren()
   text('#components','This shot has no clean mesh exit to compare.')
   text('#result',shot.railTouch||shot.lipTouch?'Hardware contact changes the flight. Follow the orange path to the landing.':'This trajectory misses the set.')
 }
 const ctrl=run.controls
 const matched=mode==='fly'&&!!ctrl.all
 show('#compare',!matched);show('#matches',matched)
 if(matched){
   const part=drop?'top':'roll',name=drop?'backspin':'roll'
   const tests=[['flipvertical','Flip vertical spin'],['flip'+part,'Flip '+name],['vertical','Without vertical spin'],[part,'Without '+name],['all','Without any spin']]
   $('#matched').innerHTML=row('Selected shot',turn(net.turn))+tests.map(([id,label])=>'<button class="force" aria-pressed="false" data-test="'+id+'"><span>'+label+'</span><b>'+result(ctrl[id])+'</b></button>').join('')
   each('[data-test]',b=>b.onclick=()=>comparePath(b.getAttribute('aria-pressed')==='true'?null:b.dataset.test))
 }else $('#matched').replaceChildren()
 text('#controls',ctrl.all?'Starting at the same position and velocity 38 cm above ground, the turn is '+turn(net.turn)+' with all spin, '+result(ctrl.vertical)+' without vertical spin, '+result(ctrl.roll||ctrl.top)+' without '+(drop?'backspin':'roll')+' and '+result(ctrl.all)+' with all spin removed.':edge?'This comparison keeps the entire strike and spin fixed. Only the P07 assembly changes.':'Choose Full motion and Two for the matched spin tests.')
 watch=pressure()
}
function seek(t){
 time=clamp(t,start,end)
 ball.matrixAutoUpdate=true
 const {loads,dent,depth,phase:state}=drawBody(time)
 currentW=state?.[6]||0
 const force=loads.reduce((a,b)=>a+b,0),within=time>=c.first&&time<=c.last
 const flightTime=time-c.time
 ghostPath?.(flightTime)
 const contact=['lip','rim','net'].find(k=>shot.contacts[k]?.windows.some(([lo,hi])=>flightTime>=lo-1e-8&&flightTime<=hi+1e-8))
 const phase=time< -motion.tau-.00001?'Setup':time<c.first?'Toss':within?(loads[0]>=force/2?'Palm':'Fingers'):time<c.time+.02?'Release':contact?contact[0].toUpperCase()+contact.slice(1):time===end&&mode!=='touch'?(shot.land?'Ground':'End'):flightTime>(shot.exit?.t??Infinity)?'Rebound':'Flight'
 text('#phase',phase);text('#frame',(time>0?'+':'')+(Math.abs(time)<.05?ms(time):Math.round(time*1000))+' ms')
 contactNote=within?'Dent '+(dent*1000).toFixed(1)+' mm · Pad '+(depth*1000).toFixed(1)+' mm':contact?phase+' · '+shot.contacts[contact].peak.toFixed(1)+' N peak':''
 updateLive()
 $('#marker').setAttribute('transform','translate('+watch(time)+' 0)')
 text('#instant',Math.round(force)+' N')
 text('#elapsed',ms(clamp(time,c.first,c.last)-c.first)+' / '+ms(c.last-c.first)+' ms')
 $('#progress').value=nav.inv(time);$('#progress').setAttribute('aria-valuetext',phase+' '+$('#frame').textContent)
 $('.rail').style.setProperty('--part',nav.inv(time)/10000)
 each('[data-jump]',(b,i)=>b.setAttribute('aria-current',Math.abs(time-jumps[i])<.00012))
 $('#back').disabled=time<=start;$('#next').disabled=time>=end
 position(time)
}
function overheadView(){
 return mode==='fly'&&view==='top'||mode==='move'&&view==='wide'&&shot.net&&time>c.time+.31
}
let currentW=0,spinVisible=false
let contactNote=''
function updateLive(){
 let label=contactNote
 if(spinVisible&&overheadView()&&!manual&&Math.abs(currentW)>.05)
   label=overhead(currentW)+' '+rpm(currentW*30/Math.PI)+' now · gravity into screen'
 if(!label){
   if(mode==='fly'||mode==='move'&&time>c.time+.135)label=edge&&ghost?'Orange · 17° lip   /   Purple · bare':shot.net?'Orange path · dashed approach':'Orange path · 17° setup'
   else if(time< -motion.tau)label='Set up'
   else if(time<c.first)label='Toss to the '+(hand==='R'?'right':'left')
   else if(spinVisible)label=overhead(c.axes[2])+' '+rpm(c.axes[2])+' from above at release'
 }
 text('#live',label)
}
function markSpin(){
 const visible=spinVisible&&overheadView()&&!manual&&Math.abs(currentW)>.05
 show('#twirl',visible)
 if(!visible)return
 const v=ball.position.clone().project(camera)
 const radius=c.R*camera.zoom*stage.clientHeight/(camera.top-camera.bottom)
 const px=Math.max(44,(radius+12)*60/21)
 Object.assign($('#twirl').style,{left:(1+v.x)*50+'%',top:(1-v.y)*50+'%',width:px+'px',height:px+'px',transform:'translate(-50%,-50%) scaleX('+(currentW>0?-1:1)+')'})
}
function setView(id){
 manual=false;view=id;previousTarget=null;camera.zoom=1
 updateLive()
 each('[data-view]',b=>b.setAttribute('aria-pressed',id===b.dataset.view))
 position(time)
}
function visibility(){
 const see=transparent&&mode!=='fly'
 show('#transparent',mode!=='fly')
 $('#transparent').setAttribute('aria-pressed',see)
 const mat=ball.material
 mat.transparent=see;mat.opacity=see?.29:1;mat.depthWrite=!see;mat.needsUpdate=true
 ball.renderOrder=see?4:1;render()
}
function chooseTimes(){
 const land=c.time+shot.duration
 const hit=shot.contacts.lip||shot.contacts.rim||shot.contacts.net
 const at=hit?c.time+hit.start:land,exit=hit?c.time+hit.end:land
 const mid=hit?c.time+hit.time:land
 const title=shot.lipTouch?'Lip':shot.railTouch?'Rim':shot.net?'Net':'Miss'
 const touch=mode==='touch',fly=mode==='fly'
 const f=c.hist.find(q=>q.total>1&&q.points[0].load<q.total*.46)
 const fingers=Math.max(f?.time||0,c.last*.74)
 const first=Math.min(...Object.values(shot.contacts).filter(Boolean).map(h=>c.time+h.start),at)
 start=touch?-.012:fly?Math.max(c.time,first-.13):(clip.start-clip.contact)/fps
 end=touch?c.time+.046:land
 jumps=touch?[start,c.first+.001,c.peakTime,fingers,c.last+.0002]:fly?[start,Math.max(start,at-.025),mid,exit,end]:[-motion.tau,c.first+.0005,fingers,mid,end]
 const names=touch?['Approach','Palm','Peak','Fingers','Release']:fly?['Approach','Near',title,'Exit','Land']:['Toss','Palm','Fingers',title,'Land']
 each('[data-jump]',(b,i)=>{
   b.hidden=!touch&&!hit&&(fly?i===2||i===3:i===3)
   b.textContent=names[i];b.title=names[i];b.onclick=()=>pauseAt(jumps[i])
 })
 const keys=touch?[[0,start],[1900,c.first],[8100,c.last],[10000,end]]:fly&&hit&&exit>at&&end>exit?[[0,start],[2200,at],[6200,exit],[10000,end]]:fly?[[0,start],[10000,end]]:[[0,start],[3300,c.first],[6100,c.last],[10000,end]]
 const map=(src,x)=>{
   let i=1
   while(i<keys.length-1&&keys[i][src]<x)i++
   const a=keys[i-1],b=keys[i]
   return a[1-src]+(x-a[src])/(b[src]-a[src])*(b[1-src]-a[1-src])
 }
 nav={inv:t=>map(1,t),at:f=>map(0,f)}
 $('#progress').min=0;$('#progress').max=10000
 $('#releaseMark').style.setProperty('--event',nav.inv(fly?at:c.first)/10000)
 $('#hitMark').style.setProperty('--event',nav.inv(fly?exit:c.last)/10000)
 return touch?c.peakTime:fly?mid:Math.min(-.085,-motion.tau-.015)
}
function toggle(on){
 playing=on
 $('#triangle').toggleAttribute('hidden',on);$('#bars').toggleAttribute('hidden',!on)
 $('#play').setAttribute('aria-label',on?'Pause':'Play')
 if(on)stamp=performance.now()
}
let fresh=true
function pauseAt(f){fresh=false;toggle(false);seek(f)}
function play(){
 if(playing){toggle(false);return}
 if(fresh||time===end)seek(mode==='move'?-.48:start)
 fresh=false;toggle(true)
}
async function change(reason){
 toggle(false)
 const ticket=++loadId,id=(take===2?'D':take===3?'B':'')+hand
 const key=hand+take+brand+count+variant,standard=hand+take+brand+'20'
 if(!models.has(id))models.set(id,parse(id).catch(err=>{models.delete(id);throw err}))
 $('#retry').hidden=true
 notice.textContent='Loading the swing…'
 notice.hidden=false
 $('.transport').inert=true
 host.setAttribute('aria-busy','true')
 let loaded
 try{
   loaded=await Promise.all([models.get(id),track(id),trial(edge?'edge':key),trial(edge?'edge':standard)])
 }catch(err){
   if(ticket!==loadId)return
   throw err
 }
 if(ticket!==loadId)return
 const [next,set,current,reference]=loaded
 study={[key]:current,[standard]:reference}
 notice.hidden=true
 if(shapes!==next){shapes?.root.removeFromParent();shapes=next;scene.add(shapes.root)}
 actor?.removeFromParent();ball?.removeFromParent()
 actor=hands[hand]??=makeHand(hand==='R'?1:-1)
 ball=balls[brand]??=makeBall(brand);scene.add(actor,ball)
 frames=set.frames;clip=set.clips[take===1?1:0]
 toss?.reset()
 run=option(hand+take+brand+count+variant);c=run.c;shot=run.shot
 motion=makeMotion({frames,clip},c.input)
 toss=createToss(shapes.root,hand,frames,clip,motion,c.R)
 handScene=contactScene(c,ball,motion)
 flight=trace();guide();visibility();describe()
 const options=mode==='touch'?{detail:'Close-up',side:'Side',rear:'Server',top:'Above'}:mode==='move'?{wide:'Follow',rear:'Rear',side:'Side',front:'Front',top:'Above'}:{top:'Above',net:'Rim',lip:'Lip',side:'Side',rear:'Rear'}
 $('.views .switch').innerHTML=Object.entries(options).map(([k,label])=>'<button data-view="'+k+'">'+label+'</button>').join('')
 each('[data-view]',b=>b.onclick=()=>setView(b.dataset.view))
 const selected={mode,hand,take,ball:brand,count,var:variant,grip,stroke,edge}
 for(const k in selected)each('[data-'+k+']',b=>b.setAttribute('aria-pressed',b.dataset[k]===String(selected[k])))
 const remembered=time
 const newTime=chooseTimes()
 time=newTime
 setView(mode==='fly'&&shot.lipTouch?'lip':reason==='mode'||!options[view]||view==='lip'?Object.keys(options)[0]:view)
 // Keep a paused contact or flight phase visible when only the mesh changes.
 const preserve=reason==='grip'&&!fresh
 seek(preserve?remembered:newTime);fresh=!preserve
 connect(selected)
 $('.transport').inert=false
 host.setAttribute('aria-busy','false')
 document.documentElement.dataset.choice=run.id+'-'+mode
 document.documentElement.dataset.profile=take<2?String(stroke)+grip:'00'
}
function step(k){
 pauseAt(time+k*(Math.abs(time)<.040?.00025:1/fps))
}
function events(){
 $('#tryEdge').onclick=()=>{
   edge=true;mode='fly';take=0;hand='R';brand='T';variant=0;count=2;stroke=grip=0
   change('edge').catch(error)
 }
 $('#showBare').onclick=()=>{
   comparePath(ghost?null:'bare')
   $('#showBare').setAttribute('aria-pressed',!!ghost)
   updateLive()
 }
 for(const prop of ['take','hand','mode','ball','var','count','grip','stroke'])each('[data-'+prop+']',b=>b.onclick=()=>{
   if(edge&&prop!=='mode'){edge=false;grip=stroke=1}
   const val=b.dataset[prop]
   if(prop==='hand')hand=val
   if(prop==='take')take=+val
   if(prop==='mode')mode=val
   if(prop==='ball')brand=val
   if(prop==='var')variant=+val
   if(prop==='count')count=+val
   if(prop==='grip')grip=+val
   if(prop==='stroke')stroke=+val
   change(prop).catch(error)
 })
 $('#defaults').onclick=()=>{edge=false;variant=0;count=2;stroke=grip=1;change('reset').catch(error)}
 $('#reset').onclick=()=>setView(view)
 $('#spinToggle').onclick=()=>{
   spinVisible=!spinVisible
   $('#spinToggle').setAttribute('aria-pressed',spinVisible)
   host.toggleAttribute('data-spin',spinVisible)
   updateLive()
   render()
 }
 $('#lens').onclick=()=>{
   const fromServer=$('#lens').getAttribute('aria-pressed')!=='true'
   $('#lens').setAttribute('aria-pressed',fromServer)
   text('#lens',fromServer?'Facing net':'From above')
   render()
 }
 $('#progress').oninput=e=>pauseAt(nav.at(+e.target.value))
 $('#transparent').onclick=()=>{transparent=!transparent;visibility()}
 $('#play').onclick=play
 $('#next').onclick=()=>step(1);$('#back').onclick=()=>step(-1)
 document.addEventListener('keydown',e=>{
   const target=e.composedPath()[0]
   if(!notice.hidden||e.altKey||e.ctrlKey||e.metaKey||target.matches('input,select'))return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){step(e.key==='ArrowLeft'?-1:1);e.preventDefault()}
   if(e.key===' '&&!target.closest('summary,button,a')){play();e.preventDefault()}
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden)toggle(false)})
 orbit.addEventListener('change',render)
 orbit.addEventListener('start',()=>{manual=true;updateLive();render();$('#instruction').style.opacity=0;each('[data-view]',b=>b.setAttribute('aria-pressed',false))})
 new ResizeObserver(size).observe(stage)
}
function guidedRate(t){
 if(mode==='touch')return t<c.first-.002||t>c.last+.005?.038:.006
 if(t<-.075)return .54
 if(t<-.008)return .084
 if(t<c.last+.005)return .011
 if(t<c.time+.10)return .11
 if(Object.values(shot.contacts).some(event=>event?.windows.some(([lo,hi])=>t-c.time>=lo-.03&&t-c.time<=hi+.025)))return .075
 return .48
}
function tick(now){
 if(playing){
   // Fixed playback rates follow the clock even when rendering drops frames.
   const elapsed=Math.max(0,(now-stamp)/1000),speed=+$('#speed').value
   stamp=Math.max(stamp,now)
   if(speed)seek(time+elapsed*speed)
   else{
     let dt=Math.min(.095,elapsed),t=time
     while(dt>0){const d=Math.min(.003,dt);t+=d*guidedRate(t);dt-=d}
     seek(t)
   }
   if(time===end)toggle(false)
 }
 if(dirty){renderer.render(scene,camera);markSpin()
   zoomBall(spinVisible&&(mode==='fly'||mode==='move'&&time>c.time+.11)&&time>=c.time,ball,incoming(),c.R)
   dirty=false}
 requestAnimationFrame(tick)
}
async function load() {
  $('main').inert=true
  scene=new T.Scene()
  renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  camera=new T.OrthographicCamera(-1,1,1,-1,.01,32)
  orbit=new OrbitControls(camera,canvas)
  orbit.minZoom=.6;orbit.maxZoom=6;orbit.maxPolarAngle=Math.PI*.78;orbit.zoomToCursor=true
  addLight()
  zoomBall=lens(renderer,stage)
  await change('init')
  size();events()
  $('main').inert=false
  renderer.render(scene,camera)
  document.documentElement.dataset.ready='yes'
  tick(performance.now())
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&mode==="move")setTimeout(()=>{if(fresh&&loadId===1&&!manual&&!document.hidden)play()},900)
}
function error(err){
 console.error(err)
 notice.hidden=false
 host.setAttribute('aria-busy','false')
 $('main').inert=false
 notice.textContent=renderer?'The swing could not load. Check your connection and retry.':'This study needs WebGL 2. Try a current Chrome or Safari browser.'
 $('#retry').hidden=false
 $('#retry').onclick=()=>document.documentElement.dataset.ready?change('retry').catch(error):location.reload()
}
load().catch(error)
