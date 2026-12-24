// Tight loops for the deforming shell. All integration uses Float64Array.
// Keep the vertex and edge reduction order fixed. Reuse scratch buffers
// across steps, and downcast only when serializing a display frame.
const {abs,max,sqrt}=Math;

export function centroid(p,v,area,A,out){
  let x=0,y=0,z=0,vx=0,vy=0,vz=0;
  for(let i=0,j=0;i<area.length;i++,j+=3){
    const a=area[i];x+=p[j]*a;y+=p[j+1]*a;z+=p[j+2]*a;vx+=v[j]*a;vy+=v[j+1]*a;vz+=v[j+2]*a;
  }
  out[0]=x/A;out[1]=y/A;out[2]=z/A;out[3]=vx/A;out[4]=vy/A;out[5]=vz/A;
}

export function volumeNormals(p,faces,x,y,z,normal){
  let vol=0;
  for(let m=0;m<faces.length;m+=3){
    const a=faces[m]*3,b=faces[m+1]*3,c=faces[m+2]*3;
    const bx=p[b]-p[a],by=p[b+1]-p[a+1],bz=p[b+2]-p[a+2];
    const cx=p[c]-p[a],cy=p[c+1]-p[a+1],cz=p[c+2]-p[a+2];
    const nx=(by*cz-bz*cy)/6,ny=(bz*cx-bx*cz)/6,nz=(bx*cy-by*cx)/6;
    vol+=(p[a]-x)*nx+(p[a+1]-y)*ny+(p[a+2]-z)*nz;
    normal[a]+=nx;normal[a+1]+=ny;normal[a+2]+=nz;
    normal[b]+=nx;normal[b+1]+=ny;normal[b+2]+=nz;
    normal[c]+=nx;normal[c+1]+=ny;normal[c+2]+=nz;
  }
  return vol;
}

export function membrane(p,v,links,shellK,edgeD,pre,th,f,lap,stress,reportStress){
  for(let m=0;m<links.length;m+=4){
    const a=links[m]|0,b=links[m+1]|0,l0=links[m+2];
    const dx=p[b]-p[a],dy=p[b+1]-p[a+1],dz=p[b+2]-p[a+2];
    const l=sqrt(dx*dx+dy*dy+dz*dz),strain=(l-l0)/l0;
    const dl=(dx*(v[b]-v[a])+dy*(v[b+1]-v[a+1])+dz*(v[b+2]-v[a+2]))/l;
    const w=links[m+3];
    lap[a]+=w*dx;lap[a+1]+=w*dy;lap[a+2]+=w*dz;
    lap[b]-=w*dx;lap[b+1]-=w*dy;lap[b+2]-=w*dz;
    const elastic=shellK*(l-l0)*(1+1.5*strain*strain)+pre*links[m+3]*l;
    const c=(elastic+edgeD*dl)/l;
    f[a]+=c*dx;f[a+1]+=c*dy;f[a+2]+=c*dz;
    f[b]-=c*dx;f[b+1]-=c*dy;f[b+2]-=c*dz;
    if(reportStress){const s=abs(elastic/(.57735*th*l0));stress[(a/3)|0]=max(stress[(a/3)|0],s);stress[(b/3)|0]=max(stress[(b/3)|0],s)}
  }
}

export function bending(links,normal,lap,f,bend,area,R){
  for(let j=0;j<lap.length;j+=3){
    const norm=sqrt(normal[j]**2+normal[j+1]**2+normal[j+2]**2);
    const d=max(1e-12,R*norm),a=area[(j/3)|0];
    for(let k=j;k<j+3;k++)lap[k]=bend*(lap[k]/a+2*normal[k]/d);
  }
  for(let m=0;m<links.length;m+=4){
    const a=links[m]|0,b=links[m+1]|0,w=links[m+3];
    for(let j=0;j<3;j++){
      const bendF=w*(lap[a+j]-lap[b+j]);
      f[a+j]+=bendF;f[b+j]-=bendF;
    }
  }
}

export function angularState(p,v,area,f,x,y,z,vx,vy,vz,out){
  let lx=0,ly=0,lz=0,xx=0,yy=0,zz=0,xy=0,xz=0,yz=0,tx=0,ty=0,tz=0;
  for(let i=0,j=0;i<area.length;i++,j+=3){
    const a=p[j]-x,b=p[j+1]-y,c=p[j+2]-z;
    const u=v[j]-vx,w=v[j+1]-vy,r=v[j+2]-vz;
    lx+=area[i]*(b*r-c*w);ly+=area[i]*(c*u-a*r);lz+=area[i]*(a*w-b*u);
    tx+=b*f[j+2]-c*f[j+1];ty+=c*f[j]-a*f[j+2];tz+=a*f[j+1]-b*f[j];
    xy-=area[i]*a*b;xz-=area[i]*a*c;yz-=area[i]*b*c;
    xx+=area[i]*(b*b+c*c);yy+=area[i]*(a*a+c*c);zz+=area[i]*(a*a+b*b);
  }
  // Full inertia tensor of the distorted shell about its moving COM.
  // Damping acts only on deformation, leaving rigid rotation untouched.
  const aa=yy*zz-yz*yz,ab=xz*yz-xy*zz,ac=xy*yz-xz*yy;
  const bb=xx*zz-xz*xz,bc=xy*xz-xx*yz,cc=xx*yy-xy*xy;
  const det=xx*aa+xy*ab+xz*ac;
  // Remove the rigid torque component of the discrete curvature forces.
  // Internal forces on a free closed shell cannot change its angular momentum.
  const rx=(aa*tx+ab*ty+ac*tz)/det,ry=(ab*tx+bb*ty+bc*tz)/det,rz=(ac*tx+bc*ty+cc*tz)/det;
  const wx=(aa*lx+ab*ly+ac*lz)/det,wy=(ab*lx+bb*ly+bc*lz)/det,wt=(ac*lx+bc*ly+cc*lz)/det;
  out[0]=wx;out[1]=wy;out[2]=wt;
  out[3]=rx;out[4]=ry;out[5]=rz;
  out[6]=lx;out[7]=ly;out[8]=lz;
}

export function shellForces(p,v,area,f,im,center,angular,gas,normal,acc,visc,g,R,stress,reportStress,out){
  const x=center[0],y=center[1],z=center[2],vx=center[3],vy=center[4],vz=center[5];
  const wx=angular[0],wy=angular[1],wt=angular[2],rx=angular[3],ry=angular[4],rz=angular[5];
  let dent=0,stressMax=0;
  for(let i=0,j=0;i<area.length;i++,j+=3){
    const a=p[j]-x,b=p[j+1]-y,c=p[j+2]-z,m=1/im[i];
    f[j]-=area[i]*(ry*c-rz*b);f[j+1]-=area[i]*(rz*a-rx*c);f[j+2]-=area[i]*(rx*b-ry*a);
    f[j]+=gas*normal[j]+m*(acc[0]-visc*(v[j]-vx-wy*c+wt*b));
    f[j+1]+=gas*normal[j+1]+m*(acc[1]-visc*(v[j+1]-vy-wt*a+wx*c));
    f[j+2]+=gas*normal[j+2]+m*(acc[2]-g-visc*(v[j+2]-vz-wx*b+wy*a));
    dent=max(dent,R-sqrt(a*a+b*b+c*c));if(reportStress)stressMax=max(stressMax,stress[i]);
  }
  out[0]=dent;out[1]=stressMax;
}

export function strandForces(edges,h,hv,hf,net,tension0){
  for(let j=0;j<edges.length;j+=3){
    const a=edges[j]|0,b=edges[j+1]|0,l=edges[j+2],dh=h[b]-h[a],len=sqrt(l*l+dh*dh);
    const tension=tension0+net.stretch*(len/l-1);
    const F=tension*dh/len+net.dashpot*(hv[b]-hv[a]);
    hf[a]+=F;hf[b]-=F;
  }
}

export function advance(p,v,f,im,dt){
  for(let i=0,j=0;i<im.length;i++,j+=3){
    const a=dt*im[i];
    v[j]+=f[j]*a;v[j+1]+=f[j+1]*a;v[j+2]+=f[j+2]*a;
    p[j]+=v[j]*dt;p[j+1]+=v[j+1]*dt;p[j+2]+=v[j+2]*dt;
  }
}

export function scaled(source,factor){
  const out=new Float32Array(source.length);
  for(let i=0;i<out.length;i++)out[i]=source[i]*factor;
  return out;
}
