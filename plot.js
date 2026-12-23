import {sample as interp} from "./replay.js";
import {INNER_FT,landingCall,radiusLabel} from "./boundary.js";
const tau=Math.PI*2;
export function plot(canvas,s,{ramp,free,hit},t){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(w<1||h<1)return;
 const d=Math.min(devicePixelRatio||1,2);
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 const c=canvas.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
 const gold='#ffb741',cold='#d1e3eb',text='#b7d2db',grid='#315567',blue='#102d3c',red='#ff926e',line='#6adcc3';
 const side=s.plot==='height',R=s.radius,max=Math.max(R,ramp.range,free.range),cx=w/2,cy=h/2+5,scale=Math.min(w-60,h-54)/2/max;
 const left=46,right=w-24,bottom=h-44,top=34,xmax=Math.ceil(max*1.08),zmax=Math.max(1,Math.ceil(Math.max(ramp.apex,free.apex,free.path[0][3])*1.2));
 const px=x=>left+x/xmax*(right-left),py=z=>bottom-z/zmax*(bottom-top);
 const transform=([,x,y,z])=>side?[px(Math.hypot(x,y)),py(z)]:[cx+x*scale,cy-y*scale];
 function stroke(points,col,width=1,dash=[]){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  c.setLineDash(dash);c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.lineWidth=width;c.stroke();c.setLineDash([])
 }
 function circle(x,y,r,col,width=1,fill=null){
  c.beginPath();c.arc(x,y,r,0,tau);if(fill){c.fillStyle=fill;c.fill()}if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}
 }
 function label(str,x,y,col=text,align='center',bold=500){
   c.font=bold+' '+(w<500?12:14)+'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(str,x,y)
 }
 const fmt=x=>x.toFixed(1)+' ft';
 if(side){
   c.fillStyle='#44343a';c.fillRect(left,top,px(INNER_FT)-left,bottom-top);
   c.fillStyle='#163b47';c.fillRect(px(INNER_FT),top,px(R)-px(INNER_FT),bottom-top);
   stroke([[px(INNER_FT),bottom],[px(INNER_FT),top]],red,1.5);
   const step=Math.max(1,Math.ceil(zmax/4));
   for(let z=0;z<=zmax;z+=step){
    stroke([[left,py(z)],[right,py(z)]],grid);
    label(z+'′',left-10,py(z),text,'right')
   }
   const interval=xmax>35||w<530?10:5;
   for(let x=0;x<=xmax;x+=interval){
    stroke([[px(x),bottom],[px(x),top]],grid,1,[2,6]);label(x+'′',px(x),bottom+15)
   }
   label('Height',left,16,text,'left');label('Distance from center (ft)',(left+right)/2,h-9);
   stroke([[px(R),bottom],[px(R),top]],line,2);
   label(radiusLabel(R),Math.min(right,Math.max(left+158,px(R)+22)),15,line,'right',600);
   stroke([[px(0),py(.667)],[px(1.55),py(.667)]],cold,3)
 }else{
   const r=R*scale;
   circle(cx,cy,r,line,1.8,'#163b47');
   for(let k=0;k<12;k++){
    const a=k*tau/12;stroke([[cx,cy],[cx+r*Math.cos(a),cy+r*Math.sin(a)]],grid,1,[2,6])
   }
   for(let i=1;i<=3;i++){
    const a=i*r/4;circle(cx,cy,a,grid);
    if(r>185||(i===2&&r>94))label(+((R*i/4).toFixed(1))+'′',cx-a,cy-10,text)
   }
   label(radiusLabel(R)+' radius',cx,cy-r-14,line,'center',650);
   circle(cx,cy,INNER_FT*scale,red,1.5,'#44343a');
   // Draw one center-to-line radius along a spoke clear of the outgoing paths.
   const dx=-r*Math.sqrt(3)/2,dy=r/2;
   stroke([[cx,cy],[cx+dx,cy+dy]],line,1.5);
   circle(cx+dx,cy+dy,3,line,0,line);
   circle(cx,cy,Math.max(4,1.55*scale),cold,1.5,blue);
   label('1 m zone',cx,cy-INNER_FT*scale-12,red);
   circle(cx,cy,2,cold,0,cold);
 }
 const identical = Math.abs(ramp.range-free.range)<.04;
 for(const [p,col,isRamp] of [[ramp,gold,true],[free,cold,false]]){
   if (!isRamp && !hit) continue;
   const path=p.path.map(transform),pos=transform(interp(p.path,t));
   const end=path.at(-1),past=p.path.filter(q=>q[0]<t).map(transform);past.push(pos);
   stroke(path,col+'88',isRamp?3:1.7,isRamp?[]:[3,6]);
   stroke(past,col,isRamp?3.5:1.7,isRamp?[]:[3,6]);
   circle(...end,isRamp?5:4,col,2,blue);
   if(t<=p.time+.00001||!isRamp)circle(...pos,isRamp?6:3,blue,1.25,col);
   if(isRamp||!identical){
    let x=Math.min(w-32,Math.max(32,end[0]+(side?0:isRamp?16:-3)));
    let y=side?end[1]-(isRamp?38:16):end[1]+(isRamp?-20:23);
    if(!side&&isRamp&&end[1]<40)y=end[1]+20;
    if(!side&&!isRamp){y=Math.max(y,cy+21);x=Math.min(w-31,x+15)}
    if(!side&&isRamp&&x<cx+62)x=Math.min(w-32,cx+62);
    y=Math.max(14,Math.min(h-12,y));
    const number=fmt(p.range);c.fillStyle='#102d3ce8';c.beginPath();c.roundRect(x-30,y-10,60,20,5);c.fill();
    label(number,x,y,landingCall(p.range,R).out?red:col,'center',650)
   }
 }
}
