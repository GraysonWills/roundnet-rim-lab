import {analyzeLoads} from './dist/body-loads.js';
import {build,profile,stances,lead,direction} from './dist/approach.js';
import {assess} from './dist/movement.js';
const $=id=>document.getElementById(id);
const f=(n,d=0)=>Number.isFinite(n)?n.toFixed(d):'—';
const signed=(n,d=0)=>(n>0?'+':'')+f(n,d);
export function slider(root,id,text,min,max,unit,onchange){
 const row=document.createElement('label');row.className='slider bioRange';
 row.innerHTML='<span>'+text+'<output id="number-'+id+'" for="'+id+'"></output></span><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="1">';
 $(root).append(row);
 const el=$(id);
 el.oninput=()=>$('number-'+id).textContent=el.value+unit;
 el.onchange=()=>onchange(id,+el.value);
}
export function playerInputs(onchange,includeHeight=true){
 const fields=Object.entries(build).filter(([key])=>includeHeight||key!=='height');
 for(const [id,[name,lo,hi,,unit]] of fields)slider('bodyInputs',id,name,lo,hi,unit,onchange);
 $('stance').replaceChildren(...Object.entries(stances).map(([value,name])=>new Option(name,value)));
 $('stance').onchange=()=>onchange('stance',$('stance').value);
 return (s)=>{
   for(const [id,[,,,value]] of fields){$(id).value=s[id]??value;$(id).oninput()}
   const fixed=s.serve==='dooley'||s.style==='roll'||s.serveKind==='dooley';
   $('stance').disabled=fixed;$('stance').value=fixed?'same':s.stance||'classic';
 };
}
function table(cols,rows){
 return '<div class="bioTable"><table><thead><tr>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(([label,...rest])=>'<tr><th scope="row">'+label+'</th>'+rest.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const degrees=n=>f(n)+'°';
const cues={
 cut:'The upper palm meets the ball first. The hand sweeps up and across, rolling the contact toward the index and middle fingers.',
 reverse:'The elbow takes a lower path. The palm turns the other way and the ring and little fingers finish the reverse brush.',
 dooley:'The hitting side steps forward. The trunk bends toward that hip and the hand wraps up the side of the ball. Compare the landing with the incoming angle.',
 drop:'The toss stays familiar. A shorter forward stroke and less sideways sweep let the ball fall sooner.',
 push:'The forearm carries the palm through the center of the ball. Less tangential motion keeps the spin down.'
};
export function bodyReport(s,r,k,jump,focus){
 const root=$('bodyReport');
 const shown=new Set(Array.from(root.querySelectorAll('details[open]'),el=>el.dataset.section));
 root.replaceChildren();
 const details=(title,content)=>{
   const el=document.createElement('details');
   el.open=shown.has(title);el.dataset.section=title;
   el.innerHTML='<summary>'+title+'</summary>'+content;root.append(el);return el;
 };
 const p=k.at(r.strikeStart.time),arm=p[p.striking],a=analyzeLoads(s,r,k,profile(s)),d=direction(r);
 if(!a.joints.length){root.textContent=a.warnings.join(' ');return}
 const fit=assess(s,r);
 const foot=p.planted==='both'?'Both feet set':(p.planted==='right'?'Right':'Left')+' foot forward';
 const msg=[...new Set([...fit.warnings,...a.warnings])];
 if(a.demand>1)msg.push('The estimated joint moment exceeds the selected reference.');
 if(r.stats[2].peak||r.stats[3].peak)msg.push('This shot reaches the frame or lip. Try the net target for a serve comparison.');
 root.innerHTML='<p class="bioTitle">'+foot+' · '+p.striking+' hand</p>'+
  '<p>'+(cues[s.serveKind]||'Track the striking shoulder from preparation to follow-through.')+'</p>'+
  '<div class="bioStages"></div><p class="bioStep"></p>'+
  (msg.length?'<p class="bioWarning"></p>':'');
 if(msg.length)root.querySelector('.bioWarning').textContent=msg.join(' ');
 const peak=r.strikeStart.time+a.peakMs*.001;
 const stages=[
   ['Load',r.strikeStart.time-.12,'The support ankle, knee and hip share the bend. The soleus controls the shin while the quadriceps and gluteals help control the descent.'],
   ['Turn',r.strikeStart.time-.048,'The pelvis turns under the ribs. The obliques transmit the turn while the back extensors control forward lean. Watch the shoulder blade travel with the arm.'],
   ['Brush',peak,'The rotator cuff helps center the shoulder as the forearm rotates. The palm angle sets the direction of the push. Sliding and sticking at the pads change spin.'],
   ['Finish',r.handExit.time+.105,'After release the hand cannot add any more spin. Watch the trunk and elbow absorb the motion as the arm crosses or folds.']
 ];
 function stage(i,go){
   const [,t,caption]=stages[i],pose=k.at(t);
   root.querySelectorAll('.bioStages button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
   root.querySelector('.bioStep').textContent=caption+' Knee '+degrees(lead(pose).kneeAngle)+' · elbow '+degrees(pose[pose.striking].elbowAngle)+' · wrist '+degrees(pose.wristBend)+'.';
   if(go)jump(t);
 }
 stages.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>stage(i,true);root.querySelector('.bioStages').append(b)});
 stage(2,false);
 details('From the feet to the fingers',
  '<p>At first contact the trunk leans '+degrees(p.lean)+' forward and '+degrees(Math.abs(p.bank))+' sideways. The elbow bends '+degrees(arm.elbowAngle)+'. The palm faces '+degrees(Math.abs(r.q.yaw))+' across the court and '+degrees(Math.abs(r.q.pitch))+(r.q.pitch<0?' up':' down')+'.</p>'+
  '<p>Largest pelvis-to-ribs turn '+degrees(a.turnDeg)+' · maximum wrist bend during contact '+degrees(a.wristDeg)+'.</p>'+
  table(['Segment','Peak rate','From touch'],a.timing.map(t=>[t.name,f(t.speed)+'°/s',signed(t.ms,1)+' ms']))+
  '<p>Rates follow each segment’s direction. They omit rotation around its own axis. Negative times come before first touch. Fast changes near the contact animation can exaggerate these estimates.</p>'+
  (r.flight&&r.entry?'<p>The ball leaves the set '+f(d.pitch,1)+'° above horizontal. Its heading changes '+signed(d.turn,1)+'° from entry. It lands '+f(Math.abs(d.lateral),2)+' m '+(d.lateral<0?'right':'left')+' of the centerline from the server’s view.</p>':''));
 details('Joint forces, ground and spine',
  '<p>Ball on hand peaked at '+f(a.force)+' N over a '+f(a.contactMs,1)+' ms contact. The table shows net joint reactions and moments averaged as vectors over '+f(a.windowMs)+' ms. These estimates include the moving segments and the ball.</p>'+
  table(['Joint','Net force','Net moment'],a.joints.map(j=>[j.name,f(j.force)+' N',f(j.moment,1)+' N·m']))+
  '<p>Combined ground reaction for both feet is '+f(a.ground.vertical)+' N upward and '+f(a.ground.horizontal)+' N horizontally. The implied horizontal-to-vertical ratio is '+(a.ground.vertical>0?f(a.ground.horizontal/a.ground.vertical,2):'unresolved')+'. Large ratios can indicate unrealistic braking or slip.</p>'+
  '<p>At the trunk base, the net axial component is '+f(Math.abs(a.spine.axial))+' N, shear '+f(a.spine.shear)+' N and twist '+f(Math.abs(a.spine.twist),1)+' N·m. The discs, facet joints, ligaments and co-contracting muscles share that load. Individual disc pressures remain unknown.</p>'+
  '<p>Estimated motion demand is '+f(a.range*100)+'% of your range reference. The largest moment uses '+f(a.demand*100)+'% of the selected reference. These ratios help compare poses only.</p>');
 const muscles=details('Muscle paths and stabilizers',
   '<p>Choose a region and tap a path to trace it on the player. Arrows point inward along the line of pull. Scrub to see the length change. The figures below show how each path lengthens (+) or shortens (−) from 120 ms before touch to peak contact. A lengthening muscle can still be active. Tendons and ligaments are included as geometric paths.</p><select aria-label="Region"></select><div class="pathReport"></div>');
 const select=muscles.querySelector('select');
 const groups=[...new Set(a.paths.map(row=>row.group))];
 select.replaceChildren(...groups.map(g=>new Option(g,g)));
 select.value=groups.includes('Hand')?'Hand':groups[0];
 select.onchange=()=>{muscles.querySelector('.pathReport').innerHTML=a.paths.filter(v=>v.group===select.value).map(v=>
   '<button type="button" class="pathLink"><strong>'+v.name+' ↗</strong> · '+v.role+'<br>'+f(v.length)+' mm path · '+signed(v.change,1)+' mm change · '+signed(v.rate)+' mm/s</button>').join('')+
   '<p>Anchor-to-anchor geometry cannot measure fiber tension, tendon strain or ligament forces.</p>';
   const paths=a.paths.filter(v=>v.group===select.value);
   muscles.querySelectorAll('button.pathLink').forEach((el,i)=>el.onclick=()=>{jump(peak);focus(paths[i])});
 };
 select.onchange();
 const flexion=a.joints[0].flexion;
 const routes=a.paths.filter(v=>v.axisArm!=null&&v.name.startsWith('Wrist'));
 const drives=routes.find(v=>v.axisArm*flexion>0),brakes=routes.find(v=>v.axisArm*flexion<0);
 if(drives&&brakes&&Math.min(Math.abs(drives.axisArm),Math.abs(brakes.axisArm))>1){
   const e=details('Why internal forces vary','<p>Two illustrative wrist tendons balance the same '+f(Math.abs(flexion),2)+' N·m net moment. Move the opposing force to see how much the other side must pull, even with the same shot.</p>'+
      '<label>Opposing pull <input aria-label="Opposing pull in newtons" type="range" min="0" max="120" step="5" value="25"></label>'+
      '<label>Assumed muscle cross-section <input aria-label="Muscle cross-section in square centimeters" type="range" min="3" max="20" value="10"></label><p class="example"></p>'+
      '<p>This example keeps the lever arms fixed at contact. Muscle size changes the average force per unit area in this example. The video cannot identify either tendon force or a player’s strength.</p>');
   const [other,area]=e.querySelectorAll('input');
   other.oninput=area.oninput=()=>{
     const pull=(Math.abs(flexion)*1000+other.value*Math.abs(brakes.axisArm))/Math.abs(drives.axisArm);
     e.querySelector('.example').textContent=brakes.name+' '+other.value+' N · '+drives.name+' '+f(pull)+' N. Across '+area.value+' cm², that is '+f(pull/area.value,1)+' N/cm².';
   };
   other.oninput();
 }
 const note=document.createElement('p');
 note.innerHTML='Estimates from an animated rig. These values cannot establish injury risk or individual muscle forces. <a href="https://github.com/GraysonWills/roundnet-rim-lab/blob/main/LOADS.md">Methods and limits ↗</a>';
 root.append(note);
}
