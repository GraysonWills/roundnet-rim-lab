import {names,stances} from './dist/approach.js';
import {rank,alternatives} from './dist/compare.js';
const $=id=>document.getElementById(id);
const status=text=>$('searchStatus').textContent=text;
const signed=n=>(n>0?'+':'')+n.toFixed(1);
const url='https://github.com/GraysonWills/roundnet-rim-lab/blob/main/COMPARISONS.md';
export function comparePanel(apply){
 const button=$('compare'),body=$('trialResults');
 let token=0,workers=[],state,preload;
 const goal=$('rankBy');
 goal.onchange=$('respectRefs').onchange=()=>{if(state)draw(state)};
 function checkedRows(trials,ref){
   const rows=ref?.sets?.[trials[0].set+(trials[0].ballId||trials[0].set)+trials[0].hand+'-'+trials[0].serve];
   if(ref?.version!==COMPARISON_VERSION||trials.length!==rows?.length)return;
   return rows.every(({c,index})=>{
     const want=trials[index];
     return want&&Object.keys(c).every(key=>c[key]===(key==='ballId'?want.ballId||want.set:want[key]));
   })?rows.map((row,i)=>({...row,c:trials[i]})):null;
 }
 function stop(){
   token++;
   workers.forEach(w=>w.terminate());workers=[];
   button.textContent='Compare swings';
 }
 function clear(){
   stop();state=null;body.replaceChildren();status('');
 }
 function sync(c,replay){
   if(!replay){clear();goal.value='balance'}
   $('goalCopy').textContent=c.serve==='drop'?'Look for a short, low landing with a clean net contact.':
     c.serve==='push'?'Look for a direct return with pace, a low peak and little spin.':
     'Look for spin in the intended direction, more turn off the net and a low return. '+(c.serve==='dooley'?'Keep the same-side plant and vary the brush and aim.':'Compare five stances and small changes to the brush and aim.');
   if(state)draw(state);
 }
 function draw({rows}){
   const accepted=rank(rows,goal.value);
   const valid=$('respectRefs').checked?accepted.filter(({result:r})=>Math.max(r.load,r.rangeRatio)<=1):accepted;
   const best=valid[0];
   const list=valid.concat(rows.filter(x=>x.result.reasons.length));
   status(valid.length+' of '+rows.length+' matched. '+(best?'Select any match to replay.':'No match for these settings.'));
   body.replaceChildren();
   if(best){
     const {c,result:r}=best;
     const note=document.createElement('p');
     note.textContent=names[c.serve]+' · '+stances[c.stance]+'. This trial uses '+Math.round(r.lean)+'° of forward lean and '+Math.round(r.elbow)+'° of elbow bend. The return turns '+signed(r.exit.turn)+'° and lands '+r.exit.range.toFixed(2)+' m from center.';
     body.append(note);
     if(r.load>1||r.rangeRatio>1){
       const warn=document.createElement('p');warn.className='costFlag';
       warn.textContent='This trial exceeds the '+(r.load>1&&r.rangeRatio>1?'movement and moment':r.load>1?'moment':'movement')+' reference. It may be unrealistic for this player.';
       body.append(warn);
     }
   }
   for(const row of list){
     const {result:r,c}=row;
     const b=document.createElement('button');b.className='trial';
     b.setAttribute('aria-pressed',String(state.active===row.index));
     const name=document.createElement('b');name.textContent=stances[c.stance]+' · '+c.trial;b.append(name);
     const desc=document.createElement('span');
     desc.textContent=r.reasons.length?r.reasons.join(' · '):
       Math.round(r.spin)+' rpm · '+signed(r.exit.turn)+'° turn · '+r.exit.peak.toFixed(2)+' m peak · '+r.exit.range.toFixed(2)+' m out';
     b.append(desc);
     if(!r.reasons.length){
       const load=document.createElement('span');
       load.textContent=Math.round(r.load*100)+'% moment · '+Math.round(r.rangeRatio*100)+'% range · '+r.exit.speed.toFixed(1)+' m/s out';
       b.append(load);
     }
     b.disabled=!!r.reasons.length;
     b.onclick=()=>{state.active=row.index;const {trial,...setup}=c;apply(setup,true);
       $('serveScene').scrollIntoView({block:'center',behavior:'instant'})};
     body.append(b);
   }
   const guide=document.createElement('a');guide.href=url;guide.textContent='Ranking and limits ↗';body.append(guide);
 }
 async function start(c){
   if(workers.length||button.textContent==='Stop comparison'){clear();return}
   clear();
   const id=token,trials=alternatives(c),rows=[];
   let next=0;
   button.textContent='Stop comparison';
   const progress=()=>status('Testing '+names[c.serve].toLowerCase()+' · '+rows.length+' of '+trials.length);
   progress();
   if(c.hand==='R'&&c.angle===17&&c.lipOn){
     try{
       preload??=fetch('comparisons.json?v='+COMPARISON_VERSION,{signal:AbortSignal.timeout(3500)}).then(res=>res.json());
       const ref=checkedRows(trials,await preload);
       if(id!==token)return;
       if(ref){stop();state={rows:ref};draw(state);return}
     }catch{preload=null}
   }
   if(id!==token)return;
   function run(w){
     if(id!==token||next>=trials.length)return;
     const index=next++,trial=trials[index];
     w.onmessage=({data})=>{
       if(id!==token)return;
       rows.push({c:trial,index,result:data});progress();
       if(rows.length===trials.length){
         stop();rows.sort((a,b)=>a.index-b.index);state={rows};draw(state);
       }else run(w);
     };
     w.onerror=()=>{if(id===token){stop();status('The comparison could not load. Reload this page and try again.')}};
     w.postMessage(trial);
   }
   for(let i=0;i<(navigator.hardwareConcurrency>=4?2:1);i++){
     const w=new Worker('compare-worker.js',{type:'module'});workers.push(w);run(w);
   }
 }
 return {sync,start};
}
