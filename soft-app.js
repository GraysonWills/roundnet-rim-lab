import trials from './stiffness.json' with {type:'json'};
import {setupScene} from './soft-scene.js';
import {compounds,decks,matchingWall,properties,options} from './dist/soft-physics.js';
import {stroke,strokes,brushes,materials} from './dist/angle-inputs.js';
import {Recent,controlKey,shotKey,replayName} from './dist/shot-cache.js';
import {recipe,presets,spin,lowHit,comparison} from './dist/studio-inputs.js';
import {netMaterials,netSpec} from './dist/net-specs.js';
import {landingCall} from './dist/boundary.js';
import {balls,ballFor,diameterOf} from './dist/ball-specs.js';

const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
const fmt=(n,d=1)=>Number.isFinite(n)?n.toFixed(d):'—';
const sign=n=>Math.round(n)>0?'+'+Math.round(n):String(Math.round(n));
const buttons=(key,fn)=>all('[data-'+key+']').forEach(b=>b.onclick=()=>fn(b.dataset[key]));
const select=(key,v)=>all('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===String(v)));
const defaults=(id,host,ballId)=>{
 const base=id==='study'?stroke(host,'pvc',4.3,.5,17):recipe(id,options(host,ballId));
 if(ballId)base.ballId=ballId;
 return base;
};
const params=new URLSearchParams(location.search),host=params.get('set')==='T'?'T':'P';
let id=Object.hasOwn(presets,params.get('shot'))?params.get('shot'):'cut';
let q=defaults(id,host),scene,shot,keep,original,main,other,job=0,busy=true;
let t=0,playing=0,view='follow',clock=[],pristine=true,progress,controlState='';
const memory=new Recent(4),bareCache=new Recent(12);
let download;
const locks=[12,17,22,27,32],surfaces=['Hand','Net','Rim','Lip'];
const shapes={
 cut:'M3 22C6 5 20 22 41 4M33 4h8v8',
 reverse:'M41 22C38 5 24 22 3 4M11 4H3v8',
 drop:'M4 15Q24 -11 30 24M23 19l7 5 5-7',
 top:'M8 15a12 10 0 1 1 6 8M11 17l3 6 7-1',
 side:'M12 5a10 10 0 1 0 20 0M7 9C-6 16 20 22 39 13M34 10l5 3-2 5',
 flat:'M3 14h37m-7-7 7 7-7 7'
};
$('picks').innerHTML=Object.entries(presets).map(([k,v])=>
 '<button data-shot="'+k+'"><svg viewBox="0 0 44 28" aria-hidden="true"><path d="'+shapes[k]+'"/><circle cx="'+(k==='drop'?14:22)+'" cy="'+(k==='drop'?8:13)+'" r="3.5"/></svg>'+v.name+'</button>').join('');
$('locks').innerHTML=locks.map(n=>'<button data-angle="'+n+'">'+n+'°</button>').join('');
const fields={
 basics:[
 ['speed','Swing speed',3.5,8,.1,' m/s'],
 ['side','Brush across',-7,7,.1,' m/s',['right','left']],
 ['brush','Brush vertically',-7,7,.1,' m/s',['down','up']],
 ['twist','Wrist turn',-50,50,1,' rad/s']
 ],
 technique:[
 ['roll','Finger direction',-180,180,1,'°'],
 ['pad','Contact toward fingers',0,64,1,' mm'],
 ['curl','Finger bend',0,60,1,'°'],
 ['flick','Finger flick',-15,15,1,' rad/s'],
 ['body','Body turn',-3,8,.5,' rad/s']
 ],
 position:[
 ['height','Ball bottom above net',270,1350,1,' mm'],
 ['distance','Ball distance from center',0,2300,1,' mm'],
 ['offset','Ball left or right',-650,650,1,' mm'],
 ['start','Test starting point',-200,100,1,' mm']
 ],
 direct:[['pitch','Downward tilt',-18,72,1,'°'],['yaw','Palm direction',-85,85,1,'°']],
 aiming:[['aim','Depth from center',-420,420,1,' mm'],['across','Side from center',-420,420,1,' mm']],
 foot:[['stance','Nearest toe from center',800,2750,5,' mm']],
 textile:[
 ['netCount','Cords each way',23,39,2,''],
 ['netRadius','Active weave radius',425,457.2,.1,' mm'],
 ['cordDiameter','Cord diameter',1.5,3.5,.1,' mm'],
 ['tension','Tension per cord',1,3.5,.1,' N'],
 ['netLoss','Mesh damping',.5,7,.1,'×']
 ],
 shellSize:[['diameter','Ball diameter',95,120,.1,' mm']],
 trial:[['angle','Trial angle',0,17,1,'°']],
 physical:[
 ['wall','Wall thickness',1.30,2.90,.01,' mm'],['pressure','Inflation',2,3.5,.05,' kPa'],
 ['temperature','Temperature',0,45,1,' °C']
 ],
 coefficients:[
 ['E','Shell stiffness at 20 °C',.9,8,.05,' MPa'],['rho','Density',900,1400,10,' kg/m³'],
 ['loss','Damping',.08,.4,.01,''],['mu','Hand friction',.2,.95,.01,''],['grip','Overall grip',0,1.5,.1,'×']
 ]
};
const inputs={};
for(const [group,ranges] of Object.entries(fields))for(const [k,label,min,max,step,units,dirs] of ranges){
 const row=document.createElement('div');
 row.innerHTML='<div class="line"><label for="'+k+'">'+label+'</label><output id="val-'+k+'"></output></div>'+
 '<input id="'+k+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'">';
 $(group).append(row);
 const input=$(k);
 const show=v=>{
   if(['height','distance','offset','aim','across','stance'].includes(k)){
     const d=k==='height'?v-203.2-diameterOf(q)/2:v;
     const direction=k==='aim'?['near','far']:['right','left'];
     $('val-'+k).textContent=fmt(Math.abs(d)/25.4,1)+' in'+(['aim','across','offset'].includes(k)&&d?' '+direction[+(d>0)]:'');
     input.setAttribute('aria-valuetext',$('val-'+k).textContent);return;
   }
   if(k==='twist'){
     if(q.hand==='L')v=-v;
     // Integral of the hand speed profile from nominal strike until rest.
     const degrees=Math.abs(v)*(.009+.021/2)*180/Math.PI;
     $('val-'+k).textContent=v?(v<0?'↻ ':'↺ ')+fmt(degrees,0)+'°':'Neutral';
     input.setAttribute('aria-valuetext',v?fmt(degrees,0)+' degrees '+(v<0?'clockwise':'counterclockwise'):'Neutral');
     return;
   }
   $('val-'+k).textContent=dirs&&!v?'Neutral':fmt(dirs?Math.abs(v):v,step>=1?0:step>=.1?1:2)+units+(dirs?' '+dirs[+(k==='side'&&q.hand==='L'?v<0:v>0)]:'');
   input.setAttribute('aria-valuetext',$('val-'+k).textContent);
 };
 inputs[k]={input,row,show,min,max};
 input.oninput=()=>show(+input.value);
 input.onchange=()=>{
   if(k==='diameter'&&q.placement)q.height+=(+input.value-q.diameter)/2;
   if(k==='height'&&!q.placement&&id!=='study'&&+input.value<500)fixPosition();
   q[k]=+input.value;
   if(['aim','across','netRadius'].includes(k)&&id!=='study'){
     const range=Math.hypot(q.aim,q.across);
     if(range>q.netRadius-3){placeTarget(q.aim,q.across);return}
   }
   if(k==='stance'&&shot&&!busy){
     if(q.placement)shot={...shot,q:{...shot.q,stance:q.stance}};
     sync();report();draw();history.replaceState(null,'',url()+panelHash());return;
   }
   update();
 };
}
for(const [k,a] of [['compound',compounds],['lip',decks],['netMaterial',netMaterials]]){
 for(const [key,v] of Object.entries(a))$(k).add(new Option(v.name,key));
}
function setMaterial(key){
 Object.assign(q,{compound:key},compounds[key]);
 q.wall=matchingWall(q);
}
const enums=['compound','lip','base','magnus','netMaterial','touch'],checks=['withLip','pips'];
for(const k of [...enums,...checks])$(k).onchange=()=>{
 const v=$(k).value;
 if(k==='compound')setMaterial(v);
 else if(k==='touch'){
    q.touch=v;
    if(['index','two','fingers'].includes(v)){
      // Start a controlled fingertip drill. All pads stay active.
      setLow();
      Object.assign(q,{speed:4,side:0,brush:0,twist:0,roll:105,body:0,flick:v==='index'?2:4,curl:0,aim:80,yaw:0,pitch:1});
    }else{q.flick=0;q.curl=0}
 }
 else q[k]=checks.includes(k)?$(k).checked:k==='magnus'?+v:v;
 update();
};
// Preserve exact hand-study replays when opened from existing links.
if((!params.has('shot')||params.get('shot')==='study')&&strokes.includes(+params.get('speed'))&&brushes.includes(+params.get('brush'))&&materials.includes(params.get('ball'))){
 id='study';
 q=stroke(host,params.get('ball'),+params.get('speed'),+params.get('brush'),17);
}
if(params.get('shot')==='study')id='study';
if(id==='study'&&q.aim)q=defaults(id,host);
// Ball identity is separate from the older 'ball' parameter for shell material.
function chooseBall(value){
 const previous=ballFor(q),size=diameterOf(q);
 if(value==='P'||value==='T')q.ballId=value;else delete q.ballId;
 if(previous!==ballFor(q)){
   q.diameter=balls[ballFor(q)].diameter;
   if(q.placement)q.height+=(q.diameter-size)/2;
   q.wall=q.compound==='pvc'&&id!=='study'?options(q.host,ballFor(q)).wall:matchingWall(q);
 }
}
chooseBall(params.get('ballId'));
if(params.get('low')==='1'&&id!=='study')q=lowHit(q,id);
if(params.get('hand')==='L')q.hand='L';
if(['manual','target'].includes(params.get('placement'))&&id!=='study')Object.assign(q,{placement:params.get('placement'),distance:355.6,offset:0,stance:1070});
if(materials.includes(params.get('ball'))&&params.get('ball')!==q.compound)setMaterial(params.get('ball'));
for(const [k,{min,max}] of Object.entries(inputs)){
 const x=+params.get(k);
 if(params.has(k)&&Number.isFinite(x)&&(k!=='netCount'||Number.isInteger(x)&&x%2===1)&&(k!=='aim'||id!=='study')&&(k!=='start'||id==='study')&&
   (x>=min&&x<=max||k==='angle'&&locks.includes(x))&&(k!=='angle'||Number.isInteger(x)))q[k]=x;
}
for(const k of checks)if(['0','1'].includes(params.get(k)))q[k]=params.get(k)==='1';
for(const k of ['lip','base','touch','netMaterial'])if(Array.from($(k).options).some(o=>o.value===params.get(k)))q[k]=params.get(k);
if(params.has('lift')&&[0,.5,1].includes(+params.get('lift')))q.magnus=+params.get('lift');
q.height=q.placement?Math.max(217+(q.diameter||108)/2,q.height):id==='study'?Math.max(320,Math.min(360,q.height)):Math.max(500,q.height);
if(params.get('angle')==='bare')q.withLip=false;
if(location.hash==='#basis')$('basis').open=true;
if(location.hash==='#inspect')$('inspect').open=true;
function url(){
 const p=new URLSearchParams({shot:id,set:q.host});
 if(q.ballId)p.set('ballId',q.ballId);
 const ref=defaults(id,q.host,q.ballId);
 if(q.compound!==ref.compound||id==='study'){
   p.set('ball',q.compound);Object.assign(ref,compounds[q.compound]);ref.wall=matchingWall(ref);
 }
 for(const k of [...Object.keys(inputs),...checks,'lip','base','magnus','netMaterial','touch','hand','placement']){
   if(q[k]!=null&&(q[k]!==ref[k]||id==='study'&&['brush','speed','start'].includes(k))){
     p.set(k==='magnus'?'lift':k,checks.includes(k)?+q[k]:q[k]);
   }
 }
 return location.origin+location.pathname+'?'+p;
}
$('returnShot').onclick=()=>$('motion').scrollIntoView({block:'start',behavior:'smooth'});
$('share').onclick=async()=>{
 try{
   await navigator.clipboard.writeText(url()+panelHash());$('share').firstChild.textContent='Copied ';
   setTimeout(()=>$('share').firstChild.textContent='Copy shot link ',1800);
 }catch{window.prompt('Copy this shot link',url()+panelHash())}
};
buttons('shot',k=>{
 id=k;
 q=recipe(id,{...q,touch:'palm',flick:0,curl:0});
 if(q.placement&&q.height<370)q.roll=lowRoll(k);
 update();
});
buttons('hand',k=>{q.hand=k;update()});
$('ballId').onchange=()=>{chooseBall($('ballId').value);update()};
buttons('host',k=>{if(k!==q.host){
 if(q.netMaterial===defaults('cut',q.host).netMaterial)q.netMaterial=defaults('cut',k).netMaterial;
 if(!q.ballId){
   const standard=q.compound==='pvc'&&q.wall===options(q.host).wall;
   if(q.diameter===balls[q.host].diameter){
     if(q.placement)q.height+=(balls[k].diameter-q.diameter)/2;
     q.diameter=balls[k].diameter;
   }
   q.wall=standard?options(k).wall:matchingWall({...q,host:k});
 }
 q.host=k;update()
}});
buttons('angle',v=>{q.angle=+v;update()});
buttons('view',k=>{view=k;select('view',view);scene?.reset();draw()});
$('mode').onchange=draw;
$('axis').onchange=draw;
$('ghost').onchange=()=>{if(shot){shot.control=$('ghost').checked?original:null;schedule();t=Math.min(t,clock.at(-1)[0]);draw()}};
$('recenter').onclick=()=>{scene?.reset();draw()};
$('match').onclick=()=>{q.wall=matchingWall(q);update()};
$('resetSoft').onclick=()=>{
 if(id==='study')id='cut';
 q=defaults(id,q.host,q.ballId);view='follow';$('mode').value='skin';$('rate').value='smart';
 $('axis').checked=$('ghost').checked=true;scene?.reset();update();
};
function sync(){
 const recipe=presets[id];
 select('hand',q.hand||'R');select('shot',id);select('host',q.host);select('view',view);select('angle',q.angle);
 const changed=recipe&&['side','brush','twist','pitch','roll','speed','yaw','height','pad','aim'].some(k=>q[k]!==defaults(id,q.host,q.ballId)[k]);
 const digit=['index','two','fingers'].includes(q.touch);
 if(digit)select('shot','');
 $('hint').textContent=digit?'Finger practice starts with a light, low strike. Change the brush or wrist turn and check which fingers touch the ball.':recipe?(changed?'Custom swing based on '+recipe.name+'. Tap the preset to restore its hand motion.':recipe.tip):'Angle study swing. Pick a spin above to switch to an aimed shot.';
 for(const [k,{input,row,show}] of Object.entries(inputs)){
   row.hidden=k==='start'?id!=='study':
    ['distance','offset','stance'].includes(k)?!q.placement:
    k==='pad'?q.touch!=='palm':false;
   input.value=q[k]??0;show(q[k]??0);
 }
 $('height').min=id==='study'?320:Math.ceil(217+q.diameter/2);
 $('height').max=id==='study'?360:1350;
 $('height').value=q.height;
 $('aimHelp').textContent=
 'Finger direction starts upright at 0°. Wrist turn shows the rotation from the planned hit to the end of the swing, viewed from behind the palm. Swing speed measures the push straight out from the palm.';
 for(const k of enums)$(k).value=k==='magnus'&&q[k]===.5?'.5':q[k];
 for(const k of checks)$(k).checked=q[k];
 syncSetup();
 $('dial').hidden=!q.withLip;$('ghost').disabled=!q.withLip;
 $('lockLabel').textContent=q.withLip?q.angle+'° · '+(locks.includes(q.angle)?'Dial stop':'Virtual'):'Original rim';
 $('trial').hidden=q.angle>17;
 const a=properties(q);
 $('ballId').value=q.ballId||'';
 $('ballId').options[0].textContent='Match set · '+(q.host==='T'?'Atlas':'Big Ball');
 $('ballInfo').textContent=balls[ballFor(q)].name+' · '+fmt(1000*a.mass)+' g · '+fmt(2000*a.R,2)+' mm diameter';
 $('materialRead').textContent='At '+q.temperature+' °C the shell stiffness is '+fmt(a.E/1e6,2)+' MPa and the plate stiffness is '+fmt(a.Ep,0)+' MPa.';
}
function block(msg){
 $('busy').textContent=msg;$('busy').hidden=!msg;
 busy=!!msg;
 $('results').hidden=busy;
 $('inspect').hidden=busy;
 all('#motion button,#motion select,#motion input').forEach(b=>b.disabled=busy);
 $('ghost').disabled=busy||!q.withLip;
}
function fail(msg){
 ++job;cancel();shot=null;original=null;
 block(msg);
}
function worker(){
 return new Worker('soft-worker.js?v='+STUDIO_WORKER_VERSION,{type:'module'});
}
// A running solve owns its worker exclusively. Interrupt superseded jobs,
// but keep two completed workers warm during interactive tuning.
function cancel(){
 clearTimeout(progress);download?.abort();download=null;
 main?.terminate();other?.terminate();main=other=null;
}
function workerSlot(){
 let idle,timer;
 return {
   take(){
     clearTimeout(timer);
     const w=idle||worker();idle=null;return w;
   },
   release(w){
     w.onmessage=w.onerror=null;idle=w;
     timer=setTimeout(()=>{idle.terminate();idle=null},60000);
   }
 };
}
const primary=workerSlot(),ghost=workerSlot();

// Start only the requested compressed replay, in parallel with worker
// startup and WebGL initialization. A failed download falls back to a solve.
async function readReplay(name,controller){
 const timer=setTimeout(()=>controller.abort(),5000);
 const {signal}=controller;
 try{
   const version=STUDIO_REVISIONS[name];
   if(!version)return null;
   const response=await fetch('replays/'+name+'.bin?v='+version,{signal});
   if(response.ok)return await response.arrayBuffer();
 }catch{/* An edit or a slow connection can interrupt the download. */}
 finally{clearTimeout(timer)}
 return null;
}
function update(){
 const pairing=q.ballId?{ballId:q.ballId}:{};
 const model='./?'+new URLSearchParams({set:q.host,...pairing});
 $('modelTab').href=model+'#model';$('ballTab').href=model+'#balls';
 $('moveTab').href='motion.html?'+new URLSearchParams({host:q.host,...pairing,shot:id,hand:q.hand||'R',touch:q.touch||'palm',style:q.height<400?'rally':'low',angle:q.angle,lip:+q.withLip});
 stop();
 if(id==='study'){
   q={...{netLoss:1,netMaterial:'reference',netRadius:457.2,netCount:31,cordDiameter:2.5,hand:'R',touch:'palm',diameter:balls[ballFor(q)].diameter},...q};
 }
 sync();
 const seq=++job;
 cancel();
 const input={...q},k=shotKey(input);
 if(job>1)history.replaceState(null,'',url()+panelHash());
 original=shot=null;controlState='';
 block('Loading the shot…');
 if(memory.has(k)){receive(memory.get(k));return}
 function receive(r){
   if(seq!==job)return;
   // Never mutate the cached replay when toggling the ghost or stance.
   shot={...r,q:{...r.q,stance:q.stance,ballId:q.ballId}};
   original=r.control??original;
   if(original)bareCache.set(controlKey(r.q),original);
   else if(!input.withLip)bareCache.set(controlKey(r.q),comparison(r));
   if(input.withLip&&!original&&!controlState)computeBare(r.q);
   memory.set(k,{...r,control:original});
   if(scene)ready();
 }
 function computeBare(placed){
   if(!input.withLip)return;
   const key=controlKey(placed);
   if(bareCache.has(key)){original=bareCache.get(key);return}
   controlState='Comparing the original rim…';
   other=ghost.take();
   other.onerror=()=>finish(null);
   other.onmessage=e=>finish(e.data.control);
   function finish(control){
     if(seq!==job)return;
     if(control)ghost.release(other);else other.terminate();
     other=null;controlState=control?'':'Original rim comparison unavailable.';
     if(control){
       original=control;bareCache.set(key,control);
       if(shot){
         memory.get(k).control=control;
         shot.control=$('ghost').checked?control:null;
       }
     }
     if(shot&&!busy){schedule();report();draw()}
   }
   other.postMessage({options:placed,bare:true});
 }
 const name=replayName(id,input);
 main=primary.take();
 main.onerror=()=>{if(seq===job)fail('The physics worker could not start. Reload this page to try again.')};
 main.onmessage=e=>{
   if(seq!==job)return;
   const {error,placed,result}=e.data;
   if(error){fail(error);return}
   if(placed){
     clearTimeout(progress);block('Calculating net contact and flight…');computeBare(placed);return;
   }
   clearTimeout(progress);primary.release(main);main=null;receive(result);
 };
 if(name&&typeof DecompressionStream!=='undefined'){
   download=new AbortController();
   readReplay(name,download).then(replay=>{
     if(seq!==job)return;
     download=null;
     main.postMessage({options:input,replay},replay?[replay]:[]);
   });
 }else main.postMessage({options:input});
 progress=setTimeout(()=>{if(job===seq&&!shot)block(name?'Loading the simulated frames…':'Calculating spin from the hand…')},400);
}
function endTime(r){return r.endState.time+(r.flight?.time||0)}
function nearest(time){
 const fs=shot.frames;
 let l=0,h=fs.length-1;
 while(h-l>1){const m=(l+h)>>1;if(fs[m].time>time)h=m;else l=m}
 return time-fs[l].time<fs[h].time-time?l:h;
}
// A monotone presentation clock expands contact intervals. The simulation
// and readouts always use physical seconds. Fixed playback rates bypass it.
function schedule(){
 const r=shot,end=endTime(r),land=Math.max(end,r.flight&&r.control?.flight?endTime(r.control):0);
 const hand=r.handExit?.time||.032,net=r.entry?.time||r.stats[2].start;
 const spans=[[0,0],[Math.min(hand+.006,end),1.33]];
 if(net&&net>hand+.016)spans.push([net-.006,1]);
 spans.push([r.endState.time,2.15],[land,1.9]);
 clock=[[0,0]];
 for(const [when,seconds] of spans){
   const [a,b]=clock.at(-1);
   if(when>a+1e-8)clock.push([when,b+seconds]);
 }
}
function translate(val,from){
 for(let i=1;i<clock.length;i++){
   const a=clock[i-1],b=clock[i];
   if(val<=b[from]){
     const u=Math.max(0,(val-a[from])/(b[from]-a[from]));
     return a[1-from]+u*(b[1-from]-a[1-from]);
   }
 }
 return clock.at(-1)[1-from];
}
let jumps=[];
function ready(){
 block('');pristine=true;
 const r=shot;
 r.control=$('ghost').checked?original:null;schedule();
 jumps=[['Hand',r.stats[0].peak?r.stats[0].time:null],['Release',r.handExit?.time],
   ...r.stats.slice(1).map((s,i)=>[surfaces[i+1],s.peak?s.time:null]),['Landing',r.flight?endTime(r):null]];
 $('quick').innerHTML=jumps.map(([name,time],i)=>'<button data-hop="'+i+'"'+(time==null?' disabled title="No '+name.toLowerCase()+' in this shot"':'')+'>'+name+'</button>').join('');
 buttons('hop',i=>seek(jumps[i][1]));
 t=panel==='spin'?jumps[0][1]??0:r.entry?.time??0;
 report();draw();
}
function draw(){
 if(!scene||busy||!shot)return;
 const r=shot,f=r.frames[nearest(t)],air=r.flight&&t>=r.endState.time;
 const landed=t>=endTime(r)-1e-7&&r.flight;
 r.axis=$('axis').checked;
 scene.draw(r,f,$('mode').value,view,t);
 const touching=surfaces.filter((_,i)=>f.loads[i]>.05);
 const stage=landed?'First landing':air?'Flight':touching.length?touching.join(' + ')+' contact':
   !r.handExit||t<r.handExit.time?'Approach':!r.entry||t<r.entry.time?'Off the hand':'Rebound';
 $('phase').textContent=stage;
 $('live').textContent=fmt(spin(air?r.endState:f).total,0)+' rpm'+(!air?'  ·  '+fmt(f.dent)+' mm dent':'');
 $('scrub').value=10000*translate(t,0)/clock.at(-1)[1];
 $('timeLabel').textContent=t>=1?fmt(t,3)+' s':fmt(1000*t,1)+' ms';
 const m=$('mode').value;
 $('legendText').textContent=air?'First touch · from net center':
   m==='press'?'Pressure · 0 to '+fmt(r.peakPress,0)+' kPa':
   m==='stress'?'Wall stress · 0 to '+fmt(r.peakStress,2)+' MPa':
   m==='section'?'Cutaway · '+fmt(r.q.wall,2)+' mm wall':
   'Drag to orbit  ·  Scroll to zoom';
 $('traceKey').hidden=!air||!r.control?.flight;
 const near=jumps.reduce((best,[,time],i)=>time!=null&&Math.abs(t-time)<(best<0?.00035:Math.abs(t-jumps[best][1]))?i:best,-1);
 select('hop',near);
}
function stop(){
 cancelAnimationFrame(playing);playing=0;
 $('playSoft').textContent='▶';$('playSoft').setAttribute('aria-label','Play shot');
}
function seek(time){
 if(busy||time==null)return;
 stop();pristine=false;t=Math.max(0,Math.min(time,clock.at(-1)[0]));draw();
}
$('scrub').oninput=e=>seek(translate(+e.target.value/10000*clock.at(-1)[1],1));
$('prev').onclick=()=>seek(t>shot.endState.time?t-.0025:shot.frames[Math.max(0,nearest(t)-1)].time);
$('next').onclick=()=>seek(t>=shot.endState.time?t+.0025:shot.frames[Math.min(shot.frames.length-1,nearest(t)+1)].time);
$('playSoft').onclick=()=>{
 if(playing){stop();return}
 if(pristine||t>=clock.at(-1)[0]-1e-6)t=0;
 pristine=false;
 let last=performance.now();
 $('playSoft').textContent='Ⅱ';$('playSoft').setAttribute('aria-label','Pause shot');
 function tick(stamp){
   const dt=Math.min(.10,Math.max(0,(stamp-last)*.001));last=stamp;
   const rate=$('rate').value;
   t=rate==='smart'?translate(translate(t,0)+dt,1):Math.min(clock.at(-1)[0],t+dt*Number(rate));
   draw();
   if(t<clock.at(-1)[0]-1e-8)playing=requestAnimationFrame(tick);else stop();
 }
 playing=requestAnimationFrame(tick);
};
function table(head,rows){
 const tr=(row,tag)=>'<tr>'+row.map(v=>'<'+tag+'>'+v+'</'+tag+'>').join('')+'</tr>';
 return '<table><thead>'+tr(head,'th')+'</thead><tbody>'+rows.map(v=>tr(v,'td')).join('')+'</tbody></table>';
}
function report(){
 const r=shot,s=spin(r.handExit),out=spin(r.latest);
 const stats=[['Off the hand',s?fmt(s.total,0)+' rpm':'—'],['Off the set',out?fmt(out.total,0)+' rpm':'—'],
   ['Peak height',r.flight?fmt(r.flight.apex,2)+' m':'—'],['From center',r.flight?fmt(r.range)+' ft':'—']];
 $('numbers').innerHTML=stats.map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('');
 $('mix').innerHTML=s?[[s.top,s.top>=0?'Topspin':'Backspin','#008476'],[s.side,'Sidespin','#db6b36'],[s.twist,'Twist','#6077b0']].map(([v,label,color])=>
   '<span>'+label+' <b>'+(label==='Backspin'?Math.abs(Math.round(v)):sign(v))+' rpm</b><i style="--percent:'+fmt(100*Math.abs(v)/Math.max(s.total,1))+'%;--tone:'+color+'"></i></span>').join(''):'';
 const [hand,net,rim,lip]=r.stats;
 const impact=!r.q.withLip?'Original rim. ':lip.peak?'Lip contact. ':'The ball missed the lip. ';
 const originalText=!r.q.withLip?'':original?.flight?'Original landing '+fmt(original.range)+' ft. ':controlState||'No clear original landing. ';
 const kick=r.entry&&r.latest?r.latest.vy-r.entry.vy:0;
 const h=r.handExit,e=r.entry;
 const bend=h&&e?(h.vx*(e.y-h.y)-h.vy*(e.x-h.x))/Math.hypot(h.vx,h.vy):0;
 const deflect=(v,unit,d)=>Math.abs(v)<.5*10**(-d)?'Under '+fmt(10**(-d),d)+' '+unit:fmt(Math.abs(v),d)+' '+unit+(v>0?' left':' right');
 $('curve').textContent=deflect(1000*bend,'mm',1);
 $('kick').textContent=deflect(kick,'m/s',2);
 $('turns').hidden=!h||!e||!r.latest;
 const rally=r.flight?'Untouched rally · '+landingCall(r.range).status.toLowerCase()+'. ':'No clear landing. ';
 $('verdict').textContent=impact+originalText+rally;
 const warnings=[];
 if(r.handClear!=null&&r.handClear<=0)warnings.push('Possible hand contact with the set. Raise the ball or turn the fingers outward.');
 if(!r.handExit||net.start==null||net.start<=hand.end||net.start>=Math.min(rim.start??Infinity,lip.start??Infinity))warnings.push('No clean hand-to-net sequence. Adjust the brush, aim or tilt.');
 if(!r.flight)warnings.push('Could not confirm clearance. Replay stops at the last solved frame.');
 if(Math.abs(r.mass-.085)>.005)warnings.push('Ball mass is outside 80–90 g.');
 reportSetup(r,warnings);
 $('warning').hidden=!warnings.length;$('warning').textContent=warnings.join(' ');
 const stages=[['Hand release',r.handExit],['Net entry',r.entry],['Set exit',r.latest]];
 $('states').innerHTML=table(['Moment','Speed','Tilt','Top rpm','Side rpm','Twist rpm','Dent'],stages.map(([label,a],i)=>{
   const w=spin(a);
   return a?['<button data-state="'+i+'">'+label+'</button>',fmt(a.speed,2)+' m/s',fmt(a.angle)+'°',sign(w.top),sign(w.side),sign(w.twist),fmt(a.dent,2)+' mm']:[label,...Array(6).fill('—')];
 }));
 $('forceReport').innerHTML=r.stats.map((a,i)=>'<button data-peak="'+i+'" '+(a.peak?'':'disabled')+'>'+surfaces[i]+' · '+(a.peak?fmt(a.peak)+' N':'No contact')+'</button>').join('');
 const show=time=>{seek(time);$('motion').scrollIntoView({block:'center'})};
 buttons('peak',k=>show(r.stats[k].time));buttons('state',k=>show(stages[k][1]?.time));
 $('method').textContent='Spin components use the fixed court axes. Positive values mean forward roll, leftward curve or twist around the forward axis. '+
   'Start '+fmt(Math.abs(r.q.start/1000),2)+' m '+(r.q.start<0?'behind':'ahead of')+' center and '+fmt(Math.abs((r.q.lateral||0)/1000),2)+' m '+(r.q.lateral<0?'right':'left')+'. '+
   'Peak shell dent '+fmt(r.peakDent)+' mm. Net sag '+fmt(r.peakSag)+' mm. Peak combined vertical foot load '+fmt(r.feetPeak)+' N. '+
   'Peak height measures the underside of the ball above the ground after set exit. The frame CSV covers the deformable portion of the shot.';
 compare();
}
function compare(){
 $('clear').hidden=!keep;
 $('compareRows').innerHTML=table(['Shot','Ball','Material','Mass','Peak dent','Peak gauge','Peak lip','Landing'],
   [['Current',shot],['Saved',keep]].filter(([,r])=>r).map(([label,r])=>[
     label+' · '+(r.q.host==='T'?'TITAN':'Premier')+(r.q.withLip?' '+r.q.angle+'°':' original'),
     balls[ballFor(r.q)].name,compounds[r.q.compound].name,fmt(1000*r.mass)+' g',fmt(r.peakDent)+' mm',fmt(r.peakGas)+' kPa',fmt(r.stats[3].peak)+' N',r.flight?fmt(r.range,2)+' ft':'—'
   ]));
}
$('save').onclick=()=>{keep=shot;compare()};
$('clear').onclick=()=>{keep=null;compare()};
$('exportSoft').onclick=()=>{
 const r=shot,cols=['time','x','y','z','vx','vy','vz','wx','wy','wz','gas','dent','sag','stressMax','feet','lipZ'];
 const header='t_s,x_m,y_m,z_m,vx_m_s,vy_m_s,vz_m_s,wx_rad_s,wy_rad_s,wz_rad_s,gas_kPa_gauge,dent_mm,sag_mm,edge_MPa,feet_N,lip_motion_m,hand_N,net_N,rim_N,lip_N,total_rpm,top_rpm,side_rpm,twist_rpm';
 const config={...r.q,ballId:ballFor(r.q)};
 const inputs=Object.keys(config).map(k=>'input_'+k);
 const data=[header+','+inputs.join(','),...r.frames.map(f=>{
   const w=spin(f);return [...cols.map(k=>f[k]),...f.loads,w.total,w.top,w.side,w.twist,...Object.values(config)].join(',');
 })];
 const href=URL.createObjectURL(new Blob([data.join('\n')],{type:'text/csv'}));
 const a=document.createElement('a');a.href=href;a.download=['shot',id,q.host,ballFor(q),q.compound,q.withLip?q.angle:'original'].join('-')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(href),5000);
};
$('stiffness').innerHTML=table(['Set','Stiffness','Dent','Topspin out','Landing'],trials.map((r,i)=>[
 r.set==='P'?'Premier':'TITAN','<button data-reference="'+i+'">'+fmt(r.E,2)+' MPa</button>',fmt(r.dent)+' mm',fmt(r.spin,0)+' rpm',fmt(r.ft,2)+' ft'
]));
buttons('reference',k=>{
 const a=trials[k];
 id='study';q={...options(a.set),E:a.E};$('mode').value='section';view='follow';
 update();$('motion').scrollIntoView({block:'start'});
});
let panel='spin',bounceJob,bounceKey,lastSetup;
const setupKeys=['host','ballId','netMaterial','netRadius','netCount','cordDiameter','netLoss','tension','diameter','wall','compound','E','loss','temp','rho','mu','pressure','temperature','pips','grip','base','lip','withLip','angle','magnus'];
const selectedBuild=()=>Object.fromEntries(setupKeys.map(k=>[k,q[k]]));
const panelHash=()=>panel==='spin'?'':'#'+panel;
const inches=mm=>fmt(mm/25.4)+' in';
function setPanel(k,change=true){
 panel=k;
 for(const name of ['spin','contact','build'])$(name).hidden=name!==panel;
 select('panel',panel);
 if(change)history.replaceState(null,'',url()+panelHash());
 $('buildTab').toggleAttribute('aria-current',k==='build');
 if(k==='build')$('buildTab').setAttribute('aria-current','page');
 const shotTab=document.querySelector('nav a[href="studio.html"]');
 if(k==='build')shotTab.removeAttribute('aria-current');else shotTab.setAttribute('aria-current','page');
 if(k==='build'||k==='contact'){
   view='wide';select('view',view);
   if(!busy&&shot){seek(shot.entry?.time??0);scene?.reset();pristine=true}
 }else{
   view='follow';select('view',view);
   if(!busy&&shot){seek(shot.stats[0].time);scene?.reset();pristine=true}
 }
}
function lowRoll(k){return lowHit(q,k).roll}
function fixPosition(){
 if(id==='study'){id='flat';q=recipe(id,q)}
 const start=shot?.q;
 Object.assign(q,{placement:'target',distance:q.distance??Math.max(0,Math.min(2300,-(start?.start??-356))),
   offset:q.offset??Math.max(-650,Math.min(650,start?.lateral||0)),stance:q.stance??Math.max(1070,Math.min(2750,450-(start?.start??-356)))});
}
function setLow(){
 fixPosition();
 q=lowHit(q,id);
}
function placeTarget(x,y){
 const scale=Math.min(1,(q.netRadius-3)/Math.max(1,Math.hypot(x,y)));
 q.aim=Math.max(-420,Math.min(420,Math.round(x*scale)));
 q.across=Math.max(-420,Math.min(420,Math.round(y*scale)));
 update();
}
function map(r){
 const net=netSpec(q),radius=net.radius*1000;
 const point=(x,y,size,fill,stroke='#fff')=>'<circle cx="'+x+'" cy="'+(-y)+'" r="'+size+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="7"/>';
 let svg='<defs><pattern id="weave" width="'+net.pitch*1000+'" height="'+net.pitch*1000+'" x="0" y="0" patternUnits="userSpaceOnUse"><path d="M0 0h'+net.pitch*1000+'M0 0v'+net.pitch*1000+'" stroke="#c4dcda" stroke-width="5"/></pattern></defs>'+
   '<circle r="479" fill="#eef7f6" stroke="#375d68" stroke-width="32"/><circle r="'+radius+'" fill="url(#weave)"/>'+
   '<path d="M-457 0H457M0 -457V457" stroke="#8baba8" stroke-width="4" stroke-dasharray="12 9"/>';
 if(q.withLip)svg+='<path d="M478 -60q8 60 0 120" fill="none" stroke="#00a798" stroke-width="40"/>';
 if(r&&r.netSpot)svg+=point(1000*r.netSpot.x,1000*r.netSpot.y,24,'#345a9a');
 if(r&&r.entry)svg+=point(1000*(r.entry.patch?.[0]??r.entry.x),1000*(r.entry.patch?.[1]??r.entry.y),19,'#ec7729');
 if(q.placement!=='manual'&&id!=='study')svg+=point(q.aim,q.across,37,'none','#00746c');
 $('aimMap').innerHTML=svg;
}
function syncSetup(){
 const fixed=!!q.placement,free=q.placement==='manual';
 $('placement').value=id==='study'?'study':q.placement||'auto';
 $('howAim').textContent=id==='study'?'The study holds the starting point fixed. Choose a spin to change it.':
   free?'Set the hand angles yourself. The orange dot shows where the ball reaches the net.':
   fixed?'Tap the mesh to aim. The hand turns before the swing. The ball can miss the target.':
   'Tap the mesh to aim. The starting point moves to match the swing.';
 $('mapBox').hidden=id==='study';
 $('aiming').hidden=free;$('centerAim').hidden=free;
 $('aimMap').style.cursor=free?'default':'crosshair';
 $('direct').hidden=q.placement==='target';$('stanceBox').hidden=!fixed;
 if(fixed){
   const reach=Math.hypot(q.distance-q.stance,q.offset);
   $('reach').textContent=(q.stance<=1000?'Toe on or inside the 1 m line. ':inches(q.stance-1000)+' outside the line. ')+
    'Horizontal reach from toe to ball is '+inches(reach)+'. Full net shows the stance.';
 }
 $('hitReport').textContent='';
 map(null);
 const net=netSpec(q);
 $('netRead').textContent=fmt(net.pitch*1000)+' mm spacing · '+net.count*4+' cord ends · '+fmt(net.bridge*1000)+' mm gap to the opening. '+
  (q.host==='P'?'Premier lists nylon replacement mesh.':'TITAN fiber is unconfirmed.')+' Cord sizes and wrap paths are estimates.';
 const key=JSON.stringify(selectedBuild());
 if(key!==bounceKey){
   bounceJob?.terminate();bounceJob=null;bounceKey=key;
   $('dropCheck').disabled=false;$('bounceRead').textContent='Drop from 1.5 m. Target 50 cm above the net.';
 }
}
function reportSetup(r,warnings){
 map(r);
 const a=r.strikeStart,b=r.entry,p=r.netSpot,config=r.q;
 const items=Object.entries(r.parts||{}).sort((a,b)=>a[1].first-b[1].first);
 $('fingersUsed').textContent=items.length?'Contact share · '+items.filter(([,d])=>d.impulse>0).map(([name,d])=>{
   const share=d.impulse/r.stats[0].impulse*100;
   return (name==='thenar'?'thumb base':name)+' '+(share<.5?'<1':fmt(share,0))+'%';
 }).join(' · '):'';
 if(q.placement&&q.stance<=1000)warnings.push('Stance overlaps the no-hit zone.');
 const [firstX,firstY]=b?.patch??[b?.x,b?.y];
 const error=b&&id!=='study'&&q.placement!=='manual'?Math.hypot(firstX*1000-q.aim,firstY*1000-q.across):null;
 if(error>40)warnings.push('Net entry missed the target by '+inches(error)+'.');
 const contact=a?'Ball at hand contact · '+inches(1000*Math.hypot(a.x,a.y))+' from center, '+inches(1000*a.z-203.2-config.diameter/2)+' above net. ':'';
 $('hitReport').textContent=contact+(b?(b.patch?'First net contact ':'Ball center at entry ')+inches(1000*Math.hypot(firstX,firstY))+' from center. ':'')+
  (p?'Peak load '+inches(1000*Math.hypot(p.x,p.y))+' from center. ':'')+
  (q.placement==='target'?'Solved tilt '+fmt(config.pitch)+'° and yaw '+fmt(config.yaw)+'°.':'');
}
function loadEquipment(a){
 const oldSize=q.diameter;
 for(const key of setupKeys)if(Object.hasOwn(a,key))q[key]=a[key];
 if(q.placement)q.height+=(q.diameter-oldSize)/2;
 update();
}
function initSetup(){
 buttons('panel',k=>setPanel(k));
 const page=()=>setPanel(['#contact','#build'].includes(location.hash)?location.hash.slice(1):'spin',false);
 page();window.addEventListener('hashchange',page);
 $('buildTab').onclick=e=>{e.preventDefault();setPanel('build');$('settings').scrollIntoView({block:'nearest'})};
 $('goLow').onclick=$('low').onclick=()=>{
   setLow();setPanel('contact');update();
 };
 $('placement').onchange=()=>{
   const key=$('placement').value;
   if(key==='auto'){
     if(id==='study'){id='flat';q=recipe(id,q)}
     for(const k of ['placement','distance','offset','stance'])delete q[k];
     q.height=Math.max(500,q.height);
   }else{
     fixPosition();q.placement=key;
     if(key==='manual'&&shot){
       q.pitch=Math.round(shot.q.pitch);q.yaw=Math.round(shot.q.yaw||0);
     }
   }
   update();
 };
 $('centerAim').onclick=()=>placeTarget(0,0);
 $('aimMap').onclick=e=>{
   if(q.placement==='manual')return;
   const point=new DOMPoint(e.clientX,e.clientY).matrixTransform($('aimMap').getScreenCTM().inverse());
   placeTarget(point.x,-point.y);
 };
 $('dropCheck').onclick=()=>{
   bounceJob?.terminate();bounceJob=worker();
   $('dropCheck').disabled=true;$('bounceRead').textContent='Dropping the ball…';
   const done=msg=>{
     $('bounceRead').textContent=msg;$('dropCheck').disabled=false;
     bounceJob?.terminate();bounceJob=null;
   };
   bounceJob.onmessage=e=>{
     const {bounce:b,error}=e.data;
     done(error||fmt(100*b.height)+' cm rebound · '+fmt(b.sag)+' mm sag · '+fmt(b.force)+' N peak. Target 50 cm.');
   };
   bounceJob.onerror=()=>done('Could not run this drop.');
   bounceJob.postMessage({options:q,drop:true});
 };
 const key='rim-lab-builds-11';
 let library=[];
 try{const items=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(items))library=items.slice(-20)}catch{}
 const menu=()=>{
   $('library').length=1;
   library.forEach((a,i)=>$('library').add(new Option(a.name,String(i))));
 };
 menu();
 $('saveBuild').onclick=()=>{
   const name=$('buildName').value.trim()||'Build '+(library.length+1);
   const item={name,settings:selectedBuild()};
   library=[...library,item].slice(-20);
   try{
     localStorage.setItem(key,JSON.stringify(library));menu();$('buildName').value='';
     $('saveStatus').textContent='Saved “'+name+'” on this device.';
   }catch{$('saveStatus').textContent='Storage is unavailable. Copy the shot link to keep this setup.'}
 };
 $('library').onchange=()=>{
   if($('library').value==='')return;
   const item=library[+$('library').value];$('library').value='';
   if(!item?.settings)return;
   // Use the same bounded parameter validation as a shared shot.
   const p=new URL(url());
   p.searchParams.delete('ballId');
   for(const [k,v] of Object.entries(item.settings)){
     if(!setupKeys.includes(k)||k==='temp')continue;
     p.searchParams.set(({host:'set',compound:'ball',magnus:'lift'})[k]||k,typeof v==='boolean'?+v:v);
   }
   p.hash='build';location.assign(p.href);
 };
 $('resetBuild').onclick=()=>loadEquipment(defaults('cut',q.host,q.ballId));
}

initSetup();
update();
setupScene($('viewport')).then(s=>{scene=s;if(shot)ready()}).catch(e=>{console.error(e);fail('3D could not load. Refresh with WebGL enabled.')});
