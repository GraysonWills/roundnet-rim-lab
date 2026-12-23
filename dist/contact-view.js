import {run} from './impact.js';
import {layout,patch} from './grip.js';
const $=id=>document.getElementById(id);
const fmt=(n,d=1)=>n.toFixed(d);
const signed=(v,d=0)=>(v>=.5*10**(-d)?'+':'')+fmt(Math.abs(v)<.5*10**(-d)?0:v,d);
const names={net:'Net',rim:'Rim',lip:'Lip',floor:'Ground'};
const alternatives=new WeakMap();
let current,buttons=[],dataFrames=[],focus='',label='';
function sampleFrame(frames,t){
 let i=0,j=frames.length-1;
 while(j-i>1){
   const m=(i+j)>>1;
   if(frames[m].t<t)i=m;else j=m;
 }
 return t-frames[i].t<frames[j].t-t?frames[i]:frames[j];
}
function compareSurface(state,active){
 let other=alternatives.get(active);
 if(!other){
   const {host,base,angle,trial,grip,drag}=state;
   other=run({host,ballId:active.ballId,base,trial,grip,angle,drag,magnus:state.magnus,spinRatio:active.spinRatio,withLip:state.side==='lip',pips:!active.pips,record:false});
   alternatives.set(active,other);
 }
 const [withPips,smooth]=active.pips?[active,other]:[other,active];
 const values=r=>[fmt(r.exit.rpm,0),fmt(r.exit.speed,2),fmt(r.exit.angle)+'°',r.stages.lip.duration?fmt(r.stages.lip.nearFraction*100)+'%':'—',fmt(r.landing.range/.3048,2)+' ft'];
 $('surfaceRows').innerHTML=[withPips,smooth].map(r=>'<tr class="'+(active===r?'chosen':'')+'"><th scope="row">'+(r.pips?'Raised':'Smooth')+'</th>'+values(r).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('');
 $('difference').textContent='Raised minus smooth for '+(state.side==='lip'?state.angle+'°':'the bare rim')+' · '+signed(withPips.exit.rpm-smooth.exit.rpm,1)+' rpm at release · '+signed((withPips.landing.range-smooth.landing.range)*100,1)+' cm at first landing.';
}
export function stageTime(k,r){
 focus=k;
 return r.stages[k].peakTime||r.peakAt[k];
}
export function setupContactView(state,film,seek){
 const r=film.paths[state.side];
 label=state.side==='lip'?'Gold':'Blue';
 current=r;focus='';dataFrames=r.frames;
 compareSurface(state,r);
 $('stageLabel').textContent=(state.side==='lip'?'With lip':'No lip')+' · '+(r.pips?'Raised pips':'Smooth surface')+' · '+fmt(r.incomingRpm,0)+' rpm in';
 for(const k of ['net','rim','lip']){
   const jump=document.querySelector('[data-jump='+k+']');
   jump.disabled=!current.stages[k].duration;
   jump.title=jump.disabled?'No contact with this surface':'Jump to '+names[k].toLowerCase()+' contact';
 }
 const panel=$('stageCards');
 panel.replaceChildren();
 buttons=['net','rim','lip'].map(k=>{
   const st=r.stages[k],b=document.createElement('button');
   panel.append(b);
   b.disabled=!st.duration;
   b.dataset.stage=k;
   b.innerHTML='<strong>'+names[k]+'</strong>'+(st.duration?
    '<b>'+signed(st.deltaRpm)+' rpm</b><span>'+fmt(1000*st.duration)+' ms loaded</span><span>'+fmt(st.nearFraction*100,0)+'% low slip</span><span>'+st.maxPips+' peak pips</span>':
    '<b>—</b><span>'+(k==='lip'&&state.side==='bare'?'Removed':'No contact')+'</span>');
   b.onclick=()=>seek(stageTime(k,r));
   return b;
 });
 $('release').textContent=fmt(r.exit.rpm,0)+' rpm · '+fmt(r.exit.speed,2)+' m/s at '+fmt(r.exit.angle)+'°';
 $('release').onclick=()=>{focus='';seek(r.exit.time+.0003)};
}
function dots(canvas,f,k,entry){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);
 const plot=entry&&current.pips?patch(layout(current.ballId),current.host,k,entry.n,f.spin,entry.indent,entry.cx,entry.cy,true):null;
 const scale=w/100;
 ctx.save();ctx.translate(w/2,h/2);
 ctx.strokeStyle='#43606a';ctx.lineWidth=1;
 for(const r of [10,20,30,40]){ctx.beginPath();ctx.arc(0,0,scale*r,0,Math.PI*2);ctx.stroke()}
 ctx.fillStyle='#91afba';ctx.fillRect(-w/2,0,w,1);ctx.fillRect(0,-h/2,1,h);
 if(plot?.count){
   const d=plot.dots;
   let high=0;
   for(let i=2;i<d.length;i+=3)high=Math.max(high,d[i]);
   for(let i=0;i<d.length;i+=3){
     const a=d[i+2]/high;
     ctx.globalAlpha=.38+.62*a;
     ctx.fillStyle=a>.67?'#ffbd4e':'#69e1ce';
     ctx.beginPath();ctx.arc(d[i]*scale,-d[i+1]*scale,.74*scale,0,Math.PI*2);ctx.fill();
   }
 }else{
   ctx.fillStyle='#e6f4f6';ctx.font='600 24px system-ui';ctx.textAlign='center';
   ctx.fillText(!current.pips?'Smooth surface':entry?'Between pips':'No contact',0,8);
 }
 ctx.restore();
}
export function updateContactView(now,camera){
 const f=sampleFrame(dataFrames,now),d=f.detail;
 const key=d[focus]?focus:['lip','rim','net','floor'].find(k=>d[k]);
 const e=d[key];
 buttons.forEach(b=>b.classList.toggle('isNow',b.dataset.stage===key));
 const live=$('liveGrip');
 live.hidden=camera==='forces'||!e;
 if(e)live.textContent=label+' · '+names[key]+' · '+fmt(f.rpm,0)+' rpm · '+fmt(e.speed,2)+' m/s slip';
 $('patchNow').textContent=(key?names[key]:'Free')+' · '+fmt(f.rpm,0)+' rpm';
 $('patchLoad').textContent=e?e.count+' pips · '+fmt(e.friction,2)+' N shear':'No surface load';
 $('patchSlip').textContent=e?'Slip '+fmt(e.speed,2)+' m/s · μ '+fmt(e.mu,3):'Choose a contact or play the shot';
 dots($('patch'),f,key,e);
 const inset=$('contactZoom');
 inset.hidden=live.hidden||!current.pips;
 if(!inset.hidden){
   const cv=$('pipInset'),ctx=cv.getContext('2d');
   ctx.clearRect(0,0,cv.width,cv.height);
   ctx.drawImage($('patch'),0,0,cv.width,cv.height);
   $('insetCount').textContent=e.count+' pips';
 }
}
