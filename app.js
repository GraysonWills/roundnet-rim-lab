import {stageTime,setupContactView,updateContactView} from './contact-view.js';
import {trials} from './impact.js';
import {balls} from './ball-specs.js';
import {compare,impactFilm,displayForces,drawForces} from './loads.js';
import {makeReplay} from './replay.js';
import {project} from './trajectory.js';
import {OUTER_FT,landingCall,radiusLabel} from './boundary.js';
import {plot} from './plot.js';
const $=id=>document.getElementById(id);
const angles=[12,17,22,27,32];
for(const [name,vx] of [['six',6],['ten',10]])trials[name]={...trials.line,vx};
const base={speed:8,pitch:0,yaw:0,gap:0,spin:0,pressure:2.75};
const samples={roll:{...base,speed:4,pitch:-6,spin:1},low:{...base},fast:{...base,speed:13},edge:{...base,speed:13,pitch:6,yaw:30}};
const initialAngle=Number(new URLSearchParams(location.search).get('angle')??17);
const state={...samples.roll,angle:angles.includes(initialAngle)||(Number.isInteger(initialAngle)&&initialAngle>=0&&initialAngle<=17)?initialAngle:17,magnus:.5,drag:true,radius:OUTER_FT,view:'full',lock:'pin',host:'P',ballId:undefined,sep:1,plot:'replay',ring:false,showBall:true,storage:false,pips:true,grip:1,spinRatio:undefined,addOn:true,mode:'coupled',base:'hard',trial:'roll',side:'lip'};
let court,film,spinData,cam='auto',startPending=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const maxTime=10000;
const getTime=()=>film.time(Number($('time').value)/maxTime);
let sim=false,model=null,rows,shot,data,playback=0,failed=false;
const $all=s=>Array.from(document.querySelectorAll(s));
const toggle=(key,val)=>{for(const b of $all('[data-'+key+']'))b.setAttribute('aria-pressed',String(b.dataset[key]===String(val)))};
function buttons(key,fn){for(const b of $all('[data-'+key+']'))b.addEventListener('click',()=>fn(b.dataset[key]))}
const fmt=(n,d=1)=>Number(n).toFixed(d);
const ft=n=>fmt(n,2)+' ft';
const judge=range=>landingCall(range,state.radius);
function metrics(a){
 $('readouts').innerHTML=a.map(([k,v])=>'<div><span>'+k+'</span><b>'+v+'</b></div>').join('')
}
const views={
 ball:['Ball detail','Rotate to inspect the grip.'],
 full:['Premier Spike · Full set','Rotate the set to inspect the outside clamp. Choose Lip for a side view or Clip to see how it grips the rim.'],
 profile:['Rim end view','Rotate the cutaway to inspect the crown and the socket. This section estimates the visible end geometry. Internal ribs and wall thickness are unknown.'],
 mount:['Premier Spike · P07 holder','The two jaws wrap under the white rim. The dial and screws sit 14 mm farther out, leaving the hollow socket clear. Choose Clip to inspect the pads.'],
 explode:['Premier Spike · Exploded assembly','Bring the two jaws, pads, M5 bolts and dial mechanism together with the slider.'],
 dial:['Locking dial','Read the horizontal number beside the gold lock. The angle marks describe the lip slope. Ball exit angles vary.'],
 clip:['Premier Spike · Clamp seat','Six teal pads touch the two sides and underside of the rail. Two M5 bolts join the jaws below it. The dial frame is hidden in this view.'],
 inside:['Drive pin and rocker','The frame and wheel are hidden here. The offset drive pin slides in the rocker slot as the dial turns.'],
 back:['Premier Spike · Underside','The two lower M5 bolts join the jaws below the rim. Staggered arms leave space for the net cords.']
};
const titanViews={
 mount:['TITAN · T03 holder','Two jaws close around the tapered rail. Six teal pads seat against the estimated section. The closest modeled cord gap is only 0.34 mm. Fit still needs testing.'],
 clip:['TITAN · Clamp seat','Rotate toward the yellow end to see the six liner patches. Two M5 bolts join the jaws beneath the rail. The dial frame is hidden. See the section drawing below.'],
 explode:['TITAN · Exploded assembly','Move the slider to bring the jaws, liners, M5 fasteners and revised dial frame together.'],
 full:['TITAN · Full set','Orbit the net to inspect the new clamp under the lip. Choose Clip for a close look at the jaws.'],
 back:['TITAN · Underside','Two M5 bolts join the jaws. The smaller fasteners attach the dial frame. Cord clearance is tight at the nuts.']
};
const fallback={ball:'Premier',full:'Premier',profile:'Premier',mount:'Premier',explode:'Parts',dial:'Lock',clip:'Clip_P',inside:'Slot',back:'Feet_P'};
function equipmentLinks(){
 const {host,ballId,angle}=state;
 const spec=balls[ballId||host];
 const info=(ballId||host)==='P'?'Big Ball':'Atlas';
 $('modelBallSize').textContent=$('impactBallSize').textContent=info+' · Ø '+(+spec.diameter.toFixed(2))+' mm';
 toggle('ball',ballId||'');
 const options='&angle='+angle+(ballId?'&ballId='+ballId:'');
 const studio='studio.html?set='+host+options;

 $('studioTab').href=studio+'&serve=cut';
 $('flexBall').href=$('seeSoft').href=studio+'&shot=cut';
 $('swap').href=sim?'#model':'#flight';
 if(host!=='T'||(ballId||host)!=='T'||!state.showBall)state.storage=false;
}
// Persist only deliberate overrides. With Match set selected, changing the set
// also changes the ball in this view, the studio and the movement lab.
function rememberEquipment(){
 const url=new URL(location.href);
 url.searchParams.set('set',state.host);
 url.searchParams.set('angle',String(state.angle));
 if(state.ballId)url.searchParams.set('ballId',state.ballId);
 else url.searchParams.delete('ballId');
 if(sim)url.hash='flight';
 else if(state.view==='ball')url.hash='balls';
 else if(state.view==='profile')url.hash=state.host==='T'?'rim-titan':'rim-premier';
 else if(state.view==='mount')url.hash=state.host==='T'?'titan':'premier';
 else if(state.view==='clip')url.hash=state.host==='T'?'titan-clamp':'premier-clamp';
 else if(state.view==='explode')url.hash='exploded';
 else if(state.view==='full'&&state.storage)url.hash='titan-rest';
 else url.hash='model';
 history.replaceState(history.state,'',url);
}
// Intro runs once per tab entry. A camera drag, a control edit or navigation
// takes ownership immediately, including while the WebGL assets are loading.
let opening=false,finishTour;
function cancelTour(){
 opening=false;clearTimeout(finishTour);$('dialStep').hidden=true;
}
function tourStep(label,finished){
 if(!opening||sim||state.view!=='dial')return;
 $('dialStep').textContent=finished?'Locked at '+state.angle+'°':label;
 $('dialStep').hidden=false;
 if(finished)finishTour=setTimeout(()=>{
   if(!opening)return;
   cancelTour();
   state.view='full';
   rememberEquipment();inspect();
 },640);
}
for(const type of ['pointerdown','keydown','wheel','change'])document.addEventListener(type,cancelTour,{capture:true,passive:true});
function inspect(animate=false,replay=false){
 if(failed){
   document.querySelector('[data-view="profile"]').disabled=state.host!=='P';
   if(state.view==='profile'&&state.host!=='P')state.view='mount';
 }
 const {view,host,lock,angle}=state;
 const ballId=state.ballId||host;
 equipmentLinks();
 const full=view==='full'&&!failed;
 $('partOptions').hidden=view==='ball';
 $('ballTab').hidden=view==='ball';
 if(['clip','inside','back','profile'].includes(view))$('partOptions').open=true;
 $('lipControls').hidden=!full;
 $('showBall').checked=state.showBall;
 $('storageRow').hidden=host!=='T'||!state.showBall||ballId!=='T';
 $('storageNote').hidden=host!=='T'||!state.showBall||ballId==='T';
 $('storage').checked=state.storage;
 const storage=full&&state.storage;
 const section=$('sectionView'),img=section.querySelector('img');
 const src=host==='T'?'Clamp-section.png':'Premier-section.svg';
 if(img.getAttribute('src')!==src){
   img.src=src;section.href=src;
   img.alt=host==='T'?'TITAN T03 sections through the clamp and dial frame':'Premier Spike P07 sections through the jaws and frame screw. The white rail socket is empty.';
 }
 section.hidden=false;
 $('fitInfo').textContent=host==='T'?
 'The T03 clamp seats against this estimated profile in CAD. The smallest sampled cord clearance is only 0.34 mm at a root nut. Measure the tensioned rail and its lacing before fitting. The earlier R02 guide does not cover this clamp.':
 'The P07 pads match the two different slopes. The nearest cord is 2.90 mm from the frame in the nominal model. Check the hooks and both openings in the lacing before a bench test.';
 $('diameterLine').hidden=true;
 $('fileStatus').textContent='';
 if(view==='ball'){
   const size=balls[ballId];
   $('stage').hidden=false;$('netModel').hidden=true;
   $('key').style.visibility='hidden';
   $('ballName').textContent=size.name;
   $('ballDescription').textContent=ballId==='P'?'A white ball with a blue PS mark and twelve dashes around it. The raised pips continue across the print.':'The yellow Atlas is one of two ball sizes supplied with TITAN. Spikeball identifies its ball material as non-phthalate PVC.';
   $('ballLabel').textContent=size.name;
   $('ballSource').href=size.link;
   $('diameterLine').querySelector('span').textContent='Ø '+(+size.diameter.toFixed(2))+' mm';
   metrics([['Diameter',+size.diameter.toFixed(2)+' mm'],['Inches',size.inches+' in'],['Radius',+(size.diameter/2).toFixed(2)+' mm'],['Ball mass¹','85 g']]);
   toggle('host',host);
   $('fallback').hidden=!failed;
   if(failed){
     $('fallback').src='Ball-'+ballId+'.png';$('fallback').alt=size.name;
     $('orbitHint').textContent='Static preview';
   }else model?.show(state);
   return;
 }
 $('fallback').alt=view==='profile'?'Estimated Premier Spike rim with its crown toward the mesh, a 7° inner wall and 31° outer wall':'Clip-on ramp with a locking dial attached outside a reference rim';
 $('repeatRow').hidden=!state.addOn;
 $('addOn').checked=state.addOn;
 $('ring').checked=state.ring;
 $('referenceInfo').innerHTML=host==='P'?
 'The current <a href="https://www.premierspike.com/products/replacement-rim">Premier Spike rim</a> has a rounded crown and lower tabs. The <a href="https://www.premierspike.com/cdn/shop/files/replacement-rims-620718.jpg?v=1718816978">joint photo</a> shows the rectangular socket. The <a href="https://roundnetmarketplace.com/en/blogs/news/premier-spike-vs-spikeball-pro">leg positions</a> fall between the joints. The <a href="https://www.premierspike.com/cdn/shop/videos/c/vp/0c0b4bd6685847be809723fe87f1d72c/0c0b4bd6685847be809723fe87f1d72c.HD-1080p-7.2Mbps-31711345.mp4#t=3.9">setup video</a> shows the exposed end, then the net fitted over the rail. On this 46 × 54 mm trial, the crown sits 10.06 mm toward the mesh. The inside face moves 2.46 mm over a 20 mm rise. The assumed socket leaves just 0.98 mm at its thinnest corner. A corrected trace follows the blue shadow and lettering on the lower right of the <a href="https://www.premierspike.com/cdn/shop/videos/c/vp/8b246bed2bff40d68f06ae752f53376a/8b246bed2bff40d68f06ae752f53376a.HD-1080p-2.5Mbps-31711277.mp4?v=0#t=25.2">bare rim</a>. <a href="https://github.com/GraysonWills/roundnet-rim-lab/tree/main/examples/premier-slope-grid">Six-view photo checks</a> still leave both angles, the socket and any bow in the wall uncertain. <a href="Premier-profile.svg" target="_blank" rel="noopener">Compare the profiles</a>, <a href="Premier-inner.svg" target="_blank" rel="noopener">measure the inside wall</a>, <a href="downloads.html?pack=sections-v5">check the full section</a>, <a href="Premier-inner-tools.zip" download>print inside gauges including 7°</a> or <a href="Premier-slope-tools.zip" download>print outside gauges for 20°, 24°, 28° and 31°</a>.':
 'The current <a href="https://www.spikeball.com/products/titan-set">TITAN</a> has a <a href="https://www.spikeball.com/cdn/shop/files/media_c7861311-6433-49c3-9b67-b7fb6e0a390f.jpg?v=1798010609">rounded triangular end</a> with a hollow socket and <a href="https://www.spikeball.com/products/titan-set-leg">wide folding legs</a>. The 44 × 74 mm section is an estimate. The Pro uses a different rim.';
 $('key').style.visibility=view==='profile'||(full&&!state.addOn)?'hidden':'visible';
 $('netModel').hidden=!full||!court;
 $('stage').hidden=full&&Boolean(court);
 for(const key of ['host','lock','view'])toggle(key,state[key]);
 $('explodeControls').hidden=failed||view!=='explode';
 $('sepVal').textContent=Math.round(state.sep*100)+'%';
 $('replay').hidden=failed;
 const description=host==='P'&&view==='profile'?['Premier Spike · Rim section','The mesh side slopes 7° and the outside slopes 31° from vertical in this estimate. Rotate to inspect the rounded top, socket and hooks.']:storage?['Atlas · Storage rest','The cup sits on the ground and straps to a leg. Remove it before play. Reset the camera to see the entire set.']:(host==='T'&&titanViews[view])||views[view];
 $('caption').textContent=description[0];
 $('explain').textContent=description[1]+(['mount','dial'].includes(view)?(lock==='pin'?' Support the deck and pull the button pin fully out to adjust.':' Support the deck and remove the hand screw to adjust.'):'');
 $('safety').textContent=(host==='P'?'The P07 clamp relies on 1.5 mm pads and two openings in the lacing. Check pad compression, cord clearance and retention on a restrained fixture. ':'The T03 clamp still needs checks for retention, pad compression, rail damage and cord clearance under load. ')+(lock==='pin'?'The compact push-button pin still needs a verified supplier.':'The M4 hand screw replaces the pin and liner. Thread retention needs testing.');
 metrics([['Lip angle',angle+'°'],['Deck tilt','+'+(angle-12)+'°'],['Peak height¹',fmt([10.890,17.517,23.93,30.07,35.905][angles.indexOf(angle)])+' mm'],['Ramp run','88 mm']]);
 const bare=view==='profile'||(full&&!state.addOn);
 if(view==='profile'&&host==='P')metrics([['Inside slope','7°'],['Outside slope','31°'],['Crown shift','10.06 mm'],['Crown radius','7.87 mm']]);
 else if(bare)metrics([['Est. width',host==='P'?'46 mm':'44 mm'],['Est. depth',host==='P'?'54 mm':'74 mm'],['Opening¹','36 in'],['Height¹','8 in']]);
 $('safety').textContent+=view==='profile'&&host==='P'?' Both slopes are estimates. Check the gauge on a bare rim before printing the clamp.':bare?' ¹ Nominal playing dimensions. Width and depth are drawing assumptions.':' ¹ The height is measured above the assumed top of the rim.';
 $('fallback').src=(view==='profile'&&host==='P'?'P07-profile':view==='explode'&&host==='P'?'P07-expanded':view==='mount'&&host==='T'?'Titan':view==='dial'&&angle===12?'Low':view==='dial'&&angle===32?'High':fallback[view].replace('_P','_'+host))+'.png';
 if(full&&court){
   court.show(state,null,0,storage?'rest':'full');
   $('status').textContent=!state.addOn?'Set only · Estimated geometry':state.ring?'One dial module · 24 reference decks':'One dial module · Neighboring decks hidden';
 }else if(model){
   if(opening)model.show(state,true,true,tourStep);
   else model.show(state,animate,replay);
 }
 if(failed){$('orbitHint').textContent='Static preview';$('status').textContent=view==='profile'?'3D unavailable. Showing the estimated rim section.':'3D unavailable. Static views show a reference setting with the push-button pin.'}
}
function setAngle(a){
 state.angle=Number(a);toggle('a',a);$('angleNow').textContent=a+'°';
 rememberEquipment();
 if(sim){calculate();previewRoll()}else inspect(true)
}
$('marks').innerHTML=angles.map(n=>'<button data-a="'+n+'">'+n+'°</button>').join('');
buttons('a',setAngle);
$('trialAngle').onchange=e=>setAngle(+e.target.value);
$('lift').onchange=e=>{state.magnus=+e.target.value;calculate()};
for(const k of ['view','lock'])buttons(k,v=>{
 state[k]=v;inspect();if(k==='view')rememberEquipment()
});
function changeEquipment(changes){
 if(sim){chooseContact(changes);previewRoll()}
 else{Object.assign(state,changes);inspect()}
 rememberEquipment();
}
buttons('host',host=>changeEquipment({host}));
buttons('set',host=>changeEquipment({host}));
buttons('ball',v=>changeEquipment({ballId:v||undefined}));
$('sep').oninput=e=>{state.sep=e.target.value/100;inspect()};
$('resetcam').onclick=()=>state.view==='full'?court?.reset('full'):model?.reset();
$('storage').onchange=e=>{state.storage=e.target.checked;inspect();rememberEquipment()};
$('showBall').onchange=e=>{state.showBall=e.target.checked;inspect();if(location.hash==='#titan-rest')rememberEquipment()};
$('ballFile').onclick=async()=>{
 const ballId=state.ballId||state.host;
 $('ballFile').disabled=true;$('fileStatus').textContent='Preparing 3D file…';
 try{
   const buffer=await model.saveBall(ballId);
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([buffer],{type:'model/gltf-binary'}));
   a.download=(ballId==='P'?'Premier_Big_Ball':'TITAN_Atlas')+'.glb';
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
   $('fileStatus').textContent='';
 }catch(error){
   $('fileStatus').textContent='Could not create the 3D file. Please try again.';console.warn(error);
 }finally{$('ballFile').disabled=false}
};
$('scaleLink').onclick=()=>{state.showBall=true;state.storage=false};
$('useBall').onclick=()=>{state.mode='coupled';state.plot='replay';cam='auto'};
$('addOn').onchange=e=>{state.addOn=e.target.checked;inspect()};
$('ring').onchange=e=>{state.ring=e.target.checked;inspect()};
$('replay').onclick=()=>{
 state.view='dial';state.addOn=true;
 rememberEquipment();inspect(true,true);
};
const inputs={speed:['Speed',[4,8,13],' m/s'],pitch:['Entry pitch',[-6,0,6],'°'],yaw:['Yaw',[0,30,55],'°'],spin:['Spin ratio',[-.5,0,1],''],pressure:['Ball pressure',[2,2.75,3.5],' kPa'],gap:['Gap at rim',[0,8,20,40],' mm']};
for(const [key,[label,vals,unit]] of Object.entries(inputs)){
 const el=document.createElement('label');el.textContent=label;
 const s=document.createElement('select');s.id='input-'+key;
 vals.forEach(v=>s.add(new Option((['pitch','spin'].includes(key)&&v>0?'+':'')+v+unit,v)));
 s.onchange=()=>{state[key]=Number(s.value);calculate()};
 el.append(s);$('selectors').append(el)
}
function config(preset){
 Object.assign(state,samples[preset]);setAngle(preset==='edge'?32:preset==='fast'?22:17);
}
buttons('preset',config);
for(const name of ['mode','trial','base'])buttons(name,v=>{
 state[name]=v;cam='auto';
 if(name==='mode'&&v==='sweep'&&!angles.includes(state.angle))setAngle(17);
 else calculate()
});
function chooseContact(changes){
 const f=Number($('time').value);
 Object.assign(state,changes);
 calculate();
 $('time').value=f;
 draw();
}
buttons('skin',v=>chooseContact({pips:v==='pips'}));
$('grip').onchange=e=>chooseContact({grip:Number(e.target.value)});
$('spinRatio').onchange=e=>chooseContact({spinRatio:e.target.value==='auto'?undefined:Number(e.target.value)});
function seekForce(t){
 stop();$('time').value=maxTime*film.cursor(t);draw();
}
buttons('side',v=>{state.side=v;toggle('side',v);displayForces(state,film,seekForce);setupContactView(state,film,seekForce);draw()});
function syncView(){
 const three=state.plot==='replay'&&!failed;
 if(!three)cam='auto';
 if(!three&&state.plot==='replay')state.plot='height';
 $('arena').hidden=!three;$('field').hidden=three;
 toggle('plot',state.plot);toggle('cam',cam);
 $('simHint').textContent=(three?'Drag to orbit. Pinch or scroll to zoom. ':failed?'3D is unavailable here. ':'')+(state.mode==='coupled'?'Estimated forces. Both shots include the original rim. The lip assumes a secure attachment.':'Earlier model. Net impact is illustrative and the bare path clears the rim freely.');
 if(three&&film&&court)court.show(state,film,getTime(),cam);
 draw()
}
buttons('plot',v=>{state.plot=v;syncView()});
buttons('cam',v=>{
 cam=v;toggle('cam',v);
 if(cam==='rim'&&film)jump('lip');
 if(cam==='forces'&&film?.at)seekForce(shot[state.side].peakAt.feet);
 court?.reset(cam);
});
$('homeShot').onclick=()=>{cam='auto';toggle('cam',cam);court?.reset(cam)};
buttons('boundary',v=>{state.radius=v==='irf'?OUTER_FT:Number($('radius').value);calculate()});
$('radius').oninput=e=>{state.radius=Number(e.target.value);calculate()};
$('drag').onchange=e=>{state.drag=e.target.checked;calculate()};
$('reset').onclick=()=>{state.radius=OUTER_FT;state.magnus=.5;state.drag=true;state.plot='replay';cam='auto';state.base='hard';state.trial='roll';state.side='lip';state.spinRatio=undefined;state.grip=1;state.pips=true;$('speed').value='slow';config('roll')};
function previewRoll(){
 if(!sim||!film)return;
 if(!court&&!failed){startPending=true;return}
 startPending=false;
 stop();cam='auto';toggle('cam',cam);court?.reset(cam);
 $('time').value=reduced.matches?maxTime*.48:0;
 draw();
 if(!reduced.matches)$('play').click();
}
function stop(){
 cancelAnimationFrame(playback);playback=0;$('play').textContent='Play roll'
}
function draw(){
 if(!sim||!film)return;
 const now=getTime();
 if(cam==='rim'&&state.plot==='replay'&&(now<film.enter-.01||now>film.leave+.012)){
   cam='auto';toggle('cam',cam);court?.reset(cam);
 }
 $('timer').textContent=fmt(now-film.begin,3)+' s';
 $('phase').textContent=film.phase(now,state.side==='lip');
 if(film.at){drawForces(film,now,state.side);updateContactView(now,cam)}
 if(state.plot==='replay')court?.seek(now,state.side);
 else plot($('field'),state,film.paths,now)
}
function jump(key){
 if(!film)return;
 stop();
 let f=key==='net'?.25:key==='lip'?.50:1;
 if(film.at){
   const r=shot[state.side];
   const surface=r.stages[key];
   if(surface)f=film.cursor(stageTime(key,r)||r.peakAt.rim||film.enter);
 }
 if(cam==='rim'&&key!=='lip'&&key!=='rim'){cam='auto';toggle('cam',cam);court?.reset(cam)}
 $('time').value=f*maxTime;draw()
}
buttons('jump',jump);
$('time').oninput=()=>{stop();draw()};
$('play').onclick=()=>{
 if(!film)return;
 if(playback){stop();return}
 if(Number($('time').value)>=maxTime)$('time').value=0;
 if(cam==='rim'&&state.plot==='replay'){
   $('time').value=0;cam='auto';toggle('cam',cam);court?.reset(cam);
 }
 let start=performance.now(),fraction=+$('time').value/maxTime;
 $('play').textContent='Pause';draw();
 function tick(t){
   const elapsed=Math.max(t-start,0)/1000;start=t;
   const speed=$('speed').value;
   fraction=speed==='slow'?fraction+elapsed/5.6:film.cursor(film.time(fraction)+elapsed*Number(speed));
   $('time').value=Math.min(maxTime,maxTime*fraction);draw();
   if(fraction>=1)stop();else playback=requestAnimationFrame(tick)
 }
 playback=requestAnimationFrame(tick)
};
new ResizeObserver(draw).observe($('field'));
function calculate(){
 equipmentLinks();
 stop();$('time').value=cam==='rim'?maxTime*.5:maxTime;
 for(const k in inputs)$('input-'+k).value=state[k];
 toggle('preset',Object.keys(samples).find(key=>Object.entries(samples[key]).every(([k,v])=>v===state[k])&&(key!=='edge'||state.angle===32)));
 const official=state.radius===OUTER_FT;
 toggle('boundary',official?'irf':'custom');
 $('radius').hidden=official;
 $('feet').textContent=radiusLabel(state.radius);$('drag').checked=state.drag;
 const coupled=state.mode==='coupled';
 const virtual=!angles.includes(state.angle);
 $('virtual').hidden=!virtual;
 $('trialAngle').value=Math.min(17,state.angle);
 $('trialAngle').setAttribute('aria-valuetext',state.angle<=17?state.angle+' degrees':'Choose a test angle');
 $('lift').value=String(state.magnus);$('lift').disabled=!state.drag;
 const tested=virtual?[...angles,state.angle].sort((a,b)=>a-b):angles;
 const spec=balls[state.ballId||state.host];
 $('inspectBall').textContent=spec.name+' · Ø '+(+spec.diameter.toFixed(2))+' mm ↗';
 $('inspectBall').href='#balls';
 document.querySelector('[data-cam=forces]').hidden=!coupled;
 document.querySelector('[data-jump=rim]').hidden=!coupled;
 if(!coupled&&cam==='forces')cam='auto';
 for(const k of ['mode','base','trial','side'])toggle(k,state[k]);
 toggle('set',state.host);
 $('physics').hidden=$('loadDetail').hidden=!coupled;
 $('sweepControls').hidden=$('reading').hidden=coupled;
 if(!coupled)for(const btn of $all('[data-jump]'))btn.disabled=false;
 if(!coupled&&!data){film=null;syncView();loadArchive();return}
 rows=coupled?compare(state,tested):angles.map(angle=>project(data,{...state,angle}));
 shot=rows[tested.indexOf(state.angle)];
 film=coupled?impactFilm(shot):makeReplay(data,shot,state,spinData);
 $('liveGrip').hidden=$('contactZoom').hidden=true;
 if(coupled){
   toggle('skin',state.pips?'pips':'smooth');
   $('grip').value=String(state.grip);$('spinRatio').value=String(state.spinRatio??'auto');
   $('spinRatio').options[0].textContent='Preset ('+trials[state.trial].spin+')';
   displayForces(state,film,seekForce);setupContactView(state,film,seekForce);
 }
 const {ramp,free,hit,seam,large}=shot;
 document.querySelector('[data-jump="lip"]').textContent=coupled?'Lip':hit?'Lip contact':'Rim pass';
 const call=judge(ramp.range);
 $('inout').textContent=call.status;$('inout').classList.toggle('out',call.out);
 $('warn').textContent=[!hit?(coupled?'The ball clears the lip. Added mass can still change the rebound.':'Ball misses the ramp. Both paths coincide.'):'',seam?'Contact may span a seam.':'',large?'Large compression makes this case less reliable.':''].filter(Boolean).join(' ');
 $('warn').hidden=!$('warn').textContent;
 const delta=ramp.apex-free.apex;
 $('rollSummary').innerHTML='<div class="rollEffect"><strong>'+(!hit?'No lip contact':Math.abs(delta)<.005?'Similar peak height':fmt(Math.abs(delta)*12,1)+' in '+(delta>0?'higher':'lower'))+'</strong><span>'+(!hit?'The ball missed the lip.':'Peak height after the rebound')+'</span></div>'+
   '<table aria-label="Height and landing from center"><thead><tr><th>Rim</th><th>Peak</th><th>Landing</th></tr></thead><tbody>'+
   [[free,'No lip'],[ramp,'With lip']].map(([r,label])=>'<tr><th scope="row">'+label+'</th><td>'+ft(r.apex)+'</td><td>'+ft(r.range)+'</td></tr>').join('')+'</tbody></table>'+
   '<p class="landingNote">With lip · '+call.status+' · '+call.margin+'</p>';
 $('comparison').innerHTML=[free,...rows.map(v=>v.ramp)].map((r,i)=>{
  const tag=i?'button':'div',a=tested[i-1],verdict=judge(r.range);
  return '<'+tag+(i?' data-cmp="'+a+'" aria-pressed="'+(a===state.angle)+'"':'')+'><span>'+(i?a+'° lip':'No lip')+'</span><b>'+ft(r.range)+'</b><em class="'+(verdict.out?'out':'')+'">'+verdict.margin+'</em></'+tag+'>'
 }).join('');
 buttons('cmp',a=>{setAngle(a);$('flightView').scrollIntoView({block:'center'})});
 if(coupled){syncView();return}
 const no=project(data,{...state,drag:!state.drag});
 $('scenario').textContent=(hit?'At '+state.angle+'°, the ball leaves the ramp at '+fmt(shot.exitSpeed,2)+' m/s and '+fmt(shot.exitPitch)+'°. Peak contact force is '+fmt(shot.force)+' N. Slip stays below 0.1 m/s for '+fmt(shot.rollPct)+'% of loaded contact. ':'The ball clears the ramp. ')+
 'With drag '+(state.drag?'off':'on')+', the same shot lands '+ft(no.ramp.range)+' from center. '+(call.out!==judge(no.ramp.range).out?'This changes the in/out call. ':'')+
 'A spin ratio of +1 represents rolling speed at entry. The gap is measured from the nominal rim plane.';
 syncView()
}
function route(){
 cancelTour();
 const params=new URLSearchParams(location.search);
 const host=params.get('set'),ballId=params.get('ballId');
 if(['P','T'].includes(host))state.host=host;
 state.ballId=['P','T'].includes(ballId)?ballId:undefined;
 const selected=/^#flight\/angle\/([PT])\/(6|10|14)\/(-0\.5|0|0\.5|1)\/([0-9]|1[0-7])\/(0|0\.5|1)$/.exec(location.hash);
 if(selected){
   const [,host,vx,ratio,deg,lift]=selected;
   Object.assign(state,{host,trial:({6:'six',10:'ten',14:'line'})[vx],angle:+deg,spinRatio:+ratio,
     magnus:+lift,mode:'coupled',plot:'replay',base:'hard',drag:true,side:'lip',radius:OUTER_FT,grip:1,pips:true});
   cam='auto';
 }
 const boundary=location.hash==='#flight/boundary';
 sim=!!selected||boundary||['#flight','#flight/line','#flight/fast','#flight/grip'].includes(location.hash);
 if(location.hash==='#flight'){
   state.mode='coupled';state.plot='replay';cam='auto';state.side='lip';
 }
 if(!sim&&!angles.includes(state.angle))state.angle=17;
 if(location.hash==='#flight/grip'){
   Object.assign(state,{angle:17,plot:'replay',mode:'coupled',trial:'roll',base:'hard',side:'lip',grip:1,pips:true,spinRatio:0,drag:true,radius:OUTER_FT});
   cam='rim';
 }
 if(boundary||location.hash==='#flight/fast')Object.assign(state,{angle:boundary?17:22,plot:boundary?'court':'replay',radius:OUTER_FT,drag:true,mode:'coupled',trial:'line',magnus:.5,base:'hard',side:'lip',grip:1,pips:true,spinRatio:undefined});
 if(location.hash==='#flight/line')Object.assign(state,samples.edge,{angle:32,plot:'court',radius:OUTER_FT,drag:true,mode:'sweep'});
 if(location.hash==='#rim-titan')Object.assign(state,{host:'T',view:'profile'});
 if(location.hash==='#rim-premier')Object.assign(state,{host:'P',view:'profile'});
 const ballView=['#balls','#ball-atlas','#ball-premier'].includes(location.hash);
 if(ballView){
   state.view='ball';
   if(location.hash==='#ball-atlas'||location.hash==='#ball-premier'){
     state.ballId=location.hash==='#ball-atlas'?'T':'P';
     if(!['P','T'].includes(host))state.host=state.ballId;
     rememberEquipment();
   }
   state.mode='coupled';state.plot='replay';cam='auto';
 }else if(state.view==='ball'||location.hash==='#full')state.view='full';
 if(!location.hash||location.hash==='#model'){
   // Keep explicit equipment selections from a shared link or prior edits.
   if(!params.has('set')&&!params.has('ballId'))Object.assign(state,{host:'P',ballId:'T'});
   opening=!reduced.matches&&!failed;
   Object.assign(state,{view:opening?'dial':'full',storage:false,showBall:true,addOn:true});
 }
 if(['#dial','#inside','#back'].includes(location.hash))state.view=location.hash.slice(1);
 if(location.hash==='#exploded')Object.assign(state,{view:'explode',sep:1});
 if(location.hash==='#titan-rest')Object.assign(state,{host:'T',view:'full',showBall:true,storage:true});
 if(location.hash==='#premier-clamp')Object.assign(state,{host:'P',view:'clip'});
 if(location.hash==='#premier')Object.assign(state,{host:'P',view:'mount'});
 if(location.hash==='#titan-clamp')Object.assign(state,{host:'T',view:'clip'});
 if(location.hash==='#titan')Object.assign(state,{host:'T',view:'mount'});
 stop();
 for(const id of ['hardware','mechanism','modelView','modelNotes','reference'])$(id).hidden=sim;
 for(const id of ['flightView','inputs','flightNotes'])$(id).hidden=!sim;
 for(const id of ['ballNotes','ballPanel','ballLabel'])$(id).hidden=!ballView;
 for(const id of ['reference','mechanism','modelNotes'])$(id).hidden=ballView||sim;
 for(const id of ['views','lockTitle','locks','angles'])$(id).hidden=ballView;
 $('orbitHint').hidden=ballView;
 $('modelView').classList.toggle('ballView',ballView);
 $('modelBasis').hidden=sim;
 $('readouts').hidden=sim;
 $(sim?'rollAngle':'modelAngle').append($('angles'));
 const current=sim?'flight':'model';
 document.body.classList.toggle('rolling',sim);
 document.title=(sim?'Roll simulation':'3D model')+' · Roundnet Rim Lab';
 for(const k of ['model','ball','flight']){
   const tab=$(k+'Tab');
   if(k===current)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current')
 }
 $('heading').textContent=sim?'With and without the lip':ballView?'Ball detail':'Adjustable rim extension';
 $('subtitle').textContent=sim?'One ball, two paths. Watch where each lands.':ballView?'Rotate either ball to see its surface.':'Rotate the set or choose a part for a closer look.';
 $('swap').textContent=sim?'See how it fits →':'Watch the roll →';
 $('swap').href=sim?'#model':'#flight';
 toggle('a',state.angle);$('angleNow').textContent=state.angle+'°';
 startPending=false;
 if(sim){
   calculate();
   if(location.hash==='#flight/grip')jump('lip');
   else if(location.hash==='#flight')previewRoll();
 }else inspect()
}
for(const id of ['modelTab','flightTab'])$(id).addEventListener('click',e=>{
 if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&location.hash===$(id).hash){e.preventDefault();route()}
});
window.addEventListener('hashchange',route);route();
function loadArchive(){
return Promise.all(['shots.json','spin.json'].map(async name=>{
 const response=await fetch(name);
 if(!response.ok)throw Error(name);
 return response.json()
})).then(([d,spins])=>{
 data=d;spinData=spins;if(sim&&state.mode==='sweep')calculate()
}).catch(err=>{
 $('warn').hidden=false;$('warn').textContent='Flight data could not load. Refresh to retry.';$('loading').textContent='Flight data unavailable.';console.error(err)
});
}
window.mountModel().then(m=>{
 model=m;court=m.createCourt();$('ballFile').disabled=false;$('loading').hidden=true;$('fallback').hidden=true;
 if(sim){syncView();if(startPending)previewRoll()}else inspect()
}).catch(err=>{
 console.warn('3D view unavailable',err);
 cancelTour();failed=true;$('ballFile').hidden=true;$('resetcam').hidden=true;$('explodeControls').hidden=true;
 $('stage').querySelector('canvas')?.remove();$('fallback').hidden=false;
 document.querySelector('[data-plot="replay"]').disabled=true;
 document.querySelector('[data-view="full"]').disabled=true;
 if(state.view==='full')state.view='mount';
 if(sim){syncView();if(startPending)previewRoll()}else inspect()
});

$('lineLink').onclick=event=>{
 event.preventDefault();state.mode='sweep';state.drag=true;state.radius=OUTER_FT;state.plot='court';
 config('edge');$('flightView').scrollIntoView({block:'center'});
};
