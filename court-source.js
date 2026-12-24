import {mounts} from './dist/mounts.js';
import {installed,isRest} from './hardware.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Line2} from 'three/addons/lines/Line2.js';
import {LineMaterial} from 'three/addons/lines/LineMaterial.js';
import {LineGeometry} from 'three/addons/lines/LineGeometry.js';
import {balls} from './dist/ball-specs.js';
import {makeBall} from './ball-source.js';
import {drawVectors} from './vectors.js';
import {makeHost} from './net-host.js';
import {sample} from './dist/replay.js';
import {INNER_FT} from './dist/boundary.js';

const $=s=>document.getElementById(s);
const V=(...xyz)=>new T.Vector3(...xyz);
const rad=a=>a*Math.PI/180, tau=2*Math.PI, mm=304.8;
const gold=0xffba3f, ice=0x9cdfff;
const up=V(0,0,1);
const clamp=n=>Math.min(1,Math.max(0,n));
const ease=t=>clamp(t)**2*(3-2*clamp(t));
const basic=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1});
function mesh(parent,geometry,material){
  const m=new T.Mesh(geometry,material);parent.add(m);return m;
}
function ring(parent,r,width,color,z=1){
  const m=mesh(parent,new T.RingGeometry(r-width/2,r+width/2,192),basic(color));
  m.position.z=z;m.material.side=T.DoubleSide;return m;
}

function softSpot(){
  const c=document.createElement('canvas');c.width=c.height=128;
  const ctx=c.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'#fff');gradient.addColorStop(.47,'#ffffff85');gradient.addColorStop(1,'#ffffff00');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
  return new T.CanvasTexture(c);
}
function ball(parent,ghost,map){
  const color=ghost?ice:gold;
  const body=new T.Group(),spinning=new T.Group();parent.add(body);body.add(spinning);
  const shapes={};
  function setBall(ballId,smooth=false){
    const key=ballId?ballId+(smooth?'smooth':'pips'):'sweep';
    if(!shapes[key]){
      // The historical sweep used a generic sphere, independent of both sets.
      let shell;
      if(ballId)shell=makeBall(ballId,ghost,false,smooth);
      else{
        shell=new T.Mesh(new T.SphereGeometry(1,48,32),new T.MeshStandardMaterial({color,roughness:.54,transparent:ghost,opacity:ghost?.63:1,depthWrite:!ghost}));
        const stripe=mesh(shell,new T.SphereGeometry(1.001,48,4,0,tau,Math.PI/2-.064,.128),basic(0x183d4a,ghost?.55:1));
        stripe.rotation.x=Math.PI/2;
      }
      spinning.add(shell);shapes[key]=shell;
    }
    for(const id in shapes)shapes[id].visible=key===id;
  }
  const shadow=mesh(parent,new T.PlaneGeometry(205,205),basic(0x01141f,.65));
  shadow.material.map=map;
  const mark=ring(parent,80,7,color,2);
  return {body,spinning,mark,shadow,setBall};
}

function pathLine(parent,points,color,dashed){
  const g=new LineGeometry().setPositions(points.flatMap(v=>v.toArray()));
  const mat=new LineMaterial({color,linewidth:dashed?2.5:3,dashed,
    transparent:true,opacity:dashed?.95:.89,depthWrite:false});
  const line=new Line2(g,mat);line.computeLineDistances();line.renderOrder=4;
  parent.add(line);return line;
}

// The primary module uses the original CAD meshes. Neighboring decks are
// repeated at the R02 pitch for context only. Only one sector drives contact.
function makeLip(world,models,theta){
  const group=new T.Group();world.add(group);
  group.position.z=203.2;
  const deck=new T.Group(),dial=new T.Group();group.add(deck,dial);
  deck.position.set(17,0,-13);dial.position.set(61,0,-51);
  const parts={};
  for(const [id,m] of Object.entries(models)){
    if(isRest(id))continue;
    const p=/^Deck|Rocker/.test(id)?deck:/^Dial|^Drive/.test(id)?dial:group;
    parts[id]=mesh(p,m.geometry,m.material.clone());
    if(id==='IndexBolt'||id==='Knob')parts[id].position.set(41,0,-51);
  }
  const main=parts.Deck;
  const outline=new T.LineSegments(new T.EdgesGeometry(main.geometry,34),
    new T.LineBasicMaterial({color:0x83ffe5,transparent:true,opacity:.89,depthWrite:false}));
  outline.renderOrder=3;deck.add(outline);
  const vertices=[],faces=[],half=rad(360/25-.24)/2;
  for(let i=0;i<=8;i++){
    const phi=half*(i/4-1);
    for(let j=0;j<=6;j++){
      const x=88*j/6, r=mounts.T.radius+x;
      vertices.push(r*Math.cos(phi)-(mounts.T.radius+17),r*Math.sin(phi),13+Math.tan(rad(12))*x*x/176);
      const n=i*7+j;
      if(i*j)faces.push(n-8,n-7,n,n-8,n,n-1);
    }
  }
  const skin=new T.BufferGeometry();
  skin.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  skin.setIndex(faces);skin.computeVertexNormals();
  const neighbors=new T.InstancedMesh(main.geometry,
    new T.MeshStandardMaterial({color:0x18b7ad,roughness:.42,transparent:true,depthWrite:false}),24);
  world.add(neighbors);
  function set(s,sim){
    group.position.x=mounts[s.host].radius;
    const real=[12,17,22,27,32].includes(s.angle);
    deck.rotation.y=-rad(s.angle-12);dial.rotation.y=real?-theta(rad(s.angle-12)):0;
    for(const [id,m] of Object.entries(parts)){
      m.visible=installed(id,s.host,s.lock)&&(real||! /^(Dial|Drive|Rocker|Lock|Index|Knob|Liner)/.test(id));
      // In replay, leave the lip clear enough to see the control pass through.
      const lip=id==='Deck';
      if(m.material.transparent!==sim)m.material.needsUpdate=true;
      m.material.transparent=sim;
      m.material.depthWrite=!sim;
      m.material.opacity=sim?(lip?.37:.28):1;
      m.material.side=sim?T.FrontSide:T.DoubleSide;
      m.renderOrder=lip?2:1;
    }
    main.material.color.set(sim?0x20e6c9:0x038880);
    outline.visible=sim;
    group.updateMatrixWorld(true);
    group.visible=sim||s.addOn;
    neighbors.visible=group.visible&&s.ring&&(!sim||s.mode!=='coupled');
    if(!neighbors.visible)return;
    neighbors.geometry=sim?skin:main.geometry;
    neighbors.material.opacity=sim?.23:.49;
    neighbors.material.side=sim?T.DoubleSide:T.FrontSide;
    for(let j=1;j<=24;j++){
      const turn=new T.Matrix4().makeRotationZ(tau*j/25);
      neighbors.setMatrixAt(j-1,turn.multiply(main.matrixWorld));
    }
    neighbors.instanceMatrix.needsUpdate=true;
    neighbors.computeBoundingSphere();
  }
  return {set,group};
}

export function makeCourt(models,theta){
  const scene=new T.Scene(),host=makeHost(),map=softSpot();
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
  const canvas=renderer.domElement;
  canvas.setAttribute('aria-label','Drag or use the arrow keys to orbit the net. Use plus and minus to zoom.');
  canvas.tabIndex=0;
  renderer.setPixelRatio(Math.min(2,devicePixelRatio));
  const camera=new T.OrthographicCamera(-1,1,1,-1,1,85000);
  camera.up.copy(up);
  const orbit=new OrbitControls(camera,canvas);
  orbit.minZoom=.35;orbit.maxZoom=12;orbit.enablePan=false;
  const sun=new T.DirectionalLight(0xfff9ec,2.1),fill=new T.DirectionalLight(0xc7e9ff,1.22);
  sun.position.set(400,-580,670);fill.position.set(-400,350,240);
  scene.add(host.group,new T.HemisphereLight(0xffffff,0xb8cede,1.66),sun,fill);
  const shadow=mesh(scene,new T.PlaneGeometry(1550,1550),basic(0x011321,.23));shadow.material.map=map;
  shadow.position.z=.2;
  const body=new T.Group();scene.add(body);body.add(host.group);
  const lip=makeLip(body,models,theta);
  const play=new T.Group();scene.add(play);
  const grid=new T.GridHelper(36000,120,0x518698,0x4d8999);
  grid.rotation.x=Math.PI/2;grid.material.transparent=true;
  grid.material.opacity=.23;grid.material.depthWrite=false;play.add(grid);
  const edge=ring(play,1000,4,0x4bd9c0,1);
  ring(play,INNER_FT*mm,14,0xff926e,1);
  const live=ball(play,false,map),ghost=ball(play,true,map);
  const stand=new T.Group();body.add(stand);
  for(const [id,m] of Object.entries(models))if(isRest(id))mesh(stand,m.geometry,m.material.clone());
  const reference=ball(body,false,map);
  reference.mark.visible=reference.shadow.visible=false;
  const trail=new T.Group();play.add(trail);
  const labelFree=$('tagFree'),labelRamp=$('tagRamp');
  let container,sim=false,settings,replay,t,focus='auto',size=1;
  let width,height,paths=[],locked=false;
  const center=([,x,y,z])=>V(mm*x,mm*y,mm*z+replay.radius);
  function render(){
    if(!container?.clientWidth||!width||locked)return;
    if(sim&&replay){
      camera.updateMatrixWorld();
      const unit=size/height/camera.zoom;
      paths.forEach(p=>{
        p.material.resolution.set(width,height);
        p.material.dashSize=9*unit;p.material.gapSize=6*unit;
      });
      for(const {mark} of [live,ghost])mark.scale.setScalar(Math.max(1,unit*.17));
      const panel=$('vectors');
      panel.hidden=focus!=='forces'||!replay.at;
      if(!panel.hidden)drawVectors(panel,replay,t,width,height,camera,settings?.side!=='bare');
      const tags=[[labelFree,ghost.mark],[labelRamp,live.mark]];
      let previous;
      for(const [label,mark] of tags){
        label.hidden=true;
        if(!mark.visible||focus==='forces'||focus==='rim'||(focus==='auto'&&t<replay.end*.76))continue;
        const pt=mark.position.clone().project(camera);
        const x=(pt.x+1)*width/2,y=(1-pt.y)*height/2;
        if(x<0||x>width||y<0||y>height)continue;
        label.hidden=false;
        const tx=Math.max(39,Math.min(width-39,x));
        let ty=Math.min(height-17,y+Math.max(28,105/unit));
        if(previous&&Math.abs(previous.x-tx)<76&&Math.abs(previous.y-ty)<32)
          ty=previous.y+32<height-14?previous.y+32:Math.max(16,y-47);
        label.style.transform='translate('+tx+'px,'+ty+'px) translate(-50%,-50%)';
        previous={x:tx,y:ty};
      }
    }
    renderer.render(scene,camera);
  }
  orbit.addEventListener('change',render);
  canvas.addEventListener('keydown',e=>{
    const rel=camera.position.clone().sub(orbit.target);
    const right=V().crossVectors(up,rel).normalize();
    if(e.key==='ArrowRight'||e.key==='ArrowLeft')rel.applyAxisAngle(up,e.key==='ArrowRight'?.15:-.15);
    else if(e.key==='ArrowUp'||e.key==='ArrowDown')rel.applyAxisAngle(right,e.key==='ArrowUp'?-.13:.13);
    else if(['+','=','-'].includes(e.key))camera.zoom=Math.min(12,Math.max(.35,camera.zoom*(e.key==='-'?.85:1/.85)));
    else return;
    e.preventDefault();camera.position.copy(rel.add(orbit.target));camera.updateProjectionMatrix();orbit.update();render();
  });
  function frame(){
    if(!container||!width||!height)return;
    const aspect=width/height;
    const toolbar=height<420||width<610?160:124;
    let target=V(0,0,126),span=1390,minH=850*height/Math.max(210,height-toolbar);
    if(sim&&replay){
      const {ramp,free}=replay.paths;

      if(focus==='forces'){
        target=V(0,0,63);span=1360;minH=850*height/Math.max(180,height-96);
      }else if(focus==='rim'){
        target=V(480,-12,236);span=480;minH=292;
      }else{
        const f=replay.cursor(t);
        const near=focus==='wide'?0:ease((f-.22)/.23);
        const progress=clamp((t-replay.leave)/(replay.end-replay.leave));
        const a=focus==='wide'?1:1-Math.pow(1-progress,2.4);
        const far=V(ramp.x*mm,ramp.y*mm,0),other=V(free.x*mm,free.y*mm,0);
        const altitude=Math.max(ramp.apex*mm+135,460);
        const scale=Math.max(far.length(),other.length());
        const goal=far.clone().add(other).normalize().multiplyScalar((scale-490)*.5);
        goal.z=altitude/2;
        // Move in on the roll, then widen smoothly as the two balls separate.
        target=V(73,0,270).lerp(V(462,-16,242),near).lerp(goal,a);
        const viewSpan=1600-890*near, viewHeight=1040-600*near;
        span=viewSpan+(Math.max(1620,scale+1070)-viewSpan)*a;
        minH=viewHeight+(Math.max(1040,altitude*1.18+scale*.20+210)-viewHeight)*a;
        if(a<1&&t>replay.leave){
          for(const ball of [live,ghost]){
            const p=ball.body.position;
            span=Math.max(span,2*(Math.hypot(p.x-target.x,p.y-target.y)+132));
            minH=Math.max(minH,2*(Math.abs(p.z-target.z)+115));
          }
        }
      }
    }
    if(!sim&&focus==='rest'){target=V(449,324,93);span=413;minH=313}
    size=Math.max(minH,span/aspect);
    const headroom=focus==='forces'?6:sim&&replay&&focus!=='rim'?30*(1-ease(replay.cursor(t)/.24)):0;
    const offset=sim?size*headroom/height:size*(width<620?.06:.025);
    Object.assign(camera,{left:-size*aspect/2,right:size*aspect/2,top:size/2+offset,bottom:-size/2+offset});
    camera.position.add(target.clone().sub(orbit.target));orbit.target.copy(target);
    locked=true;camera.updateProjectionMatrix();orbit.update();locked=false;
    render();
  }
  function reset(mode=focus){
    focus=mode;
    const az=replay?.heading||0;
    const d=sim&&mode==='forces'?V(.24,-1,.66):sim?V(.14,-1,focus==='rim'?.24:.40).applyAxisAngle(up,az):mode==='rest'?V(1.5,-.36,.66):V(1.38,.59,.93);
    camera.position.copy(d.normalize().multiplyScalar(38000).add(orbit.target));
    camera.zoom=1;
    if(sim&&replay)seek(t);else frame();
  }
  function resize(){
    if(!container?.clientWidth||!container?.clientHeight)return;
    width=container.clientWidth;height=container.clientHeight;
    renderer.setSize(width,height,false);frame();
  }
  const observer=new ResizeObserver(resize);
  function load(r){
    replay=r;
    for(const item of paths){trail.remove(item);item.geometry.dispose();item.material.dispose()}
    const {free,ramp,hit}=r.paths;
    paths=[pathLine(trail,ramp.path.map(center),gold,false)];
    if(hit)paths.push(pathLine(trail,free.path.filter(p=>p[0]>=(r.at?r.enter:0)).map(center),ice,true));
    for(const [b,p,tag] of [[live,ramp,labelRamp],[ghost,free,labelFree]]){
      b.setBall(r.at?(settings.ballId||settings.host):null,!r.at||!r.paths.lip.pips);
      b.body.scale.setScalar(r.radius);
      b.mark.position.set(p.x*mm,p.y*mm,3);
      b.mark.visible=b===live||hit;
      tag.textContent=p.range.toFixed(2)+' ft';
    }
  }
  function seek(now,side){
    if(side&&settings)settings.side=side;
    if(!sim||!replay)return;
    t=now;
    const {paths:{ramp,free,hit},heading,rotation,rim}=replay;
    const axis=V(-Math.sin(heading),Math.cos(heading),0);
    for(const [b,p] of [[live,ramp],[ghost,free]]){
      const pos=center(sample(p.path,t));
      if(replay.at){
        const values=replay.at(t,b===live);
        const floorCompression=Math.max(0,replay.radius-1000*values[3]);
        pos.set(values[1]*1000,values[2]*1000,values[3]*1000);
        b.body.scale.z=replay.radius-floorCompression;
      }
      b.body.position.copy(pos);
      b.spinning.quaternion.setFromAxisAngle(axis,rotation(t,b===live));
      b.shadow.position.set(pos.x,pos.y,2);
      b.shadow.material.opacity=.64/(1+Math.max(0,pos.z-52)/210);
      b.shadow.scale.setScalar(1+pos.z/780);
    }
    ghost.body.visible=hit&&t>replay.enter&&ghost.body.position.distanceTo(live.body.position)>1.5;
    ghost.shadow.visible=ghost.body.visible;
    const isolate=focus==='forces'&&Boolean(replay.at);
    const withLip=!isolate||settings?.side!=='bare';
    live.body.visible=live.shadow.visible=withLip;
    if(isolate)ghost.body.visible=ghost.shadow.visible=!withLip;
    trail.visible=!isolate;
    lip.group.visible=withLip;
    live.mark.visible=!isolate;
    ghost.mark.visible=hit&&!isolate;
    const p=(withLip?live:ghost).body.position;
    const depth=Math.max(0,rim+replay.radius-p.z);
    const flex=t<=0?1:1-ease(t/replay.enter);
    if(replay.at){
      const f=replay.at(t,withLip);
      const cm=V(...(withLip?replay.paths.lip:replay.paths.bare).cm).multiplyScalar(1000);
      body.rotation.set(f[9],f[10],f[11]);
      body.position.set(f[6]*1000,f[7]*1000,f[8]*1000).add(cm).sub(cm.clone().applyQuaternion(body.quaternion));
      host.update(p.x,p.y,1000*f[5]);
    }else host.update(p.x,p.y,flex*depth);
    frame();
  }
  function show(s,r,now,mode){
    const lastYaw=settings?.yaw;
    settings={...s};
    const next=r?$('arena'):$('netModel'),changed=next!==container;
    const newShot=r!==replay;
    if(changed){
      observer.disconnect();container=next;container.prepend(canvas);observer.observe(container);
    }
    sim=Boolean(r);play.visible=sim;
    orbit.maxPolarAngle=sim?Math.PI*.495:Math.PI-.02;
    body.position.set(0,0,0);body.rotation.set(0,0,0);
    host.setHost(s.host);lip.set(s,sim);
    reference.body.visible=!sim&&s.showBall;
    const ballId=s.ballId||s.host;
    stand.visible=reference.body.visible&&s.host==='T'&&ballId==='T'&&s.storage;
    reference.shadow.visible=reference.body.visible;
    if(reference.body.visible){
      const radius=balls[ballId].diameter/2;
      reference.setBall(ballId);
      if(stand.visible)reference.body.position.set(457.903619,332.686453,58.356521);
      else reference.body.position.set(-75,30,203.2+radius-3);
      reference.shadow.position.copy(reference.body.position);
      reference.shadow.position.z=stand.visible?.65:201.8;
      reference.shadow.scale.setScalar(stand.visible?.98:.66);
      reference.body.scale.setScalar(radius);
      // The reference faces the default whole-set camera and stays fixed on orbit.
      reference.spinning.rotation.set(-.49,0,1.98,'ZXY');
    }
    shadow.visible=true;shadow.material.opacity=sim?.46:.22;
    if(sim){
      if(newShot)load(r);
      edge.scale.setScalar(s.radius*mm/1000);
      seek(now);
    }else{host.update(-75,30,s.showBall&&!stand.visible?3:0);replay=null}
    resize();
    if(changed||mode!==focus||s.yaw!==lastYaw)reset(mode);
  }
  return {show,seek,reset};
}
