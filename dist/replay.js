// Paths use seconds, feet from center and underside height. Negative times
// show an illustrative approach and rebound, joined to R02 at t = 0.
const ft = .3048;
const clamp = x => Math.min(1, Math.max(0, x));
export function sample(path,t) {
  let lo=0,hi=path.length-1;
  if(t<=path[0][0]) return path[0];
  if(t>=path[hi][0]) return path[hi];
  while(hi-lo>1) {
    const mid=(lo+hi)>>1;
    if(path[mid][0]<=t)lo=mid;else hi=mid;
  }
  const a=path[lo], b=path[hi], f=(t-a[0])/(b[0]-a[0]);
  return a.map((v,i)=>v+(b[i]-v)*f);
}

export function makeReplay(data,shot,state,spinData){
  const {ramp,free,hit,start,index}=shot;
  const [,x,y,z,u,v,w]=start;
  const H=Math.hypot(u,v), depth=.045, low=data.rim-depth;
  const bottom=-.27/H, touch=bottom-2*depth/(1.25*H), begin=touch-.40/H;
  const enter=hit?ramp.path[1][0]:free.path[1][0];
  const leave=hit?ramp.path[9][0]:enter+.09/H;
  const end=Math.max(ramp.time,free.time);
  const intro=[];
  function approach(t){
    // Ballistic descent, parabolic compression, then a Hermite rebound
    // matching the position and velocity of the chosen incoming shot.
    let h;
    if(t<touch) h=data.rim-1.25*H*(t-touch)-.5*data.g*(t-touch)**2;
    else if(t<bottom) h=low+depth*((t-bottom)/(touch-bottom))**2;
    else {
      const q=1-t/bottom;
      h=low+q*q*((3-2*q)*(z-low)+(q-1)*w*(-bottom));
    }
    return [t,(x+u*t)/ft,(y+v*t)/ft,h/ft];
  }
  for(const [a,b] of [[begin,touch],[touch,bottom],[bottom,0]]){
    for(let i=0;i<20;i++)intro.push(approach(a+(b-a)*i/20));
  }
  // Densify the unforced approach, including long gaps before a late contact.
  function extend(p){
    const path=[...intro,p.path[0]], stop=p.path[1][0];
    for(let i=1;i<12;i++){
      const t=stop*i/12;
      path.push([t,(x+u*t)/ft,(y+v*t)/ft,(z+t*(w-.5*data.g*t))/ft]);
    }
    return {...p,path:path.concat(p.path.slice(1))};
  }
  const control=extend(free);
  const paths={...shot,free:control,ramp:hit?extend(ramp):control};
  // Playback slows at the net and lip. All views share one physical clock.
  const moments=[[0,begin],[.18,touch],[.25,bottom],[.4,enter],[.6,leave],[1,end]];
  const cursor=t=>sample(moments.map(([f,s])=>[s,f]),t)[1];
  const time=f=>sample(moments,clamp(f))[1];
  const omega=state.spin*H/data.radius;
  const spin=spinData[index];
  const integral=[[enter,omega,0]];
  if(hit){
    for(let i=1;i<9;i++){
      const next=ramp.path[i+1][0], [prev,speed,angle]=integral.at(-1);
      integral.push([next,spin[i],angle+(next-prev)*(speed+spin[i])/2]);
    }
  }
  function rotation(t,withLip){
    const tau=Math.min(t,withLip?ramp.time:free.time);
    if(!withLip||!hit||tau<=enter)return (tau-begin)*omega;
    const [last,rate,angle]=integral.at(-1);
    const change=tau>=last?angle+(tau-last)*rate:sample(integral,tau)[2];
    return (enter-begin)*omega+change;
  }
  function phase(t){
    if(t<touch)return 'Approach';
    if(t<=bottom+1e-7)return 'Net contact';
    if(t<0)return 'Rebound';
    if(t<enter)return 'At the rim';
    if(t<leave)return hit?'Lip contact':'Clears lip';
    if(t>=end-1e-7)return 'Landed';
    if(t>=free.time)return 'No lip landed';
    if(t>=ramp.time)return 'Lip shot landed';
    return 'In flight';
  }
  return {paths,time,cursor,rotation,phase,begin,touch,bottom,enter,leave,end,
    heading:Math.atan2(v,u),radius:data.radius*1000,rim:data.rim*1000};
}
