(()=>{var{abs:dM,max:fM,sqrt:pM}=Math;var sn={P:{name:"Premier Spike Big Ball",diameter:108,inches:"4.25",pitch:2.5,pipRadius:1,relief:.28,link:"https://www.premierspike.com/products/ps-big-balls"},T:{name:"Spikeball Atlas",diameter:105.156,inches:"4.14",pitch:2.5,pipRadius:.8,relief:.22,link:"https://www.spikeball.com/products/atlas-ball-2-pack"}},xs=i=>i.ballId==="P"||i.ballId==="T"?i.ballId:i.host,Oi=i=>i.diameter??sn[xs(i)].diameter;function Oa(i,t=sn[i].diameter){let{PI:e,round:n,sin:s,sqrt:r,max:o}=Math,a=2*e,{pitch:c}=sn[i],l=t/2,h=2*n(e*l/(r(3)*c));return Array.from({length:h+1},(u,f)=>{let m=e*f/h,g=n(a*l*s(m)/c);return f===h/2&&(g=4*n(g/4)),{i:f,a:m,n:o(1,g),odd:f-h/2&1}})}var mo=457.2/16,go=1.25;var ud={reference:{name:"Reference braid",stretch:16,dashpot:.035,damping:36,friction:.12,contactK:1200,massRatio:1},nylon:{name:"Nylon braid",stretch:16,dashpot:.035,damping:36,friction:.12,contactK:1200,massRatio:1},polyester:{name:"Firm polyester braid",stretch:24,dashpot:.03,damping:30,friction:.11,contactK:1450,massRatio:1.2},elastic:{name:"Elastic core",stretch:10,dashpot:.045,damping:48,friction:.16,contactK:870,massRatio:.95}},fm={netRadius:[425,457.2],netCount:[23,39],cordDiameter:[1.5,3.5]};function dh(i,t,e){let n=i[t]??e,[s,r]=fm[t];if(!Number.isFinite(n)||n<s||n>r)throw RangeError(t+" must be between "+s+" and "+r);return n}function pm(i={}){let t=i.netMaterial??"reference";if(!Object.hasOwn(ud,t))throw RangeError("Unknown net material");let e=ud[t],n=dh(i,"netRadius",457.2),s=dh(i,"netCount",31),r=dh(i,"cordDiameter",2*go);if(!Number.isInteger(s)||s%2!==1)throw RangeError("Choose an odd cord count");let o=(s-1)/2,a=n/(o+1),c=r/(2*go),l=c*c,h=a/mo;return{material:t,name:e.name,count:s,half:o,radius:n*.001,pitch:a*.001,cordRadius:r*5e-4,tension:i.tension??2.3,stretch:e.stretch*l,nodeMass:105e-6*e.massRatio*l*h,dashpot:e.dashpot*l/h,damping:e.damping,friction:e.friction,contactK:e.contactK*c,contactWidth:.0057+(r-2*go)*5e-4,bridge:(457.2-n)*.001}}function _o(i={}){let t=pm(i),{half:e,pitch:n}=t,s=[],r=new Map,o=[],a=[],c=(l,h,u)=>{let f=l+","+h;return r.has(f)||r.set(f,s.push([l*n,h*n,u?1:0])-1),r.get(f)};for(let l of[!1,!0])for(let h=-e;h<=e;h++){let u=Math.sqrt((e+1)**2-h*h),f=[],m=(g,_)=>l?c(h,g,_):c(g,h,_);f.push(m(-u,!0));for(let g=1-Math.ceil(u);g<u;g++)f.push(m(g,!1));f.push(m(u,!0));for(let g=1;g<f.length;g++){let _=s[f[g-1]],p=s[f[g]];o.push([f[g-1],f[g],Math.hypot(p[0]-_[0],p[1]-_[1])])}a.push(f)}return{points:s,runs:a,edges:new Float64Array(o.flat()),spec:t}}var ii={index:[[33,28,11,10.8],[46,30,9.6,10.1],[60,33,9.2,9.5],[74,36,8.7,9.1],[83,37.5,8.4,9.4],[93,39,7.2,8.5],[102,40,5.9,8.3],[111,40.7,4.2,7.8],[118,41,2.6,7.7]],middle:[[34,9,12,11.8],[48,9,10.1,10.6],[64,9,9.1,9.9],[78,9,8.1,9.4],[88,9,7.5,9.9],[99,9,5.9,8.8],[109,9,4.3,8.6],[118,8.6,2.2,8.1],[125,8,0,8]],ring:[[33,-10,11,11.1],[46,-11,9.3,10],[60,-12.3,8.3,9.4],[74,-13.8,7.3,9],[82,-14.5,6.7,9.5],[93,-15.4,4.8,8.4],[102,-16.1,2.8,8.2],[111,-16.4,.1,7.7],[117,-16.4,-2.3,7.6]],little:[[27,-28,10.8,10.1],[39,-30.7,9.3,9.1],[50,-33.6,8.1,8.4],[61,-36.6,6.9,8],[68,-38.2,6.1,8.4],[76,-39.9,4.3,7.3],[84,-41.2,2.3,7.3],[91,-42.2,-.4,6.9],[96,-42.6,-3.5,6.7]],thumb:[[-24,27,14,14],[-16,37,13.2,13.5],[-8,46,11.8,12.1],[0,54.5,10.2,11.2],[7,60.8,9,11.6],[15,66.7,6.5,10.4],[23,71.2,3.7,10.2],[30,74.6,1.3,9.7],[36,77,-1,9.4]]},mm=[[-31,-15,13.5,12],[-31,0,13,12],[-31,15,13.7,12.5],[-16,-25,11.5,11],[-16,-10,12,11.6],[-16,6,12.5,12.5],[0,-27,11.5,11.5],[0,-14,12,12],[0,0,13,13],[0,14,12.4,12.2],[15,-27,11.1,11],[15,-13,11.8,12],[15,1,12.6,12.8],[15,15,12.1,12.4],[15,28,11.2,10.7],[27,-17,11.1,11.2],[28,-2,11.5,11.8],[28,14,11.6,11.8]],gm=[[-29,24,12.7,12.1],[-16,21,12.4,13],[-6,26,11.5,12.6],[4,29,11,11.6]],Gn=Object.entries({palm:mm,thenar:gm,...ii}).flatMap(([i,t])=>t.map(([e,n,s,r],o)=>({x:e,y:n,z:s,r,part:i,station:o}))),_m={m:[1,0,0,0,1,0,0,0,1,0,0,0],omega:[0,0,0],v:[0,0,0]},fh=(i,[t,e,n])=>[i[0]*t+i[1]*e+i[2]*n,i[3]*t+i[4]*e+i[5]*n,i[6]*t+i[7]*e+i[8]*n],xm=(i,t)=>fh(i,t).map((e,n)=>e+i[9+n]),ym=([i,t,e],[n,s,r])=>[t*r-e*s,e*n-i*r,i*s-t*n];function dd(i,t,e,n,s){if(!n&&!s)return i;let[r,o]=e,a=Math.cos(n),c=Math.sin(n),l=1-a,h=[a+l*r*r,l*r*o,o*c,l*r*o,a+l*o*o,-r*c,-o*c,r*c,a],u=[],f=i.m;for(let y=0;y<9;y+=3)for(let v=0;v<3;v++)u.push(f[y]*h[v]+f[y+1]*h[3+v]+f[y+2]*h[6+v]);let m=xm(f,t),g=fh(u,t);u.push(m[0]-g[0],m[1]-g[1],m[2]-g[2]);let _=fh(f,e).map(y=>y*s),p=i.omega.map((y,v)=>y+_[v]),d=ym(m,_).map((y,v)=>y+i.v[v]);return{m:u,omega:p,v:d}}var vm=Object.entries(ii).map(([i,t])=>{let e=t[8][0]-t[0][0],n=t[8][1]-t[0][1],s=Math.hypot(e,n);return{name:i,path:t,axis:[-n/s,e/s,0]}}),Mm=[[0,1],[4,0],[6,0]],bm=[[0,.45],[4,.35],[6,.2]],Sm={index:{index:21,middle:-24,ring:-15,little:-9,thumb:0},two:{index:19,middle:15,ring:-12,little:-8,thumb:0},fingers:{index:-10,middle:20,ring:12,little:20,thumb:0},cup:{index:32,middle:28,ring:30,little:36,thumb:0}};function rr(i,t,e){let s=(i==="cup"?.21:0)+.12*t,r=[1,0,-1].map(c=>dd(_m,[0,0,12],[1,0,0],c*s,c*.12*e)),o=c=>r[c<-11?0:c>11?2:1],a={};for(let{name:c,path:l,axis:h}of vm){let u=Sm[i]?.[c]??0,f=u<0?0:c==="thumb"?.5:1,m=u*Math.PI/180+f*t,g=a[c]=[],_=o(l[0][1]);for(let[p,d]of u<0?Mm:bm)_=dd(_,l[p],h,m*d,f*e*d),g.push(_)}return Gn.map(c=>{let{m:l,omega:h,v:u}=a[c.part]?.[c.station<4?0:c.station<6?1:2]??o(c.y),f=l[0]*c.x+l[1]*c.y+l[2]*c.z+l[9],m=l[3]*c.x+l[4]*c.y+l[5]*c.z+l[10],g=l[6]*c.x+l[7]*c.y+l[8]*c.z+l[11],_=[h[1]*g-h[2]*m+u[0],h[2]*f-h[0]*g+u[1],h[0]*m-h[1]*f+u[2]];return{x:f,y:m,z:g,r:c.r,part:c.part,station:c.station,m:l,omega:h,vel:_}})}function fd(i,t,e,n){let s=n,r=0;if(i==="cup")s=22;else if(i!=="palm"){let a=i==="index"?["index"]:i==="two"?["index","middle"]:["middle","ring","little"],c=t.filter(l=>l.station===8&&a.includes(l.part));s=c.reduce((l,h)=>l+h.x,0)/c.length-24,r=c.reduce((l,h)=>l+h.y,0)/c.length}let o=0;for(let a of t){let c=(e+a.r)**2-(a.x-s)**2-(a.y-r)**2;c>0&&(o=Math.max(o,Math.sqrt(c)-a.z))}return[s,r,o]}var{PI:pd,cos:bM,sin:SM,max:wM,min:TM,acos:EM,atan2:AM,ceil:CM,floor:RM,round:PM,sqrt:IM,abs:DM}=Math,LM=2*pd;var wm=30/pd;var{PI:Ba,cos:si,sin:ri,sqrt:BM,hypot:zM}=Math;var kM=mo*.001;function za(i,t){let e=i.pitch*Ba/180,n=i.roll*Ba/180,s=(i.yaw||0)*Ba/180,r=i.hand==="L"?-1:1,o=i.body||0,a=i.twist||0,c=i.touch||"palm",l=(i.curl||0)*Ba/180,h=i.flick||0,u=c!=="palm"||l||h,f=u?rr(c,l,h):Gn,m=[-ri(s),si(s),0],g=[ri(e)*si(s),ri(e)*ri(s),si(e)],_=[si(e)*si(s),si(e)*ri(s),-ri(e)],p=_.map(E=>-E),d=E=>[g.map((F,X)=>F*si(E)+m[X]*ri(E)),g.map((F,X)=>-F*ri(E)+m[X]*si(E))],[y,v]=d(n),x=[i.start/1e3,(i.lateral||0)/1e3,i.height/1e3],[b,M,T]=u?fd(c,f,1e3*t,i.pad):[i.pad,0,1e3*t],P=i.intercept?.map(E=>E*.001)??x,w=P.map((E,F)=>E-_[F]*(u?T/1e3:t)-y[F]*b/1e3-v[F]*M/1e3),S=_.map((E,F)=>i.speed*E+i.brush*g[F]+(i.side||0)*m[F]),R=.013;function U(E,F){let[X,D]=a?d(n+a*E):[y,v],Y=si(o*E),O=ri(o*E),tt=([Tt,L,_t])=>[Y*Tt-O*L,r*(O*Tt+Y*L),_t],q=tt(X),st=tt(D),et=tt(p),Z=h?rr(c,l+h*E,h*F):f,B=(Tt,L,_t,vt)=>q[Tt]*L+st[Tt]*_t+et[Tt]*vt,H=(Tt,L)=>B(Tt,L[0],L[1],L[2]),Q=-.014,rt=.038,$=Z.map(Tt=>{let{x:L,y:_t,z:vt,vel:Et,omega:xt}=Tt,te=[B(0,L,_t,vt)*.001,B(1,L,_t,vt)*.001,B(2,L,_t,vt)*.001,.001*Tt.r,Tt.part];return u&&(Q=Math.min(Q,.001*(Tt.z-Tt.r)),rt=Math.max(rt,.001*(Tt.z+Tt.r)),h&&te.push(H(0,Et)*.001,H(1,Et)*.001,H(2,Et)*.001,H(0,xt)*r,H(1,xt)*r,H(2,xt)*r)),te}),lt=et.map(Tt=>r*Tt*a*F);return lt[2]+=r*o*F,{u:q,v:st,w:et,pads:$,omega:lt,sign:r,minW:Q,maxW:rt,bones:u?Z:null}}let N=U(0,1);function k(E){let F=E-R,X=Math.max(0,F-.009),D=Math.min(X/.021,1),Y=F-(X-.021*D*(1-.5*D)),O=Math.min(1,Math.max(0,(F-.03)/.073)),tt=O*O*(3-2*O),q=w.map((Z,B)=>Z+Y*S[B]+tt*[-.19,.06,.18][B]),st=S.map((Z,B)=>Z*(1-D)+6*O*(1-O)/.073*[-.19,.06,.18][B]);if(o){let Z=o*Y,B=si(Z),H=ri(Z),Q=o*(1-D),rt=q[0]-w[0]+.14,$=q[1]-w[1]-.35,lt=B*rt-H*$,Tt=H*rt+B*$,[L,_t]=st;q[0]=w[0]-.14+lt,q[1]=w[1]+.35+Tt,st[0]=B*L-H*_t-Q*Tt,st[1]=H*L+B*_t+Q*lt}r<0&&(q[1]=2*P[1]-q[1],st[1]*=-1);let et=a||o||h?U(Y,1-D):N;return{center:q,velocity:st,...et}}return{pose:k,...N,ball:x}}var ka={P:{id:"P03",radius:498.2,addonX:.551,clampMass:.148,clampX:.48253,clampY:-.00753,clampZ:.13751},T:{id:"T03",radius:484.2,addonX:.537,clampMass:.133,clampX:.48126,clampY:0,clampZ:.12344}};function Va({host:i,withLip:t}){let e=ka[i],n=2.6+(t?.17+e.clampMass:0),s=t?(.17*e.addonX+e.clampMass*e.clampX)/n:0;return{mass:n,x:s}}var Cm=Math.PI,JM=Cm/180,md=(i=0,t=0,e=0)=>[i,t,e];var $M=md(),QM=md(0,0,1);var{min:Mb,max:bb,abs:Sb,sqrt:wb,PI:Im,round:Tb,exp:gd}=Math;var Dm={petg:{name:"PETG HF",E:2050,grip:.34,temp:.005},asa:{name:"ASA",E:1920,grip:.31,temp:.004},pa:{name:"Dry CoPA nylon",E:2510,grip:.26,temp:.006},tpu:{name:"TPU 95A on PETG",E:2050,grip:.61,temp:.005}};function xo(i){let t=Oi(i)*5e-4,e=.001*i.wall,n=t-e,s=i.rho*4*Im/3*(t**3-n**3)+.002,r=i.E*1e6*gd(-i.temp*(i.temperature-20)),o=i.pressure*1e3,a=Dm[i.lip],c=a.E*gd(-a.temp*(i.temperature-20));return{R:t,inner:n,mass:s,E:r,p0:o,Ep:c,t:e}}var Eb=_o();var{min:ph,max:vd,hypot:mh,PI:Lm,abs:Rb,sqrt:Pb}=Math,oi=.013,Bi=(i,t,e=1)=>i.map((n,s)=>n+t[s]*e),Um=(i,t)=>Bi(i,t,-1),_d=(i,t)=>i.map(e=>e*t),Nm=i=>mh(...i),xd=(i,t=0,e=1)=>vd(t,ph(e,i)),yd=(i,t,e)=>Bi(i,Um(t,i),e),Ha={low:{name:"Low toss",apex:8,contact:78,reach:39,turn:84,power:71,brush:98,aim:-21},high:{name:"High toss",apex:64,contact:105,reach:39,turn:65,power:71,brush:82,aim:-21},roll:{name:"Dooley-inspired roll",apex:23,contact:83,reach:37,turn:94,power:66,brush:95,aim:-18},rally:{name:"Low rally",apex:8,contact:31,reach:61,turn:48,power:59,brush:66,aim:14}};function zi(i="low"){let{name:t,...e}=Ha[i];return{style:i,host:"P",shot:"cut",hand:"R",touch:"palm",phase:"down",height:180,delay:20,snap:0,angle:17,lip:!0,across:0,travel:20,...e}}function Ga(i,t){let{R:e,mass:n}=xo(t),s=.5*1.225*Lm*e*e*t.cd/n,r=i.hand==="L"?-1:1,o=i.style==="rally",a=[-(o?1030:2630)+i.reach*10,0,i.contact*10],c=i.travel*.01,l=i.apex*.01,h=i.phase==="up"?l*.88:ph(.045,l*.55);function u(_,p,d,y){let v=[],x=d*.001,b=_,M=0,T=0,P=0,w=0;for(let S=0;S<1500;S++){y&&v.push({t:w,x:T,z:P,u:b,w:M});let R=s*mh(b,M),U=b-.5*x*R*b,N=M-.5*x*(R*M+9.81),k=s*mh(U,N),E=P+x*N<=-p?xd((-p-P)/(x*N)):1;if(T+=x*E*U,P+=x*E*N,b-=x*E*k*U,M-=x*E*(9.81+k*N),w+=x*E,E<1)break}return y&&v.push({t:w,x:T,z:P,u:b,w:M}),{t:w,x:T,samples:v}}let f,m;if(o){let _=[-1.1,0,-1.05],p=[],d=a.slice(),y=_.slice();for(let v=0;v<=175;v++){p.push({t:oi-v*.001,pos:d,vel:y});let x=Bi(_d(y,-s*Nm(y)),[0,0,-9.81]);d=Bi(Bi(d,y,-1),x,5e-4),y=Bi(y,x,-.001)}f=p.reverse()}else{let _=i.phase==="down"?1:-1,p=0,d=25;for(let b=0;b<23;b++){let M=(p+d)/2;u(M,l-h,_).x-u(M,l,-1).x<c?p=M:d=M}if(d>8)throw Error("Try less horizontal travel for a rising strike, or a higher toss.");let y=u(d,l,-1,!0),v=u(d,l-h,_,!0),x=y.samples.reverse().filter(b=>b.t<ph(0,v.t)-1e-8);_>0?x.push(...v.samples):x.push(v.samples.at(-1)),m=oi-v.t,f=x.map(b=>({t:b.t+m,pos:Bi(a,[.8*(b.x-v.x),-.6*r*(b.x-v.x),b.z+l-h],1e3),vel:[.8*b.u,-.6*r*b.u,b.w]}))}function g(_){if(_<f[0].t&&!o){let b=f[0],M=vd(-.09,_-b.t);return{pos:Bi(b.pos,b.vel,1e3*M*(1+M/.18)),vel:_d(b.vel,1+M/.09)}}let p=0,d=f.length-1;for(;d-p>1;){let b=p+d>>1;f[b].t<=_?p=b:d=b}let y=f[p],v=f[d],x=xd((_-y.t)/(v.t-y.t));return{pos:yd(y.pos,v.pos,x),vel:yd(y.vel,v.vel,x)}}return{at:g,path:f,center:a,apexTime:m,start:f[0].t,release:f[0].pos}}var bd={cut:{name:"Cut",tip:"Sweep across and up. The ball curves in flight and twists into the net.",speed:7,brush:4,side:-4,twist:32,roll:125,pitch:23,yaw:9,aim:342},reverse:{name:"Reverse cut",tip:"Sweep back the other way and brush under the ball to reverse the twist.",speed:7,brush:-1,side:4,twist:-32,roll:-55,pitch:10,yaw:-8,aim:350},drop:{name:"Drop",tip:"Ease off the swing and aim closer to the middle for a short return.",speed:4,brush:-.5,side:-.2,twist:0,roll:125,pitch:18,yaw:0,aim:265,height:650,pad:12},top:{name:"Topspin",tip:"Brush up the back of the ball. Forward rotation bends its flight down.",speed:6,brush:6,side:0,twist:0,roll:180,pitch:28,yaw:0,aim:325},side:{name:"Sidespin",tip:"Brush sideways with a small wrist turn. Aim for a nearly vertical spin axis.",speed:6,brush:.1,side:-6,twist:18,roll:0,pitch:15,yaw:13,aim:380},flat:{name:"Flat hit",tip:"Push straight through with no deliberate brush. The hand shape can still add a little spin.",speed:6,brush:0,side:0,twist:0,roll:0,pitch:17,yaw:0,aim:355}};function Wa(i){let t=30/Math.PI;return i&&{top:t*i.wy,side:t*i.wz,twist:t*i.wx,total:t*Math.hypot(i.wx,i.wy,i.wz)}}var Bm={cut:{speed:7,brush:4,side:-4,twist:32,roll:110,body:2.5,curl:5,flick:5,pad:22},reverse:{speed:7,brush:1,side:4,twist:-32,roll:-60,body:2.5,curl:5,flick:5,pad:22},drop:{speed:3,brush:0,side:-.2,twist:0,roll:120,body:1,curl:0,flick:0,pad:0}};function or(i="cut",t="P",e=t,n="R",s=17,r={}){if(!Object.hasOwn(Bm,i))throw Error("Choose cut, reverse or drop.");return{...zi("low"),serveKind:i,shot:i,host:t,ballId:e||t,hand:n,angle:s,lip:r.withLip!==!1,touch:"palm",apex:12,contact:85,reach:35,travel:20,phase:"down",aim:i==="drop"?-10:36,across:0,...i==="drop"?{turn:34,power:31,brush:4}:{}}}var Sd=[["push","Forward speed","speed",.75,1.25],["sweep","Side brush","side",-4,4],["rise","Upward brush","brush",-4,4],["snap","Wrist turn","twist",-32,32],["flex","Finger curl speed","flick",-5,5]];var es={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nf=0,eu=1,sf=2;var nu=1,rf=2,li=3,Zn=0,Ye=1,Re=2,Ti=0,ws=1,iu=2,su=3,ru=4,of=5,Zi=100,af=101,cf=102,lf=103,hf=104,uf=200,df=201,ff=202,pf=203,gc=204,_c=205,mf=206,gf=207,_f=208,xf=209,yf=210,vf=211,Mf=212,bf=213,Sf=214,Xc=0,qc=1,Yc=2,Ts=3,Zc=4,jc=5,Kc=6,Jc=7,ou=0,wf=1,Tf=2,Ei=0,Ef=1,Af=2,Cf=3,Rf=4,Pf=5,If=6,Df=7;var au=300,Us=301,Ns=302,$c=303,Qc=304,sa=306,Sr=1e3,Yi=1001,xc=1002,gn=1003,Lf=1004;var ra=1005;var jn=1006,tl=1007;var is=1008;var $n=1009,cu=1010,lu=1011,Hr=1012,el=1013,ss=1014,Qn=1015,Gr=1016,nl=1017,il=1018,Wr=1020,hu=35902,uu=35899,du=1021,fu=1022,Fn=1023,wr=1026,Xr=1027,sl=1028,rl=1029,pu=1030,ol=1031;var al=1033,oa=33776,aa=33777,ca=33778,la=33779,cl=35840,ll=35841,hl=35842,ul=35843,dl=36196,fl=37492,pl=37496,ml=37808,gl=37809,_l=37810,xl=37811,yl=37812,vl=37813,Ml=37814,bl=37815,Sl=37816,wl=37817,Tl=37818,El=37819,Al=37820,Cl=37821,Rl=36492,Pl=36494,Il=36495,Dl=36283,Ll=36284,Ul=36285,Nl=36286;var Io=2300,yc=2301,mc=2302,Hh=2400,Gh=2401,Wh=2402;var Uf=3200,Nf=3201;var mu=0,Ff=1,Ai="",on="srgb",Es="srgb-linear",Do="linear",ue="srgb";var Ss=7680;var Xh=519,Of=512,Bf=513,zf=514,gu=515,kf=516,Vf=517,Hf=518,Gf=519,qh=35044,Fl=35048;var _u="300 es",Yn=2e3,Lo=2001;var ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Ao=Math.PI/180,Tr=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function xu(i,t){return(i%t+t)%t}function zm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function km(i,t,e){return i!==t?(e-i)/(t-i):0}function Co(i,t,e){return(1-e)*i+e*t}function Vm(i,t,e,n){return Co(i,t,1-Math.exp(-e*n))}function Hm(i,t=1){return t-Math.abs(xu(i,t*2)-t)}function Gm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qm(i,t){return i+Math.random()*(t-i)}function Ym(i){return i*(.5-Math.random())}function Zm(i){i!==void 0&&(wd=i);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jm(i){return i*Ao}function Km(i){return i*Tr}function Jm(i){return(i&i-1)===0&&i!==0}function $m(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ze={DEG2RAD:Ao,RAD2DEG:Tr,generateUUID:Fs,clamp:Zt,euclideanModulo:xu,mapLinear:zm,inverseLerp:km,lerp:Co,damp:Vm,pingpong:Hm,smoothstep:Gm,smootherstep:Wm,randInt:Xm,randFloat:qm,randFloatSpread:Ym,seededRandom:Zm,degToRad:jm,radToDeg:Km,isPowerOfTwo:Jm,ceilPowerOfTwo:$m,floorPowerOfTwo:Qm,setQuaternionFromProperEuler:t0,normalize:rn,denormalize:vr},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==m||h!==g){let p=1-a,d=c*f+l*m+h*g+u*_,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,d*y);p=Math.sin(p*M)/b,a=Math.sin(a*M)/b}let x=a*y;if(c=c*p+f*x,l=l*p+m*x,h=h*p+g*x,u=u*p+_*x,p===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*m-l*f,t[e+1]=c*g+h*f+l*u-a*m,t[e+2]=l*g+h*m+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new z,Td=new _n,Yt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],d=s[6],y=s[1],v=s[4],x=s[7],b=s[2],M=s[5],T=s[8];return r[0]=o*_+a*y+c*b,r[3]=o*p+a*v+c*M,r[6]=o*d+a*x+c*T,r[1]=l*_+h*y+u*b,r[4]=l*p+h*v+u*M,r[7]=l*d+h*x+u*T,r[2]=f*_+m*y+g*b,r[5]=f*p+m*v+g*M,r[8]=f*d+m*x+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,g=e*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_h.makeScale(t,e)),this}rotate(t){return this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_h=new Yt;function yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=Uo("canvas");return i.style.display="block",i}var Ed={};function Er(i){i in Ed||(Ed[i]=!0,console.warn(i))}function Xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ad=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:Do,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ie=e0();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=Uo("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,Ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i0=0,yh=new z,an=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=jn,o=is,a=Fn,c=$n,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Fs(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=au;an.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(m+1)/2,b=(d+1)/2,M=(h+f)/4,T=(u+_)/4,P=(g+p)/4;return v>x&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=T/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=P/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new an(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),qa.subVectors(this.max,yo),cr.subVectors(t.a,yo),lr.subVectors(t.b,yo),hr.subVectors(t.c,yo),ki.subVectors(lr,cr),Vi.subVectors(hr,lr),ys.subVectors(cr,hr);let e=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-ys.z,ys.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,ys.z,0,-ys.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-ys.y,ys.x,0];return!vh(e,cr,lr,hr,qa)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,cr,lr,hr,qa))?!1:(Ya.crossVectors(ki,Vi),e=[Ya.x,Ya.y,Ya.z],vh(e,cr,lr,hr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new z,new z,new z,new z,new z,new z,new z,new z],Wn=new z,Xa=new Kn,cr=new z,lr=new z,hr=new z,ki=new z,Vi=new z,ys=new z,yo=new z,qa=new z,Ya=new z,vs=new z;function vh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=t.dot(vs),l=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var s0=new Kn,vo=new z,Mh=new z,vi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(Mh)),this.expandByPoint(vo.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mi=new z,bh=new z,Za=new z,Hi=new z,Sh=new z,ja=new z,wh=new z,ji=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bh.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=Hi.dot(this.direction),c=-Hi.dot(Za),l=Hi.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bh).addScaledVector(Za,f),m}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){Sh.subVectors(e,t),ja.subVectors(n,t),wh.crossVectors(Sh,ja);let o=this.direction.dot(wh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);let c=a*this.direction.dot(ja.crossVectors(Hi,ja));if(c<0)return null;let l=a*this.direction.dot(Sh.cross(Hi));if(l<0||c+l>o)return null;let h=-a*Hi.dot(wh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,m,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,m,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,m,g,_,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r0,t,o0)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Gi.crossVectors(n,bn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Gi.crossVectors(n,bn)),Gi.normalize(),Ka.crossVectors(bn,Gi),s[0]=Gi.x,s[4]=Ka.x,s[8]=bn.x,s[1]=Gi.y,s[5]=Ka.y,s[9]=bn.y,s[2]=Gi.z,s[6]=Ka.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],d=n[14],y=n[3],v=n[7],x=n[11],b=n[15],M=s[0],T=s[4],P=s[8],w=s[12],S=s[1],R=s[5],U=s[9],N=s[13],k=s[2],E=s[6],F=s[10],X=s[14],D=s[3],Y=s[7],O=s[11],tt=s[15];return r[0]=o*M+a*S+c*k+l*D,r[4]=o*T+a*R+c*E+l*Y,r[8]=o*P+a*U+c*F+l*O,r[12]=o*w+a*N+c*X+l*tt,r[1]=h*M+u*S+f*k+m*D,r[5]=h*T+u*R+f*E+m*Y,r[9]=h*P+u*U+f*F+m*O,r[13]=h*w+u*N+f*X+m*tt,r[2]=g*M+_*S+p*k+d*D,r[6]=g*T+_*R+p*E+d*Y,r[10]=g*P+_*U+p*F+d*O,r[14]=g*w+_*N+p*X+d*tt,r[3]=y*M+v*S+x*k+b*D,r[7]=y*T+v*R+x*E+b*Y,r[11]=y*P+v*U+x*F+b*O,r[15]=y*w+v*N+x*X+b*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*m-n*c*m)+_*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+e*l*u-e*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],y=u*p*l-_*f*l+_*c*m-a*p*m-u*c*d+a*f*d,v=g*f*l-h*p*l-g*c*m+o*p*m+h*c*d-o*f*d,x=h*_*l-g*u*l+g*a*m-o*_*m-h*a*d+o*u*d,b=g*u*c-h*_*c-g*a*f+o*_*f+h*a*p-o*u*p,M=e*y+n*v+s*x+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=y*T,t[1]=(_*f*r-u*p*r-_*s*m+n*p*m+u*s*d-n*f*d)*T,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*d+n*c*d)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*m-n*c*m)*T,t[4]=v*T,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*d+e*f*d)*T,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*d-e*c*d)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*m+e*c*m)*T,t[8]=x*T,t[9]=(g*u*r-h*_*r-g*n*m+e*_*m+h*n*d-e*u*d)*T,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*d+e*a*d)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*m-e*a*m)*T,t[12]=b*T,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*p+e*u*p)*T,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,g=r*u,_=o*h,p=o*u,d=a*u,y=c*l,v=c*h,x=c*u,b=n.x,M=n.y,T=n.z;return s[0]=(1-(_+d))*b,s[1]=(m+x)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(m-x)*M,s[5]=(1-(f+d))*M,s[6]=(p+y)*M,s[7]=0,s[8]=(g+v)*T,s[9]=(p-y)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),a=ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let l=1/r,h=1/o,u=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Lo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Yn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Lo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ur=new z,Xn=new re,r0=new z(0,0,0),o0=new z(1,1,1),Gi=new z,Ka=new z,bn=new z,Rd=new re,Pd=new _n,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a0=0,Id=new z,dr=new _n,gi=new re,Ja=new z,Mo=new z,c0=new z,l0=new _n,Dd=new z(1,0,0),Ld=new z(0,1,0),Ud=new z(0,0,1),Nd={type:"added"},h0={type:"removed"},fr={type:"childadded",child:null},Th={type:"childremoved",child:null},Ue=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Jn,n=new _n,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Yt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Ld,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Ld,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Mo,Ja,this.up):gi.lookAt(Ja,Mo,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(gi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nd),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h0),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nd),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new z(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new z,_i=new z,Eh=new z,xi=new z,pr=new z,mr=new z,Fd=new z,Ah=new z,Ch=new z,Rh=new z,Ph=new Ee,Ih=new Ee,Dh=new Ee,qi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),_i.subVectors(n,e),Eh.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(_i),c=qn.dot(Eh),l=_i.dot(_i),h=_i.dot(Eh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ph.setScalar(0),Ih.setScalar(0),Dh.setScalar(0),Ph.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),Dh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Dh,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),_i.subVectors(t,e),qn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),qn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;pr.subVectors(s,n),mr.subVectors(r,n),Ah.subVectors(t,n);let c=pr.dot(Ah),l=mr.dot(Ah);if(c<=0&&l<=0)return e.copy(n);Ch.subVectors(t,s);let h=pr.dot(Ch),u=mr.dot(Ch);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(pr,o);Rh.subVectors(t,r);let m=pr.dot(Rh),g=mr.dot(Rh);if(g>=0&&m<=g)return e.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(mr,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Fd.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Fd,a);let d=1/(p+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(pr,o).addScaledVector(mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=xu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=qf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ie.workingToColorSpace(Qe.copy(this),t),Math.round(Zt(Qe.r*255,0,255))*65536+Math.round(Zt(Qe.g*255,0,255))*256+Math.round(Zt(Qe.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=on){ie.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL($a);let n=Co(Wi.h,$a.h,e),s=Co(Wi.s,$a.s,e),r=Co(Wi.l,$a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Lt;Lt.NAMES=qf;var u0=0,Mi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=ws,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=_c,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ne=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new z,Qa=new mt,d0=0,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qh&&(t.usage=this.usage),t}};var Fo=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oo=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},f0=0,Nn=new re,Uh=new Ue,gr=new z,Sn=new Kn,bo=new Kn,Ge=new z,Qt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yu(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(Sn.min,bo.min),Sn.expandByPoint(Ge),Ge.addVectors(Sn.max,bo.max),Sn.expandByPoint(Ge)):(Sn.expandByPoint(bo.min),Sn.expandByPoint(bo.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),c&&(gr.fromBufferAttribute(t,l),Ge.add(gr)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new z,c[P]=new z;let l=new z,h=new z,u=new z,f=new mt,m=new mt,g=new mt,_=new z,p=new z;function d(P,w,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),m.sub(f),g.sub(f);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(R),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),a[P].add(_),a[w].add(_),a[S].add(_),c[P].add(p),c[w].add(p),c[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){let S=y[P],R=S.start,U=S.count;for(let N=R,k=R+U;N<k;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new z,x=new z,b=new z,M=new z;function T(P){b.fromBufferAttribute(s,P),M.copy(b);let w=a[P];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(M,w);let R=x.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,R)}for(let P=0,w=y.length;P<w;++P){let S=y[P],R=S.start,U=S.count;for(let N=R,k=R+U;N<k;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[m++]}return new xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Od=new re,Ms=new ji,tc=new vi,Bd=new z,ec=new z,nc=new z,ic=new z,Nh=new z,sc=new z,zd=new z,rc=new z,oe=class extends Ue{constructor(t=new Qt,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){sc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Nh.fromBufferAttribute(u,t),o?sc.addScaledVector(Nh,h):sc.addScaledVector(Nh.sub(e),h))}e.add(sc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(tc.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(tc,Bd)===null||Ms.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(Od),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=y,b=v;x<b;x+=3){let M=a.getX(x),T=a.getX(x+1),P=a.getX(x+2);s=oc(this,d,t,n,l,h,u,M,T,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let y=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);s=oc(this,o,t,n,l,h,u,y,v,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=y,b=v;x<b;x+=3){let M=x,T=x+1,P=x+2;s=oc(this,d,t,n,l,h,u,M,T,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let y=p,v=p+1,x=p+2;s=oc(this,o,t,n,l,h,u,y,v,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function p0(i,t,e,n,s,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Zn,a),c===null)return null;rc.copy(a),rc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rc);return l<e.near||l>e.far?null:{distance:l,point:rc.clone(),object:i}}function oc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ec),i.getVertexPosition(c,nc),i.getVertexPosition(l,ic);let h=p0(i,t,e,n,ec,nc,ic,zd);if(h){let u=new z;qi.getBarycoord(zd,ec,nc,ic,u),s&&(h.uv=qi.getInterpolatedAttribute(s,a,c,l,u,new mt)),r&&(h.uv1=qi.getInterpolatedAttribute(r,a,c,l,u,new mt)),o&&(h.normal=qi.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};qi.getNormal(ec,nc,ic,f.normal),h.face=f,h.barycoord=u}return h}var Ki=class i extends Qt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(_,p,d,y,v,x,b,M,T,P,w){let S=x/T,R=b/P,U=x/2,N=b/2,k=M/2,E=T+1,F=P+1,X=0,D=0,Y=new z;for(let O=0;O<F;O++){let tt=O*R-N;for(let q=0;q<E;q++){let st=q*S-U;Y[_]=st*y,Y[p]=tt*v,Y[d]=k,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[d]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(q/T),u.push(1-O/P),X+=1}}for(let O=0;O<P;O++)for(let tt=0;tt<T;tt++){let q=f+tt+E*O,st=f+tt+E*(O+1),et=f+(tt+1)+E*(O+1),Z=f+(tt+1)+E*O;c.push(q,st,Z),c.push(st,et,Z),D+=6}a.addGroup(m,D,w),m+=D,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function m0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Yf={clone:Os,merge:tn},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=m0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Bo=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new z,kd=new mt,Vd=new mt,pn=class extends Bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,kd,Vd),e.subVectors(Vd,kd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,xr=1,Sc=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(_r,xr,t,e);s.layers=this.layers,this.add(s);let r=new pn(_r,xr,t,e);r.layers=this.layers,this.add(r);let o=new pn(_r,xr,t,e);o.layers=this.layers,this.add(o);let a=new pn(_r,xr,t,e);a.layers=this.layers,this.add(a);let c=new pn(_r,xr,t,e);c.layers=this.layers,this.add(c);let l=new pn(_r,xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zo=class extends an{constructor(t=[],e=Us,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wc=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ki(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ti});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=jn),new Sc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Te=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Pr=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Tc=class extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=gn,h=gn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new re,Hd=new re,ac=[],Gd=new Kn,y0=new re,So=new oe,wo=new vi,ko=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),Gd.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),wo.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),t.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Hd.multiplyMatrices(n,yr),So.matrixWorld=Hd,So.raycast(t,ac);for(let o=0,a=ac.length;o<a;o++){let c=ac[o];c.instanceId=r,c.object=this,e.push(c)}ac.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(s*this.count),s,this.count,sl,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fh=new z,v0=new z,M0=new Yt,mn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fh.subVectors(n,e).cross(v0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||M0.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new vi,b0=new mt(.5,.5),cc=new z,Dr=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],m=r[7],g=r[8],_=r[9],p=r[10],d=r[11],y=r[12],v=r[13],x=r[14],b=r[15];if(s[0].setComponents(l-o,m-h,d-g,b-y).normalize(),s[1].setComponents(l+o,m+h,d+g,b+y).normalize(),s[2].setComponents(l+a,m+u,d+_,b+v).normalize(),s[3].setComponents(l-a,m-u,d-_,b-v).normalize(),n)s[4].setComponents(c,f,p,x).normalize(),s[5].setComponents(l-c,m-f,d-p,b-x).normalize();else if(s[4].setComponents(l-c,m-f,d-p,b-x).normalize(),e===Yn)s[5].setComponents(l+c,m+f,d+p,b+x).normalize();else if(e===Lo)s[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=b0.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cc.x=s.normal.x>0?t.max.x:t.min.x,cc.y=s.normal.y>0?t.max.y:t.min.y,cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ji=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ec=new z,Ac=new z,Wd=new re,To=new ji,lc=new vi,Oh=new z,Xd=new z,Lr=class extends Ue{constructor(t=new Qt,e=new Ji){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ec.fromBufferAttribute(e,s-1),Ac.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ec.distanceTo(Ac);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,t.ray.intersectsSphere(lc)===!1)return;Wd.copy(s).invert(),To.copy(t.ray).applyMatrix4(Wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=l){let d=h.getX(_),y=h.getX(_+1),v=hc(this,t,To,c,d,y,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(m),d=hc(this,t,To,c,_,p,g-1);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=l){let d=hc(this,t,To,c,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=hc(this,t,To,c,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ec.fromBufferAttribute(a,s),Ac.fromBufferAttribute(a,r),e.distanceSqToSegment(Ec,Ac,Oh,Xd)>n)return;Oh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Oh);if(!(l<t.near||l>t.far))return{distance:l,point:Xd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var qd=new z,Yd=new z,Cc=class extends Lr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qd.fromBufferAttribute(e,s),Yd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qd.distanceTo(Yd);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var As=class extends an{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vo=class extends an{constructor(t,e,n=ss,s,r,o,a=gn,c=gn,l,h=wr,u=1){if(h!==wr&&h!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ho=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Cs=class i extends Qt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let m=n+u/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rs=class i extends Qt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,_=[],p=n/2,d=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(m,2));function y(){let x=new z,b=new z,M=0,T=(e-t)/n;for(let P=0;P<=r;P++){let w=[],S=P/r,R=S*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,k=N*c+a,E=Math.sin(k),F=Math.cos(k);b.x=R*E,b.y=-S*n+p,b.z=R*F,u.push(b.x,b.y,b.z),x.set(E,T,F).normalize(),f.push(x.x,x.y,x.z),m.push(N,1-S),w.push(g++)}_.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let S=_[w][P],R=_[w+1][P],U=_[w+1][P+1],N=_[w][P+1];(t>0||w!==0)&&(h.push(S,R,N),M+=3),(e>0||w!==r-1)&&(h.push(R,U,N),M+=3)}l.addGroup(d,M,0),d+=M}function v(x){let b=g,M=new mt,T=new z,P=0,w=x===!0?t:e,S=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*S,0),f.push(0,S,0),m.push(.5,.5),g++;let R=g;for(let U=0;U<=s;U++){let k=U/s*c+a,E=Math.cos(k),F=Math.sin(k);T.x=w*F,T.y=p*S,T.z=w*E,u.push(T.x,T.y,T.z),f.push(0,S,0),M.x=E*.5+.5,M.y=F*.5*S+.5,m.push(M.x,M.y),g++}for(let U=0;U<s;U++){let N=b+U,k=R+U;x===!0?h.push(k,k+1,N):h.push(k+1,k,N),P+=3}l.addGroup(d,P,x===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new re;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Zt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ur=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*u+this.aX,l=f*u+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rc=class extends Ur{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var uc=new z,Bh=new Mu,zh=new Mu,kh=new Mu,bi=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(uc.subVectors(s[0],s[1]).add(s[0]),l=uc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Bh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,p),zh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,p),kh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),zh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),kh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Bh.calc(c),zh.calc(c),kh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function S0(i,t){let e=1-i;return e*e*t}function w0(i,t){return 2*(1-i)*i*t}function T0(i,t){return i*i*t}function Ro(i,t,e,n){return S0(i,t)+w0(i,e)+T0(i,n)}function E0(i,t){let e=1-i;return e*e*e*t}function A0(i,t){let e=1-i;return 3*e*e*i*t}function C0(i,t){return 3*(1-i)*i*i*t}function R0(i,t){return i*i*i*t}function Po(i,t,e,n,s){return E0(i,t)+A0(i,e)+C0(i,n)+R0(i,s)}var Go=class extends Tn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Po(t,s.x,r.x,o.x,a.x),Po(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pc=class extends Tn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Po(t,s.x,r.x,o.x,a.x),Po(t,s.y,r.y,o.y,a.y),Po(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Tn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends Tn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Tn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Tn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Zd(a,c.x,l.x,h.x,u.x),Zd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:bi,CubicBezierCurve:Go,CubicBezierCurve3:Pc,EllipseCurve:Ur,LineCurve:Wo,LineCurve3:Ic,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:qo,SplineCurve:Yo}),Dc=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yh[s.type]().fromJSON(s))}return this}},Ps=class extends Dc{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wo(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xo(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Go(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Ur(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nr=class extends Ps{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ps().fromJSON(s))}return this}};function P0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=N0(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let m=i[f],g=i[f+1];m<a&&(a=m),g<c&&(c=g),m>h&&(h=m),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Zo(r,o,e,a,c,l,0),o}function Zf(i,t,e,n,s){let r;if(s===q0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=jd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=jd(o/n|0,i[o],i[o+1],r);return r&&Fr(r,r.next)&&(Ko(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||we(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&k0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?D0(i,n,s,r):I0(i)){t.push(c.i,i.i,l.i),Ko(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=L0(Is(i),t),Zo(i,t,e,n,s,r,2)):o===2&&U0(i,t,e,n,s,r):Zo(Is(i),t,e,n,s,r,1);break}}}function I0(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),m=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&Eo(s,a,r,c,o,l,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function D0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(we(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,m=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),p=Math.max(h,u,f),d=Zh(m,g,t,e,n),y=Zh(_,p,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=d&&x&&x.z<=y;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Eo(a,h,c,u,l,f,v.x,v.y)&&we(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Eo(a,h,c,u,l,f,x.x,x.y)&&we(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=d;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Eo(a,h,c,u,l,f,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Eo(a,h,c,u,l,f,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function L0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fr(n,s)&&Kf(n,e,e.next,s)&&jo(n,s)&&jo(s,n)&&(t.push(n.i,e.i,s.i),Ko(e),Ko(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function U0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&G0(o,a)){let c=Jf(o,a);o=Is(o,o.next),c=Is(c,c.next),Zo(o,t,e,n,s,r,0),Zo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function N0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Zf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(H0(l))}s.sort(F0);for(let r=0;r<s.length;r++)e=O0(s[r],e);return e}function F0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function O0(i,t){let e=B0(i,t);if(!e)return t;let n=Jf(e,i);return Is(n,n.next),Is(e,e.next)}function B0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fr(i,e))return e;do{if(Fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&jf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);jo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&z0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function z0(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function k0(i,t,e,n){let s=i;do s.z===0&&(s.z=Zh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,V0(s)}function V0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Zh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function H0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Eo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jf(i,t,e,n,s,r,o,a)}function G0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!W0(i,t)&&(jo(i,t)&&jo(t,i)&&X0(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||Fr(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fr(i,t){return i.x===t.x&&i.y===t.y}function Kf(i,t,e,n){let s=fc(we(i,t,e)),r=fc(we(i,t,n)),o=fc(we(e,n,i)),a=fc(we(e,n,t));return!!(s!==r&&o!==a||s===0&&dc(i,e,t)||r===0&&dc(i,n,t)||o===0&&dc(e,i,n)||a===0&&dc(e,t,n))}function dc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fc(i){return i>0?1:i<0?-1:0}function W0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jo(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function X0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jf(i,t){let e=jh(i.i,i.x,i.y),n=jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jd(i,t,e,n){let s=jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kh=class{static triangulate(t,e,n=2){return P0(t,e,n)}},br=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Kd(t),Jd(n,t);let o=t.length;e.forEach(Kd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Jd(n,e[c]);let a=Kh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Kd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Jo=class i extends Qt{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new z,f=new mt,m=new z,g=new z,_=new z,p=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-p,m.z=d*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(g)}for(let y=0;y<=e;y++){let v=n+y*h*s,x=Math.sin(v),b=Math.cos(v);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*x,u.y=t[M].y,u.z=t[M].x*b,o.push(u.x,u.y,u.z),f.x=y/e,f.y=M/(t.length-1),a.push(f.x,f.y);let T=c[3*M+0]*x,P=c[3*M+1],w=c[3*M+0]*b;l.push(T,P,w)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let x=v+y*t.length,b=x,M=x+t.length,T=x+t.length+1,P=x+1;r.push(b,M,P),r.push(T,P,M)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Si=class i extends Qt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){let y=d*f-o;for(let v=0;v<l;v++){let x=v*u-r;g.push(x,-y,0),_.push(0,0,1),p.push(v/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let v=y+l*d,x=y+l*(d+1),b=y+1+l*(d+1),M=y+1+l*d;m.push(v,x,M),m.push(x,b,M)}this.setIndex(m),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Or=class i extends Qt{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,m=new z,g=new mt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let d=r+p/n*o;m.x=u*Math.cos(d),m.y=u*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let d=0;d<n;d++){let y=d+p,v=y,x=y+n+1,b=y+n+2,M=y+1;a.push(v,x,M),a.push(x,b,M)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$o=class i extends Qt{constructor(t=new Nr([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),m=f.shape,g=f.holes;br.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,d=g.length;p<d;p++){let y=g[p];br.isClockWise(y)===!0&&(g[p]=y.reverse())}let _=br.triangulateShape(m,g);for(let p=0,d=g.length;p<d;p++){let y=g[p];m=m.concat(y)}for(let p=0,d=m.length;p<d;p++){let y=m[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,d=_.length;p<d;p++){let y=_[p],v=y[0]+u,x=y[1]+u,b=y[2]+u;n.push(v,x,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Y0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Y0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var wi=class i extends Qt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,m=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){let y=[],v=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(M+x,1-v),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let v=h[d][y+1],x=h[d][y],b=h[d+1][y],M=h[d+1][y+1];(d!==0||o>0)&&m.push(v,x,M),(d!==n-1||c<Math.PI)&&m.push(x,b,M)}this.setIndex(m),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Br=class i extends Qt{constructor(t=new qo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new mt,h=new z,u=[],f=[],m=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(m,2));function _(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),y(),d()}function p(v){h=t.getPointAt(v/e,h);let x=o.normals[v],b=o.binormals[v];for(let M=0;M<=s;M++){let T=M/s*Math.PI*2,P=Math.sin(T),w=-Math.cos(T);c.x=w*x.x+P*b.x,c.y=w*x.y+P*b.y,c.z=w*x.z+P*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let b=(s+1)*(v-1)+(x-1),M=(s+1)*v+(x-1),T=(s+1)*v+x,P=(s+1)*(v-1)+x;g.push(b,M,P),g.push(M,T,P)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Fe=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Lc=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Qo=class extends Ji{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function pc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,a=2*e-n;break;case Wh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gh:o=t,c=2*n-e;break;case Wh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,d=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-m)*p+(1.5+m)*_+.5*g,x=m*p-m*_;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+y*o[l+b]+v*o[c+b]+x*o[u+b];return r}},Fc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Oc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pc(e,this.TimeBufferType),this.values=pc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pc(t.times,Array),values:pc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case mc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Z0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=yc;var $i=class extends En{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Io;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Bc.prototype.ValueTypeName="color";var zc=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};zc.prototype.ValueTypeName="number";var kc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)_n.slerpFlat(r,0,o,l-a,o,l,c);return r}},ta=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends En{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Io;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Vc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$f=new Hc,Gc=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zr=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vh=new re,$d=new z,Qd=new z,Jh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ts=class extends Bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$h=class extends Jh{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wc=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bu="\\[\\]\\.:\\/",j0=new RegExp("["+bu+"]","g"),Su="[^"+bu+"]",K0="[^"+bu.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",Su),$0=/(WCOD+)?/.source.replace("WCOD",K0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),eg=new RegExp("^"+J0+$0+Q0+tg+"$"),ng=["material","materials","bones","map"],Qh=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j0,"")}static parseTrackName(t){let e=eg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Qh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vb=new Float32Array(1);var tf=new re,na=class{constructor(t,e,n=0,s=1/0){this.ray=new ji(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tf),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(ef),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(ef),n}};function ef(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)tu(r[o],t,e,!0)}}var kr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vr=class extends Cc{constructor(t=10,e=10,n=4473924,s=8947848){n=new Lt(n),s=new Lt(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let f=0,m=0,g=-a;f<=e;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let _=f===r?n:s;_.toArray(l,m),m+=3,_.toArray(l,m),m+=3,_.toArray(l,m),m+=3,_.toArray(l,m),m+=3}let h=new Qt;h.setAttribute("position",new Bt(c,3)),h.setAttribute("color",new Bt(l,3));let u=new Ji({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var ia=class extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wu(i,t,e,n){let s=ig(n);switch(e){case du:return i*t;case sl:return i*t/s.components*s.byteLength;case rl:return i*t/s.components*s.byteLength;case pu:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case fu:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case ul:return Math.max(i,16)*Math.max(t,8)/4;case cl:case hl:return Math.max(i,8)*Math.max(t,8)/2;case dl:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(i){switch(i){case $n:case cu:return{byteLength:1,components:1};case Hr:case lu:case Gr:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case ss:case el:case Qn:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fg(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let _=u[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Og=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,o_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,d_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,f_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,S_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,D_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ax=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Px=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Dx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ox=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:_g,alphatest_fragment:xg,alphatest_pars_fragment:yg,aomap_fragment:vg,aomap_pars_fragment:Mg,batching_pars_vertex:bg,batching_vertex:Sg,begin_vertex:wg,beginnormal_vertex:Tg,bsdfs:Eg,iridescence_fragment:Ag,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Dg,color_fragment:Lg,color_pars_fragment:Ug,color_pars_vertex:Ng,color_vertex:Fg,common:Og,cube_uv_reflection_fragment:Bg,defaultnormal_vertex:zg,displacementmap_pars_vertex:kg,displacementmap_vertex:Vg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Gg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:qg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:Zg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:o_,envmap_vertex:Kg,fog_vertex:Jg,fog_pars_vertex:$g,fog_fragment:Qg,fog_pars_fragment:t_,gradientmap_pars_fragment:e_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:a_,lights_toon_pars_fragment:c_,lights_phong_fragment:l_,lights_phong_pars_fragment:h_,lights_physical_fragment:u_,lights_physical_pars_fragment:d_,lights_fragment_begin:f_,lights_fragment_maps:p_,lights_fragment_end:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:__,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:y_,map_fragment:v_,map_pars_fragment:M_,map_particle_fragment:b_,map_particle_pars_fragment:S_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:T_,morphinstance_vertex:E_,morphcolor_vertex:A_,morphnormal_vertex:C_,morphtarget_pars_vertex:R_,morphtarget_vertex:P_,normal_fragment_begin:I_,normal_fragment_maps:D_,normal_pars_fragment:L_,normal_pars_vertex:U_,normal_vertex:N_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:B_,clearcoat_pars_fragment:z_,iridescence_pars_fragment:k_,opaque_fragment:V_,packing:H_,premultiplied_alpha_fragment:G_,project_vertex:W_,dithering_fragment:X_,dithering_pars_fragment:q_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:Z_,shadowmap_pars_fragment:j_,shadowmap_pars_vertex:K_,shadowmap_vertex:J_,shadowmask_pars_fragment:$_,skinbase_vertex:Q_,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:cx,uv_pars_fragment:lx,uv_pars_vertex:hx,uv_vertex:ux,worldpos_vertex:dx,background_vert:fx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:_x,cube_frag:xx,depth_vert:yx,depth_frag:vx,distanceRGBA_vert:Mx,distanceRGBA_frag:bx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ex,meshbasic_vert:Ax,meshbasic_frag:Cx,meshlambert_vert:Rx,meshlambert_frag:Px,meshmatcap_vert:Ix,meshmatcap_frag:Dx,meshnormal_vert:Lx,meshnormal_frag:Ux,meshphong_vert:Nx,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Vx,points_frag:Hx,shadow_vert:Gx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},St={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},hi={basic:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:tn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:tn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:tn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:tn([St.points,St.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:tn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:tn([St.common,St.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:tn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:tn([St.sprite,St.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:tn([St.common,St.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:tn([St.lights,St.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};hi.physical={uniforms:tn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Ol={r:0,b:0,g:0},Bs=new Jn,Yx=new re;function Zx(i,t,e,n,s,r,o){let a=new Lt(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1,b=g(v);b===null?d(a,c):b&&b.isColor&&(d(b,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===sa)?(h===void 0&&(h=new oe(new Ki(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Os(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bs.copy(x.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Bs)),h.material.toneMapped=ie.getTransfer(b.colorSpace)!==ue,(u!==b||f!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,m=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new oe(new Si(2,2),new wn({name:"BackgroundMaterial",uniforms:Os(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ie.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,m=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,x){v.getRGB(Ol,vu(i)),n.buffers.color.setClear(Ol.r,Ol.g,Ol.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:_,addToRenderList:p,dispose:y}}function jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,R,U,N,k){let E=!1,F=u(N,U,R);r!==F&&(r=F,l(r.object)),E=m(S,N,U,k),E&&g(S,N,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,x(S,R,U,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,U){let N=U.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let E=k[R.id];E===void 0&&(E={},k[R.id]=E);let F=E[N];return F===void 0&&(F=f(c()),E[N]=F),F}function f(S){let R=[],U=[],N=[];for(let k=0;k<e;k++)R[k]=0,U[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:N,object:S,attributes:{},index:null}}function m(S,R,U,N){let k=r.attributes,E=R.attributes,F=0,X=U.getAttributes();for(let D in X)if(X[D].location>=0){let O=k[D],tt=E[D];if(tt===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),O===void 0||O.attribute!==tt||tt&&O.data!==tt.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(S,R,U,N){let k={},E=R.attributes,F=0,X=U.getAttributes();for(let D in X)if(X[D].location>=0){let O=E[D];O===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(O=S.instanceColor));let tt={};tt.attribute=O,O&&O.data&&(tt.data=O.data),k[D]=tt,F++}r.attributes=k,r.attributesNum=F,r.index=N}function _(){let S=r.newAttributes;for(let R=0,U=S.length;R<U;R++)S[R]=0}function p(S){d(S,0)}function d(S,R){let U=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;U[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),k[S]!==R&&(i.vertexAttribDivisor(S,R),k[S]=R)}function y(){let S=r.newAttributes,R=r.enabledAttributes;for(let U=0,N=R.length;U<N;U++)R[U]!==S[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function v(S,R,U,N,k,E,F){F===!0?i.vertexAttribIPointer(S,R,U,k,E):i.vertexAttribPointer(S,R,U,N,k,E)}function x(S,R,U,N){_();let k=N.attributes,E=U.getAttributes(),F=R.defaultAttributeValues;for(let X in E){let D=E[X];if(D.location>=0){let Y=k[X];if(Y===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){let O=Y.normalized,tt=Y.itemSize,q=t.get(Y);if(q===void 0)continue;let st=q.buffer,et=q.type,Z=q.bytesPerElement,B=et===i.INT||et===i.UNSIGNED_INT||Y.gpuType===el;if(Y.isInterleavedBufferAttribute){let H=Y.data,Q=H.stride,rt=Y.offset;if(H.isInstancedInterleavedBuffer){for(let $=0;$<D.locationSize;$++)d(D.location+$,H.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let $=0;$<D.locationSize;$++)p(D.location+$);i.bindBuffer(i.ARRAY_BUFFER,st);for(let $=0;$<D.locationSize;$++)v(D.location+$,tt/D.locationSize,et,O,Q*Z,(rt+tt/D.locationSize*$)*Z,B)}else{if(Y.isInstancedBufferAttribute){for(let H=0;H<D.locationSize;H++)d(D.location+H,Y.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let H=0;H<D.locationSize;H++)p(D.location+H);i.bindBuffer(i.ARRAY_BUFFER,st);for(let H=0;H<D.locationSize;H++)v(D.location+H,tt/D.locationSize,et,O,tt*Z,tt/D.locationSize*H*Z,B)}}else if(F!==void 0){let O=F[X];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(D.location,O);break;case 3:i.vertexAttrib3fv(D.location,O);break;case 4:i.vertexAttrib4fv(D.location,O);break;default:i.vertexAttrib1fv(D.location,O)}}}}y()}function b(){P();for(let S in n){let R=n[S];for(let U in R){let N=R[U];for(let k in N)h(N[k].object),delete N[k];delete R[U]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let U in R){let N=R[U];for(let k in N)h(N[k].object),delete N[k];delete R[U]}delete n[S.id]}function T(S){for(let R in n){let U=n[R];if(U[S.id]===void 0)continue;let N=U[S.id];for(let k in N)h(N[k].object),delete N[k];delete U[S.id]}}function P(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Kx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function c(l,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==$n&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Qn&&!P)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:b,maxSamples:M}}function $x(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,v=y*4,x=d.clippingState||null;c.value=x,x=h(g,f,v,m);for(let b=0;b!==v;++b)x[b]=e[b];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let d=m+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,x=m;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Qx(i){let t=new WeakMap;function e(o,a){return a===$c?o.mapping=Us:a===Qc&&(o.mapping=Ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Qc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new wc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yr=4,Qf=[.125,.215,.35,.446,.526,.582],Vs=20,Tu=new ts,tp=new Lt,Eu=null,Au=0,Cu=0,Ru=!1,ks=(1+Math.sqrt(5))/2,qr=1/ks,ep=[new z(-ks,qr,0),new z(ks,qr,0),new z(-qr,0,ks),new z(qr,0,ks),new z(0,ks,-qr),new z(0,ks,qr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],t1=new z,kl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=t1}=r;Eu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eu,Au,Cu),this._renderer.xr.enabled=Ru,t.scissorTest=!1,Bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:Gr,format:Fn,colorSpace:Es,depthBuffer:!1},s=np(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=n1(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Tu)}_sceneToCubeUV(t,e,n,s,r){let c=new pn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(tp),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Ne({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),p=new oe(new Ki,_),d=!1,y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,d=!0):(_.color.copy(tp),d=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;Bl(s,x*b,v>2?b:0,b,b),u.setRenderTarget(s),d&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Bl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Tu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ep[(s-r-1)%ep.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Vs-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Vs;p>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vs}`);let d=[],y=0;for(let T=0;T<Vs;++T){let P=T/_,w=Math.exp(-P*P/2);d.push(w),T===0?y+=w:T<p&&(y+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[s],b=3*x*(s>v-Yr?s-v+Yr:0),M=4*(this._cubeSize-x);Bl(e,b,M,3*x,2*x),c.setRenderTarget(e),c.render(u,Tu)}};function e1(i){let t=[],e=[],n=[],s=i,r=i-Yr+1+Qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Yr?c=Qf[o-i+Yr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,p=2,d=1,y=new Float32Array(_*g*m),v=new Float32Array(p*g*m),x=new Float32Array(d*g*m);for(let M=0;M<m;M++){let T=M%3*2/3-1,P=M>2?0:-1,w=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(w,_*g*M),v.set(f,p*g*M);let S=[M,M,M,M,M,M];x.set(S,d*g*M)}let b=new Qt;b.setAttribute("position",new xe(y,_)),b.setAttribute("uv",new xe(v,p)),b.setAttribute("faceIndex",new xe(x,d)),t.push(b),s>Yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function np(i,t,e){let n=new ci(i,t,e);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function n1(i,t,e){let n=new Float32Array(Vs),s=new z(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function ip(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function sp(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function zu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function i1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===Qc,h=c===Us||c===Ns;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new kl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new kl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function s1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function r1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER)}function l(u){let f=[],m=u.index,g=u.attributes.position,_=0;if(m!==null){let y=m.array;_=m.version;for(let v=0,x=y.length;v<x;v+=3){let b=y[v+0],M=y[v+1],T=y[v+2];f.push(b,M,M,T,T,b)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let b=v+0,M=v+1,T=v+2;f.push(b,M,M,T,T,b)}}else return;let p=new(yu(f)?Oo:Fo)(f,1);p.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function o1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function l(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*o,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,n,1)}function u(f,m,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*_[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function a1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c1(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*b*4*u),T=new No(M,x,b,u);T.type=Qn,T.needsUpdate=!0;let P=v*4;for(let S=0;S<u;S++){let R=p[S],U=d[S],N=y[S],k=x*b*4*S;for(let E=0;E<R.count;E++){let F=E*P;m===!0&&(s.fromBufferAttribute(R,E),M[k+F+0]=s.x,M[k+F+1]=s.y,M[k+F+2]=s.z,M[k+F+3]=0),g===!0&&(s.fromBufferAttribute(U,E),M[k+F+4]=s.x,M[k+F+5]=s.y,M[k+F+6]=s.z,M[k+F+7]=0),_===!0&&(s.fromBufferAttribute(N,E),M[k+F+8]=s.x,M[k+F+9]=s.y,M[k+F+10]=s.z,M[k+F+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new mt(x,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function l1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Sp=new an,rp=new Vo(1,1),wp=new No,Tp=new bc,Ep=new zo,op=[],ap=[],cp=new Float32Array(16),lp=new Float32Array(9),hp=new Float32Array(4);function jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),Be(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),Be(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),Be(e,n)}}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rp.compareFunction=gu,r=rp):r=Sp,e.setTexture2D(t||r,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tp,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ep,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wp,s)}function R1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return x1;case 35668:case 35672:return y1;case 35669:case 35673:return v1;case 5125:return M1;case 36294:return b1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return C1}}function P1(i,t){i.uniform1fv(this.addr,t)}function I1(i,t){let e=jr(t,this.size,2);i.uniform2fv(this.addr,e)}function D1(i,t){let e=jr(t,this.size,3);i.uniform3fv(this.addr,e)}function L1(i,t){let e=jr(t,this.size,4);i.uniform4fv(this.addr,e)}function U1(i,t){let e=jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N1(i,t){let e=jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F1(i,t){let e=jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O1(i,t){i.uniform1iv(this.addr,t)}function B1(i,t){i.uniform2iv(this.addr,t)}function z1(i,t){i.uniform3iv(this.addr,t)}function k1(i,t){i.uniform4iv(this.addr,t)}function V1(i,t){i.uniform1uiv(this.addr,t)}function H1(i,t){i.uniform2uiv(this.addr,t)}function G1(i,t){i.uniform3uiv(this.addr,t)}function W1(i,t){i.uniform4uiv(this.addr,t)}function X1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sp,r[o])}function q1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tp,r[o])}function Y1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ep,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wp,r[o])}function j1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return D1;case 35666:return L1;case 35674:return U1;case 35675:return N1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return k1;case 5125:return V1;case 36294:return H1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}var Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R1(e.type)}},Du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j1(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function up(i,t){i.seq.push(t),i.map[t.id]=t}function K1(i,t,e){let n=i.name,s=n.length;for(Pu.lastIndex=0;;){let r=Pu.exec(n),o=Pu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){up(e,l===void 0?new Iu(a,i,t):new Du(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Lu(a),up(e,u)),e=u}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);K1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J1=37297,$1=0;function Q1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fp=new Yt;function ty(i){ie._getMatrix(fp,ie.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Do:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Q1(i.getShaderSource(t),a)}else return r}function ey(i,t){let e=ty(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ny(i,t){let e;switch(t){case Ef:e="Linear";break;case Af:e="Reinhard";break;case Cf:e="Cineon";break;case Rf:e="ACESFilmic";break;case If:e="AgX";break;case Df:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new z;function iy(){ie.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function ry(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function oy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ha(i){return i!==""}function mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(ay,ly)}var cy=new Map;function ly(i,t){let e=Kt[t];if(e===void 0){let n=cy.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uu(e)}var hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(hy,uy)}function uy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function fy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function py(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ns:t="ENVMAP_MODE_REFRACTION";break}return t}function my(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case wf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function gy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _y(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=dy(e),l=fy(e),h=py(e),u=my(e),f=gy(e),m=sy(e),g=ry(r),_=s.createProgram(),p,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ha).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ha).join(`
`),d.length>0&&(d+=`
`)):(p=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),d=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,ey("linearToOutputTexel",e.outputColorSpace),iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=Uu(o),o=mp(o,e),o=gp(o,e),a=Uu(a),a=mp(a,e),a=gp(a,e),o=_p(o),a=_p(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+p+o,x=y+d+a,b=dp(s,s.VERTEX_SHADER,v),M=dp(s,s.FRAGMENT_SHADER,x);s.attachShader(_,b),s.attachShader(_,M),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(M)||"",E=U.trim(),F=N.trim(),X=k.trim(),D=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,M);else{let O=pp(s,b,"vertex"),tt=pp(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+E+`
`+O+`
`+tt)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(F===""||X==="")&&(Y=!1);Y&&(R.diagnostics={runnable:D,programLog:E,vertexShader:{log:F,prefix:p},fragmentShader:{log:X,prefix:d}})}s.deleteShader(b),s.deleteShader(M),P=new Zr(s,_),w=oy(s,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,J1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=M,this}var xy=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fu(t),e.set(t,n)),n}},Fu=class{constructor(t){this.id=xy++,this.code=t,this.usedTimes=0}};function yy(i,t,e,n,s,r,o){let a=new Cr,c=new Nu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,S,R,U,N){let k=U.fog,E=N.geometry,F=w.isMeshStandardMaterial?U.environment:null,X=(w.isMeshStandardMaterial?e:t).get(w.envMap||F),D=X&&X.mapping===sa?X.image.height:null,Y=g[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let O=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,tt=O!==void 0?O.length:0,q=0;E.morphAttributes.position!==void 0&&(q=1),E.morphAttributes.normal!==void 0&&(q=2),E.morphAttributes.color!==void 0&&(q=3);let st,et,Z,B;if(Y){let se=hi[Y];st=se.vertexShader,et=se.fragmentShader}else st=w.vertexShader,et=w.fragmentShader,c.update(w),Z=c.getVertexShaderID(w),B=c.getFragmentShaderID(w);let H=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),rt=N.isInstancedMesh===!0,$=N.isBatchedMesh===!0,lt=!!w.map,Tt=!!w.matcap,L=!!X,_t=!!w.aoMap,vt=!!w.lightMap,Et=!!w.bumpMap,xt=!!w.normalMap,te=!!w.displacementMap,Pt=!!w.emissiveMap,qt=!!w.metalnessMap,be=!!w.roughnessMap,jt=w.anisotropy>0,I=w.clearcoat>0,A=w.dispersion>0,j=w.iridescence>0,it=w.sheen>0,ct=w.transmission>0,nt=jt&&!!w.anisotropyMap,Ft=I&&!!w.clearcoatMap,gt=I&&!!w.clearcoatNormalMap,Nt=I&&!!w.clearcoatRoughnessMap,At=j&&!!w.iridescenceMap,ft=j&&!!w.iridescenceThicknessMap,yt=it&&!!w.sheenColorMap,zt=it&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,Mt=!!w.specularColorMap,Xt=!!w.specularIntensityMap,V=ct&&!!w.transmissionMap,ut=ct&&!!w.thicknessMap,pt=!!w.gradientMap,wt=!!w.alphaMap,ht=w.alphaTest>0,ot=!!w.alphaHash,Dt=!!w.extensions,Wt=Ei;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let de={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:st,fragmentShader:et,defines:w.defines,customVertexShaderID:Z,customFragmentShaderID:B,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:$,batchingColor:$&&N._colorsTexture!==null,instancing:rt,instancingColor:rt&&N.instanceColor!==null,instancingMorph:rt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Es,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:Tt,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:D,aoMap:_t,lightMap:vt,bumpMap:Et,normalMap:xt,displacementMap:f&&te,emissiveMap:Pt,normalMapObjectSpace:xt&&w.normalMapType===Ff,normalMapTangentSpace:xt&&w.normalMapType===mu,metalnessMap:qt,roughnessMap:be,anisotropy:jt,anisotropyMap:nt,clearcoat:I,clearcoatMap:Ft,clearcoatNormalMap:gt,clearcoatRoughnessMap:Nt,dispersion:A,iridescence:j,iridescenceMap:At,iridescenceThicknessMap:ft,sheen:it,sheenColorMap:yt,sheenRoughnessMap:zt,specularMap:Ut,specularColorMap:Mt,specularIntensityMap:Xt,transmission:ct,transmissionMap:V,thicknessMap:ut,gradientMap:pt,opaque:w.transparent===!1&&w.blending===ws&&w.alphaToCoverage===!1,alphaMap:wt,alphaTest:ht,alphaHash:ot,combine:w.combine,mapUv:lt&&_(w.map.channel),aoMapUv:_t&&_(w.aoMap.channel),lightMapUv:vt&&_(w.lightMap.channel),bumpMapUv:Et&&_(w.bumpMap.channel),normalMapUv:xt&&_(w.normalMap.channel),displacementMapUv:te&&_(w.displacementMap.channel),emissiveMapUv:Pt&&_(w.emissiveMap.channel),metalnessMapUv:qt&&_(w.metalnessMap.channel),roughnessMapUv:be&&_(w.roughnessMap.channel),anisotropyMapUv:nt&&_(w.anisotropyMap.channel),clearcoatMapUv:Ft&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(w.sheenRoughnessMap.channel),specularMapUv:Ut&&_(w.specularMap.channel),specularColorMapUv:Mt&&_(w.specularColorMap.channel),specularIntensityMapUv:Xt&&_(w.specularIntensityMap.channel),transmissionMapUv:V&&_(w.transmissionMap.channel),thicknessMapUv:ut&&_(w.thicknessMap.channel),alphaMapUv:wt&&_(w.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(xt||jt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!E.attributes.uv&&(lt||wt),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:N.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:Pt&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Re,flipSided:w.side===Ye,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)S.push(R),S.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(S,w),v(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let S=g[w.type],R;if(S){let U=hi[S];R=Yf.clone(U.uniforms)}else R=w.uniforms;return R}function b(w,S){let R;for(let U=0,N=h.length;U<N;U++){let k=h[U];if(k.cacheKey===S){R=k,++R.usedTimes;break}}return R===void 0&&(R=new _y(i,S,w,r),h.push(R)),R}function M(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:P}}function vy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function My(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,m,g,_,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),t++,d}function a(u,f,m,g,_,p){let d=o(u,f,m,g,_,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(u,f,m,g,_,p){let d=o(u,f,m,g,_,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||My),n.length>1&&n.sort(f||yp),s.length>1&&s.sort(f||yp)}function h(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function by(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vp,i.set(n,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Lt};break;case"SpotLight":e={position:new z,direction:new z,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ty=0;function Ey(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ay(i){let t=new Sy,e=wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new re,o=new re;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,y=0,v=0,x=0,b=0,M=0,T=0;l.sort(Ey);for(let w=0,S=l.length;w<S;w++){let R=l[w],U=R.color,N=R.intensity,k=R.distance,E=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*N,u+=U.g*N,f+=U.b*N;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],N);T++}else if(R.isDirectionalLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,D=e.get(R);D.shadowIntensity=X.intensity,D.shadowBias=X.bias,D.shadowNormalBias=X.normalBias,D.shadowRadius=X.radius,D.shadowMapSize=X.mapSize,n.directionalShadow[m]=D,n.directionalShadowMap[m]=E,n.directionalShadowMatrix[m]=R.shadow.matrix,y++}n.directional[m]=F,m++}else if(R.isSpotLight){let F=t.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(U).multiplyScalar(N),F.distance=k,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;let X=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,X.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[_]=X.matrix,R.castShadow){let D=e.get(R);D.shadowIntensity=X.intensity,D.shadowBias=X.bias,D.shadowNormalBias=X.normalBias,D.shadowRadius=X.radius,D.shadowMapSize=X.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=E,x++}_++}else if(R.isRectAreaLight){let F=t.get(R);F.color.copy(U).multiplyScalar(N),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=F,p++}else if(R.isPointLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let X=R.shadow,D=e.get(R);D.shadowIntensity=X.intensity,D.shadowBias=X.bias,D.shadowNormalBias=X.normalBias,D.shadowRadius=X.radius,D.shadowMapSize=X.mapSize,D.shadowCameraNear=X.camera.near,D.shadowCameraFar=X.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=E,n.pointShadowMatrix[g]=R.shadow.matrix,v++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=t.get(R);F.skyColor.copy(R.color).multiplyScalar(N),F.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[d]=F,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==b||P.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=b,P.numLightProbes=T,n.version=Ty++)}function c(l,h){let u=0,f=0,m=0,g=0,_=0,p=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let v=l[d];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(v.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Mp(i){let t=new Ay(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mp(i),t.set(s,[a])):r>=o.length?(a=new Mp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Iy(i,t,e){let n=new Dr,s=new mt,r=new mt,o=new Ee,a=new Lc({depthPacking:Nf}),c=new Uc,l={},h=e.maxTextureSize,u={[Zn]:Ye,[Ye]:Zn,[Re]:Re},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Ry,fragmentShader:Py}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let d=this.type;this.render=function(M,T,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ti),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=d!==li&&this.type===li,k=d===li&&this.type!==li;for(let E=0,F=M.length;E<F;E++){let X=M[E],D=X.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Y=D.getFrameExtents();if(s.multiply(Y),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,D.mapSize.y=r.y)),D.map===null||N===!0||k===!0){let tt=this.type!==li?{minFilter:gn,magFilter:gn}:{};D.map!==null&&D.map.dispose(),D.map=new ci(s.x,s.y,tt),D.map.texture.name=X.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let O=D.getViewportCount();for(let tt=0;tt<O;tt++){let q=D.getViewport(tt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(o),D.updateMatrices(X,tt),n=D.getFrustum(),x(T,P,D.camera,X,this.type)}D.isPointLightShadow!==!0&&this.type===li&&y(D,P),D.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(w,S,R)};function y(M,T){let P=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ci(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,_,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,P,m,_,null)}function v(M,T,P,w){let S=null,R=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)S=R;else if(S=P.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=S.uuid,N=T.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let E=k[N];E===void 0&&(E=S.clone(),k[N]=E,T.addEventListener("dispose",b)),S=E}if(S.visible=T.visible,S.wireframe=T.wireframe,w===li?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=P}return S}function x(M,T,P,w,S){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===li)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let N=t.update(M),k=M.material;if(Array.isArray(k)){let E=N.groups;for(let F=0,X=E.length;F<X;F++){let D=E[F],Y=k[D.materialIndex];if(Y&&Y.visible){let O=v(M,Y,w,S);M.onBeforeShadow(i,M,T,P,N,O,D),i.renderBufferDirect(P,null,N,O,M,D),M.onAfterShadow(i,M,T,P,N,O,D)}}}else if(k.visible){let E=v(M,k,w,S);M.onBeforeShadow(i,M,T,P,N,E,null),i.renderBufferDirect(P,null,N,E,M,null),M.onAfterShadow(i,M,T,P,N,E,null)}}let U=M.children;for(let N=0,k=U.length;N<k;N++)x(U[N],T,P,w,S)}function b(M){M.target.removeEventListener("dispose",b);for(let P in l){let w=l[P],S=M.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Dy={[Xc]:qc,[Yc]:Kc,[Zc]:Jc,[Ts]:jc,[qc]:Xc,[Kc]:Yc,[Jc]:Zc,[jc]:Ts};function Ly(i,t){function e(){let V=!1,ut=new Ee,pt=null,wt=new Ee(0,0,0,0);return{setMask:function(ht){pt!==ht&&!V&&(i.colorMask(ht,ht,ht,ht),pt=ht)},setLocked:function(ht){V=ht},setClear:function(ht,ot,Dt,Wt,de){de===!0&&(ht*=Wt,ot*=Wt,Dt*=Wt),ut.set(ht,ot,Dt,Wt),wt.equals(ut)===!1&&(i.clearColor(ht,ot,Dt,Wt),wt.copy(ut))},reset:function(){V=!1,pt=null,wt.set(-1,0,0,0)}}}function n(){let V=!1,ut=!1,pt=null,wt=null,ht=null;return{setReversed:function(ot){if(ut!==ot){let Dt=t.get("EXT_clip_control");ot?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ut=ot;let Wt=ht;ht=null,this.setClear(Wt)}},getReversed:function(){return ut},setTest:function(ot){ot?H(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(ot){pt!==ot&&!V&&(i.depthMask(ot),pt=ot)},setFunc:function(ot){if(ut&&(ot=Dy[ot]),wt!==ot){switch(ot){case Xc:i.depthFunc(i.NEVER);break;case qc:i.depthFunc(i.ALWAYS);break;case Yc:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Zc:i.depthFunc(i.EQUAL);break;case jc:i.depthFunc(i.GEQUAL);break;case Kc:i.depthFunc(i.GREATER);break;case Jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=ot}},setLocked:function(ot){V=ot},setClear:function(ot){ht!==ot&&(ut&&(ot=1-ot),i.clearDepth(ot),ht=ot)},reset:function(){V=!1,pt=null,wt=null,ht=null,ut=!1}}}function s(){let V=!1,ut=null,pt=null,wt=null,ht=null,ot=null,Dt=null,Wt=null,de=null;return{setTest:function(se){V||(se?H(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(se){ut!==se&&!V&&(i.stencilMask(se),ut=se)},setFunc:function(se,vn,In){(pt!==se||wt!==vn||ht!==In)&&(i.stencilFunc(se,vn,In),pt=se,wt=vn,ht=In)},setOp:function(se,vn,In){(ot!==se||Dt!==vn||Wt!==In)&&(i.stencilOp(se,vn,In),ot=se,Dt=vn,Wt=In)},setLocked:function(se){V=se},setClear:function(se){de!==se&&(i.clearStencil(se),de=se)},reset:function(){V=!1,ut=null,pt=null,wt=null,ht=null,ot=null,Dt=null,Wt=null,de=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,y=null,v=null,x=null,b=null,M=null,T=new Lt(0,0,0),P=0,w=!1,S=null,R=null,U=null,N=null,k=null,E=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=X>=1):D.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=X>=2);let Y=null,O={},tt=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),st=new Ee().fromArray(tt),et=new Ee().fromArray(q);function Z(V,ut,pt,wt){let ht=new Uint8Array(4),ot=i.createTexture();i.bindTexture(V,ot),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<pt;Dt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(ut+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ot}let B={};B[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Ts),Et(!1),xt(eu),H(i.CULL_FACE),_t(Ti);function H(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Q(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function rt(V,ut){return u[V]!==ut?(i.bindFramebuffer(V,ut),u[V]=ut,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function $(V,ut){let pt=m,wt=!1;if(V){pt=f.get(ut),pt===void 0&&(pt=[],f.set(ut,pt));let ht=V.textures;if(pt.length!==ht.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Dt=ht.length;ot<Dt;ot++)pt[ot]=i.COLOR_ATTACHMENT0+ot;pt.length=ht.length,wt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(pt)}function lt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let Tt={[Zi]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};Tt[lf]=i.MIN,Tt[hf]=i.MAX;let L={[uf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[gc]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(V,ut,pt,wt,ht,ot,Dt,Wt,de,se){if(V===Ti){_===!0&&(Q(i.BLEND),_=!1);return}if(_===!1&&(H(i.BLEND),_=!0),V!==of){if(V!==p||se!==w){if((d!==Zi||x!==Zi)&&(i.blendEquation(i.FUNC_ADD),d=Zi,x=Zi),se)switch(V){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,v=null,b=null,M=null,T.set(0,0,0),P=0,p=V,w=se}return}ht=ht||ut,ot=ot||pt,Dt=Dt||wt,(ut!==d||ht!==x)&&(i.blendEquationSeparate(Tt[ut],Tt[ht]),d=ut,x=ht),(pt!==y||wt!==v||ot!==b||Dt!==M)&&(i.blendFuncSeparate(L[pt],L[wt],L[ot],L[Dt]),y=pt,v=wt,b=ot,M=Dt),(Wt.equals(T)===!1||de!==P)&&(i.blendColor(Wt.r,Wt.g,Wt.b,de),T.copy(Wt),P=de),p=V,w=!1}function vt(V,ut){V.side===Re?Q(i.CULL_FACE):H(i.CULL_FACE);let pt=V.side===Ye;ut&&(pt=!pt),Et(pt),V.blending===ws&&V.transparent===!1?_t(Ti):_t(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let wt=V.stencilWrite;a.setTest(wt),wt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Pt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function xt(V){V!==nf?(H(i.CULL_FACE),V!==R&&(V===eu?i.cullFace(i.BACK):V===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),R=V}function te(V){V!==U&&(F&&i.lineWidth(V),U=V)}function Pt(V,ut,pt){V?(H(i.POLYGON_OFFSET_FILL),(N!==ut||k!==pt)&&(i.polygonOffset(ut,pt),N=ut,k=pt)):Q(i.POLYGON_OFFSET_FILL)}function qt(V){V?H(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function be(V){V===void 0&&(V=i.TEXTURE0+E-1),Y!==V&&(i.activeTexture(V),Y=V)}function jt(V,ut,pt){pt===void 0&&(Y===null?pt=i.TEXTURE0+E-1:pt=Y);let wt=O[pt];wt===void 0&&(wt={type:void 0,texture:void 0},O[pt]=wt),(wt.type!==V||wt.texture!==ut)&&(Y!==pt&&(i.activeTexture(pt),Y=pt),i.bindTexture(V,ut||B[V]),wt.type=V,wt.texture=ut)}function I(){let V=O[Y];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(V){st.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),st.copy(V))}function zt(V){et.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),et.copy(V))}function Ut(V,ut){let pt=l.get(ut);pt===void 0&&(pt=new WeakMap,l.set(ut,pt));let wt=pt.get(V);wt===void 0&&(wt=i.getUniformBlockIndex(ut,V.name),pt.set(V,wt))}function Mt(V,ut){let wt=l.get(ut).get(V);c.get(ut)!==wt&&(i.uniformBlockBinding(ut,wt,V.__bindingPointIndex),c.set(ut,wt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,O={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,y=null,v=null,x=null,b=null,M=null,T=new Lt(0,0,0),P=0,w=!1,S=null,R=null,U=null,N=null,k=null,st.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:Q,bindFramebuffer:rt,drawBuffers:$,useProgram:lt,setBlending:_t,setMaterial:vt,setFlipSided:Et,setCullFace:xt,setLineWidth:te,setPolygonOffset:Pt,setScissorTest:qt,activeTexture:be,bindTexture:jt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:j,texImage2D:At,texImage3D:ft,updateUBOMapping:Ut,uniformBlockBinding:Mt,texStorage2D:gt,texStorage3D:Nt,texSubImage2D:it,texSubImage3D:ct,compressedTexSubImage2D:nt,compressedTexSubImage3D:Ft,scissor:yt,viewport:zt,reset:Xt}}function Uy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return m?new OffscreenCanvas(I,A):Uo("canvas")}function _(I,A,j){let it=1,ct=jt(I);if((ct.width>j||ct.height>j)&&(it=j/Math.max(ct.width,ct.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(it*ct.width),Ft=Math.floor(it*ct.height);u===void 0&&(u=g(nt,Ft));let gt=A?g(nt,Ft):u;return gt.width=nt,gt.height=Ft,gt.getContext("2d").drawImage(I,0,0,nt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+nt+"x"+Ft+")."),gt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),I;return I}function p(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,A,j,it,ct=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=A;if(A===i.RED&&(j===i.FLOAT&&(nt=i.R32F),j===i.HALF_FLOAT&&(nt=i.R16F),j===i.UNSIGNED_BYTE&&(nt=i.R8)),A===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.R8UI),j===i.UNSIGNED_SHORT&&(nt=i.R16UI),j===i.UNSIGNED_INT&&(nt=i.R32UI),j===i.BYTE&&(nt=i.R8I),j===i.SHORT&&(nt=i.R16I),j===i.INT&&(nt=i.R32I)),A===i.RG&&(j===i.FLOAT&&(nt=i.RG32F),j===i.HALF_FLOAT&&(nt=i.RG16F),j===i.UNSIGNED_BYTE&&(nt=i.RG8)),A===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RG8UI),j===i.UNSIGNED_SHORT&&(nt=i.RG16UI),j===i.UNSIGNED_INT&&(nt=i.RG32UI),j===i.BYTE&&(nt=i.RG8I),j===i.SHORT&&(nt=i.RG16I),j===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),j===i.UNSIGNED_INT&&(nt=i.RGB32UI),j===i.BYTE&&(nt=i.RGB8I),j===i.SHORT&&(nt=i.RGB16I),j===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),j===i.UNSIGNED_INT&&(nt=i.RGBA32UI),j===i.BYTE&&(nt=i.RGBA8I),j===i.SHORT&&(nt=i.RGBA16I),j===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),A===i.RGBA){let Ft=ct?Do:ie.getTransfer(it);j===i.FLOAT&&(nt=i.RGBA32F),j===i.HALF_FLOAT&&(nt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(nt=Ft===ue?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(I,A){let j;return I?A===null||A===ss||A===Wr?j=i.DEPTH24_STENCIL8:A===Qn?j=i.DEPTH32F_STENCIL8:A===Hr&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ss||A===Wr?j=i.DEPTH_COMPONENT24:A===Qn?j=i.DEPTH_COMPONENT32F:A===Hr&&(j=i.DEPTH_COMPONENT16),j}function b(I,A){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==jn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function M(I){let A=I.target;A.removeEventListener("dispose",M),P(A),A.isVideoTexture&&h.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),S(A)}function P(I){let A=n.get(I);if(A.__webglInit===void 0)return;let j=I.source,it=f.get(j);if(it){let ct=it[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(I),Object.keys(it).length===0&&f.delete(j)}n.remove(I)}function w(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let j=I.source,it=f.get(j);delete it[A.__cacheKey],o.memory.textures--}function S(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let ct=0;ct<A.__webglFramebuffer[it].length;ct++)i.deleteFramebuffer(A.__webglFramebuffer[it][ct]);else i.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)i.deleteFramebuffer(A.__webglFramebuffer[it]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let j=I.textures;for(let it=0,ct=j.length;it<ct;it++){let nt=n.get(j[it]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(j[it])}n.remove(I)}let R=0;function U(){R=0}function N(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function k(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function E(I,A){let j=n.get(I);if(I.isVideoTexture&&qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){let it=I.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(j,I,A);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+A)}function F(I,A){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){B(j,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+A)}function X(I,A){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){B(j,I,A);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+A)}function D(I,A){let j=n.get(I);if(I.version>0&&j.__version!==I.version){H(j,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+A)}let Y={[Sr]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},O={[gn]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},tt={[Of]:i.NEVER,[Gf]:i.ALWAYS,[Bf]:i.LESS,[gu]:i.LEQUAL,[zf]:i.EQUAL,[Hf]:i.GEQUAL,[kf]:i.GREATER,[Vf]:i.NOTEQUAL};function q(I,A){if(A.type===Qn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===jn||A.magFilter===tl||A.magFilter===ra||A.magFilter===is||A.minFilter===jn||A.minFilter===tl||A.minFilter===ra||A.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,O[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,O[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,tt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===gn||A.minFilter!==ra&&A.minFilter!==is||A.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function st(I,A){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",M));let it=A.source,ct=f.get(it);ct===void 0&&(ct={},f.set(it,ct));let nt=k(A);if(nt!==I.__cacheKey){ct[nt]===void 0&&(ct[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ct[nt].usedTimes++;let Ft=ct[I.__cacheKey];Ft!==void 0&&(ct[I.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(A)),I.__cacheKey=nt,I.__webglTexture=ct[nt].texture}return j}function et(I,A,j){return Math.floor(Math.floor(I/j)/A)}function Z(I,A,j,it){let nt=I.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,j,it,A.data);else{nt.sort((ft,yt)=>ft.start-yt.start);let Ft=0;for(let ft=1;ft<nt.length;ft++){let yt=nt[Ft],zt=nt[ft],Ut=yt.start+yt.count,Mt=et(zt.start,A.width,4),Xt=et(yt.start,A.width,4);zt.start<=Ut+1&&Mt===Xt&&et(zt.start+zt.count-1,A.width,4)===Mt?yt.count=Math.max(yt.count,zt.start+zt.count-yt.start):(++Ft,nt[Ft]=zt)}nt.length=Ft+1;let gt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),At=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ft=0,yt=nt.length;ft<yt;ft++){let zt=nt[ft],Ut=Math.floor(zt.start/4),Mt=Math.ceil(zt.count/4),Xt=Ut%A.width,V=Math.floor(Ut/A.width),ut=Mt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,Xt,V,ut,pt,j,it,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function B(I,A,j){let it=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=i.TEXTURE_3D);let ct=st(I,A),nt=A.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+j);let Ft=n.get(nt);if(nt.version!==Ft.__version||ct===!0){e.activeTexture(i.TEXTURE0+j);let gt=ie.getPrimaries(ie.workingColorSpace),Nt=A.colorSpace===Ai?null:ie.getPrimaries(A.colorSpace),At=A.colorSpace===Ai||gt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let ft=_(A.image,!1,s.maxTextureSize);ft=be(A,ft);let yt=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),Ut=v(A.internalFormat,yt,zt,A.colorSpace,A.isVideoTexture);q(it,A);let Mt,Xt=A.mipmaps,V=A.isVideoTexture!==!0,ut=Ft.__version===void 0||ct===!0,pt=nt.dataReady,wt=b(A,ft);if(A.isDepthTexture)Ut=x(A.format===Xr,A.type),ut&&(V?e.texStorage2D(i.TEXTURE_2D,1,Ut,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ft.width,ft.height,0,yt,zt,null));else if(A.isDataTexture)if(Xt.length>0){V&&ut&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,Xt[0].width,Xt[0].height);for(let ht=0,ot=Xt.length;ht<ot;ht++)Mt=Xt[ht],V?pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,yt,zt,Mt.data):e.texImage2D(i.TEXTURE_2D,ht,Ut,Mt.width,Mt.height,0,yt,zt,Mt.data);A.generateMipmaps=!1}else V?(ut&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,ft.width,ft.height),pt&&Z(A,ft,yt,zt)):e.texImage2D(i.TEXTURE_2D,0,Ut,ft.width,ft.height,0,yt,zt,ft.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Ut,Xt[0].width,Xt[0].height,ft.depth);for(let ht=0,ot=Xt.length;ht<ot;ht++)if(Mt=Xt[ht],A.format!==Fn)if(yt!==null)if(V){if(pt)if(A.layerUpdates.size>0){let Dt=wu(Mt.width,Mt.height,A.format,A.type);for(let Wt of A.layerUpdates){let de=Mt.data.subarray(Wt*Dt/Mt.data.BYTES_PER_ELEMENT,(Wt+1)*Dt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Wt,Mt.width,Mt.height,1,yt,de)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Mt.width,Mt.height,ft.depth,yt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Ut,Mt.width,Mt.height,ft.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Mt.width,Mt.height,ft.depth,yt,zt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Ut,Mt.width,Mt.height,ft.depth,0,yt,zt,Mt.data)}else{V&&ut&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,Xt[0].width,Xt[0].height);for(let ht=0,ot=Xt.length;ht<ot;ht++)Mt=Xt[ht],A.format!==Fn?yt!==null?V?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Ut,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,yt,zt,Mt.data):e.texImage2D(i.TEXTURE_2D,ht,Ut,Mt.width,Mt.height,0,yt,zt,Mt.data)}else if(A.isDataArrayTexture)if(V){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Ut,ft.width,ft.height,ft.depth),pt)if(A.layerUpdates.size>0){let ht=wu(ft.width,ft.height,A.format,A.type);for(let ot of A.layerUpdates){let Dt=ft.data.subarray(ot*ht/ft.data.BYTES_PER_ELEMENT,(ot+1)*ht/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ft.width,ft.height,1,yt,zt,Dt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,yt,zt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ft.width,ft.height,ft.depth,0,yt,zt,ft.data);else if(A.isData3DTexture)V?(ut&&e.texStorage3D(i.TEXTURE_3D,wt,Ut,ft.width,ft.height,ft.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,yt,zt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ft.width,ft.height,ft.depth,0,yt,zt,ft.data);else if(A.isFramebufferTexture){if(ut)if(V)e.texStorage2D(i.TEXTURE_2D,wt,Ut,ft.width,ft.height);else{let ht=ft.width,ot=ft.height;for(let Dt=0;Dt<wt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Ut,ht,ot,0,yt,zt,null),ht>>=1,ot>>=1}}else if(Xt.length>0){if(V&&ut){let ht=jt(Xt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Ut,ht.width,ht.height)}for(let ht=0,ot=Xt.length;ht<ot;ht++)Mt=Xt[ht],V?pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,yt,zt,Mt):e.texImage2D(i.TEXTURE_2D,ht,Ut,yt,zt,Mt);A.generateMipmaps=!1}else if(V){if(ut){let ht=jt(ft);e.texStorage2D(i.TEXTURE_2D,wt,Ut,ht.width,ht.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,zt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Ut,yt,zt,ft);p(A)&&d(it),Ft.__version=nt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function H(I,A,j){if(A.image.length!==6)return;let it=st(I,A),ct=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+j);let nt=n.get(ct);if(ct.version!==nt.__version||it===!0){e.activeTexture(i.TEXTURE0+j);let Ft=ie.getPrimaries(ie.workingColorSpace),gt=A.colorSpace===Ai?null:ie.getPrimaries(A.colorSpace),Nt=A.colorSpace===Ai||Ft===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let At=A.isCompressedTexture||A.image[0].isCompressedTexture,ft=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let ot=0;ot<6;ot++)!At&&!ft?yt[ot]=_(A.image[ot],!0,s.maxCubemapSize):yt[ot]=ft?A.image[ot].image:A.image[ot],yt[ot]=be(A,yt[ot]);let zt=yt[0],Ut=r.convert(A.format,A.colorSpace),Mt=r.convert(A.type),Xt=v(A.internalFormat,Ut,Mt,A.colorSpace),V=A.isVideoTexture!==!0,ut=nt.__version===void 0||it===!0,pt=ct.dataReady,wt=b(A,zt);q(i.TEXTURE_CUBE_MAP,A);let ht;if(At){V&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Xt,zt.width,zt.height);for(let ot=0;ot<6;ot++){ht=yt[ot].mipmaps;for(let Dt=0;Dt<ht.length;Dt++){let Wt=ht[Dt];A.format!==Fn?Ut!==null?V?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,0,0,Wt.width,Wt.height,Ut,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,Xt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,0,0,Wt.width,Wt.height,Ut,Mt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,Xt,Wt.width,Wt.height,0,Ut,Mt,Wt.data)}}}else{if(ht=A.mipmaps,V&&ut){ht.length>0&&wt++;let ot=jt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Xt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ft){V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,yt[ot].width,yt[ot].height,Ut,Mt,yt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Xt,yt[ot].width,yt[ot].height,0,Ut,Mt,yt[ot].data);for(let Dt=0;Dt<ht.length;Dt++){let de=ht[Dt].image[ot].image;V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,0,0,de.width,de.height,Ut,Mt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,Xt,de.width,de.height,0,Ut,Mt,de.data)}}else{V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ut,Mt,yt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Xt,Ut,Mt,yt[ot]);for(let Dt=0;Dt<ht.length;Dt++){let Wt=ht[Dt];V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,0,0,Ut,Mt,Wt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,Xt,Ut,Mt,Wt.image[ot])}}}p(A)&&d(i.TEXTURE_CUBE_MAP),nt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Q(I,A,j,it,ct,nt){let Ft=r.convert(j.format,j.colorSpace),gt=r.convert(j.type),Nt=v(j.internalFormat,Ft,gt,j.colorSpace),At=n.get(A),ft=n.get(j);if(ft.__renderTarget=A,!At.__hasExternalTextures){let yt=Math.max(1,A.width>>nt),zt=Math.max(1,A.height>>nt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,nt,Nt,yt,zt,A.depth,0,Ft,gt,null):e.texImage2D(ct,nt,Nt,yt,zt,0,Ft,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ct,ft.__webglTexture,0,te(A)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ct,ft.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(I,A,j){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let it=A.depthTexture,ct=it&&it.isDepthTexture?it.type:null,nt=x(A.stencilBuffer,ct),Ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=te(A);Pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,nt,A.width,A.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,I)}else{let it=A.textures;for(let ct=0;ct<it.length;ct++){let nt=it[ct],Ft=r.convert(nt.format,nt.colorSpace),gt=r.convert(nt.type),Nt=v(nt.internalFormat,Ft,gt,nt.colorSpace),At=te(A);j&&Pt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,Nt,A.width,A.height):Pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,Nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(A.depthTexture);it.__renderTarget=A,(!it.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),E(A.depthTexture,0);let ct=it.__webglTexture,nt=te(A);if(A.depthTexture.format===wr)Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(A.depthTexture.format===Xr)Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function lt(I){let A=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),it){let ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,it.removeEventListener("dispose",ct)};it.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=it}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let it=I.texture.mipmaps;it&&it.length>0?$(A.__webglFramebuffer[0],I):$(A.__webglFramebuffer,I)}else if(j){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]===void 0)A.__webglDepthbuffer[it]=i.createRenderbuffer(),rt(A.__webglDepthbuffer[it],I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}else{let it=I.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),rt(A.__webglDepthbuffer,I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(I,A,j){let it=n.get(I);A!==void 0&&Q(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&lt(I)}function L(I){let A=I.texture,j=n.get(I),it=n.get(A);I.addEventListener("dispose",T);let ct=I.textures,nt=I.isWebGLCubeRenderTarget===!0,Ft=ct.length>1;if(Ft||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=A.version,o.memory.textures++),nt){j.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[gt]=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)j.__webglFramebuffer[gt][Nt]=i.createFramebuffer()}else j.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)j.__webglFramebuffer[gt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let gt=0,Nt=ct.length;gt<Nt;gt++){let At=n.get(ct[gt]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Pt(I)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let gt=0;gt<ct.length;gt++){let Nt=ct[gt];j.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[gt]);let At=r.convert(Nt.format,Nt.colorSpace),ft=r.convert(Nt.type),yt=v(Nt.internalFormat,At,ft,Nt.colorSpace,I.isXRRenderTarget===!0),zt=te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,j.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(j.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),q(i.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)Q(j.__webglFramebuffer[gt][Nt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt);else Q(j.__webglFramebuffer[gt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(A)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let gt=0,Nt=ct.length;gt<Nt;gt++){let At=ct[gt],ft=n.get(At),yt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,ft.__webglTexture),q(yt,At),Q(j.__webglFramebuffer,I,At,i.COLOR_ATTACHMENT0+gt,yt,0),p(At)&&d(yt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),q(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)Q(j.__webglFramebuffer[Nt],I,A,i.COLOR_ATTACHMENT0,gt,Nt);else Q(j.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,gt,0);p(A)&&d(gt),e.unbindTexture()}I.depthBuffer&&lt(I)}function _t(I){let A=I.textures;for(let j=0,it=A.length;j<it;j++){let ct=A[j];if(p(ct)){let nt=y(I),Ft=n.get(ct).__webglTexture;e.bindTexture(nt,Ft),d(nt),e.unbindTexture()}}}let vt=[],Et=[];function xt(I){if(I.samples>0){if(Pt(I)===!1){let A=I.textures,j=I.width,it=I.height,ct=i.COLOR_BUFFER_BIT,nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(I),gt=A.length>1;if(gt)for(let At=0;At<A.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let Nt=I.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let At=0;At<A.length;At++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[At]);let ft=n.get(A[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,j,it,0,0,j,it,ct,i.NEAREST),c===!0&&(vt.length=0,Et.length=0,vt.push(i.COLOR_ATTACHMENT0+At),I.depthBuffer&&I.resolveDepthBuffer===!1&&(vt.push(nt),Et.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let At=0;At<A.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[At]);let ft=n.get(A[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function te(I){return Math.min(s.maxSamples,I.samples)}function Pt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function be(I,A){let j=I.colorSpace,it=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Es&&j!==Ai&&(ie.getTransfer(j)===ue?(it!==Fn||ct!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=E,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=D,this.rebindTextures=Tt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Pt}function Ny(i,t){function e(n,s=Ai){let r,o=ie.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cu)return i.BYTE;if(n===lu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===fu)return i.RGB;if(n===Fn)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===pu)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===oa||n===aa||n===ca||n===la)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===ll||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===fl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ll||n===Ul||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:Fy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null,_=typeof XRWebGLBinding<"u",p=new Ou,d={},y=e.getContextAttributes(),v=null,x=null,b=[],M=[],T=new mt,P=null,w=new pn;w.viewport=new Ee;let S=new pn;S.viewport=new Ee;let R=[w,S],U=new Wc,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let H=b[B];return H===void 0&&(H=new Rr,b[B]=H),H.getTargetRaySpace()},this.getControllerGrip=function(B){let H=b[B];return H===void 0&&(H=new Rr,b[B]=H),H.getGripSpace()},this.getHand=function(B){let H=b[B];return H===void 0&&(H=new Rr,b[B]=H),H.getHandSpace()};function E(B){let H=M.indexOf(B.inputSource);if(H===-1)return;let Q=b[H];Q!==void 0&&(Q.update(B.inputSource,B.frame,l||o),Q.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let B=0;B<b.length;B++){let H=M[B];H!==null&&(M[B]=null,b[B].disconnect(H))}N=null,k=null,p.reset();for(let B in d)delete d[B];t.setRenderTarget(v),m=null,f=null,u=null,s=null,x=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,rt=null,$=null;y.depth&&($=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=y.stencil?Xr:wr,rt=y.stencil?Wr:ss);let lt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ci(f.textureWidth,f.textureHeight,{format:Fn,type:$n,depthTexture:new Vo(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new ci(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(B){for(let H=0;H<B.removed.length;H++){let Q=B.removed[H],rt=M.indexOf(Q);rt>=0&&(M[rt]=null,b[rt].disconnect(Q))}for(let H=0;H<B.added.length;H++){let Q=B.added[H],rt=M.indexOf(Q);if(rt===-1){for(let lt=0;lt<b.length;lt++)if(lt>=M.length){M.push(Q),rt=lt;break}else if(M[lt]===null){M[lt]=Q,rt=lt;break}if(rt===-1)break}let $=b[rt];$&&$.connect(Q)}}let D=new z,Y=new z;function O(B,H,Q){D.setFromMatrixPosition(H.matrixWorld),Y.setFromMatrixPosition(Q.matrixWorld);let rt=D.distanceTo(Y),$=H.projectionMatrix.elements,lt=Q.projectionMatrix.elements,Tt=$[14]/($[10]-1),L=$[14]/($[10]+1),_t=($[9]+1)/$[5],vt=($[9]-1)/$[5],Et=($[8]-1)/$[0],xt=(lt[8]+1)/lt[0],te=Tt*Et,Pt=Tt*xt,qt=rt/(-Et+xt),be=qt*-Et;if(H.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(be),B.translateZ(qt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),$[10]===-1)B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let jt=Tt+qt,I=L+qt,A=te-be,j=Pt+(rt-be),it=_t*L/I*jt,ct=vt*L/I*jt;B.projectionMatrix.makePerspective(A,j,it,ct,jt,I),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function tt(B,H){H===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(H.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let H=B.near,Q=B.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),U.near=S.near=w.near=H,U.far=S.far=w.far=Q,(N!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,k=U.far),U.layers.mask=B.layers.mask|6,w.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let rt=B.parent,$=U.cameras;tt(U,rt);for(let lt=0;lt<$.length;lt++)tt($[lt],rt);$.length===2?O(U,w,S):U.projectionMatrix.copy(w.projectionMatrix),q(B,U,rt)};function q(B,H,Q){Q===null?B.matrix.copy(H.matrixWorld):(B.matrix.copy(Q.matrixWorld),B.matrix.invert(),B.matrix.multiply(H.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Tr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(B){return d[B]};let st=null;function et(B,H){if(h=H.getViewerPose(l||o),g=H,h!==null){let Q=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let rt=!1;Q.length!==U.cameras.length&&(U.cameras.length=0,rt=!0);for(let L=0;L<Q.length;L++){let _t=Q[L],vt=null;if(m!==null)vt=m.getViewport(_t);else{let xt=u.getViewSubImage(f,_t);vt=xt.viewport,L===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let Et=R[L];Et===void 0&&(Et=new pn,Et.layers.enable(L),Et.viewport=new Ee,R[L]=Et),Et.matrix.fromArray(_t.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(_t.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(vt.x,vt.y,vt.width,vt.height),L===0&&(U.matrix.copy(Et.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),rt===!0&&U.cameras.push(Et)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let L=u.getDepthInformation(Q[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if($&&$.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Q.length;L++){let _t=Q[L].camera;if(_t){let vt=d[_t];vt||(vt=new Ho,d[_t]=vt);let Et=u.getCameraImage(_t);vt.sourceTexture=Et}}}}for(let Q=0;Q<b.length;Q++){let rt=M[Q],$=b[Q];rt!==null&&$!==void 0&&$.update(rt,H,l||o)}st&&st(B,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let Z=new bp;Z.setAnimationLoop(et),this.setAnimationLoop=function(B){st=B},this.dispose=function(){}}},zs=new Jn,By=new re;function zy(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,vu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,y,v):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ye&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ye&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=t.get(d),v=y.envMap,x=y.envMapRotation;v&&(p.envMap.value=v,zs.copy(x),zs.x*=-1,zs.y*=-1,zs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),p.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(zs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,y,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=v*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let y=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ky(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function l(y,v){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",p));let b=v.program;n.updateUBOMapping(y,b);let M=t.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let v=u();y.__bindingPointIndex=v;let x=i.createBuffer(),b=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],x=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,T=x.length;M<T;M++){let P=Array.isArray(x[M])?x[M]:[x[M]];for(let w=0,S=P.length;w<S;w++){let R=P[w];if(m(R,M,w,b)===!0){let U=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],k=0;for(let E=0;E<N.length;E++){let F=N[E],X=_(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,U+k,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,v,x,b){let M=y.value,T=v+"_"+x;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let P=b[T];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return b[T]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function g(y){let v=y.uniforms,x=0,b=16;for(let T=0,P=v.length;T<P;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,R=w.length;S<R;S++){let U=w[S],N=Array.isArray(U.value)?U.value:[U.value];for(let k=0,E=N.length;k<E;k++){let F=N[k],X=_(F),D=x%b,Y=D%X.boundary,O=D+Y;x+=Y,O!==0&&b-O<X.storage&&(x+=b-O),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=X.storage}}}let M=x%b;return M>0&&(x+=b-M),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var ua=class{constructor(t={}){let{canvas:e=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,d=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=on;let M=0,T=0,P=null,w=-1,S=null,R=new Ee,U=new Ee,N=null,k=new Lt(0),E=0,F=e.width,X=e.height,D=1,Y=null,O=null,tt=new Ee(0,0,F,X),q=new Ee(0,0,F,X),st=!1,et=new Dr,Z=!1,B=!1,H=new re,Q=new z,rt=new Ee,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function Tt(){return P===null?D:1}let L=n;function _t(C,G){return e.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),L===null){let G="webgl2";if(L=_t(G,C),L===null)throw _t(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let vt,Et,xt,te,Pt,qt,be,jt,I,A,j,it,ct,nt,Ft,gt,Nt,At,ft,yt,zt,Ut,Mt,Xt;function V(){vt=new s1(L),vt.init(),Ut=new Ny(L,vt),Et=new Jx(L,vt,t,Ut),xt=new Ly(L,vt),Et.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),te=new a1(L),Pt=new vy,qt=new Uy(L,vt,xt,Pt,Et,Ut,te),be=new Qx(x),jt=new i1(x),I=new fg(L),Mt=new jx(L,I),A=new r1(L,I,te,Mt),j=new l1(L,A,I,te),ft=new c1(L,Et,qt),gt=new $x(Pt),it=new yy(x,be,jt,vt,Et,Mt,gt),ct=new zy(x,Pt),nt=new by,Ft=new Cy(vt),At=new Zx(x,be,jt,xt,j,m,c),Nt=new Iy(x,j,Et),Xt=new ky(L,te,Et,xt),yt=new Kx(L,vt,te),zt=new o1(L,vt,te),te.programs=it.programs,x.capabilities=Et,x.extensions=vt,x.properties=Pt,x.renderLists=nt,x.shadowMap=Nt,x.state=xt,x.info=te}V();let ut=new Bu(x,L);this.xr=ut,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=vt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=vt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C!==void 0&&(D=C,this.setSize(F,X,!1))},this.getSize=function(C){return C.set(F,X)},this.setSize=function(C,G,K=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,X=G,e.width=Math.floor(C*D),e.height=Math.floor(G*D),K===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(F*D,X*D).floor()},this.setDrawingBufferSize=function(C,G,K){F=C,X=G,D=K,e.width=Math.floor(C*K),e.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(tt)},this.setViewport=function(C,G,K,J){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,G,K,J),xt.viewport(R.copy(tt).multiplyScalar(D).round())},this.getScissor=function(C){return C.copy(q)},this.setScissor=function(C,G,K,J){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,G,K,J),xt.scissor(U.copy(q).multiplyScalar(D).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(C){xt.setScissorTest(st=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){O=C},this.getClearColor=function(C){return C.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let J=0;if(C){let W=!1;if(P!==null){let dt=P.texture.format;W=dt===al||dt===ol||dt===rl}if(W){let dt=P.texture.type,bt=dt===$n||dt===ss||dt===Hr||dt===Wr||dt===nl||dt===il,It=At.getClearColor(),Ct=At.getClearAlpha(),Vt=It.r,Ht=It.g,Ot=It.b;bt?(g[0]=Vt,g[1]=Ht,g[2]=Ot,g[3]=Ct,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Vt,_[1]=Ht,_[2]=Ot,_[3]=Ct,L.clearBufferiv(L.COLOR,0,_))}else J|=L.COLOR_BUFFER_BIT}G&&(J|=L.DEPTH_BUFFER_BIT),K&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),At.dispose(),nt.dispose(),Ft.dispose(),Pt.dispose(),be.dispose(),jt.dispose(),j.dispose(),Mt.dispose(),Xt.dispose(),it.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",In),ut.removeEventListener("sessionend",Na),Ce.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=te.autoReset,G=Nt.enabled,K=Nt.autoUpdate,J=Nt.needsUpdate,W=Nt.type;V(),te.autoReset=C,Nt.enabled=G,Nt.autoUpdate=K,Nt.needsUpdate=J,Nt.type=W}function ht(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){let G=C.target;G.removeEventListener("dispose",ot),Dt(G)}function Dt(C){Wt(C),Pt.remove(C)}function Wt(C){let G=Pt.get(C).programs;G!==void 0&&(G.forEach(function(K){it.releaseProgram(K)}),C.isShaderMaterial&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,J,W,dt){G===null&&(G=$);let bt=W.isMesh&&W.matrixWorld.determinant()<0,It=nr(C,G,K,J,W);xt.setMaterial(J,bt);let Ct=K.index,Vt=1;if(J.wireframe===!0){if(Ct=A.getWireframeAttribute(K),Ct===void 0)return;Vt=2}let Ht=K.drawRange,Ot=K.attributes.position,$t=Ht.start*Vt,ae=(Ht.start+Ht.count)*Vt;dt!==null&&($t=Math.max($t,dt.start*Vt),ae=Math.min(ae,(dt.start+dt.count)*Vt)),Ct!==null?($t=Math.max($t,0),ae=Math.min(ae,Ct.count)):Ot!=null&&($t=Math.max($t,0),ae=Math.min(ae,Ot.count));let ve=ae-$t;if(ve<0||ve===1/0)return;Mt.setup(W,J,It,K,Ct);let le,he=yt;if(Ct!==null&&(le=I.get(Ct),he=zt,he.setIndex(le)),W.isMesh)J.wireframe===!0?(xt.setLineWidth(J.wireframeLinewidth*Tt()),he.setMode(L.LINES)):he.setMode(L.TRIANGLES);else if(W.isLine){let kt=J.linewidth;kt===void 0&&(kt=1),xt.setLineWidth(kt*Tt()),W.isLineSegments?he.setMode(L.LINES):W.isLineLoop?he.setMode(L.LINE_LOOP):he.setMode(L.LINE_STRIP)}else W.isPoints?he.setMode(L.POINTS):W.isSprite&&he.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))he.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let kt=W._multiDrawStarts,ge=W._multiDrawCounts,ee=W._multiDrawCount,en=Ct?I.get(Ct).bytesPerElement:1,sr=Pt.get(J).currentProgram.getUniforms();for(let Mn=0;Mn<ee;Mn++)sr.setValue(L,"_gl_DrawID",Mn),he.render(kt[Mn]/en,ge[Mn])}else if(W.isInstancedMesh)he.renderInstances($t,ve,W.count);else if(K.isInstancedBufferGeometry){let kt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ge=Math.min(K.instanceCount,kt);he.renderInstances($t,ve,ge)}else he.render($t,ve)};function de(C,G,K){C.transparent===!0&&C.side===Re&&C.forceSinglePass===!1?(C.side=Ye,C.needsUpdate=!0,Fi(C,G,K),C.side=Zn,C.needsUpdate=!0,Fi(C,G,K),C.side=Re):Fi(C,G,K)}this.compile=function(C,G,K=null){K===null&&(K=C),d=Ft.get(K),d.init(G),v.push(d),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),C!==K&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let J=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let It=dt[bt];de(It,K,W),J.add(It)}else de(dt,K,W),J.add(dt)}),d=v.pop(),J},this.compileAsync=function(C,G,K=null){let J=this.compile(C,G,K);return new Promise(W=>{function dt(){if(J.forEach(function(bt){Pt.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){W(C);return}setTimeout(dt,10)}vt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let se=null;function vn(C){se&&se(C)}function In(){Ce.stop()}function Na(){Ce.start()}let Ce=new bp;Ce.setAnimationLoop(vn),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(C){se=C,ut.setAnimationLoop(C),C===null?Ce.stop():Ce.start()},ut.addEventListener("sessionstart",In),ut.addEventListener("sessionend",Na),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,G,P),d=Ft.get(C,v.length),d.init(G),v.push(d),H.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),et.setFromProjectionMatrix(H,Yn,G.reversedDepth),B=this.localClippingEnabled,Z=gt.init(this.clippingPlanes,B),p=nt.get(C,y.length),p.init(),y.push(p),ut.enabled===!0&&ut.isPresenting===!0){let dt=x.xr.getDepthSensingMesh();dt!==null&&Hn(dt,G,-1/0,x.sortObjects)}Hn(C,G,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Y,O),lt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,lt&&At.addToRenderList(p,C),this.info.render.frame++,Z===!0&&gt.beginShadows();let K=d.state.shadowsArray;Nt.render(K,C,G),Z===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,W=p.transmissive;if(d.setupLights(),G.isArrayCamera){let dt=G.cameras;if(W.length>0)for(let bt=0,It=dt.length;bt<It;bt++){let Ct=dt[bt];ho(J,W,C,Ct)}lt&&At.render(C);for(let bt=0,It=dt.length;bt<It;bt++){let Ct=dt[bt];Ui(p,C,Ct,Ct.viewport)}}else W.length>0&&ho(J,W,C,G),lt&&At.render(C),Ui(p,C,G);P!==null&&T===0&&(qt.updateMultisampleRenderTarget(P),qt.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(x,C,G),Mt.resetDefaultState(),w=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],Z===!0&&gt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Hn(C,G,K,J){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||et.intersectsSprite(C)){J&&rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(H);let bt=j.update(C),It=C.material;It.visible&&p.push(C,bt,It,K,rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||et.intersectsObject(C))){let bt=j.update(C),It=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),rt.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),rt.copy(bt.boundingSphere.center)),rt.applyMatrix4(C.matrixWorld).applyMatrix4(H)),Array.isArray(It)){let Ct=bt.groups;for(let Vt=0,Ht=Ct.length;Vt<Ht;Vt++){let Ot=Ct[Vt],$t=It[Ot.materialIndex];$t&&$t.visible&&p.push(C,bt,$t,K,rt.z,Ot)}}else It.visible&&p.push(C,bt,It,K,rt.z,null)}}let dt=C.children;for(let bt=0,It=dt.length;bt<It;bt++)Hn(dt[bt],G,K,J)}function Ui(C,G,K,J){let W=C.opaque,dt=C.transmissive,bt=C.transparent;d.setupLightsView(K),Z===!0&&gt.setGlobalState(x.clippingPlanes,K),J&&xt.viewport(R.copy(J)),W.length>0&&ni(W,G,K),dt.length>0&&ni(dt,G,K),bt.length>0&&ni(bt,G,K),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ho(C,G,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new ci(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?Gr:$n,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let dt=d.state.transmissionRenderTarget[J.id],bt=J.viewport||R;dt.setSize(bt.z*x.transmissionResolutionScale,bt.w*x.transmissionResolutionScale);let It=x.getRenderTarget(),Ct=x.getActiveCubeFace(),Vt=x.getActiveMipmapLevel();x.setRenderTarget(dt),x.getClearColor(k),E=x.getClearAlpha(),E<1&&x.setClearColor(16777215,.5),x.clear(),lt&&At.render(K);let Ht=x.toneMapping;x.toneMapping=Ei;let Ot=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),Z===!0&&gt.setGlobalState(x.clippingPlanes,J),ni(C,K,J),qt.updateMultisampleRenderTarget(dt),qt.updateRenderTargetMipmap(dt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ae=0,ve=G.length;ae<ve;ae++){let le=G[ae],he=le.object,kt=le.geometry,ge=le.material,ee=le.group;if(ge.side===Re&&he.layers.test(J.layers)){let en=ge.side;ge.side=Ye,ge.needsUpdate=!0,Ni(he,K,J,kt,ge,ee),ge.side=en,ge.needsUpdate=!0,$t=!0}}$t===!0&&(qt.updateMultisampleRenderTarget(dt),qt.updateRenderTargetMipmap(dt))}x.setRenderTarget(It,Ct,Vt),x.setClearColor(k,E),Ot!==void 0&&(J.viewport=Ot),x.toneMapping=Ht}function ni(C,G,K){let J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,dt=C.length;W<dt;W++){let bt=C[W],It=bt.object,Ct=bt.geometry,Vt=bt.group,Ht=bt.material;Ht.allowOverride===!0&&J!==null&&(Ht=J),It.layers.test(K.layers)&&Ni(It,G,K,Ct,Ht,Vt)}}function Ni(C,G,K,J,W,dt){C.onBeforeRender(x,G,K,J,W,dt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(x,G,K,J,C,dt),W.transparent===!0&&W.side===Re&&W.forceSinglePass===!1?(W.side=Ye,W.needsUpdate=!0,x.renderBufferDirect(K,G,J,W,C,dt),W.side=Zn,W.needsUpdate=!0,x.renderBufferDirect(K,G,J,W,C,dt),W.side=Re):x.renderBufferDirect(K,G,J,W,C,dt),C.onAfterRender(x,G,K,J,W,dt)}function Fi(C,G,K){G.isScene!==!0&&(G=$);let J=Pt.get(C),W=d.state.lights,dt=d.state.shadowsArray,bt=W.state.version,It=it.getParameters(C,W.state,dt,G,K),Ct=it.getProgramCacheKey(It),Vt=J.programs;J.environment=C.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(C.isMeshStandardMaterial?jt:be).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",ot),Vt=new Map,J.programs=Vt);let Ht=Vt.get(Ct);if(Ht!==void 0){if(J.currentProgram===Ht&&J.lightsStateVersion===bt)return er(C,It),Ht}else It.uniforms=it.getUniforms(C),C.onBeforeCompile(It,x),Ht=it.acquireProgram(It,Ct),Vt.set(Ct,Ht),J.uniforms=It.uniforms;let Ot=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ot.clippingPlanes=gt.uniform),er(C,It),J.needsLights=ir(C),J.lightsStateVersion=bt,J.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.directionalShadowMap.value=W.state.directionalShadowMap,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotShadowMap.value=W.state.spotShadowMap,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMap.value=W.state.pointShadowMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Ht,J.uniformsList=null,Ht}function uo(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Zr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function er(C,G){let K=Pt.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function nr(C,G,K,J,W){G.isScene!==!0&&(G=$),qt.resetTextureUnits();let dt=G.fog,bt=J.isMeshStandardMaterial?G.environment:null,It=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Es,Ct=(J.isMeshStandardMaterial?jt:be).get(J.envMap||bt),Vt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ht=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!K.morphAttributes.position,$t=!!K.morphAttributes.normal,ae=!!K.morphAttributes.color,ve=Ei;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ve=x.toneMapping);let le=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,he=le!==void 0?le.length:0,kt=Pt.get(J),ge=d.state.lights;if(Z===!0&&(B===!0||C!==S)){let nn=C===S&&J.id===w;gt.setState(J,C,nn)}let ee=!1;J.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ge.state.version||kt.outputColorSpace!==It||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==Ct||J.fog===!0&&kt.fog!==dt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==gt.numPlanes||kt.numIntersection!==gt.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==Ht||kt.morphTargets!==Ot||kt.morphNormals!==$t||kt.morphColors!==ae||kt.toneMapping!==ve||kt.morphTargetsCount!==he)&&(ee=!0):(ee=!0,kt.__version=J.version);let en=kt.currentProgram;ee===!0&&(en=Fi(J,G,W));let sr=!1,Mn=!1,po=!1,Se=en.getUniforms(),Ln=kt.uniforms;if(xt.useProgram(en.program)&&(sr=!0,Mn=!0,po=!0),J.id!==w&&(w=J.id,Mn=!0),sr||S!==C){xt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Se.setValue(L,"projectionMatrix",C.projectionMatrix),Se.setValue(L,"viewMatrix",C.matrixWorldInverse);let fn=Se.map.cameraPosition;fn!==void 0&&fn.setValue(L,Q.setFromMatrixPosition(C.matrixWorld)),Et.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Mn=!0,po=!0)}if(W.isSkinnedMesh){Se.setOptional(L,W,"bindMatrix"),Se.setOptional(L,W,"bindMatrixInverse");let nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Se.setValue(L,"boneTexture",nn.boneTexture,qt))}W.isBatchedMesh&&(Se.setOptional(L,W,"batchingTexture"),Se.setValue(L,"batchingTexture",W._matricesTexture,qt),Se.setOptional(L,W,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",W._indirectTexture,qt),Se.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",W._colorsTexture,qt));let Un=K.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ft.update(W,K,en),(Mn||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,Se.setValue(L,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ln.envMap.value=Ct,Ln.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(Ln.envMapIntensity.value=G.environmentIntensity),Mn&&(Se.setValue(L,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&fo(Ln,po),dt&&J.fog===!0&&ct.refreshFogUniforms(Ln,dt),ct.refreshMaterialUniforms(Ln,J,D,X,d.state.transmissionRenderTarget[C.id]),Zr.upload(L,uo(kt),Ln,qt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Zr.upload(L,uo(kt),Ln,qt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(L,"center",W.center),Se.setValue(L,"modelViewMatrix",W.modelViewMatrix),Se.setValue(L,"normalMatrix",W.normalMatrix),Se.setValue(L,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let nn=J.uniformsGroups;for(let fn=0,uh=nn.length;fn<uh;fn++){let _s=nn[fn];Xt.update(_s,en),Xt.bind(_s,en)}}return en}function fo(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function ir(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,G,K){let J=Pt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Pt.get(C.texture).__webglTexture=G,Pt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let K=Pt.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let Dn=L.createFramebuffer();this.setRenderTarget=function(C,G=0,K=0){P=C,M=G,T=K;let J=!0,W=null,dt=!1,bt=!1;if(C){let Ct=Pt.get(C);if(Ct.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Ct.__webglFramebuffer===void 0)qt.setupRenderTarget(C);else if(Ct.__hasExternalTextures)qt.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ot=C.depthTexture;if(Ct.__boundDepthTexture!==Ot){if(Ot!==null&&Pt.has(Ot)&&(C.width!==Ot.image.width||C.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(C)}}let Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(bt=!0);let Ht=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[G])?W=Ht[G][K]:W=Ht[G],dt=!0):C.samples>0&&qt.useMultisampledRTT(C)===!1?W=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[K]:W=Ht,R.copy(C.viewport),U.copy(C.scissor),N=C.scissorTest}else R.copy(tt).multiplyScalar(D).floor(),U.copy(q).multiplyScalar(D).floor(),N=st;if(K!==0&&(W=Dn),xt.bindFramebuffer(L.FRAMEBUFFER,W)&&J&&xt.drawBuffers(C,W),xt.viewport(R),xt.scissor(U),xt.setScissorTest(N),dt){let Ct=Pt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ct.__webglTexture,K)}else if(bt){let Ct=G;for(let Vt=0;Vt<C.textures.length;Vt++){let Ht=Pt.get(C.textures[Vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Vt,Ht.__webglTexture,K,Ct)}}else if(C!==null&&K!==0){let Ct=Pt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,K)}w=-1},this.readRenderTargetPixels=function(C,G,K,J,W,dt,bt,It=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Ct=Ct[bt]),Ct){xt.bindFramebuffer(L.FRAMEBUFFER,Ct);try{let Vt=C.textures[It],Ht=Vt.format,Ot=Vt.type;if(!Et.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-J&&K>=0&&K<=C.height-W&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+It),L.readPixels(G,K,J,W,Ut.convert(Ht),Ut.convert(Ot),dt))}finally{let Vt=P!==null?Pt.get(P).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,J,W,dt,bt,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Ct=Ct[bt]),Ct)if(G>=0&&G<=C.width-J&&K>=0&&K<=C.height-W){xt.bindFramebuffer(L.FRAMEBUFFER,Ct);let Vt=C.textures[It],Ht=Vt.format,Ot=Vt.type;if(!Et.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$t),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+It),L.readPixels(G,K,J,W,Ut.convert(Ht),Ut.convert(Ot),0);let ae=P!==null?Pt.get(P).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,ae);let ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Xf(L,ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$t),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer($t),L.deleteSync(ve),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,K=0){let J=Math.pow(2,-K),W=Math.floor(C.image.width*J),dt=Math.floor(C.image.height*J),bt=G!==null?G.x:0,It=G!==null?G.y:0;qt.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,bt,It,W,dt),xt.unbindTexture()};let hh=L.createFramebuffer(),Fa=L.createFramebuffer();this.copyTextureToTexture=function(C,G,K=null,J=null,W=0,dt=null){dt===null&&(W!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=W,W=0):dt=0);let bt,It,Ct,Vt,Ht,Ot,$t,ae,ve,le=C.isCompressedTexture?C.mipmaps[dt]:C.image;if(K!==null)bt=K.max.x-K.min.x,It=K.max.y-K.min.y,Ct=K.isBox3?K.max.z-K.min.z:1,Vt=K.min.x,Ht=K.min.y,Ot=K.isBox3?K.min.z:0;else{let Un=Math.pow(2,-W);bt=Math.floor(le.width*Un),It=Math.floor(le.height*Un),C.isDataArrayTexture?Ct=le.depth:C.isData3DTexture?Ct=Math.floor(le.depth*Un):Ct=1,Vt=0,Ht=0,Ot=0}J!==null?($t=J.x,ae=J.y,ve=J.z):($t=0,ae=0,ve=0);let he=Ut.convert(G.format),kt=Ut.convert(G.type),ge;G.isData3DTexture?(qt.setTexture3D(G,0),ge=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(qt.setTexture2DArray(G,0),ge=L.TEXTURE_2D_ARRAY):(qt.setTexture2D(G,0),ge=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let ee=L.getParameter(L.UNPACK_ROW_LENGTH),en=L.getParameter(L.UNPACK_IMAGE_HEIGHT),sr=L.getParameter(L.UNPACK_SKIP_PIXELS),Mn=L.getParameter(L.UNPACK_SKIP_ROWS),po=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,le.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,le.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ot);let Se=C.isDataArrayTexture||C.isData3DTexture,Ln=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Un=Pt.get(C),nn=Pt.get(G),fn=Pt.get(Un.__renderTarget),uh=Pt.get(nn.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,fn.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,uh.__webglFramebuffer);for(let _s=0;_s<Ct;_s++)Se&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,W,Ot+_s),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(G).__webglTexture,dt,ve+_s)),L.blitFramebuffer(Vt,Ht,bt,It,$t,ae,bt,It,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||Pt.has(C)){let Un=Pt.get(C),nn=Pt.get(G);xt.bindFramebuffer(L.READ_FRAMEBUFFER,hh),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Fa);for(let fn=0;fn<Ct;fn++)Se?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Un.__webglTexture,W,Ot+fn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Un.__webglTexture,W),Ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,dt,ve+fn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,dt),W!==0?L.blitFramebuffer(Vt,Ht,bt,It,$t,ae,bt,It,L.COLOR_BUFFER_BIT,L.NEAREST):Ln?L.copyTexSubImage3D(ge,dt,$t,ae,ve+fn,Vt,Ht,bt,It):L.copyTexSubImage2D(ge,dt,$t,ae,Vt,Ht,bt,It);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ln?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(ge,dt,$t,ae,ve,bt,It,Ct,he,kt,le.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(ge,dt,$t,ae,ve,bt,It,Ct,he,le.data):L.texSubImage3D(ge,dt,$t,ae,ve,bt,It,Ct,he,kt,le):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,dt,$t,ae,bt,It,he,kt,le.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,dt,$t,ae,le.width,le.height,he,le.data):L.texSubImage2D(L.TEXTURE_2D,dt,$t,ae,bt,It,he,kt,le);L.pixelStorei(L.UNPACK_ROW_LENGTH,ee),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,en),L.pixelStorei(L.UNPACK_SKIP_PIXELS,sr),L.pixelStorei(L.UNPACK_SKIP_ROWS,Mn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,po),dt===0&&G.generateMipmaps&&L.generateMipmap(ge),xt.unbindTexture()},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&qt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qt.setTextureCube(C,0):C.isData3DTexture?qt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qt.setTexture2DArray(C,0):qt.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){M=0,T=0,P=null,xt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ap={type:"change"},Vu={type:"start"},Rp={type:"end"},Hl=new ji,Cp=new mn,Vy=Math.cos(70*Ze.DEG2RAD),ze=new z,xn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ku=1e-6,Gl=class extends ia{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:es.ROTATE,MIDDLE:es.DOLLY,RIGHT:es.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new _n,this._lastTargetPosition=new z,this._quat=new _n().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kr,this._sphericalDelta=new kr,this._scale=1,this._panOffset=new z,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new z,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gy.bind(this),this._onPointerDown=Hy.bind(this),this._onPointerUp=Wy.bind(this),this._onContextMenu=Jy.bind(this),this._onMouseWheel=Yy.bind(this),this._onKeyDown=Zy.bind(this),this._onTouchStart=jy.bind(this),this._onTouchMove=Ky.bind(this),this._onMouseDown=Xy.bind(this),this._onMouseMove=qy.bind(this),this._interceptControlDown=$y.bind(this),this._interceptControlUp=Qy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ap),this.update(),this.state=fe.NONE}update(t=null){let e=this.object.position;ze.copy(e).sub(this.target),ze.applyQuaternion(this._quat),this._spherical.setFromVector3(ze),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xn:n>Math.PI&&(n-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ze.setFromSpherical(this._spherical),ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ze.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<Vy?this.object.lookAt(this.target):(Cp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(Cp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ku||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ku||this._lastTargetPosition.distanceToSquared(this.target)>ku?(this.dispatchEvent(Ap),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ze.setFromMatrixColumn(e,0),ze.multiplyScalar(-t),this._panOffset.add(ze)}_panUp(t,e){this.screenSpacePanning===!0?ze.setFromMatrixColumn(e,1):(ze.setFromMatrixColumn(e,0),ze.crossVectors(this.object.up,ze)),ze.multiplyScalar(t),this._panOffset.add(ze)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ze.copy(s).sub(this.target);let r=ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Hy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Gy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Wy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rp),this.state=fe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Xy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case es.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case es.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Vu)}function qy(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yy(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(Vu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rp))}function Zy(i){this.enabled!==!1&&this._handleKeyDown(i)}function jy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Vu)}function Ky(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function Jy(i){this.enabled!==!1&&i.preventDefault()}function $y(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ti=(...i)=>new z(...i),tv=ti(1,0,0),ev=ti(0,0,1),Wl=15785142,Pp=15914428,ui=3322816,Hs=16032583,Ip=14968151;function Dp(i){let t=[],e=i==="ligament",n=i==="muscle",s=i==="neural",r=(E,F,X,D)=>(Y,O,tt)=>tt.set(F,X,D).applyMatrix4(Y[E].matrix),o=(E,F,X=0)=>(D,Y,O)=>{let tt=Y[F===1?"left":"right"];O.set(...tt[E]),X&&O.addScaledVector(ti(...tt.radialAxis),X*Y.height/1800)},a=(E,F,X,D,Y,O=null,tt=null,q=0)=>{t.push({name:E,color:new Lt(F),radius:X,a:D,b:Y,c:O,channel:tt,side:q})},c=(...E)=>r("trunk0",...E),l=(...E)=>r("pelvis0",...E);e&&(a("Anterior longitudinal ligament",ui,5,l(-16,0,58),c(-31,0,465),c(-77,0,245)),a("Supraspinous ligament",Hs,4,l(-79,0,69),c(-91,0,465),c(-161,0,263)));for(let E of[-1,1]){let F=t.length,X=(...Z)=>r("upper"+E,...Z),D=(...Z)=>r("fore"+E,...Z),Y=(...Z)=>r("thigh"+E,...Z),O=(...Z)=>r("shin"+E,...Z),tt=(...Z)=>r("foot"+E,...Z),q=(...Z)=>r("scapula"+E,...Z),st=o("wrist",E,14),et=o("wrist",E,-9);if(a("Radius",Wl,8,st,D(4,E*13,262),D(13,E*13,134)),a("Ulna",Wl,8,et,D(-9,-E*10,276),D(-7,-E*5,129)),a("Clavicle",Wl,9,c(74,E*8,450),q(3,0,25),c(56,E*108,481)),a("Scapular spine",Wl,8,q(-65,-E*121,-11),q(5,0,28),q(-60,-E*42,16)),e){let Z=(...B)=>a(...B);Z("Acromioclavicular",Hs,5,c(34,E*153,475),q(7,0,32)),Z("Coracohumeral",ui,6,q(26,-E*42,16),X(16,E*18,302)),Z("Inferior glenohumeral",ui,5,q(-3,-E*21,-17),X(-3,-E*21,281)),Z("Ulnar collateral",Hs,5,X(3,-E*34,9),D(8,-E*22,235)),Z("Radial collateral",ui,5,X(1,E*33,9),D(6,E*25,242)),Z("Annular ligament of radius",ui,3,D(-4,E*7,247),D(14,E*9,248),D(1,E*44,248)),Z("Iliofemoral",Hs,7,l(36,E*113,42),Y(19,E*40,375)),Z("Pubofemoral",ui,5,l(53,E*60,-29),Y(6,E*8,371)),Z("Ischiofemoral",ui,6,l(-28,E*82,-31),Y(-20,E*29,383)),Z("Anterior cruciate",Ip,6,Y(-12,E*12,16),O(16,0,397)),Z("Posterior cruciate",Ip,6,Y(10,-E*9,21),O(-17,0,395)),Z("Tibial collateral",Hs,6,Y(0,-E*39,16),O(-4,-E*34,354)),Z("Fibular collateral",Hs,5,Y(0,E*40,18),O(-6,E*30,366)),Z("Patellar ligament",Pp,8,Y(42,0,-2),O(25,0,350)),Z("Anterior talofibular",ui,4,O(-2,E*27,0),tt(102,E*19,50)),Z("Calcaneofibular",Hs,5,O(-4,E*29,2),tt(43,E*23,28)),Z("Deltoid ligament",ui,6,O(0,-E*26,5),tt(91,-E*26,33)),Z("Long plantar",ui,4,tt(45,0,12),tt(174,0,19))}if(n){let Z=(B,H,Q,rt,$,lt)=>a(B,15500126,Q,rt,$,lt,H,E);Z("Pectoralis major","shoulder",24,c(94,E*15,400),X(17,-E*9,251),c(140,E*118,435)),Z("Latissimus dorsi","shoulder",22,c(-71,E*35,177),X(0,-E*14,262),c(-132,E*148,321)),Z("Supraspinatus","shoulder",12,q(-70,-E*92,14),X(6,E*16,304),q(-50,-E*18,31)),Z("Long head of biceps","elbow",17,q(14,-E*20,9),D(16,E*11,227),X(79,-E*13,160)),Z("Long head of triceps","elbow",19,q(-20,-E*12,-22),D(-24,-E*8,258),X(-74,0,143)),Z("Brachioradialis","elbow",13,X(8,E*21,66),st,D(31,E*51,182)),Z("Pronator teres","wrist",12,X(5,-E*22,6),D(21,E*19,119),D(52,-E*4,192)),Z("Gluteus medius","hips",30,l(-8,E*131,109),Y(-8,E*46,390),l(-33,E*173,46)),Z("Rectus femoris","legs",28,l(47,E*106,55),Y(44,0,7),Y(125,-E*8,237)),Z("Biceps femoris","legs",23,l(-45,E*81,-52),O(-2,E*26,365),Y(-117,E*45,164)),Z("Gastrocnemius","legs",26,Y(-20,E*15,30),O(-36,0,107),O(-91,E*13,301)),a("Achilles tendon",Pp,8,O(-44,0,144),tt(19,0,43),O(-39,0,45))}s&&(a("Brachial plexus",7207150,4,c(-45,E*28,475),X(0,0,318),q(5,-E*52,-8),"arm",E),a("Sciatic nerve",7207150,5,l(-32,E*48,53),Y(-24,0,219),Y(-45,E*6,394),"lower",E));for(let Z=F;Z<t.length;Z++)t[Z].side=E}let h=10,u=8,f=(h+1)*u,m=new Qt,g=[],_=new xe(new Float32Array(t.length*f*3),3),p=new xe(new Float32Array(_.array.length),3);for(let E=0;E<t.length;E++)for(let F=0;F<h;F++)for(let X=0;X<u;X++){let D=E*f+F*u,Y=D+X,O=D+(X+1)%u;g.push(Y,O,Y+u,O,O+u,Y+u)}m.setAttribute("position",_),m.setAttribute("color",p),m.setIndex(g);let d=new Fe({side:Re,roughness:.73,vertexColors:!0}),y=new oe(m,d);y.frustumCulled=!1,y.name="Anatomical paths",y.userData.trianglesPerPath=h*u*2,y.userData.structures=t.map(E=>({name:E.name,side:E.side}));let v=ti(),x=ti(),b=ti(),M=ti(),T=ti(),P=ti(),w=ti(),S=ti(),R=new Lt,U=new Lt(16760165),N=new Lt(10368326);function k(E,F){let X=F.activation??{},D=F.command??{},Y=F.striking==="left"?1:-1;for(let O=0;O<t.length;O++){let{color:tt,radius:q,a:st,b:et,c:Z,channel:B,side:H}=t[O];st(E,F,v),et(E,F,x),Z?Z(E,F,b):b.copy(v).lerp(x,.5);let rt=H!==Y&&["arm","shoulder","elbow","wrist"].includes(B)?0:s?B==="arm"?Math.max(D.shoulder,D.wrist,D.elbow):Math.max(D.legs,D.hips):X[B]??0;for(let $=0;$<=h;$++){let lt=$/h,Tt=1-lt,L=Math.sin(lt*Math.PI),_t=q*F.height/1800*(B&&n?.19+.81*L**.75:1);M.copy(v).multiplyScalar(Tt*Tt).addScaledVector(b,2*lt*Tt).addScaledVector(x,lt*lt),T.subVectors(b,v).multiplyScalar(Tt).addScaledVector(S.subVectors(x,b),lt).normalize(),$?P.addScaledVector(T,-T.dot(P)).normalize():P.crossVectors(T,Math.abs(T.z)>.86?tv:ev).normalize(),w.crossVectors(T,P),R.copy(tt),B&&n&&$>0&&$<h?R.copy(N).lerp(U,rt):B&&s&&R.lerp(U,rt);for(let vt=0;vt<u;vt++){let Et=2*Math.PI*vt/u,xt=O*f+$*u+vt;S.copy(M).addScaledVector(P,_t*Math.cos(Et)).addScaledVector(w,_t*Math.sin(Et)),_.setXYZ(xt,S.x,S.y,S.z),p.setXYZ(xt,R.r,R.g,R.b)}}}_.needsUpdate=p.needsUpdate=!0,m.computeVertexNormals()}return{mesh:y,update:k}}var{sin:Jt,cos:pe,abs:_a,PI:cn,min:$r,max:Cn,sqrt:Gu}=Math,ma=2*cn,ce=(...i)=>new z(...i),Up=ce(0,1,0),fa=ce(0,0,1),ln=12154192,pa=11626057,Hu=2235165,ga=1087886,as=5822407,Ci=1520970,ql=1059133,os=16773071,nv=16760404,Pe=16048057,Ve=16773074,Kr=5885898,ke=[-1,1],Xl=i=>new Lt(i),iv=(i,t)=>i.dot(t);function Jr(i,t){let e=i.clone().addScaledVector(t,-iv(i,t));return e.lengthSq()<1e-6?Jr(_a(t.z)<.9?fa:Up,t):e.normalize()}function sv(){let i=[],t=[],e=[],n=new Lt;function s(h,u,f,m,g=!0){let _=i.length/3,p=g?u:u+1,d=typeof f=="function";d||n.set(f);for(let y=0;y<=h;y++)for(let v=0;v<p;v++){let x=y/h,b=v/u*ma,M=m(x,b,y,v);if(i.push(...M),d&&n.set(f(x,b,M,y,v)),t.push(n.r,n.g,n.b),y&&(g||v<u)){let T=_+y*p+v,P=_+y*p+(v+1)%p;e.push(T-p,P-p,T,T,P-p,P)}}}function r(h,u,f=20,m,g=2){s((h.length-1)*g,f,u,(_,p)=>{let d=$r(h.length-2,Math.floor(_*(h.length-1))),y=_*(h.length-1)-d;function v(b){let M=h[d][b]||0,T=h[d+1][b]||0;if(!b||g===1)return M+y*(T-M);let P=h[Cn(0,d-1)][b]||0,w=h[$r(h.length-1,d+2)][b]||0;return M+.5*y*(T-P+y*(2*P-5*M+4*T-w+y*(3*(M-T)+w-P)))}let x=[v(3)+Cn(.08,v(1))*pe(p),v(4)+Cn(.08,v(2))*Jt(p),v(0)];return m?m(x,p,_):x})}function o(h,u,f,m=12,g=8,_=0){let p=pe(_),d=Jt(_);s(g,m,f,(y,v)=>{let x=cn*(y-.5)*.9999,b=u[0]*pe(x)*pe(v),M=u[1]*pe(x)*Jt(v),T=u[2]*Jt(x);return[h[0]+b*p+T*d,h[1]+M,h[2]+T*p-b*d]})}function a(h,u,f,m=7,g=h.length*2){let _=new bi(h.map(v=>ce(...v))),{normals:p,binormals:d}=_.computeFrenetFrames(g,!1),y;s(g,m,f,(v,x,b,M)=>{M||(y=_.getPointAt(v));let T=typeof u=="function"?u(v):u;return y.clone().addScaledVector(p[b],T*pe(x)).addScaledVector(d[b],T*Jt(x)).toArray()})}function c(h,u,f,m,g,_=0,p=0){a(Array.from({length:21},(d,y)=>[_+u*pe(ma*y/20),p+f*Jt(ma*y/20),h]),m,g,6,32)}function l(){let h=new Qt;return h.setAttribute("position",new Bt(i,3)),h.setAttribute("color",new Bt(t,3)),h.setIndex(e),h.computeVertexNormals(),h}return{grid:s,loft:r,oval:o,tube:a,ring:c,finish:l}}function rv(i){let{oval:t,loft:e,tube:n,grid:s}=i;e([[-111,1,1,47],[-108,20,26,48],[-99,42,44,35],[-84,55,55,26],[-65,76,62,7],[-49,85,65,-2],[-29,91,72,-5],[-15,92,73,-5],[-3,88,72,-6],[14,93,72,-6],[37,92,74,-7],[62,84,72,-10],[85,67,57,-12],[100,39,38,-14],[106,1,1,-14]],(r,o,a)=>a[2]<-85?pa:ln,56,([r,o,a],c)=>(pe(c)>0&&(r+=6*Jt(c)**2*pe(c)*Math.exp(-(((a+36)/50)**2)),r-=6*Math.exp(-(((_a(o)-30)/17)**2+((a+5)/11)**2))),[r,o,a]),3),e([[-40,.5,1,85],[-36,8,13,88],[-31,11,11,90],[-26,12,10,92],[-15,8,8,88],[5,5,7,84],[14,1,6,82]],ln,16);for(let r of ke)t([91,r*11,-34],[6,6,4],pa),t([95,r*8,-36],[3.7,3,1.6],6501415),t([-9,r*72,-22],[14,9,26],ln,14,10,.16),t([-6,r*79,-22],[9,4,16],pa),n([[0,r*81,-36],[-6,r*82,-23],[1,r*79,-15]],1.8,ln),t([70,r*30,-5],[6.4,14,5.6],14996413,16,8),t([75,r*29,-5],[2.4,5,5.6],4533793),t([77,r*29,-5],[1.1,3.2,3.8],1448478),t([78,r*28,-3],[.72,1,1],Ve,6,4),n([[79,r*16,-7],[76,r*28,.3],[70,r*37,-1],[65,r*45,-6]],1.55,Hu),n([[79,r*16,-7],[76,r*29,-10],[68,r*40,-8],[65,r*45,-6]],1.35,pa),n([[86,r*12,8],[83,r*23,11],[78,r*35,14],[69,r*47,10],[61,r*52,7]],o=>.9+3.3*Jt(cn*o)**.6,Hu,8,15);n([[78,-23,-60],[82,-10,-57],[83,0,-58],[82,10,-57],[78,23,-60]],r=>1+2*Jt(cn*r),9520430),n([[78,-22,-60],[83,0,-64],[78,22,-60]],r=>.4+3*Jt(cn*r),12744538),n([[79,-22,-60],[85,0,-60],[79,22,-60]],1.15,5385513),s(23,64,(r,o)=>r<.12?3943205:Hu,(r,o)=>{let a=-4+49*pe(o)+5*pe(2*o),c=a+(126-a)*Jt(cn*.5*r),l=Gu(Cn(1e-5,1-Cn(0,(c-31)/95)**2))*(1+.012*Jt(17*o+r*3)*Jt(cn*r));return[-9+(101+$r(0,c*.26))*pe(o)*l,(80+$r(0,c*.13))*Jt(o)*l,c]});for(let r=0;r<79;r++){let o=r*2.4,a=.46+1.08*r/79;t([-10+91*pe(o)*pe(a),73*Jt(o)*pe(a),30+87*Jt(a)],[15,12,13],[2760476,3154718,2432540][r%3],8,5,.45)}e([[20,102,82,-8],[23,103,83,-8],[35,103,83,-8],[42,103,83,-8],[45,101,82,-8]],r=>r<.28?as:Ci,40,([r,o,a],c)=>[r,o,a+9*pe(c)])}function ov({loft:i,ring:t,tube:e,oval:n}){i([[6,64,94,0],[40,75,112,-4],[64,84,125,-4],[83,100,144,-2],[102,108,149,-1],[135,103,143,-5],[176,100,139,-6],[212,102,146,-6],[240,111,152,-9],[292,119,163,-10],[348,124,178,-10],[390,125,186,-6],[428,120,190,-4],[469,106,191,-7],[492,89,179,-8],[509,74,132,-9],[521,63,84,-6],[523,1,1,-6]],(s,r,[o,a,c])=>{let l=_a(Jt(r));return l>.94?Ci:l>.89?as:c<55?881518:pe(r)>.1?ga:819833},44,([s,r,o],a)=>{let c=(1.8*Jt(11*a+o*.008)+2.7*Jt(4*a-o*.023))*Cn(0,1-o/360);return[s+c*pe(a),r+c*Jt(a),o]}),t(515,71,104,5,Ci,-5),t(518,69,100,2.8,as,-5);for(let s of ke)n([-6,s*155,462],[72,62,63],ga,20,12),e([[79,s*88,466],[54,s*144,466],[4,s*185,455],[-54,s*150,466],[-87,s*94,466]],3.4,681311);for(let s=0;s<3;s++)e([[116-3*s,39+s*10,360],[116-3*s,47+s*10,376+5*s]],3.1,os)}function av({loft:i,ring:t,tube:e}){i([[-92,50,75,0],[-72,99,149,-9],[-40,121,168,-15],[3,125,175,-15],[48,118,169,-8],[81,105,153,0],[85,1,1]],Ci,28),i([[51,118,168,-9],[57,117,168,-8],[80,110,160],[88,109,159],[90,1,1]],n=>n<.2?3367276:ql,28),t(83,111,161,2.5,4819600);for(let n of ke)e([[112,0,71],[112,n*12,72],[117,n*11,58],[114,n*8,30]],2.1,os)}function cv({loft:i,ring:t,oval:e},n){e([0,0,3],[40,41,38],ln,20,10),i([[-38,1,1],[-27,28,26],[-9,41,41],[23,42,43,-4],[70,48,45,0],[136,55,51,3],[175,55,50,2],[221,54,51,-2],[248,50,47,0,n*4],[280,8,8]],ln,20),i([[214,55,53,-2],[217,58,56,-2],[236,59,58,0,n*2],[253,63,61,0,n*4],[290,69,67,0,n*3],[322,67,69,0,-n*6],[349,58,57,0,-n*12],[371,36,35,0,-n*14],[382,1,1,0,-n*14]],(s,r,o)=>o[2]<231?Ci:ga,24),t(220,58,57,2.5,os,-2)}function lv({loft:i,ring:t,tube:e},n){i([[-12,19,26],[-3,24,30],[16,24,30],[50,26,31],[112,32,36,2],[164,41,42,4],[211,45,44,5],[242,44,41,3],[273,37,38,0],[299,23,29],[309,1,1]],ln),i([[8,25,31],[12,26,32],[32,27,33],[43,27,33]],2310996),t(39,27,33,1.5,as);for(let s of[-8,1])e([[26,s,15],[27,s+2,24],[25,s+4,34]],1.8,s<0?as:os);e([[4,30*n,47],[6,32*n,87],[11,34*n,131]],1.15,pa)}function hv({loft:i,ring:t},e){i([[-42,1,1],[-31,43,39],[-7,54,49,4],[38,55,55,2],[91,60,59,-2],[155,76,72,2],[240,84,80],[329,92,83],[420,86,77]],ln,22),i([[183,84,80,0,e*5],[188,92,90,-1,e*5],[210,91,89,-2,e*5],[244,96,87,-4,e*5],[301,99,92,-8],[371,110,94,-10],[430,106,89,-8],[464,86,70,-7],[476,1,1]],(n,s,r)=>Jt(s)*e>.86?Jt(s)*e>.98?as:ql:r[2]<201?ql:Ci,26),t(189,92,90,2.4,as,-1,e*5)}function uv({loft:i,ring:t},e){i([[57,1,1,-5],[89,28,24,-6],[112,31,28,-7],[144,37,34,-8],[217,49,45,-14],[269,58,51,-15],[311,57,50,-11],[358,48,46,-4],[397,47,46,1],[421,43,43],[449,1,1]],ln,20,([n,s,r],o)=>[n+4*Cn(0,pe(o))**5,s+e*3*Jt(cn*r/410),r]),i([[-12,38,36],[27,38,35],[60,35,32,-5],[95,37,35,-7],[101,38,36,-7],[113,38,36,-7]],os);for(let n of[88,100])t(n,38,36,3,n===88?ga:Ci,-7)}function dv({grid:i,tube:t,oval:e}){let n=[[0,3,52,28],[6,24,88,18],[27,38,98,9],[61,42,105,6],[91,43,102,7],[123,43,84,8],[151,46,67,5],[187,52,56,4],[222,53,51,5],[248,46,48,8],[266,32,44,14],[277,14,35,20],[280,1,31,27]],s=r=>Math.sign(r)*_a(r)**.68;i(n.length-1,24,(r,o)=>Jt(o)>.2&&r<.55?Ci:ga,(r,o,a)=>{let[c,l,h,u]=n[a];return[c,l*s(pe(o)),u+(h-u)*(.5+.5*s(Jt(o)))]});for(let[r,o,a]of[[2,16,os],[0,6,ql]])i(n.length-1,20,a,(c,l,h)=>{let[u,f]=n[h],m=c>.76?15*((c-.76)/.24)**2:0;return[u,(f+2)*s(pe(l)),r+m+o*(.5+.5*s(Jt(l)))]});e([72,0,90],[47,44,18],Ci,16);for(let r of ke){t([[37,38*r,86],[56,43*r,95],[83,43*r,96],[108,40*r,87]],4,as),t([[39,39*r,34],[73,43*r,27],[116,45*r,44],[160,48*r,31],[201,49*r,37]],o=>2+5*Jt(cn*o),os,6,18),t([[86,44*r,25],[117,46*r,35],[141,47*r,30]],3,nv,6,10);for(let o=0;o<5;o++){let a=113+o*16,c=89-o*7;t([[a,r*24,c-5],[a+8,0,c],[a+16,-r*24,c-11]],2.7,os,6,5)}}}function fv({loft:i,tube:t,oval:e},n,s){s||i([[-23,1,1],[-14,18,20],[2,23,28],[29,25,38],[69,20,43],[89,15,40],[100,12,31],[104,1,1]],ln,16);for(let o=0;o<4;o++){let a=n*(o-1.5)*20,c=[74,85,80,62][o],l=[88,94,91,83][o],h=s?4:[9.9,10.2,9.5,8.3][o],u=[[0,a,l],[6,a*1.18,l+c*.43],[17,a*1.28,l+c*.75],[32,a*1.31,l+c*.9]];s&&t([[0,.35*a,10],u[0]],4.6,Ve),t(u,f=>h*(1-.3*f),s?Pe:ln,9,9);for(let f of s?[0,1,2,3]:[3])e(u[f],[h*.75,h*.76,h*.82],s?Ve:ln,8,5)}let r=[[5,-16*n,16],[14,-38*n,41],[30,-56*n,62],[48,-62*n,78]];if(t(r,o=>(s?6:15)*(1-.43*o),s?Ve:ln,10,10),e(r.at(-1),s?[5,5,5]:[9,9,10],s?Pe:ln),s)for(let o of ke)e([0,o*10,7],[9,10,12],Ve)}function da(i,t,e,n,s=[0,0,0]){let r=ce(...t),o=ce(...e),a=r.clone().lerp(o,.5).add(ce(...s));i.tube([t,a.toArray(),e],c=>n*(.75+.22*Jt(cn*c)+.88*_a(2*c-1)**6),Pe,10,14);for(let c of[t,e])i.oval(c,[1.46*n,1.7*n,1.48*n],Ve,10,6)}function pv({loft:i,oval:t,tube:e}){i([[-65,1,1,25],[-57,58,40,19],[-38,81,58,1],[-12,91,67,-5],[9,95,70,-6],[46,92,72,-8],[75,79,66,-10],[96,56,51,-13],[104,1,1,-13]],Pe,26);for(let n of ke)t([72,31*n,-7],[11,18,20],4205354,14,10),t([53,48*n,-31],[17,13,10],Ve),e([[-4,55*n,-31],[7,52*n,-72],[41,42*n,-87],[68,20*n,-92],[72,0,-92]],9,Pe,9,12),e([[80,9*n,12],[78,32*n,17],[67,50*n,9]],5,Ve);t([82,0,-32],[7,9,13],5520178);for(let n=-4;n<=4;n++)for(let s of[-70,-59])t([78-.94*n*n,n*7,s],[6,4.1,6],Ve,7,5)}function mv({tube:i,oval:t}){let e=n=>-48-26*Jt(cn*(n-100)/450);i(Array.from({length:17},(n,s)=>[e(56+27*s),0,56+27*s]),9,Ve,8);for(let n=0;n<17;n++){let s=56+27*n,r=e(s),o=20-5*n/16;t([r,0,s],[o,1.12*o,11],Pe,10,6),t([r,0,s+12],[o*.85,o,3.7],8825510,9,4),i([[r+1,0,s],[r-20,0,s],[r-34,0,s-9]],6,Pe,6,4),i([[r-7,-28,s],[r-3,0,s],[r-7,28,s]],5,Pe,6,4)}i([[84,0,303],[87,0,364],[72,0,447]],n=>8+6*n,Pe,10,9);for(let n of ke)for(let s=0;s<12;s++){let r=460-s*18,o=Jt((s+1)*cn/15),a=75+74*o,c=[e(r),n*15,r],l=[81,n*10,446-s*18],h=[c,[-87,n*a*.53,r+5],[-44,n*a*.93,r-14],[4,n*a,r-34],[56,n*a*.68,r-51]];s<7?h.push(l):s<10?h.push([77,n*39,304-8*(s-7)]):h.pop(),i(h,6.1-.14*s,Pe,7,16)}}function gv({loft:i,tube:t,oval:e}){i([[-51,6,6,-53],[8,32,49,-52],[66,22,39,-48],[77,11,10,-43]],Pe,12);for(let n of ke)i([[-35,8,16,2,n*94],[2,44,35,0,n*92],[35,68,26,-12,105*n],[76,73,23,-18,117*n],[113,52,15,-29,121*n],[124,8,6,-29,121*n]],Pe,17),t([[-66,0,45],[-70,n*57,45],[-38,n*87,6],[-8,n*94,-62],[39,n*55,-55],[70,n*10,-30],[47,n*50,-8],[7,n*90,0]],12,Ve,9,22),e([0,92*n,0],[29,25,27],Kr)}function _v(i){i.tube([[32,0,29],[72,0,59],[100,0,39]],18,Pe),i.oval([40,0,34],[36,29,28],Ve),i.oval([69,0,63],[26,27,23],Pe);for(let t=-2;t<=2;t++)i.oval([100,t*12,37],[19,8,17],Pe,9,6),i.tube([[105,t*12,40],[153,t*17,33],[204,t*19,22]],6.8,Pe),i.oval([204,t*19,22],[11,9,9],Ve),i.tube([[204,t*19,22],[231,t*19,17],[263-4*t*t,t*18,15]],6,Pe),i.oval([231,t*19,17],[8,7,7],Ve,8,5),i.oval([263-4*t*t,t*18,15],[8,7,7],Ve,8,5)}function On(i,t,e,n,s=[0,0,0]){let r=ce(...t),o=ce(...e),a=ce(...s),c=o.clone().sub(r).normalize(),l=Jr(a.lengthSq()?a:Up,c),h=ce().crossVectors(c,l);i.grid(12,14,(u,f)=>u<.07||u>.93?16767933:Jt(7*f+.77*u)>.15?14323838:16761505,(u,f)=>{let m=Jt(cn*u)**.71,g=n*(.09+.91*m);return r.clone().lerp(o,u).addScaledVector(a,m).addScaledVector(l,g*.74*pe(f)).addScaledVector(h,g*Jt(f)).toArray()})}function xv(i){for(let t of ke){for(let e=0;e<4;e++){let n=33+e*64;On(i,[64,35*t,n],[76,36*t,n+65],34,[10,0,0])}for(let e=0;e<3;e++)On(i,[39-e*24,88*t,22],[61-e*26,112*t,272-e*18],27,[18,8*t,0]),On(i,[-72,(24+20*e)*t,67],[-38,(61+42*e)*t,434],34,[-35,0,0]);for(let e=0;e<4;e++)On(i,[86,16*t,302+41*e],[44,t*149,416+5*e],36,[24,0,0]);On(i,[-39,t*64,110],[-8,t*134,282],32,[0,20*t,0]),On(i,[-43,t*17,518],[-35,t*165,451],28,[-29,0,4])}}function Lp(i,t,e){let n=(s,r,o,a)=>On(i,s,r,o,a);if(t==="shoulder")for(let s of[-1,1])n([12*s,e*8,226],[7*s,-8*e,341],49,[6*s,e*26,0]);if(t==="upper"&&(n([12,-8,39],[9,8,270],35,[26,0,0]),n([-11,0,8],[-17,0,289],37,[-23,0,0]),n([2,e*13,17],[2,e*19,180],21,[10,e*11,0])),t==="fore")for(let s=0;s<6;s++){let r=ma*s/6,o=pe(r),a=Jt(r);n([o*15,a*18,2],[o*21,a*25,263],17,[o*14,a*14,-10])}if(t==="thigh"){for(let s=0;s<6;s++){let r=ma*s/6,o=pe(r),a=Jt(r);n([22*o,25*a,18],[29*o,e*10+32*a,408],38+6*o,[o*18,a*18,0])}n([43,-e*31,56],[35,54*e,399],16,[22,0,0])}if(t==="shin"){for(let s of ke)n([-33,0,69],[-16,s*18,402],28,[-27,s*8,0]),n([17,13*s,1],[9,s*20,373],18,[6,14*s,0]);i.tube([[-30,0,-45],[-30,0,30],[-40,0,102]],9,Ve)}}var Wu={trunk:490,pelvis:1,neck:162,head:1,upper:321,fore:275,hand:1,thigh:433,shin:414,foot:280},yv={trunk:"core",pelvis:"hips",upper:"shoulder",fore:"elbow",hand:"wrist",thigh:"legs",shin:"legs",foot:"legs",neck:"shoulder"},An=16777215;function vv(i){let t=new Te,e={},n=[],s=i==="player",r=i==="neural",o=i==="muscle"||r;function a(p,d,y,v="surface",x=yv[p],b=d){if(v==="nerve"&&!r)return;let M=p+d,T=e[M]??=new Te;T.parent||(T.name=M,t.add(T));let P=sv();y(P,d);let w=v==="nerve",S=w?new Ne({vertexColors:!0,transparent:!0,opacity:.84,depthTest:!1,depthWrite:!1}):new Fe({vertexColors:!0,roughness:.7,side:Re});w&&S.color.set(6682597),r?w?n.push([S,x,!0,b]):S.color.set(v==="tissue"?2249060:5011586):v==="tissue"&&n.push([S,x,!1,d]),i==="ligament"&&(S.transparent=!0,S.opacity=.36,S.depthWrite=!1);let R=new oe(P.finish(),S);R.name=M+" "+v,R.userData.region={key:p,side:d,type:v},w&&(R.renderOrder=8),T.add(R)}if(a("head",0,s?rv:pv),r&&a("head",0,p=>{for(let d of ke){for(let y=0;y<5;y++){let v=77-y*7,x=d*(7+y*11),b=Array.from({length:15},(M,T)=>{let P=cn*T/14;return[-8+v*pe(P),x+3*Jt(6*P),17+(v-8)*Jt(P)+4*Jt(P*8)]});p.tube(b,2.2,An,6,25)}p.tube([[0,0,0],[-11,d*6,9],[20,d*19,49],[23,d*8,84]],4,An)}},"nerve","central"),a("trunk",0,s?ov:mv),a("pelvis",0,s?av:gv),a("neck",0,p=>{if(s)p.loft([[-43,3,3],[-21,73,78],[19,57,62],[69,48,56],[111,51,57],[164,12,12]],ln,22);else{p.tube([[0,0,0],[0,0,119]],8,Pe);for(let d=0;d<7;d++)p.oval([0,0,9+18*d],[15,17,8],Pe,10,6)}}),o){a("trunk",0,xv,"tissue"),a("pelvis",0,p=>{for(let d of ke)On(p,[-46,79*d,-61],[-36,72*d,108],69,[-48,d*23,0])},"tissue"),a("neck",0,p=>{for(let d of ke)On(p,[37,14*d,1],[-12,35*d,104],21,[10,12*d,0])},"tissue"),a("trunk",0,p=>{p.tube([[0,0,0],[-52,0,62],[-78,0,328],[-48,0,490]],4.9,An)},"nerve","central");for(let p of ke)a("trunk",0,d=>{d.tube([[-52,0,467],[-38,p*77,457],[0,p*200,490]],4,An)},"nerve","arm",p);a("trunk",0,p=>{for(let d of ke)for(let y of[129,190,251])p.tube([[-67,0,y],[-66,d*58,y-16],[-18,d*120,y-35]],2.7,An)},"nerve","core"),a("pelvis",0,p=>{for(let d of ke)p.tube([[0,0,0],[-24,52*d,-3],[0,95*d,0]],4,An)},"nerve","lower"),a("neck",0,p=>p.tube([[0,0,0],[-7,0,91],[0,0,162]],4.7,An),"nerve","central")}for(let p of ke)if(a("hand",p,d=>fv(d,p,!s)),a("foot",p,s?dv:_v),s)a("upper",p,cv),a("fore",p,lv),a("thigh",p,hv),a("shin",p,uv);else if(a("scapula",p,d=>{d.oval([-62,-p*89,-57],[14,51,69],Pe,12,9,.22),d.tube([[-71,-p*103,-18],[-49,-p*52,-4],[-24,-p*18,3]],12,Pe),d.oval([0,0,0],[28,27,28],Kr)}),a("upper",p,d=>{da(d,[0,0,10],[0,0,311],14,[-6,-4*p,0]),d.oval([0,0,0],[19,27,18],Kr),d.oval([0,0,318],[26,26,26],Ve)}),a("fore",p,d=>{d.oval([0,11*p,263],[13,12,13],Ve),d.oval([0,0,0],[13,22,12],Kr)}),a("thigh",p,d=>{da(d,[0,0,23],[0,p*32,397],19,[11,5*p,0]),da(d,[0,p*32,397],[0,0,430],16),d.oval([0,0,0],[32,38,26],Kr),d.oval([35,0,0],[14,21,24],Ve)}),a("shin",p,d=>{da(d,[0,0,2],[0,-9*p,389],18,[6,-6*p,9]),da(d,[-5,p*23,0],[-5,p*23,369],8,[-4,6*p,0]),d.oval([0,0,0],[20,25,14],Kr)}),o){a("upper",p,d=>Lp(d,"shoulder",p),"tissue","shoulder");for(let d of["upper","fore","thigh","shin"]){a(d,p,x=>Lp(x,d,p),"tissue",d==="upper"?"elbow":d==="fore"?"wrist":"legs");let y=Wu[d];a(d,p,x=>{x.tube([[0,0,0],[-13,p*10,.36*y],[-16,p*7,.78*y],[0,0,y]],3.9,An)},"nerve",d==="upper"?"arm":d==="fore"?"distalArm":"legs"),a(d,p,x=>{x.tube([[-9,5*p,.56*y],[0,p*21,.41*y],[10,p*32,.29*y]],1.75,An),x.oval([0,0,0],[5,5,5],An)},"nerve")}a("fore",p,d=>On(d,[8,p*9,-2],[2,p*15,201],14,[12,9*p,0]),"tissue","wrist"),a("hand",p,d=>{On(d,[2,0,10],[27,-42*p,57],16,[10,-5*p,0]),On(d,[3,9*p,7],[7,26*p,80],13,[9,6*p,0])},"tissue","wrist"),r&&(a("hand",p,d=>{d.tube([[0,0,0],[1,0,53]],3,An);for(let y of[-27,-8,8,27])d.tube([[1,0,49],[1,y,89],[12,y*1.3,137]],1.7,An)},"nerve","wrist"),a("foot",p,d=>d.tube([[75,0,75],[93,0,34],[181,0,23],[233,0,22]],2.6,An),"nerve","legs"))}let c=s?null:Dp(i);c&&t.add(c.mesh);function l(p){let d=p.geometry,y=d.attributes.position,v=d.attributes.normal;return p.frustumCulled=!1,{position:y,normal:v,base:y.array.slice(),normals:v.array.slice()}}let h=e.trunk0.children.map(l),u=s?ke.map(p=>l(e["fore"+p].children[0])):[];function f(p,d){if(!s)return;let{position:y,normal:v,base:x,normals:b}=u[p<0?0:1],M=p*d*cn/180;for(let T=0;T<x.length;T+=3){let P=x[T],w=x[T+1],S=x[T+2],R=Cn(0,$r(1,(S-42)/225)),U=M*(1-R*R*(3-2*R)),N=pe(U),k=Jt(U),E=b[T],F=b[T+1],X=b[T+2]+M*6*R*(1-R)*(P*F-w*E)/225,D=1/(Gu(E*E+F*F+X*X)||1);y.setXYZ(T/3,P*N-w*k,P*k+w*N,S),v.setXYZ(T/3,(E*N-F*k)*D,(E*k+F*N)*D,X*D)}y.needsUpdate=v.needsUpdate=!0}function m(p){let d=p.spineTwist||0,y=p.spineBow||0;for(let{position:v,normal:x,base:b,normals:M}of h){for(let T=0;T<b.length;T+=3){let P=b[T+2],w=Cn(0,$r(1,P/490)),S=1-w,R=d*S*S,U=pe(R),N=Jt(R),k=-4*y*(1-2*w),E=1/Gu(1+k*k),F=U*b[T]-N*b[T+1],X=N*b[T]+U*b[T+1],D=U*M[T]-N*M[T+1],Y=N*M[T]+U*M[T+1],O=M[T+2];v.setXYZ(T/3,F*E-1960*y*w*S,X,P-F*k*E),x.setXYZ(T/3,(D+O*k)*E,Y,(O-D*k)*E)}v.needsUpdate=x.needsUpdate=!0}}let g=Xl(10370372),_=Xl(16750637);return{root:t,frames:e,paths:c,bendTrunk:m,twistSleeve:f,tints:n,cold:g,hot:_,rest:Xl(4770508),active:Xl(16766305)}}function Np(){let i=new Te,t=new Map;return i.name="Athlete",i.applyPose=(e,n="player")=>{if(!t.has(n)){let D=vv(n);t.set(n,D),i.add(D.root)}for(let[D,Y]of t)Y.root.visible=D===n;let{frames:s,paths:r,bendTrunk:o,twistSleeve:a,tints:c,cold:l,hot:h,rest:u,active:f}=t.get(n),m=e.height/1800,g=ce(...e.hip),_=ce(...e.head),p=ce(...e.nose),d=ce(...e.neck),y=ce(...e.left.shoulder).sub(ce(...e.right.shoulder)),v=ce(...e.left.hip).sub(ce(...e.right.hip)),x=ce(...e.chest),b=x.clone().sub(g).normalize(),M=Jr(e.chestLeft?ce(...e.chestLeft):y,b),T=ce().crossVectors(M,b).normalize();function P(D,Y,O,tt,q,st,et=m,Z=m,B=m){let H=s[D+Y];return H.position.copy(O),H.quaternion.setFromRotationMatrix(new re().makeBasis(tt,q,st)),H.scale.set(B,Z,et),H}function w(D,Y,O,tt,q,st=m){let et=tt.clone().sub(O),Z=et.length();Z<.01?et.copy(fa):et.divideScalar(Z);let B=Jr(q,et),H=ce().crossVectors(et,B);return P(D,Y,O,B,H,et,Wu[D]===1?m:Z/Wu[D],st)}w("trunk",0,g,x,T,y.length()/400),o(e);let S=ce().lerpVectors(fa,b,.56).normalize(),R=Jr(v,S);P("pelvis",0,g,ce().crossVectors(R,S),R,S,m,v.length()/190);let U=n==="player"?ce().lerpVectors(x,d,.19):x.clone().addScaledVector(T,-48*m);w("neck",0,U,_,T);let N=p.sub(_).normalize();N.lengthSq()<.9&&N.copy(T);let k=Jr(M,N);P("head",0,_,N,k,ce().crossVectors(N,k));for(let D of ke){let Y=D===1?"left":"right",O=e[Y],[tt,q,st,et,Z,B,H,Q,rt]=["shoulder","elbow","wrist","hand","hip","knee","ankle","toe","heel"].map(xt=>ce(...O[xt])),$=Q.clone().sub(rt),lt=$.length();$.normalize();let Tt=ce().crossVectors(fa,$).normalize();P("foot",D,rt,$,Tt,ce().crossVectors($,Tt),m,m,lt/280);let L=B.clone().sub(H).normalize().add(B.clone().sub(Z).normalize());L.length()<.15&&L.copy($),w("thigh",D,B,Z,L),w("shin",D,H,B,L);let _t=tt.clone().sub(q).normalize().add(st.clone().sub(q).normalize());_t.length()<.08&&_t.copy(T),r&&P("scapula",D,tt,T,M,b),w("upper",D,q,tt,_t),w("fore",D,st,q,_t);let vt=e.striking===Y;a(D,vt&&e.forearmRotation||0);let Et=vt&&e.palm?.w?ce(...e.palm.w).negate():vt?T:fa;w("hand",D,st,et,Et).visible=e.showHand!==!1}if(r){for(let D of Object.values(s))D.updateMatrix();r.update(s,e)}let E=e.command??{},F=e.striking==="left"?1:-1,X={...E,central:Cn(0,...Object.values(E)),lower:Cn(E.hips||0,E.legs||0),arm:Cn(E.shoulder||0,E.elbow||0,E.wrist||0),distalArm:Cn(E.elbow||0,E.wrist||0)};for(let[D,Y,O,tt]of c){let q=tt&&tt!==F&&["arm","distalArm","shoulder","elbow","wrist"].includes(Y),st=O?X[Y]:e.activation?.[Y],et=q?0:Ze.clamp(st??0,0,1);O?(D.opacity=.42+.56*et,D.color.copy(u).lerp(f,et)):D.color.copy(l).lerp(h,et)}return i},i}var{abs:Xs,sqrt:Xu,min:di,max:je,floor:Ws,exp:Op,cos:Mv,sin:bv,PI:Sv}=Math,Rn=(...i)=>new z(...i),De=1.65,Qr=-197.4,to=-64.4,cs=-17.1,Pn=205,xa=98,Yl=75,ls=Pn*xa,Zl=(i,t,e)=>i+Pn*t+ls*e,We=i=>Op(-i*i),ei=i=>di(1,je(0,i)),eo=(i,t,e)=>i+(t-i)*e;function wv(i,t,e){let n=je(0,e-Xs(i-t));return di(i,t)-n*n/(4*e)}var Gs=[[-195,-7,40,20,92,2.1],[-150,-4,37,13,78,2.08],[-110,-2,33,8.2,64,2.05],[-80,-1,30,5.8,51,2.12],[-60,-1,29.5,4.6,41,2.26],[-49,-1,30.5,3,36,2.37],[-37,0,32,1,32,2.5],[-21,1,35,.35,30,2.87],[-3,1.8,38,0,28.6,3.1],[17,.5,40.8,-.15,27.9,3.35],[29,.4,40,-.1,26.8,3],[37,1.7,37,.7,24,2.65],[43,3,33,2,21,2.5],[49,4,23,5,17,2.25],[52,5,13,7,13,2]];function Bp(i){let t=0;for(;t<Gs.length-2&&i>Gs[t+1][0];)t++;let e=Gs[t],n=Gs[t+1],s=Gs[je(0,t-1)],r=Gs[di(Gs.length-1,t+2)],o=n[0]-e[0],a=ei((i-e[0])/o),c=a*a*(3-2*a);return e.map((l,h)=>eo(l,n[h],c)+o*a*(1-a)*((1-a)*(n[h]-s[h])/(n[0]-s[0])-a*(r[h]-e[h])/(r[0]-e[0])))}function Tv(i){let t=new Float32Array(Pn*xa*Yl).fill(100);for(let n=1;n<Pn-1;n++){let s=Qr+De*n;if(s<-185||s>57)continue;let[,r,o,a,c,l]=Bp(s);for(let h=1;h<xa-1;h++){let u=to+De*h,f=(u-r)/o;if(Xs(f)>1.32)continue;let m=c;for(let[y,v]of Object.entries(ii)){if(y==="thumb")continue;let[x,b]=v[0];m+=1.25*We((u-b*(.73+s/125))/3.9)*We((s+1)/43)+3.2*We((s-x)/8)*We((u-b)/7.5)}let g=a+.13*We((s+11)/18)*We((u+3)/12)-.54*We((s+11)/23)*We((u+24)/10),_=(m-g)/2,p=(m+g)/2,d=Xs(f)**l;for(let y=je(1,Ws((g-cs-12)/De));y<di(Yl-1,(m-cs+12)/De);y++){let v=cs+y*De,x=_*((d+Xs((v-p)/_)**l)**(1/l)-1),b=i?-72:-183,M=i?je(0,(-s-59)/4)**2:je(0,(-s-132)/11);t[Zl(n,h,y)]=je(x+M,b-s,s-51)}}}function e(n,s){let r=new Map;for(let o=1;o<n.length;o++){let[a,c,l,h]=n[o-1],[u,f,m,g]=n[o],_=u-a,p=f-c,d=m-l,y=1/(_*_+p*p+d*d),v=je(h,g)+s;for(let x=je(1,Ws((di(l,m)-cs-v)/De));x<di(Yl-1,(je(l,m)-cs+v)/De);x++){let b=cs+x*De-l;for(let M=je(1,Ws((di(c,f)-to-v)/De));M<di(xa-1,(je(c,f)-to+v)/De);M++){let T=to+M*De-c;for(let P=je(1,Ws((di(a,u)-Qr-v)/De));P<di(Pn-1,(je(a,u)-Qr+v)/De);P++){let w=Qr+P*De-a,S=ei((w*_+T*p+b*d)*y),R=Xu((w-S*_)**2+(T-S*p)**2+(b-S*d)**2)-eo(h,g,S),U=Zl(P,M,x);R<s&&R<(r.get(U)??100)&&r.set(U,R)}}}}for(let[o,a]of r)t[o]=wv(t[o],a,s)}e([[-36,18,14.8,12.5],[-23,23,13.6,13.3],[-8,26,12,13],[4,29,11.25,11.6],[15,28,11.8,10.7]],3.1),e([[-27,-18,13.7,12],[-9,-26,12.1,12.1],[8,-28,11.65,11.6],[15,-27,11.6,11]],3.25),e([[-10,33,14,11],[4,44,14,8.5],[20,36,14,7]],8);for(let n of Object.values(ii))e(n,3.55);return t}function Ev(i){let t=new Int32Array(i.length),e=[],n=[],s=[1,Pn,ls],r=[0,1,Pn,Pn+1,ls,ls+1,ls+Pn,ls+Pn+1];for(let a=0;a<Yl-1;a++)for(let c=0;c<xa-1;c++)for(let l=0;l<Pn-1;l++){let h=Zl(l,c,a),u=i[h]<0,f=!1;for(let y=1;y<8;y++)if(i[h+r[y]]<0!==u){f=!0;break}if(!f)continue;let m=0,g=0,_=0,p=0;for(let y=0;y<7;y++){let v=h+r[y],x=i[v];for(let b=0;b<3;b++){if(y&1<<b)continue;let M=i[v+s[b]];if(x<0==M<0)continue;let T=x/(x-M);m+=(y&1)+(b===0?T:0),g+=(y>>1&1)+(b===1?T:0),_+=(y>>2&1)+(b===2?T:0),p++}}let d=t[h]=e.length/3;e.push(Qr+De*(l+m/p),to+De*(c+g/p),cs+De*(a+_/p));for(let y=0;y<3;y++){if(i[h+s[y]]<0===u)continue;let v=s[(y+1)%3],x=s[(y+2)%3],b=t[h-v],M=t[h-v-x],T=t[h-x];u?n.push(d,b,M,d,M,T):n.push(d,T,M,d,M,b)}}let o=new Qt;return o.setAttribute("position",new Bt(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function Av(i){let t=[],e=i.attributes.position,n=i.attributes.normal,s=new Lt(12154192),r=new Lt(13597532),o=new Lt(14982518),a=s.clone(),c=Object.values(ii).map(l=>[0,4,6,8].map(h=>l[h]));for(let l=0;l<e.count;l++){let h=e.getX(l),u=e.getY(l),f=e.getZ(l),m=n.getZ(l),g=ei(-m+.15)*ei((h+84)/56),_=0,p=0;if(h>-40){for(let d of c)for(let y=0;y<d.length;y++){let[v,x,b,M]=d[y],T=h-v,P=u-x,w=f-b;if(Xs(T)>21||Xs(P)>17)continue;let S=Xu(T*T+P*P+w*w);if(_=je(_,We(S/(1.55*M))),y>0&&y<3){let[R,U,N]=d[y-1],k=v-R,E=x-U,F=b-N,X=(T*k+P*E+w*F)/Xu(k*k+E*E+F*F);p+=.13*We((S-M)/2.8)*(We(X/1.1)+.6*We((X+2.8)/1.2))}}p+=.08*g*(We((h-19+u*.15-.005*u*u)/1.4)*We((u+12)/26)+We((u-11-.46*h-.012*h*h)/1.45)*We((h+6)/25))}h<-40&&(p+=.06*g*(We((h+54+.015*u*u)/1.4)+We((h+59+.015*u*u)/1.5))),a.copy(s).lerp(r,_*.75).lerp(o,g*.8).multiplyScalar(1-p),t.push(a.r,a.g,a.b)}i.setAttribute("color",new Bt(t,3))}function Cv(i,t,e){let n=Rn(...t.at(-1).slice(0,3)),s=t.at(-1)[3],r=n.clone().sub(Rn(...t.at(-3).slice(0,3))).normalize(),o=i==="thumb"?Rn(-.52,.88,.44):Rn(0,0,1),a=Rn().crossVectors(o,r).normalize(),c=Rn().crossVectors(r,a),l=[],h=[],u=[],f=18,m=new Lt(14850948),g=new Lt(16307124),_=m.clone();function p(y){let v=(y.x-Qr)/De,x=(y.y-to)/De,b=(y.z-cs)/De,M=Ws(v),T=Ws(x),P=Ws(b),w=Zl(M,T,P),S=R=>eo(e[w+R],e[w+R+1],v-M);return eo(eo(S(0),S(Pn),x-T),eo(S(ls),S(ls+Pn),x-T),b-P)}for(let y=0;y<=f;y++)for(let v=0;v<=f;v++){let x=2*y/f-1,b=2*v/f-1,M=x*(1-.21*b**4),T=b*(1-.15*x**4),P=n.clone().addScaledVector(r,s*(.8*M-.33)).addScaledVector(a,s*.615*T),w=0,S=2*s;for(let U=0;U<10;U++){let N=(w+S)/2;p(P.clone().addScaledVector(c,N))<0?w=N:S=N}P.addScaledVector(c,w+.12+.16*(1-T*T)),l.push(...P.toArray()),_.copy(m).lerp(g,ei(10*(x-.78))+.31*ei(9*(-M-.78))),u.push(_.r,_.g,_.b);let R=y*(f+1)+v;y*v&&h.push(R-f-2,R-1,R,R-f-2,R,R-f-1)}let d=new Qt;return d.setAttribute("position",new Bt(l,3)),d.setAttribute("color",new Bt(u,3)),d.setIndex(h),d.computeVertexNormals(),d}function Rv(){let i=[],t=[],e=[],s=new Lt(2310996),r=new Lt(4426123),o=s.clone(),a=[[-194,1],[-192,2.5],[-190,2.4],[-184,2.4],[-164,2.35],[-144,2.3],[-124,2.3],[-123,2.6],[-120,2.6],[-119,2.2],[-113,2.25],[-111,2.5],[-110,2],[-110,0],[-111,-4]];for(let l=0;l<a.length;l++){let[h,u]=a[l],[,f,m,g,_,p]=Bp(h);for(let d=0;d<96;d++){let y=2*Sv*d/96,v=u+.19*(d%2),x=T=>Math.sign(T)*Xs(T)**(2/p);i.push(h,f+(m+v)*x(Mv(y)),(_+g)/2+((_-g)/2+v)*x(bv(y))),o.copy(h===-123||h===-120?r:s).multiplyScalar(1+.045*(d%2)),e.push(o.r,o.g,o.b);let b=l*96+d,M=l*96+(d+1)%96;l&&t.push(b-96,M-96,b,b,M-96,M)}}for(let l=1;l<95;l++)t.push(0,l+1,l);let c=new Qt;return c.setAttribute("position",new Bt(i,3)),c.setAttribute("color",new Bt(e,3)),c.setIndex(t),c.computeVertexNormals(),c}function Pv(i){let t=i.attributes.position,e=[],n=new Array(4),s=new Array(4),r={};for(let[o,a]of Object.entries(ii)){let c=a[0][1];r[o]=[{id:jl("palm",c>11?2:c<-11?0:1)},...[0,4,6].map(l=>{let[h,u,f,m]=a[l],g=a[l+1],_=a[je(0,l-1)],p=g[0]-_[0],d=g[1]-_[1],y=g[2]-_[2],v=.5/(m*Math.hypot(p,d,y));return{a:h,b:u,c:f,kx:p*v,ky:d*v,kz:y*v,id:jl(o,l)}})]}for(let o=0;o<t.count;o++){let _=function(p,d){if(!(d<=0)){for(let y=2;y<g.length;y+=2)if(g[y]===p){g[y+1]+=d;return}g.push(p,d)}},a=t.getX(o),c=t.getY(o),l=t.getZ(o);if(a<-52)continue;s.fill(1/0);for(let p=0;p<Gn.length;p++){let d=Gn[p],y=(a-d.x)**2+(c-d.y)**2+(l-d.z)**2-d.r*d.r;if(y>=s[3])continue;let v=3;for(;v&&y<s[v-1];v--)s[v]=s[v-1],n[v]=n[v-1];s[v]=y,n[v]=p}let h=ei((a+52)/24),u=ei((84-je(a,c))/28),f=s[0],m=0;for(let p=0;p<4;p++){let d=Gn[n[p]].part===Gn[n[0]].part;m+=s[p]=Op((f-s[p])/(56+80*u))*(d?1:u)}let g=[3*o,1-h];for(let p=0;p<4;p++)if(s[p]){let d=n[p],y=r[Gn[d].part],v=h*s[p]/m;if(!y){_(d,v);continue}for(let x=1;x<y.length&&v>0;x++){let{a:b,b:M,c:T,kx:P,ky:w,kz:S}=y[x],R=ei(.5+(a-b)*P+(c-M)*w+(l-T)*S),U=v*R*R*(3-2*R);_(y[x-1].id,v-U),v=U}_(y[3].id,v)}e.push(g)}return e}function Iv(i,t,e,n){let s=i.attributes.position,r=s.array,o=t.attributes.position.array;if(!n)r.set(o);else for(let a of e){let c=a[0],l=o[c],h=o[c+1],u=o[c+2],f=a[1]*l,m=a[1]*h,g=a[1]*u;for(let _=2;_<a.length;_+=2){let p=n[a[_]].m,d=a[_+1];f+=d*(p[0]*l+p[1]*h+p[2]*u+p[9]),m+=d*(p[3]*l+p[4]*h+p[5]*u+p[10]),g+=d*(p[6]*l+p[7]*h+p[8]*u+p[11])}r[c]=f,r[c+1]=m,r[c+2]=g}s.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}var jl=(i,t)=>Gn.findIndex(e=>e.part===i&&e.station===t),Dv=[-59,0,23];function Lv(){let i=new Te,t={},e=[],n=[];i.name="Hand anatomy";function s(S,R=-1){let U={rest:Rn(...S),point:Rn(...S),index:R};return e.push(U),U}let r=(S,R,U,N,k,E=k,F=0)=>{(t[S]??=[]).push({label:R,a:U,b:N,width:k,depth:E,extra:F})},o=(S,R,U,N)=>r(S,R,U,U,N,N,N);function a(S,R,U,N){for(let k=1;k<U.length;k++)r(S,R,U[k-1],U[k],N,N,N*.9)}let c={};for(let[S,R,U,N,k]of[["Scaphoid",-49,14,20,8],["Lunate",-51,0,19,7],["Triquetrum",-50,-13,18,6],["Pisiform",-48,-17,10,4],["Trapezium",-35,21,16,7],["Trapezoid",-34,10,16,5.7],["Capitate",-34,-1,18,8.3],["Hamate",-35,-15,16,7.5]]){let E=s([R,U,N]);c[S]=E,o("bone",S,E,k)}let l=s(Dv);for(let[S,R,U]of[["Radiocarpal",l,c.Scaphoid],["Ulnocarpal",l,c.Triquetrum],["Scapholunate",c.Scaphoid,c.Lunate],["Lunotriquetral",c.Lunate,c.Triquetrum],["Transverse carpal",s([-42,20,9]),s([-43,-18,9])]])r("ligament",S,R,U,2.5,1,2);let h=s([-31,5,10]),u=s([-32,-19,9]);a("nerve","Median nerve",[s([-62,6,16]),s([-42,5,12]),h],1.55),a("nerve","Ulnar nerve",[s([-61,-18,14]),s([-44,-21,9]),u],1.38),a("nerve","Recurrent thenar branch",[h,s([-22,17,8]),s([-26,25,12])],1.2),a("nerve","Deep ulnar branch",[u,s([-23,-12,14]),s([-15,5,18]),s([-3,18,13])],1.24);let f={};for(let[S,R]of Object.entries(ii)){let U=S==="thumb",N=[0,4,6,8].map($=>jl(S,$)),[k,E]=R[0],F=R[8],X=Math.hypot(F[0]-k,F[1]-E),D=(F[0]-k)/X,Y=(F[1]-E)/X,O=($,lt,Tt,L,_t=N[$])=>{let vt=R[[0,4,6,8][$]];return s([vt[0]+lt*D-Tt*Y,vt[1]+lt*Y+Tt*D,vt[2]+L],_t)},tt=N.map(($,lt)=>O(lt,lt===3?1.8:0,0,0));f[S]=tt;let q=s([-26,E*.6,16]),st=U?["Metacarpal","Proximal phalanx","Distal phalanx"]:["Proximal phalanx","Middle phalanx","Distal phalanx"],et=U?["CMC","MCP","IP"]:["MCP","PIP","DIP"],Z=R[0][3]/11;U||(r("bone",S+" metacarpal",q,tt[0],4.4*Z,5*Z,2.5),o("joint",S+" CMC",q,5*Z));let B=[s([-44,U?12:E*.27,12])],H=[s([-47,E*.7,28])],Q=[S==="little"?u:h],rt=[E<0?u:h];U||(Q.push(s([0,(E+7)*.8,6])),rt.push(s([0,(E-7)*.8,6])));for(let $=0;$<3;$++){let lt=[5.8,4.9,4][$]*Z,Tt=$?N[$-1]:jl("palm",E>11?2:E<-11?0:1),L=S+" "+et[$];if(r("bone",S+" "+st[$],tt[$],tt[$+1],lt*.68,lt*.75,2),o("joint",L,tt[$],lt),U&&$===0)r("ligament","Thumb CMC dorsoradial",s([-32,25,21]),O(0,5,4,4),1.7,1.3,1.3),r("ligament","Thumb CMC anterior oblique",s([-34,21,10]),O(0,6,-3,-5),1.7,1.3,1.3);else for(let _t of[-1,1]){let vt=lt*_t*.96;r("ligament",L+(_t>0?" radial":" ulnar")+" collateral",O($,-5,vt,1.4,Tt),O($,5,vt,-1.8),1.18,1.36,1.5)}(!U||$>0)&&r("plate",L+" volar plate",O($,-4,0,-lt,Tt),O($,5,0,-lt),lt*.69,1.2,1.5),B.push(O($,0,0,-lt-1.4)),H.push(O($,0,0,lt+1.2)),Q.push(O($,0,lt*.95,-2.4)),rt.push(O($,0,-lt*.95,-2.4))}if(o("joint",S+" distal tuft",tt[3],2.8*Z),B.push(O(3,-6,0,-3.4)),H.push(O(3,-6,0,3.4)),Q.push(O(3,-1,2,-2.4)),rt.push(O(3,-1,-2,-2.4)),a("tendon",U?"Flexor pollicis longus":S+" deep flexor",B,1.55),a("tendon",U?"Extensor pollicis longus":S+" extensor",H,1.03),a("sensory",S+" radial digital branch",Q,.86),a("sensory",S+" ulnar digital branch",rt,.86),!U){for(let $ of[-1,1])a("tendon",S+" superficial flexor",[B[0],O(0,8,$*2.5,-6),O(1,-3,$*3,-5,N[0]),O(1,7,$*3,-3)],.94);r("muscle",S+" lumbrical",s([-14,E*.6+3,8]),O(0,8,6,-3),2.55,3.1)}}let{thumb:m,index:g,middle:_,ring:p,little:d}=f;r("muscle","Thenar mound",s([-38,18,11]),m[1],8,6),r("muscle","Adductor pollicis",s([8,5,11]),m[1],5.9,4),r("muscle","Hypothenar mound",c.Pisiform,d[0],7.1,5);for(let[S,R]of[[m,g],[g,_],[_,p],[p,d]]){let U=S[0].rest.clone().lerp(R[0].rest,.5);r("muscle","Dorsal interosseous",s([-23,U.y*.53,16]),s([24,U.y,14],R[0].index),5,4.3)}let y=new wi(1,10,7),v=new Lt(11028806),x=new Lt(16753757);for(let[S,R]of Object.entries({bone:16048057,joint:16773074,ligament:5953223,plate:4234393,tendon:16045485,muscle:13066576,nerve:6682597,sensory:9030127})){let U=t[S],N=S==="nerve"||S==="sensory",k=N?new Ne({color:R,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}):new Fe({color:R,roughness:.64}),E=new ko(y,k,U.length);E.name="Hand "+(S==="muscle"?"muscles":S),E.userData.landmarks=U.map(F=>F.label),E.frustumCulled=!1,N&&(E.renderOrder=9),i.add(E),n.push({k:S,color:R,mesh:E,list:U})}let b=new Ue,M=Rn(0,0,1),T=Rn(),P=new Lt(16766305),w;return i.update=(S,R,U,N)=>{let k=w!==S;if(w=S,k)for(let{point:E,rest:F,index:X}of e){let D=S?.[X]?.m;D?E.set(D[0]*F.x+D[1]*F.y+D[2]*F.z+D[9],D[3]*F.x+D[4]*F.y+D[5]*F.z+D[10],D[6]*F.x+D[7]*F.y+D[8]*F.z+D[11]):E.copy(F)}for(let{k:E,color:F,mesh:X,list:D}of n){let Y=R==="neural",O=R==="muscle",tt=R==="ligament",q=E==="ligament"||E==="plate",st=E==="muscle"||E==="tendon";X.visible=E==="nerve"||E==="sensory"?Y:q?tt:st?O||Y:!0;let et=X.material.color;if(E==="nerve"?et.set(4770508).lerp(P,ei(N)):Y&&E!=="sensory"?et.set(3695735):tt&&!q?et.set(7177613):E==="muscle"?et.copy(v).lerp(x,ei(U)):et.set(F),!!k){for(let Z=0;Z<D.length;Z++){let{a:B,b:H,width:Q,depth:rt,extra:$}=D[Z];b.position.lerpVectors(B.point,H.point,.5),T.subVectors(H.point,B.point);let lt=T.length();lt>1e-5?b.quaternion.setFromUnitVectors(M,T.divideScalar(lt)):b.quaternion.identity(),b.scale.set(Q,rt,lt/2+$),b.updateMatrix(),X.setMatrixAt(Z,b.matrix)}X.instanceMatrix.needsUpdate=!0}}},i}var Fp=new Map;function Uv(i,t){if(i===t)return!0;if(!i||!t||i.length!==t.length)return!1;for(let e=0;e<i.length;e++){let n=i[e].m,s=t[e].m;if(n!==s){for(let r=0;r<n.length;r++)if(n[r]!==s[r])return!1}}return!0}function Kl({wristOnly:i=!1}={}){let t=Fp.get(i);if(!t){let h=function(m,g,_){let p=new oe(g,new Fe({vertexColors:!0,roughness:_}));p.name=m,p.castShadow=p.receiveShadow=!0,l.add(p)},l=new Te;l.name="Striking hand";let u=Tv(i),f=Ev(u);Av(f),h("Skin",f,.67);for(let[m,g]of Object.entries(ii))h(m+" nail",Cv(m,g,u),.4);i||h("Cuff",Rv(),.9),t={root:l},Fp.set(i,t)}let e=new Te,n=t.root.clone(),s=n.getObjectByName("Skin");e.name="Articulated hand",e.add(n);let r=s.geometry;s.geometry=r.clone();let o=Object.keys(ii).map(l=>[e.getObjectByName(l+" nail"),Gn.findIndex(h=>h.part===l&&h.station===8)]),a=null,c;return e.applyPose=(l,h="player",u=0,f=0)=>{let{center:m,u:g,v:_,w:p,sign:d=1,bones:y=null}=l;if(e.scale.y=d,e.quaternion.setFromRotationMatrix(new re().makeBasis(Rn(...g),Rn(..._).multiplyScalar(d),Rn(...p))),e.position.set(...m).multiplyScalar(1e3),n.visible=h==="player",!n.visible){c||(c=Lv(),e.add(c)),c.visible=!0,c.update(y,h,u,f);return}if(c&&(c.visible=!1),!Uv(a,y)){a=y,t.weights??=Pv(r),Iv(s.geometry,r,t.weights,y);for(let[v,x]of o){if(v.matrixAutoUpdate=!1,!y)v.matrix.identity();else{let b=y[x].m;v.matrix.set(b[0],b[1],b[2],b[9],b[3],b[4],b[5],b[10],b[6],b[7],b[8],b[11],0,0,0,1)}v.matrixWorldNeedsUpdate=!0}}},e}var Zs=Math.PI,Ql=Zs*2,{sin:io,cos:Jl,round:zp,max:ya,min:Ys}=Math,qs=new Map,Nv=i=>i?"#ffe014":"#f8fafc";function $l(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function kp(i,t){let e=i==="T",n=$l(1024,1024),s=t?"#bcecff":Nv(e),r=t?"#256296":e?"#111114":"#0970e4";n.fillStyle=s,n.fillRect(0,0,1024,1024),n.translate(512,512),n.scale(5.12,5.12);let o=(a,c)=>{n.fillStyle=c,n.fill(new Path2D(a))};if(e)o("M-4 -92 C-44 -92 -76 -63 -75 -13 C-74 9 -44 69 -82 44 C-61 85 -14 92 21 66 C48 46 77 -1 77 46 C101 7 82 -37 48 -55 C27 -67 -49 -59 -4 -92Z",r),o("M-56 -34 L-9 -43 C17 -47 40 -28 43 -2 L35 0 L43 6 C40 28 20 44 -2 44 C-26 44 -43 26 -44 3 L-36 3 L-44 -4 L-41 -17 Z",s),o("M-30 -26 L-5 -30 Q16 -32 28 -15 L-1 -12 L29 9 Q18 31 -3 32 Q-20 32 -29 17 L0 16 L-31 -6 L-25 -18 L-32 -25Z",r);else{n.strokeStyle=r,n.lineWidth=4.6;for(let a=0;a<12;a++)n.beginPath(),n.arc(0,0,72.8,a*Zs/6+.054,(a+1)*Zs/6-.054),n.stroke();o("M0 -32 C10 -32 18 -48 33 -48 Q48 -48 48 -33 C48 -19 32 -10 32 0 C32 10 48 18 48 33 Q48 48 33 48 C19 48 9 32 0 32 C-9 32 -19 48 -33 48 Q-48 48 -48 33 C-48 19 -32 10 -32 0 C-32 -10 -48 -19 -48 -33 Q-48 -48 -33 -48 C-18 -48 -10 -32 0 -32 Z",r),n.transform(1,0,-.176,1,0,0),o("M-21 -25 H6 Q14 -25 14 -17 Q14 -9 6 -9 H-14 V0 H-21 V-14 H5 Q8 -14 8 -17 Q8 -20 5 -20 H-17 Q-20 -20 -21 -25Z",s),o("M25 -3 Q23 2 18 2 H3 Q0 2 0 5 Q0 8 3 8 H17 Q23 8 23 13 H2 Q-6 13 -6 5 Q-6 -3 2 -3Z M-7 18 H25 Q23 24 17 24 H-7Z",s)}return n.getImageData(0,0,1024,1024).data}function qu(i,t=!1){let e=new As(i);return t&&(e.colorSpace=on),e.wrapS=Sr,e.anisotropy=4,e}function Fv(i,t){let s=Oa(i,t),r=s.length-1,{pipRadius:o,relief:a}=sn[i],c=t/2,l=kp(i,!1),h=kp(i,!0),u=[$l(2048,1024),$l(2048,1024),$l(2048,1024)],f=u.map(y=>y.createImageData(2048,1024)),[m,g,_]=f.map(y=>y.data),d=Array.from({length:2048},(y,v)=>Ql*((v+.5)/2048-.5)).map(io);for(let y=0;y<1024;y++){let v=(y+.5)/1024,x=Zs*v,b=io(x),M=Jl(x),T=s[zp(v*r)],P=c*b*Ql/T.n,w=c*(T.a-x),S=1024*Ys(1023,ya(0,Math.floor((1-M)*512)));for(let R=0;R<2048;R++){let U=(R+.5)/2048-.5,N=U*T.n-T.odd/2,k=(N-zp(N))*P,E=(k*k+w*w)/(o*o),F=E<1?3*a*Math.sqrt(1-E)/(o*o):0,X=k*F,D=w*F,Y=127.5/Math.sqrt(1+X*X+D*D),O=(R+y*2048)*4;_[O]=128+X*Y,_[O+1]=128+D*Y,_[O+2]=128+Y,_[O+3]=255;let tt=Math.abs(U)>.25?0:4*(S+Ys(1023,ya(0,Math.floor((1+d[R]*b)*512))));for(let q=0;q<3;q++)m[O+q]=l[tt+q],g[O+q]=h[tt+q];m[O+3]=g[O+3]=255}}return u.forEach((y,v)=>y.putImageData(f[v],0,0)),{ink:qu(u[0].canvas,!0),ghost:qu(u[1].canvas,!0),normal:qu(u[2].canvas)}}var no=(...i)=>new z(...i),Ov=new wi(1,120,64).rotateX(Zs/2).rotateZ(-Zs/2);function Bv(i){let{diameter:t,pipRadius:e,relief:n}=sn[i],s=t/2,r=Oa(i),o=[],a=[],c=[];for(let x of r){x.start=o.length;for(let b=0;b<x.n;b++){let M=Ql*(b+x.odd*.5)/x.n;o.push(no(io(x.a)*io(M),-io(x.a)*Jl(M),Jl(x.a))),a.push([])}}for(let x=1;x<r.length;x++){let b=r[x-1],M=r[x],T=0,P=0;for(;T<b.n||P<M.n;){let w=b.start+T%b.n,S=M.start+P%M.n,R=(T+.5+b.odd*.5)/b.n,U=(P+.5+M.odd*.5)/M.n,N=T<b.n&&(P===M.n||R<U)?b.start+ ++T%b.n:M.start+ ++P%M.n;N!==w&&N!==S&&c.push([w,S,N])}}let l=[],h=[],u=[],f=[],m=new Map,g=(x,b,M=x)=>(l.push(x.x*b,x.y*b,x.z*b),h.push(M.x,M.y,M.z),u.push(.5+Math.atan2(x.x,-x.y)/Ql,.5+Math.asin(Ys(1,ya(-1,x.z)))/Zs),l.length/3-1);function _(x,b,M){let T=Ys(u[x*2],u[b*2],u[M*2]);if(ya(u[x*2],u[b*2],u[M*2])-T<.5){f.push(x,b,M);return}for(let w of[x,b,M]){if(u[w*2]>.5){f.push(w);continue}m.has(w)||(m.set(w,l.length/3),l.push(l[w*3],l[w*3+1],l[w*3+2]),h.push(h[w*3],h[w*3+1],h[w*3+2]),u.push(u[w*2]+1,u[w*2+1])),f.push(m.get(w))}}let p=1-n/s,d=new Set;function y(x){let b=x.reduce((T,P)=>T.add(o[P]),no()).normalize(),M={dir:b,id:g(b,p)};for(let T of x)a[T].push(M)}for(let x of c){y(x);for(let b=0;b<3;b++){let M=x[b],T=x[(b+1)%3],P=Ys(M,T)*o.length+ya(M,T);d.has(P)||(y([M,T]),d.add(P))}}for(let x=0;x<o.length;x++){let b=o[x],M=g(b,1),T=a[x],P=no().crossVectors(Math.abs(b.z)>.98?no(0,1,0):no(0,0,1),b).normalize(),w=no().crossVectors(b,P),S=({dir:U})=>Math.atan2(w.dot(U),P.dot(U));T.sort((U,N)=>S(U)-S(N));let R=T.map(({dir:U,id:N})=>{let k=U.dot(b),E=U.clone().addScaledVector(b,-k).normalize(),F=Ys(e,s*Math.acos(Ys(k,1))*.985),X=[M];for(let D of[.44,.78,1]){let Y=F*D/s,O=(1-D*D)**1.5,tt=b.clone().multiplyScalar(Jl(Y)).addScaledVector(E,io(Y)),q=3*n*D*Math.sqrt(1-D*D)/F,st=tt.clone().addScaledVector(E,q).normalize();X.push(g(tt,p+O*n/s,st))}return X.push(N),X});for(let U=0;U<R.length;U++){let N=R[U],k=R[(U+1)%R.length];_(M,N[1],k[1]);for(let E=1;E<N.length-1;E++)_(N[E],N[E+1],k[E+1]),_(N[E],k[E+1],k[E])}}let v=new Qt;return v.setAttribute("position",new Bt(l,3)),v.setAttribute("normal",new Bt(h,3)),v.setAttribute("uv",new Bt(u,2)),v.setIndex(f),v.userData.pips=o.length,v}function Vp(i,t=!1,e=!1,n=!1,s=sn[i].diameter){let r=i+s;if(!qs.has(r)){if(qs.size>=4){let l=qs.keys().next().value,h=qs.get(l);for(let u of[h.ink,h.ghost,h.normal])u.dispose();qs.delete(l)}qs.set(r,Fv(i,s))}let o=qs.get(r);e&&!o.skin&&(o.skin=Bv(i));let a=new Fe({map:t?o.ghost:o.ink,normalMap:e||n?null:o.normal,roughness:.54,transparent:t,opacity:t?.63:1,depthWrite:!t}),c=new oe(e?o.skin:Ov,a);return c.name=sn[i].name,c.renderOrder=t?6:1,c}var va=new z;function Bn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;va.copy(t),va[n]=0,va.normalize();let l=.5*o/(o+a),h=1-va.angleTo(i)/c;return Math.sign(va[e])===1?h*l:a/(o+a)+l+l*(1-h)}var th=class i extends Ki{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,g=u.length/6,_=new z,p=.5/o;for(let d=0,y=0;d<u.length;d+=3,y+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*r,u[d+1]=h.y*Math.sign(c.y)+l.y*r,u[d+2]=h.z*Math.sign(c.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/g)){case 0:_.set(1,0,0),m[y+0]=Bn(_,l,"z","y",r,n),m[y+1]=1-Bn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),m[y+0]=1-Bn(_,l,"z","y",r,n),m[y+1]=1-Bn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),m[y+0]=1-Bn(_,l,"x","z",r,t),m[y+1]=Bn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),m[y+0]=1-Bn(_,l,"x","z",r,t),m[y+1]=1-Bn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),m[y+0]=1-Bn(_,l,"x","y",r,t),m[y+1]=1-Bn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),m[y+0]=Bn(_,l,"x","y",r,t),m[y+1]=1-Bn(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function eh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Qt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Hp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let m=[];for(let _=0;_<o[h].length;++_)m.push(o[h][_][f]);let g=Hp(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Hp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ri={R:457.2,height:203.2,P:{width:46,depth:54,outer:[[0,-49],[3,-18],[9,-5,23,0],[37,-5,43,-18],[46,-49],[44.5355,-52.5355,41,-54],[5,-54],[1.4645,-52.5355,0,-49]],socket:[[8,-40],[8,-18],[9.17,-15.17,12,-14],[34,-14],[36.83,-15.17,38,-18],[38,-40],[36.83,-42.83,34,-44],[12,-44],[9.17,-42.83,8,-40]]},T:{width:44,depth:74,outer:[[0,-71],[13,-4],[18,0,23,-4],[44,-71],[43.12,-73.12,41,-74],[3,-74],[.88,-73.12,0,-71]],socket:[[6,-66],[16,-13],[18.25,-11.25,20.5,-13],[37,-66],[36.41,-67.41,35,-68],[8,-68],[6.59,-67.41,6,-66]]}};function nh(i){let t=([n,s])=>new mt(n+Ri.R,s),e=[t(i[0])];for(let n of i.slice(1)){if(n.length===2){e.push(t(n));continue}let s=e.at(-1),r=t(n).sub(s),o=t(n.slice(2)).sub(s),a=2*r.cross(o),c=r.lengthSq(),l=o.lengthSq(),h=new mt((c*o.y-l*r.y)/a,(l*r.x-c*o.x)/a),u=h.clone().negate(),f=u.angleTo(o.clone().sub(h))*Math.sign(a),m=Math.ceil(Math.abs(f)/.1);for(let g=1;g<=m;g++)e.push(u.clone().rotateAround(new mt,f*g/m).add(h).add(s))}return e}function Gp(i,t,e,{socket:n=!0}={}){let s=nh(Ri[i].outer),r=[s];n&&r.push(nh(Ri[i].socket).reverse());let o=new Nr(s);n&&o.holes.push(new Ps(r[1]));let a=[];function c(l){let h=l.index?l.toNonIndexed():l;h.deleteAttribute("uv"),a.push(h)}for(let l of r){let h=new Jo([...l].reverse(),Math.max(24,Math.ceil(75*(e-t))),Math.PI/2-e,e-t);c(h.rotateX(Math.PI/2))}for(let[l,h]of[[t,!0],[e,!1]]){let u=new $o(o);if(!h){let f=u.index.array;for(let m=0;m<f.length;m+=3)[f[m],f[m+1]]=[f[m+1],f[m]];u.computeVertexNormals()}c(u.rotateX(Math.PI/2).rotateZ(l))}return eh(a)}var hs=Ri.R,js=Ri.height,hn=2*Math.PI,Pi=hn/5,ih=2107183,Ma=1383460,Wp=2304820,Ii=(i,t,e,n)=>new th(i,t,e,1,n),Xp=(i,t,e)=>new z(i*Math.cos(t),i*Math.sin(t),e),so=i=>Math.sign(i)*Math.pow(Math.abs(i),.42);function Yu(i,t,e,n=!0){let s=[],r=[];for(let a=0;a<=i;a++)for(let c=0;c<t;c++){if(s.push(...e(a/i,hn*c/t)),!a)continue;let l=a*t+c,h=a*t+(c+1)%t;r.push(l-t,h-t,l,l,h-t,h)}if(n){let a=i*t;for(let c=1;c<t-1;c++)r.push(0,c+1,c,a,a+c,a+c+1)}let o=new Qt;return o.setAttribute("position",new Bt(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function kv(i,t){i(Ii(36,86,9,3),15133679,479,0,t-2),i(Ii(31,78,12,4),Ma,479,0,t-10),i(Ii(25,60,11,3),ih,477,0,t-20);let e=Yu(48,16,(n,s)=>{let r=hn-.77-(hn-1.54)*n,o=53+(9+2*Math.cos(r))*so(Math.cos(s)),a=(9+2*Math.cos(r))*(1+so(Math.sin(s)));return[445+o*Math.cos(r),o*Math.sin(r),a]},!1);i(e,ih);for(let n of[-1,1]){let s=Yu(24,20,(r,o)=>{let a=1-r,c=a**5,l=479+5*c-9*Math.sin(Math.PI*r),h=n*(27+6*a+9*c),u=11.5+5*c+1.5*r,f=15.5+5*c;return[l+f*so(Math.cos(o)),h+u*so(Math.sin(o)),(t-9)*r]});i(s,ih);for(let[r,o,a]of[[31,492.5,35],[90,486.5,29]])i(new Rs(3.1,3.1,2.2,12).rotateZ(Math.PI/2),659220,o,n*a,r)}}function Vv(i,t){let e=Yu(19,64,(n,s)=>{let r=1-n,o=89+21*r,a=478+(19+6*r)*so(Math.cos(s)),c=o/478*so(Math.sin(s));return[a*Math.cos(c),a*Math.sin(c),n*(t-1.4)]});i(e,ih),i(Ii(30,102,7,2.5),Ma,478,0,t-1),i(Ii(5.5,22,11,2.1),988187,495,0,t-6),i(Ii(5.5,7,12,1.8),4015697,499,0,t-1.3);for(let n of[-1,1])i(new Rs(4.5,4.5,2.5,14),Ma,474,n*86,t-8)}var qp=js-1.65;function Hv(i,t,e,n){let{width:s,depth:r,outer:o}=Ri[i],a=js-r,c=1e3*t.spec.cordRadius,l=hs+s,h=t.points.filter(M=>M[2]).map(([M,T])=>Math.atan2(T,M)).sort((M,T)=>M-T),u=hn/h.length,f=nh(o),m=f.reduce((M,T,P)=>T.y>f[M].y?P:M,0),g=f.reduce((M,T,P)=>T.x>f[M].x?P:M,0),_=[[1e3*t.spec.radius,qp,0,0],[hs+6,js+c+.1,0,1]];for(let M=m;M<=g;M++){let T=f[M],P=f[M+1],w=f[M-1],S=T.clone().sub(w).normalize().add(P.clone().sub(T).normalize()).normalize(),R=c+.23;_.push([T.x-S.y*R,js+T.y+S.x*R,-S.y,S.x])}let p=e.map(M=>(M+hn)%hn).sort((M,T)=>M-T);function d(M){let T=(M%hn+hn)%hn,P=p.findIndex(U=>U>T),w=P===0?p.at(-1)-hn:P===-1?p.at(-1):p[P-1],S=P===-1?p[0]+hn:p[P],R=Math.sin(Math.PI*(T-w)/(S-w))**2;return Xp(l+c+.75*R,T,a-2.4-.048*l*(S-w)*R)}let y=p.flatMap((M,T)=>{let P=p[T+1]??p[0]+hn;return Array.from({length:10},(w,S)=>d(M+(P-M)*S/10))}),v=new bi(y,!0);n(new Br(v,y.length*2,c,6,!0),Wp);let x=[0];for(let M=1;M<_.length;M++)x.push(x.at(-1)+Math.hypot(_[M][0]-_[M-1][0],_[M][1]-_[M-1][1]));let b=h.reduce((M,T,P)=>M+T-P*u,0)/h.length;for(let[M,T]of h.entries()){let P=M%2?1:-1,w=R=>T+Math.min(1,R/40)*(b+M*u-T)+P*.83*R/(hs+22),S=_.map(([R,U,N,k],E)=>{let F=x[E],X=.33*c*(1+P*Math.cos(F*2*Math.PI/(u*hs)));return Xp(R+N*X,w(F),U+k*X)});S.push(d(w(x.at(-1)+5))),n(new Br(new bi(S),24,c,6),Wp)}return{hookCount:p.length,wrapCount:h.length}}function Zu(i,t={}){let e=i?"T":"P",n=[],{width:s,depth:r}=Ri[e],o=i?16763920:15791100,a=js-r;function c(_,p){let d=_.index?_.toNonIndexed():_;d.deleteAttribute("uv");let y=new Lt(p),v=new Float32Array(d.attributes.position.count*3);for(let x=0;x<v.length;x+=3)y.toArray(v,x);d.setAttribute("color",new xe(v,3)),n.push(d)}let l=80/(hs+18),h=[];function u(_,p){h.push(_),c(Ii(7,i?10:9,11,1.5).translate(hs+s-3.5,0,a-2).rotateZ(_),p),c(Ii(4.5,i?10:9,3.2,1.2).translate(hs+s+1,0,a-6.2).rotateZ(_),p)}let f=(_,p,d)=>c(Gp(e,_,p,{socket:!1}).translate(0,0,js),d);for(let _=0;_<5;_++){let p=(_+(i?0:.25))*Pi,d=p+(i?Pi/2:0),y=(b,M,T=0,P=0,w=0)=>c(b.translate(T,P,w).rotateZ(d),M);if(i)f(p-Pi/2+l,p+Pi/2-l,o),f(d-l,d+l,Ma),Vv(y,a);else{f(p-Pi/2+.0015,p+Pi/2-.0015,o);let b=p+Pi/2;c(Ii(39,3,r-8,2).translate(hs+23,0,js-r/2-2).rotateZ(b),10398649),kv(y,a)}i&&u(d,Ma);let v=i?5:12,x=i?(Pi-2*l-.078)/4:Pi/12;for(let b=0;b<v;b++){let M=p+x*(b-(v-1)/2);u(M,o)}}let m=Hv(e,_o(t),h,c),g=new oe(eh(n),new Fe({color:16777215,vertexColors:!0,roughness:.55,metalness:.04}));return g.castShadow=g.receiveShadow=!0,g.name=i?"TITAN reference":"Premier reference",g.userData.netFit=m,g}function ju(i={}){let{spec:t,points:e,runs:n}=_o(i),s=6,r=1e3*t.cordRadius,o=[],a=[],c=t.radius*1e3;for(let[x,b]of n.entries()){let M=x>=t.count,T=M?1:0;for(let[P,w]of b.entries()){let S=b[Math.max(0,P-1)],R=b[Math.min(b.length-1,P+1)],[U,N,k]=e[w],E=x%t.count-t.half+P-(b.length-1)/2,F=k?0:(M?-1:1)*(E%2?-1:1)*r*.8,X=o.length*s;if(o.push({id:w,a:S,b:R,x:U*1e3,y:N*1e3,z:qp+F,vertical:M,span:1e3*(e[R][T]-e[S][T])}),P)for(let D=0;D<s;D++){let Y=X+D,O=X+(D+1)%s;a.push(Y-s,O-s,Y,O-s,O,Y)}}}let l=new Qt,h=new Float32Array(3*o.length*s),u=h.slice(),f=Array.from({length:s},(x,b)=>[Math.cos(hn*b/s),Math.sin(hn*b/s)]);l.setAttribute("position",new xe(h,3).setUsage(Fl)),l.setAttribute("normal",new xe(u,3).setUsage(Fl)),l.setIndex(a);let m=new oe(l,new Fe({color:2635072,roughness:.48,metalness:.04,emissive:527634}));m.name="Woven net",m.receiveShadow=!0,m.frustumCulled=!1;function g(x){let b=x.net;if(b.length!==e.length)throw RangeError("Net frame does not match the selected weave");let M=0;for(let{id:T,a:P,b:w,x:S,y:R,z:U,vertical:N,span:k}of o){let E=(b[w]-b[P])/k,F=1/Math.sqrt(1+E*E);for(let[X,D]of f){let Y=-D*E*F,O=N?-X:Y,tt=N?Y:X,q=D*F;u[M]=O,h[M++]=S+r*O,u[M]=tt,h[M++]=R+r*tt,u[M]=q,h[M++]=U+b[T]+r*q}}l.attributes.position.needsUpdate=!0,l.attributes.normal.needsUpdate=!0}let _={net:new Float32Array(e.length)},p=0,d,y;function v(x,b,M){if(M=Math.max(0,M),M===p&&(M===0||x===d&&b===y))return;d=x,y=b,p=M;let T=Math.max(1,Math.min(110,c-Math.hypot(x,b)));for(let[P,[w,S,R]]of e.entries()){let U=(1e3*w-x)**2+(1e3*S-b)**2,N=Ze.clamp((c-1e3*Math.hypot(w,S))/T,0,1);_.net[P]=R?0:-M*Math.exp(-U/(2*130**2))*N*N*(3-2*N)}g(_)}return g(_),{mesh:m,updateFrame:g,update:v}}var Gv=i=>["RestT","PadT","StrapT"].includes(i);function Ku(i,t,e){return Gv(i)||/^(Frame|RootNut)/.test(i)?!1:i.startsWith("Carrier")?i==="Carrier"+t:i.startsWith(t==="T"?"Premier":"Titan")?!1:i.endsWith("Frame")||["Lock","Liner"].includes(i)?e==="pin":i.endsWith("Frame_M4")||["Knob","IndexInsert","IndexBolt"].includes(i)?e==="screw":!0}async function Yp(){let i=async s=>{let r=await fetch(s);if(!r.ok)throw Error("Unable to load "+s);return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json()},[t,e,n]=await Promise.all(["solids.bin","titan.bin","premier.bin"].map(i));if(!n.CarrierP||!n.PremierJaw)throw Error("Missing Premier parts");return{...t,...e,...n}}var Di=(...i)=>new z(...i),{PI:Ju,cos:Wv,sin:Xv,min:ao,max:oo,asin:qv,atan2:Yv,sqrt:Zv}=Math,Ks=(i,t,e)=>{let n=new oe(t,e);return i.add(n),n},Zp=(i,t)=>new Fe({color:i,roughness:.58,...t}),ro=(i,t,e,n=3)=>i.setAttribute(t,new xe(e,n)),jv=2*Ju;async function jp(i,t=Yp()){let e=await t,n=new Te,s=new Te,r=new Te;i.add(s),s.position.z=203.2,s.add(n,r),n.position.set(17,0,-13),r.position.set(61,0,-51);let o={Frame:2375256,Deck:1161900,Rocker:5337485,Dial:16737321,Lock:16759084,CarrierP:1388616,PremierJaw:2648202,PremierPads:2410684,PremierFrame:2244187,CarrierT:1522006,TitanJaw:2648202,TitanPads:2410684,TitanFrame:2244187,Liner:16556840},a={};for(let[c,[l,h]]of Object.entries(e)){if(!["P","T"].some(m=>Ku(c,m,"pin")))continue;let u=/^Deck|^Rocker/.test(c)?n:/^Dial|^Drive/.test(c)?r:s,f=new Qt;f.setAttribute("position",new Bt(l,3)),f.setIndex(h),f.computeVertexNormals(),u!==s&&f.translate(-u.position.x,0,-u.position.z),a[c]=Ks(u,f,Zp(o[c]??10992326,{side:Re}))}return(c,l,h)=>{s.position.x=ka[c.host].radius,s.visible=c.withLip;let u=[12,17,22,27,32].includes(c.angle);for(let[m,g]of Object.entries(a)){g.visible=Ku(m,c.host,"pin")&&(u||!/^(Dial|Drive|Rocker|Lock|Index|Knob|Liner)/.test(m));let _=h||m.startsWith("Deck");g.material.transparent!==_&&(g.material.needsUpdate=!0),g.material.transparent=_,g.material.opacity=h?.24:_?.55:1,g.material.depthWrite=!_}let f=(c.angle-12)*Ju/180;n.rotation.y=-f,n.position.z=-13+1e3*l.lipZ,r.rotation.y=u?-f-Math.asin((-44.4+44*Xv(f)+38*Wv(f))/9.5):0}}function Kp(i){let t,e,n,s,r,o,a,c,l,h,u,f,m,g,_,p,d,y,v=new mn,x=new Ne({vertexColors:!0,side:Re}),b=new Ne({color:1397633,opacity:.58,transparent:!0,depthWrite:!1}),M=new wn({transparent:!0,side:Re,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec3 color;
     varying vec3 mapped;
     void main(){mapped=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 mapped;
     void main(){
       float strength=max(max(mapped.r,mapped.g),mapped.b);
       gl_FragColor=vec4(mapped,smoothstep(.0,.10,strength)*.96);
       #include <colorspace_fragment>
     }`}),T=[601953,35526,4186820,16768610,16739125,16070496].map(N=>new Lt(N)),P=new Ne({color:16760153,side:Re}),w=Zp(2647675,{side:Ye,clippingPlanes:[v],roughness:.76});function S(N){if(c===xs(N.q)&&l===Oi(N.q))return;if(e){for(let st of[e,s,r,o,n])i.remove(st),st.geometry.dispose();a.dispose()}c=xs(N.q),l=Oi(N.q);let{units:k,faces:E}=N;a=Vp(c,!1,!1,!1,l).material,t=new Qt,h=[],p=[];let F=[],X=new Map,D=Array.from(k);function Y(st,et){let Z=ao(st,et)*1e4+oo(st,et);if(!X.has(Z)){let B=Di().fromArray(k,st*3).add(Di().fromArray(k,et*3)).normalize();X.set(Z,D.length/3),D.push(B.x,B.y,B.z),p.push([st,et])}return X.get(Z)}let O=(st,et,Z)=>{let B=[st,et,Z],H=B.map(Q=>Yv(D[Q*3],-D[Q*3+1])/jv+.5);if(oo(...H)-ao(...H)>.5)for(let Q=0;Q<3;Q++)H[Q]<.5&&H[Q]++;for(let Q=0;Q<3;Q++){let rt=B[Q],$=D[3*rt+2],lt=Math.abs($)>.999999?(H[(Q+1)%3]+H[(Q+2)%3])*.5:H[Q];F.push(lt,.5+qv($)/Ju),h.push(rt)}};for(let st=0;st<E.length;st+=3){let et=E[st],Z=E[st+1],B=E[st+2],H=Y(et,Z),Q=Y(Z,B),rt=Y(et,B);O(et,H,rt),O(Z,Q,H),O(B,rt,Q),O(H,Q,rt)}d=Float32Array.from(D),u=new Float32Array(h.length*3),f=u.slice(),m=u.slice(),g=u.slice(),ro(t,"position",u),ro(t,"normal",f),ro(t,"color",m),ro(t,"uv",Float32Array.from(F),2),e=Ks(i,t,a),n=Ks(i,t,M),n.renderOrder=9,n.frustumCulled=!1;let tt=new Qt;ro(tt,"position",g),tt.setAttribute("normal",t.attributes.normal),s=Ks(i,tt,w);let q=new Qt;_=new Float32Array(18*h.length/3),ro(q,"position",_),o=Ks(i,q,P),r=Ks(i,new wi(l/2,54,36),new Ne({color:7661551,wireframe:!0,transparent:!0,opacity:.072,depthWrite:!1}));for(let st of[e,s,o])st.frustumCulled=!1;a.userData.detail=a.normalMap}function R(N,k){if(!y)return;let E=N.getWorldDirection(Di());v.setFromNormalAndCoplanarPoint(E,k);let F=0,X=Array.from({length:4},()=>Di());for(let Y=0;Y<u.length;Y+=9){let O=0;for(let tt=0;tt<9;tt+=3){let q=Y+tt,st=Y+(tt+3)%9,et=E.x*u[q]+E.y*u[q+1]+E.z*u[q+2]+v.constant,Z=E.x*u[st]+E.y*u[st+1]+E.z*u[st+2]+v.constant;if(et<0!=Z<0){for(let[B,H]of[[0,u],[2,g]]){let Q=et/(et-Z);for(let rt=0;rt<3;rt++)X[O+B].setComponent(rt,H[q+rt]*(1-Q)+H[st+rt]*Q)}O++}}if(O===2)for(let tt of[0,1,2,2,1,3])X[tt].toArray(_,F),F+=3}let D=o.geometry;D.setDrawRange(0,F/3),D.attributes.position.needsUpdate=!0}function U(N,k,E,F){S(N),y=E==="section";let X=E==="press"||E==="stress",D=E==="clear";s.visible=o.visible=y,r.visible=D||y,r.position.copy(F),e.material=E==="press"?b:X?x:a,n.visible=E==="press",a.clippingPlanes=y?[v]:[],a.transparent=D,a.opacity=D?.39:1,a.depthWrite=!D,a.side=D?Re:Zn;let Y=N.q.pips?a.userData.detail:null;(a.normalMap!==Y||a.userData.mode!==E)&&(a.needsUpdate=!0),a.normalMap=Y,a.userData.mode=E;let O=new Float32Array(d.length),tt=O.slice(),q=new Float32Array(d.length/3),{faces:st}=N;O.set(k.xyz),X&&q.set(k[E]);for(let H=0;H<st.length;H+=3){let Q=st[H]*3,rt=st[H+1]*3,$=st[H+2]*3,lt=O[rt]-O[Q],Tt=O[rt+1]-O[Q+1],L=O[rt+2]-O[Q+2],_t=O[$]-O[Q],vt=O[$+1]-O[Q+1],Et=O[$+2]-O[Q+2];for(let xt of[Q,rt,$])tt[xt]+=Tt*Et-L*vt,tt[xt+1]+=L*_t-lt*Et,tt[xt+2]+=lt*vt-Tt*_t}for(let H=0;H<k.xyz.length;H+=3){let Q=Math.hypot(tt[H],tt[H+1],tt[H+2])||1;for(let rt=H;rt<H+3;rt++)tt[rt]/=Q}let et=k.xyz.length/3;for(let[H,Q]of p){let rt=3*H,$=3*Q,lt=3*et,Tt=0,L=0;for(let _t=0;_t<3;_t++){let vt=O[$+_t]-O[rt+_t];Tt+=vt*tt[rt+_t],L+=vt*tt[$+_t]}for(let _t=0;_t<3;_t++)tt[lt+_t]=(tt[rt+_t]+tt[$+_t])*.5,O[lt+_t]=(O[rt+_t]+O[$+_t])*.5+(tt[$+_t]*L-tt[rt+_t]*Tt)*.125;q[et++]=(q[H]+q[Q])*.5}let Z=0,B=new Lt;for(let H of h){let Q=3*H;if(X){let rt=ao(4.999,5*Zv(oo(0,q[H])/(E==="press"?oo(.01,N.peakPress):oo(.001,N.peakStress))));E==="press"&&q[H]<.01?B.setRGB(0,0,0):B.copy(T[Math.floor(rt)]).lerp(T[Math.floor(rt)+1],rt%1),B.toArray(m,Z)}for(let rt=0;rt<3;rt++,Z++)u[Z]=O[Q+rt],f[Z]=tt[Q+rt],y&&(g[Z]=u[Z]-N.q.wall*f[Z])}for(let H of["position","normal","color"])t.attributes[H].needsUpdate=!0;y&&(s.geometry.attributes.position.needsUpdate=!0)}return{update:U,section:R,clip:v}}var Kv=i=>Ze.smoothstep(i,0,1),Jv=i=>Di(i.x,i.y,i.z).multiplyScalar(1e3);function $v(i,t){let{path:e,time:n}=i.flight,s=Ze.clamp(t-i.endState.time,0,n),r=.0025,o=ao(e.length-2,Math.floor(s/r)),a=o===e.length-2?n-o*r:r;return Di(...e[o]).lerp(Di(...e[o+1]),a>0?(s-o*r)/a:1).multiplyScalar(1e3)}function Jp(i,t){let e=i.frames.at(-1),n=Jv(e),{wx:s,wy:r,wz:o}=i.endState,a=ao(t,i.endState.time+i.flight.time),c=$v(i,a),l=Di(s,r,o),h=l.length()*(a-e.time),u=new _n().setFromAxisAngle(l.normalize(),h),f=Oi(i.q)/2,m=Kv((a-i.endState.time)/.01),g=new Float32Array(e.xyz.length),_=Di();for(let p=0;p<g.length;p+=3)_.fromArray(e.xyz,p).sub(n).applyQuaternion(u),_.setLength(Ze.lerp(_.length(),f,m)).add(c).toArray(g,p);return{...e,xyz:g,time:a,x:c.x*.001,y:c.y*.001,z:c.z*.001,wx:s,wy:r,wz:o}}function $p(i){let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d"),n=e.createRadialGradient(48,48,0,48,48,48);n.addColorStop(0,"#020d18"),n.addColorStop(.38,"#020d1877"),n.addColorStop(1,"#020d1800"),e.fillStyle=n,e.fillRect(0,0,96,96);let s=Ks(i,new Si(1,1),new Ne({map:new As(t),depthWrite:!1,transparent:!0}));return(r,o,a)=>{if(s.visible=o!=null&&!!r.flight&&o>=r.endState.time,!s.visible)return;let c=oo(0,a.z-Oi(r.q)/2);s.position.set(a.x,a.y,.6),s.scale.setScalar(150+ao(170,c*.37)),s.material.opacity=.82/(1+c/145)}}var Le=(...i)=>new z(...i),$u=i=>Le(i.x,i.y,i.z).multiplyScalar(1e3);function Qv(i,t,e){if(e<0){let r=i.frames[0],{pos:o}=t.at(e),a=Le(...o).sub($u(r)).toArray();return{...r,x:o[0]*.001,y:o[1]*.001,z:o[2]*.001,time:e,xyz:r.xyz.map((c,l)=>c+a[l%3])}}if(i.flight&&e>=i.endState.time)return Jp(i,e);let n=0,s=i.frames.length-1;for(;s>n+1;){let r=n+s>>1;i.frames[r].time<e?n=r:s=r}return e-i.frames[n].time<i.frames[s].time-e?i.frames[n]:i.frames[s]}async function Qp(i,t=!1){let e=new Pr,n=new ua({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});n.setPixelRatio(Math.min(2,devicePixelRatio)),i.prepend(n.domElement);let s=new ts(-1,1,1,-1,1,7e4);s.up.set(0,0,1),s.position.set(1500,-9200,2e3);let r=new Gl(s,n.domElement);r.enablePan=!1,r.minZoom=.48,r.maxZoom=6;let o=new Ls(16773855,2.15),a=new Ls(11198463,1.65);o.position.set(3,-5,6),a.position.set(-2,3,4);let c=Np(),l=Kl({wristOnly:!0}),h=Kl({wristOnly:!0}),u=new Te;e.add(new zr(16777215,9351105,1.48),o,a,c,l,h,u);let f=Kp(e),m=await jp(u),g=$p(e),_=new Vr(22e3,88,5870993,6396051);_.rotation.x=Math.PI/2,_.material.transparent=!0,_.material.opacity=.13,_.material.depthWrite=!1,e.add(_);let p;if(t){_.material.opacity=.062;let q=new oe(new Si(35e3,35e3),new Fe({color:1654861,roughness:.91}));q.position.z=-3,e.add(q);let st=new oe(new Cs(2585,160),new Ne({color:2580592,transparent:!0,opacity:.26,depthWrite:!1}));st.position.z=-1,e.add(st),o.position.set(-2,-3,5),a.position.set(2,3,3),p=new oe(new Cs(1,40),new Ne({color:398881,transparent:!0,opacity:.25,depthWrite:!1})),p.scale.set(390,225,1),e.add(p)}let d=(q,st,et,Z)=>{let B=new oe(new Or(q-st,q,320),new Ne({color:et,transparent:!0,opacity:Z,side:Re,depthWrite:!1}));return B.position.z=1,e.add(B),B},y=d(2600,24,9558213,.5),v=d(1e3,19,9694690,.65);d(8500,28,6593455,.52);let x=d(58,11,16756079,.95);d(460,460,268067,.34);let b=[0,1].map(()=>d(160,160,2836,.44)),M=new Te;e.add(M);function T(q,st,et=!1){let Z=et?new Qo({color:st,dashSize:28,gapSize:14,transparent:!0,opacity:.8}):new Ji({color:st,transparent:!0,opacity:.9}),B=new Lr(new Qt().setFromPoints(q),Z);et&&B.computeLineDistances(),M.add(B)}let P,w,S,R=Le(),U=0,N="court",k=!1,E,F=1;function X(q,st){let et=q.q;if(P=q,F=et.hand==="L"?-1:1,w)for(let B of[w.mesh,S])u.remove(B),B.geometry.dispose(),B.material.dispose();w=ju(et),S=Zu(et.host==="T",et),u.add(w.mesh,S);for(let B of M.children)B.geometry.dispose(),B.material.dispose();M.clear(),T(st.path.map(B=>Le(...B.pos)),16760690),T(q.frames.map($u),9499616,!0),q.flight&&T(q.flight.path.map(B=>Le(...B).multiplyScalar(1e3)),9365470,!0),x.position.set(et.aim,et.across,209);let Z=et.distance<1e3;y.material.opacity=Z?.12:.56,v.material.opacity=Z?.62:.23}function D(){if(k||!P)return;k=!0;let q=i.clientWidth,st=i.clientHeight,et=q/st,Z=P.q.distance<1e3,B=Le(Z?-585:-1300,100,735),H=Math.max(2220,(Z?3e3:4420)/et);if(N==="fingers"){B.copy(R);let Q=P.q.serveKind==="reverse"?-1:1;B.x-=29,B.z+=Q*17,H=Math.max(246,343/et)}else if(N==="rim")B.copy(R),B.lerp(Le(466,0,202),.27),H=Math.max(257,436/et);else if(N==="net")B.copy(R).lerp(Le(126,0,225),.39),H=Math.max(529,887/et);else if(N==="serve"){let Q=Ze.smoothstep(U,.02,.26),rt=1-Ze.smoothstep(U,-.185,.11);B.set(-1430-900*rt+135*Q,0,827-85*Q);let $=Ze.lerp(4400,2160,rt);H=Math.max(2110,$/et)}else N==="hand"?(B.copy(R),H=Math.max(395,630/et)):N==="body"?(B.copy(Le(...E.hip)),B.x+=210,B.z=E.height*(Z?.32:.44),H=Math.max(E.height*(Z?.93:1.25),2020/et)):N==="above"&&(B.z=280,H=Math.max(2420,(Z?3e3:4410)/et));if(P.flight&&(N==="court"||N==="above"||N==="serve")){let Q=Ze.smoothstep(U,P.endState.time,P.endState.time+Math.min(.32,P.flight.time*.55));B.lerp(Le(0,0,N==="serve"?920:210).lerp(R,N==="serve"?.48:.6),Q),H=Ze.lerp(H,Math.max(2200,R.z*1.46+650,R.length()*1.6/et+1e3,Math.hypot(R.x,R.y)*1.32),Q)}s.position.add(B.clone().sub(r.target)),r.target.copy(B),Object.assign(s,{left:-et*H/2,right:et*H/2,top:H/2,bottom:-H/2}),s.updateProjectionMatrix(),r.update(),n.render(e,s),k=!1}function Y(q){N=q;let st=P?.q.serveKind==="reverse"?-1:1,et=q==="rim"?Le(.28,-F,.225):q==="net"?Le(.56,-F,.62):q==="fingers"?Le(st<0?-.85:-.23,-F,.19):q==="serve"?Le(.34,-F,.26):q==="above"?Le(.001,-.025,1):q==="body"?Le(.66,-F,.18):q==="hand"?Le(.55,-F,.44):Le(.13,-F,.24);s.zoom=1,s.position.copy(r.target).addScaledVector(et.normalize(),2e4),D()}r.addEventListener("change",D),new ResizeObserver(()=>{n.setSize(i.clientWidth,i.clientHeight,!1),D()}).observe(i);function O(q,st,et,Z,B,H=!1){if(q!==P){let lt=(q.q.hand==="L"?-1:1)!==F;X(q,st.feed),lt&&(s.position.y=2*r.target.y-s.position.y)}U=et,E=st.at(et);let Q=Qv(q,st.feed,et),rt=q.q;R=$u(Q),E.showHand=!1,c.applyPose(E,Z),l.applyPose(E.palm,Z,E.activation.wrist,E.command.wrist),h.applyPose(E.freePalm,Z,0,0),p&&p.position.set(E.hip[0],E.hip[1],1),[E.left,E.right].forEach(({toe:lt,heel:Tt},L)=>{let _t=b[L];_t.scale.y=.39,_t.rotation.z=Math.atan2(lt[1]-Tt[1],lt[0]-Tt[0]),_t.position.copy(Le(...lt).lerp(Le(...Tt),.5)),_t.material.opacity=.43/(1+_t.position.z/55),_t.position.z=1});let $=1e3*Va(rt).x;return u.rotation.y=Q.tilt,u.position.set(1e3*Q.X-139*Q.tilt,0,1e3*Q.H+$*Q.tilt),w.updateFrame(Q),m(rt,Q,!1),M.visible=x.visible=B,f.update(q,Q,H&&et>=0&&et<q.endState.time?"press":"skin",R),g(q,et,R),D(),E}function tt(q,st){let et=n.domElement.getBoundingClientRect(),Z=new na,B=[];Z.setFromCamera(new mt(2*(q-et.left)/et.width-1,1-2*(st-et.top)/et.height),s);for(let jt of[c,l,h])jt.traverseVisible(I=>{I.isMesh&&(I.isInstancedMesh?I.computeBoundingSphere():I.geometry.computeBoundingSphere(),B.push(I))});let H=Z.intersectObjects(B,!1),Q=H.find(jt=>!jt.object.material.depthTest||!jt.object.material.transparent)??H[0];if(!Q)return"";let{object:rt,faceIndex:$,instanceId:lt}=Q,{structures:Tt,trianglesPerPath:L,landmarks:_t,region:vt}=rt.userData,Et=(jt,I)=>(I===1?"Left \xB7 ":I===-1?"Right \xB7 ":"")+jt;if(Tt){let jt=Tt[Math.floor($/L)];return Et(jt.name,jt.side)}if(_t){let jt=rt;for(;jt.parent&&jt.parent!==e;)jt=jt.parent;let I=E.striking==="left"?1:-1;return Et(_t[lt],jt===l?I:-I)}if(!vt)return"";let{key:xt,side:te,type:Pt}=vt;return Et(Pt==="surface"?{head:"Skull",neck:"Cervical spine",trunk:"Spine and rib cage",pelvis:"Pelvis",scapula:"Scapula",upper:"Humerus and joint ends",fore:"Forearm joints",thigh:"Femur and knee",shin:"Tibia and fibula",foot:"Foot bones",hand:"Hand bones"}[xt]:{head:"Cranial",neck:"Neck",trunk:"Trunk",pelvis:"Hip",scapula:"Shoulder",upper:"Upper arm",fore:"Forearm",thigh:"Thigh",shin:"Lower leg",foot:"Foot",hand:"Hand"}[xt]+(Pt==="nerve"?" nerve paths":" muscles"),te)}return{draw:O,reset:Y,identify:tt}}var{min:ba,max:qe,abs:ds,sqrt:tm,cos:dn,sin:un,hypot:tM,atan2:em,acos:Ta,asin:eM,PI:sh}=Math,Me=sh/180,Je=(i,t=0,e=1)=>qe(t,ba(e,i)),Gt=(i,t,e=1)=>i.map((n,s)=>n+t[s]*e),Ke=(i,t)=>Gt(i,t,-1),Ae=(i,t)=>i.map(e=>e*t),Li=(i,t,e)=>Gt(i,Ke(t,i),e),Qu=i=>tM(...i),He=(i,t=[1,0,0])=>Qu(i)>1e-9?Ae(i,1/Qu(i)):t,kn=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],us=([i,t,e],[n,s,r])=>[t*r-e*s,e*n-i*r,i*s-t*n],td=(i,t)=>Gt(i,t,-kn(i,t)),Sa=[0,0,1],nM=[0,1,0],Xe=(i,t,e)=>{let n=Je((i-t)/(e-t));return n*n*(3-2*n)},zn=(i,t,e,n,s)=>Xe(i,t,e)-Xe(i,n,s);function co(i,t,e){return Gt(Gt(Ae(i,dn(e)),us(t,i),un(e)),t,kn(t,i)*(1-dn(e)))}function fs(i,t){let e=td(i,t);return He(e,He(td(ds(t[2])>.8?nM:Sa,t)))}function wa(i,t,e,n,s,r){let o=Ke(t,i),a=He(o),c=Qu(o),l=Je(c,tm(n*n+s*s+2*n*s*dn(r*Me)),n+s-.01),h=(n*n-s*s+l*l)/(2*l),u=fs(e,a);return{end:Gt(i,a,l),mid:Gt(Gt(i,a,h),u,tm(qe(0,n*n-h*h))),error:ds(c-l),angle:Ta(Je((l*l-n*n-s*s)/(2*n*s),-1,1))/Me}}function rh(i,t,e,n,s,r,o,a){let c=He(Ke(s,n)),l=fs(Ke(r,n),c),h=us(c,l),u=a;if(!u){let g=Ta(Je(kn(c,i),-1,1)),_=He(us(i,c),fs(e,i)),p=co(t,_,g);u={bend:g,twist:em(kn(p,h),kn(p,l)),x:kn(_,l),y:kn(_,h)}}let f=u.twist*(1-.76*o),m=co(l,c,f);if(a){let g=He(Gt(Ae(l,u.x),h,u.y)),_=p=>co(p,g,-u.bend*(1-.86*o));i=_(c),t=_(m),e=us(i,t)}return{u:i,v:t,w:e,radialAxis:m,grip:u,forearmRotation:f/Me,wristBend:Ta(Je(kn(i,c),-1,1))/Me,wristFlexion:em(kn(e,c),kn(i,c))/Me,wristDeviation:eM(Je(kn(t,c),-1,1))/Me}}function iM(i,t,e,n,s,r,o){let a=e===-1;if(o){let b=Xe(n,-.355,-.17),M=Xe(n,.068,.355),T=zn(n,-.157,.057,.135,.37),P=(a?22*T:5*(1-b))*Me,w=(a?-37+17*T+18*M:12-9*b)*Me,S=[dn(w),un(w),0],R=[-S[1],S[0],0],U=Gt([-i,0,0],[a?-437+177*M:-181+165*b,a?-246+53*M:95+163*b,a?76*un(sh*M):37*un(sh*b)],t),N=Gt(Ae(S,dn(P)),Sa,-un(P)),k=Gt(Ae(Sa,dn(P)),S,un(P)),E=Gt(U,N,-280*t);return{ankle:Gt(Gt(E,N,72*t),k,75*t),heel:E,toe:U,axis:N,up:k,lat:R,grounded:U[2]<.001}}let c=s?254:r?318:207,l=a&&r?Xe(n,.037,.335):0,h=a?zn(n,-.115,.035,.062,.24):0,u=l?98*un(sh*l):0,f=(a?-20+28*l+14*h:9)*Me,m=12*Me*h,g=[dn(f),un(f),0],_=[-g[1],g[0],0],p=Gt([-i,0,0],[(a?r?-378:-302:-32)+274*l,212+e*c+246*l,u],t),d=Gt(Ae(g,dn(m)),Sa,-un(m)),y=Gt(Ae(Sa,dn(m)),g,un(m)),v=Gt(p,d,-280*t);return{ankle:Gt(Gt(v,d,72*t),y,75*t),heel:v,toe:p,axis:d,up:y,lat:_,grounded:u<.001}}function sM(i,t){let{upper:e,fore:n}=t,s=i[2],r=He(Ke(s.goal,s.shoulder)),o=fs([-.72,-1,-.5],r),a=1/0,c=o;for(let l=-180;l<180;l+=4){let h=co(o,r,l*Me),u=0,f;for(let{goal:m,shoulder:g,u:_,v:p,w:d,weight:y}of i){let{mid:v,end:x,angle:b}=wa(g,m,h,e,n,150),M=rh(_,p,d,v,x,g,0),[T,P,w]=Ae(Ke(v,g),329/e);if(u+=y*((qe(0,M.wristBend-55)/12)**2+(qe(0,ds(M.wristDeviation)-21)/8)**2+(qe(0,ds(M.forearmRotation)-85)/12)**2+(qe(0,P+5)/55)**2+(qe(0,w-5)/50)**2+(qe(0,-10-T)/125)**2+(qe(0,b-95)/20)**2+(qe(0,15-b)/10)**2+(f==null?0:(qe(0,ds(M.forearmRotation-f)-26)/7)**2)),u>a)break;f=M.forearmRotation}u<a&&(a=u,c=h)}return c}function nm(i,t,e){if(t<=i[0][0])return i[0][1];for(let n=1;n<i.length;n++){let[s,r]=i[n];if(t>s)continue;let[o,a]=i[n-1],c=s-o,l=Je((t-o)/c),[h,u]=i[n-2]??[o,a],[f,m]=i[n+1]??[s,r],g=n===1?t>0?Ae(e,c):[0,0,0]:Ae(Ke(r,u),c/(s-h)),_=n===i.length-1?t<0?Ae(e,c):[0,0,0]:Ae(Ke(m,a),c/(f-o)),p=Li(a,r,l*l*(3-2*l));return He(Gt(Gt(p,g,l*(1-l)**2),_,l*l*(l-1)))}return i.at(-1)[1]}function rM(i,t,e,n,s,r){let o=(g,_,p)=>[g,He(_),He(p)],a=[e.t,e.upper,e.fore],c=t<0?[o(-.47,[.33,-.37,-.92],[.87,.39,.24]),o(-.295,[-.18,-.95,-.26],[.57,-.1,.87]),o(-.165,[.35,-.94,.15],[.74,.55,.57]),o(-.112,[.7,-.72,-.06],n?[.68,-.2,.79]:[.24,.52,.84]),o(-.064,n?[.42,-.45,-.85]:[.87,-.43,-.25],n?[.56,-.74,.22]:[-.19,.53,.87]),o(-.032,n?[.23,-.25,-.95]:[.95,-.22,-.26],n?[.52,-.85,.07]:[-.4,.86,-.28]),a]:[a,o(.075,n?[.89,.17,-.45]:[.8,.53,-.32],n?[.91,.34,-.17]:[.25,.91,s?-.38:-.21]),o(.154,s||n?[.76,.68,-.39]:[.16,.94,-.3],s?[.33,.91,-.36]:n?[.22,.95,.11]:[-.58,.61,.68]),o(.251,s?[.65,.42,-.57]:n?[.53,.76,-.29]:[.16,.98,.045],s?[.55,.82,-.04]:n?[-.21,.78,.7]:[-.65,.27,.85]),o(.402,[.53,.22,-.85],[.83,.49,-.27]),o(.62,[.18,-.23,-.978],[.53,.14,-.86])],l=nm(c.map(([g,_])=>[g,_]),t,e.dU),h=nm(c.map(([g,,_])=>[g,_]),t,e.dF),u=Je(Ta(Je(kn(l,h),-1,1))/Me,5,150),f=Gt(i,l,r.upper),m=Gt(Ae(l,dn(u*Me)),fs(h,l),un(u*Me));return{mid:f,end:Gt(f,m,r.fore),angle:u,error:0}}function im(i,t,{feed:e,hand:n,hit:s,drive:r,R:o}){let a=i.height/180,c=i.hand==="R"?1:-1,l=i.style==="roll",h=i.style==="rally",u=t.serveKind??i.shot,f=["cut","reverse","drop"].includes(u)&&!h&&!l,m=u==="reverse",g=u==="drop",_=Je((i.contact-85)/20,-1,1),d=!f&&!h&&t.roll>110&&t.roll<145?Je((107-i.contact)/20,.35,1):0,y=h?1030:2630+112*a*d,v=c===1?"right":"left",x=O=>[O[0],c*O[1],O[2]],b=O=>Ae(O,a),M={upper:329*a,fore:277*a,thigh:445*a,shin:434*a},T=f?g?.04:.036:.058,P=n.pose(0),w=n.pose(T),S=O=>x(n.pose(O).u),R=He(Gt(S(s-.009),S(s+.009))),U=f?(m?515:g?-87:-108)*a:70*a*d+(t.roll<0?145:t.roll>55?h?-265:l?-138:-182:0)*a,N=(h?118:l?55:t.roll<60?124:85)*a*Je((1080-i.contact*10)/290,.35,1),k,E,F,X,D;function Y(O,tt=!1){let q=O-s,st=zn(q,-.38,-.17,-.15,.06),et=zn(q,-.185,.013,.055,.34),Z=zn(q,-.153,.012,.103,.36),B=l?Xe(q,.032,.305):0,{activation:H,command:Q}=r(i,O),rt=t.body*(l?.255:.215),$=Xe(q,.162,.53),lt=zn(q,.018,.165,.25,.53),Tt=f?(-28+43*Xe(q,-.232,.076)-13*$+(g?4:14)*lt)*Me:rt*.68*(Xe(q,-.252,.091)-.683-.24*$),L=t.serveKind?g?64:74:Je(44+t.body*10,40,83),_t=f?(-47+L*Xe(q,-.144,.168)-21*$+(g?6:22)*lt)*Me:rt*(Xe(q,-.183,.144)-.593-.36*$)-10*Me*d*(1-$),vt=1-Xe(O,e.start,e.start+.155),Et=f?(22+(13-8*_)*et+8*st+(m?8:4)*vt-5*$-17*lt)*Me:((h?61:28)+(h?13:9)*et+4*st+Je((h?310:930)-i.contact*10,-220,240)*.052-(h?12:8)*$)*Me,xt=f?-(m?.23:.135)*Z:-.083*et-(l?.29*Z:0)+.045*$,te=[un(Et),un(xt)*dn(Et),dn(xt)*dn(Et)],Pt=[0,dn(xt),-un(xt)],qt=us(Pt,te),be=co(Pt,te,_t),jt=us(be,te),I=zn(q,-.247,.018,.095,.52),A=zn(q,-.102,.076,.155,.53)*i.power/100,j=f?Gt([-y,0,0],b([-435+108*I+84*$+(32+26*_+(m?14:0))*et,-52+99*I-9*$-(m?94:0)*vt,818-27*st-((m?31:19)-51*_)*et+24*A+19*$-((m?29:-8)+Je(-_)*110)*vt])):Gt([-y,0,0],b([-(l?382:348)+136*I+36*B,(l?148:195)+54*I+51*B,(h?608:818)-51*st+32*A+(h?116:20)*$]));j[1]+=U,f||(j[2]-=N*(.35+.65*et));let it=Gt(j,te,501*a),ct=Gt(it,te,61*a),nt=Gt(ct,He(Gt(te,[.4,0,.86])),126*a),Ft=He(Ke(x(e.at(ba(O,s)).pos),nt)),gt=He(Li([1,-.18,-.34],Ft,.51*(1-Xe(q,.02,.16)))),Nt=Gt(nt,gt,102*a),At={hip:j,chest:it,neck:ct,head:nt,nose:Nt,activation:H,command:Q,height:i.height*10,striking:v,showHand:!1,lean:Ta(Je(te[2],-1,1))/Me,rotation:c*_t/Me,pelvicRotation:c*Tt/Me,bank:c*xt/Me,spineBow:Je(Et/.92)*.038,spineTwist:c*(Tt-_t),chestFront:x(jt),chestLeft:Ae(x(be),c)},ft=O<0?.022*Math.tanh(O/.022):ba(T,O),yt=O===0?P:O>=T?w:n.pose(ft),[zt,Ut,Mt]=[yt.u,yt.v,yt.w].map(x),Xt=Gt(Ae(zt,-59),Mt,23),V=zn(O,-.143,0,.058,.301),ut=1-zn(O,-.12,0,T,.196);for(let pt of[-1,1]){let wt=pt===-1,ht=Gt(j,[-un(Tt),dn(Tt),0],pt*94*a),{ankle:ot,heel:Dt,toe:Wt,axis:de,grounded:se}=iM(y,a,pt,q,h,l,f);for(let G of[ot,Dt,Wt])G[1]+=U;let vn=wa(ot,ht,Gt(de,[.28,pt*.14,0]),M.shin,M.thigh,148),In=wt?-15+43*Z:20-41*Z,Na=wt?-7*st+12*Xe(q,0,.144):7*Z-(f?74*vt:0),Ce=Gt(Gt(Gt(it,be,pt*a*191),jt,a*In),te,a*Na),Hn,Ui;if(wt&&f){if(Hn=Gt(Ae(x(yt.center),1e3),Xt),tt)return{goal:Hn,shoulder:Ce,u:zt,v:Ut,w:Mt};Ui=k}else if(wt){let G=Gt(Ae(x(yt.center),1e3),Xt),K=Gt(Ce,b([114,-284,l?181:101])),J=Gt(Ce,b([316,303,l?77:18])),W=Gt(Ce,b([235,-105,-423])),dt=Li(K,Li(J,W,Xe(q,.26,.582)),Xe(q,-.06,.044));Hn=Li(dt,G,V);let bt=He(Ke(Hn,Ce)),It=fs([-.78,-1.34,-.45+.53*zn(O,-.42,-.21,-.112,-.042)],bt),Ct=td(Ae(R,-1),bt);if(Ui=Gt(It,Ct,.93*V),!k){let Vt=1/0;for(let Ht=-180;Ht<180;Ht+=4){let Ot=co(It,bt,Ht*Me),{mid:$t,end:ae,angle:ve}=wa(Ce,Hn,Ot,M.upper,M.fore,150),le=rh(zt,Ut,Mt,$t,ae,Ce,0),[he,kt,ge]=Ke($t,Ce).map(en=>en/a),ee=(qe(0,le.wristBend-55)/13)**2+(qe(0,ds(le.wristDeviation)-20)/(6+d))**2+(qe(0,ds(le.forearmRotation)-80)/9)**2+(qe(0,kt+20)/50)**2+(qe(0,ge-50)/70)**2+d*(((ge+132)/45)**2+((he-240)/40)**2)+.4*(ve/130)**2+.35*(Ht/120)**2;ee<Vt&&(Vt=ee,k=Ot)}}Ui=Li(It,k,zn(O,-.121,-.025,.035,.183))}else{let G=Gt(x(e.at(ba(O,e.start)).pos),[-91,48,-o*1e3-35]),K=f?Gt(Ce,b([52-157*et-96*lt,238+123*Z-94*lt,-195-98*$+136*lt])):Gt(Ce,b([64-218*et,328+91*Z,(l?-113:-147)-73*$])),J=qe(0,O-e.start),W=Gt(G,x(e.path[0].vel),1e3*J*Math.exp(-J/.04));Hn=h?K:Li(W,K,Xe(J,0,ba(.207,-e.start+.005))),Ui=[-.82,.94,-.88]}let ho=wt&&f&&(O<0||O>T),ni=ho?rM(Ce,O,O<0?X:D,m,g,M):wa(Ce,Hn,Ui,M.upper,M.fore,150),Ni=ni.end,Fi=ni.mid,uo=He(Ke(Ni,Fi)),er=h?1:Xe(O-e.start,0,.14),nr=He(Li([.88,-.42,.16],uo,er)),fo=fs(Li([0,0,-1],[-.7,.3,-.4],er),nr),ir=O<0?E:O>T?F:null;if(ho){let G=O<0?X:D,K=O-G.t,J=K*qe(0,1-ds(K)/.009)**2;ir=Object.fromEntries(Object.keys(ir).map(W=>[W,ir[W]+J*G.dGrip[W]]))}let Dn=wt?rh(zt,Ut,Mt,Fi,Ni,Ce,ut,ir):{u:nr,w:fo,v:us(nr,fo),radialAxis:fs(us(nr,fo),uo)},hh=Gt(Ae(Dn.u,-59),Dn.w,23),Fa={center:Ae(x(Ke(Ni,hh)),.001),u:x(Dn.u),v:x(Dn.v),w:x(Dn.w),sign:-pt*c};if(wt){O===0&&(E=Dn.grip),O===T&&(F=Dn.grip),At.palm={...yt,...Fa},!yt.bones&&ut>0&&(At.palm.bones=rr("palm",ut*.29,0)),At.reachError=ni.error;for(let G of["wristBend","wristFlexion","wristDeviation","forearmRotation"])At[G]=Dn[G]}else At.freePalm={...Fa,bones:rr("palm",.33-.2*er,0)},At.tossError=ni.error;let C={shoulder:Ce,elbow:Fi,wrist:Ni,hand:Gt(Ni,Dn.u,179),hip:ht,knee:vn.mid,ankle:ot,toe:Wt,heel:Dt,radialAxis:Dn.radialAxis};At[wt?v:c===1?"left":"right"]={...Object.fromEntries(Object.entries(C).map(([G,K])=>[G,x(K)])),kneeAngle:vn.angle,elbowAngle:ni.angle,legError:vn.error,grounded:se}}for(let pt of["hip","chest","neck","head","nose"])At[pt]=x(At[pt]);return At}if(f){k=sM([0,.008,s,.018,.023,.028,T].map((q,st)=>({...Y(q,!0),weight:[.25,.52,1,.95,.82,.68,.25][st]})),M);let O=q=>{let{shoulder:st,elbow:et,wrist:Z}=Y(q)[v],{u:B,v:H,w:Q}=Y(q,!0),rt=rh(B,H,Q,x(et),x(Z),x(st),0).grip;return{t:q,upper:He(x(Ke(et,st))),fore:He(x(Ke(Z,et))),grip:rt}},tt=q=>{let st=q===0?1e-4:-1e-4,et=O(q),Z=O(q+st);return{...et,dU:Ae(Ke(Z.upper,et.upper),1/st),dF:Ae(Ke(Z.fore,et.fore),1/st),dGrip:Object.fromEntries(Object.keys(et.grip).map(B=>[B,(Z.grip[B]-et.grip[B])/st]))}};X=tt(0),D=tt(T)}else Y(s),Y(0),Y(T);return{feed:e,at:Y}}var{abs:MT,min:oM,max:oh,hypot:ed,sqrt:bT,exp:sm}=Math,rm=(i,t)=>i.map((e,n)=>e-t[n]),aM=(i,t)=>i.map(e=>e*t),cM=i=>ed(...i);var Ea=[["legs","Knee extensors",-225,-54],["hips","Hip extensors",-173,-34],["core","Obliques",-131,-17],["shoulder","Shoulder rotators",-98,-8],["elbow","Elbow extensors",-78,0],["wrist","Wrist & fingers",-56,3]];function lM(i,t){let e=(t-oi)*1e3,n={},s={};for(let[r,,o,a]of Ea){let c=r==="wrist"?i.snap:0,l=o+c,h=a+c,u=e-i.delay,f={wrist:i.brush,core:i.turn,hips:(i.turn+i.power)/2}[r]??i.power;s[r]=e>=l&&e<h?f/100:0,n[r]=f/100*(1-sm(-oh(0,oM(u,h)-l)/10))*sm(-oh(0,u-h)/40)}return{command:s,activation:n}}function nd(i,t){let e=xo(t).R;return im(i,t,{feed:Ga(i,t),hand:za(t,e),hit:oi,drive:lM,R:e})}function id(i,t){let e=nd(i,t.q),n=t.strikeStart,s=t.handExit,r=e.at(e.feed.start),o=e.at(n?.time??oi),a=i.style==="rally"?0:r.tossError,c=0;for(let u=0;u<=10;u++){let f=e.at((n?.time??oi)+u*((s?.time??oi)-(n?.time??oi))/10);a=oh(a,f.left.legError,f.right.legError,f.reachError),c=oh(c,f.wristBend)}let l=n?cM(rm([n.x*1e3,n.y*1e3,n.z*1e3],e.feed.release)):0,h=[];return a>2&&h.push("Reach is short by "+Math.ceil(a/10)+" cm. Move contact closer or adjust its height. The ball solve assumes the requested hand path."),c>90&&h.push("The hand bends over 90\xB0 from the forearm. Try changing height or spin."),i.style!=="rally"&&l<100&&h.push("Less than 10 cm from toss to strike. Add toss travel."),t.entry||h.push("No net contact. Try a higher strike or move the aim toward center."),t.flight||h.push("No clean flight to landing was resolved."),t.handClear!=null&&t.handClear<0&&h.push("Hand passes below the net plane. Raise contact."),{contact:o,error:a,bend:c,distance:l,warnings:h,valid:!h.length}}function om(i,t){if(!i?.reaction)return null;let[e,n,s,r,o,a]=i.reaction,c={force:ed(e,n,s)};for(let l of["wrist","elbow","shoulder"]){let[h,u,f]=rm([i.x,i.y,i.z],aM(t[t.striking][l],.001));c[l]=ed(r+u*s-f*n,o+f*e-h*s,a+h*n-u*e)}return c}var Rt=i=>document.getElementById(i),yn=new URLSearchParams(location.search),ah={apex:["throwSliders","Toss rise",5,80," cm"],travel:["throwSliders","Horizontal travel",5,38," cm"],contact:["geometrySliders","Ball center above ground",30,140," cm"],reach:["geometrySliders","Reach past the line",15,85," cm"],aim:["setSliders","Aim depth",-28,36," cm"],across:["setSliders","Aim across",-28,28," cm"],angle:["setSliders","Lip angle",0,32,"\xB0"],height:["bodySliders","Player height",150,205," cm"],power:["bodySliders","Swing effort",30,100,"%"],turn:["bodySliders","Torso turn",0,100,"%"],brush:["bodySliders","Wrist action",0,100,"%"],snap:["bodySliders","Wrist timing",-60,45," ms"],delay:["bodySliders","Signal delay",0,60," ms"],speed:["goalSliders","Target speed",5,17," m/s",.5],spin:["goalSliders","Total spin",0,1200," rpm",10]},lm=["shot","host","phase","touch","hand"],ch={speed:12,spin:760},at=zi(Object.hasOwn(Ha,yn.get("style"))?yn.get("style"):"low"),ld=["cut","reverse","drop"];if(ld.includes(yn.get("serve"))){at=or(yn.get("serve")),delete at.ballId,at.variation={};for(let[i,,,t,e]of Sd){let n=yn.get("motion_"+i);n!==null&&+n>=t&&+n<=e&&(at.variation[i]=+n)}}var lo,ne,Ca,ps,Ra,hd=!1,fi="player",Vn,ms,Js,lh,rd,od,La=!0,me=(i,t=1)=>Number.isFinite(i)?i.toFixed(t):"\u2014",Aa=i=>Math.abs(i)<.5?"0":(i>0?"+":"")+me(i,0),ye=(i,t)=>Rt(i).textContent=t,Ua=(i,t)=>document.querySelectorAll("[data-"+i+"]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset[i]===t))),hM={low:"A compact toss toward the near half of the net. Change the aim to test a rim or lip hit.",high:"Let the ball drop from above the strike point. The longer fall changes how fast it meets the hand.",roll:"A Dooley-inspired weight shift and side bend. The timing and hand motion are estimates.",rally:"A descending feed near the no-hit zone. The lead toe stays outside the 1 m circle."};function ad(){let i=at.serveKind?or(at.serveKind):zi(at.style),t=new URLSearchParams({host:at.host});if(at.ballId&&t.set("ballId",at.ballId),t.set("style",at.style),at.serveKind){t.set("serve",at.serveKind);for(let[e,n]of Object.entries(at.variation??{}))t.set("motion_"+e,n)}for(let e in i)!["ballId","host"].includes(e)&&i[e]!==at[e]&&t.set(e,e==="lip"?+at[e]:at[e]);return location.origin+location.pathname+"?"+t}function $s(){Ra=null,Rt("undo").hidden=!0,ye("suggestion","")}function Pa(){Ua("style",at.style);let i=at.style==="rally";Rt("throw").hidden=i,Rt("angle").disabled=!at.lip,ye("tip",at.serveKind?"Service-line "+(at.serveKind==="reverse"?"reverse cut":at.serveKind)+". The hand direction stays fixed until you edit the aim. Choose a movement to start a new swing.":hM[at.style]),Rt("contact").min=i?29:60;for(let s of lm)Rt(s).value=at[s];Rt("ballId").value=at.ballId??"",Rt("lip").checked=at.lip;for(let[s,[,,,,r]]of Object.entries(ah)){let o=at[s]??ch[s];Rt(s).value=s==="angle"&&o>17?17+(o-17)/5:o,ye("value-"+s,o+r)}let t={set:at.host,...at.ballId?{ballId:at.ballId}:{}},e=new URLSearchParams(t);Rt("modelTab").href="./?"+e+"&angle="+at.angle+"#model",Rt("flightTab").href="./?"+e+"&angle="+at.angle+"#flight",document.querySelector(".brand").href=Rt("flightTab").href,Rt("toStudio").href="studio.html?"+new URLSearchParams({...t,shot:at.shot,hand:at.hand,touch:at.touch,angle:at.lip?at.angle:"bare",...i?{low:1}:{}});let n=new URLSearchParams({...t,serve:ld.includes(at.shot)?at.shot:"cut",hand:at.hand,angle:at.angle,lipOn:+at.lip});if(at.serveKind)for(let[s,r]of Object.entries(at.variation??{}))n.set(s,r);Rt("studioTab").href="studio.html?"+n,history.replaceState(null,"",ad())}function uM(i){let{height:t,shot:e,host:n,ballId:s,hand:r,touch:o,angle:a,lip:c}=at;at={...zi(i),height:t,shot:e,host:n,ballId:s,hand:r,touch:o,angle:a,lip:c},$s(),gs()}for(let[i,[t,e,n,s,r,o=1]]of Object.entries(ah)){let a=document.createElement("label");a.className="slider",a.innerHTML="<span>"+e+'<output id="value-'+i+'" for="'+i+'"></output></span><input type="range" id="'+i+'" min="'+n+'" max="'+s+'" step="'+o+'">',Rt(t).append(a);let c=Rt(i);if(i==="angle"){let l=[...Array.from({length:18},(u,f)=>f),22,27,32];c.max=l.length-1;let h=Number(yn.get("angle"));yn.has("angle")&&l.includes(h)&&(at.angle=h),c.oninput=()=>ye("value-angle",l[c.value]+"\xB0"),c.onchange=()=>{at.angle=l[c.value],$s(),gs()};continue}if(c.oninput=()=>ye("value-"+i,c.value+r),i in ch)c.oninput=()=>{ch[i]=+c.value,ye("value-"+i,c.value+r)};else{let l=Number(yn.get(i));yn.has(i)&&l>=n&&l<=s&&(at[i]=Math.round(l)),c.onchange=()=>{at[i]=+c.value,$s(),gs()}}}at.style!=="rally"&&(at.contact=Math.max(60,at.contact));Object.hasOwn(sn,yn.get("ballId"))&&(at.ballId=yn.get("ballId"));Rt("ballId").onchange=()=>{at.ballId=Rt("ballId").value||null,$s(),gs()};for(let i of[...lm,"lip"]){let t=Rt(i);i==="lip"?at.lip=yn.get("lip")!=="0":Array.from(t.options).some(e=>e.value===yn.get(i))&&(at[i]=yn.get(i)),t.onchange=()=>{if(at[i]=i==="lip"?t.checked:t.value,at.serveKind&&i==="shot"&&ld.includes(at.shot)){let{host:e,ballId:n,hand:s,angle:r,lip:o}=at;at={...or(at.shot,e,n,s,r,{withLip:o}),ballId:n}}else(i==="touch"||i==="shot")&&(delete at.serveKind,delete at.variation);$s(),gs()}}at.serveKind&&(at.touch!=="palm"||at.shot!==at.serveKind)&&delete at.serveKind;Rt("styles").onclick=i=>{i.target.dataset.style&&uM(i.target.dataset.style)};Rt("choices").onclick=i=>{let t=i.target.dataset.panel;if(t){Ua("panel",t);for(let e of document.querySelectorAll(".panel"))e.hidden=e.id!==t}};Rt("reset").onclick=()=>{at=at.serveKind?{...or(at.serveKind,at.host,at.ballId,at.hand,at.angle,{withLip:at.lip}),ballId:at.ballId}:{...zi(at.style),host:at.host,ballId:at.ballId},$s(),gs()};Rt("copy").onclick=async()=>{try{await navigator.clipboard.writeText(ad()),ye("copy","Copied \u2713"),setTimeout(()=>ye("copy","Copy swing link \u2197"),1600)}catch{window.prompt("Copy this swing link",ad())}};for(let[i,t]of Ea){let e=document.createElement("div");e.innerHTML='<strong id="a-'+i+'"></strong>'+t+'<div class="meter"><span id="b-'+i+'"></span><em id="c-'+i+'"></em></div>',Rt("bars").append(e)}function Qs(i){cancelAnimationFrame(od),hd=i,ye("play",i?"\u2161 Pause":"\u25B6 Play"),i&&((La||Vn>=Js-.001)&&(Vn=ms,La=!1),rd=performance.now(),od=requestAnimationFrame(hm))}function hm(i){hd&&(Vn=Math.min(Js,Vn+Math.min(.075,(i-rd)*.001)*Number(Rt("rate").value)),rd=i,tr(),Vn>=Js?Qs(!1):od=requestAnimationFrame(hm))}Rt("play").onclick=()=>Qs(!hd);Rt("seek").oninput=()=>{ne&&(Qs(!1),La=!1,Vn=ms+(Js-ms)*Rt("seek").value/4e3,tr())};Rt("views3").onclick=i=>{let t=i.target.dataset.view;!t||!ne||(Ua("view",t),lo.reset(t),tr())};Rt("modes").onclick=i=>{let t=i.target.dataset.mode;t&&(fi=t,Ua("mode",fi),t!=="player"&&(document.querySelector(".readout").open=!0),tr())};var Ia,am,cm,um="Tap a structure to identify it";Rt("court").onpointerdown=i=>{Ia=i.isPrimary?[i.clientX,i.clientY]:null};Rt("court").onpointercancel=()=>{Ia=null};Rt("court").onpointerup=i=>{if(!Ia||!lo||!ne||fi==="player")return;let[t,e]=Ia;if(Ia=null,Math.hypot(i.clientX-t,i.clientY-e)>5)return;let n=lo.identify(i.clientX,i.clientY);n&&Qs(!1),ye("structure",n||um)};Rt("path").onchange=()=>tr();function sd(i){Qs(!1),La=!1,Vn=i,tr()}function tr(){if(!ne)return;(fi!==am||cm!==ne)&&(am=fi,cm=ne,Rt("structure").hidden=fi==="player",ye("structure",um));let i=lo.draw(ne,Ca,Vn,fi,Rt("path").checked),t=Math.round((Vn-ne.strikeStart.time)*1e3),e=lh.findLastIndex(([,c])=>c<=Vn+5e-4),n=lh[e]?.[0]||"Windup";ye("phaseName",n),ye("time",(t>0?"+":"")+t+" ms"),Rt("seek").value=4e3*(Vn-ms)/(Js-ms),Array.from(Rt("jumps").children).forEach((c,l)=>c.setAttribute("aria-pressed",String(l===e))),ye("caption","Body at "+n.toLowerCase());let s=i[i.striking],o=[i[i.striking==="left"?"right":"left"].kneeAngle,i.lean,s.elbowAngle,i.wristBend];for(let[c,l]of o.entries())ye("joint"+c,me(l,0)+"\xB0");ye("context",{player:"Angles follow the front knee and striking arm. Torso lean is measured from upright.",skeleton:"The elbow and knee bend to reach the target with fixed segment lengths. The hand angle is relative to the forearm.",muscle:"Warmer colors show more modeled activation. Compare these bars with the earlier motor commands.",ligament:"Bands follow joint landmarks as the skeleton moves. The model does not calculate ligament strain or injury risk.",neural:"Yellow branches illustrate the timing of a command. The nerve paths are schematic."}[fi]);for(let[c]of Ea)ye("a-"+c,Math.round(i.activation[c]*100)+"%"),Rt("b-"+c).style.transform="scaleX("+i.activation[c]+")",Rt("c-"+c).style.left=i.command[c]*100+"%",Rt("c-"+c).hidden=i.command[c]===0}function dm(i){ne=i;let t=ne.q,{feed:e}=Ca=nd(at,t),n=id(at,ne),s=ne.handExit,r=ne.strikeStart,o=at.style==="rally",a=Wa(s);ms=o?e.start:Math.min(-.31,e.start-.115),Js=ne.endState.time+(ne.flight?.time||0),lh=[["Windup",ms],[o?"Feed":"Toss",e.start],["Contact",r.time],["Release",s.time],["Net",ne.entry?.time],["Rebound",ne.latest?.time],["Landing",ne.flight?Js:null]].filter(y=>Number.isFinite(y[1])).sort((y,v)=>y[1]-v[1]),Rt("jumps").replaceChildren();for(let[y,v]of lh){let x=document.createElement("button");x.textContent=y,x.onclick=()=>sd(v),Rt("jumps").append(x)}Rt("output").innerHTML=[["Off hand",me(s.speed),"m/s"],["Spin",me(a.total,0),"rpm"],["Peak",me(ne.flight?.apex,2),"m"],["Landing",me(ne.flight?.range),"m"]].map(([y,v,x])=>"<div>"+y+"<b>"+v+" <span>"+x+"</span></b></div>").join(""),Rt("joints").innerHTML=["Front knee","Torso lean","Elbow bend","Hand angle"].map((y,v)=>"<div>"+y+'<b id="joint'+v+'"></b></div>').join(""),ye("flags",n.warnings.join(" ")),Rt("flags").hidden=!n.warnings.length;let c=n.contact,l=c[c.striking].elbowAngle;ye("sequence","At the first touch, the torso leans "+me(c.lean,0)+"\xB0 forward and "+me(Math.abs(c.bank),0)+"\xB0 sideways. Elbow bend is "+me(l,0)+"\xB0. The palm tilts "+me(t.pitch,1)+"\xB0 down and turns at "+me(t.twist,1)+" rad/s.");let h=ne.frames.find(y=>y.time===ne.stats[0].time),u=h&&om(h,Ca.at(h.time));Rt("wrench").hidden=!u,u&&(ye("moment","At peak normal contact load, the ball pushes back with "+me(u.force,0)+" N. Its external moment is "+me(u.wrist)+" N\xB7m about the wrist, "+me(u.elbow)+" N\xB7m about the elbow and "+me(u.shoulder)+" N\xB7m about the shoulder."),Rt("peakJump").onclick=()=>sd(h.time));let f=Ca.at(.013-.125),m=Ca.at(.013+.1),g=[["Lead knee",y=>y[y.striking==="right"?"left":"right"].kneeAngle],["Forward lean",y=>y.lean],["Side tilt",y=>Math.abs(y.bank)],["Torso turn",y=>y.rotation*(at.hand==="R"?1:-1)],["Elbow bend",y=>y[y.striking].elbowAngle],["Hand angle",y=>y.wristBend]];Rt("poses").innerHTML=g.map(([y,v])=>"<tr><th>"+y+"</th>"+[f,c,m].map(x=>"<td>"+me(Math.round(v(x)),0)+"\xB0</td>").join("")+"</tr>").join(""),Rt("chain").replaceChildren(...Ea.map(([y,v,x])=>{let b=x+(y==="wrist"?at.snap:0),M=document.createElement("button");return M.textContent=v+"  "+b+" ms",M.disabled=.013+b*.001<ms,M.onclick=()=>{fi="neural",Ua("mode",fi),sd(.013+(b+1)*.001)},M}));let _=t.host==="P"?"Premier Spike":"Spikeball TITAN",p=sn[xs(t)],d=[_+" set \xB7 "+p.name+" \xB7 "+bd[at.shot].name+" \xB7 "+(at.hand==="R"?"Right":"Left")+" hand \xB7 "+(at.lip?at.angle+"\xB0 lip":"Original rim"),o?"The feed enters at "+me(r.vz,2)+" m/s vertically.":"Toss to contact took "+me(1e3*(r.time-e.start),0)+" ms. The ball moved "+me(n.distance/10)+" cm from release and was "+(r.vz<0?"falling":"rising")+" at "+me(Math.abs(r.vz),2)+" m/s vertically.","Spin components at release were "+Aa(a.top)+" rpm topspin, "+Aa(a.side)+" rpm sidespin and "+Aa(a.twist)+" rpm twist.",ne.entry?"First net touch was "+Aa(ne.entry.patch[0]*100)+" cm deep and "+Aa(ne.entry.patch[1]*100)+" cm across. "+(ne.stats[2].peak?"The rim was hit. ":"")+(at.lip?ne.stats[3].peak?"The ball engaged the lip.":"The ball missed the lip.":""):"The ball missed the net.",ne.flight?"Peak measures the ball\u2019s underside above ground after rebound. Landing measures from center. "+(o?ne.flight.range>8.5?"Beyond the 8.5 m boundary.":ne.flight.range<=1?"Inside the no-hit zone.":"Between the 1 m and 8.5 m circles.":"The rally boundary does not judge a serve."):"No landing estimate."];Rt("report").replaceChildren(...d.map(y=>{let v=document.createElement("p");return v.textContent=y,v})),La=!0,Vn=r.time,tr()}function Da(i){Rt("play").disabled=Rt("seek").disabled=Rt("find").disabled=!i}function gs(i=null){if(!lo)return;Qs(!1),Pa(),Da(!1),ps?.terminate(),ps=new Worker("motion-worker.js",{type:"module"}),Rt("busy").hidden=!1,ye("busy",i?"Searching for a swing\u2026":"Preparing replay\u2026");function t(e){ps.terminate(),Rt("busy").hidden=!0,Rt("flags").hidden=!1,ye("flags",e),ne&&(at={...cd},Pa(),Da(!0),ye("flags",e+" Restored the previous swing."))}ps.onerror=e=>t(e.message||"Could not start the simulator. Reload and retry."),ps.onmessage=({data:e})=>{if(e.progress){ye("busy",e.progress);return}if(e.error){t(e.error);return}if(ps.terminate(),i){e.matched&&(Ra={s:at,r:ne},Rt("undo").hidden=!1);let n=e.r,s=e.s,r=Wa(n.handExit),o=id(s,n).contact,a=["power","turn","brush","aim"].filter(l=>s[l]!==at[l]).map(l=>ah[l][1]+" "+at[l]+" \u2192 "+s[l]+ah[l][4]),c=e.valid?e.matched?"Closest trial applied":"Kept the original swing":"No feasible match found.";Rt("suggestion").innerHTML="<b>"+c+"</b><p>Target "+i.speed+" m/s \xB7 "+i.spin+" rpm</p><p>Result "+me(n.handExit.speed,2)+" m/s \xB7 "+me(r.total,0)+" rpm</p><p>Peak "+me(ne.flight?.apex,2)+" \u2192 "+me(n.flight?.apex,2)+" m</p>"+(a.length?"<p>"+a.join("<br>")+"</p>":"")+"<p>"+me(o.lean,0)+"\xB0 torso lean \xB7 "+me(o[o.striking].elbowAngle,0)+"\xB0 elbow bend \xB7 "+me(n.q.pitch)+"\xB0 palm tilt</p><p>"+e.tests+" model trials. Other movements may work too.</p>"}at=e.s,cd={...at},Pa(),Rt("busy").hidden=!0,Da(!0),dm(e.r)},ps.postMessage({s:at,goal:i,base:i?ne:null})}var cd;Rt("find").onclick=()=>gs({...ch,low:Rt("prefer").checked});Rt("undo").onclick=()=>{Ra&&(ps?.terminate(),Rt("busy").hidden=!0,Qs(!1),at=Ra.s,cd={...at},Pa(),Da(!0),dm(Ra.r),$s())};document.querySelector('a[href="#basis"]').onclick=i=>{i.preventDefault(),Rt("basis").open=!0,Rt("basis").scrollIntoView({block:"start"})};Da(!1);Pa();Qp(Rt("court")).then(i=>{lo=i,gs()}).catch(i=>{ye("busy","The court needs WebGL 2 and gzip support. Try a current browser."),console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

/*
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
