// All motion is solved in SI units. Paths leave this module in seconds and feet.
// The vertical coordinate always tracks the underside of the ball above the ground.
const foot = 0.3048;
const radians = Math.PI / 180;
const defaults = {angle:17,speed:8,pitch:0,yaw:0,gap:0,spin:0,pressure:2.75,drag:true};

function stateAtReference(data, s) {
  const az = data.azimuth[s.yaw] * radians;
  const azYaw = az + s.yaw * radians;
  const horizontal = s.speed * Math.cos(s.pitch * radians);
  const t = data.dt * Math.ceil(.057 / (horizontal * Math.cos(s.yaw * radians) * data.dt));
  return [t, data.entry * Math.cos(az), data.entry * Math.sin(az), data.rim + s.gap / 1000,
          horizontal * Math.cos(azYaw), horizontal * Math.sin(azYaw), s.speed * Math.sin(s.pitch * radians)];
}

function step(state, h, g, k) {
  const [t,x,y,z,u,v,w] = state;
  if (!k) return [t+h, x+h*u, y+h*v, z+h*(w-g*h/2), u, v, w-h*g];
  // Fourth-order Runge–Kutta for gravity plus drag opposite the velocity vector.
  const a = (u,v,w) => {
    const d = -k*Math.hypot(u,v,w);
    return [d*u,d*v,d*w-g];
  };
  const a1 = a(u,v,w);
  const a2 = a(u+h*a1[0]/2,v+h*a1[1]/2,w+h*a1[2]/2);
  const a3 = a(u+h*a2[0]/2,v+h*a2[1]/2,w+h*a2[2]/2);
  const a4 = a(u+h*a3[0],v+h*a3[1],w+h*a3[2]);
  const dx = j => h*h/6*(a1[j]+a2[j]+a3[j]);
  const dv = j => h/6*(a1[j]+2*a2[j]+2*a3[j]+a4[j]);
  return [t+h,x+h*u+dx(0),y+h*v+dx(1),z+h*w+dx(2),u+dv(0),v+dv(1),w+dv(2)];
}

function arc(start,from,prefix,g,k) {
  const path = [];
  let apex = 0;
  function append([t,x,y,z]) {
    apex = Math.max(apex, z/foot);
    path.push([t,x/foot,y/foot,z/foot]);
  }
  append(start);
  for(let i=0;i<prefix.length;i+=4)
    append([prefix[i]/1e6,prefix[i+1]/1e5,prefix[i+2]/1e5,prefix[i+3]/1e5]);
  append(from);
  let current=from;
  const dt=1/120;
  function zero(j) {
    let lo=0,hi=dt;
    for(let i=0;i<30;i++) {
      const h=(lo+hi)/2;
      if(step(current,h,g,k)[j]>0) lo=h;
      else hi=h;
    }
    return step(current,(lo+hi)/2,g,k);
  }
  for(let i=0;i<1200;i++) {
    const next=step(current,dt,g,k);
    if(current[6]>0 && next[6]<=0) append(zero(6));
    if(next[3]<=0) {
      const landing=zero(3);
      landing[3]=0;
      append(landing);
      const [time,x,y] = path[path.length-1];
      return {path,range:Math.hypot(x,y),time,apex,x,y};
    }
    append(next);
    current=next;
  }
  throw new Error('Ground crossing missing');
}

export function project(data, settings={}) {
  const s={...defaults,...settings};
  let index=0;
  for(const [name,choices] of Object.entries(data.axes)) {
    const i=choices.indexOf(Number(s[name]));
    if(i<0) throw new RangeError('No simulated value for '+name);
    s[name]=choices[i];
    index=index*choices.length+i;
  }
  const [force,rollPct,exitSpeed,exitPitch,gainMm,seam,large,release,prefix]=data.shots[index];
  const reference=stateAtReference(data,s);
  const start=step(reference,-reference[0],data.g,0);
  const k=s.drag ? data.rho*data.cd*Math.PI*data.radius**2/(2*data.mass) : 0;
  const free=arc(start,reference,[],data.g,k);
  const ramp=release ? arc(start,release.map(v=>v/1e8),prefix,data.g,k) : free;
  return {ramp,free,index,start,hit:Boolean(release),seam:Boolean(seam),large:Boolean(large),
          force,rollPct,exitSpeed,exitPitch,gainMm};
}
