const $=id=>document.getElementById(id);
const set=(id,v)=>$(id).textContent=v;
const q=new URLSearchParams(location.search);
let hand=q.get('mode')==='hand',host=q.get('set')==='T'?'T':'P',selected=null;
const fmt=(v,n=2)=>v==null?'—':Number(v).toFixed(n);
const signed=(x,n=1)=>(x>0?'+':'')+fmt(x,n);
const number=(t)=>t===''?null:Number.isFinite(+t)?+t:t;
const fmtDeg=row=>row?row.angle+'°':'—';
const measure=r=>fmt(r.range_m)+' m · '+fmt(r.range_m/.3048,1)+' ft';
const spinText=x=>x?(x>0?'+':'−')+Math.abs(x):'0';
async function data(name){
 const res=await fetch(name+'.csv');
 if(!res.ok)throw Error('Results unavailable');
 const [head,...rows]=(await res.text()).trim().split(/\r?\n/),keys=head.split(',');
 return rows.map(x=>Object.fromEntries(x.split(',').map((v,j)=>[keys[j],number(v)])));
}
let files;
function values(){return hand?[[4.3,6,8],[-.5,.5,1.5]]:[[6,10,14],[-.5,0,.5,1]]}
function init(){
 const [speeds,spins]=values();
 for(const [key,items] of [['speed',speeds],['spin',spins]]){
   $(key).replaceChildren(...items.map(n=>new Option((key==='spin'?spinText(n):n)+(key==='speed'||hand?' m/s':''),n)));
   $(key).value=hand?items[1]:items.at(-1);
 }
 set('speedLabel',hand?'Hand speed':'Outward speed');
 set('spinLabel',hand?'Brush speed':'Spin ratio');
 $('ballBox').hidden=!hand;$('airBox').hidden=hand;
 $('download').href=hand?'hand.csv':'controlled.csv';
 $('caption').textContent=hand?'Hand speed down the left. Columns show brush speed in m/s. Each material targets 85 g and uses the mid lift assumption.':'Outward speed down the left. Columns show spin ratio. Negative spin is backspin, positive spin is topspin.';
 document.querySelectorAll('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',hand===(el.dataset.mode==='hand')));
}
function render(reset=true){
 const v=+$('speed').value,s=+$('spin').value,ball=$('ball').value,lift=+$('air').value,buffer=+$('buffer').value;
 const prefix=hand||!lift?'':lift===1?'full_':'mid_';
 const inputs=hand?files[1].filter(r=>r.compound===ball):files[0];
 const all=inputs.map(r=>{
   const d={...r};
   if(prefix)for(const k of ['apex_m','range_m','gain_m','status','exit_mps','exit_deg','exit_rpm','entry_rpm','lip_peak_N'])d[k]=r[prefix+k];
   if(d.status==='in'&&d.range_m>8.5-buffer)d.status='buffer';
   return d;
 });
 function group(h,v,s){return all.filter(r=>r.host===h&&(hand?r.speed===v&&r.brush===s:r.vx===v&&r.spin===s))}
 const rank=rows=>rows.filter(r=>r.status==='in').sort((a,b)=>b.apex_m-a.apex_m);
 const [bare,...rows]=group(host,v,s),[best,next]=rank(rows);
 const [detent]=rank(rows.filter(r=>[12,17].includes(r.angle)));
 if(reset||selected===null)selected=best?.angle??17;
 const a=rows[selected];
 set('outsideLabel',buffer?'Out or in buffer':'Outside');
 const gap=next?1000*(best.apex_m-next.apex_m):null;
 document.querySelectorAll('[data-host]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.host===host));
 set('prompt',best?'Highest in bounds':'No qualifying hit');
 set('winner',fmtDeg(best));
 set('peak',best?fmt(best.apex_m,3)+' m':'—');
 set('gain',best?.gain_m!=null?signed(best.gain_m*100,2)+' cm':'—');
 const top=Math.ceil(Math.max(.3,bare.apex_m,...rows.map(r=>r.apex_m))*11)/10;
 const ticks=[0,.25,.5,.75,1].map(f=>'<div class="tick" style="bottom:'+f*100+'%"><span>'+fmt(f*top)+' m</span></div>').join('');
 const labels={in:'In bounds',out:'Outside',short:'Too short',miss:'Missed lip',invalid:'No net-first hit',buffer:'Inside buffer',bare:'Bare shot'};
 const desc=r=>r.angle+'° · '+(labels[r.status]||r.status)+' · '+fmt(r.apex_m,3)+' m peak';
 $('chart').innerHTML=ticks+(bare.apex_m?'<i style="bottom:'+100*bare.apex_m/top+'%"></i>':'')+rows.map(r=>
  '<button aria-label="'+desc(r)+'" title="'+desc(r)+'" data-angle="'+r.angle+'" aria-pressed="'+(selected===r.angle)+'" class="'+r.status+(r===best?' best':'')+'"><span style="height:'+Math.max(1,100*r.apex_m/top)+'%"></span><small>'+r.angle+'°</small></button>').join('');
 set('chosen',desc(a));set('chosen2',a.range_m!=null?'Landing '+measure(a)+' · '+fmt(a.exit_deg,1)+'° exit':'No landing');
 $('openShot').hidden=false;
 $('customBall').href='studio.html?set='+host;
 $('openShot').href=hand?'studio.html?set='+host+'&speed='+v+'&brush='+s+'&ball='+ball+'&angle='+a.angle:'./#flight/angle/'+[host,v,s,a.angle,lift].join('/');
 set('openShot',hand?'Watch strike ↗':'3D replay ↗');
 const side=hand?'Net entry '+fmt(a.entry_mps,2)+' m/s at '+fmt(a.entry_deg,1)+'° and '+fmt(a.entry_rpm,0)+' rpm.':'Starts at '+fmt(a.entry_rpm,0)+' rpm. The nominal downward speed at the net is 3 m/s.';
 set('detail',side+' '+(detent?'Highest of the two existing settings is '+detent.angle+'°.':'Neither existing setting qualifies.'));
 const text=[];
 if(!best)text.push(rows.every(r=>r.status==='miss')?'The ball clears the lip at every angle.':'No lip contact qualifies with these settings.');
 else{
   if(best.gain_m<=0)text.push('The bare shot reaches a higher peak than any qualifying lip angle.');
   if(next&&gap<(hand?13:5))text.push(fmtDeg(best)+' leads '+fmtDeg(next)+' by '+fmt(gap,2)+' mm in the model. Treat these as a close result.');
   if(hand&&best.angle!==17)text.push('The 17° lock gives up only '+fmt((best.apex_m-rows[17].apex_m)*1000,2)+' mm of peak height.');
   if(best.angle===17)text.push('17° is the upper end of this test.');
   if(![12,17].includes(best.angle))text.push('The winning angle is a design trial. Only 12° and 17° lock on this dial within the study range.');
   if(best.range_m>8)text.push('Only '+fmt(100*(8.5-best.range_m),0)+' cm remain to the outer line.');
   if(best.high_dent)text.push('Large shell distortion makes this result less certain.');
   if(best.graze)text.push('Very light contact makes this result sensitive.');
 }
 set('note',text.join(' ')||'The table compares lip hits with the same starting conditions.');
 const [speeds,spins]=values();
 $('grid9').innerHTML=['P','T'].map(h=>'<div><h3>'+(h==='P'?'Premier Spike':'Spikeball TITAN')+'</h3><div class="matrix" style="--n:'+spins.length+'"><b>m/s</b>'+spins.map(k=>'<b>'+spinText(k)+'</b>').join('')+speeds.map(u=>'<b>'+u+'</b>'+spins.map(k=>{
   const [winner]=rank(group(h,u,k));
   return '<button data-case="'+[h,u,k].join('/')+'" aria-pressed="'+(h===host&&u===v&&s===k)+'"><strong>'+fmtDeg(winner)+'</strong><span>'+(winner?fmt(winner.range_m)+' m':'No hit')+'</span></button>';
 }).join('')).join('')+'</div></div>').join('');
 const metrics=[['Angle',a.angle+'°'],['Peak',fmt(a.apex_m,3)+' m'],['Exit speed',fmt(a.exit_mps)+' m/s'],['Exit spin',fmt(a.exit_rpm,0)+' rpm'],['Lip load',fmt(a.lip_peak_N??a.lip_N,1)+' N'],['Outer margin',signed(8.5-a.range_m,2)+' m']];
 if(hand)metrics.push(['Wall',fmt(a.wall_mm)+' mm'],['Off hand',fmt(a.hand_exit_dent_mm,2)+' mm'],['At net',fmt(a.entry_dent_mm,2)+' mm'],['At release',fmt(a.exit_dent_mm,2)+' mm'],['Peak dent',fmt(a.dent_mm,1)+' mm'],['Peak pressure',fmt(a.pressure_kPa,1)+' kPa']);
 $('measures').innerHTML=metrics.map(([n,x])=>'<div><span>'+n+'</span><strong>'+x+'</strong></div>').join('');
 set('reading',hand?'The three transition values show the residual dent. The same release projected without spin lift lands at '+fmt(a.zero_range_m)+' m. With high lift it lands at '+fmt(a.full_range_m)+' m.':'At this angle, the drag-only calculation lands at '+fmt(a.range_m===null?null:inputs.find(x=>x.host===host&&x.vx===v&&x.spin===s&&x.angle===a.angle).range_m)+' m. The high lift calculation lands at '+fmt(a.full_range_m)+' m.');
 if(hand){
   set('sensitivity','17° led 48 of 54 hand-strike comparisons. It was the better of the two existing locks in all 54. At the three hand speeds, even the longest projection stayed under 6 m. A smaller time step reversed the 15° and 16° order in two close tests. Treat differences of a few millimeters as unresolved.');
 }else{
   const models=['','mid_','full_'],minHeight=r=>Math.min(...models.map(p=>r[p+'apex_m']));
   const safe=inputs.filter(r=>r.host===host&&r.vx===v&&r.spin===s&&r.angle!=='bare'&&models.every(p=>r[p+'status']==='in'&&r[p+'range_m']<=8.5-buffer));
   const [robust]=safe.sort((a,b)=>minHeight(b)-minHeight(a));
   const worst=robust?Math.max(...models.map(p=>robust[p+'range_m'])):null;
   set('sensitivity',robust?'If spin lift is uncertain, '+fmtDeg(robust)+' gives the highest minimum peak across all three air settings while meeting your limit in each. Its farthest landing is '+fmt(worst,3)+' m.':'No angle made lip contact and met this limit across all three air settings.');
 }
 const url=new URL(location.href);
 url.search=new URLSearchParams({mode:hand?'hand':'controlled',set:host,speed:v,spin:s,angle:a.angle,ball,lift,buffer}).toString();
 history.replaceState(null,'',url);
}
try{
 files=await Promise.all(['controlled','hand'].map(data));
 init();
 for(const [id,key] of [['speed','speed'],['spin','spin'],['ball','ball'],['air','lift'],['buffer','buffer']]){
   const el=$(id);
   if([...el.options].some(o=>o.value===q.get(key)))el.value=q.get(key);
   el.onchange=()=>render();
 }
 if(q.has('angle')&&Number.isInteger(+q.get('angle'))&&+q.get('angle')>=0&&+q.get('angle')<=17)selected=+q.get('angle');
 render(false);
 document.addEventListener('click',e=>{
   const el=e.target.closest('button');if(!el)return;
   if(el.dataset.mode){hand=el.dataset.mode==='hand';init();render()}
   if(el.dataset.host){host=el.dataset.host;render()}
   if(el.dataset.angle){selected=+el.dataset.angle;render(false);$('chart').querySelector('[aria-pressed=true]').focus({preventScroll:true})}
   if(el.dataset.case){
     const [h,v,b]=el.dataset.case.split('/');
     host=h;$('speed').value=v;$('spin').value=b;render();
     document.querySelector('.lab9').scrollIntoView({block:'start',behavior:'instant'});
   }
 });
}catch(e){set('chosen','Could not load the angle results. Refresh to try again.');console.error(e)}
