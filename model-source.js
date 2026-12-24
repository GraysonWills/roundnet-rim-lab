import {mounts} from './dist/mounts.js';
import {installed,clampPart,loadHardware} from './hardware.js';
import {balls} from './dist/ball-specs.js';
import {makeBall,saveBall} from './ball-source.js';
import {railGeometry,profiles} from "./rail.js";
import {makeCourt} from "./court-source.js";
import * as T from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
const $=s=>document.getElementById(s),V=(...x)=>new T.Vector3(...x),rad=a=>a*Math.PI/180;
window.mountModel=async function(){
 const geo=await loadHardware();
 const world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,4000),stage=$('stage');
 camera.up.set(0,0,1);
 const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0xedf3f5);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 stage.appendChild(renderer.domElement);
 const orbit=new OrbitControls(camera,renderer.domElement);
 const draw=()=>{
   renderer.render(world,camera);
   if(state.view==='ball'&&stage.clientHeight){
     const diameter=balls[state.ballId||state.host].diameter*stage.clientHeight*camera.zoom/(camera.top-camera.bottom);
     const line=$('diameterLine');
     line.style.width=diameter+'px';
     line.hidden=diameter>stage.clientWidth-30||diameter>stage.clientHeight-88;
   }
 };
 orbit.addEventListener('change',draw);
 const key=new T.DirectionalLight(0xfff8e9,2.05),side=new T.DirectionalLight(0xcde6ff,1.22);
 key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.00045;key.shadow.normalBias=.1;
 Object.assign(key.shadow.camera,{left:-162,right:162,bottom:-162,top:162,near:10,far:1500});key.shadow.camera.updateProjectionMatrix();
 key.position.set(236,309,495);side.position.set(-90,-240,50);
 world.add(new T.HemisphereLight(0xffffff,0xc3d6ec,1.86),side,key);
 const group=(x,y,z)=>{let g=new T.Group();g.position.set(x,y,z);world.add(g);return g};
 const fixed=group(0,0,0),deck=group(17,0,-13),dial=group(61,0,-51),host=group(0,0,0);
 const colors={Frame_M4:0x223e5b,Knob:0xfdb52d,Deck:0x038880,Frame:0x223e5b,Rocker:0x51718d,Dial:0xee642a,Drive:0xc8d4d9,Lock:0xfdb52d,CarrierP:0x153048,PremierJaw:0x28688a,PremierPads:0x24c8bc,PremierFrame:0x223e5b,PremierFrame_M4:0x223e5b,CarrierT:0x173956,TitanJaw:0x28688a,TitanPads:0x24c8bc,TitanFrame:0x223e5b,TitanFrame_M4:0x223e5b,RestT:0x04b6a5,StrapT:0xff8229,PadT:0x384150,Liner:0xfca328};
 const models={};
 function obj(parent,g,col,metal=0.02){
  const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,roughness:.51,metalness:metal,side:T.DoubleSide}));
  m.castShadow=m.receiveShadow=true;parent.add(m);return m
 }
 for(const [id,[v,t]] of Object.entries(geo)){
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(t);g.computeVertexNormals();
   const parent=/^Deck|Rocker/.test(id)?deck:/^Dial|^Drive/.test(id)?dial:fixed;
   if(id==='Dial'){
    const colors=[];
    for(let j=1;j<v.length;j+=3)colors.push(...(Math.abs(v[j]-30.82)<.001?[.09,.10,.10]:[1,1,1]));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   }
   g.translate(-parent.position.x,0,-parent.position.z);
   if(id==="Knob"||id==="IndexBolt")g.translate(-41,0,51);models[id]=obj(parent,g,colors[id]??(id.includes('Insert')?0xb18141:0x8397a4),colors[id]?0.02:.42);if(id==='Dial')models[id].material.vertexColors=true
 }
 const hostShapes={};
 for(const k of ['P','T']){
   const item=new T.Group();host.add(item);hostShapes[k]=item;
   const col=k==='P'?0xe6edf6:0xffc710;
   const rail=obj(item,railGeometry(k,-.24,.24),col);
   rail.material.side=T.FrontSide;
   rail.name='fullRail';
   item.position.x=-mounts[k].radius;
   {
     // Terminate the reference rail just beyond the pads to expose the seat.
     const span=k==='P'?.136:.107;
     const stub=obj(item,railGeometry(k,-span,span),col);
     stub.name='shortRail';stub.material.side=T.FrontSide;
   }
   const sub=new T.Group();sub.name='tabs';item.add(sub);
   const {depth,width}=profiles[k];
   const spacing=k==='P'?Math.PI/30:.215;
   for(let i=-2;i<=2;i++){
     const a=(i+(k==='P'?.5:0))*spacing;
     if(Math.abs(a)>.23)continue;
     if(k==='P'){
       for(const [w,h,offset,z] of [[7,11,-3.5,-2],[4.5,3.2,1,-6.2]]){
         const hook=obj(sub,new T.BoxGeometry(w,9,h),col),r=profiles.R+width+offset;
         hook.position.set(r*Math.cos(a),r*Math.sin(a),-depth+z);hook.rotation.z=a;
       }
       continue;
     }
     const tab=obj(sub,new T.BoxGeometry(7,9,8),col);
     const r=profiles.R+width-3.5;
     tab.position.set(r*Math.cos(a),r*Math.sin(a),-depth-.9);tab.rotation.z=a;
   }
 }
 const theta=a=>a+Math.asin((-44.4+44*Math.sin(a)+38*Math.cos(a))/9.5);
 const detailBalls={};
 const cameras={
   ball:[[0,0,0],[0,-1,.035],[135,121]],
   profile:[[-9,0,-34],[.78,1.46,.34],[215,128]],mount:[[6,0,-26],[1.08,1.85,.67],[280,176]],clip:[[3,0,-28],[-1.45,.82,1.2],[113,79]],dial:[[40,0,-21],[0,1,0],[161,132]],
   inside:[[46,0,-16],[.09,1,.08],[148,130]],back:[[38,0,-18],[.8,-1.7,-1.08],[207,172]],
   explode:[[47,31,-21],[1.6,1.22,.7],[252,225]]
 };
 let state={},frameId=0,pending,angle=17;
 const titanViews={
   clip:[[-4,0,-53],[.14,1,-.08],[154,145]],
   mount:[[16,0,-41],[.65,1,.19],[277,178]],
   back:[[27,0,-48],[.82,-1.7,-1.08],[246,200]],
   explode:[[23,18,-32],[1.5,1.44,.7],[330,265]]
 };
 const premierViews={
   profile:[[-18,0,-29],[.65,1.5,.28],[222,123]],
   clip:[[-13,0,-43],[.14,1,-.08],[169,135]],
   mount:[[14,0,-31],[.42,1,.16],[284,168]],
   back:[[16,0,-40],[.82,-1.7,-1.08],[265,202]],
   explode:[[22,18,-27],[1.5,1.44,.7],[350,262]]
 };
 const framing=()=>(state.host==='T'?titanViews:premierViews)[state.view]||cameras[state.view];
 function resize(){
   const w=stage.clientWidth,h=stage.clientHeight;
   if(!w||!h||!state.view)return;
   const [sx,sy]=framing()[2],fh=Math.max(sy*h/(h-118),sx*h/w*1.03),fw=fh*w/h;
   const offset=fh*(w<620?20:8)/h;
   Object.assign(camera,{left:-fw/2,right:fw/2,top:fh/2+offset,bottom:-fh/2+offset});
   camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw()
 }
 function reset(){
   const [aim,dir]=framing();
   camera.zoom=1;orbit.target.set(...aim);camera.position.copy(V(...dir).normalize().multiplyScalar(1250).add(orbit.target));orbit.update();resize()
 }
 const spread={Deck:[0,0,51],DeckInsert0:[0,0,27],DeckInsert1:[0,0,27],Rocker:[0,-30,0],Dial:[0,44,0],HubScrew:[0,72,0],Drive:[0,27,0],Pivot:[0,16,0],Liner:[0,-7,0],Thrust1:[0,56,0],HubTube:[0,10,0],CarrierP:[38,0,0],PremierJaw:[-40,0,0],PremierBolts:[71,0,0],PremierNuts:[-69,0,0],CarrierT:[38,0,0],TitanJaw:[-40,0,0],TitanBolts:[71,0,0],TitanNuts:[-69,0,0],Lock:[0,61,0],Knob:[0,61,0],IndexBolt:[0,70,0],IndexInsert:[0,7,0],DeckBolt0:[0,-30,0],DeckBolt1:[0,-30,0]};
 function pose(setting,pull=0){
   angle=setting;const a=rad(setting-12),dist=state.view==='explode'?state.sep:0;
   deck.rotation.y=-a;dial.rotation.y=-theta(a);
   for(const [id,m] of Object.entries(models)){
     const shift=spread[id]||[0,0,0];
     m.position.set(...shift).multiplyScalar(dist);
     if(id==='Lock')m.position.y+=28*pull;
     if(id==='Knob'||id==='IndexBolt'){
       m.position.add(V(41,25*pull,-51));m.rotation.y=Math.min(8,25*pull)*2*Math.PI/.7
     }
   }
   draw()
 }
 function show(opts,animate=false,replay=false,intro){
   cancelAnimationFrame(frameId);
   const changed=state.view!==opts.view||state.host!==opts.host;state={...opts};
   const {view,host:k,lock,angle:dest}=state;
   const ballId=state.ballId||k;
   const ballMode=view==='ball';
   renderer.setClearColor(ballMode?0x163846:0xedf3f5);
   if(ballMode){
     key.position.set(-285,-290,396);side.position.set(290,45,88);
     key.intensity=2.04;side.intensity=1.68;
     if(!detailBalls[ballId]){
       const ball=makeBall(ballId,false,true);
       ball.scale.setScalar(balls[ballId].diameter/2);
       detailBalls[ballId]=ball;world.add(ball);
     }
   }else{
     key.position.set(236,309,495);side.position.set(-90,-240,50);
     key.intensity=2.05;side.intensity=1.22;
   }
   for(const id in detailBalls)detailBalls[id].visible=ballMode&&id===ballId;
   host.visible=view==='mount'||view==='profile'||view==='clip';hostShapes.P.visible=k==='P';hostShapes.T.visible=k==='T';
   hostShapes[k].getObjectByName('fullRail').visible=view!=='clip';
   hostShapes[k].getObjectByName('shortRail').visible=view==='clip';
   hostShapes[k].getObjectByName('tabs').visible=view!=='clip';
   for(const [id,m] of Object.entries(models)){
     m.visible=installed(id,k,lock);
     if(view==='profile'||ballMode)m.visible=false;
     if(view==='clip')m.visible=clampPart(id,k);
     if(view==='inside')m.visible=/^(Drive|Deck|Rocker|Pivot)/.test(id)
   }
   if(changed)reset();else resize();
   if(ballMode){draw();return}
   const status=$('status');
   const done=()=>{status.textContent=['explode','clip','profile'].includes(view)?'':dest+'° setting · '+(dest-12)+'° of deck tilt'};
   if(!animate||['explode','clip','profile'].includes(view)||matchMedia('(prefers-reduced-motion: reduce)').matches){pose(dest);done();return}
   const from=replay?(dest<22?32:12):angle;
   const ease=t=>t*t*(3-2*t);
   const start=performance.now();
   function step(t){
     const f=Math.max(0,Math.min(1,(t-start)/(lock==='pin'?2200:3800)));
     const u=ease(Math.min(f*3,(1-f)*3,1)),s=ease(Math.min(1,Math.max(0,f*3-1)));
     status.textContent=f<1/3?(lock==='pin'?'Withdraw the pin':'Unscrew the hand lock'):f<2/3?'Turn the dial':(lock==='pin'?'Insert the pin':'Seat the screw');
     pose(from+(dest-from)*s,u);
     intro?.(status.textContent,f===1);
     if(f<1)frameId=requestAnimationFrame(step);else done();
   }
   frameId=requestAnimationFrame(step)
 }
 orbit.minZoom=.38;orbit.maxZoom=6;
 new ResizeObserver(resize).observe(stage);
 return {show,reset,resize,renderer,saveBall,createCourt:()=>makeCourt(models,theta)};
}
