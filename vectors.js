import {Vector3} from 'three';

// The projected arrows use a shared scale per pair of shots. Labels report
// vertical support loads. Ball load denotes the resultant on the set.
export function drawVectors(panel,film,t,width,height,camera,withLip){
 const {bare,lip}=film.paths, run=withLip?lip:bare, a=film.at(t,withLip);
 const project=p=>{
   const v=p.project(camera);
   return [(v.x+1)*width*.5,(1-v.y)*height*.5];
 };
 const k=235/Math.max(14,...[lip,bare].flatMap(r=>[...r.peak.peakEach,r.peak.net,r.peak.rim,r.peak.lip]));
 const small=width<450, size=small?11:12;
 let image='<svg width="'+width+'" height="'+height+'" font-size="'+size+'" text-anchor="middle" font-weight="600">';
 function arrow(start,f,color){
   const [x,y]=project(start.clone()),[u,v]=project(start.clone().addScaledVector(f,k));
   const l=Math.hypot(u-x,v-y),h=Math.min(l*.51,9);
   if(l<1)return;
   image+='<g transform="translate('+x+' '+y+') rotate('+180*Math.atan2(v-y,u-x)/Math.PI+')" fill="'+color+'" stroke-linejoin="round" stroke="#0b2332" stroke-width="1"><path d="M0 -2.2H'+(l-h)+'V-5.5L'+l+' 0 '+(l-h)+' 5.5V2.2H0Z"/></g>';
 }
 function tag(x,y,text,color,bw){
   image+='<rect x="'+(x-bw/2)+'" y="'+(y-10)+'" width="'+bw+'" height="20" rx="5" fill="#081f2d" stroke="'+color+'" stroke-opacity=".55"/><text x="'+x+'" y="'+(y+4)+'" fill="'+color+'">'+text+'</text>';
 }
 const labels=[];
 run.feet.forEach((foot,j)=>{
   const arm=new Vector3(...foot).sub(new Vector3(...run.cm));
   const p=new Vector3(...foot).add(new Vector3(...a.slice(6,9))).add(new Vector3(...a.slice(9,12)).cross(arm)).multiplyScalar(1000);
   const f=new Vector3(a[22+j*2],a[23+j*2],a[17+j]);
   const color=f.z>0?'#68ffde':'#ffc575';
   arrow(p,f,color);
   const [x,y]=project(p);
   labels.push(()=>tag(x,y+12,(j+1)+' · '+f.z.toFixed(1),color,small?50:59));
 });
 arrow(new Vector3(...a.slice(1,4)).multiplyScalar(1000),new Vector3(...a.slice(32,35)),'#ff916b');
 labels.forEach(fn=>fn());
 const label=(withLip?'With lip':'No lip')+'  ·  '+a[16].toFixed(1)+' N';
 panel.innerHTML=image+'</svg><div><b>'+label+'</b><span>Feet ↑</span><span>Ball on set ↓</span></div>';
}
