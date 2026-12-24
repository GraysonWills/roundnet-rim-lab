import {studioTabs,labLink} from './studio-tabs.js';
const {links:tools}=studioTabs('body');
import {names,stances,readBuild,addBuild,build,aimChanges,lead,natural} from './dist/approach.js';
import {playerInputs,bodyReport} from './body-report.js';
import {serveState,sliders} from './dist/serve.js';
import {makeCourt} from './motion-scene.js';
import {styles,defaults,groups,kinematics,assess,reactionAt} from './dist/movement.js';
import {spin,presets} from './dist/studio-inputs.js';
import {balls,ballFor} from './dist/ball-specs.js';

const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const ranges={
 apex:['throwSliders','Toss rise',5,80,' cm'],travel:['throwSliders','Horizontal travel',5,38,' cm'],
 contact:['geometrySliders','Ball center above ground',30,140,' cm'],reach:['geometrySliders','Reach past the line',15,85,' cm'],
 aim:['setSliders','Aim depth',-28,36,' cm'],across:['setSliders','Aim across',-28,28,' cm'],angle:['setSliders','Lip angle',0,32,'°'],
 height:['bodySliders','Player height',150,205,' cm'],power:['bodySliders','Swing effort',30,100,'%'],
 turn:['bodySliders','Torso turn',0,100,'%'],brush:['bodySliders','Wrist action',0,100,'%'],
 snap:['bodySliders','Wrist timing',-60,45,' ms'],delay:['bodySliders','Signal delay',0,60,' ms'],
 speed:['goalSliders','Target speed',5,17,' m/s',.5],spin:['goalSliders','Total spin',0,1200,' rpm',10]
};
const selects=['shot','host','phase','touch','hand'];
const targets={speed:12,spin:760};
let s=defaults(Object.hasOwn(styles,params.get('style'))?params.get('style'):'low');
const serves=Object.keys(names);
if(serves.includes(params.get('serve'))){
 s=serveState(params.get('serve'),'P','P','R',17,{clean:params.has('clean')?params.get('clean')==='1':undefined});
 s.stance=s.serveKind!=='dooley'&&Object.hasOwn(stances,params.get('stance'))?params.get('stance'):natural(s.serveKind);
 delete s.ballId;
 s.variation={};
 for(const [key,,,lo,hi] of sliders){
   const value=params.get('motion_'+key);
   if(value!==null&&+value>=lo&&+value<=hi)s.variation[key]=+value;
 }
}
addBuild(s,readBuild(params));
const syncPlayer=playerInputs((key,value)=>{s[key]=value;invalidate();run()},false);
let court,r,k,worker,previous,playing=false,mode='player',t,begin,end,events,tick,animation,opening=true;
const fmt=(x,n=1)=>Number.isFinite(x)?x.toFixed(n):'—';
const signed=x=>Math.abs(x)<.5?'0':(x>0?'+':'')+fmt(x,0);
const say=(id,text)=>$(id).textContent=text;
const press=(key,value)=>document.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)));
const tips={
 low:'A compact toss toward the near half of the net. Change the aim to test a rim or lip hit.',
 high:'Let the ball drop from above the strike point. The longer fall changes how fast it meets the hand.',
 roll:'A Dooley-inspired weight shift and side bend. The timing and hand motion are estimates.',
 rally:'A descending feed near the no-hit zone. The lead toe stays outside the 1 m circle.'
};
function url(){
 const ref=s.serveKind?serveState(s.serveKind):defaults(s.style),p=new URLSearchParams({host:s.host});
 if(s.ballId)p.set('ballId',s.ballId);
 p.set('style',s.style);
 for(const [id,[,,,value]] of Object.entries(build))if(s[id]!=null&&s[id]!==value)p.set(id,s[id]);
 if(s.serveKind){
   p.set('serve',s.serveKind);
   p.set('clean',+s.clean);p.set('stance',s.stance||natural(s.serveKind));
   for(const [key,v] of Object.entries(s.variation??{}))p.set('motion_'+key,v);
 }
 for(const key in ref)if(!['ballId','host'].includes(key)&&ref[key]!==s[key])p.set(key,key==='lip'||key==='clean'?+s[key]:s[key]);
 return location.origin+location.pathname+'?'+p;
}
function invalidate(){previous=null;$('undo').hidden=true;say('suggestion','')}
function sync(){
 s.armSpan=s.height+(s.spanDelta||0);
 if(s.serveKind)s.retarget=aimChanges(s);
 syncPlayer(s);$('playerStance').hidden=!s.serveKind;
 press('style',s.style);
 const rally=s.style==='rally';
 $('throw').hidden=rally;$('angle').disabled=!s.lip;
 say('tip',s.serveKind?'Service-line '+(names[s.serveKind].toLowerCase())+'. '+(s.clean?'Palm direction adjusts for a net target.':'Palm direction stays fixed until you change the aim.')+' Choose a movement to start a new swing.':tips[s.style]);$('contact').min=rally?29:60;
 for(const key of selects)$(key).value=key==='shot'&&s.serveKind?s.serveKind:s[key];
 $('ballId').value=s.ballId??'';
 $('lip').checked=s.lip;
 for(const [id,[,,,,unit]] of Object.entries(ranges)){
   const n=s[id]??targets[id];$(id).value=id==='angle'&&n>17?17+(n-17)/5:n;say('value-'+id,n+unit);
 }
 const pair={set:s.host,...(s.ballId?{ballId:s.ballId}:{})},query=new URLSearchParams(pair);
 $('modelTab').href='./?'+query+'&angle='+s.angle+'#model';
 $('flightTab').href='./?'+query+'&angle='+s.angle+'#flight';
 document.querySelector('.brand').href=$('modelTab').href;
 $('toStudio').href='studio.html?'+new URLSearchParams({...pair,shot:s.shot,hand:s.hand,touch:s.touch,
   angle:s.lip?s.angle:'bare',...(rally?{low:1}:{})});
 const back=new URLSearchParams({...pair,serve:s.serveKind||(serves.includes(s.shot)?s.shot:'cut'),hand:s.hand,angle:s.angle,lipOn:+s.lip});
 if(s.serveKind){
   for(const [key,v] of Object.entries(s.variation??{}))back.set(key,v);
   back.set('stance',s.stance||natural(s.serveKind));back.set('target',s.clean?'net':'edge');
   back.set('across',s.across);
   for(const id in build)if(s[id]!=null)back.set(id,s[id]);
 }
 $('serveHome').href=tools.rim.href='studio.html?'+back;
 tools.lab.href=labLink({...pair,hand:s.hand,angle:s.angle,serve:s.serveKind||s.shot});
 history.replaceState(null,'',url());
}
function setStyle(style){
 const {height,shot,host,ballId,hand,touch,angle,lip}=s;
 const before=s;
 s=style==='roll'?{...serveState('dooley',host,ballId,hand,angle,{withLip:lip}),ballId}:
    {...defaults(style),height,shot,host,ballId,hand,touch,angle,lip};
 addBuild(s,before);
 invalidate();run();
}
for(const [id,[parent,name,lo,hi,unit,step=1]] of Object.entries(ranges)){
 const el=document.createElement('label');el.className='slider';
 el.innerHTML='<span>'+name+'<output id="value-'+id+'" for="'+id+'"></output></span><input type="range" id="'+id+'" min="'+lo+'" max="'+hi+'" step="'+step+'">';
 $(parent).append(el);
 const control=$(id);
 if(id==='angle'){
   const stops=[...Array.from({length:18},(_,i)=>i),22,27,32];
   control.max=stops.length-1;
   const value=Number(params.get('angle'));
   if(params.has('angle')&&stops.includes(value))s.angle=value;
   control.oninput=()=>say('value-angle',stops[control.value]+'°');
   control.onchange=()=>{s.angle=stops[control.value];invalidate();run()};
   continue;
 }
 control.oninput=()=>say('value-'+id,control.value+unit);
 if(id in targets){
   control.oninput=()=>{targets[id]=+control.value;say('value-'+id,control.value+unit)};
 }else{
   const value=Number(params.get(id));
   if(params.has(id)&&value>=lo&&value<=hi)s[id]=Math.round(value);
   control.onchange=()=>{s[id]=+control.value;invalidate();run()};
 }
}
if(s.style!=='rally')s.contact=Math.max(60,s.contact);
if(Object.hasOwn(balls,params.get('ballId')))s.ballId=params.get('ballId');
$('ballId').onchange=()=>{s.ballId=$('ballId').value||null;invalidate();run()};
for(const key of [...selects,'lip']){
 const el=$(key);
 if(key==='lip')s.lip=params.get('lip')!=='0';
 else if(Array.from(el.options).some(o=>o.value===params.get(key)))s[key]=params.get(key);
 el.onchange=()=>{
   s[key]=key==='lip'?el.checked:el.value;
   if(key==='shot'&&(s.serveKind||['push','dooley'].includes(s.shot))&&serves.includes(s.shot)){
     const {host,ballId,hand,angle,lip}=s;
     const before=s;
     s={...serveState(s.shot,host,ballId,hand,angle,{withLip:lip,clean:s.clean}),ballId};
     s.stance=natural(s.serveKind);addBuild(s,before);
   }else if(key==='touch'||key==='shot'){delete s.serveKind;delete s.variation;delete s.stance;delete s.clean}
   invalidate();run();
 };
}
if(s.serveKind&&(s.touch!=='palm'||s.shot!==serveState(s.serveKind).shot))delete s.serveKind;
if(['push','dooley'].includes(s.shot))s.shot=s.shot==='push'?'flat':'cut';
$('styles').onclick=e=>{if(e.target.dataset.style)setStyle(e.target.dataset.style)};
$('choices').onclick=e=>{
 const panel=e.target.dataset.panel;
 if(!panel)return;
 press('panel',panel);
 for(const p of document.querySelectorAll('.panel'))p.hidden=p.id!==panel;
};
$('reset').onclick=()=>{s=s.serveKind?{...serveState(s.serveKind,s.host,s.ballId,s.hand,s.angle,{withLip:s.lip}),ballId:s.ballId}:{...defaults(s.style),host:s.host,ballId:s.ballId};invalidate();run()};
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(url());say('copy','Copied ✓');setTimeout(()=>say('copy','Copy swing link ↗'),1600)}
 catch{window.prompt('Copy this swing link',url())}
};
for(const [id,label] of groups){
 const row=document.createElement('div');
 row.innerHTML='<strong id="a-'+id+'"></strong>'+label+'<div class="meter"><span id="b-'+id+'"></span><em id="c-'+id+'"></em></div>';
 $('bars').append(row);
}
function play(on){
 cancelAnimationFrame(animation);playing=on;say('play',on?'Ⅱ Pause':'▶ Play');
 if(!on)return;
 if(opening||t>=end-.001){t=begin;opening=false}
 tick=performance.now();animation=requestAnimationFrame(step);
}
function step(now){
 if(!playing)return;
 t=Math.min(end,t+Math.min(.075,(now-tick)*.001)*Number($('rate').value));tick=now;
 draw();
 if(t>=end)play(false);else animation=requestAnimationFrame(step);
}
$('play').onclick=()=>play(!playing);
$('seek').oninput=()=>{
 if(!r)return;
 play(false);opening=false;t=begin+(end-begin)*$('seek').value/4000;draw();
};
$('views3').onclick=e=>{
 const id=e.target.dataset.view;if(!id||!r)return;
 press('view',id);court.reset(id);draw();
};
$('modes').onclick=e=>{
 const m=e.target.dataset.mode;if(!m)return;
 mode=m;press('mode',mode);if(m!=='player')document.querySelector('.readout').open=true;draw();
};
let tap,inspectedMode,inspectedShot;
const anatomyPrompt='Tap a structure to identify it';
$('court').onpointerdown=e=>{tap=e.isPrimary?[e.clientX,e.clientY]:null};
$('court').onpointercancel=()=>{tap=null};
$('court').onpointerup=e=>{
 if(!tap||!court||!r||mode==='player')return;
 const [x,y]=tap;tap=null;
 if(Math.hypot(e.clientX-x,e.clientY-y)>5)return;
 const name=court.identify(e.clientX,e.clientY);
 if(name)play(false);
 say('structure',name||anatomyPrompt);
};
$('path').onchange=()=>draw();
function jump(time){
 play(false);opening=false;t=time;draw();
}
function draw(){
 if(!r)return;
 if(mode!==inspectedMode||inspectedShot!==r){
   inspectedMode=mode;inspectedShot=r;$('structure').hidden=mode==='player';say('structure',anatomyPrompt);
 }
 const p=court.draw(r,k,t,mode,$('path').checked);
 const dt=Math.round((t-r.strikeStart.time)*1000);
 const active=events.findLastIndex(([,time])=>time<=t+.0005);
 const label=events[active]?.[0]||'Windup';
 say('phaseName',label);say('time',(dt>0?'+':'')+dt+' ms');
 $('seek').value=4000*(t-begin)/(end-begin);
 Array.from($('jumps').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
 say('caption','Body at '+label.toLowerCase());
 const arm=p[p.striking],front=lead(p);
 const values=[front.kneeAngle,p.lean,arm.elbowAngle,p.wristBend];
 for(const [i,v] of values.entries())say('joint'+i,fmt(v,0)+'°');
 const notes={player:'Angles follow the front knee and striking arm. Torso lean is measured from upright.',
   skeleton:'The elbow and knee bend to reach the target with fixed segment lengths. The hand angle is relative to the forearm.',
   muscle:'Warmer colors show more modeled activation. Compare these bars with the earlier motor commands.',
   ligament:'Bands follow joint landmarks as the skeleton moves. The model does not calculate ligament strain or injury risk.',
   neural:'Yellow branches illustrate the timing of a command. The nerve paths are schematic.'};
 say('context',notes[mode]);
 for(const [id] of groups){
   say('a-'+id,Math.round(p.activation[id]*100)+'%');
   $('b-'+id).style.transform='scaleX('+p.activation[id]+')';
   $('c-'+id).style.left=p.command[id]*100+'%';
   $('c-'+id).hidden=p.command[id]===0;
 }
}
function show(record){
 r=record;
 const q=r.q,{feed}=k=kinematics(s,q,r.entry?.time),report=assess(s,r),h=r.handExit,a=r.strikeStart;
 const rally=s.style==='rally',w=spin(h);
 begin=rally?feed.start:Math.min(-.31,feed.start-.115);end=r.endState.time+(r.flight?.time||0);
 events=[['Windup',begin],[rally?'Feed':'Toss',feed.start],['Contact',a.time],['Release',h.time],['Net',r.entry?.time],
    ['Rebound',r.latest?.time],['Landing',r.flight?end:null]].filter(e=>Number.isFinite(e[1])).sort((a,b)=>a[1]-b[1]);
 $('jumps').replaceChildren();
 for(const [name,at] of events){
   const button=document.createElement('button');button.textContent=name;button.onclick=()=>jump(at);$('jumps').append(button);
 }
 $('output').innerHTML=[['Off hand',fmt(h.speed),'m/s'],['Spin',fmt(w.total,0),'rpm'],['Peak',fmt(r.flight?.apex,2),'m'],['Landing',fmt(r.flight?.range),'m']]
   .map(([title,n,u])=>'<div>'+title+'<b>'+n+' <span>'+u+'</span></b></div>').join('');
 $('joints').innerHTML=['Front knee','Torso lean','Elbow bend','Hand angle'].map((x,i)=>'<div>'+x+'<b id="joint'+i+'"></b></div>').join('');
 say('flags',report.warnings.join(' '));$('flags').hidden=!report.warnings.length;
 const p=report.contact,elbow=p[p.striking].elbowAngle;
 say('sequence','At the first touch, the torso leans '+fmt(p.lean,0)+'° forward and '+fmt(Math.abs(p.bank),0)+'° sideways. Elbow bend is '+fmt(elbow,0)+'°. The palm tilts '+fmt(q.pitch,1)+'° down and turns at '+fmt(q.twist,1)+' rad/s.');
 const peak=r.frames.find(f=>f.time===r.stats[0].time);
 const load=peak&&reactionAt(peak,k.at(peak.time));
 $('wrench').hidden=!load;
 if(load){
   say('moment','At peak normal contact load, the ball pushes back with '+fmt(load.force,0)+' N. Its external moment is '+fmt(load.wrist)+' N·m about the wrist, '+fmt(load.elbow)+' N·m about the elbow and '+fmt(load.shoulder)+' N·m about the shoulder.');
   $('peakJump').onclick=()=>jump(peak.time);
 }
 const early=k.at(.013-.125),late=k.at(.013+.100);
 const sequence=[
   ['Lead knee',x=>lead(x).kneeAngle],
   ['Forward lean',x=>x.lean],['Side tilt',x=>Math.abs(x.bank)],['Torso turn',x=>x.rotation*(s.hand==='R'?1:-1)],
   ['Elbow bend',x=>x[x.striking].elbowAngle],['Hand angle',x=>x.wristBend]
 ];
 $('poses').innerHTML=sequence.map(([name,read])=>'<tr><th>'+name+'</th>'+[early,p,late].map(x=>'<td>'+fmt(Math.round(read(x)),0)+'°</td>').join('')+'</tr>').join('');
 $('chain').replaceChildren(...groups.map(([id,name,start])=>{
    const ms=start+(id==='wrist'?s.snap:0),b=document.createElement('button');
    b.textContent=name+'  '+ms+' ms';b.disabled=.013+ms*.001<begin;
    b.onclick=()=>{mode='neural';press('mode',mode);jump(.013+(ms+1)*.001)};
    return b;
 }));
 const set=q.host==='P'?'Premier Spike':'Spikeball TITAN',ball=balls[ballFor(q)];
 const paragraphs=[
  set+' set · '+ball.name+' · '+(names[s.serveKind]||presets[s.shot].name)+' · '+(s.hand==='R'?'Right':'Left')+' hand · '+(s.lip?s.angle+'° lip':'Original rim'),
  rally?'The feed enters at '+fmt(a.vz,2)+' m/s vertically.':'Toss to contact took '+fmt(1000*(a.time-feed.start),0)+' ms. The ball moved '+fmt(report.distance/10)+' cm from release and was '+(a.vz<0?'falling':'rising')+' at '+fmt(Math.abs(a.vz),2)+' m/s vertically.',
  'Spin components at release were '+signed(w.top)+' rpm topspin, '+signed(w.side)+' rpm sidespin and '+signed(w.twist)+' rpm twist.',
  r.entry?'First net touch was '+signed(r.entry.patch[0]*100)+' cm deep and '+signed(r.entry.patch[1]*100)+' cm across. '+(r.stats[2].peak?'The rim was hit. ':'')+(s.lip?(r.stats[3].peak?'The ball engaged the lip.':'The ball missed the lip.'):''):'The ball missed the net.',
  r.flight?'Peak measures the ball’s underside above ground after rebound. Landing measures from center. '+(rally?(r.flight.range>8.5?'Beyond the 8.5 m boundary.':r.flight.range<=1?'Inside the no-hit zone.':'Between the 1 m and 8.5 m circles.'):'The rally boundary does not judge a serve.'):'No landing estimate.'
 ];
 $('report').replaceChildren(...paragraphs.map(text=>{const el=document.createElement('p');el.textContent=text;return el}));
 bodyReport(s,r,k,time=>{jump(time);$('court').scrollIntoView({block:'center',behavior:'instant'})},v=>court.focusPath(v));
 opening=true;t=a.time;draw();
}
function enable(ok){
 $('play').disabled=$('seek').disabled=$('find').disabled=!ok;
}
function run(goal=null){
 if(!court)return;
 play(false);sync();enable(false);
 worker?.terminate();
 worker=new Worker('motion-worker.js',{type:'module'});
 $('busy').hidden=false;say('busy',goal?'Searching for a swing…':'Preparing replay…');
 function failed(msg){
   worker.terminate();$('busy').hidden=true;$('flags').hidden=false;say('flags',msg);
   if(r){s={...last};sync();enable(true);say('flags',msg+' Restored the previous swing.')}
 }
 worker.onerror=e=>failed(e.message||'Could not start the simulator. Reload and retry.');
 worker.onmessage=({data})=>{
   if(data.progress){say('busy',data.progress);return}
   if(data.error){failed(data.error);return}
   worker.terminate();
   if(goal){
     if(data.matched){previous={s,r};$('undo').hidden=false}
     const result=data.r,next=data.s,w=spin(result.handExit),contact=assess(next,result).contact;
     const adjustments=['power','turn','brush','aim'].filter(id=>next[id]!==s[id])
       .map(id=>ranges[id][1]+' '+s[id]+' → '+next[id]+ranges[id][4]);
     const title=!data.valid?'No feasible match found.':data.matched?'Closest trial applied':'Kept the original swing';
     $('suggestion').innerHTML='<b>'+title+'</b><p>Target '+goal.speed+' m/s · '+goal.spin+' rpm</p><p>Result '+fmt(result.handExit.speed,2)+' m/s · '+fmt(w.total,0)+' rpm</p><p>Peak '+fmt(r.flight?.apex,2)+' → '+fmt(result.flight?.apex,2)+' m</p>'+
      (adjustments.length?'<p>'+adjustments.join('<br>')+'</p>':'')+'<p>'+fmt(contact.lean,0)+'° torso lean · '+fmt(contact[contact.striking].elbowAngle,0)+'° elbow bend · '+fmt(result.q.pitch)+'° palm tilt</p><p>'+data.tests+' model trials. Other movements may work too.</p>';
   }
   s=data.s;last={...s};sync();$('busy').hidden=true;enable(true);show(data.r);
 };
 worker.postMessage({s,goal,base:goal?r:null});
}
let last;
$('find').onclick=()=>run({...targets,low:$('prefer').checked});
$('undo').onclick=()=>{
 if(!previous)return;
 worker?.terminate();$('busy').hidden=true;play(false);
 s=previous.s;last={...s};sync();enable(true);show(previous.r);invalidate();
};
document.querySelector('a[href="#basis"]').onclick=e=>{
 e.preventDefault();$('basis').open=true;$('basis').scrollIntoView({block:'start'});
};
enable(false);sync();
makeCourt($('court')).then(scene=>{court=scene;run()}).catch(e=>{say('busy','The court needs WebGL 2 and gzip support. Try a current browser.');console.error(e)});
