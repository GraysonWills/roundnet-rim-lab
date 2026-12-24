import {studioTabs,labLink} from './studio-tabs.js';
const {links:tools}=studioTabs('rim');
// Shared solver and body rig. All camera passes sample one immutable shot.
import {makeCourt} from './motion-scene.js';
import {kinematics} from './dist/movement.js';
import {serveSetup,names,stances,readBuild,usualTarget,natural,vars,build} from './dist/approach.js';
import {bodyReport,playerInputs,slider} from './body-report.js';
import {comparePanel} from './comparison-panel.js';
import {sliders as adjustments} from './dist/serve.js';
import {spin} from './dist/studio-inputs.js';
import {shotKey,Recent} from './dist/shot-cache.js';

const $=id=>document.getElementById(id),all=sel=>Array.from(document.querySelectorAll(sel));
const params=new URLSearchParams(location.search),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const kinds={...names,cut:'Cut serve',drop:'Drop serve',push:'Push serve'};
const locks=[12,17,22,27,32];
const knob=Number(params.get('angle')??17);
let config={
 serve:Object.hasOwn(kinds,params.get('serve'))?params.get('serve'):'cut',
 set:params.get('set')==='T'?'T':'P',ballId:['T','P'].includes(params.get('ballId'))?params.get('ballId'):'',
 hand:params.get('hand')==='L'?'L':'R',angle:locks.includes(knob)||(Number.isInteger(knob)&&knob>=0&&knob<=17)?knob:17,
 lipOn:params.get('lipOn')!=='0'
};
const defaults=vars;
const position=params.get('stance'),aimAt=params.get('target');
Object.assign(config,readBuild(params),{
 stance:config.serve!=='dooley'&&Object.hasOwn(stances,position)?position:natural(config.serve),
 target:['edge','net'].includes(aimAt)?aimAt:usualTarget(config.serve),
 across:Math.min(14,Math.max(-14,Math.round(Number(params.get('across'))||0)))
});
if(params.get('study')==='1')$('mechanics').open=true;
if(Object.keys(build).some(key=>config[key]!==build[key][3]))$('profilePanel').open=true;
const syncPlayer=playerInputs((key,value)=>start({[key]:value}));
slider('aimAcross','across','Aim across',-14,14,' cm',(id,value)=>start({across:value}));
if(config.across)$('refineServe').open=true;
const compare=comparePanel(start);
$('compare').onclick=()=>compare.start({...config});
$('target').onchange=()=>start({target:$('target').value,across:0});
const pressed=(key,choice)=>all('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===String(choice))));
const signed=x=>(Math.round(x)>0?'+':'')+Math.round(x);
const memo=new Recent(4);
const scene=$('serveScene');
let court,r,k,chapter,clips=[],cursor=0,anim=0,before,stamp=0,active,down;
let init;
const limits=(x,a,b)=>Math.max(a,Math.min(b,x));
function inputs(){return serveSetup(config)}
function shareURL(){
 const url=new URL(location.href);
 url.search='';
 url.searchParams.set('serve',config.serve);
 for(const [key,v] of Object.entries(config)){
   if(v===''||defaults[key]===v||v===true||build[key]?.[3]===v||key==='across'&&!v||
      key==='stance'&&v===natural(config.serve)||key==='target'&&v===usualTarget(config.serve))continue;
   url.searchParams.set(key,v===false?0:v);
 }
 if($('mechanics').open)url.searchParams.set('study','1');
 return url;
}
function links(){
 const {set,ballId,hand,serve,angle,lipOn}=config;
 const pair={set,...(ballId?{ballId}:{})},gear='./?'+new URLSearchParams({...pair,angle});
 $('modelTab').href=gear+'#model';$('flightTab').href=gear+'#flight';
 const pose=new URLSearchParams({stance:config.stance,clean:+(config.target==='net'),across:config.across,host:set,...(ballId?{ballId}:{}),hand,serve,angle,lip:+lipOn});
 for(const [key] of adjustments)if(config[key]!==defaults[key])pose.set('motion_'+key,config[key]);
 for(const id in build)if(config[id]!==build[id][3])pose.set(id,config[id]);
 tools.lab.href=labLink(config);
 $('bodyServe').href='motion.html?'+pose;
 $('editServe').href='studio.html?'+new URLSearchParams({...pair,hand,shot:serve==='push'?'flat':serve==='dooley'?'cut':serve,angle:lipOn?angle:'bare'});
 history.replaceState(null,'',shareURL());
}
function sync(){
 const {set,ballId,hand,serve,angle,lipOn}=config;
 syncPlayer(config);$('across').value=config.across;$('across').oninput();
 $('target').options[0].textContent=serve==='drop'?'Short drop':'Rim test';
 $('target').value=config.target;
 $('equip').value=set;$('sphere').value=ballId;$('hasRamp').checked=lipOn;
 $('sphere').options[0].textContent='Match · '+(set==='P'?'Big Ball':'Atlas');
 $('stops').hidden=!lipOn;
 $('quietWrist').disabled=inputs().q.twist===0;
 $('stops').innerHTML=(locks.includes(angle)?locks:[angle,...locks]).map(a=>'<button data-stop="'+a+'">'+a+'°</button>').join('');
 pressed('kind',serve);pressed('stop',angle);pressed('side',hand);
 const direction=hand==='R'?'right':'left',opposite=hand==='R'?'left':'right';
 $('cue').textContent=serve==='cut'?'Lead with the elbow. Brush up and toward your '+direction+' as the ball rolls from the upper palm to the fingers.':
 serve==='reverse'?'Turn the hand over. Brush toward your '+opposite+' and let the ball roll off the ring and little fingers.':
 serve==='push'?'Carry the palm through the center of the ball. Keep the turn small and compare the exit speed with a drop.':
 serve==='dooley'?'Set the '+direction+' foot forward and swing with the '+direction+' hand. Lean over that hip and brush up and around the ball.':
 'Use the same toss. Soften the forward push, keep the wrist quiet and aim toward the near half of the net.';
 for(const [id] of adjustments){$(id).value=config[id];showSlider(id)}
 links();
}
function showSlider(id){
 const value=+$(id).value;
 const [, ,key]=adjustments.find(row=>row[0]===id);
 const actual=id==='push'?value:inputs().q[key]-config[id]+value;
 $('read-'+id).textContent=id==='push'?Math.round(value*100)+'%':(actual>0?'+':'')+Number(actual.toFixed(2))+(id==='snap'||id==='flex'?' rad/s':' m/s');
 $(id).setAttribute('aria-valuetext',$('read-'+id).textContent);
}
for(const [id,label,key,min,max] of adjustments){
 const row=document.createElement('label');
 row.innerHTML='<span>'+label+'<output id="read-'+id+'"></output></span><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+(id==='push'?.05:id==='snap'?1:.25)+'">';
 $('serveSliders').append(row);
 const n=Number(params.get(id));
 config[id]=params.has(id)&&Number.isFinite(n)&&n>=min&&n<=max?n:defaults[id];
 if(config[id]!==defaults[id])$('refineServe').open=true;
 $(id).oninput=()=>showSlider(id);
 $(id).onchange=()=>start({[id]:+$(id).value});
}
function readouts(){
 const w=spin(r.handExit),digits=Object.entries(r.parts||{}).sort(([,a],[,b])=>b.impulse-a.impulse);
 const fingers=digits.filter(([name])=>['index','middle','ring','little','thumb'].includes(name));
 const pct=x=>Math.round(100*x/r.stats[0].impulse);
 const info=[['Off the hand',r.handExit.speed.toFixed(1)+' m/s'],['Spin',Math.round(w.total)+' rpm'],
 ['Finger share',pct(fingers.reduce((n,[,d])=>n+d.impulse,0))+'%'],['Lip contact',r.stats[3].peak?'Yes':r.q.withLip?'No':'Off']];
 $('releaseReadings').innerHTML=info.map(([label,v])=>'<div><small>'+label+'</small><strong>'+v+'</strong></div>').join('');
 const row=(label,val)=>'<tr><th scope="row">'+label+'</th><td>'+val+'</td></tr>';
 $('contactReadings').innerHTML='<table>'+row('Forward spin',signed(w.top)+' rpm')+row('Sidespin',signed(w.side)+' rpm')+
    row('Twist',signed(w.twist)+' rpm')+digits.map(([name,d])=>row(name,pct(d.impulse)+'%')).join('')+'</table>';
}
function sequence(){
 const [hand,net,rim,lip]=r.stats;
 const end=r.endState.time+(r.flight?.time||0);
 const edge=rim.peak?rim:lip;
 const list=[{id:'serve',label:kinds[config.serve]+' · 7 ft',from:Math.min(-.56,k.feed.start-.19),to:end,speed:1}];
 // The chapter bounds are derived from actual contact events. Never imply
 // that a drop or a custom swing reached the edge if the solver says it missed.
 if(edge.peak)list.push({id:'rim',label:rim.peak?'Rim contact':'Lip contact',from:Math.max(0,edge.start-.011),
   to:Math.min(end,Math.max(rim.end||0,lip.end||0)+.014),speed:.02});
 if(net.peak)list.push({id:'net',label:'Across the net',from:Math.max(0,net.start-.048),to:Math.min(end,(r.latest?.time||net.end)+.03),speed:.1});
 list.push({id:'fingers',label:'Hand contact',from:Math.max(0,hand.start-.009),to:Math.min(r.endState.time,r.handExit.time+.008),speed:.0125});
 for(const b of all('[data-chapter]')){
   b.disabled=!list.some(c=>c.id===b.dataset.chapter);
   b.title=b.disabled?'No '+b.dataset.chapter+' contact on this serve':'';
 }
 return list;
}
function render(instant){
 const {from,to,id}=chapter,t=instant??from+cursor*(to-from);
 court.draw(r,k,t,$('layer').value,$('trace').checked,$('pressureMap').checked);
 $('clipTime').value=Math.round(cursor*10000);
 $('clipTime').setAttribute('aria-valuetext',chapter.label+' '+Math.round((t-r.strikeStart.time)*1000)+' ms from first touch');
 if(id==='rim')$('moment').textContent=r.stats[3].peak&&t>=r.stats[3].start?'Lip contact':chapter.label;
}
function select(c,f=0){
 chapter=c;cursor=f;
 pressed('chapter',c.id);scene.dataset.shot=c.id;
 $('moment').textContent=c.label;
 $('scale').textContent=c.speed===1?'Real time':'1/'+Math.round(1/c.speed)+'×';
 $('sceneInfo').hidden=$('layer').value==='player';
 $('sceneInfo').textContent='Tap a structure to identify it';
 render();court.reset(c.id);
}
function pause(){
 cancelAnimationFrame(anim);anim=0;
 $('toggleFilm').textContent='▶';$('toggleFilm').setAttribute('aria-label','Play sequence');
}
function play(){
 if(!r)return;
 pause();
 if(chapter===clips.at(-1)&&cursor>=1)select(clips[0]);
 $('toggleFilm').textContent='Ⅱ';$('toggleFilm').setAttribute('aria-label','Pause sequence');
 before=performance.now();
 function advance(now){
   const dt=Math.max(0,now-before)/1000;before=now;
   if(!document.hidden){
     if(cursor>=1){
       const next=clips[clips.indexOf(chapter)+1];
       if(!next){pause();return}
       select(next);before=performance.now();
     }else{
       const previous=cursor;
       cursor=Math.min(1,cursor+dt*chapter.speed/(chapter.to-chapter.from));
       // A hand strike is shorter than a frame on many displays. Show the
       // peak in the frame spanning it, without slowing the playback clock.
       const value=(r.stats[0].time-chapter.from)/(chapter.to-chapter.from);
       render(chapter.id==='serve'&&previous<value&&cursor>=value?r.stats[0].time:undefined);
     }
   }
   anim=requestAnimationFrame(advance);
 }
 anim=requestAnimationFrame(advance);
}
async function retrieve(q,signal){
 const pair=q.host+(q.ballId||q.host);
 if(q.serveKind!=='cut'||q.hand!=='R'||!q.withLip||q.angle!==17||!SERVE_FILES[pair]||
    !('DecompressionStream' in window)||adjustments.some(([id])=>config[id]!==defaults[id]))return;
 try{
   const res=await fetch('serves/'+pair+'.bin?v='+SERVE_FILES[pair],{signal:AbortSignal.any([signal,AbortSignal.timeout(4500)])});
   if(res.ok)return await res.arrayBuffer();
 }catch{/* A live solve can replace a missing cache. */}
}
async function run(q,signal,aim){
 const key=(aim?'aim:':'fixed:')+shotKey(q);
 if(memo.has(key))return memo.get(key);
 const worker=new Worker('serve-worker.js?v='+SERVE_WORKER,{type:'module'});
 try{
   const value=await new Promise((resolve,reject)=>{
     signal.addEventListener('abort',()=>reject(new Error('Superseded')),{once:true});
     worker.onmessage=({data})=>data.error?reject(new Error(data.error)):resolve(data.r);
     worker.onerror=()=>reject(new Error('The serve could not load. Please refresh.'));
     (aim||config.target==='net'||q.carrier?Promise.resolve():retrieve(q,signal)).then(bytes=>{if(!signal.aborted)worker.postMessage({q,bytes,aim},bytes?[bytes]:[])});
   });
   memo.set(key,value);
   return value;
 }finally{worker.terminate()}
}
async function start(change={},replay=false){
 const id=++stamp;
 active?.abort();active=new AbortController();pause();
 Object.assign(config,change);sync();compare.sync(config,replay);
 $('serveBusy').hidden=false;$('serveBusy').textContent=r?'Calculating contact…':'Getting the serve ready…';
 r=null;$('serveStats').hidden=true;
 for(const b of all('.filmControls button,.filmControls input,.filmControls select'))b.disabled=true;
 try{
   const {s,q,aim}=inputs();
   init??=makeCourt(scene,true);
   const [draw,record]=await Promise.all([init,run(q,active.signal,aim)]);
   if(id!==stamp)return;
   court=draw;r=record;k=kinematics(s,r.q,r.entry?.time);
   for(const b of all('.filmControls button,.filmControls input,.filmControls select'))b.disabled=false;
   clips=sequence();readouts();
   $('serveStats').hidden=false;
   select(clips[0],reduced.matches?(r.stats[0].time-clips[0].from)/(clips[0].to-clips[0].from):0);
   bodyReport(s,r,k,time=>{
      pause();
      const c=clips[0];
      select(c,limits((time-c.from)/(c.to-c.from),0,1));
      render(time);
      scene.scrollIntoView({block:'center',behavior:'instant'});
   },v=>court.focusPath(v));
   $('serveBusy').hidden=true;
   if(!reduced.matches)play();
 }catch(e){
   if(id===stamp){$('serveBusy').textContent=e.message;console.error(e)}
 }
}
$('toggleFilm').onclick=()=>anim?pause():play();
$('restartFilm').onclick=()=>{if(r){select(clips[0]);play()}};
$('clipTime').oninput=()=>{pause();cursor=+$('clipTime').value/10000;render()};
for(const b of all('[data-chapter]'))b.onclick=()=>{select(clips.find(c=>c.id===b.dataset.chapter));play()};
$('homeView').onclick=()=>{if(r)court.reset(chapter.id)};
$('pressureMap').onchange=$('trace').onchange=()=>{if(r)render()};
$('layer').onchange=()=>{
 if(!r)return;
 pause();
 if(chapter.id!=='serve')select(clips[0],(r.stats[0].time-clips[0].from)/(clips[0].to-clips[0].from));
 else render();
 $('sceneInfo').hidden=$('layer').value==='player';$('sceneInfo').textContent='Tap a structure to identify it';
};
scene.addEventListener('pointerdown',e=>{
 if(e.target.tagName!=='CANVAS'||!r)return;
 pause();down=e.isPrimary?[e.clientX,e.clientY]:null;
});
scene.addEventListener('pointerup',e=>{
 if(!down||!r||$('layer').value==='player')return;
 const [x,y]=down;down=null;
 if(Math.hypot(e.clientX-x,e.clientY-y)>5)return;
 $('sceneInfo').textContent=court.identify(x,y)||'Tap a structure to identify it';
});
scene.addEventListener('wheel',pause,{passive:true});
for(const b of all('[data-kind]'))b.onclick=()=>{
 const serve=b.dataset.kind;
 start({...defaults,serve,target:usualTarget(serve),across:0,stance:serve==='dooley'||config.serve==='dooley'?natural(serve):config.stance});
};
for(const b of all('[data-side]'))b.onclick=()=>start({hand:b.dataset.side});
$('stops').onclick=e=>{if(e.target.dataset.stop)start({angle:+e.target.dataset.stop})};
$('equip').onchange=e=>start({set:e.target.value});
$('sphere').onchange=e=>start({ballId:e.target.value});
$('hasRamp').onchange=e=>start({lipOn:e.target.checked});
$('quietWrist').onclick=()=>start({snap:-(inputs().q.twist-config.snap)});
$('defaultServe').onclick=()=>start({...defaults,across:0});
$('shareServe').onclick=async()=>{
 try{await navigator.clipboard.writeText(shareURL().href);$('shareServe').textContent='Copied ✓';
 setTimeout(()=>$('shareServe').textContent='Copy serve link ↗',1600)}
 catch{window.prompt('Copy this serve link',shareURL().href)}
};
start();
