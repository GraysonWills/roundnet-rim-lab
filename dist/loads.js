import {run,trials} from './impact.js';
import {sample} from './replay.js';
const ft=.3048, $=id=>document.getElementById(id);
const sum=a=>a.reduce((x,y)=>x+y,0);
const fmt=x=>x.toFixed(1);
const parts=['net','rim','lip','floor'];
const names=['Ball on net','Ball on rim','Ball on lip','Ball on ground'];
const cache=new Map();
function path(r){
 const {landing:e}=r;
 const xyz=r.frames.filter(p=>p.t<e.time).map(({t,b})=>[t,b[0]/ft,b[1]/ft,(b[2]-r.R)/ft]);
 xyz.push([e.time,e.x/ft,e.y/ft,0]);
 return {path:xyz,time:e.time,x:e.x/ft,y:e.y/ft,range:e.range/ft,apex:r.apex/ft};
}
function frames(r){
 return r.frames.map(f=>[f.t,...f.b,f.spin,f.sag,...f.disp,...f.rot,...parts.map(k=>f.loads[k]),sum(f.reactions),...f.reactions,...f.shears,...[0,1,2].map(j=>-f.directions.net[j]-f.directions.rim[j]-f.directions.lip[j])]);
}
export function compare(state,angles){
 const {host,trial,base,drag,magnus=0,pips=true,grip=1,spinRatio=trials[trial].spin}=state;
 const ballId=state.ballId||host;
 const key=[host,ballId,trial,base,drag,magnus,pips,grip,spinRatio,...angles].join('.');
 if(!cache.has(key)){
   const options={host,ballId,trial,base,drag,magnus,pips,grip,spinRatio};
   const bare=run({...options,withLip:false});
   const free=path(bare);
   if(cache.size>=2)cache.delete(cache.keys().next().value);
   cache.set(key,angles.map(a=>{
     const lip=run({...options,angle:a});
     const hit=lip.peak.lip>0;
     return {ramp:path(lip),free,lip,bare,hit,seam:lip.nearEdge};
   }))
 }
 return cache.get(key);
}
export function impactFilm(shot){
 const {lip,bare}=shot;
 const withFrames=frames(lip),baseFrames=frames(bare);
 const enter=lip.events.lip??lip.events.rim??lip.last.net;
 const leave=lip.last.lip??Math.max(enter+.004,lip.last.rim||0);
 const end=Math.max(lip.bounce.t,bare.bounce.t);
 const middle=lip.events.net+(enter-lip.events.net)*.63;
 const knots=[[0,0],[.16,lip.events.net],[.30,middle],[.4,enter],[.6,leave]];
 const ground=[lip,bare].sort((a,b)=>a.landing.time-b.landing.time);
 if(ground[1].landing.time-ground[0].bounce.t>.01){
   knots.push([.75,ground[0].landing.time],[.80,ground[0].bounce.t],[.94,ground[1].landing.time]);
 }else knots.push([.91,ground[0].landing.time]);
 knots.push([1,end]);
 const inverse=knots.map(([x,y])=>[y,x]);
 const at=(t,lipSide=true)=>sample(lipSide?withFrames:baseFrames,t);
 const rotation=(t,side)=>at(t,side)[4];
 const phase=(t,withLip=true)=>{
   if(t>=end-1e-7)return 'Landed';
   const a=at(t,withLip);
   if(a[15]>.01)return 'Ground contact';
   if(a[14]>.01)return a[13]>.01?'Rim + lip':'Lip contact';
   if(a[13]>.01)return 'Rim contact';
   if(a[12]>.01)return 'Net contact';
   if(t<(withLip?lip:bare).events.net)return 'Approach';
   if(t>=(withLip?lip:bare).bounce.t)return 'Landed';
   return 'In flight'
 };
 return {at,rotation,phase,begin:0,enter,leave,end,time:x=>sample(knots,x)[1],cursor:t=>sample(inverse,t)[1],
  radius:lip.R*1000,rim:203.2,heading:0,paths:shot};
}

let panels=[];
export function displayForces(state,film,seek){
 const {lip,bare}=film.paths, r=state.side==='lip'?lip:bare;
 const shot=trials[state.trial], label=state.host==='P'?'Premier Spike':'Spikeball TITAN';
 $('shotSpec').textContent=label+' · '+(r.ballId==='P'?'Big Ball':'Atlas')+' · '+fmt(shot.vx)+' m/s outward and '+(-shot.vz)+' m/s downward at the nominal strike, '+Math.round(shot.x*100)+' cm from center. Spin ratio '+r.spinRatio+'. The two runs use the same ball and strike.';
 $('impactRead').textContent='Peak sag with the lip is '+fmt(lip.peak.deflect*1000)+' mm. '+(lip.peak.lip?'Slip is below 0.1 m/s for '+fmt(100*lip.rolling)+'% of the loaded lip contact. ':'The ball clears the lip on this shot. ')+
   'The highest combined vertical reaction is '+fmt(bare.peak.feet)+' N without the lip and '+fmt(lip.peak.feet)+' N with it. '+(r.minFoot===0?'At least one support unloads during the selected run. ':'')+
   'Foot numbers run counterclockwise as seen from above, starting with the first foot counterclockwise from the lip.';
 const items=[...parts.map((k,i)=>[names[i],r.peak[k],r.peakAt[k]]),['Five feet combined',r.peak.feet,r.peakAt.feet],
   ...r.peak.peakEach.map((v,j)=>['Foot '+(j+1)+' · '+(Math.round(Math.atan2(r.feet[j][1],r.feet[j][0])*180/Math.PI+360)%360)+'°',v,r.peakAt.each[j]])];
 panels=[];
 for(const [id,group,offset] of [['partsLoad','Contact',0],['groundLoad','Ground support',5]]){
   const box=$(id),batch=items.slice(offset,offset+5),max=Math.max(...batch.map(v=>v[1]));
   box.innerHTML='<div class="forceHead"><b>'+group+'</b><span>Now</span><span>Peak</span></div>';
   for(const [name,peak,t] of batch){
     const button=document.createElement('button');
     button.className='forceRow';button.disabled=peak<=0;
     button.innerHTML='<span>'+name+'</span><output></output><b>'+fmt(peak)+' N</b><i style="--max:'+100*peak/max+'%"></i>';
     button.onclick=()=>seek(t);button.title='Jump to '+name.toLowerCase()+' peak';
     box.append(button);panels.push({el:button.querySelector('output'),bar:button.querySelector('i'),max});
   }
 }
 $('exportLoads').onclick=()=>{
   const contactCols=parts.flatMap(k=>['pips','tip_fraction','mu','slip_m_s','shear_N','normal_N'].map(n=>k+'_'+n));
   const data=['t_s,center_x_m,center_y_m,center_z_m,net_sag_mm,frame_x_mm,frame_y_mm,frame_z_mm,rot_x_rad,rot_y_rad,rot_z_rad,'+parts.flatMap(k=>['x','y','z'].map(axis=>'on_ball_'+k+'_'+axis+'_N')).join(',')+','+
     r.feet.flatMap((_,j)=>['x','y','z'].map(axis=>'foot'+(j+1)+'_'+axis+'_N')).join(',')+',spin_rpm,rotation_rad,'+contactCols.join(',')];
   for(const f of r.frames)data.push([f.t,...f.b,f.sag*1000,...f.disp.map(s=>s*1000),...f.rot,...parts.flatMap(k=>f.directions[k]),...f.reactions.flatMap((N,j)=>[f.shears[2*j],f.shears[2*j+1],N]),f.rpm,f.spin,...parts.flatMap(k=>{const v=f.detail[k];return v?[v.count,v.share,v.mu,v.speed,v.friction,v.fn]:[0,0,0,0,0,0]})].map(n=>n.toFixed(8)).join(','));
   const url=URL.createObjectURL(new Blob([data.join('\n')],{type:'text/csv'}));
   const a=document.createElement('a');a.href=url;a.download=['simulated',state.host,r.ballId,state.side,state.angle,state.trial,state.base,r.pips?'pips':'smooth','grip'+r.grip,'spin'+r.spinRatio,'lift'+state.magnus,state.drag?'drag':'vacuum'].join('-')+'.csv';
   a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
 };
}
export function drawForces(film,now,side){
 const values=film.at(now,side==='lip');
 panels.forEach(({el,bar,max},i)=>{el.textContent=fmt(values[12+i])+' N';bar.style.setProperty('--now',100*values[12+i]/max+'%')});
 const foot=values[16], contact=values.slice(12,16);
 $('forceStats').textContent=(side==='lip'?'With lip':'No lip')+' · '+fmt(foot)+' N at feet · '+fmt(values[5]*1000)+' mm sag';
}
