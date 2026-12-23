// SI, still air. Illustrative Magnus scenarios, not measured ball coefficients.
// Rotation about +Y is topspin for a ball travelling toward +X (Z is up).
export function air(out,k,R,cd,scale,u,v,w,ox,oy,oz){
 const V=Math.sqrt(u*u+v*v+w*w);
 const a=oy*w-oz*v,b=oz*u-ox*w,c=ox*v-oy*u;
 const cross=Math.sqrt(a*a+b*b+c*c);
 // S = R |omega_perp| / V. Direction is perpendicular to both spin and travel.
 const lift=cross?k*scale*Math.min(.75*R,.30*V*V/cross):0;
 const drag=-k*cd*V;
 out[0]=drag*u+lift*a;out[1]=drag*v+lift*b;out[2]=drag*w+lift*c;
 return out;
}

// Continue from the same shell COM once all contacts end. Use a relaxed
// spherical envelope and constant free spin. Midpoint integration in SI.
export function flight(state,R,mass,cd=.47,scale=.5,step=.0005,save=false){
 const {wx,wy,wz}=state;
 let {x,y,z,vx,vy,vz}=state,apex=z-R,t=0;
 const k=.5*1.225*Math.PI*R*R/mass,a=[0,0,0],path=[];
 for(let i=0;i<6/step;i++){
   if(save&&i%5===0)path.push([x,y,z]);
   air(a,k,R,cd,scale,vx,vy,vz,wx,wy,wz);
   const u=vx+step*.5*a[0],v=vy+step*.5*a[1],w=vz+step*.5*(a[2]-9.81);
   air(a,k,R,cd,scale,u,v,w,wx,wy,wz);
   if(z+step*w<=R&&w<0){
     const h=(R-z)/w;
     x+=u*h;y+=v*h;
     if(save)path.push([x,y,R]);
     return {range:Math.hypot(x,y),x,y,time:t+h,apex,path};
   }
   x+=step*u;y+=step*v;z+=step*w;t+=step;
   vx+=step*a[0];vy+=step*a[1];vz+=step*(a[2]-9.81);
   apex=Math.max(apex,z-R);
 }
 throw Error('No ground crossing in flight window');
}
