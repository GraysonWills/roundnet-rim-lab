// Diameter is the nominal outside envelope including the tips of the pips.
// Pitch and cap geometry are drawing estimates only. All lengths in mm.
export const balls = {
  P: { name:'Premier Spike Big Ball', diameter:108, inches:'4.25', pitch:2.5, pipRadius:1.00, relief:.28,
       link:'https://www.premierspike.com/products/ps-big-balls' },
  T: { name:'Spikeball Atlas', diameter:105.156, inches:'4.14', pitch:2.5, pipRadius:.80, relief:.22,
       link:'https://www.spikeball.com/products/atlas-ball-2-pack' }
};

// Older saved builds and preset replays pair each set with its own ball.
// A choice belongs to the ball even when the net or support frame changes.
export const ballFor=q=>q.ballId==='P'||q.ballId==='T'?q.ballId:q.host;
export const diameterOf=q=>q.diameter??balls[ballFor(q)].diameter;

// Physical rows run around the polar axis. Keep six neighbors over most
// of the surface and alternate half-pitch offsets. The pole row is a point.
export function rowsFor(host,diameter=balls[host].diameter){
  const {PI:pi,round,sin,sqrt,max}=Math,tau=2*pi;
  const {pitch}=balls[host],R=diameter/2;
  const bands=2*round(pi*R/(sqrt(3)*pitch));
  return Array.from({length:bands+1},(_,i)=>{
    const a=pi*i/bands;
    let n=round(tau*R*sin(a)/pitch);
    if(i===bands/2)n=4*round(n/4);
    return {i,a,n:max(1,n),odd:(i-bands/2)&1};
  });
}

export const meshPitchMM=457.2/16,cordRadiusMM=1.25;
