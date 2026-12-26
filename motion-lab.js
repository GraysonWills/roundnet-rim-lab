(()=>{function Xd(n){let t=document.createElement("div");t.className="studioTools shell";let e=document.createElement("div");e.className="studyLinks",e.setAttribute("role","navigation"),e.setAttribute("aria-label","Shot studio tools");let i=[["rim","Rim & lip","studio.html"],["lab","Serve Lab","studio.html?lab=cut"]],s=n==="lab"?"lab":"rim",r={};for(let[o,a,c]of i){let l=document.createElement("a");l.href=o===n?"":c,l.textContent=a,o===s&&l.setAttribute("aria-current","page"),l.dataset.tool=o,e.append(l),r[o]=l}return t.append(e),document.querySelector("body>header").after(t),{links:r,holder:t}}function qd({serve:n,hand:t,ballId:e,set:i,angle:s}){let r=["reverse","drop","dooley"].includes(n)?n:"cut";return"studio.html?"+new URLSearchParams({lab:r,hand:t,ballId:e||i,set:i,angle:s})}var{abs:Db,max:Ub,sqrt:Nb}=Math;var xn={P:{name:"Premier Spike Big Ball",diameter:108,inches:"4.25",pitch:2.5,pipRadius:1,relief:.28,link:"https://www.premierspike.com/products/ps-big-balls"},T:{name:"Spikeball Atlas",diameter:105.156,inches:"4.14",pitch:2.5,pipRadius:.8,relief:.22,link:"https://www.spikeball.com/products/atlas-ball-2-pack"}},Fs=n=>n.ballId==="P"||n.ballId==="T"?n.ballId:n.host,ts=n=>n.diameter??xn[Fs(n)].diameter;function nc(n,t=xn[n].diameter){let{PI:e,round:i,sin:s,sqrt:r,max:o}=Math,a=2*e,{pitch:c}=xn[n],l=t/2,h=2*i(e*l/(r(3)*c));return Array.from({length:h+1},(u,f)=>{let m=e*f/h,g=i(a*l*s(m)/c);return f===h/2&&(g=4*i(g/4)),{i:f,a:m,n:o(1,g),odd:f-h/2&1}})}var Fo=457.2/16,Oo=1.25;var Yd={reference:{name:"Reference braid",stretch:16,dashpot:.035,damping:36,friction:.12,contactK:1200,massRatio:1},nylon:{name:"Nylon braid",stretch:16,dashpot:.035,damping:36,friction:.12,contactK:1200,massRatio:1},polyester:{name:"Firm polyester braid",stretch:24,dashpot:.03,damping:30,friction:.11,contactK:1450,massRatio:1.2},elastic:{name:"Elastic core",stretch:10,dashpot:.045,damping:48,friction:.16,contactK:870,massRatio:.95}},_0={netRadius:[425,457.2],netCount:[23,39],cordDiameter:[1.5,3.5]};function Bh(n,t,e){let i=n[t]??e,[s,r]=_0[t];if(!Number.isFinite(i)||i<s||i>r)throw RangeError(t+" must be between "+s+" and "+r);return i}function y0(n={}){let t=n.netMaterial??"reference";if(!Object.hasOwn(Yd,t))throw RangeError("Unknown net material");let e=Yd[t],i=Bh(n,"netRadius",457.2),s=Bh(n,"netCount",31),r=Bh(n,"cordDiameter",2*Oo);if(!Number.isInteger(s)||s%2!==1)throw RangeError("Choose an odd cord count");let o=(s-1)/2,a=i/(o+1),c=r/(2*Oo),l=c*c,h=a/Fo;return{material:t,name:e.name,count:s,half:o,radius:i*.001,pitch:a*.001,cordRadius:r*5e-4,tension:n.tension??2.3,stretch:e.stretch*l,nodeMass:105e-6*e.massRatio*l*h,dashpot:e.dashpot*l/h,damping:e.damping,friction:e.friction,contactK:e.contactK*c,contactWidth:.0057+(r-2*Oo)*5e-4,bridge:(457.2-i)*.001}}function Bo(n={}){let t=y0(n),{half:e,pitch:i}=t,s=[],r=new Map,o=[],a=[],c=(l,h,u)=>{let f=l+","+h;return r.has(f)||r.set(f,s.push([l*i,h*i,u?1:0])-1),r.get(f)};for(let l of[!1,!0])for(let h=-e;h<=e;h++){let u=Math.sqrt((e+1)**2-h*h),f=[],m=(g,x)=>l?c(h,g,x):c(g,h,x);f.push(m(-u,!0));for(let g=1-Math.ceil(u);g<u;g++)f.push(m(g,!1));f.push(m(u,!0));for(let g=1;g<f.length;g++){let x=s[f[g-1]],p=s[f[g]];o.push([f[g-1],f[g],Math.hypot(p[0]-x[0],p[1]-x[1])])}a.push(f)}return{points:s,runs:a,edges:new Float64Array(o.flat()),spec:t}}var gi={index:[[33,28,11,10.8],[46,30,9.6,10.1],[60,33,9.2,9.5],[74,36,8.7,9.1],[83,37.5,8.4,9.4],[93,39,7.2,8.5],[102,40,5.9,8.3],[111,40.7,4.2,7.8],[118,41,2.6,7.7]],middle:[[34,9,12,11.8],[48,9,10.1,10.6],[64,9,9.1,9.9],[78,9,8.1,9.4],[88,9,7.5,9.9],[99,9,5.9,8.8],[109,9,4.3,8.6],[118,8.6,2.2,8.1],[125,8,0,8]],ring:[[33,-10,11,11.1],[46,-11,9.3,10],[60,-12.3,8.3,9.4],[74,-13.8,7.3,9],[82,-14.5,6.7,9.5],[93,-15.4,4.8,8.4],[102,-16.1,2.8,8.2],[111,-16.4,.1,7.7],[117,-16.4,-2.3,7.6]],little:[[27,-28,10.8,10.1],[39,-30.7,9.3,9.1],[50,-33.6,8.1,8.4],[61,-36.6,6.9,8],[68,-38.2,6.1,8.4],[76,-39.9,4.3,7.3],[84,-41.2,2.3,7.3],[91,-42.2,-.4,6.9],[96,-42.6,-3.5,6.7]],thumb:[[-24,27,14,14],[-16,37,13.2,13.5],[-8,46,11.8,12.1],[0,54.5,10.2,11.2],[7,60.8,9,11.6],[15,66.7,6.5,10.4],[23,71.2,3.7,10.2],[30,74.6,1.3,9.7],[36,77,-1,9.4]]},v0=[[-31,-15,13.5,12],[-31,0,13,12],[-31,15,13.7,12.5],[-16,-25,11.5,11],[-16,-10,12,11.6],[-16,6,12.5,12.5],[0,-27,11.5,11.5],[0,-14,12,12],[0,0,13,13],[0,14,12.4,12.2],[15,-27,11.1,11],[15,-13,11.8,12],[15,1,12.6,12.8],[15,15,12.1,12.4],[15,28,11.2,10.7],[27,-17,11.1,11.2],[28,-2,11.5,11.8],[28,14,11.6,11.8]],M0=[[-29,24,12.7,12.1],[-16,21,12.4,13],[-6,26,11.5,12.6],[4,29,11,11.6]],In=Object.entries({palm:v0,thenar:M0,...gi}).flatMap(([n,t])=>t.map(([e,i,s,r],o)=>({x:e,y:i,z:s,r,part:n,station:o}))),b0={m:[1,0,0,0,1,0,0,0,1,0,0,0],omega:[0,0,0],v:[0,0,0]},zh=(n,[t,e,i])=>[n[0]*t+n[1]*e+n[2]*i,n[3]*t+n[4]*e+n[5]*i,n[6]*t+n[7]*e+n[8]*i],S0=(n,t)=>zh(n,t).map((e,i)=>e+n[9+i]),w0=([n,t,e],[i,s,r])=>[t*r-e*s,e*i-n*r,n*s-t*i];function Zd(n,t,e,i,s){if(!i&&!s)return n;let[r,o]=e,a=Math.cos(i),c=Math.sin(i),l=1-a,h=[a+l*r*r,l*r*o,o*c,l*r*o,a+l*o*o,-r*c,-o*c,r*c,a],u=[],f=n.m;for(let v=0;v<9;v+=3)for(let _=0;_<3;_++)u.push(f[v]*h[_]+f[v+1]*h[3+_]+f[v+2]*h[6+_]);let m=S0(f,t),g=zh(u,t);u.push(m[0]-g[0],m[1]-g[1],m[2]-g[2]);let x=zh(f,e).map(v=>v*s),p=n.omega.map((v,_)=>v+x[_]),d=w0(m,x).map((v,_)=>v+n.v[_]);return{m:u,omega:p,v:d}}var T0=Object.entries(gi).map(([n,t])=>{let e=t[8][0]-t[0][0],i=t[8][1]-t[0][1],s=Math.hypot(e,i);return{name:n,path:t,axis:[-i/s,e/s,0]}}),E0=[[0,1],[4,0],[6,0]],A0=[[0,.45],[4,.35],[6,.2]],C0={index:{index:21,middle:-24,ring:-15,little:-9,thumb:0},two:{index:19,middle:15,ring:-12,little:-8,thumb:0},fingers:{index:-10,middle:20,ring:12,little:20,thumb:0},cup:{index:32,middle:28,ring:30,little:36,thumb:0}};function wr(n,t,e){let s=(n==="cup"?.21:0)+.12*t,r=[1,0,-1].map(c=>Zd(b0,[0,0,12],[1,0,0],c*s,c*.12*e)),o=c=>r[c<-11?0:c>11?2:1],a={};for(let{name:c,path:l,axis:h}of T0){let u=C0[n]?.[c]??0,f=u<0?0:c==="thumb"?.5:1,m=u*Math.PI/180+f*t,g=a[c]=[],x=o(l[0][1]);for(let[p,d]of u<0?E0:A0)x=Zd(x,l[p],h,m*d,f*e*d),g.push(x)}return In.map(c=>{let{m:l,omega:h,v:u}=a[c.part]?.[c.station<4?0:c.station<6?1:2]??o(c.y),f=l[0]*c.x+l[1]*c.y+l[2]*c.z+l[9],m=l[3]*c.x+l[4]*c.y+l[5]*c.z+l[10],g=l[6]*c.x+l[7]*c.y+l[8]*c.z+l[11],x=[h[1]*g-h[2]*m+u[0],h[2]*f-h[0]*g+u[1],h[0]*m-h[1]*f+u[2]];return{x:f,y:m,z:g,r:c.r,part:c.part,station:c.station,m:l,omega:h,vel:x}})}function jd(n,t,e,i){let s=i,r=0;if(n==="cup")s=22;else if(n!=="palm"){let a=n==="index"?["index"]:n==="two"?["index","middle"]:["middle","ring","little"],c=t.filter(l=>l.station===8&&a.includes(l.part));s=c.reduce((l,h)=>l+h.x,0)/c.length-24,r=c.reduce((l,h)=>l+h.y,0)/c.length}let o=0;for(let a of t){let c=(e+a.r)**2-(a.x-s)**2-(a.y-r)**2;c>0&&(o=Math.max(o,Math.sqrt(c)-a.z))}return[s,r,o]}var ic={P:[[.4572,-.049],[.457209326,-.048694757],[.457237269,-.048390653],[.462330591,-.00690888],[.462459434,-.00616036],[.462659853,-.005427751],[.46292998,-.004717882],[.463267297,-.004037367],[.463668661,-.003392549],[.464130331,-.002789437],[.464648005,-.002233652],[.465216858,-.001730373],[.465831589,-.001284292],[.466486468,-899564e-9],[.467175394,-579775e-9],[.467891945,-327906e-9],[.468629443,-146304e-9],[.469381016,-36661e-9],[.470139659,0],[.470875105,-34449e-9],[.47160411,-137494e-9],[.472320292,-308232e-9],[.473017377,-545169e-9],[.473689262,-84623e-8],[.474330064,-.001208778],[.474934169,-.001629638],[.47549629,-.002105126],[.476011502,-.002631076],[.476475294,-.003202884],[.476883605,-.003815541],[.502485837,-.04642481],[.502700327,-.046821226],[.502878248,-.047235347],[.503018152,-.047663808],[.503118904,-.048103127],[.503179685,-.048549734],[.5032,-.049],[.503175924,-.049490086],[.503103926,-.049975452],[.502984702,-.050451423],[.502819398,-.050913417],[.502609606,-.051356984],[.502357348,-.051777851],[.502065052,-.052171966],[.501735534,-.052535534],[.501371966,-.052865052],[.500977851,-.053157348],[.500556984,-.053409606],[.500113417,-.053619398],[.499651423,-.053784702],[.499175452,-.053903926],[.498690086,-.053975924],[.4982,-.054],[.4622,-.054],[.461709914,-.053975924],[.461224548,-.053903926],[.460748577,-.053784702],[.460286583,-.053619398],[.459843016,-.053409606],[.459422149,-.053157348],[.459028034,-.052865052],[.458664466,-.052535534],[.458334948,-.052171966],[.458042652,-.051777851],[.457790394,-.051356984],[.457580602,-.050913417],[.457415298,-.050451423],[.457296074,-.049975452],[.457224076,-.049490086],[.4572,-.049]],T:[[.4572,-.071],[.4702,-.004],[.4703372,-.0035066],[.470523,-.0030294],[.4707555,-.0025732],[.4710323,-.0021424],[.4713508,-.0017413],[.4717077,-.0013741],[.4720994,-.0010443],[.4725222,-7552e-7],[.4729716,-5098e-7],[.4734433,-3105e-7],[.4739325,-1592e-7],[.4744344,-575e-7],[.474944,-64e-7],[.475456,-64e-7],[.4759656,-575e-7],[.4764675,-1592e-7],[.4769567,-3105e-7],[.4774284,-5098e-7],[.4778778,-7552e-7],[.4783006,-.0010443],[.4786923,-.0013741],[.4790492,-.0017413],[.4793677,-.0021424],[.4796445,-.0025732],[.479877,-.0030294],[.4800628,-.0035066],[.4802,-.004],[.5012,-.071],[.5011851,-.0712939],[.5011416,-.071585],[.5010698,-.0718704],[.5009704,-.0721473],[.5008444,-.0724133],[.500693,-.0726656],[.5005177,-.072902],[.50032,-.07312],[.500102,-.0733177],[.4998656,-.073493],[.4996133,-.0736444],[.4993473,-.0737704],[.4990704,-.0738698],[.498785,-.0739416],[.4984939,-.0739851],[.4982,-.074],[.4602,-.074],[.4599061,-.0739851],[.459615,-.0739416],[.4593296,-.0738698],[.4590527,-.0737704],[.4587867,-.0736444],[.4585344,-.073493],[.458298,-.0733177],[.45808,-.07312],[.4578823,-.072902],[.457707,-.0726656],[.4575556,-.0724133],[.4574296,-.0721473],[.4573302,-.0718704],[.4572584,-.071585],[.4572149,-.0712939],[.4572,-.071]]};var{PI:Kd,cos:Wb,sin:Xb,max:qb,min:Yb,acos:Zb,atan2:jb,ceil:Kb,floor:Jb,round:$b,sqrt:Qb,abs:t2}=Math;function R0(n){let[t,e]=n.reduce((r,o)=>r[1]>o[1]?r:o),i=0,s=0;for(let[r,o]of n){let a=e-o;i+=a*((r-t)**2+a*a),s+=2*a*a}return s?1e3*i/s:1/0}var P0=R0(ic.P.filter(n=>n[1]>-.043)),n2=2*Kd;var I0=30/Kd;var{PI:sc,cos:xi,sin:_i,sqrt:a2,hypot:c2}=Math;var l2=Fo*.001;function rc(n,t){let e=n.pitch*sc/180,i=n.roll*sc/180,s=(n.yaw||0)*sc/180,r=n.hand==="L"?-1:1,o=n.body||0,a=n.twist||0,c=n.touch||"palm",l=(n.curl||0)*sc/180,h=n.flick||0,u=c!=="palm"||l||h,f=u?wr(c,l,h):In,m=[-_i(s),xi(s),0],g=[_i(e)*xi(s),_i(e)*_i(s),xi(e)],x=[xi(e)*xi(s),xi(e)*_i(s),-_i(e)],p=x.map(T=>-T),d=T=>[g.map((N,V)=>N*xi(T)+m[V]*_i(T)),g.map((N,V)=>-N*_i(T)+m[V]*xi(T))],[v,_]=d(i),y=[n.start/1e3,(n.lateral||0)/1e3,n.height/1e3],[b,S,E]=u?jd(c,f,1e3*t,n.pad):[n.pad,0,1e3*t],R=n.intercept?.map(T=>T*.001)??y,w=R.map((T,N)=>T-x[N]*(u?E/1e3:t)-v[N]*b/1e3-_[N]*S/1e3),M=x.map((T,N)=>n.speed*T+n.brush*g[N]+(n.side||0)*m[N]),C=.013;function I(T,N){let[V,U]=a?d(i+a*T):[v,_],X=xi(o*T),k=_i(o*T),J=([Et,D,mt])=>[X*Et-k*D,r*(k*Et+X*D),mt],et=J(V),at=J(U),nt=J(p),Y=h?wr(c,l+h*T,h*N):f,B=(Et,D,mt,ht)=>et[Et]*D+at[Et]*mt+nt[Et]*ht,H=(Et,D)=>B(Et,D[0],D[1],D[2]),j=-.014,it=.038,K=Y.map(Et=>{let{x:D,y:mt,z:ht,vel:_t,omega:vt}=Et,$t=[B(0,D,mt,ht)*.001,B(1,D,mt,ht)*.001,B(2,D,mt,ht)*.001,.001*Et.r,Et.part];return u&&(j=Math.min(j,.001*(Et.z-Et.r)),it=Math.max(it,.001*(Et.z+Et.r)),h&&$t.push(H(0,_t)*.001,H(1,_t)*.001,H(2,_t)*.001,H(0,vt)*r,H(1,vt)*r,H(2,vt)*r)),$t}),st=nt.map(Et=>r*Et*a*N);return st[2]+=r*o*N,{u:et,v:at,w:nt,pads:K,omega:st,sign:r,minW:j,maxW:it,bones:u?Y:null}}let L=I(0,1);function O(T){let N=T-C,V=Math.max(0,N-.009),U=Math.min(V/.021,1),X=N-(V-.021*U*(1-.5*U)),k=Math.min(1,Math.max(0,(N-.03)/.073)),J=k*k*(3-2*k),et=w.map((Y,B)=>Y+X*M[B]+J*[-.19,.06,.18][B]),at=M.map((Y,B)=>Y*(1-U)+6*k*(1-k)/.073*[-.19,.06,.18][B]);if(o){let Y=o*X,B=xi(Y),H=_i(Y),j=o*(1-U),it=et[0]-w[0]+.14,K=et[1]-w[1]-.35,st=B*it-H*K,Et=H*it+B*K,[D,mt]=at;et[0]=w[0]-.14+st,et[1]=w[1]+.35+Et,at[0]=B*D-H*mt-j*Et,at[1]=H*D+B*mt+j*st}if(r<0&&(et[1]=2*R[1]-et[1],at[1]*=-1),n.carrier)for(let Y=0;Y<3;Y++)et[Y]+=X*n.carrier[Y],at[Y]+=(1-U)*n.carrier[Y];let nt=a||o||h?I(X,1-U):L;return{center:et,velocity:at,...nt}}return{pose:O,...L,ball:y}}var oc={P:{id:"P07",radius:498.2,addonX:.551,clampMass:.1512491,clampX:.4827584,clampY:-.0104751,clampZ:.1379024},T:{id:"T03",radius:484.2,addonX:.537,clampMass:.133,clampX:.48126,clampY:0,clampZ:.12344}};function ac({host:n,withLip:t}){let e=oc[n],i=2.6+(t?.17+e.clampMass:0),s=t?(.17*e.addonX+e.clampMass*e.clampX)/i:0;return{mass:i,x:s}}var U0=Math.PI,y2=U0/180,Jd=(n=0,t=0,e=0)=>[n,t,e];var v2=Jd(),M2=Jd(0,0,1);var{min:W2,max:X2,abs:q2,sqrt:Y2,PI:O0,round:Z2,exp:$d}=Math;var B0={petg:{name:"PETG HF",E:2050,grip:.34,temp:.005},asa:{name:"ASA",E:1920,grip:.31,temp:.004},pa:{name:"Dry CoPA nylon",E:2510,grip:.26,temp:.006},tpu:{name:"TPU 95A on PETG",E:2050,grip:.61,temp:.005}};function zo(n){let t=ts(n)*5e-4,e=.001*n.wall,i=t-e,s=n.rho*4*O0/3*(t**3-i**3)+.002,r=n.E*1e6*$d(-n.temp*(n.temperature-20)),o=n.pressure*1e3,a=B0[n.lip],c=a.E*$d(-a.temp*(n.temperature-20));return{R:t,inner:i,mass:s,E:r,p0:o,Ep:c,t:e}}var j2=Bo();var{min:kh,max:nf,hypot:Vh,PI:z0,abs:$2,sqrt:Q2}=Math,yi=.013,es=(n,t,e=1)=>n.map((i,s)=>i+t[s]*e),k0=(n,t)=>es(n,t,-1),Qd=(n,t)=>n.map(e=>e*t),V0=n=>Vh(...n),tf=(n,t=0,e=1)=>nf(t,kh(e,n)),ef=(n,t,e)=>es(n,k0(t,n),e),cc={low:{name:"Low toss",apex:8,contact:78,reach:39,turn:84,power:71,brush:98,aim:-21},high:{name:"High toss",apex:64,contact:105,reach:39,turn:65,power:71,brush:82,aim:-21},roll:{name:"Dooley-inspired roll",apex:23,contact:83,reach:37,turn:94,power:66,brush:95,aim:-18},rally:{name:"Low rally",apex:8,contact:31,reach:61,turn:48,power:59,brush:66,aim:14}};function ns(n="low"){let{name:t,...e}=cc[n];return{style:n,host:"P",shot:"cut",hand:"R",touch:"palm",phase:"down",height:180,delay:20,snap:0,angle:17,lip:!0,across:0,travel:20,...e}}function lc(n,t){let{R:e,mass:i}=zo(t),s=.5*1.225*z0*e*e*t.cd/i,r=n.hand==="L"?-1:1,o=n.style==="rally",a=[-(o?1030:2630)+n.reach*10,0,n.contact*10],c=n.travel*.01,l=n.apex*.01,h=n.phase==="up"?l*.88:kh(.045,l*.55);function u(x,p,d,v){let _=[],y=d*.001,b=x,S=0,E=0,R=0,w=0;for(let M=0;M<1500;M++){v&&_.push({t:w,x:E,z:R,u:b,w:S});let C=s*Vh(b,S),I=b-.5*y*C*b,L=S-.5*y*(C*S+9.81),O=s*Vh(I,L),T=R+y*L<=-p?tf((-p-R)/(y*L)):1;if(E+=y*T*I,R+=y*T*L,b-=y*T*O*I,S-=y*T*(9.81+O*L),w+=y*T,T<1)break}return v&&_.push({t:w,x:E,z:R,u:b,w:S}),{t:w,x:E,samples:_}}let f,m;if(o){let x=[-1.1,0,-1.05],p=[],d=a.slice(),v=x.slice();for(let _=0;_<=175;_++){p.push({t:yi-_*.001,pos:d,vel:v});let y=es(Qd(v,-s*V0(v)),[0,0,-9.81]);d=es(es(d,v,-1),y,5e-4),v=es(v,y,-.001)}f=p.reverse()}else{let x=n.phase==="down"?1:-1,p=0,d=25;for(let b=0;b<23;b++){let S=(p+d)/2;u(S,l-h,x).x-u(S,l,-1).x<c?p=S:d=S}if(d>8)throw Error("Try less horizontal travel for a rising strike, or a higher toss.");let v=u(d,l,-1,!0),_=u(d,l-h,x,!0),y=v.samples.reverse().filter(b=>b.t<kh(0,_.t)-1e-8);x>0?y.push(..._.samples):y.push(_.samples.at(-1)),m=yi-_.t,f=y.map(b=>({t:b.t+m,pos:es(a,[.8*(b.x-_.x),-.6*r*(b.x-_.x),b.z+l-h],1e3),vel:[.8*b.u,-.6*r*b.u,b.w]}))}function g(x){if(x<f[0].t&&!o){let b=f[0],S=nf(-.09,x-b.t);return{pos:es(b.pos,b.vel,1e3*S*(1+S/.18)),vel:Qd(b.vel,1+S/.09)}}let p=0,d=f.length-1;for(;d-p>1;){let b=p+d>>1;f[b].t<=x?p=b:d=b}let v=f[p],_=f[d],y=tf((x-v.t)/(_.t-v.t));return{pos:ef(v.pos,_.pos,y),vel:ef(v.vel,_.vel,y)}}return{at:g,path:f,center:a,apexTime:m,start:f[0].t,release:f[0].pos}}var rf={cut:{name:"Cut",tip:"Sweep across and up. The ball curves in flight and twists into the net.",speed:7,brush:4,side:-4,twist:32,roll:125,pitch:23,yaw:9,aim:342},reverse:{name:"Reverse cut",tip:"Sweep back the other way and brush under the ball to reverse the twist.",speed:7,brush:-1,side:4,twist:-32,roll:-55,pitch:10,yaw:-8,aim:350},drop:{name:"Drop",tip:"Ease off the swing and aim closer to the middle for a short return.",speed:4,brush:-.5,side:-.2,twist:0,roll:125,pitch:18,yaw:0,aim:265,height:650,pad:12},top:{name:"Topspin",tip:"Brush up the back of the ball. Forward rotation bends its flight down.",speed:6,brush:6,side:0,twist:0,roll:180,pitch:28,yaw:0,aim:325},side:{name:"Sidespin",tip:"Brush sideways with a small wrist turn. Aim for a nearly vertical spin axis.",speed:6,brush:.1,side:-6,twist:18,roll:0,pitch:15,yaw:13,aim:380},flat:{name:"Flat hit",tip:"Push straight through with no deliberate brush. The hand shape can still add a little spin.",speed:6,brush:0,side:0,twist:0,roll:0,pitch:17,yaw:0,aim:355}};function hc(n){let t=30/Math.PI;return n&&{top:t*n.wy,side:t*n.wz,twist:t*n.wx,total:t*Math.hypot(n.wx,n.wy,n.wz)}}var W0={cut:{speed:7,brush:4,side:-4,twist:32,roll:110,body:2.5,curl:5,flick:5,pad:22},reverse:{speed:7,brush:1,side:4,twist:-32,roll:-60,body:2.5,curl:5,flick:5,pad:22},drop:{speed:3,brush:0,side:-.2,twist:0,roll:120,body:1,curl:0,flick:0,pad:0},push:{speed:6,brush:-1,side:-1,twist:2,roll:108,body:1.5,curl:2,flick:1,pad:2},dooley:{speed:6.5,brush:5.5,side:-4,twist:38,roll:145,body:3,curl:6,flick:7,pad:22}};function Ii(n="cut",t="P",e=t,i="R",s=17,r={}){if(!Object.hasOwn(W0,n))throw Error("Choose cut, reverse, drop, push or dooley.");let o=n==="dooley",a=n==="push",c=r.clean??(a||o),l=a?"flat":o?"cut":n;return{...ns(o?"roll":"low"),serveKind:n,shot:l,clean:c,host:t,ballId:e||t,hand:i,angle:s,lip:r.withLip!==!1,touch:"palm",apex:12,contact:85,reach:35,travel:20,phase:"down",aim:c?10:n==="drop"?-10:36,across:0,...o?{stance:"same"}:{},...a?{turn:60,power:54,brush:18}:{},...n==="drop"?{turn:34,power:31,brush:4}:{}}}var uc=[["push","Forward speed","speed",.75,1.25],["sweep","Side brush","side",-4,4],["rise","Upward brush","brush",-4,4],["snap","Wrist turn","twist",-32,32],["flex","Finger curl speed","flick",-7,5]];var{min:Tr,max:Ae,abs:Di,sqrt:Hh,cos:Ln,sin:Dn,hypot:X0,atan2:of,acos:Ho,asin:q0,PI:ko}=Math,Ce=ko/180,$e=(n,t=0,e=1)=>Ae(t,Tr(e,n)),Wt=(n,t,e=1)=>n.map((i,s)=>i+t[s]*e),Je=(n,t)=>Wt(n,t,-1),Ne=(n,t)=>n.map(e=>e*t),Li=(n,t,e)=>Wt(n,Je(t,n),e),Gh=n=>X0(...n),He=(n,t=[1,0,0])=>Gh(n)>1e-9?Ne(n,1/Gh(n)):t,Xn=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],is=([n,t,e],[i,s,r])=>[t*r-e*s,e*i-n*r,n*s-t*i],Wh=(n,t)=>Wt(n,t,-Xn(n,t)),Xh=[0,0,1],Y0=[0,1,0],on=(n,t,e)=>{let i=$e((n-t)/(e-t));return i*i*(3-2*i)},rn=(n,t,e,i,s)=>on(n,t,e)-on(n,i,s);function Er(n,t,e){return Wt(Wt(Ne(n,Ln(e)),is(t,n),Dn(e)),t,Xn(t,n)*(1-Ln(e)))}function ss(n,t){let e=Wh(n,t);return He(e,He(Wh(Di(t[2])>.8?Y0:Xh,t)))}function Vo(n,t,e,i,s,r){let o=Je(t,n),a=He(o),c=Gh(o),l=$e(c,Hh(i*i+s*s+2*i*s*Ln(r*Ce)),i+s-.01),h=(i*i-s*s+l*l)/(2*l),u=ss(e,a);return{end:Wt(n,a,l),mid:Wt(Wt(n,a,h),u,Hh(Ae(0,i*i-h*h))),error:Di(c-l),angle:Ho($e((l*l-i*i-s*s)/(2*i*s),-1,1))/Ce}}function dc(n,t,e,i,s,r,o,a){let c=He(Je(s,i)),l=ss(Je(r,i),c),h=is(c,l),u=a;if(!u){let g=Ho($e(Xn(c,n),-1,1)),x=He(is(n,c),ss(e,n)),p=Er(t,x,g);u={bend:g,twist:of(Xn(p,h),Xn(p,l)),x:Xn(x,l),y:Xn(x,h)}}let f=u.twist*(1-.76*o),m=Er(l,c,f);if(a){let g=He(Wt(Ne(l,u.x),h,u.y)),x=p=>Er(p,g,-u.bend*(1-.86*o));n=x(c),t=x(m),e=is(n,t)}return{u:n,v:t,w:e,radialAxis:m,grip:u,forearmRotation:f/Ce,wristBend:Ho($e(Xn(n,c),-1,1))/Ce,wristFlexion:of(Xn(e,c),Xn(n,c))/Ce,wristDeviation:q0($e(Xn(t,c),-1,1))/Ce}}function Z0(n,t,e,i,s,r,o){let a=e===-1,c=rn(i,-.157,.057,.135,.37),l=on(i,-.355,-.17),h,u,f;r==="same"?(h=a?[-19,-282,0]:[-378+312*o,251-105*o,142*Dn(ko*o)],u=a?-13+7*c:28-23*c-22*o,f=a?0:29*c+13*Dn(ko*o)):r==="square"?(h=[-92,e*263,0],u=e*13+5*c,f=a?8*c:0):r==="power"?(h=a?[-514,-163,0]:[-22,163,0],u=a?-65+34*c:-3+4*c,f=a?31*c:0):r==="rp"?(h=a?[-202,-218,0]:[-33,218,0],u=a?-23+19*c:9,f=a?16*c:0):r==="classic"?(h=a?[-437,-246,0]:[-181+165*l,95+163*l,37*Dn(ko*l)],u=a?-37+17*c:12-9*l,f=a?22*c:5*(1-l)):(h=[a?-302:-32,212+e*(s?254:207),0],u=a?-20:9,f=0);let m=u*Ce,g=f*Ce,x=[Ln(m),Dn(m),0],p=Wt([-n,0,0],h,t),d=Wt(Ne(x,Ln(g)),Xh,-Dn(g)),v=Wt(Ne(Xh,Ln(g)),x,Dn(g)),_=Wt(p,d,-280*t);return{ankle:Wt(Wt(_,d,72*t),v,75*t),heel:_,toe:p,axis:d,grounded:p[2]<.001}}function j0(n,t,e){let{upper:i,fore:s}=t,r=n[2],o=He(Je(r.goal,r.shoulder)),a=ss([-.72,-1,-.5],o),c=1/0,l=a;for(let h=-180;h<180;h+=4){let u=Er(a,o,h*Ce),f=0,m;for(let{goal:g,shoulder:x,u:p,v:d,w:v,weight:_}of n){let{mid:y,end:b,angle:S}=Vo(x,g,u,i,s,150),E=dc(p,d,v,y,b,x,0),[R,w,M]=Ne(Je(y,x),329/i);if(e&&(f+=e*_*((Ae(0,y[0]-g[0]+25)/21)**2+(Ae(0,M+50)/23)**2)),f+=_*((Ae(0,E.wristBend-55)/12)**2+(Ae(0,Di(E.wristDeviation)-21)/8)**2+(Ae(0,Di(E.forearmRotation)-85)/12)**2+(Ae(0,w+5)/55)**2+(Ae(0,M-5)/50)**2+(Ae(0,-10-R)/125)**2+(Ae(0,S-95)/20)**2+(Ae(0,15-S)/10)**2+(m==null?0:(Ae(0,Di(E.forearmRotation-m)-26)/7)**2)),f>c)break;m=E.forearmRotation}f<c&&(c=f,l=u)}return l}function af(n,t,e){if(t<=n[0][0])return n[0][1];for(let i=1;i<n.length;i++){let[s,r]=n[i];if(t>s)continue;let[o,a]=n[i-1],c=s-o,l=$e((t-o)/c),[h,u]=n[i-2]??[o,a],[f,m]=n[i+1]??[s,r],g=i===1?t>0?Ne(e,c):[0,0,0]:Ne(Je(r,u),c/(s-h)),x=i===n.length-1?t<0?Ne(e,c):[0,0,0]:Ne(Je(m,a),c/(f-o)),p=Li(a,r,l*l*(3-2*l));return He(Wt(Wt(p,g,l*(1-l)**2),x,l*l*(l-1)))}return n.at(-1)[1]}function K0(n,t,e,i,s){let r=(x,p,d)=>[x,He(p),He(d)],o=i==="reverse",a=i==="drop",c=[e.t,e.upper,e.fore],l=i==="push"?t<0?[r(-.47,[.13,-.41,-.9],[.89,.32,.24]),r(-.28,[-.23,-.51,-.84],[.82,.18,.53]),r(-.116,[.2,-.64,-.78],[.83,.51,.19]),r(-.049,[.67,-.5,-.54],[.39,.85,-.41]),c]:[c,r(.093,[.89,.04,-.47],[.97,.31,-.22]),r(.199,[.78,.24,-.58],[.98,.25,.14]),r(.38,[.4,-.11,-.86],[.9,.37,.1]),r(.62,[.18,-.23,-.978],[.53,.14,-.86])]:i==="dooley"?t<0?[r(-.47,[.29,-.44,-.82],[.91,.36,.11]),r(-.276,[-.19,-.92,-.21],[.87,.26,.49]),r(-.168,[.21,-.91,.24],[.82,.53,.17]),r(-.092,[.56,-.84,.08],[.69,.65,.39]),r(-.042,[.79,-.56,-.21],[.11,.95,-.29]),c]:[c,r(.081,[.96,.32,-.36],[.48,.81,-.47]),r(.177,[.42,.86,-.29],[-.26,.94,.41]),r(.272,[.16,.99,-.03],[-.82,.28,.54]),r(.414,[.56,.31,-.71],[.67,.66,-.15]),r(.62,[.18,-.23,-.978],[.53,.14,-.86])]:t<0?[r(-.47,[.33,-.37,-.92],[.87,.39,.24]),r(-.295,[-.18,-.95,-.26],[.57,-.1,.87]),r(-.165,[.35,-.94,.15],[.74,.55,.57]),r(-.112,[.7,-.72,-.06],o?[.68,-.2,.79]:[.24,.52,.84]),r(-.064,o?[.42,-.45,-.85]:[.87,-.43,-.25],o?[.56,-.74,.22]:[-.19,.53,.87]),r(-.032,o?[.23,-.25,-.95]:[.95,-.22,-.26],o?[.52,-.85,.07]:[-.4,.86,-.28]),c]:[c,r(.075,o?[.89,.17,-.45]:[.8,.53,-.32],o?[.91,.34,-.17]:[.25,.91,a?-.38:-.21]),r(.154,a||o?[.76,.68,-.39]:[.16,.94,-.3],a?[.33,.91,-.36]:o?[.22,.95,.11]:[-.58,.61,.68]),r(.251,a?[.65,.42,-.57]:o?[.53,.76,-.29]:[.16,.98,.045],a?[.55,.82,-.04]:o?[-.21,.78,.7]:[-.65,.27,.85]),r(.402,[.53,.22,-.85],[.83,.49,-.27]),r(.62,[.18,-.23,-.978],[.53,.14,-.86])],h=af(l.map(([x,p])=>[x,p]),t,e.dU),u=af(l.map(([x,,p])=>[x,p]),t,e.dF),f=$e(Ho($e(Xn(h,u),-1,1))/Ce,5,150),m=Wt(n,h,s.upper),g=Wt(Ne(h,Ln(f*Ce)),ss(u,h),Dn(f*Ce));return{mid:m,end:Wt(m,g,s.fore),angle:f,error:0}}function cf(n,t,{feed:e,hand:i,hit:s,drive:r,R:o}){let a=n.height/180,c=n.hand==="R"?1:-1,l=n.style==="rally",h=t.serveKind??n.serveKind??n.shot,u=!l&&(n.style==="roll"||h==="dooley"),f=Number.isFinite(n.netTime)?Ae(.16,n.netTime+.016):.65,m=!l&&(u||["cut","reverse","drop","push"].includes(h)),g=l?"rally":u?"same":["square","power","same","rp"].includes(n.stance)?n.stance:m?"classic":"neutral",x=g==="same",p=g==="square",d=g==="power",v=g==="rp",_=h==="reverse",y=h==="drop",b=h==="push",S=$e((n.contact-85)/20,-1,1),R=!m&&!l&&t.roll>110&&t.roll<145?$e((107-n.contact)/20,.35,1):0,w=l?1030:2630+112*a*R,M=c===1?"right":"left",C=st=>[st[0],c*st[1],st[2]],I=st=>Ne(st,a),L=Number.isFinite(n.armSpan)?$e(n.armSpan,n.height*.95,n.height*1.05):n.height,O=a+(L-n.height)*5/606,T=Ae(0,(n.height-L)*5),N=(n.height-180)*10,V={upper:329*O,fore:277*O,thigh:445*a,shin:434*a},U=m?y?.04:.036:.058,X=i.pose(0),k=i.pose(U),J=st=>C(i.pose(st).u),et=He(Wt(J(s-.009),J(s+.009))),at=m?((_?515:y?-87:-108)+(x?178:p?42:v?15:0)+(u?39:0))*a:70*a*R+(t.roll<0?145:t.roll>55?l?-265:-182:0)*a,nt=(l?118:u?55:t.roll<60?124:85)*a*$e((1080-n.contact*10)/290,.35,1),Y,B,H,j,it;function K(st,Et=!1){let D=st-s,mt=rn(D,-.38,-.17,-.15,.06),ht=rn(D,-.185,m?.062:.013,.091,.34),_t=rn(D,-.153,.021,.103,.36),{activation:vt,command:$t}=r(n,st),Rt=t.body*.215,Lt=on(D,.162,.53),ie=rn(D,.064,.224,.265,.53),he=rn(D,-.46,-.226,-.171,.018),F=on(D,-.232,.076),A=m?((x?-10+34*F-5*he-16*Lt:p?-5+13*F-8*he-8*Lt:v?-14+25*F-5*he-11*Lt:d?-43+56*F-6*he-29*Lt:-28+43*F-13*Lt)+(y||b?4:p?7:14)*ie)*Ce:Rt*.68*(on(D,-.252,.091)-.683-.24*Lt),Z=t.serveKind?y?64:b?51:u?87:74:$e(44+t.body*10,40,83),ot=m?(-47+Z*on(D,-.144,.168)-21*Lt+(y||b?6:22)*ie+(x?13+14*Lt-12*he:p?14*(1-ie)-6*he:d?-14*he-4:v?7*(1-ie)-5*he:0)+(b?9*(1-ie):0))*Ce:Rt*(on(D,-.183,.144)-.593-.36*Lt)-10*Ce*R*(1-Lt),ct=1-on(st,e.start,e.start+.155),rt=m?(22+(14-8*S+(_?5:0))*ht+8*mt+(_?8:4)*ct-5*Lt-17*ie)*Ce:((l?61:28)+(l?13:9)*ht+4*mt+$e((l?310:930)-n.contact*10,-220,240)*.052-(l?12:8)*Lt)*Ce,Ot=rn(D,-.222,.096,.134,.407),xt=m?-(_?.23:u?.29:x?.21:.135)*(x?Ot:_t)+(u?.105*ie:0)-(_?(x?.27:p?.076:v?.042:0)*ct:0):-.083*ht+.045*Lt,Pt=[Dn(rt),Dn(xt)*Ln(rt),Ln(xt)*Ln(rt)],Ft=[0,Ln(xt),-Dn(xt)],gt=is(Ft,Pt),St=Er(Ft,Pt,ot),Ht=is(St,Pt),At=m?rn(D,-.277,.12,.14,.52):rn(D,-.247,.018,.095,.52),Mt=(m?rn(D,-.009,.14,.195,.53):rn(D,-.102,.076,.155,.53))*n.power/100,Xt=rn(D,-.38,-.17,-.053,.149),G=rn(D,-.314,.138,.165,.52),pt=u?on(st,f,f+.279):0,dt=m?Wt([-w,0,0],I([-435+129*At+84*Lt+(32+26*S+(_?14:0))*ht,-52+99*(x?G:At)-9*Lt-(_?94:0)*ct,818-27*Xt-((_?31:19)-51*S)*ht+24*Mt+19*Lt-((_?29:-8)+$e(-S)*110)*ct])):Wt([-w,0,0],I([-348+136*At,195+54*At,(l?608:818)-51*mt+32*Mt+(l?116:20)*Lt])),It=x?[-10+(_?12:u?-34:-33)*At,64-233*G-(_?120*ct:0),-8*Xt+16*Mt-(_?52*ct:0)]:p?[47-(_?56:93)*At,41-86*At,-16*Xt-10*ht-(_?46*ct:0)]:v?[16-(_?20:38)*At,23-42*At,-5*mt+3*Mt-(_?18*ct:0)]:d?[-55+50*At,-17+22*At,-39*Xt+6*Mt-18*ct]:null;if(It)for(let Oe=0;Oe<3;Oe++)dt[Oe]+=a*It[Oe];m&&(dt[0]+=T*ht*.8,dt[2]-=T*(1.12*ct+.37*ht)+(_?a*52*ht:0),dt[2]-=N*(N>0?.53*ct+.37*ht:(u?.32:.19)*ht),u&&(dt[0]+=a*64*pt,dt[1]-=a*(103*Dn(ko*pt)+56*pt))),dt[1]+=at,m||(dt[2]-=nt*(.35+.65*ht));let ft=[-1,1].map(Oe=>Z0(w,a,Oe,D,l,g,pt)),lt=[-Dn(A),Ln(A),0];for(let[Oe,en]of ft.entries()){for(let No of[en.ankle,en.heel,en.toe])No[1]+=at;let Ns=Je(Wt(dt,lt,(2*Oe-1)*94*a),en.ankle),Mr=V.thigh**2+V.shin**2+2*V.thigh*V.shin*Ln(10*Ce),br=en.ankle[2]+Hh(Ae(0,Mr-Ns[0]**2-Ns[1]**2)),Sr=Ae(0,12-Di(dt[2]-br));dt[2]=Tr(dt[2],br)-Sr*Sr/48}let Dt=Wt(dt,Pt,501*a),qt=Wt(Dt,Pt,61*a),ue=Wt(qt,He(Wt(Pt,[.4,0,.86])),126*a),ce=He(Je(C(e.at(Tr(st,s)).pos),ue)),ti=He(Li([1,-.18,-.34],ce,.51*(1-on(D,.02,.16)))),Wn=Wt(ue,ti,102*a),Rn={hip:dt,chest:Dt,neck:qt,head:ue,nose:Wn,activation:vt,command:$t,height:n.height*10,striking:M,stance:g,armSpan:L,planted:p?"both":x?M:c===1?"left":"right",showHand:!1,lean:Ho($e(Pt[2],-1,1))/Ce,rotation:c*ot/Ce,pelvicRotation:c*A/Ce,bank:c*xt/Ce,spineBow:$e(rt/.92)*.038,spineTwist:c*(A-ot),chestFront:C(Ht),chestLeft:Ne(C(St),c)},Ri=st<0?.022*Math.tanh(st/.022):Tr(U,st),ei=st===0?X:st>=U?k:i.pose(Ri),[Ds,yr,Pi]=[ei.u,ei.v,ei.w].map(C),Uo=Wt(Ne(Ds,-59),Pi,23),Us=rn(st,-.143,0,.058,.301),vr=1-rn(st,-.12,0,U,.196);for(let Oe of[-1,1]){let en=Oe===-1,Ns=Wt(dt,lt,Oe*94*a),{ankle:Mr,heel:br,toe:Sr,axis:No,grounded:P}=ft[en?0:1],q=Vo(Mr,Ns,Wt(No,[.28,Oe*.14,0]),V.shin,V.thigh,148),Q=en?-15+43*_t:20-41*_t,tt=en?-7*mt+12*on(D,0,.144):7*_t-(m?74*ct:0),W=Wt(Wt(Wt(Dt,St,Oe*a*191),Ht,a*Q),Pt,a*tt),ut,bt;if(en&&m){if(ut=Wt(Ne(C(ei.center),1e3),Uo),Et)return{goal:ut,shoulder:W,u:Ds,v:yr,w:Pi};bt=Y}else if(en){let ve=Wt(Ne(C(ei.center),1e3),Uo),un=Wt(W,I([114,-284,101])),Ue=Wt(W,I([316,303,18])),Pn=Wt(W,I([235,-105,-423])),Me=Li(un,Li(Ue,Pn,on(D,.26,.582)),on(D,-.06,.044));ut=Li(Me,ve,Us);let dn=He(Je(ut,W)),fn=ss([-.78,-1.34,-.45+.53*rn(st,-.42,-.21,-.112,-.042)],dn),nn=Wh(Ne(et,-1),dn);if(bt=Wt(fn,nn,.93*Us),!Y){let sn=1/0;for(let Qi=-180;Qi<180;Qi+=4){let mi=Er(fn,dn,Qi*Ce),{mid:Hd,end:f0,angle:p0}=Vo(W,ut,mi,V.upper,V.fore,150),Oh=dc(Ds,yr,Pi,Hd,f0,W,0),[m0,g0,Gd]=Je(Hd,W).map(x0=>x0/a),Wd=(Ae(0,Oh.wristBend-55)/13)**2+(Ae(0,Di(Oh.wristDeviation)-20)/(6+R))**2+(Ae(0,Di(Oh.forearmRotation)-80)/9)**2+(Ae(0,g0+20)/50)**2+(Ae(0,Gd-50)/70)**2+R*(((Gd+132)/45)**2+((m0-240)/40)**2)+.4*(p0/130)**2+.35*(Qi/120)**2;Wd<sn&&(sn=Wd,Y=mi)}}bt=Li(fn,Y,rn(st,-.121,-.025,.035,.183))}else{let ve=Wt(C(e.at(Tr(st,e.start)).pos),[-91,48,-o*1e3-35]),un=m?Wt(W,I([52-157*ht-96*ie,238+123*_t-94*ie,-195-98*Lt+136*ie+(u?226*_t:0)])):Wt(W,I([64-218*ht,328+91*_t,-147-73*Lt])),Ue=Ae(0,st-e.start),Pn=Wt(ve,C(e.path[0].vel),1e3*Ue*Math.exp(-Ue/.04));ut=l?un:Li(Pn,un,on(Ue,0,Tr(.207,-e.start+.005))),bt=[-.82,.94,-.88]}let Ut=en&&m&&(st<0||st>U),Tt=Ut?K0(W,st,st<0?j:it,u?"dooley":h,V):Vo(W,ut,bt,V.upper,V.fore,150),zt=Tt.end,Gt=Tt.mid,Bt=He(Je(zt,Gt)),jt=l?1:on(st-e.start,0,.14),oe=He(Li([.88,-.42,.16],Bt,jt)),_e=ss(Li([0,0,-1],[-.7,.3,-.4],jt),oe),de=st<0?B:st>U?H:null;if(Ut){let ve=st<0?j:it,un=st-ve.t,Ue=un*Ae(0,1-Di(un)/.009)**2;de=Object.fromEntries(Object.keys(de).map(Pn=>[Pn,de[Pn]+Ue*ve.dGrip[Pn]]))}let te=en?dc(Ds,yr,Pi,Gt,zt,W,vr,de):{u:oe,w:_e,v:is(oe,_e),radialAxis:ss(is(oe,_e),Bt)},Vt=Wt(Ne(te.u,-59),te.w,23),ye={center:Ne(C(Je(zt,Vt)),.001),u:C(te.u),v:C(te.v),w:C(te.w),sign:-Oe*c};if(en){st===0&&(B=te.grip),st===U&&(H=te.grip),Rn.palm={...ei,...ye},!ei.bones&&vr>0&&(Rn.palm.bones=wr("palm",vr*.29,0)),Rn.reachError=Tt.error;for(let ve of["wristBend","wristFlexion","wristDeviation","forearmRotation"])Rn[ve]=te[ve]}else Rn.freePalm={...ye,bones:wr("palm",.33-.2*jt,0)},Rn.tossError=Tt.error;let se={shoulder:W,elbow:Gt,wrist:zt,hand:Wt(zt,te.u,179),hip:Ns,knee:q.mid,ankle:Mr,toe:Sr,heel:br,radialAxis:te.radialAxis};Rn[en?M:c===1?"left":"right"]={...Object.fromEntries(Object.entries(se).map(([ve,un])=>[ve,C(un)])),kneeAngle:q.angle,elbowAngle:Tt.angle,legError:q.error,grounded:P}}for(let Oe of["hip","chest","neck","head","nose"])Rn[Oe]=C(Rn[Oe]);return Rn}if(m){let st=u?1-on(t.roll,125,145):Number(b||g!=="classic");Y=j0([0,.008,s,.018,.023,.028,U].map((mt,ht)=>({...K(mt,!0),weight:[.25,.52,1,.95,.82,.68,.25][ht]})),V,st);let Et=mt=>{let{shoulder:ht,elbow:_t,wrist:vt}=K(mt)[M],{u:$t,v:Rt,w:Lt}=K(mt,!0),ie=dc($t,Rt,Lt,C(_t),C(vt),C(ht),0).grip;return{t:mt,upper:He(C(Je(_t,ht))),fore:He(C(Je(vt,_t))),grip:ie}},D=mt=>{let ht=mt===0?1e-4:-1e-4,_t=Et(mt),vt=Et(mt+ht);return{..._t,dU:Ne(Je(vt.upper,_t.upper),1/ht),dF:Ne(Je(vt.fore,_t.fore),1/ht),dGrip:Object.fromEntries(Object.keys(_t.grip).map($t=>[$t,(vt.grip[$t]-_t.grip[$t])/ht]))}};j=D(0),it=D(U)}else K(s),K(0),K(U);return{feed:e,at:K}}var{abs:vS,min:J0,max:fc,hypot:qh,sqrt:MS,exp:lf}=Math,hf=(n,t)=>n.map((e,i)=>e-t[i]),$0=(n,t)=>n.map(e=>e*t),Q0=n=>qh(...n);var Go=[["legs","Knee extensors",-225,-54],["hips","Hip extensors",-173,-34],["core","Obliques",-131,-17],["shoulder","Shoulder rotators",-98,-8],["elbow","Elbow extensors",-78,0],["wrist","Wrist & fingers",-56,3]];function tg(n,t){let e=(t-yi)*1e3,i={},s={};for(let[r,,o,a]of Go){let c=r==="wrist"?n.snap:0,l=o+c,h=a+c,u=e-n.delay,f={wrist:n.brush,core:n.turn,hips:(n.turn+n.power)/2}[r]??n.power;s[r]=e>=l&&e<h?f/100:0,i[r]=f/100*(1-lf(-fc(0,J0(u,h)-l)/10))*lf(-fc(0,u-h)/40)}return{command:s,activation:i}}function Yh(n,t,e){let i=zo(t).R;return cf(e?{...n,netTime:e}:n,t,{feed:lc(n,t),hand:rc(t,i),hit:yi,drive:tg,R:i})}function Wo(n,t){let e=Yh(n,t.q,t.entry?.time),i=t.strikeStart,s=t.handExit,r=e.at(e.feed.start),o=e.at(i?.time??yi),a=n.style==="rally"?0:r.tossError,c=0;for(let u=0;u<=10;u++){let f=e.at((i?.time??yi)+u*((s?.time??yi)-(i?.time??yi))/10);a=fc(a,f.left.legError,f.right.legError,f.reachError),c=fc(c,f.wristBend)}let l=i?Q0(hf([i.x*1e3,i.y*1e3,i.z*1e3],e.feed.release)):0,h=[];return a>2&&h.push("Reach is short by "+Math.ceil(a/10)+" cm. Move contact closer or adjust its height. The ball solve assumes the requested hand path."),c>90&&h.push("The hand bends over 90\xB0 from the forearm. Try changing height or spin."),n.style!=="rally"&&l<100&&h.push("Less than 10 cm from toss to strike. Add toss travel."),t.entry||h.push("No net contact. Try a higher strike or move the aim toward center."),t.flight||h.push("No clean flight to landing was resolved."),t.handClear!=null&&t.handClear<0&&h.push("Hand passes below the net plane. Raise contact."),{contact:o,error:a,bend:c,distance:l,warnings:h,valid:!h.length}}function uf(n,t){if(!n?.reaction)return null;let[e,i,s,r,o,a]=n.reaction,c={force:qh(e,i,s)};for(let l of["wrist","elbow","shoulder"]){let[h,u,f]=hf([n.x,n.y,n.z],$0(t[t.striking][l],.001));c[l]=qh(r+u*s-f*i,o+f*e-h*s,a+h*i-u*e)}return c}var pc={cut:"Cut",reverse:"Reverse cut",drop:"Drop",push:"Push",dooley:"Dooley roll"},mc={classic:"Opposite step",square:"Square \xB7 either hand",rp:"RP \xB7 staggered",power:"Power",same:"Same side"},Os={height:["Height",150,205,180," cm"],spanDelta:["Arm span vs. height",-7,7,0," cm"],mass:["Body mass",45,120,75," kg"],mobility:["Motion range",80,120,100,"%"],capacity:["Moment capacity",80,120,100,"%"]},df={push:1,sweep:0,rise:0,snap:0,flex:0},Ar=n=>n==="dooley"?"same":"classic";var ff=n=>({mass:n.mass??75,flex:(n.mobility??100)/100,strength:(n.capacity??100)/100});function pf(n){return Object.fromEntries(Object.entries(Os).map(([t,[,e,i,s]])=>{let r=Number(n.get(t));return[t,n.has(t)&&Number.isInteger(r)&&r>=e&&r<=i?r:s]}))}function gc(n,t){for(let[e,[,,,i]]of Object.entries(Os))n[e]=t[e]??i;return n.armSpan=n.height+n.spanDelta,n}function mf(n){return!!n.clean&&(n.stance!==Ar(n.serveKind)||n.height!==180||n.spanDelta!==0||uc.some(([t])=>(n.variation?.[t]??df[t])!==df[t]))}function Xo(n){return n.planted==="both"?n[n.striking]:n[n.planted||(n.striking==="right"?"left":"right")]}function gf(n){let t=n.entry,e=n.endState;if(!t||!e||!n.flight)return{};let i=180/Math.PI,s=(r,o)=>Math.atan2(o,r)*i;return{turn:s(t.vx*e.vx+t.vy*e.vy,t.vx*e.vy-t.vy*e.vx),pitch:s(Math.hypot(e.vx,e.vy),e.vz),lateral:n.flight.y,range:n.flight.range,peak:n.flight.apex,speed:Math.hypot(e.vx,e.vy,e.vz)}}var{abs:vf,PI:eg,max:qn,min:ng,hypot:Mf,acos:ig}=Math,sg=eg/180,rg=[1,0,0],jh=[0,0,1],xc=()=>[0,0,0],bf=[0,0,-9.81],be=(n,t,e=1)=>[n[0]+e*t[0],n[1]+e*t[1],n[2]+e*t[2]],ee=(n,t)=>be(n,t,-1),Zn=(n,t)=>[t*n[0],t*n[1],t*n[2]],rs=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Yn=([n,t,e],[i,s,r])=>[t*r-e*s,e*i-n*r,n*s-t*i],an=n=>Mf(...n),Be=n=>Zn(n,1/(an(n)||1)),_c=(n,t,e=.5)=>be(n,ee(t,n),e),xf=(n,t)=>ig(qn(-1,ng(1,rs(Be(n),Be(t)))))/sg,Kh=(n,t)=>{let e=be(n,t,-rs(n,t));return an(e)>1e-8?Be(e):Be(Yn(vf(t[2])<.88?jh:rg,t))},Jh=n=>Zn(n,.001),og=n=>[n.x,n.y,n.z],_f=n=>[n.vx,n.vy,n.vz],Sf=n=>n==="right"?"left":"right",wf={hand:[.00585,.7687,.5315,.368],fore:[.015,.45665,.26475,.1075],upper:[.0263,.5763,.273,.153],trunk:[.43015,.43185,.35375,.181],head:[.0681,.5935,.35675,.315],thigh:[.1447,.38535],shin:[.0457,.44375],foot:[.0133,.42145]},ag=Object.entries(wf).reduce((n,[t,e])=>n+e[0]*(["trunk","head"].includes(t)?1:2),0);function Zh(n,t){let e=n[n.striking],i=n[Sf(n.striking)],s=[];function r(o,a,c,l){let[h,u,f,m]=wf[o],g=h*t/ag,x=Jh(_c(a,c,u));if(!l){s.push({com:x,mass:g});return}let p=ee(c,a),d=Be(p),v=Kh(l,d),_=g*rs(p,p)*1e-6;s.push({com:x,mass:g,basis:[v,Yn(d,v),d],trans:_*f*f,long:_*m*m})}for(let o of[e,i]){let{wrist:a,hand:c,elbow:l,shoulder:h,radialAxis:u}=o;r("hand",a,_c(a,c,.52),o===e?n.palm.v:n.freePalm.v),r("fore",l,a,u),r("upper",h,l,ee(a,l))}r("trunk",n.neck,n.hip,n.chestFront),r("head",be(n.head,Be(ee(n.head,n.neck)),103*n.height/1800),n.neck,ee(n.nose,n.head));for(let o of[e,i])r("thigh",o.hip,o.knee),r("shin",o.knee,o.ankle),r("foot",o.heel,o.toe);return{parts:s,joints:[e.wrist,e.elbow,e.shoulder,n.hip].map(Jh)}}function yf(n,t,e){let i=Zn(ee(t.com,n.com),1/e);if(!n.basis)return{v:i};let s=Zn(n.basis.reduce((a,c,l)=>be(a,Yn(c,t.basis[l])),xc()),.5/e),r=Be(be(n.basis[2],t.basis[2])),o=be(Zn(s,n.trans),r,(n.long-n.trans)*rs(s,r));return{v:i,H:o}}var $h=["Wrist","Elbow","Shoulder","Trunk base"],cg=[1,2,3,8],Tf=()=>({force:xc(),moment:xc(),external:null});function lg(n,t,e,i,s){let r=i/s,o=$h.map(Tf),a=xc(),c=Zh(n(t-i/2-r/2),e),l=Zh(n(t-i/2+r/2),e),h=c.parts.map((u,f)=>yf(u,l.parts[f],r));for(let u=0;u<s;u++){let f=Zh(n(t-i/2+(u+1.5)*r),e),m=l.parts.map((g,x)=>yf(g,f.parts[x],r));for(let[g,{com:x,mass:p}]of l.parts.entries()){let d=Zn(be(ee(m[g].v,h[g].v),bf,-r),p);for(let _=0;_<3;_++)a[_]+=d[_];if(g>=8)continue;let v=ee(m[g].H,h[g].H);for(let _=0;_<o.length;_++){if(g>=cg[_])continue;let y=o[_],b=l.joints[_];y.force=be(y.force,d),y.moment=be(be(y.moment,v),Yn(ee(x,b),d))}}l=f,h=m}return{structures:o,ground:a}}function hg(n,t,e,i){let s=(t.frames??[]).filter(h=>h.time>=e.time&&h.time<=i.time),r=$h.map(Tf),o=null,a=t.stats?.[0]?.time??(e.time+i.time)/2,c=s.some(h=>h.reaction),l=(h,u,f,m)=>{c&&(o===null||an(u)>o)&&(a=h.time,o=an(u));let g=n(h.time),x=g[g.striking],p=[x.wrist,x.elbow,x.shoulder,g.hip];for(let[d,v]of r.entries()){let _=be(f,Yn(ee(og(h),Jh(p[d])),u));v.force=be(v.force,u,m),v.moment=be(v.moment,_,m),c&&(v.external=qn(v.external??0,an(_)))}};if(c)for(let[h,u]of s.entries()){if(!u.reaction)continue;let f=((s[h+1]?.time??i.time)-(s[h-1]?.time??e.time))*.5;l(u,u.reaction.slice(0,3),u.reaction.slice(3),f)}else{let h=t.stats?.[0],u=Zn(be(ee(_f(e),_f(i)),bf,i.time-e.time),t.mass),f=Zn([h?.rollImpulse??0,h?.delta??0,h?.sideImpulse??0],-1);l({x:(e.x+i.x)/2,y:(e.y+i.y)/2,z:(e.z+i.z)/2,time:(e.time+i.time)/2},u,f,1)}return{peak:a,force:o,rows:r,detailed:c}}function Cr(n,t){let e=n.height/1800,i=[];function s(I,L,O,T,N=e,V=e,U=e){return(X,k,J)=>be(be(be(I,L,X*N),O,k*V),T,J*U)}function r(I,L,O,T){let N=Be(ee(L,I)),V=Kh(O,N);return s(I,V,Yn(N,V),N,e,e,an(ee(L,I))/T)}function o(I,L,O,T,...N){let V=0;for(let at=1;at<N.length;at++)V+=an(ee(N[at],N[at-1]));let U=I==="Hand"&&N.length>3?2:N.length-1,X=N[U],k=Be(ee(N[U-1],X)),J=Yn(ee(X,O),k),et=I==="Hand"?rs(J,Be(Yn(n.palm.w,n.palm.u))):null;i.push({name:L,group:I,role:T,length:V,arm:an(J),axisArm:et,path:N,direction:k})}let a=Be(ee(n.chest,n.hip)),c=n.chestFront,l=n.chestLeft,h=Be(_c(jh,a,.56)),u=Kh(ee(n.left.hip,n.right.hip),h),f=s(n.hip,c,l,a,e,an(ee(n.left.shoulder,n.right.shoulder))/400,an(ee(n.chest,n.hip))/490),m=s(n.hip,Yn(u,h),u,h,e,an(ee(n.left.hip,n.right.hip))/190),g=n.striking==="left"?1:-1,{shoulder:x,elbow:p,wrist:d,radialAxis:v}=n[n.striking],_=be(Be(ee(x,p)),Be(ee(d,p))),y=an(_)<.08?c:_,b=s(x,c,l,a),S=r(p,x,y,321),E=r(d,p,y,275);for(let I of[t,Sf(t)]){let L=I==="left"?1:-1,{hip:O,knee:T,ankle:N,toe:V,heel:U}=n[I],X=be(Be(ee(T,N)),Be(ee(T,O))),k=Be(ee(V,U)),J=an(X)<.15?k:X,et=Be(Yn(jh,k)),at=r(T,O,J,433),nt=r(N,T,J,414),Y=s(U,k,et,Yn(k,et),an(ee(V,U))/280),B=I==="left"?"Left leg":"Right leg";o(B,"Soleus and Achilles",N,"Plantar flexion",nt(-25,0,235),nt(-44,0,144),Y(19,0,43)),o(B,"Gastrocnemius",N,"Knee flexion and plantar flexion",at(-20,L*15,30),nt(-56,L*13,201),Y(19,0,43)),o(B,"Rectus femoris",T,"Knee extension and hip flexion",m(47,L*106,55),at(62,0,15),nt(25,0,350)),o(B,"Biceps femoris",T,"Knee flexion and hip extension",m(-45,L*81,-52),at(-60,L*26,100),nt(-2,L*26,365)),o(B,"Gluteus maximus",O,"Hip extension",m(-97,L*69,66),at(-27,L*28,348)),o(B,"Gluteus medius",O,"Lateral pelvic control",m(-8,L*131,109),at(-8,L*46,390)),o(B,"Tibialis anterior",N,"Lift forefoot",nt(25,L*14,289),nt(31,0,9),Y(151,-L*25,19)),o(B,"Adductor longus",O,"Draw thigh toward midline",m(47,L*23,-21),at(-13,-L*24,208)),o(B,"Iliacus",O,"Flex hip",m(52,L*96,97),m(37,L*74,-9),at(5,-L*22,381)),o(B,"Vastus lateralis",T,"Straighten knee",at(15,L*31,355),at(52,L*17,9),nt(25,0,350)),o("Ligament",B+" \xB7 anterior cruciate",T,"Resist anterior tibial motion",at(-12,L*12,16),nt(16,0,397)),o("Ligament",B+" \xB7 posterior cruciate",T,"Resist posterior tibial motion",at(10,-L*9,21),nt(-17,0,395))}let R=_c(n.hip,n.chest,.25);o("Trunk","External oblique",R,"Turn away from striking side",f(35,g*138,288),m(93,g*63,34)),o("Trunk","Opposite internal oblique",R,"Assist the same turn",m(61,-g*130,49),f(102,-g*54,255)),o("Trunk","Multifidus",R,"Segmental control",m(-70,g*46,65),f(-76,g*11,174)),o("Trunk","Erector spinae",R,"Control forward lean",m(-80,g*34,69),f(-82,g*48,356)),o("Shoulder","Pectoralis major",x,"Bring arm across chest",f(94,g*15,400),f(125,g*118,435),S(17,-g*9,251)),o("Shoulder","Latissimus dorsi",x,"Arm adduction and extension",f(-71,g*35,177),f(-94,g*148,321),S(0,-g*14,262)),o("Shoulder","Anterior deltoid",x,"Lift arm forward",f(57,g*115,456),b(29,g*14,0),S(12,g*21,174)),o("Scapula","Serratus anterior",x,"Slide scapula around ribs",f(71,g*122,287),f(-20,g*149,360),b(-72,-g*95,-95)),o("Scapula","Lower trapezius",x,"Support upward scapular rotation",f(-67,0,207),b(-61,-g*103,-8)),o("Cuff","Supraspinatus",x,"Assist elevation and centering",b(-70,-g*92,14),b(-50,-g*18,31),S(6,g*16,304)),o("Cuff","Infraspinatus",x,"External rotation",b(-77,-g*97,-46),S(-20,g*19,307)),o("Cuff","Teres minor",x,"External rotation",b(-62,-g*56,-52),S(-18,g*20,292)),o("Cuff","Subscapularis",x,"Internal rotation",b(-28,-g*109,-44),S(21,-g*7,311)),o("Arm","Long head of triceps",p,"Elbow extension",b(-20,-g*12,-22),S(-52,0,143),E(-24,-g*8,258)),o("Arm","Long head of biceps",p,"Elbow flexion and supination",b(14,-g*20,9),S(46,-g*13,160),E(16,g*11,227));let w=be(d,v,14*e);o("Arm","Brachioradialis",p,"Control elbow flexion",S(8,g*21,66),E(31,g*33,182),w),o("Arm","Pronator teres",p,"Rotate radius over ulna",S(5,-g*22,6),be(E(17,0,119),v,17*e)),o("Arm","Supinator",p,"Rotate palm outward",S(4,g*25,6),be(E(-11,0,198),v,14*e));let M=I=>be(d,n.palm.w,I*e),C=s(Zn(n.palm.center,1e3),n.palm.u,n.palm.v,n.palm.w,1,1,1);o("Hand","Wrist flexor line",d,"Palmward bend",S(8,-g*29,8),M(-15),C(0,20,2)),o("Hand","Wrist extensor line",d,"Back-of-hand bend",S(7,g*29,29),M(14),C(0,15,37));for(let I of["index","middle","ring","little"]){let O=(n.palm.bones??In).filter(T=>T.part===I&&[0,3,6,8].includes(T.station)).map(T=>{let N=T.r*.86;return C(T.x-N*(T.m?.[2]??0),T.y-N*(T.m?.[5]??0),T.z-N*(T.m?.[8]??1))});if(O.length===4){let T=I[0].toUpperCase()+I.slice(1)+" flexor";o("Hand",T,d,"Close finger around ball",E(19,0,169),M(-12),C(-10,0,1),...O)}}return o("Ligament","Anterior longitudinal",R,"Limit extension",m(-16,0,58),f(-47,0,230),f(-31,0,465)),o("Ligament","Supraspinous",R,"Limit flexion",m(-79,0,69),f(-107,0,251),f(-91,0,465)),o("Ligament","Inferior glenohumeral",x,"Support shoulder capsule",b(-3,-g*21,-17),S(-3,-g*21,281)),o("Ligament","Ulnar collateral",p,"Limit valgus motion",S(3,-g*34,9),E(8,-g*22,235)),i}var ug=[10,55,130,350];function dg(n,t,e,i,s){let r=0,o=0,a=0,c=0,l=0,h=["Pelvis","Thorax","Upper arm","Forearm","Hand"].map(g=>({name:g,ms:0,speed:0})),u=g=>{let x=g[g.striking];return[ee(g.left.hip,g.right.hip),g.chestLeft,ee(x.elbow,x.shoulder),ee(x.wrist,x.elbow),ee(x.hand,x.wrist)]},f;for(let g=-200;g<=qn(25,Math.ceil((e.time-t.time)*1e3));g+=5){let x=n(t.time+g*.001),p=x[x.striking],d=u(x);g<=0&&(c=qn(c,x[i].kneeAngle)),r=qn(r,vf(x.rotation-x.pelvicRotation)),a=qn(a,xf(ee(x.hip,x.chest),d[2])),g>=0&&t.time+g*.001<=e.time&&(o=qn(o,x.wristBend),l=qn(l,x.reachError,x.left.legError,x.right.legError)),f&&g-2.5<=(e.time-t.time)*1e3&&d.forEach((v,_)=>{let y=xf(v,f[_])/.005;y>h[_].speed&&Object.assign(h[_],{ms:g-2.5,speed:y})}),f=d}for(let g of[n(e.time),n((t.time+e.time)/2)])o=qn(o,g.wristBend),l=qn(l,g.reachError,g.left.legError,g.right.legError);let m=[["Wrist bend",o,65],["Torso turn",r,50],["Arm elevation",a,160]].map(([g,x,p])=>({name:g,angle:x,reference:p*s,ratio:x/(p*s)})).sort((g,x)=>x.ratio-g.ratio);return{timing:h,kneeDeg:c,wristDeg:o,turnDeg:r,elevation:a,reachMm:l,range:m[0].ratio,ranges:m}}function Ef(n,t,e,i={}){let{mass:s=75,flex:r=1,strength:o=1}=i,a=i.steps??20;if(!Number.isInteger(a)||a<4||a>400)throw RangeError("Use 4 to 400 integration steps.");if(![s,r,o].every(et=>Number.isFinite(et)&&et>0))throw RangeError("Use positive body inputs.");let c=t?.strikeStart,l=t?.handExit,h=[];if(!c||!l||!(l.time>c.time))return{valid:!1,joints:[],paths:[],timing:[],force:null,range:null,demand:null,warnings:["A complete hand contact is required to calculate loads."]};let u=new Map,f=et=>(u.has(et)||u.set(et,e.at(et)),u.get(et)),{peak:m,force:g,rows:x,detailed:p}=hg(f,t,c,l),d=f(m),v=d.planted??(d.left.toe[0]>d.right.toe[0]?"left":"right"),_=v==="both"?d.striking:v,y=l.time-c.time,b=qn(.05,y+.005),S=(c.time+l.time)/2,{structures:E,ground:R}=lg(f,S,s,b,a),w=dg(f,c,l,_,r),M=Cr(d,_),C=Cr(f(c.time-.12),_),I=Cr(f(m-.0025),_),L=Cr(f(m+.0025),_);M.forEach((et,at)=>{et.change=et.length-C[at].length,et.rate=(L[at].length-I[at].length)/.005});let O=E.map((et,at)=>{let nt=Zn(ee(et.force,x[at].force),1/b),Y=Zn(ee(et.moment,x[at].moment),1/b),B=an(Y),H=ug[at]*o;return{name:$h[at],force:an(nt),moment:B,external:x[at].external,ratio:B/H,reference:H,forceVector:nt,momentVector:Y}});O[0].flexion=rs(O[0].momentVector,Be(Yn(d.palm.w,d.palm.u)));let T=O.at(-1),N=Be(ee(d.chest,d.hip)),V=rs(T.forceVector,N),U={axial:V,shear:an(be(T.forceVector,N,-V)),twist:rs(T.momentVector,N)},X=Zn(ee(R,x[0].force),1/b);w.reachMm>2&&h.push("The rig cannot reach this stroke. The ball still follows the requested hand path."),p||h.push("No contact force trace. Using the change in ball momentum."),w.range>1&&h.push("This motion exceeds the selected range reference.");let k=Mf(X[0],X[1]),J=X[2]>0?k/X[2]:null;return J>1&&h.push("This pose needs more horizontal than vertical ground force. Check foot grip and braking."),X[2]<0&&h.push("The prescribed motion would require a downward ground reaction."),{...w,valid:w.reachMm<=2&&X[2]>=0,force:g,detailed:p,peakMs:(m-c.time)*1e3,contactMs:y*1e3,windowMs:b*1e3,joints:O,paths:M,spine:U,warnings:h,demand:qn(...O.map(et=>et.ratio)),ground:{vertical:X[2],horizontal:k,traction:J,bw:X[2]/(s*9.81),lead:v,leg:_,vector:X},impulse:x[0].force}}var ni=n=>document.getElementById(n),Le=(n,t=0)=>Number.isFinite(n)?n.toFixed(t):"\u2014",yc=(n,t=0)=>(n>0?"+":"")+Le(n,t);function fg(n,t,e,i,s,r,o){let a=document.createElement("label");a.className="slider bioRange",a.innerHTML="<span>"+e+'<output id="number-'+t+'" for="'+t+'"></output></span><input type="range" id="'+t+'" min="'+i+'" max="'+s+'" step="1">',ni(n).append(a);let c=ni(t);c.oninput=()=>ni("number-"+t).textContent=c.value+r,c.onchange=()=>o(t,+c.value)}function Cf(n,t=!0){let e=Object.entries(Os).filter(([i])=>t||i!=="height");for(let[i,[s,r,o,,a]]of e)fg("bodyInputs",i,s,r,o,a,n);return ni("stance").replaceChildren(...Object.entries(mc).map(([i,s])=>new Option(s,i))),ni("stance").onchange=()=>n("stance",ni("stance").value),i=>{for(let[r,[,,,o]]of e)ni(r).value=i[r]??o,ni(r).oninput();let s=i.serve==="dooley"||i.style==="roll"||i.serveKind==="dooley";ni("stance").disabled=s,ni("stance").value=s?"same":i.stance||"classic"}}function Af(n,t){return'<div class="bioTable"><table><thead><tr>'+n.map(e=>'<th scope="col">'+e+"</th>").join("")+"</tr></thead><tbody>"+t.map(([e,...i])=>'<tr><th scope="row">'+e+"</th>"+i.map(s=>"<td>"+s+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>"}var vi=n=>Le(n)+"\xB0",pg={cut:"The upper palm meets the ball first. The hand sweeps up and across, rolling the contact toward the index and middle fingers.",reverse:"The elbow takes a lower path. The palm turns the other way and the ring and little fingers finish the reverse brush.",dooley:"The hitting side steps forward. The trunk bends toward that hip and the hand wraps up the side of the ball. Compare the landing with the incoming angle.",drop:"The toss stays familiar. A shorter forward stroke and less sideways sweep let the ball fall sooner.",push:"The forearm carries the palm through the center of the ball. Less tangential motion keeps the spin down."};function Rf(n,t,e,i,s){let r=ni("bodyReport"),o=new Set(Array.from(r.querySelectorAll("details[open]"),M=>M.dataset.section));r.replaceChildren();let a=(M,C)=>{let I=document.createElement("details");return I.open=o.has(M),I.dataset.section=M,I.innerHTML="<summary>"+M+"</summary>"+C,r.append(I),I},c=e.at(t.strikeStart.time),l=c[c.striking],h=Ef(n,t,e,ff(n)),u=gf(t);if(!h.joints.length){r.textContent=h.warnings.join(" ");return}let f=Wo(n,t),m=c.planted==="both"?"Both feet set":(c.planted==="right"?"Right":"Left")+" foot forward",g=[...new Set([...f.warnings,...h.warnings])];h.demand>1&&g.push("The estimated joint moment exceeds the selected reference."),(t.stats[2].peak||t.stats[3].peak)&&g.push("This shot reaches the frame or lip. Try the net target for a serve comparison."),r.innerHTML='<p class="bioTitle">'+m+" \xB7 "+c.striking+" hand</p><p>"+(pg[n.serveKind]||"Track the striking shoulder from preparation to follow-through.")+'</p><div class="bioStages"></div><p class="bioStep"></p>'+(g.length?'<p class="bioWarning"></p>':""),g.length&&(r.querySelector(".bioWarning").textContent=g.join(" "));let x=t.strikeStart.time+h.peakMs*.001,p=[["Load",t.strikeStart.time-.12,"The support ankle, knee and hip share the bend. The soleus controls the shin while the quadriceps and gluteals help control the descent."],["Turn",t.strikeStart.time-.048,"The pelvis turns under the ribs. The obliques transmit the turn while the back extensors control forward lean. Watch the shoulder blade travel with the arm."],["Brush",x,"The rotator cuff helps center the shoulder as the forearm rotates. The palm angle sets the direction of the push. Sliding and sticking at the pads change spin."],["Finish",t.handExit.time+.105,"After release the hand cannot add any more spin. Watch the trunk and elbow absorb the motion as the arm crosses or folds."]];function d(M,C){let[,I,L]=p[M],O=e.at(I);r.querySelectorAll(".bioStages button").forEach((T,N)=>T.setAttribute("aria-pressed",String(M===N))),r.querySelector(".bioStep").textContent=L+" Knee "+vi(Xo(O).kneeAngle)+" \xB7 elbow "+vi(O[O.striking].elbowAngle)+" \xB7 wrist "+vi(O.wristBend)+".",C&&i(I)}p.forEach(([M],C)=>{let I=document.createElement("button");I.textContent=M,I.onclick=()=>d(C,!0),r.querySelector(".bioStages").append(I)}),d(2,!1),a("From the feet to the fingers","<p>At first contact the trunk leans "+vi(c.lean)+" forward and "+vi(Math.abs(c.bank))+" sideways. The elbow bends "+vi(l.elbowAngle)+". The palm faces "+vi(Math.abs(t.q.yaw))+" across the court and "+vi(Math.abs(t.q.pitch))+(t.q.pitch<0?" up":" down")+".</p><p>Largest pelvis-to-ribs turn "+vi(h.turnDeg)+" \xB7 maximum wrist bend during contact "+vi(h.wristDeg)+".</p>"+Af(["Segment","Peak rate","From touch"],h.timing.map(M=>[M.name,Le(M.speed)+"\xB0/s",yc(M.ms,1)+" ms"]))+"<p>Rates follow each segment\u2019s direction. They omit rotation around its own axis. Negative times come before first touch. Fast changes near the contact animation can exaggerate these estimates.</p>"+(t.flight&&t.entry?"<p>The ball leaves the set "+Le(u.pitch,1)+"\xB0 above horizontal. Its heading changes "+yc(u.turn,1)+"\xB0 from entry. It lands "+Le(Math.abs(u.lateral),2)+" m "+(u.lateral<0?"right":"left")+" of the centerline from the server\u2019s view.</p>":"")),a("Joint forces, ground and spine","<p>Ball on hand peaked at "+Le(h.force)+" N over a "+Le(h.contactMs,1)+" ms contact. The table shows net joint reactions and moments averaged as vectors over "+Le(h.windowMs)+" ms. These estimates include the moving segments and the ball.</p>"+Af(["Joint","Net force","Net moment"],h.joints.map(M=>[M.name,Le(M.force)+" N",Le(M.moment,1)+" N\xB7m"]))+"<p>Combined ground reaction for both feet is "+Le(h.ground.vertical)+" N upward and "+Le(h.ground.horizontal)+" N horizontally. The implied horizontal-to-vertical ratio is "+(h.ground.vertical>0?Le(h.ground.horizontal/h.ground.vertical,2):"unresolved")+". Large ratios can indicate unrealistic braking or slip.</p><p>At the trunk base, the net axial component is "+Le(Math.abs(h.spine.axial))+" N, shear "+Le(h.spine.shear)+" N and twist "+Le(Math.abs(h.spine.twist),1)+" N\xB7m. The discs, facet joints, ligaments and co-contracting muscles share that load. Individual disc pressures remain unknown.</p><p>Estimated motion demand is "+Le(h.range*100)+"% of your range reference. The largest moment uses "+Le(h.demand*100)+"% of the selected reference. These ratios help compare poses only.</p>");let v=a("Muscle paths and stabilizers",'<p>Choose a region and tap a path to trace it on the player. Arrows point inward along the line of pull. Scrub to see the length change. The figures below show how each path lengthens (+) or shortens (\u2212) from 120 ms before touch to peak contact. A lengthening muscle can still be active. Tendons and ligaments are included as geometric paths.</p><select aria-label="Region"></select><div class="pathReport"></div>'),_=v.querySelector("select"),y=[...new Set(h.paths.map(M=>M.group))];_.replaceChildren(...y.map(M=>new Option(M,M))),_.value=y.includes("Hand")?"Hand":y[0],_.onchange=()=>{v.querySelector(".pathReport").innerHTML=h.paths.filter(C=>C.group===_.value).map(C=>'<button type="button" class="pathLink"><strong>'+C.name+" \u2197</strong> \xB7 "+C.role+"<br>"+Le(C.length)+" mm path \xB7 "+yc(C.change,1)+" mm change \xB7 "+yc(C.rate)+" mm/s</button>").join("")+"<p>Anchor-to-anchor geometry cannot measure fiber tension, tendon strain or ligament forces.</p>";let M=h.paths.filter(C=>C.group===_.value);v.querySelectorAll("button.pathLink").forEach((C,I)=>C.onclick=()=>{i(x),s(M[I])})},_.onchange();let b=h.joints[0].flexion,S=h.paths.filter(M=>M.axisArm!=null&&M.name.startsWith("Wrist")),E=S.find(M=>M.axisArm*b>0),R=S.find(M=>M.axisArm*b<0);if(E&&R&&Math.min(Math.abs(E.axisArm),Math.abs(R.axisArm))>1){let M=a("Why internal forces vary","<p>Two illustrative wrist tendons balance the same "+Le(Math.abs(b),2)+' N\xB7m net moment. Move the opposing force to see how much the other side must pull, even with the same shot.</p><label>Opposing pull <input aria-label="Opposing pull in newtons" type="range" min="0" max="120" step="5" value="25"></label><label>Assumed muscle cross-section <input aria-label="Muscle cross-section in square centimeters" type="range" min="3" max="20" value="10"></label><p class="example"></p><p>This example keeps the lever arms fixed at contact. Muscle size changes the average force per unit area in this example. The video cannot identify either tendon force or a player\u2019s strength.</p>'),[C,I]=M.querySelectorAll("input");C.oninput=I.oninput=()=>{let L=(Math.abs(b)*1e3+C.value*Math.abs(R.axisArm))/Math.abs(E.axisArm);M.querySelector(".example").textContent=R.name+" "+C.value+" N \xB7 "+E.name+" "+Le(L)+" N. Across "+I.value+" cm\xB2, that is "+Le(L/I.value,1)+" N/cm\xB2."},C.oninput()}let w=document.createElement("p");w.innerHTML='Estimates from an animated rig. These values cannot establish injury risk or individual muscle forces. <a href="https://github.com/GraysonWills/roundnet-rim-lab/blob/main/LOADS.md">Methods and limits \u2197</a>',r.append(w)}var Ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cp=0,Bu=1,lp=2;var zu=1,hp=2,wi=3,ai=0,cn=1,De=2,Wi=0,Gs=1,ku=2,Vu=3,Hu=4,up=5,ps=100,dp=101,fp=102,pp=103,mp=104,gp=200,xp=201,_p=202,yp=203,Xc=204,qc=205,vp=206,Mp=207,bp=208,Sp=209,wp=210,Tp=211,Ep=212,Ap=213,Cp=214,vl=0,Ml=1,bl=2,Ws=3,Sl=4,wl=5,Tl=6,El=7,Gu=0,Rp=1,Pp=2,Xi=0,Ip=1,Lp=2,Dp=3,Up=4,Np=5,Fp=6,Op=7;var Wu=300,$s=301,Qs=302,Al=303,Cl=304,Ia=306,Xr=1e3,fs=1001,Yc=1002,En=1003,Bp=1004;var La=1005;var ci=1006,Rl=1007;var Ss=1008;var ui=1009,Xu=1010,qu=1011,uo=1012,Pl=1013,ws=1014,di=1015,fo=1016,Il=1017,Ll=1018,po=1020,Yu=35902,Zu=35899,ju=1021,Ku=1022,Kn=1023,qr=1026,mo=1027,Dl=1028,Ul=1029,Ju=1030,Nl=1031;var Fl=1033,Da=33776,Ua=33777,Na=33778,Fa=33779,Ol=35840,Bl=35841,zl=35842,kl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,jl=37813,Kl=37814,Jl=37815,$l=37816,Ql=37817,th=37818,eh=37819,nh=37820,ih=37821,sh=36492,rh=36494,oh=36495,ah=36283,ch=36284,lh=36285,hh=36286;var sa=2300,Zc=2301,Wc=2302,Tu=2400,Eu=2401,Au=2402;var zp=3200,kp=3201;var $u=0,Vp=1,qi="",yn="srgb",Xs="srgb-linear",ra="linear",pe="srgb";var Hs=7680;var Cu=519,Hp=512,Gp=513,Wp=514,Qu=515,Xp=516,qp=517,Yp=518,Zp=519,Ru=35044,uh=35048;var td="300 es",oi=2e3,oa=2001;var Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pf=1234567,ta=Math.PI/180,Yr=180/Math.PI;function tr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function ed(n,t){return(n%t+t)%t}function mg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function gg(n,t,e){return n!==t?(e-n)/(t-n):0}function ea(n,t,e){return(1-e)*n+e*t}function xg(n,t,e,i){return ea(n,t,1-Math.exp(-e*i))}function _g(n,t=1){return t-Math.abs(ed(n,t*2)-t)}function yg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function vg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bg(n,t){return n+Math.random()*(t-n)}function Sg(n){return n*(.5-Math.random())}function wg(n){n!==void 0&&(Pf=n);let t=Pf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tg(n){return n*ta}function Eg(n){return n*Yr}function Ag(n){return(n&n-1)===0&&n!==0}function Cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ln={DEG2RAD:ta,RAD2DEG:Yr,generateUUID:tr,clamp:Zt,euclideanModulo:ed,mapLinear:mg,inverseLerp:gg,lerp:ea,damp:xg,pingpong:_g,smoothstep:yg,smootherstep:vg,randInt:Mg,randFloat:bg,randFloatSpread:Sg,seededRandom:wg,degToRad:Tg,radToDeg:Eg,isPowerOfTwo:Ag,ceilPowerOfTwo:Cg,floorPowerOfTwo:Rg,setQuaternionFromProperEuler:Pg,normalize:_n,denormalize:Hr},yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==m||h!==g){let p=1-a,d=c*f+l*m+h*g+u*x,v=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,d*v);p=Math.sin(p*S)/b,a=Math.sin(a*S)/b}let y=a*v;if(c=c*p+f*y,l=l*p+m*y,h=h*p+g*y,u=u*p+x*y,p===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*m-l*f,t[e+1]=c*g+h*f+l*u-a*m,t[e+2]=l*g+h*m+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qh.copy(this).projectOnVector(t),this.sub(Qh)}reflect(t){return this.sub(Qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qh=new z,If=new An,Yt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],g=i[8],x=s[0],p=s[3],d=s[6],v=s[1],_=s[4],y=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*x+a*v+c*b,r[3]=o*p+a*_+c*S,r[6]=o*d+a*y+c*E,r[1]=l*x+h*v+u*b,r[4]=l*p+h*_+u*S,r[7]=l*d+h*y+u*E,r[2]=f*x+m*v+g*b,r[5]=f*p+m*_+g*S,r[8]=f*d+m*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,g=e*u+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tu.makeScale(t,e)),this}rotate(t){return this.premultiply(tu.makeRotation(-t)),this}translate(t,e){return this.premultiply(tu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tu=new Yt;function nd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jp(){let n=aa("canvas");return n.style.display="block",n}var Lf={};function Zr(n){n in Lf||(Lf[n]=!0,console.warn(n))}function Kp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Df=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ig(){let n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:t,whitePoint:i,transfer:ra,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var ae=Ig();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rr,jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rr===void 0&&(Rr=aa("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lg=0,jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eu(s[o].image)):r.push(eu(s[o]))}else r=eu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function eu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dg=0,nu=new z,vn=class n extends Mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fs,s=fs,r=ci,o=Ss,a=Kn,c=ui,l=n.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=tr(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Wu;vn.DEFAULT_ANISOTROPY=1;var Pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(m+1)/2,b=(d+1)/2,S=(h+f)/4,E=(u+x)/4,R=(g+p)/4;return _>y&&_>b?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=E/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=R/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=E/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends Mi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new vn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Kc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jc=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vc.copy(i.boundingBox)),vc.applyMatrix4(t.matrixWorld),this.union(vc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qo),Mc.subVectors(this.max,qo),Pr.subVectors(t.a,qo),Ir.subVectors(t.b,qo),Lr.subVectors(t.c,qo),os.subVectors(Ir,Pr),as.subVectors(Lr,Ir),Bs.subVectors(Pr,Lr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Bs.z,Bs.y,os.z,0,-os.x,as.z,0,-as.x,Bs.z,0,-Bs.x,-os.y,os.x,0,-as.y,as.x,0,-Bs.y,Bs.x,0];return!iu(e,Pr,Ir,Lr,Mc)||(e=[1,0,0,0,1,0,0,0,1],!iu(e,Pr,Ir,Lr,Mc))?!1:(bc.crossVectors(os,as),e=[bc.x,bc.y,bc.z],iu(e,Pr,Ir,Lr,Mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new z,new z,new z,new z,new z,new z,new z,new z],ii=new z,vc=new Fn,Pr=new z,Ir=new z,Lr=new z,os=new z,as=new z,Bs=new z,qo=new z,Mc=new z,bc=new z,zs=new z;function iu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zs.fromArray(n,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=t.dot(zs),l=e.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ug=new Fn,Yo=new z,su=new z,ki=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ug.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(su)),this.expandByPoint(Yo.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ni=new z,ru=new z,Sc=new z,cs=new z,ou=new z,wc=new z,au=new z,ms=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ru.copy(t).add(e).multiplyScalar(.5),Sc.copy(e).sub(t).normalize(),cs.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sc),a=cs.dot(this.direction),c=-cs.dot(Sc),l=cs.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ru).addScaledVector(Sc,f),m}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,s,r){ou.subVectors(e,t),wc.subVectors(i,t),au.crossVectors(ou,wc);let o=this.direction.dot(au),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,t);let c=a*this.direction.dot(wc.crossVectors(cs,wc));if(c<0)return null;let l=a*this.direction.dot(ou.cross(cs));if(l<0||c+l>o)return null;let h=-a*cs.dot(au);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,m,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,u,f,m,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ng,t,Fg)}lookAt(t,e,i){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ls.crossVectors(i,Un),ls.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ls.crossVectors(i,Un)),ls.normalize(),Tc.crossVectors(Un,ls),s[0]=ls.x,s[4]=Tc.x,s[8]=Un.x,s[1]=ls.y,s[5]=Tc.y,s[9]=Un.y,s[2]=ls.z,s[6]=Tc.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],v=i[3],_=i[7],y=i[11],b=i[15],S=s[0],E=s[4],R=s[8],w=s[12],M=s[1],C=s[5],I=s[9],L=s[13],O=s[2],T=s[6],N=s[10],V=s[14],U=s[3],X=s[7],k=s[11],J=s[15];return r[0]=o*S+a*M+c*O+l*U,r[4]=o*E+a*C+c*T+l*X,r[8]=o*R+a*I+c*N+l*k,r[12]=o*w+a*L+c*V+l*J,r[1]=h*S+u*M+f*O+m*U,r[5]=h*E+u*C+f*T+m*X,r[9]=h*R+u*I+f*N+m*k,r[13]=h*w+u*L+f*V+m*J,r[2]=g*S+x*M+p*O+d*U,r[6]=g*E+x*C+p*T+d*X,r[10]=g*R+x*I+p*N+d*k,r[14]=g*w+x*L+p*V+d*J,r[3]=v*S+_*M+y*O+b*U,r[7]=v*E+_*C+y*T+b*X,r[11]=v*R+_*I+y*N+b*k,r[15]=v*w+_*L+y*V+b*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],x=t[7],p=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*m-i*c*m)+x*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+e*l*u-e*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],x=t[13],p=t[14],d=t[15],v=u*p*l-x*f*l+x*c*m-a*p*m-u*c*d+a*f*d,_=g*f*l-h*p*l-g*c*m+o*p*m+h*c*d-o*f*d,y=h*x*l-g*u*l+g*a*m-o*x*m-h*a*d+o*u*d,b=g*u*c-h*x*c-g*a*f+o*x*f+h*a*p-o*u*p,S=e*v+i*_+s*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=v*E,t[1]=(x*f*r-u*p*r-x*s*m+i*p*m+u*s*d-i*f*d)*E,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*d+i*c*d)*E,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*m-i*c*m)*E,t[4]=_*E,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*d+e*f*d)*E,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*d-e*c*d)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*m+e*c*m)*E,t[8]=y*E,t[9]=(g*u*r-h*x*r-g*i*m+e*x*m+h*i*d-e*u*d)*E,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*d+e*a*d)*E,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*m-e*a*m)*E,t[12]=b*E,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*p+e*u*p)*E,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*E,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,g=r*u,x=o*h,p=o*u,d=a*u,v=c*l,_=c*h,y=c*u,b=i.x,S=i.y,E=i.z;return s[0]=(1-(x+d))*b,s[1]=(m+y)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(m-y)*S,s[5]=(1-(f+d))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+_)*E,s[9]=(p-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),a=Dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);let l=1/r,h=1/o,u=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=oi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),m=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===oi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=oi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),m=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===oi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===oa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Dr=new z,si=new le,Ng=new z(0,0,0),Fg=new z(1,1,1),ls=new z,Tc=new z,Un=new z,Nf=new le,Ff=new An,li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Og=0,Of=new z,Ur=new An,Fi=new le,Ec=new z,Zo=new z,Bg=new z,zg=new An,Bf=new z(1,0,0),zf=new z(0,1,0),kf=new z(0,0,1),Vf={type:"added"},kg={type:"removed"},Nr={type:"childadded",child:null},cu={type:"childremoved",child:null},Ge=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new li,i=new An,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Yt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(zf,t)}rotateZ(t){return this.rotateOnAxis(kf,t)}translateOnAxis(t,e){return Of.copy(t).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(zf,t)}translateZ(t){return this.translateOnAxis(kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ec.copy(t):Ec.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Zo,Ec,this.up):Fi.lookAt(Ec,Zo,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),cu.child=t,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,Bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new z(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new z,Oi=new z,lu=new z,Bi=new z,Fr=new z,Or=new z,Hf=new z,hu=new z,uu=new z,du=new z,fu=new Pe,pu=new Pe,mu=new Pe,ds=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Oi.subVectors(i,e),lu.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Oi),c=ri.dot(lu),l=Oi.dot(Oi),h=Oi.dot(lu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return fu.setScalar(0),pu.setScalar(0),mu.setScalar(0),fu.fromBufferAttribute(t,e),pu.fromBufferAttribute(t,i),mu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(pu,r.y),o.addScaledVector(mu,r.z),o}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Oi.subVectors(t,e),ri.cross(Oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ri.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,i),Or.subVectors(r,i),hu.subVectors(t,i);let c=Fr.dot(hu),l=Or.dot(hu);if(c<=0&&l<=0)return e.copy(i);uu.subVectors(t,s);let h=Fr.dot(uu),u=Or.dot(uu);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Fr,o);du.subVectors(t,r);let m=Fr.dot(du),g=Or.dot(du);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Or,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Hf.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Hf,a);let d=1/(p+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function gu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=ed(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gu(o,r,t+1/3),this.g=gu(o,r,t),this.b=gu(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=Jp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return ae.workingToColorSpace(mn.copy(this),t),Math.round(Zt(mn.r*255,0,255))*65536+Math.round(Zt(mn.g*255,0,255))*256+Math.round(Zt(mn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=yn){ae.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(Ac);let i=ea(hs.h,Ac.h,e),s=ea(hs.s,Ac.s,e),r=ea(hs.l,Ac.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Nt;Nt.NAMES=Jp;var Vg=0,Vi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Gs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xc&&(i.blendSrc=this.blendSrc),this.blendDst!==qc&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ie=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new z,Cc=new yt,Hg=0,Te=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cc.fromBufferAttribute(this,e),Cc.applyMatrix3(t),this.setXY(e,Cc.x,Cc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ru&&(t.usage=this.usage),t}};var la=class extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var kt=class extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gg=0,jn=new le,xu=new Ge,Br=new z,Nn=new Fn,jo=new Fn,Qe=new z,Qt=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?ha:la)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return xu.lookAt(t),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Nn.min,jo.min),Nn.expandByPoint(Qe),Qe.addVectors(Nn.max,jo.max),Nn.expandByPoint(Qe)):(Nn.expandByPoint(jo.min),Nn.expandByPoint(jo.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Qe.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(t,l),Qe.add(Br)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new z,c[R]=new z;let l=new z,h=new z,u=new z,f=new yt,m=new yt,g=new yt,x=new z,p=new z;function d(R,w,M){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),m.sub(f),g.sub(f);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[w].add(x),a[M].add(x),c[R].add(p),c[w].add(p),c[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,w=v.length;R<w;++R){let M=v[R],C=M.start,I=M.count;for(let L=C,O=C+I;L<O;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new z,y=new z,b=new z,S=new z;function E(R){b.fromBufferAttribute(s,R),S.copy(b);let w=a[R];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(S,w);let C=y.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,w=v.length;R<w;++R){let M=v[R],C=M.start,I=M.count;for(let L=C,O=C+I;L<O;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[m++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gf=new le,ks=new ms,Rc=new ki,Wf=new z,Pc=new z,Ic=new z,Lc=new z,_u=new z,Dc=new z,Xf=new z,Uc=new z,re=class extends Ge{constructor(t=new Qt,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_u.fromBufferAttribute(u,t),o?Dc.addScaledVector(_u,h):Dc.addScaledVector(_u.sub(e),h))}e.add(Dc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Rc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Rc,Wf)===null||ks.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Gf),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,b=_;y<b;y+=3){let S=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);s=Nc(this,d,t,i,l,h,u,S,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=Nc(this,o,t,i,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,b=_;y<b;y+=3){let S=y,E=y+1,R=y+2;s=Nc(this,d,t,i,l,h,u,S,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=p,_=p+1,y=p+2;s=Nc(this,o,t,i,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Wg(n,t,e,i,s,r,o,a){let c;if(t.side===cn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ai,a),c===null)return null;Uc.copy(a),Uc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Uc);return l<e.near||l>e.far?null:{distance:l,point:Uc.clone(),object:n}}function Nc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Pc),n.getVertexPosition(c,Ic),n.getVertexPosition(l,Lc);let h=Wg(n,t,e,i,Pc,Ic,Lc,Xf);if(h){let u=new z;ds.getBarycoord(Xf,Pc,Ic,Lc,u),s&&(h.uv=ds.getInterpolatedAttribute(s,a,c,l,u,new yt)),r&&(h.uv1=ds.getInterpolatedAttribute(r,a,c,l,u,new yt)),o&&(h.normal=ds.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};ds.getNormal(Pc,Ic,Lc,f.normal),h.face=f,h.barycoord=u}return h}var gs=class n extends Qt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(x,p,d,v,_,y,b,S,E,R,w){let M=y/E,C=b/R,I=y/2,L=b/2,O=S/2,T=E+1,N=R+1,V=0,U=0,X=new z;for(let k=0;k<N;k++){let J=k*C-L;for(let et=0;et<T;et++){let at=et*M-I;X[x]=at*v,X[p]=J*_,X[d]=O,l.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[d]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(et/E),u.push(1-k/R),V+=1}}for(let k=0;k<R;k++)for(let J=0;J<E;J++){let et=f+J+T*k,at=f+J+T*(k+1),nt=f+(J+1)+T*(k+1),Y=f+(J+1)+T*k;c.push(et,at,Y),c.push(at,nt,Y),U+=6}a.addGroup(m,U,w),m+=U,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function Xg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function id(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var $p={clone:er,merge:gn},qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Xg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ua=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new z,qf=new yt,Yf=new yt,wn=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,qf,Yf),e.subVectors(Yf,qf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zr=-90,kr=1,$c=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(zr,kr,t,e);s.layers=this.layers,this.add(s);let r=new wn(zr,kr,t,e);r.layers=this.layers,this.add(r);let o=new wn(zr,kr,t,e);o.layers=this.layers,this.add(o);let a=new wn(zr,kr,t,e);a.layers=this.layers,this.add(a);let c=new wn(zr,kr,t,e);c.layers=this.layers,this.add(c);let l=new wn(zr,kr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},da=class extends vn{constructor(t=[],e=$s,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Wi});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===Ss&&(e.minFilter=ci),new $c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},we=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zg={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new we;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var $r=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var tl=class extends vn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=En,h=En,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends Te{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vr=new le,Zf=new le,Fc=[],jf=new Fn,jg=new le,Ko=new re,Jo=new ki,fa=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vr),jf.copy(t.boundingBox).applyMatrix4(Vr),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vr),Jo.copy(t.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Zf.multiplyMatrices(i,Vr),Ko.matrixWorld=Zf,Ko.raycast(t,Fc);for(let o=0,a=Fc.length;o<a;o++){let c=Fc[o];c.instanceId=r,c.object=this,e.push(c)}Fc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new tl(new Float32Array(s*this.count),s,this.count,Dl,di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yu=new z,Kg=new z,Jg=new Yt,Tn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yu.subVectors(i,e).cross(Kg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(yu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jg.getNormalMatrix(t),s=this.coplanarPoint(yu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new ki,$g=new yt(.5,.5),Oc=new z,to=class{constructor(t=new Tn,e=new Tn,i=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],m=r[7],g=r[8],x=r[9],p=r[10],d=r[11],v=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,m-h,d-g,b-v).normalize(),s[1].setComponents(l+o,m+h,d+g,b+v).normalize(),s[2].setComponents(l+a,m+u,d+x,b+_).normalize(),s[3].setComponents(l-a,m-u,d-x,b-_).normalize(),i)s[4].setComponents(c,f,p,y).normalize(),s[5].setComponents(l-c,m-f,d-p,b-y).normalize();else if(s[4].setComponents(l-c,m-f,d-p,b-y).normalize(),e===oi)s[5].setComponents(l+c,m+f,d+p,b+y).normalize();else if(e===oa)s[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=$g.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oc.x=s.normal.x>0?t.max.x:t.min.x,Oc.y=s.normal.y>0?t.max.y:t.min.y,Oc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xs=class extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},el=new z,nl=new z,Kf=new le,$o=new ms,Bc=new ki,vu=new z,Jf=new z,eo=class extends Ge{constructor(t=new Qt,e=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)el.fromBufferAttribute(e,s-1),nl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=el.distanceTo(nl);t.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,t.ray.intersectsSphere(Bc)===!1)return;Kf.copy(s).invert(),$o.copy(t.ray).applyMatrix4(Kf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=l){let d=h.getX(x),v=h.getX(x+1),_=zc(this,t,$o,c,d,v,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(m),d=zc(this,t,$o,c,x,p,g-1);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=l){let d=zc(this,t,$o,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=zc(this,t,$o,c,g-1,m,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(el.fromBufferAttribute(a,s),nl.fromBufferAttribute(a,r),e.distanceSqToSegment(el,nl,vu,Jf)>i)return;vu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(vu);if(!(l<t.near||l>t.far))return{distance:l,point:Jf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var $f=new z,Qf=new z,il=class extends eo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)$f.fromBufferAttribute(e,s),Qf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$f.distanceTo(Qf);t.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qs=class extends vn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pa=class extends vn{constructor(t,e,i=ws,s,r,o,a=En,c=En,l,h=qr,u=1){if(h!==qr&&h!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ma=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ys=class n extends Qt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let m=i+u/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Si=class n extends Qt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,x=[],p=i/2,d=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(m,2));function v(){let y=new z,b=new z,S=0,E=(e-t)/i;for(let R=0;R<=r;R++){let w=[],M=R/r,C=M*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,O=L*c+a,T=Math.sin(O),N=Math.cos(O);b.x=C*T,b.y=-M*i+p,b.z=C*N,u.push(b.x,b.y,b.z),y.set(T,E,N).normalize(),f.push(y.x,y.y,y.z),m.push(L,1-M),w.push(g++)}x.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let M=x[w][R],C=x[w+1][R],I=x[w+1][R+1],L=x[w][R+1];(t>0||w!==0)&&(h.push(M,C,L),S+=3),(e>0||w!==r-1)&&(h.push(C,I,L),S+=3)}l.addGroup(d,S,0),d+=S}function _(y){let b=g,S=new yt,E=new z,R=0,w=y===!0?t:e,M=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let O=I/s*c+a,T=Math.cos(O),N=Math.sin(O);E.x=w*N,E.y=p*M,E.z=w*T,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=T*.5+.5,S.y=N*.5*M+.5,m.push(S.x,S.y),g++}for(let I=0;I<s;I++){let L=b+I,O=C+I;y===!0?h.push(O,O+1,L):h.push(O+1,O,L),R+=3}l.addGroup(d,R,y===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},no=class n extends Si{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new le;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Zt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},io=class extends Bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*u+this.aX,l=f*u+m*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends io{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var kc=new z,Mu=new sd,bu=new sd,Su=new sd,Hi=class extends Bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(kc.subVectors(s[0],s[1]).add(s[0]),l=kc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Mu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),bu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),Su.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),bu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Su.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Mu.calc(c),bu.calc(c),Su.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Qg(n,t){let e=1-n;return e*e*t}function t1(n,t){return 2*(1-n)*n*t}function e1(n,t){return n*n*t}function na(n,t,e,i){return Qg(n,t)+t1(n,e)+e1(n,i)}function n1(n,t){let e=1-n;return e*e*e*t}function i1(n,t){let e=1-n;return 3*e*e*n*t}function s1(n,t){return 3*(1-n)*n*n*t}function r1(n,t){return n*n*n*t}function ia(n,t,e,i,s){return n1(n,t)+i1(n,e)+s1(n,i)+r1(n,s)}var ga=class extends Bn{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends Bn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Bn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends Bn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Bn{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Bn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(tp(a,c.x,l.x,h.x,u.x),tp(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:Hi,CubicBezierCurve:ga,CubicBezierCurve3:rl,EllipseCurve:io,LineCurve:xa,LineCurve3:ol,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ya,SplineCurve:va}),al=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Pu[s.type]().fromJSON(s))}return this}},Zs=class extends al{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xa(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new _a(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ga(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new va(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new io(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},so=class extends Zs{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Zs().fromJSON(s))}return this}};function o1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Qp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=u1(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let m=n[f],g=n[f+1];m<a&&(a=m),g<c&&(c=g),m>h&&(h=m),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ma(r,o,e,a,c,l,0),o}function Qp(n,t,e,i,s){let r;if(s===b1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ep(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ep(o/i|0,n[o],n[o+1],r);return r&&ro(r,r.next)&&(Sa(r),r=r.next),r}function js(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ro(e,e.next)||Re(e.prev,e,e.next)===0)){if(Sa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ma(n,t,e,i,s,r,o){if(!n)return;!o&&r&&g1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?c1(n,i,s,r):a1(n)){t.push(c.i,n.i,l.i),Sa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=l1(js(n),t),Ma(n,t,e,i,s,r,2)):o===2&&h1(n,t,e,i,s,r):Ma(js(n),t,e,i,s,r,1);break}}}function a1(n){let t=n.prev,e=n,i=n.next;if(Re(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),m=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&Qo(s,a,r,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function c1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Re(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,m=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),p=Math.max(h,u,f),d=Iu(m,g,t,e,i),v=Iu(x,p,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=d&&y&&y.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Qo(a,h,c,u,l,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Qo(a,h,c,u,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=d;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Qo(a,h,c,u,l,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Qo(a,h,c,u,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function l1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ro(i,s)&&em(i,e,e.next,s)&&ba(i,s)&&ba(s,i)&&(t.push(i.i,e.i,s.i),Sa(e),Sa(e.next),e=n=s),e=e.next}while(e!==n);return js(e)}function h1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y1(o,a)){let c=nm(o,a);o=js(o,o.next),c=js(c,c.next),Ma(o,t,e,i,s,r,0),Ma(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function u1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Qp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(_1(l))}s.sort(d1);for(let r=0;r<s.length;r++)e=f1(s[r],e);return e}function d1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function f1(n,t){let e=p1(n,t);if(!e)return t;let i=nm(e,n);return js(i,i.next),js(e,e.next)}function p1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ro(n,e))return e;do{if(ro(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&tm(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ba(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&m1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function m1(n,t){return Re(n.prev,n,t.prev)<0&&Re(t.next,n,n.next)<0}function g1(n,t,e,i){let s=n;do s.z===0&&(s.z=Iu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,x1(s)}function x1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Iu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function _1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function tm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Qo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&tm(n,t,e,i,s,r,o,a)}function y1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!v1(n,t)&&(ba(n,t)&&ba(t,n)&&M1(n,t)&&(Re(n.prev,n,t.prev)||Re(n,t.prev,t))||ro(n,t)&&Re(n.prev,n,n.next)>0&&Re(t.prev,t,t.next)>0)}function Re(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ro(n,t){return n.x===t.x&&n.y===t.y}function em(n,t,e,i){let s=Hc(Re(n,t,e)),r=Hc(Re(n,t,i)),o=Hc(Re(e,i,n)),a=Hc(Re(e,i,t));return!!(s!==r&&o!==a||s===0&&Vc(n,e,t)||r===0&&Vc(n,i,t)||o===0&&Vc(e,n,i)||a===0&&Vc(e,t,i))}function Vc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Hc(n){return n>0?1:n<0?-1:0}function v1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&em(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ba(n,t){return Re(n.prev,n,n.next)<0?Re(n,t,n.next)>=0&&Re(n,n.prev,t)>=0:Re(n,t,n.prev)<0||Re(n,n.next,t)<0}function M1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function nm(n,t){let e=Lu(n.i,n.x,n.y),i=Lu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ep(n,t,e,i){let s=Lu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Du=class{static triangulate(t,e,i=2){return o1(t,e,i)}},Wr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];np(t),ip(i,t);let o=t.length;e.forEach(np);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ip(i,e[c]);let a=Du.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function np(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ip(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var wa=class n extends Qt{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new z,f=new yt,m=new z,g=new z,x=new z,p=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,m.x=d*1,m.y=-p,m.z=d*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*s,y=Math.sin(_),b=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let E=c[3*S+0]*y,R=c[3*S+1],w=c[3*S+0]*b;l.push(E,R,w)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,b=y,S=y+t.length,E=y+t.length+1,R=y+1;r.push(b,S,R),r.push(E,R,S)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Gi=class n extends Qt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let v=d*f-o;for(let _=0;_<l;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),p.push(_/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let _=v+l*d,y=v+l*(d+1),b=v+1+l*(d+1),S=v+1+l*d;m.push(_,y,S),m.push(y,b,S)}this.setIndex(m),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},oo=class n extends Qt{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,m=new z,g=new yt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let d=r+p/i*o;m.x=u*Math.cos(d),m.y=u*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(i+1);for(let d=0;d<i;d++){let v=d+p,_=v,y=v+i+1,b=v+i+2,S=v+1;a.push(_,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ta=class n extends Qt{constructor(t=new so([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),m=f.shape,g=f.holes;Wr.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,d=g.length;p<d;p++){let v=g[p];Wr.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=Wr.triangulateShape(m,g);for(let p=0,d=g.length;p<d;p++){let v=g[p];m=m.concat(v)}for(let p=0,d=m.length;p<d;p++){let v=m[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,d=x.length;p<d;p++){let v=x[p],_=v[0]+u,y=v[1]+u,b=v[2]+u;i.push(_,y,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return S1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function S1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var hi=class n extends Qt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,m=[],g=[],x=[],p=[];for(let d=0;d<=i;d++){let v=[],_=d/i,y=0;d===0&&o===0?y=.5/e:d===i&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let S=b/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(S+y,1-_),v.push(l++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let _=h[d][v+1],y=h[d][v],b=h[d+1][v],S=h[d+1][v+1];(d!==0||o>0)&&m.push(_,y,S),(d!==i-1||c<Math.PI)&&m.push(y,b,S)}this.setIndex(m),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ao=class n extends Qt{constructor(t=new ya(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new yt,h=new z,u=[],f=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(m,2));function x(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),v(),d()}function p(_){h=t.getPointAt(_/e,h);let y=o.normals[_],b=o.binormals[_];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,R=Math.sin(E),w=-Math.cos(E);c.x=w*y.x+R*b.x,c.y=w*y.y+R*b.y,c.z=w*y.z+R*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),S=(s+1)*_+(y-1),E=(s+1)*_+y,R=(s+1)*(_-1)+y;g.push(b,S,R),g.push(S,E,R)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Pu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var We=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cl=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Ea=class extends xs{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Gc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function w1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hl=class extends Ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:r=t,a=2*e-i;break;case Au:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Eu:o=t,c=2*i-e;break;case Au:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,d=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-m)*p+(1.5+m)*x+.5*g,y=m*p-m*x;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+v*o[l+b]+_*o[c+b]+y*o[u+b];return r}},ul=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},dl=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gc(e,this.TimeBufferType),this.values=Gc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gc(t.times,Array),values:Gc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Zc:e=this.InterpolantFactoryMethodLinear;break;case Wc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&w1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,m=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Zc;var _s=class extends zn{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=sa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};fl.prototype.ValueTypeName="color";var pl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};pl.prototype.ValueTypeName="number";var ml=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)An.slerpFlat(r,0,o,l-a,o,l,c);return r}},Aa=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends zn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=sa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};gl.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},im=new xl,_l=class{constructor(t){this.manager=t!==void 0?t:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},co=class extends Ca{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wu=new le,sp=new z,rp=new z,Uu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(sp),rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rp),e.updateMatrixWorld(),wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vs=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nu=class extends Uu{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Nu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var yl=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rd="\\[\\]\\.:\\/",T1=new RegExp("["+rd+"]","g"),od="[^"+rd+"]",E1="[^"+rd.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",od),C1=/(WCOD+)?/.source.replace("WCOD",E1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),I1=new RegExp("^"+A1+C1+R1+P1+"$"),L1=["material","materials","bones","map"],Fu=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(t){let e=I1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Fu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OS=new Float32Array(1);var op=new le,Ra=class{constructor(t,e,i=0,s=1/0){this.ray=new ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return op.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(op),this}intersectObject(t,e=!0,i=[]){return Ou(t,this,i,e),i.sort(ap),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ou(t[s],this,i,e);return i.sort(ap),i}};function ap(n,t){return n.distance-t.distance}function Ou(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ou(r[o],t,e,!0)}}var lo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ho=class extends il{constructor(t=10,e=10,i=4473924,s=8947848){i=new Nt(i),s=new Nt(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let f=0,m=0,g=-a;f<=e;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let x=f===r?i:s;x.toArray(l,m),m+=3,x.toArray(l,m),m+=3,x.toArray(l,m),m+=3,x.toArray(l,m),m+=3}let h=new Qt;h.setAttribute("position",new kt(c,3)),h.setAttribute("color",new kt(l,3));let u=new xs({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Pa=class extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ad(n,t,e,i){let s=D1(i);switch(e){case ju:return n*t;case Dl:return n*t/s.components*s.byteLength;case Ul:return n*t/s.components*s.byteLength;case Ju:return n*t*2/s.components*s.byteLength;case Nl:return n*t*2/s.components*s.byteLength;case Ku:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Ol:case zl:return Math.max(n,8)*Math.max(t,8)/2;case Vl:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sh:case rh:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ah:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case lh:case hh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D1(n){switch(n){case ui:case Xu:return{byteLength:1,components:1};case uo:case qu:case fo:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case ws:case Pl:case di:return{byteLength:4,components:1};case Yu:case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Am(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function H1(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var G1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W1=`#ifdef USE_ALPHAHASH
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
#endif`,X1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j1=`#ifdef USE_AOMAP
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
#endif`,K1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J1=`#ifdef USE_BATCHING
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
#endif`,$1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nx=`#ifdef USE_IRIDESCENCE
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
#endif`,ix=`#ifdef USE_BUMPMAP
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dx=`#define PI 3.141592653589793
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
} // validated`,fx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,px=`vec3 transformedNormal = objectNormal;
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
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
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
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Vx=`struct PhysicalMaterial {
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
}`,Hx=`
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,j_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define MATCAP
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
}`,ay=`#define MATCAP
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
}`,cy=`#define NORMAL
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
}`,ly=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,uy=`#define PHONG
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
}`,dy=`#define STANDARD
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
}`,fy=`#define STANDARD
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
}`,py=`#define TOON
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
}`,my=`#define TOON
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
}`,gy=`uniform float size;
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
}`,xy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,yy=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:G1,alphahash_pars_fragment:W1,alphamap_fragment:X1,alphamap_pars_fragment:q1,alphatest_fragment:Y1,alphatest_pars_fragment:Z1,aomap_fragment:j1,aomap_pars_fragment:K1,batching_pars_vertex:J1,batching_vertex:$1,begin_vertex:Q1,beginnormal_vertex:tx,bsdfs:ex,iridescence_fragment:nx,bumpmap_pars_fragment:ix,clipping_planes_fragment:sx,clipping_planes_pars_fragment:rx,clipping_planes_pars_vertex:ox,clipping_planes_vertex:ax,color_fragment:cx,color_pars_fragment:lx,color_pars_vertex:hx,color_vertex:ux,common:dx,cube_uv_reflection_fragment:fx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:xx,emissivemap_pars_fragment:_x,colorspace_fragment:yx,colorspace_pars_fragment:vx,envmap_fragment:Mx,envmap_common_pars_fragment:bx,envmap_pars_fragment:Sx,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Nx,envmap_vertex:Tx,fog_vertex:Ex,fog_pars_vertex:Ax,fog_fragment:Cx,fog_pars_fragment:Rx,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Ix,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Ux,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:zx,lights_physical_fragment:kx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Hx,lights_fragment_maps:Gx,lights_fragment_end:Wx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:qx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:Zx,map_fragment:jx,map_pars_fragment:Kx,map_particle_fragment:Jx,map_particle_pars_fragment:$x,metalnessmap_fragment:Qx,metalnessmap_pars_fragment:t_,morphinstance_vertex:e_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:o_,normal_fragment_maps:a_,normal_pars_fragment:c_,normal_pars_vertex:l_,normal_vertex:h_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:x_,premultiplied_alpha_fragment:__,project_vertex:y_,dithering_fragment:v_,dithering_pars_fragment:M_,roughnessmap_fragment:b_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:T_,shadowmap_vertex:E_,shadowmask_pars_fragment:A_,skinbase_vertex:C_,skinning_pars_vertex:R_,skinning_vertex:P_,skinnormal_vertex:I_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:U_,tonemapping_pars_fragment:N_,transmission_fragment:F_,transmission_pars_fragment:O_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:k_,worldpos_vertex:V_,background_vert:H_,background_frag:G_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:q_,cube_frag:Y_,depth_vert:Z_,depth_frag:j_,distanceRGBA_vert:K_,distanceRGBA_frag:J_,equirect_vert:$_,equirect_frag:Q_,linedashed_vert:ty,linedashed_frag:ey,meshbasic_vert:ny,meshbasic_frag:iy,meshlambert_vert:sy,meshlambert_frag:ry,meshmatcap_vert:oy,meshmatcap_frag:ay,meshnormal_vert:cy,meshnormal_frag:ly,meshphong_vert:hy,meshphong_frag:uy,meshphysical_vert:dy,meshphysical_frag:fy,meshtoon_vert:py,meshtoon_frag:my,points_vert:gy,points_frag:xy,shadow_vert:_y,shadow_frag:yy,sprite_vert:vy,sprite_frag:My},wt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ti={basic:{uniforms:gn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:gn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:gn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:gn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:gn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:gn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:gn([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:gn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:gn([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:gn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:gn([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:gn([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:gn([wt.lights,wt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Ti.physical={uniforms:gn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var dh={r:0,b:0,g:0},nr=new li,by=new le;function Sy(n,t,e,i,s,r,o){let a=new Nt(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,b=g(_);b===null?d(a,c):b&&b.isColor&&(d(b,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,y){let b=g(y);b&&(b.isCubeTexture||b.mapping===Ia)?(h===void 0&&(h=new re(new gs(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:er(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(y.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(nr)),h.material.toneMapped=ae.getTransfer(b.colorSpace)!==pe,(u!==b||f!==b.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,m=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new re(new Gi(2,2),new On({name:"BackgroundMaterial",uniforms:er(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ae.getTransfer(b.colorSpace)!==pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,m=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,y){_.getRGB(dh,id(n)),i.buffers.color.setClear(dh.r,dh.g,dh.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:x,addToRenderList:p,dispose:v}}function wy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,C,I,L,O){let T=!1,N=u(L,I,C);r!==N&&(r=N,l(r.object)),T=m(M,L,I,O),T&&g(M,L,I,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(T||o)&&(o=!1,y(M,C,I,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,I){let L=I.wireframe===!0,O=i[M.id];O===void 0&&(O={},i[M.id]=O);let T=O[C.id];T===void 0&&(T={},O[C.id]=T);let N=T[L];return N===void 0&&(N=f(c()),T[L]=N),N}function f(M){let C=[],I=[],L=[];for(let O=0;O<e;O++)C[O]=0,I[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:L,object:M,attributes:{},index:null}}function m(M,C,I,L){let O=r.attributes,T=C.attributes,N=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let k=O[U],J=T[U];if(J===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),k===void 0||k.attribute!==J||J&&k.data!==J.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function g(M,C,I,L){let O={},T=C.attributes,N=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let k=T[U];k===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(k=M.instanceColor));let J={};J.attribute=k,k&&k.data&&(J.data=k.data),O[U]=J,N++}r.attributes=O,r.attributesNum=N,r.index=L}function x(){let M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function p(M){d(M,0)}function d(M,C){let I=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;I[M]=1,L[M]===0&&(n.enableVertexAttribArray(M),L[M]=1),O[M]!==C&&(n.vertexAttribDivisor(M,C),O[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let I=0,L=C.length;I<L;I++)C[I]!==M[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function _(M,C,I,L,O,T,N){N===!0?n.vertexAttribIPointer(M,C,I,O,T):n.vertexAttribPointer(M,C,I,L,O,T)}function y(M,C,I,L){x();let O=L.attributes,T=I.getAttributes(),N=C.defaultAttributeValues;for(let V in T){let U=T[V];if(U.location>=0){let X=O[V];if(X===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){let k=X.normalized,J=X.itemSize,et=t.get(X);if(et===void 0)continue;let at=et.buffer,nt=et.type,Y=et.bytesPerElement,B=nt===n.INT||nt===n.UNSIGNED_INT||X.gpuType===Pl;if(X.isInterleavedBufferAttribute){let H=X.data,j=H.stride,it=X.offset;if(H.isInstancedInterleavedBuffer){for(let K=0;K<U.locationSize;K++)d(U.location+K,H.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<U.locationSize;K++)p(U.location+K);n.bindBuffer(n.ARRAY_BUFFER,at);for(let K=0;K<U.locationSize;K++)_(U.location+K,J/U.locationSize,nt,k,j*Y,(it+J/U.locationSize*K)*Y,B)}else{if(X.isInstancedBufferAttribute){for(let H=0;H<U.locationSize;H++)d(U.location+H,X.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let H=0;H<U.locationSize;H++)p(U.location+H);n.bindBuffer(n.ARRAY_BUFFER,at);for(let H=0;H<U.locationSize;H++)_(U.location+H,J/U.locationSize,nt,k,J*Y,J/U.locationSize*H*Y,B)}}else if(N!==void 0){let k=N[V];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(U.location,k);break;case 3:n.vertexAttrib3fv(U.location,k);break;case 4:n.vertexAttrib4fv(U.location,k);break;default:n.vertexAttrib1fv(U.location,k)}}}}v()}function b(){R();for(let M in i){let C=i[M];for(let I in C){let L=C[I];for(let O in L)h(L[O].object),delete L[O];delete C[I]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let I in C){let L=C[I];for(let O in L)h(L[O].object),delete L[O];delete C[I]}delete i[M.id]}function E(M){for(let C in i){let I=i[C];if(I[M.id]===void 0)continue;let L=I[M.id];for(let O in L)h(L[O].object),delete L[O];delete I[M.id]}}function R(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Ty(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,i,1)}function c(l,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ey(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Kn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==di&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function Ay(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Tn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:i,_=v*4,y=d.clippingState||null;c.value=y,y=h(g,f,_,m);for(let b=0;b!==_;++b)y[b]=e[b];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let _=0,y=m;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Cy(n){let t=new WeakMap;function e(o,a){return a===Al?o.mapping=$s:a===Cl&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Al||a===Cl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var xo=4,sm=[.125,.215,.35,.446,.526,.582],rr=20,cd=new vs,rm=new Nt,ld=null,hd=0,ud=0,dd=!1,sr=(1+Math.sqrt(5))/2,go=1/sr,om=[new z(-sr,go,0),new z(sr,go,0),new z(-go,0,sr),new z(go,0,sr),new z(0,sr,-go),new z(0,sr,go),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Ry=new z,mh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ry}=r;ld=this._renderer.getRenderTarget(),hd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ld,hd,ud),this._renderer.xr.enabled=dd,t.scissorTest=!1,fh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ld=this._renderer.getRenderTarget(),hd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:fo,format:Kn,colorSpace:Xs,depthBuffer:!1},s=am(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=am(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Py(r)),this._blurMaterial=Iy(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,cd)}_sceneToCubeUV(t,e,i,s,r){let c=new wn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(rm),u.toneMapping=Xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ie({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),p=new re(new gs,x),d=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,d=!0):(x.color.copy(rm),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;fh(s,y*b,_>2?b:0,b,b),u.setRenderTarget(s),d&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===$s||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;fh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,cd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=om[(s-r-1)%om.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*rr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):rr;p>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rr}`);let d=[],v=0;for(let E=0;E<rr;++E){let R=E/x,w=Math.exp(-R*R/2);d.push(w),E===0?v+=w:E<p&&(v+=2*w)}for(let E=0;E<d.length;E++)d[E]=d[E]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let y=this._sizeLods[s],b=3*y*(s>_-xo?s-_+xo:0),S=4*(this._cubeSize-y);fh(e,b,S,3*y,2*y),c.setRenderTarget(e),c.render(u,cd)}};function Py(n){let t=[],e=[],i=[],s=n,r=n-xo+1+sm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-xo?c=sm[o-n+xo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,d=1,v=new Float32Array(x*g*m),_=new Float32Array(p*g*m),y=new Float32Array(d*g*m);for(let S=0;S<m;S++){let E=S%3*2/3-1,R=S>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(w,x*g*S),_.set(f,p*g*S);let M=[S,S,S,S,S,S];y.set(M,d*g*S)}let b=new Qt;b.setAttribute("position",new Te(v,x)),b.setAttribute("uv",new Te(_,p)),b.setAttribute("faceIndex",new Te(y,d)),t.push(b),s>xo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function am(n,t,e){let i=new bi(n,t,e);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Iy(n,t,e){let i=new Float32Array(rr),s=new z(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bd(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function cm(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bd(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function lm(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function bd(){return`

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
	`}function Ly(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Al||c===Cl,h=c===$s||c===Qs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new mh(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new mh(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Uy(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER)}function l(u){let f=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],S=v[_+1],E=v[_+2];f.push(b,S,S,E,E,b)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,S=_+1,E=_+2;f.push(b,S,S,E,E,b)}}else return;let p=new(nd(f)?ha:la)(f,1);p.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ny(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function l(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*o,g),e.update(m,i,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function u(f,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=m[v]*x[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Oy(n,t,e){let i=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*u),E=new ca(S,y,b,u);E.type=di,E.needsUpdate=!0;let R=_*4;for(let M=0;M<u;M++){let C=p[M],I=d[M],L=v[M],O=y*b*4*M;for(let T=0;T<C.count;T++){let N=T*R;m===!0&&(s.fromBufferAttribute(C,T),S[O+N+0]=s.x,S[O+N+1]=s.y,S[O+N+2]=s.z,S[O+N+3]=0),g===!0&&(s.fromBufferAttribute(I,T),S[O+N+4]=s.x,S[O+N+5]=s.y,S[O+N+6]=s.z,S[O+N+7]=0),x===!0&&(s.fromBufferAttribute(L,T),S[O+N+8]=s.x,S[O+N+9]=s.y,S[O+N+10]=s.z,S[O+N+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new yt(y,b)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function By(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Cm=new vn,hm=new pa(1,1),Rm=new ca,Pm=new Jc,Im=new da,um=[],dm=[],fm=new Float32Array(16),pm=new Float32Array(9),mm=new Float32Array(4);function yo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=um[s];if(r===void 0&&(r=new Float32Array(s),um[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gh(n,t){let e=dm[t];e===void 0&&(e=new Int32Array(t),dm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function Vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function Hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function Gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;mm.set(i),n.uniformMatrix2fv(this.addr,!1,mm),qe(e,i)}}function Wy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;pm.set(i),n.uniformMatrix3fv(this.addr,!1,pm),qe(e,i)}}function Xy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;fm.set(i),n.uniformMatrix4fv(this.addr,!1,fm),qe(e,i)}}function qy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function Zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function Ky(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function $y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function Qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hm.compareFunction=Qu,r=hm):r=Cm,e.setTexture2D(t||r,s)}function ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Pm,s)}function nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Im,s)}function iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rm,s)}function sv(n){switch(n){case 5126:return zy;case 35664:return ky;case 35665:return Vy;case 35666:return Hy;case 35674:return Gy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return jy;case 5125:return Ky;case 36294:return Jy;case 36295:return $y;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(n,t){n.uniform1fv(this.addr,t)}function ov(n,t){let e=yo(t,this.size,2);n.uniform2fv(this.addr,e)}function av(n,t){let e=yo(t,this.size,3);n.uniform3fv(this.addr,e)}function cv(n,t){let e=yo(t,this.size,4);n.uniform4fv(this.addr,e)}function lv(n,t){let e=yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function hv(n,t){let e=yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function uv(n,t){let e=yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dv(n,t){n.uniform1iv(this.addr,t)}function fv(n,t){n.uniform2iv(this.addr,t)}function pv(n,t){n.uniform3iv(this.addr,t)}function mv(n,t){n.uniform4iv(this.addr,t)}function gv(n,t){n.uniform1uiv(this.addr,t)}function xv(n,t){n.uniform2uiv(this.addr,t)}function _v(n,t){n.uniform3uiv(this.addr,t)}function yv(n,t){n.uniform4uiv(this.addr,t)}function vv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cm,r[o])}function Mv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pm,r[o])}function bv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Im,r[o])}function Sv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rm,r[o])}function wv(n){switch(n){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return cv;case 35674:return lv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}var pd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sv(e.type)}},md=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}},gd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},fd=/(\w+)(\])?(\[|\.)?/g;function gm(n,t){n.seq.push(t),n.map[t.id]=t}function Tv(n,t,e){let i=n.name,s=i.length;for(fd.lastIndex=0;;){let r=fd.exec(i),o=fd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gm(e,l===void 0?new pd(a,n,t):new md(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new gd(a),gm(e,u)),e=u}}}var _o=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Tv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function xm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ev=37297,Av=0;function Cv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var _m=new Yt;function Rv(n){ae._getMatrix(_m,ae.workingColorSpace,n);let t=`mat3( ${_m.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case ra:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ym(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Cv(n.getShaderSource(t),a)}else return r}function Pv(n,t){let e=Rv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Iv(n,t){let e;switch(t){case Ip:e="Linear";break;case Lp:e="Reinhard";break;case Dp:e="Cineon";break;case Up:e="ACESFilmic";break;case Fp:e="AgX";break;case Op:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ph=new z;function Lv(){ae.getLuminanceCoefficients(ph);let n=ph.x.toFixed(4),t=ph.y.toFixed(4),e=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Uv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Oa(n){return n!==""}function vm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(n){return n.replace(Fv,Bv)}var Ov=new Map;function Bv(n,t){let e=Kt[t];if(e===void 0){let i=Ov.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return xd(e)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(n){return n.replace(zv,kv)}function kv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function Hv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Qs:t="ENVMAP_TYPE_CUBE";break;case Ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function Wv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gu:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function Xv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function qv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Vv(e),l=Hv(e),h=Gv(e),u=Wv(e),f=Xv(e),m=Dv(e),g=Uv(r),x=s.createProgram(),p,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oa).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oa).join(`
`),d.length>0&&(d+=`
`)):(p=[Sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),d=[Sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),o=xd(o),o=vm(o,e),o=Mm(o,e),a=xd(a),a=vm(a,e),a=Mm(a,e),o=bm(o),a=bm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=v+p+o,y=v+d+a,b=xm(s,s.VERTEX_SHADER,_),S=xm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(S)||"",T=I.trim(),N=L.trim(),V=O.trim(),U=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,S);else{let k=ym(s,b,"vertex"),J=ym(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+T+`
`+k+`
`+J)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(N===""||V==="")&&(X=!1);X&&(C.diagnostics={runnable:U,programLog:T,vertexShader:{log:N,prefix:p},fragmentShader:{log:V,prefix:d}})}s.deleteShader(b),s.deleteShader(S),R=new _o(s,x),w=Nv(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Ev)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var Yv=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yd(t),e.set(t,i)),i}},yd=class{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}};function Zv(n,t,e,i,s,r,o){let a=new Kr,c=new _d,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,M,C,I,L){let O=I.fog,T=L.geometry,N=w.isMeshStandardMaterial?I.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),U=V&&V.mapping===Ia?V.image.height:null,X=g[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let k=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,J=k!==void 0?k.length:0,et=0;T.morphAttributes.position!==void 0&&(et=1),T.morphAttributes.normal!==void 0&&(et=2),T.morphAttributes.color!==void 0&&(et=3);let at,nt,Y,B;if(X){let ce=Ti[X];at=ce.vertexShader,nt=ce.fragmentShader}else at=w.vertexShader,nt=w.fragmentShader,c.update(w),Y=c.getVertexShaderID(w),B=c.getFragmentShaderID(w);let H=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),it=L.isInstancedMesh===!0,K=L.isBatchedMesh===!0,st=!!w.map,Et=!!w.matcap,D=!!V,mt=!!w.aoMap,ht=!!w.lightMap,_t=!!w.bumpMap,vt=!!w.normalMap,$t=!!w.displacementMap,Rt=!!w.emissiveMap,Lt=!!w.metalnessMap,ie=!!w.roughnessMap,he=w.anisotropy>0,F=w.clearcoat>0,A=w.dispersion>0,Z=w.iridescence>0,ot=w.sheen>0,ct=w.transmission>0,rt=he&&!!w.anisotropyMap,Ot=F&&!!w.clearcoatMap,xt=F&&!!w.clearcoatNormalMap,Pt=F&&!!w.clearcoatRoughnessMap,Ft=Z&&!!w.iridescenceMap,gt=Z&&!!w.iridescenceThicknessMap,St=ot&&!!w.sheenColorMap,Ht=ot&&!!w.sheenRoughnessMap,At=!!w.specularMap,Mt=!!w.specularColorMap,Xt=!!w.specularIntensityMap,G=ct&&!!w.transmissionMap,pt=ct&&!!w.thicknessMap,dt=!!w.gradientMap,It=!!w.alphaMap,ft=w.alphaTest>0,lt=!!w.alphaHash,Dt=!!w.extensions,qt=Xi;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qt=n.toneMapping);let ue={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:at,fragmentShader:nt,defines:w.defines,customVertexShaderID:Y,customFragmentShaderID:B,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:K,batchingColor:K&&L._colorsTexture!==null,instancing:it,instancingColor:it&&L.instanceColor!==null,instancingMorph:it&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Xs,alphaToCoverage:!!w.alphaToCoverage,map:st,matcap:Et,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:U,aoMap:mt,lightMap:ht,bumpMap:_t,normalMap:vt,displacementMap:f&&$t,emissiveMap:Rt,normalMapObjectSpace:vt&&w.normalMapType===Vp,normalMapTangentSpace:vt&&w.normalMapType===$u,metalnessMap:Lt,roughnessMap:ie,anisotropy:he,anisotropyMap:rt,clearcoat:F,clearcoatMap:Ot,clearcoatNormalMap:xt,clearcoatRoughnessMap:Pt,dispersion:A,iridescence:Z,iridescenceMap:Ft,iridescenceThicknessMap:gt,sheen:ot,sheenColorMap:St,sheenRoughnessMap:Ht,specularMap:At,specularColorMap:Mt,specularIntensityMap:Xt,transmission:ct,transmissionMap:G,thicknessMap:pt,gradientMap:dt,opaque:w.transparent===!1&&w.blending===Gs&&w.alphaToCoverage===!1,alphaMap:It,alphaTest:ft,alphaHash:lt,combine:w.combine,mapUv:st&&x(w.map.channel),aoMapUv:mt&&x(w.aoMap.channel),lightMapUv:ht&&x(w.lightMap.channel),bumpMapUv:_t&&x(w.bumpMap.channel),normalMapUv:vt&&x(w.normalMap.channel),displacementMapUv:$t&&x(w.displacementMap.channel),emissiveMapUv:Rt&&x(w.emissiveMap.channel),metalnessMapUv:Lt&&x(w.metalnessMap.channel),roughnessMapUv:ie&&x(w.roughnessMap.channel),anisotropyMapUv:rt&&x(w.anisotropyMap.channel),clearcoatMapUv:Ot&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(w.sheenRoughnessMap.channel),specularMapUv:At&&x(w.specularMap.channel),specularColorMapUv:Mt&&x(w.specularColorMap.channel),specularIntensityMapUv:Xt&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:pt&&x(w.thicknessMap.channel),alphaMapUv:It&&x(w.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(vt||he),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!T.attributes.uv&&(st||It),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:L.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:st&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:Rt&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===De,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(v(M,w),_(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function v(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],C;if(M){let I=Ti[M];C=$p.clone(I.uniforms)}else C=w.uniforms;return C}function b(w,M){let C;for(let I=0,L=h.length;I<L;I++){let O=h[I];if(O.cacheKey===M){C=O,++C.usedTimes;break}}return C===void 0&&(C=new qv(n,M,w,r),h.push(C)),C}function S(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:R}}function jv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Kv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,m,g,x,p){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=p),t++,d}function a(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Kv),i.length>1&&i.sort(f||wm),s.length>1&&s.sort(f||wm)}function h(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Jv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Tm,n.set(i,[o])):s>=r.length?(o=new Tm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $v(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Nt};break;case"SpotLight":e={position:new z,direction:new z,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Qv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var tM=0;function eM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nM(n){let t=new $v,e=Qv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new le,o=new le;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,v=0,_=0,y=0,b=0,S=0,E=0;l.sort(eM);for(let w=0,M=l.length;w<M;w++){let C=l[w],I=C.color,L=C.intensity,O=C.distance,T=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*L,u+=I.g*L,f+=I.b*L;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],L);E++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,U=e.get(C);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=T,i.directionalShadowMatrix[m]=C.shadow.matrix,v++}i.directional[m]=N,m++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(I).multiplyScalar(L),N.distance=O,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[x]=N;let V=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,V.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[x]=V.matrix,C.castShadow){let U=e.get(C);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=T,y++}x++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(I).multiplyScalar(L),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=N,p++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let V=C.shadow,U=e.get(C);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=T,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=N,g++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(L),N.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[d]=N,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=E,i.version=tM++)}function c(l,h){let u=0,f=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let _=l[d];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Em(n){let t=new nM(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function iM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Em(n),t.set(s,[a])):r>=o.length?(a=new Em(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var sM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rM=`uniform sampler2D shadow_pass;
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
}`;function oM(n,t,e){let i=new to,s=new yt,r=new yt,o=new Pe,a=new cl({depthPacking:kp}),c=new ll,l={},h=e.maxTextureSize,u={[ai]:cn,[cn]:ai,[De]:De},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:sM,fragmentShader:rM}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zu;let d=this.type;this.render=function(S,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Wi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=d!==wi&&this.type===wi,O=d===wi&&this.type!==wi;for(let T=0,N=S.length;T<N;T++){let V=S[T],U=V.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();if(s.multiply(X),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,U.mapSize.y=r.y)),U.map===null||L===!0||O===!0){let J=this.type!==wi?{minFilter:En,magFilter:En}:{};U.map!==null&&U.map.dispose(),U.map=new bi(s.x,s.y,J),U.map.texture.name=V.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let k=U.getViewportCount();for(let J=0;J<k;J++){let et=U.getViewport(J);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),I.viewport(o),U.updateMatrices(V,J),i=U.getFrustum(),y(E,R,U.camera,V,this.type)}U.isPointLightShadow!==!0&&this.type===wi&&v(U,R),U.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(w,M,C)};function v(S,E){let R=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new bi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,R,f,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,R,m,x,null)}function _(S,E,R,w){let M=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=M.uuid,L=E.uuid,O=l[I];O===void 0&&(O={},l[I]=O);let T=O[L];T===void 0&&(T=M.clone(),O[L]=T,E.addEventListener("dispose",b)),M=T}if(M.visible=E.visible,M.wireframe=E.wireframe,w===wi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=R}return M}function y(S,E,R,w,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===wi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let L=t.update(S),O=S.material;if(Array.isArray(O)){let T=L.groups;for(let N=0,V=T.length;N<V;N++){let U=T[N],X=O[U.materialIndex];if(X&&X.visible){let k=_(S,X,w,M);S.onBeforeShadow(n,S,E,R,L,k,U),n.renderBufferDirect(R,null,L,k,S,U),S.onAfterShadow(n,S,E,R,L,k,U)}}}else if(O.visible){let T=_(S,O,w,M);S.onBeforeShadow(n,S,E,R,L,T,null),n.renderBufferDirect(R,null,L,T,S,null),S.onAfterShadow(n,S,E,R,L,T,null)}}let I=S.children;for(let L=0,O=I.length;L<O;L++)y(I[L],E,R,w,M)}function b(S){S.target.removeEventListener("dispose",b);for(let R in l){let w=l[R],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var aM={[vl]:Ml,[bl]:Tl,[Sl]:El,[Ws]:wl,[Ml]:vl,[Tl]:bl,[El]:Sl,[wl]:Ws};function cM(n,t){function e(){let G=!1,pt=new Pe,dt=null,It=new Pe(0,0,0,0);return{setMask:function(ft){dt!==ft&&!G&&(n.colorMask(ft,ft,ft,ft),dt=ft)},setLocked:function(ft){G=ft},setClear:function(ft,lt,Dt,qt,ue){ue===!0&&(ft*=qt,lt*=qt,Dt*=qt),pt.set(ft,lt,Dt,qt),It.equals(pt)===!1&&(n.clearColor(ft,lt,Dt,qt),It.copy(pt))},reset:function(){G=!1,dt=null,It.set(-1,0,0,0)}}}function i(){let G=!1,pt=!1,dt=null,It=null,ft=null;return{setReversed:function(lt){if(pt!==lt){let Dt=t.get("EXT_clip_control");lt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),pt=lt;let qt=ft;ft=null,this.setClear(qt)}},getReversed:function(){return pt},setTest:function(lt){lt?H(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(lt){dt!==lt&&!G&&(n.depthMask(lt),dt=lt)},setFunc:function(lt){if(pt&&(lt=aM[lt]),It!==lt){switch(lt){case vl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Sl:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case Tl:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=lt}},setLocked:function(lt){G=lt},setClear:function(lt){ft!==lt&&(pt&&(lt=1-lt),n.clearDepth(lt),ft=lt)},reset:function(){G=!1,dt=null,It=null,ft=null,pt=!1}}}function s(){let G=!1,pt=null,dt=null,It=null,ft=null,lt=null,Dt=null,qt=null,ue=null;return{setTest:function(ce){G||(ce?H(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(ce){pt!==ce&&!G&&(n.stencilMask(ce),pt=ce)},setFunc:function(ce,ti,Wn){(dt!==ce||It!==ti||ft!==Wn)&&(n.stencilFunc(ce,ti,Wn),dt=ce,It=ti,ft=Wn)},setOp:function(ce,ti,Wn){(lt!==ce||Dt!==ti||qt!==Wn)&&(n.stencilOp(ce,ti,Wn),lt=ce,Dt=ti,qt=Wn)},setLocked:function(ce){G=ce},setClear:function(ce){ue!==ce&&(n.clearStencil(ce),ue=ce)},reset:function(){G=!1,pt=null,dt=null,It=null,ft=null,lt=null,Dt=null,qt=null,ue=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,_=null,y=null,b=null,S=null,E=new Nt(0,0,0),R=0,w=!1,M=null,C=null,I=null,L=null,O=null,T=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=V>=2);let X=null,k={},J=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),at=new Pe().fromArray(J),nt=new Pe().fromArray(et);function Y(G,pt,dt,It){let ft=new Uint8Array(4),lt=n.createTexture();n.bindTexture(G,lt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<dt;Dt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(pt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return lt}let B={};B[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(Ws),_t(!1),vt(Bu),H(n.CULL_FACE),mt(Wi);function H(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function j(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function it(G,pt){return u[G]!==pt?(n.bindFramebuffer(G,pt),u[G]=pt,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pt),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function K(G,pt){let dt=m,It=!1;if(G){dt=f.get(pt),dt===void 0&&(dt=[],f.set(pt,dt));let ft=G.textures;if(dt.length!==ft.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Dt=ft.length;lt<Dt;lt++)dt[lt]=n.COLOR_ATTACHMENT0+lt;dt.length=ft.length,It=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,It=!0);It&&n.drawBuffers(dt)}function st(G){return g!==G?(n.useProgram(G),g=G,!0):!1}let Et={[ps]:n.FUNC_ADD,[dp]:n.FUNC_SUBTRACT,[fp]:n.FUNC_REVERSE_SUBTRACT};Et[pp]=n.MIN,Et[mp]=n.MAX;let D={[gp]:n.ZERO,[xp]:n.ONE,[_p]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[wp]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[vp]:n.DST_ALPHA,[yp]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[Mp]:n.ONE_MINUS_DST_ALPHA,[Tp]:n.CONSTANT_COLOR,[Ep]:n.ONE_MINUS_CONSTANT_COLOR,[Ap]:n.CONSTANT_ALPHA,[Cp]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(G,pt,dt,It,ft,lt,Dt,qt,ue,ce){if(G===Wi){x===!0&&(j(n.BLEND),x=!1);return}if(x===!1&&(H(n.BLEND),x=!0),G!==up){if(G!==p||ce!==w){if((d!==ps||y!==ps)&&(n.blendEquation(n.FUNC_ADD),d=ps,y=ps),ce)switch(G){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ku:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ku:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,_=null,b=null,S=null,E.set(0,0,0),R=0,p=G,w=ce}return}ft=ft||pt,lt=lt||dt,Dt=Dt||It,(pt!==d||ft!==y)&&(n.blendEquationSeparate(Et[pt],Et[ft]),d=pt,y=ft),(dt!==v||It!==_||lt!==b||Dt!==S)&&(n.blendFuncSeparate(D[dt],D[It],D[lt],D[Dt]),v=dt,_=It,b=lt,S=Dt),(qt.equals(E)===!1||ue!==R)&&(n.blendColor(qt.r,qt.g,qt.b,ue),E.copy(qt),R=ue),p=G,w=!1}function ht(G,pt){G.side===De?j(n.CULL_FACE):H(n.CULL_FACE);let dt=G.side===cn;pt&&(dt=!dt),_t(dt),G.blending===Gs&&G.transparent===!1?mt(Wi):mt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let It=G.stencilWrite;a.setTest(It),It&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Rt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function vt(G){G!==cp?(H(n.CULL_FACE),G!==C&&(G===Bu?n.cullFace(n.BACK):G===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),C=G}function $t(G){G!==I&&(N&&n.lineWidth(G),I=G)}function Rt(G,pt,dt){G?(H(n.POLYGON_OFFSET_FILL),(L!==pt||O!==dt)&&(n.polygonOffset(pt,dt),L=pt,O=dt)):j(n.POLYGON_OFFSET_FILL)}function Lt(G){G?H(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function ie(G){G===void 0&&(G=n.TEXTURE0+T-1),X!==G&&(n.activeTexture(G),X=G)}function he(G,pt,dt){dt===void 0&&(X===null?dt=n.TEXTURE0+T-1:dt=X);let It=k[dt];It===void 0&&(It={type:void 0,texture:void 0},k[dt]=It),(It.type!==G||It.texture!==pt)&&(X!==dt&&(n.activeTexture(dt),X=dt),n.bindTexture(G,pt||B[G]),It.type=G,It.texture=pt)}function F(){let G=k[X];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(G){at.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),at.copy(G))}function Ht(G){nt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),nt.copy(G))}function At(G,pt){let dt=l.get(pt);dt===void 0&&(dt=new WeakMap,l.set(pt,dt));let It=dt.get(G);It===void 0&&(It=n.getUniformBlockIndex(pt,G.name),dt.set(G,It))}function Mt(G,pt){let It=l.get(pt).get(G);c.get(pt)!==It&&(n.uniformBlockBinding(pt,It,G.__bindingPointIndex),c.set(pt,It))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,k={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,_=null,y=null,b=null,S=null,E=new Nt(0,0,0),R=0,w=!1,M=null,C=null,I=null,L=null,O=null,at.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:j,bindFramebuffer:it,drawBuffers:K,useProgram:st,setBlending:mt,setMaterial:ht,setFlipSided:_t,setCullFace:vt,setLineWidth:$t,setPolygonOffset:Rt,setScissorTest:Lt,activeTexture:ie,bindTexture:he,unbindTexture:F,compressedTexImage2D:A,compressedTexImage3D:Z,texImage2D:Ft,texImage3D:gt,updateUBOMapping:At,uniformBlockBinding:Mt,texStorage2D:xt,texStorage3D:Pt,texSubImage2D:ot,texSubImage3D:ct,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ot,scissor:St,viewport:Ht,reset:Xt}}function lM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return m?new OffscreenCanvas(F,A):aa("canvas")}function x(F,A,Z){let ot=1,ct=he(F);if((ct.width>Z||ct.height>Z)&&(ot=Z/Math.max(ct.width,ct.height)),ot<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let rt=Math.floor(ot*ct.width),Ot=Math.floor(ot*ct.height);u===void 0&&(u=g(rt,Ot));let xt=A?g(rt,Ot):u;return xt.width=rt,xt.height=Ot,xt.getContext("2d").drawImage(F,0,0,rt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+rt+"x"+Ot+")."),xt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),F;return F}function p(F){return F.generateMipmaps}function d(F){n.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,A,Z,ot,ct=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let rt=A;if(A===n.RED&&(Z===n.FLOAT&&(rt=n.R32F),Z===n.HALF_FLOAT&&(rt=n.R16F),Z===n.UNSIGNED_BYTE&&(rt=n.R8)),A===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.R8UI),Z===n.UNSIGNED_SHORT&&(rt=n.R16UI),Z===n.UNSIGNED_INT&&(rt=n.R32UI),Z===n.BYTE&&(rt=n.R8I),Z===n.SHORT&&(rt=n.R16I),Z===n.INT&&(rt=n.R32I)),A===n.RG&&(Z===n.FLOAT&&(rt=n.RG32F),Z===n.HALF_FLOAT&&(rt=n.RG16F),Z===n.UNSIGNED_BYTE&&(rt=n.RG8)),A===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Z===n.UNSIGNED_INT&&(rt=n.RG32UI),Z===n.BYTE&&(rt=n.RG8I),Z===n.SHORT&&(rt=n.RG16I),Z===n.INT&&(rt=n.RG32I)),A===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Z===n.UNSIGNED_INT&&(rt=n.RGB32UI),Z===n.BYTE&&(rt=n.RGB8I),Z===n.SHORT&&(rt=n.RGB16I),Z===n.INT&&(rt=n.RGB32I)),A===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Z===n.BYTE&&(rt=n.RGBA8I),Z===n.SHORT&&(rt=n.RGBA16I),Z===n.INT&&(rt=n.RGBA32I)),A===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),A===n.RGBA){let Ot=ct?ra:ae.getTransfer(ot);Z===n.FLOAT&&(rt=n.RGBA32F),Z===n.HALF_FLOAT&&(rt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(rt=Ot===pe?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(F,A){let Z;return F?A===null||A===ws||A===po?Z=n.DEPTH24_STENCIL8:A===di?Z=n.DEPTH32F_STENCIL8:A===uo&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ws||A===po?Z=n.DEPTH_COMPONENT24:A===di?Z=n.DEPTH_COMPONENT32F:A===uo&&(Z=n.DEPTH_COMPONENT16),Z}function b(F,A){return p(F)===!0||F.isFramebufferTexture&&F.minFilter!==En&&F.minFilter!==ci?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function S(F){let A=F.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&h.delete(A)}function E(F){let A=F.target;A.removeEventListener("dispose",E),M(A)}function R(F){let A=i.get(F);if(A.__webglInit===void 0)return;let Z=F.source,ot=f.get(Z);if(ot){let ct=ot[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(F),Object.keys(ot).length===0&&f.delete(Z)}i.remove(F)}function w(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let Z=F.source,ot=f.get(Z);delete ot[A.__cacheKey],o.memory.textures--}function M(F){let A=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let ct=0;ct<A.__webglFramebuffer[ot].length;ct++)n.deleteFramebuffer(A.__webglFramebuffer[ot][ct]);else n.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)n.deleteFramebuffer(A.__webglFramebuffer[ot]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=F.textures;for(let ot=0,ct=Z.length;ot<ct;ot++){let rt=i.get(Z[ot]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(Z[ot])}i.remove(F)}let C=0;function I(){C=0}function L(){let F=C;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),C+=1,F}function O(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function T(F,A){let Z=i.get(F);if(F.isVideoTexture&&Lt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){let ot=F.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Z,F,A);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+A)}function N(F,A){let Z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){B(Z,F,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+A)}function V(F,A){let Z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){B(Z,F,A);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+A)}function U(F,A){let Z=i.get(F);if(F.version>0&&Z.__version!==F.version){H(Z,F,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+A)}let X={[Xr]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[Yc]:n.MIRRORED_REPEAT},k={[En]:n.NEAREST,[Bp]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},J={[Hp]:n.NEVER,[Zp]:n.ALWAYS,[Gp]:n.LESS,[Qu]:n.LEQUAL,[Wp]:n.EQUAL,[Yp]:n.GEQUAL,[Xp]:n.GREATER,[qp]:n.NOTEQUAL};function et(F,A){if(A.type===di&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ci||A.magFilter===Rl||A.magFilter===La||A.magFilter===Ss||A.minFilter===ci||A.minFilter===Rl||A.minFilter===La||A.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,X[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,X[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,X[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,k[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,k[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===En||A.minFilter!==La&&A.minFilter!==Ss||A.type===di&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function at(F,A){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",S));let ot=A.source,ct=f.get(ot);ct===void 0&&(ct={},f.set(ot,ct));let rt=O(A);if(rt!==F.__cacheKey){ct[rt]===void 0&&(ct[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ct[rt].usedTimes++;let Ot=ct[F.__cacheKey];Ot!==void 0&&(ct[F.__cacheKey].usedTimes--,Ot.usedTimes===0&&w(A)),F.__cacheKey=rt,F.__webglTexture=ct[rt].texture}return Z}function nt(F,A,Z){return Math.floor(Math.floor(F/Z)/A)}function Y(F,A,Z,ot){let rt=F.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Z,ot,A.data);else{rt.sort((gt,St)=>gt.start-St.start);let Ot=0;for(let gt=1;gt<rt.length;gt++){let St=rt[Ot],Ht=rt[gt],At=St.start+St.count,Mt=nt(Ht.start,A.width,4),Xt=nt(St.start,A.width,4);Ht.start<=At+1&&Mt===Xt&&nt(Ht.start+Ht.count-1,A.width,4)===Mt?St.count=Math.max(St.count,Ht.start+Ht.count-St.start):(++Ot,rt[Ot]=Ht)}rt.length=Ot+1;let xt=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ft=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let gt=0,St=rt.length;gt<St;gt++){let Ht=rt[gt],At=Math.floor(Ht.start/4),Mt=Math.ceil(Ht.count/4),Xt=At%A.width,G=Math.floor(At/A.width),pt=Mt,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,Xt,G,pt,dt,Z,ot,A.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ft)}}function B(F,A,Z){let ot=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=n.TEXTURE_3D);let ct=at(F,A),rt=A.source;e.bindTexture(ot,F.__webglTexture,n.TEXTURE0+Z);let Ot=i.get(rt);if(rt.version!==Ot.__version||ct===!0){e.activeTexture(n.TEXTURE0+Z);let xt=ae.getPrimaries(ae.workingColorSpace),Pt=A.colorSpace===qi?null:ae.getPrimaries(A.colorSpace),Ft=A.colorSpace===qi||xt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let gt=x(A.image,!1,s.maxTextureSize);gt=ie(A,gt);let St=r.convert(A.format,A.colorSpace),Ht=r.convert(A.type),At=_(A.internalFormat,St,Ht,A.colorSpace,A.isVideoTexture);et(ot,A);let Mt,Xt=A.mipmaps,G=A.isVideoTexture!==!0,pt=Ot.__version===void 0||ct===!0,dt=rt.dataReady,It=b(A,gt);if(A.isDepthTexture)At=y(A.format===mo,A.type),pt&&(G?e.texStorage2D(n.TEXTURE_2D,1,At,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,At,gt.width,gt.height,0,St,Ht,null));else if(A.isDataTexture)if(Xt.length>0){G&&pt&&e.texStorage2D(n.TEXTURE_2D,It,At,Xt[0].width,Xt[0].height);for(let ft=0,lt=Xt.length;ft<lt;ft++)Mt=Xt[ft],G?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,St,Ht,Mt.data):e.texImage2D(n.TEXTURE_2D,ft,At,Mt.width,Mt.height,0,St,Ht,Mt.data);A.generateMipmaps=!1}else G?(pt&&e.texStorage2D(n.TEXTURE_2D,It,At,gt.width,gt.height),dt&&Y(A,gt,St,Ht)):e.texImage2D(n.TEXTURE_2D,0,At,gt.width,gt.height,0,St,Ht,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){G&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,At,Xt[0].width,Xt[0].height,gt.depth);for(let ft=0,lt=Xt.length;ft<lt;ft++)if(Mt=Xt[ft],A.format!==Kn)if(St!==null)if(G){if(dt)if(A.layerUpdates.size>0){let Dt=ad(Mt.width,Mt.height,A.format,A.type);for(let qt of A.layerUpdates){let ue=Mt.data.subarray(qt*Dt/Mt.data.BYTES_PER_ELEMENT,(qt+1)*Dt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,qt,Mt.width,Mt.height,1,St,ue)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,gt.depth,St,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,At,Mt.width,Mt.height,gt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,gt.depth,St,Ht,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,At,Mt.width,Mt.height,gt.depth,0,St,Ht,Mt.data)}else{G&&pt&&e.texStorage2D(n.TEXTURE_2D,It,At,Xt[0].width,Xt[0].height);for(let ft=0,lt=Xt.length;ft<lt;ft++)Mt=Xt[ft],A.format!==Kn?St!==null?G?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,St,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,At,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,St,Ht,Mt.data):e.texImage2D(n.TEXTURE_2D,ft,At,Mt.width,Mt.height,0,St,Ht,Mt.data)}else if(A.isDataArrayTexture)if(G){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,At,gt.width,gt.height,gt.depth),dt)if(A.layerUpdates.size>0){let ft=ad(gt.width,gt.height,A.format,A.type);for(let lt of A.layerUpdates){let Dt=gt.data.subarray(lt*ft/gt.data.BYTES_PER_ELEMENT,(lt+1)*ft/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,gt.width,gt.height,1,St,Ht,Dt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,St,Ht,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,gt.width,gt.height,gt.depth,0,St,Ht,gt.data);else if(A.isData3DTexture)G?(pt&&e.texStorage3D(n.TEXTURE_3D,It,At,gt.width,gt.height,gt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,St,Ht,gt.data)):e.texImage3D(n.TEXTURE_3D,0,At,gt.width,gt.height,gt.depth,0,St,Ht,gt.data);else if(A.isFramebufferTexture){if(pt)if(G)e.texStorage2D(n.TEXTURE_2D,It,At,gt.width,gt.height);else{let ft=gt.width,lt=gt.height;for(let Dt=0;Dt<It;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,At,ft,lt,0,St,Ht,null),ft>>=1,lt>>=1}}else if(Xt.length>0){if(G&&pt){let ft=he(Xt[0]);e.texStorage2D(n.TEXTURE_2D,It,At,ft.width,ft.height)}for(let ft=0,lt=Xt.length;ft<lt;ft++)Mt=Xt[ft],G?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,St,Ht,Mt):e.texImage2D(n.TEXTURE_2D,ft,At,St,Ht,Mt);A.generateMipmaps=!1}else if(G){if(pt){let ft=he(gt);e.texStorage2D(n.TEXTURE_2D,It,At,ft.width,ft.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Ht,gt)}else e.texImage2D(n.TEXTURE_2D,0,At,St,Ht,gt);p(A)&&d(ot),Ot.__version=rt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function H(F,A,Z){if(A.image.length!==6)return;let ot=at(F,A),ct=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Z);let rt=i.get(ct);if(ct.version!==rt.__version||ot===!0){e.activeTexture(n.TEXTURE0+Z);let Ot=ae.getPrimaries(ae.workingColorSpace),xt=A.colorSpace===qi?null:ae.getPrimaries(A.colorSpace),Pt=A.colorSpace===qi||Ot===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Ft=A.isCompressedTexture||A.image[0].isCompressedTexture,gt=A.image[0]&&A.image[0].isDataTexture,St=[];for(let lt=0;lt<6;lt++)!Ft&&!gt?St[lt]=x(A.image[lt],!0,s.maxCubemapSize):St[lt]=gt?A.image[lt].image:A.image[lt],St[lt]=ie(A,St[lt]);let Ht=St[0],At=r.convert(A.format,A.colorSpace),Mt=r.convert(A.type),Xt=_(A.internalFormat,At,Mt,A.colorSpace),G=A.isVideoTexture!==!0,pt=rt.__version===void 0||ot===!0,dt=ct.dataReady,It=b(A,Ht);et(n.TEXTURE_CUBE_MAP,A);let ft;if(Ft){G&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Xt,Ht.width,Ht.height);for(let lt=0;lt<6;lt++){ft=St[lt].mipmaps;for(let Dt=0;Dt<ft.length;Dt++){let qt=ft[Dt];A.format!==Kn?At!==null?G?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,qt.width,qt.height,At,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,Xt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,qt.width,qt.height,At,Mt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,Xt,qt.width,qt.height,0,At,Mt,qt.data)}}}else{if(ft=A.mipmaps,G&&pt){ft.length>0&&It++;let lt=he(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Xt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(gt){G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,St[lt].width,St[lt].height,At,Mt,St[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Xt,St[lt].width,St[lt].height,0,At,Mt,St[lt].data);for(let Dt=0;Dt<ft.length;Dt++){let ue=ft[Dt].image[lt].image;G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,ue.width,ue.height,At,Mt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,Xt,ue.width,ue.height,0,At,Mt,ue.data)}}else{G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,At,Mt,St[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Xt,At,Mt,St[lt]);for(let Dt=0;Dt<ft.length;Dt++){let qt=ft[Dt];G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,At,Mt,qt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,Xt,At,Mt,qt.image[lt])}}}p(A)&&d(n.TEXTURE_CUBE_MAP),rt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function j(F,A,Z,ot,ct,rt){let Ot=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),Pt=_(Z.internalFormat,Ot,xt,Z.colorSpace),Ft=i.get(A),gt=i.get(Z);if(gt.__renderTarget=A,!Ft.__hasExternalTextures){let St=Math.max(1,A.width>>rt),Ht=Math.max(1,A.height>>rt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,rt,Pt,St,Ht,A.depth,0,Ot,xt,null):e.texImage2D(ct,rt,Pt,St,Ht,0,Ot,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Rt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,ct,gt.__webglTexture,0,$t(A)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,ct,gt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(F,A,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let ot=A.depthTexture,ct=ot&&ot.isDepthTexture?ot.type:null,rt=y(A.stencilBuffer,ct),Ot=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=$t(A);Rt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,rt,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,rt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,rt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,F)}else{let ot=A.textures;for(let ct=0;ct<ot.length;ct++){let rt=ot[ct],Ot=r.convert(rt.format,rt.colorSpace),xt=r.convert(rt.type),Pt=_(rt.internalFormat,Ot,xt,rt.colorSpace),Ft=$t(A);Z&&Rt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Pt,A.width,A.height):Rt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,Pt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=i.get(A.depthTexture);ot.__renderTarget=A,(!ot.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),T(A.depthTexture,0);let ct=ot.__webglTexture,rt=$t(A);if(A.depthTexture.format===qr)Rt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(A.depthTexture.format===mo)Rt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function st(F){let A=i.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ot=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",ct)};ot.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=ot}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ot=F.texture.mipmaps;ot&&ot.length>0?K(A.__webglFramebuffer[0],F):K(A.__webglFramebuffer,F)}else if(Z){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=n.createRenderbuffer(),it(A.__webglDepthbuffer[ot],F,!1);else{let ct=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,rt)}}else{let ot=F.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),it(A.__webglDepthbuffer,F,!1);else{let ct=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(F,A,Z){let ot=i.get(F);A!==void 0&&j(ot.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&st(F)}function D(F){let A=F.texture,Z=i.get(F),ot=i.get(A);F.addEventListener("dispose",E);let ct=F.textures,rt=F.isWebGLCubeRenderTarget===!0,Ot=ct.length>1;if(Ot||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=A.version,o.memory.textures++),rt){Z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[xt]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)Z.__webglFramebuffer[xt][Pt]=n.createFramebuffer()}else Z.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)Z.__webglFramebuffer[xt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let xt=0,Pt=ct.length;xt<Pt;xt++){let Ft=i.get(ct[xt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Rt(F)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let xt=0;xt<ct.length;xt++){let Pt=ct[xt];Z.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt]);let Ft=r.convert(Pt.format,Pt.colorSpace),gt=r.convert(Pt.type),St=_(Pt.internalFormat,Ft,gt,Pt.colorSpace,F.isXRRenderTarget===!0),Ht=$t(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,St,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),it(Z.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),et(n.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)j(Z.__webglFramebuffer[xt][Pt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt);else j(Z.__webglFramebuffer[xt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);p(A)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let xt=0,Pt=ct.length;xt<Pt;xt++){let Ft=ct[xt],gt=i.get(Ft),St=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(St=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,gt.__webglTexture),et(St,Ft),j(Z.__webglFramebuffer,F,Ft,n.COLOR_ATTACHMENT0+xt,St,0),p(Ft)&&d(St)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ot.__webglTexture),et(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)j(Z.__webglFramebuffer[Pt],F,A,n.COLOR_ATTACHMENT0,xt,Pt);else j(Z.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,xt,0);p(A)&&d(xt),e.unbindTexture()}F.depthBuffer&&st(F)}function mt(F){let A=F.textures;for(let Z=0,ot=A.length;Z<ot;Z++){let ct=A[Z];if(p(ct)){let rt=v(F),Ot=i.get(ct).__webglTexture;e.bindTexture(rt,Ot),d(rt),e.unbindTexture()}}}let ht=[],_t=[];function vt(F){if(F.samples>0){if(Rt(F)===!1){let A=F.textures,Z=F.width,ot=F.height,ct=n.COLOR_BUFFER_BIT,rt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(F),xt=A.length>1;if(xt)for(let Ft=0;Ft<A.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let Pt=F.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ft=0;Ft<A.length;Ft++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ft]);let gt=i.get(A[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,Z,ot,0,0,Z,ot,ct,n.NEAREST),c===!0&&(ht.length=0,_t.length=0,ht.push(n.COLOR_ATTACHMENT0+Ft),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ht.push(rt),_t.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,_t)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Ft=0;Ft<A.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ft]);let gt=i.get(A[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function $t(F){return Math.min(s.maxSamples,F.samples)}function Rt(F){let A=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Lt(F){let A=o.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function ie(F,A){let Z=F.colorSpace,ot=F.format,ct=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==Xs&&Z!==qi&&(ae.getTransfer(Z)===pe?(ot!==Kn||ct!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function he(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=T,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=U,this.rebindTextures=Et,this.setupRenderTarget=D,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Rt}function hM(n,t){function e(i,s=qi){let r,o=ae.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xu)return n.BYTE;if(i===qu)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===ws)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===fo)return n.HALF_FLOAT;if(i===ju)return n.ALPHA;if(i===Ku)return n.RGB;if(i===Kn)return n.RGBA;if(i===qr)return n.DEPTH_COMPONENT;if(i===mo)return n.DEPTH_STENCIL;if(i===Dl)return n.RED;if(i===Ul)return n.RED_INTEGER;if(i===Ju)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Da||i===Ua||i===Na||i===Fa)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Bl||i===zl||i===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Hl||i===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===Hl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===jl||i===Kl||i===Jl||i===$l||i===Ql||i===th||i===eh||i===nh||i===ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ql)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ih)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===rh||i===oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sh)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===ch||i===lh||i===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new On({vertexShader:uM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends Mi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new vd,d={},v=e.getContextAttributes(),_=null,y=null,b=[],S=[],E=new yt,R=null,w=new wn;w.viewport=new Pe;let M=new wn;M.viewport=new Pe;let C=[w,M],I=new yl,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let H=b[B];return H===void 0&&(H=new Jr,b[B]=H),H.getTargetRaySpace()},this.getControllerGrip=function(B){let H=b[B];return H===void 0&&(H=new Jr,b[B]=H),H.getGripSpace()},this.getHand=function(B){let H=b[B];return H===void 0&&(H=new Jr,b[B]=H),H.getHandSpace()};function T(B){let H=S.indexOf(B.inputSource);if(H===-1)return;let j=b[H];j!==void 0&&(j.update(B.inputSource,B.frame,l||o),j.dispatchEvent({type:B.type,data:B.inputSource}))}function N(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let B=0;B<b.length;B++){let H=S[B];H!==null&&(S[B]=null,b[B].disconnect(H))}L=null,O=null,p.reset();for(let B in d)delete d[B];t.setRenderTarget(_),m=null,f=null,u=null,s=null,y=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,it=null,K=null;v.depth&&(K=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=v.stencil?mo:qr,it=v.stencil?po:ws);let st={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(st),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new bi(f.textureWidth,f.textureHeight,{format:Kn,type:ui,depthTexture:new pa(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new bi(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(B){for(let H=0;H<B.removed.length;H++){let j=B.removed[H],it=S.indexOf(j);it>=0&&(S[it]=null,b[it].disconnect(j))}for(let H=0;H<B.added.length;H++){let j=B.added[H],it=S.indexOf(j);if(it===-1){for(let st=0;st<b.length;st++)if(st>=S.length){S.push(j),it=st;break}else if(S[st]===null){S[st]=j,it=st;break}if(it===-1)break}let K=b[it];K&&K.connect(j)}}let U=new z,X=new z;function k(B,H,j){U.setFromMatrixPosition(H.matrixWorld),X.setFromMatrixPosition(j.matrixWorld);let it=U.distanceTo(X),K=H.projectionMatrix.elements,st=j.projectionMatrix.elements,Et=K[14]/(K[10]-1),D=K[14]/(K[10]+1),mt=(K[9]+1)/K[5],ht=(K[9]-1)/K[5],_t=(K[8]-1)/K[0],vt=(st[8]+1)/st[0],$t=Et*_t,Rt=Et*vt,Lt=it/(-_t+vt),ie=Lt*-_t;if(H.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ie),B.translateZ(Lt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),K[10]===-1)B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let he=Et+Lt,F=D+Lt,A=$t-ie,Z=Rt+(it-ie),ot=mt*D/F*he,ct=ht*D/F*he;B.projectionMatrix.makePerspective(A,Z,ot,ct,he,F),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function J(B,H){H===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(H.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let H=B.near,j=B.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(j=p.depthFar)),I.near=M.near=w.near=H,I.far=M.far=w.far=j,(L!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,O=I.far),I.layers.mask=B.layers.mask|6,w.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let it=B.parent,K=I.cameras;J(I,it);for(let st=0;st<K.length;st++)J(K[st],it);K.length===2?k(I,w,M):I.projectionMatrix.copy(w.projectionMatrix),et(B,I,it)};function et(B,H,j){j===null?B.matrix.copy(H.matrixWorld):(B.matrix.copy(j.matrixWorld),B.matrix.invert(),B.matrix.multiply(H.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Yr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(B){return d[B]};let at=null;function nt(B,H){if(h=H.getViewerPose(l||o),g=H,h!==null){let j=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let it=!1;j.length!==I.cameras.length&&(I.cameras.length=0,it=!0);for(let D=0;D<j.length;D++){let mt=j[D],ht=null;if(m!==null)ht=m.getViewport(mt);else{let vt=u.getViewSubImage(f,mt);ht=vt.viewport,D===0&&(t.setRenderTargetTextures(y,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(y))}let _t=C[D];_t===void 0&&(_t=new wn,_t.layers.enable(D),_t.viewport=new Pe,C[D]=_t),_t.matrix.fromArray(mt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(mt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(ht.x,ht.y,ht.width,ht.height),D===0&&(I.matrix.copy(_t.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),it===!0&&I.cameras.push(_t)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(j[0]);D&&D.isValid&&D.texture&&p.init(D,s.renderState)}if(K&&K.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<j.length;D++){let mt=j[D].camera;if(mt){let ht=d[mt];ht||(ht=new ma,d[mt]=ht);let _t=u.getCameraImage(mt);ht.sourceTexture=_t}}}}for(let j=0;j<b.length;j++){let it=S[j],K=b[j];it!==null&&K!==void 0&&K.update(it,H,l||o)}at&&at(B,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let Y=new Am;Y.setAnimationLoop(nt),this.setAnimationLoop=function(B){at=B},this.dispose=function(){}}},ir=new li,fM=new le;function pM(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,id(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,v,_):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===cn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===cn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),_=v.envMap,y=v.envMapRotation;_&&(p.envMap.value=_,ir.copy(y),ir.x*=-1,ir.y*=-1,ir.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),p.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(ir)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,v,_){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=_*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===cn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",p));let b=_.program;i.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let y=n.createBuffer(),b=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,E=y.length;S<E;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,M=R.length;w<M;w++){let C=R[w];if(m(C,S,w,b)===!0){let I=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],O=0;for(let T=0;T<L.length;T++){let N=L[T],V=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,I+O,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,O),O+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,_,y,b){let S=v.value,E=_+"_"+y;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let R=b[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return b[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(v){let _=v.uniforms,y=0,b=16;for(let E=0,R=_.length;E<R;E++){let w=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,C=w.length;M<C;M++){let I=w[M],L=Array.isArray(I.value)?I.value:[I.value];for(let O=0,T=L.length;O<T;O++){let N=L[O],V=x(N),U=y%b,X=U%V.boundary,k=U+X;y+=X,k!==0&&b-k<V.storage&&(y+=b-k),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=V.storage}}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Ba=class{constructor(t={}){let{canvas:e=jp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=yn;let S=0,E=0,R=null,w=-1,M=null,C=new Pe,I=new Pe,L=null,O=new Nt(0),T=0,N=e.width,V=e.height,U=1,X=null,k=null,J=new Pe(0,0,N,V),et=new Pe(0,0,N,V),at=!1,nt=new to,Y=!1,B=!1,H=new le,j=new z,it=new Pe,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function Et(){return R===null?U:1}let D=i;function mt(P,q){return e.getContext(P,q)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){let q="webgl2";if(D=mt(q,P),D===null)throw mt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ht,_t,vt,$t,Rt,Lt,ie,he,F,A,Z,ot,ct,rt,Ot,xt,Pt,Ft,gt,St,Ht,At,Mt,Xt;function G(){ht=new Dy(D),ht.init(),At=new hM(D,ht),_t=new Ey(D,ht,t,At),vt=new cM(D,ht),_t.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),$t=new Fy(D),Rt=new jv,Lt=new lM(D,ht,vt,Rt,_t,At,$t),ie=new Cy(y),he=new Ly(y),F=new H1(D),Mt=new wy(D,F),A=new Uy(D,F,$t,Mt),Z=new By(D,A,F,$t),gt=new Oy(D,_t,Lt),xt=new Ay(Rt),ot=new Zv(y,ie,he,ht,_t,Mt,xt),ct=new pM(y,Rt),rt=new Jv,Ot=new iM(ht),Ft=new Sy(y,ie,he,vt,Z,m,c),Pt=new oM(y,Z,_t),Xt=new mM(D,$t,_t,vt),St=new Ty(D,ht,$t),Ht=new Ny(D,ht,$t),$t.programs=ot.programs,y.capabilities=_t,y.extensions=ht,y.properties=Rt,y.renderLists=rt,y.shadowMap=Pt,y.state=vt,y.info=$t}G();let pt=new Md(y,D);this.xr=pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=ht.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ht.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(N,V,!1))},this.getSize=function(P){return P.set(N,V)},this.setSize=function(P,q,Q=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,V=q,e.width=Math.floor(P*U),e.height=Math.floor(q*U),Q===!0&&(e.style.width=P+"px",e.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(N*U,V*U).floor()},this.setDrawingBufferSize=function(P,q,Q){N=P,V=q,U=Q,e.width=Math.floor(P*Q),e.height=Math.floor(q*Q),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(J)},this.setViewport=function(P,q,Q,tt){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,q,Q,tt),vt.viewport(C.copy(J).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(et)},this.setScissor=function(P,q,Q,tt){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,q,Q,tt),vt.scissor(I.copy(et).multiplyScalar(U).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(P){vt.setScissorTest(at=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){k=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,Q=!0){let tt=0;if(P){let W=!1;if(R!==null){let ut=R.texture.format;W=ut===Fl||ut===Nl||ut===Ul}if(W){let ut=R.texture.type,bt=ut===ui||ut===ws||ut===uo||ut===po||ut===Il||ut===Ll,Ut=Ft.getClearColor(),Tt=Ft.getClearAlpha(),zt=Ut.r,Gt=Ut.g,Bt=Ut.b;bt?(g[0]=zt,g[1]=Gt,g[2]=Bt,g[3]=Tt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=zt,x[1]=Gt,x[2]=Bt,x[3]=Tt,D.clearBufferiv(D.COLOR,0,x))}else tt|=D.COLOR_BUFFER_BIT}q&&(tt|=D.DEPTH_BUFFER_BIT),Q&&(tt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ft.dispose(),rt.dispose(),Ot.dispose(),Rt.dispose(),ie.dispose(),he.dispose(),Z.dispose(),Mt.dispose(),Xt.dispose(),ot.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Wn),pt.removeEventListener("sessionend",Rn),Ri.stop()};function dt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=$t.autoReset,q=Pt.enabled,Q=Pt.autoUpdate,tt=Pt.needsUpdate,W=Pt.type;G(),$t.autoReset=P,Pt.enabled=q,Pt.autoUpdate=Q,Pt.needsUpdate=tt,Pt.type=W}function ft(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function lt(P){let q=P.target;q.removeEventListener("dispose",lt),Dt(q)}function Dt(P){qt(P),Rt.remove(P)}function qt(P){let q=Rt.get(P).programs;q!==void 0&&(q.forEach(function(Q){ot.releaseProgram(Q)}),P.isShaderMaterial&&ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,Q,tt,W,ut){q===null&&(q=K);let bt=W.isMesh&&W.matrixWorld.determinant()<0,Ut=en(P,q,Q,tt,W);vt.setMaterial(tt,bt);let Tt=Q.index,zt=1;if(tt.wireframe===!0){if(Tt=A.getWireframeAttribute(Q),Tt===void 0)return;zt=2}let Gt=Q.drawRange,Bt=Q.attributes.position,jt=Gt.start*zt,oe=(Gt.start+Gt.count)*zt;ut!==null&&(jt=Math.max(jt,ut.start*zt),oe=Math.min(oe,(ut.start+ut.count)*zt)),Tt!==null?(jt=Math.max(jt,0),oe=Math.min(oe,Tt.count)):Bt!=null&&(jt=Math.max(jt,0),oe=Math.min(oe,Bt.count));let _e=oe-jt;if(_e<0||_e===1/0)return;Mt.setup(W,tt,Ut,Q,Tt);let de,te=St;if(Tt!==null&&(de=F.get(Tt),te=Ht,te.setIndex(de)),W.isMesh)tt.wireframe===!0?(vt.setLineWidth(tt.wireframeLinewidth*Et()),te.setMode(D.LINES)):te.setMode(D.TRIANGLES);else if(W.isLine){let Vt=tt.linewidth;Vt===void 0&&(Vt=1),vt.setLineWidth(Vt*Et()),W.isLineSegments?te.setMode(D.LINES):W.isLineLoop?te.setMode(D.LINE_LOOP):te.setMode(D.LINE_STRIP)}else W.isPoints?te.setMode(D.POINTS):W.isSprite&&te.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))te.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Vt=W._multiDrawStarts,ye=W._multiDrawCounts,se=W._multiDrawCount,ve=Tt?F.get(Tt).bytesPerElement:1,un=Rt.get(tt).currentProgram.getUniforms();for(let Ue=0;Ue<se;Ue++)un.setValue(D,"_gl_DrawID",Ue),te.render(Vt[Ue]/ve,ye[Ue])}else if(W.isInstancedMesh)te.renderInstances(jt,_e,W.count);else if(Q.isInstancedBufferGeometry){let Vt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ye=Math.min(Q.instanceCount,Vt);te.renderInstances(jt,_e,ye)}else te.render(jt,_e)};function ue(P,q,Q){P.transparent===!0&&P.side===De&&P.forceSinglePass===!1?(P.side=cn,P.needsUpdate=!0,Us(P,q,Q),P.side=ai,P.needsUpdate=!0,Us(P,q,Q),P.side=De):Us(P,q,Q)}this.compile=function(P,q,Q=null){Q===null&&(Q=P),d=Ot.get(Q),d.init(q),_.push(d),Q.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),P!==Q&&P.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let tt=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let bt=0;bt<ut.length;bt++){let Ut=ut[bt];ue(Ut,Q,W),tt.add(Ut)}else ue(ut,Q,W),tt.add(ut)}),d=_.pop(),tt},this.compileAsync=function(P,q,Q=null){let tt=this.compile(P,q,Q);return new Promise(W=>{function ut(){if(tt.forEach(function(bt){Rt.get(bt).currentProgram.isReady()&&tt.delete(bt)}),tt.size===0){W(P);return}setTimeout(ut,10)}ht.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ce=null;function ti(P){ce&&ce(P)}function Wn(){Ri.stop()}function Rn(){Ri.start()}let Ri=new Am;Ri.setAnimationLoop(ti),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(P){ce=P,pt.setAnimationLoop(P),P===null?Ri.stop():Ri.start()},pt.addEventListener("sessionstart",Wn),pt.addEventListener("sessionend",Rn),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,q,R),d=Ot.get(P,_.length),d.init(q),_.push(d),H.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),nt.setFromProjectionMatrix(H,oi,q.reversedDepth),B=this.localClippingEnabled,Y=xt.init(this.clippingPlanes,B),p=rt.get(P,v.length),p.init(),v.push(p),pt.enabled===!0&&pt.isPresenting===!0){let ut=y.xr.getDepthSensingMesh();ut!==null&&ei(ut,q,-1/0,y.sortObjects)}ei(P,q,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(X,k),st=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,st&&Ft.addToRenderList(p,P),this.info.render.frame++,Y===!0&&xt.beginShadows();let Q=d.state.shadowsArray;Pt.render(Q,P,q),Y===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=p.opaque,W=p.transmissive;if(d.setupLights(),q.isArrayCamera){let ut=q.cameras;if(W.length>0)for(let bt=0,Ut=ut.length;bt<Ut;bt++){let Tt=ut[bt];yr(tt,W,P,Tt)}st&&Ft.render(P);for(let bt=0,Ut=ut.length;bt<Ut;bt++){let Tt=ut[bt];Ds(p,P,Tt,Tt.viewport)}}else W.length>0&&yr(tt,W,P,q),st&&Ft.render(P),Ds(p,P,q);R!==null&&E===0&&(Lt.updateMultisampleRenderTarget(R),Lt.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(y,P,q),Mt.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(d=_[_.length-1],Y===!0&&xt.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function ei(P,q,Q,tt){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||nt.intersectsSprite(P)){tt&&it.setFromMatrixPosition(P.matrixWorld).applyMatrix4(H);let bt=Z.update(P),Ut=P.material;Ut.visible&&p.push(P,bt,Ut,Q,it.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||nt.intersectsObject(P))){let bt=Z.update(P),Ut=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),it.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),it.copy(bt.boundingSphere.center)),it.applyMatrix4(P.matrixWorld).applyMatrix4(H)),Array.isArray(Ut)){let Tt=bt.groups;for(let zt=0,Gt=Tt.length;zt<Gt;zt++){let Bt=Tt[zt],jt=Ut[Bt.materialIndex];jt&&jt.visible&&p.push(P,bt,jt,Q,it.z,Bt)}}else Ut.visible&&p.push(P,bt,Ut,Q,it.z,null)}}let ut=P.children;for(let bt=0,Ut=ut.length;bt<Ut;bt++)ei(ut[bt],q,Q,tt)}function Ds(P,q,Q,tt){let W=P.opaque,ut=P.transmissive,bt=P.transparent;d.setupLightsView(Q),Y===!0&&xt.setGlobalState(y.clippingPlanes,Q),tt&&vt.viewport(C.copy(tt)),W.length>0&&Pi(W,q,Q),ut.length>0&&Pi(ut,q,Q),bt.length>0&&Pi(bt,q,Q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function yr(P,q,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new bi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?fo:ui,minFilter:Ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ut=d.state.transmissionRenderTarget[tt.id],bt=tt.viewport||C;ut.setSize(bt.z*y.transmissionResolutionScale,bt.w*y.transmissionResolutionScale);let Ut=y.getRenderTarget(),Tt=y.getActiveCubeFace(),zt=y.getActiveMipmapLevel();y.setRenderTarget(ut),y.getClearColor(O),T=y.getClearAlpha(),T<1&&y.setClearColor(16777215,.5),y.clear(),st&&Ft.render(Q);let Gt=y.toneMapping;y.toneMapping=Xi;let Bt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),Y===!0&&xt.setGlobalState(y.clippingPlanes,tt),Pi(P,Q,tt),Lt.updateMultisampleRenderTarget(ut),Lt.updateRenderTargetMipmap(ut),ht.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let oe=0,_e=q.length;oe<_e;oe++){let de=q[oe],te=de.object,Vt=de.geometry,ye=de.material,se=de.group;if(ye.side===De&&te.layers.test(tt.layers)){let ve=ye.side;ye.side=cn,ye.needsUpdate=!0,Uo(te,Q,tt,Vt,ye,se),ye.side=ve,ye.needsUpdate=!0,jt=!0}}jt===!0&&(Lt.updateMultisampleRenderTarget(ut),Lt.updateRenderTargetMipmap(ut))}y.setRenderTarget(Ut,Tt,zt),y.setClearColor(O,T),Bt!==void 0&&(tt.viewport=Bt),y.toneMapping=Gt}function Pi(P,q,Q){let tt=q.isScene===!0?q.overrideMaterial:null;for(let W=0,ut=P.length;W<ut;W++){let bt=P[W],Ut=bt.object,Tt=bt.geometry,zt=bt.group,Gt=bt.material;Gt.allowOverride===!0&&tt!==null&&(Gt=tt),Ut.layers.test(Q.layers)&&Uo(Ut,q,Q,Tt,Gt,zt)}}function Uo(P,q,Q,tt,W,ut){P.onBeforeRender(y,q,Q,tt,W,ut),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(y,q,Q,tt,P,ut),W.transparent===!0&&W.side===De&&W.forceSinglePass===!1?(W.side=cn,W.needsUpdate=!0,y.renderBufferDirect(Q,q,tt,W,P,ut),W.side=ai,W.needsUpdate=!0,y.renderBufferDirect(Q,q,tt,W,P,ut),W.side=De):y.renderBufferDirect(Q,q,tt,W,P,ut),P.onAfterRender(y,q,Q,tt,W,ut)}function Us(P,q,Q){q.isScene!==!0&&(q=K);let tt=Rt.get(P),W=d.state.lights,ut=d.state.shadowsArray,bt=W.state.version,Ut=ot.getParameters(P,W.state,ut,q,Q),Tt=ot.getProgramCacheKey(Ut),zt=tt.programs;tt.environment=P.isMeshStandardMaterial?q.environment:null,tt.fog=q.fog,tt.envMap=(P.isMeshStandardMaterial?he:ie).get(P.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,zt===void 0&&(P.addEventListener("dispose",lt),zt=new Map,tt.programs=zt);let Gt=zt.get(Tt);if(Gt!==void 0){if(tt.currentProgram===Gt&&tt.lightsStateVersion===bt)return Oe(P,Ut),Gt}else Ut.uniforms=ot.getUniforms(P),P.onBeforeCompile(Ut,y),Gt=ot.acquireProgram(Ut,Tt),zt.set(Tt,Gt),tt.uniforms=Ut.uniforms;let Bt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Bt.clippingPlanes=xt.uniform),Oe(P,Ut),tt.needsLights=Mr(P),tt.lightsStateVersion=bt,tt.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=Gt,tt.uniformsList=null,Gt}function vr(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=_o.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Oe(P,q){let Q=Rt.get(P);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function en(P,q,Q,tt,W){q.isScene!==!0&&(q=K),Lt.resetTextureUnits();let ut=q.fog,bt=tt.isMeshStandardMaterial?q.environment:null,Ut=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xs,Tt=(tt.isMeshStandardMaterial?he:ie).get(tt.envMap||bt),zt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Gt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Bt=!!Q.morphAttributes.position,jt=!!Q.morphAttributes.normal,oe=!!Q.morphAttributes.color,_e=Xi;tt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=y.toneMapping);let de=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,te=de!==void 0?de.length:0,Vt=Rt.get(tt),ye=d.state.lights;if(Y===!0&&(B===!0||P!==M)){let nn=P===M&&tt.id===w;xt.setState(tt,P,nn)}let se=!1;tt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ye.state.version||Vt.outputColorSpace!==Ut||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isBatchedMesh&&Vt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Vt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Vt.instancingMorph===!1&&W.morphTexture!==null||Vt.envMap!==Tt||tt.fog===!0&&Vt.fog!==ut||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==xt.numPlanes||Vt.numIntersection!==xt.numIntersection)||Vt.vertexAlphas!==zt||Vt.vertexTangents!==Gt||Vt.morphTargets!==Bt||Vt.morphNormals!==jt||Vt.morphColors!==oe||Vt.toneMapping!==_e||Vt.morphTargetsCount!==te)&&(se=!0):(se=!0,Vt.__version=tt.version);let ve=Vt.currentProgram;se===!0&&(ve=Us(tt,q,W));let un=!1,Ue=!1,Pn=!1,Me=ve.getUniforms(),dn=Vt.uniforms;if(vt.useProgram(ve.program)&&(un=!0,Ue=!0,Pn=!0),tt.id!==w&&(w=tt.id,Ue=!0),un||M!==P){vt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",P.projectionMatrix),Me.setValue(D,"viewMatrix",P.matrixWorldInverse);let sn=Me.map.cameraPosition;sn!==void 0&&sn.setValue(D,j.setFromMatrixPosition(P.matrixWorld)),_t.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Me.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Ue=!0,Pn=!0)}if(W.isSkinnedMesh){Me.setOptional(D,W,"bindMatrix"),Me.setOptional(D,W,"bindMatrixInverse");let nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Me.setValue(D,"boneTexture",nn.boneTexture,Lt))}W.isBatchedMesh&&(Me.setOptional(D,W,"batchingTexture"),Me.setValue(D,"batchingTexture",W._matricesTexture,Lt),Me.setOptional(D,W,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",W._indirectTexture,Lt),Me.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",W._colorsTexture,Lt));let fn=Q.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&gt.update(W,Q,ve),(Ue||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,Me.setValue(D,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(dn.envMap.value=Tt,dn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&q.environment!==null&&(dn.envMapIntensity.value=q.environmentIntensity),Ue&&(Me.setValue(D,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&Ns(dn,Pn),ut&&tt.fog===!0&&ct.refreshFogUniforms(dn,ut),ct.refreshMaterialUniforms(dn,tt,U,V,d.state.transmissionRenderTarget[P.id]),_o.upload(D,vr(Vt),dn,Lt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(_o.upload(D,vr(Vt),dn,Lt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Me.setValue(D,"center",W.center),Me.setValue(D,"modelViewMatrix",W.modelViewMatrix),Me.setValue(D,"normalMatrix",W.normalMatrix),Me.setValue(D,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let nn=tt.uniformsGroups;for(let sn=0,Qi=nn.length;sn<Qi;sn++){let mi=nn[sn];Xt.update(mi,ve),Xt.bind(mi,ve)}}return ve}function Ns(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Mr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,q,Q){let tt=Rt.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Rt.get(P.texture).__webglTexture=q,Rt.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let Q=Rt.get(P);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0};let br=D.createFramebuffer();this.setRenderTarget=function(P,q=0,Q=0){R=P,S=q,E=Q;let tt=!0,W=null,ut=!1,bt=!1;if(P){let Tt=Rt.get(P);if(Tt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(D.FRAMEBUFFER,null),tt=!1;else if(Tt.__webglFramebuffer===void 0)Lt.setupRenderTarget(P);else if(Tt.__hasExternalTextures)Lt.rebindTextures(P,Rt.get(P.texture).__webglTexture,Rt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Bt=P.depthTexture;if(Tt.__boundDepthTexture!==Bt){if(Bt!==null&&Rt.has(Bt)&&(P.width!==Bt.image.width||P.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(P)}}let zt=P.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(bt=!0);let Gt=Rt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Gt[q])?W=Gt[q][Q]:W=Gt[q],ut=!0):P.samples>0&&Lt.useMultisampledRTT(P)===!1?W=Rt.get(P).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[Q]:W=Gt,C.copy(P.viewport),I.copy(P.scissor),L=P.scissorTest}else C.copy(J).multiplyScalar(U).floor(),I.copy(et).multiplyScalar(U).floor(),L=at;if(Q!==0&&(W=br),vt.bindFramebuffer(D.FRAMEBUFFER,W)&&tt&&vt.drawBuffers(P,W),vt.viewport(C),vt.scissor(I),vt.setScissorTest(L),ut){let Tt=Rt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+q,Tt.__webglTexture,Q)}else if(bt){let Tt=q;for(let zt=0;zt<P.textures.length;zt++){let Gt=Rt.get(P.textures[zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+zt,Gt.__webglTexture,Q,Tt)}}else if(P!==null&&Q!==0){let Tt=Rt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(P,q,Q,tt,W,ut,bt,Ut=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt){vt.bindFramebuffer(D.FRAMEBUFFER,Tt);try{let zt=P.textures[Ut],Gt=zt.format,Bt=zt.type;if(!_t.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-tt&&Q>=0&&Q<=P.height-W&&(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(q,Q,tt,W,At.convert(Gt),At.convert(Bt),ut))}finally{let zt=R!==null?Rt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(D.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(P,q,Q,tt,W,ut,bt,Ut=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt)if(q>=0&&q<=P.width-tt&&Q>=0&&Q<=P.height-W){vt.bindFramebuffer(D.FRAMEBUFFER,Tt);let zt=P.textures[Ut],Gt=zt.format,Bt=zt.type;if(!_t.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,jt),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(q,Q,tt,W,At.convert(Gt),At.convert(Bt),0);let oe=R!==null?Rt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(D.FRAMEBUFFER,oe);let _e=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Kp(D,_e,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.deleteBuffer(jt),D.deleteSync(_e),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,Q=0){let tt=Math.pow(2,-Q),W=Math.floor(P.image.width*tt),ut=Math.floor(P.image.height*tt),bt=q!==null?q.x:0,Ut=q!==null?q.y:0;Lt.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,Q,0,0,bt,Ut,W,ut),vt.unbindTexture()};let Sr=D.createFramebuffer(),No=D.createFramebuffer();this.copyTextureToTexture=function(P,q,Q=null,tt=null,W=0,ut=null){ut===null&&(W!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=W,W=0):ut=0);let bt,Ut,Tt,zt,Gt,Bt,jt,oe,_e,de=P.isCompressedTexture?P.mipmaps[ut]:P.image;if(Q!==null)bt=Q.max.x-Q.min.x,Ut=Q.max.y-Q.min.y,Tt=Q.isBox3?Q.max.z-Q.min.z:1,zt=Q.min.x,Gt=Q.min.y,Bt=Q.isBox3?Q.min.z:0;else{let fn=Math.pow(2,-W);bt=Math.floor(de.width*fn),Ut=Math.floor(de.height*fn),P.isDataArrayTexture?Tt=de.depth:P.isData3DTexture?Tt=Math.floor(de.depth*fn):Tt=1,zt=0,Gt=0,Bt=0}tt!==null?(jt=tt.x,oe=tt.y,_e=tt.z):(jt=0,oe=0,_e=0);let te=At.convert(q.format),Vt=At.convert(q.type),ye;q.isData3DTexture?(Lt.setTexture3D(q,0),ye=D.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Lt.setTexture2DArray(q,0),ye=D.TEXTURE_2D_ARRAY):(Lt.setTexture2D(q,0),ye=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,q.unpackAlignment);let se=D.getParameter(D.UNPACK_ROW_LENGTH),ve=D.getParameter(D.UNPACK_IMAGE_HEIGHT),un=D.getParameter(D.UNPACK_SKIP_PIXELS),Ue=D.getParameter(D.UNPACK_SKIP_ROWS),Pn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bt);let Me=P.isDataArrayTexture||P.isData3DTexture,dn=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let fn=Rt.get(P),nn=Rt.get(q),sn=Rt.get(fn.__renderTarget),Qi=Rt.get(nn.__renderTarget);vt.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let mi=0;mi<Tt;mi++)Me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(P).__webglTexture,W,Bt+mi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(q).__webglTexture,ut,_e+mi)),D.blitFramebuffer(zt,Gt,bt,Ut,jt,oe,bt,Ut,D.DEPTH_BUFFER_BIT,D.NEAREST);vt.bindFramebuffer(D.READ_FRAMEBUFFER,null),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||Rt.has(P)){let fn=Rt.get(P),nn=Rt.get(q);vt.bindFramebuffer(D.READ_FRAMEBUFFER,Sr),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,No);for(let sn=0;sn<Tt;sn++)Me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,W,Bt+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,W),dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,ut,_e+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,ut),W!==0?D.blitFramebuffer(zt,Gt,bt,Ut,jt,oe,bt,Ut,D.COLOR_BUFFER_BIT,D.NEAREST):dn?D.copyTexSubImage3D(ye,ut,jt,oe,_e+sn,zt,Gt,bt,Ut):D.copyTexSubImage2D(ye,ut,jt,oe,zt,Gt,bt,Ut);vt.bindFramebuffer(D.READ_FRAMEBUFFER,null),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else dn?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(ye,ut,jt,oe,_e,bt,Ut,Tt,te,Vt,de.data):q.isCompressedArrayTexture?D.compressedTexSubImage3D(ye,ut,jt,oe,_e,bt,Ut,Tt,te,de.data):D.texSubImage3D(ye,ut,jt,oe,_e,bt,Ut,Tt,te,Vt,de):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,jt,oe,bt,Ut,te,Vt,de.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,jt,oe,de.width,de.height,te,de.data):D.texSubImage2D(D.TEXTURE_2D,ut,jt,oe,bt,Ut,te,Vt,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve),D.pixelStorei(D.UNPACK_SKIP_PIXELS,un),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ue),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pn),ut===0&&q.generateMipmaps&&D.generateMipmap(ye),vt.unbindTexture()},this.initRenderTarget=function(P){Rt.get(P).__webglFramebuffer===void 0&&Lt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Lt.setTextureCube(P,0):P.isData3DTexture?Lt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Lt.setTexture2DArray(P,0):Lt.setTexture2D(P,0),vt.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,vt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function Lm(n,t,e){let i=new we;i.visible=!1,n.add(i);let s=document.createElement("button");s.className="pathBadge",s.hidden=!0,s.onclick=e,s.title="Exit path view",t.append(s);let r=[],o=new z(0,1,0),a=new Si(1,1,1,10),c=new no(1,1,12),l=new hi(1,12,8),h=new Ie({color:6290912,depthTest:!1,depthWrite:!1,transparent:!0}),u=new Ie({color:16763467,depthTest:!1,depthWrite:!1,transparent:!0}),f=new Ie({color:404541,depthTest:!1,depthWrite:!1,transparent:!0}),m=null,g=0,x;function p(_,y,b){let S=r[g];return S||(S=new re(_,y),i.add(S),r.push(S)),g++,S.visible=!0,S.geometry=_,S.material=y,S.renderOrder=b,S}function d(_){if(!m)return;let y=Cr(_,_.planted==="both"?_.striking:_.planted||_.striking).find(w=>w.group===m.group&&w.name===m.name);if(!y){i.visible=!1;return}i.visible=!0,g=0;let b=y.path.map(w=>new z(...w)),S=new Fn().setFromPoints(b),E=Math.max(405,S.getSize(new z).length()*1.75);x={center:S.getCenter(new z),h:E};let R=E/515;for(let w=1;w<b.length;w++){let M=b[w-1],C=b[w],I=C.clone().sub(M),L=I.length();if(!(L<1e-6)){I.normalize();for(let[O,T,N]of[[4.5,f,501],[2.5,h,502]]){let V=p(a,T,N);V.position.copy(M).lerp(C,.5),V.quaternion.setFromUnitVectors(o,I),V.scale.set(R*O,L,R*O)}}}for(let w of[0,b.length-1]){let M=b[w],C=b[w?w-1:1],I=p(l,u,503);I.position.copy(M),I.scale.setScalar(5*R);let L=Math.min(M.distanceTo(C)*.32,22*R),O=p(c,u,504);O.position.copy(M).lerp(C,.31),O.quaternion.setFromUnitVectors(o,C.clone().sub(M).normalize()),O.scale.set(.39*L,L,.39*L)}r.slice(g).forEach(w=>w.visible=!1),s.textContent=y.name+" \xB7 "+Math.round(y.length)+" mm  \xD7"}function v(_,y){m=_,s.hidden=!_,i.visible=!!_,x=null,_&&d(y)}return{update:d,select:v,get focus(){return x}}}var Dm={type:"change"},wd={type:"start"},Nm={type:"end"},xh=new ms,Um=new Tn,gM=Math.cos(70*ln.DEG2RAD),Ye=new z,Cn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sd=1e-6,_h=class extends Pa{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new An,this._lastTargetPosition=new z,this._quat=new An().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lo,this._sphericalDelta=new lo,this._scale=1,this._panOffset=new z,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new z,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_M.bind(this),this._onPointerDown=xM.bind(this),this._onPointerUp=yM.bind(this),this._onContextMenu=EM.bind(this),this._onMouseWheel=bM.bind(this),this._onKeyDown=SM.bind(this),this._onTouchStart=wM.bind(this),this._onTouchMove=TM.bind(this),this._onMouseDown=vM.bind(this),this._onMouseMove=MM.bind(this),this._interceptControlDown=AM.bind(this),this._interceptControlUp=CM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dm),this.update(),this.state=me.NONE}update(t=null){let e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Cn:i>Math.PI&&(i-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ye.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(xh.origin.copy(this.object.position),xh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xh.direction))<gM?this.object.lookAt(this.target):(Um.setFromNormalAndCoplanarPoint(this.object.up,this.target),xh.intersectPlane(Um,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sd||this._lastTargetPosition.distanceToSquared(this.target)>Sd?(this.dispatchEvent(Dm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function xM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function _M(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function yM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nm),this.state=me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=me.DOLLY;break;case Ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}break;case Ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wd)}function MM(n){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function bM(n){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(n.preventDefault(),this.dispatchEvent(wd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Nm))}function SM(n){this.enabled!==!1&&this._handleKeyDown(n)}function wM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=me.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=me.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wd)}function TM(n){switch(this._trackPointer(n),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=me.NONE}}function EM(n){this.enabled!==!1&&n.preventDefault()}function AM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function CM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fi=(...n)=>new z(...n),RM=fi(1,0,0),PM=fi(0,0,1),yh=15785142,Fm=15914428,Ei=3322816,or=16032583,Om=14968151;function Bm(n){let t=[],e=n==="ligament",i=n==="muscle",s=n==="neural",r=(T,N,V,U)=>(X,k,J)=>J.set(N,V,U).applyMatrix4(X[T].matrix),o=(T,N,V=0)=>(U,X,k)=>{let J=X[N===1?"left":"right"];k.set(...J[T]),V&&k.addScaledVector(fi(...J.radialAxis),V*X.height/1800)},a=(T,N,V,U,X,k=null,J=null,et=0)=>{t.push({name:T,color:new Nt(N),radius:V,a:U,b:X,c:k,channel:J,side:et})},c=(...T)=>r("trunk0",...T),l=(...T)=>r("pelvis0",...T);e&&(a("Anterior longitudinal ligament",Ei,5,l(-16,0,58),c(-31,0,465),c(-77,0,245)),a("Supraspinous ligament",or,4,l(-79,0,69),c(-91,0,465),c(-161,0,263)));for(let T of[-1,1]){let N=t.length,V=(...Y)=>r("upper"+T,...Y),U=(...Y)=>r("fore"+T,...Y),X=(...Y)=>r("thigh"+T,...Y),k=(...Y)=>r("shin"+T,...Y),J=(...Y)=>r("foot"+T,...Y),et=(...Y)=>r("scapula"+T,...Y),at=o("wrist",T,14),nt=o("wrist",T,-9);if(a("Radius",yh,8,at,U(4,T*13,262),U(13,T*13,134)),a("Ulna",yh,8,nt,U(-9,-T*10,276),U(-7,-T*5,129)),a("Clavicle",yh,9,c(74,T*8,450),et(3,0,25),c(56,T*108,481)),a("Scapular spine",yh,8,et(-65,-T*121,-11),et(5,0,28),et(-60,-T*42,16)),e){let Y=(...B)=>a(...B);Y("Acromioclavicular",or,5,c(34,T*153,475),et(7,0,32)),Y("Coracohumeral",Ei,6,et(26,-T*42,16),V(16,T*18,302)),Y("Inferior glenohumeral",Ei,5,et(-3,-T*21,-17),V(-3,-T*21,281)),Y("Ulnar collateral",or,5,V(3,-T*34,9),U(8,-T*22,235)),Y("Radial collateral",Ei,5,V(1,T*33,9),U(6,T*25,242)),Y("Annular ligament of radius",Ei,3,U(-4,T*7,247),U(14,T*9,248),U(1,T*44,248)),Y("Iliofemoral",or,7,l(36,T*113,42),X(19,T*40,375)),Y("Pubofemoral",Ei,5,l(53,T*60,-29),X(6,T*8,371)),Y("Ischiofemoral",Ei,6,l(-28,T*82,-31),X(-20,T*29,383)),Y("Anterior cruciate",Om,6,X(-12,T*12,16),k(16,0,397)),Y("Posterior cruciate",Om,6,X(10,-T*9,21),k(-17,0,395)),Y("Tibial collateral",or,6,X(0,-T*39,16),k(-4,-T*34,354)),Y("Fibular collateral",or,5,X(0,T*40,18),k(-6,T*30,366)),Y("Patellar ligament",Fm,8,X(42,0,-2),k(25,0,350)),Y("Anterior talofibular",Ei,4,k(-2,T*27,0),J(102,T*19,50)),Y("Calcaneofibular",or,5,k(-4,T*29,2),J(43,T*23,28)),Y("Deltoid ligament",Ei,6,k(0,-T*26,5),J(91,-T*26,33)),Y("Long plantar",Ei,4,J(45,0,12),J(174,0,19))}if(i){let Y=(B,H,j,it,K,st)=>a(B,15500126,j,it,K,st,H,T);Y("Pectoralis major","shoulder",24,c(94,T*15,400),V(17,-T*9,251),c(140,T*118,435)),Y("Latissimus dorsi","shoulder",22,c(-71,T*35,177),V(0,-T*14,262),c(-132,T*148,321)),Y("Supraspinatus","shoulder",12,et(-70,-T*92,14),V(6,T*16,304),et(-50,-T*18,31)),Y("Long head of biceps","elbow",17,et(14,-T*20,9),U(16,T*11,227),V(79,-T*13,160)),Y("Long head of triceps","elbow",19,et(-20,-T*12,-22),U(-24,-T*8,258),V(-74,0,143)),Y("Brachioradialis","elbow",13,V(8,T*21,66),at,U(31,T*51,182)),Y("Pronator teres","wrist",12,V(5,-T*22,6),U(21,T*19,119),U(52,-T*4,192)),Y("Gluteus medius","hips",30,l(-8,T*131,109),X(-8,T*46,390),l(-33,T*173,46)),Y("Rectus femoris","legs",28,l(47,T*106,55),X(44,0,7),X(125,-T*8,237)),Y("Biceps femoris","legs",23,l(-45,T*81,-52),k(-2,T*26,365),X(-117,T*45,164)),Y("Gastrocnemius","legs",26,X(-20,T*15,30),k(-36,0,107),k(-91,T*13,301)),a("Achilles tendon",Fm,8,k(-44,0,144),J(19,0,43),k(-39,0,45))}s&&(a("Brachial plexus",7207150,4,c(-45,T*28,475),V(0,0,318),et(5,-T*52,-8),"arm",T),a("Sciatic nerve",7207150,5,l(-32,T*48,53),X(-24,0,219),X(-45,T*6,394),"lower",T));for(let Y=N;Y<t.length;Y++)t[Y].side=T}let h=10,u=8,f=(h+1)*u,m=new Qt,g=[],x=new Te(new Float32Array(t.length*f*3),3),p=new Te(new Float32Array(x.array.length),3);for(let T=0;T<t.length;T++)for(let N=0;N<h;N++)for(let V=0;V<u;V++){let U=T*f+N*u,X=U+V,k=U+(V+1)%u;g.push(X,k,X+u,k,k+u,X+u)}m.setAttribute("position",x),m.setAttribute("color",p),m.setIndex(g);let d=new We({side:De,roughness:.73,vertexColors:!0}),v=new re(m,d);v.frustumCulled=!1,v.name="Anatomical paths",v.userData.trianglesPerPath=h*u*2,v.userData.structures=t.map(T=>({name:T.name,side:T.side}));let _=fi(),y=fi(),b=fi(),S=fi(),E=fi(),R=fi(),w=fi(),M=fi(),C=new Nt,I=new Nt(16760165),L=new Nt(10368326);function O(T,N){let V=N.activation??{},U=N.command??{},X=N.striking==="left"?1:-1;for(let k=0;k<t.length;k++){let{color:J,radius:et,a:at,b:nt,c:Y,channel:B,side:H}=t[k];at(T,N,_),nt(T,N,y),Y?Y(T,N,b):b.copy(_).lerp(y,.5);let it=H!==X&&["arm","shoulder","elbow","wrist"].includes(B)?0:s?B==="arm"?Math.max(U.shoulder,U.wrist,U.elbow):Math.max(U.legs,U.hips):V[B]??0;for(let K=0;K<=h;K++){let st=K/h,Et=1-st,D=Math.sin(st*Math.PI),mt=et*N.height/1800*(B&&i?.19+.81*D**.75:1);S.copy(_).multiplyScalar(Et*Et).addScaledVector(b,2*st*Et).addScaledVector(y,st*st),E.subVectors(b,_).multiplyScalar(Et).addScaledVector(M.subVectors(y,b),st).normalize(),K?R.addScaledVector(E,-E.dot(R)).normalize():R.crossVectors(E,Math.abs(E.z)>.86?RM:PM).normalize(),w.crossVectors(E,R),C.copy(J),B&&i&&K>0&&K<h?C.copy(L).lerp(I,it):B&&s&&C.lerp(I,it);for(let ht=0;ht<u;ht++){let _t=2*Math.PI*ht/u,vt=k*f+K*u+ht;M.copy(S).addScaledVector(R,mt*Math.cos(_t)).addScaledVector(w,mt*Math.sin(_t)),x.setXYZ(vt,M.x,M.y,M.z),p.setXYZ(vt,C.r,C.g,C.b)}}}x.needsUpdate=p.needsUpdate=!0,m.computeVertexNormals()}return{mesh:v,update:O}}var{sin:Jt,cos:ge,abs:Wa,PI:Mn,min:bo,max:Vn,sqrt:Ed}=Math,Ha=2*Mn,fe=(...n)=>new z(...n),km=fe(0,1,0),ka=fe(0,0,1),bn=12154192,Va=11626057,Td=2235165,Ga=1087886,Es=5822407,Zi=1520970,Mh=1059133,Ts=16773071,IM=16760404,Fe=16048057,je=16773074,vo=5885898,Ze=[-1,1],vh=n=>new Nt(n),LM=(n,t)=>n.dot(t);function Mo(n,t){let e=n.clone().addScaledVector(t,-LM(n,t));return e.lengthSq()<1e-6?Mo(Wa(t.z)<.9?ka:km,t):e.normalize()}function DM(){let n=[],t=[],e=[],i=new Nt;function s(h,u,f,m,g=!0){let x=n.length/3,p=g?u:u+1,d=typeof f=="function";d||i.set(f);for(let v=0;v<=h;v++)for(let _=0;_<p;_++){let y=v/h,b=_/u*Ha,S=m(y,b,v,_);if(n.push(...S),d&&i.set(f(y,b,S,v,_)),t.push(i.r,i.g,i.b),v&&(g||_<u)){let E=x+v*p+_,R=x+v*p+(_+1)%p;e.push(E-p,R-p,E,E,R-p,R)}}}function r(h,u,f=20,m,g=2){s((h.length-1)*g,f,u,(x,p)=>{let d=bo(h.length-2,Math.floor(x*(h.length-1))),v=x*(h.length-1)-d;function _(b){let S=h[d][b]||0,E=h[d+1][b]||0;if(!b||g===1)return S+v*(E-S);let R=h[Vn(0,d-1)][b]||0,w=h[bo(h.length-1,d+2)][b]||0;return S+.5*v*(E-R+v*(2*R-5*S+4*E-w+v*(3*(S-E)+w-R)))}let y=[_(3)+Vn(.08,_(1))*ge(p),_(4)+Vn(.08,_(2))*Jt(p),_(0)];return m?m(y,p,x):y})}function o(h,u,f,m=12,g=8,x=0){let p=ge(x),d=Jt(x);s(g,m,f,(v,_)=>{let y=Mn*(v-.5)*.9999,b=u[0]*ge(y)*ge(_),S=u[1]*ge(y)*Jt(_),E=u[2]*Jt(y);return[h[0]+b*p+E*d,h[1]+S,h[2]+E*p-b*d]})}function a(h,u,f,m=7,g=h.length*2){let x=new Hi(h.map(_=>fe(..._))),{normals:p,binormals:d}=x.computeFrenetFrames(g,!1),v;s(g,m,f,(_,y,b,S)=>{S||(v=x.getPointAt(_));let E=typeof u=="function"?u(_):u;return v.clone().addScaledVector(p[b],E*ge(y)).addScaledVector(d[b],E*Jt(y)).toArray()})}function c(h,u,f,m,g,x=0,p=0){a(Array.from({length:21},(d,v)=>[x+u*ge(Ha*v/20),p+f*Jt(Ha*v/20),h]),m,g,6,32)}function l(){let h=new Qt;return h.setAttribute("position",new kt(n,3)),h.setAttribute("color",new kt(t,3)),h.setIndex(e),h.computeVertexNormals(),h}return{grid:s,loft:r,oval:o,tube:a,ring:c,finish:l}}function UM(n){let{oval:t,loft:e,tube:i,grid:s}=n;e([[-111,1,1,47],[-108,20,26,48],[-99,42,44,35],[-84,55,55,26],[-65,76,62,7],[-49,85,65,-2],[-29,91,72,-5],[-15,92,73,-5],[-3,88,72,-6],[14,93,72,-6],[37,92,74,-7],[62,84,72,-10],[85,67,57,-12],[100,39,38,-14],[106,1,1,-14]],(r,o,a)=>a[2]<-85?Va:bn,56,([r,o,a],c)=>(ge(c)>0&&(r+=6*Jt(c)**2*ge(c)*Math.exp(-(((a+36)/50)**2)),r-=6*Math.exp(-(((Wa(o)-30)/17)**2+((a+5)/11)**2))),[r,o,a]),3),e([[-40,.5,1,85],[-36,8,13,88],[-31,11,11,90],[-26,12,10,92],[-15,8,8,88],[5,5,7,84],[14,1,6,82]],bn,16);for(let r of Ze)t([91,r*11,-34],[6,6,4],Va),t([95,r*8,-36],[3.7,3,1.6],6501415),t([-9,r*72,-22],[14,9,26],bn,14,10,.16),t([-6,r*79,-22],[9,4,16],Va),i([[0,r*81,-36],[-6,r*82,-23],[1,r*79,-15]],1.8,bn),t([70,r*30,-5],[6.4,14,5.6],14996413,16,8),t([75,r*29,-5],[2.4,5,5.6],4533793),t([77,r*29,-5],[1.1,3.2,3.8],1448478),t([78,r*28,-3],[.72,1,1],je,6,4),i([[79,r*16,-7],[76,r*28,.3],[70,r*37,-1],[65,r*45,-6]],1.55,Td),i([[79,r*16,-7],[76,r*29,-10],[68,r*40,-8],[65,r*45,-6]],1.35,Va),i([[86,r*12,8],[83,r*23,11],[78,r*35,14],[69,r*47,10],[61,r*52,7]],o=>.9+3.3*Jt(Mn*o)**.6,Td,8,15);i([[78,-23,-60],[82,-10,-57],[83,0,-58],[82,10,-57],[78,23,-60]],r=>1+2*Jt(Mn*r),9520430),i([[78,-22,-60],[83,0,-64],[78,22,-60]],r=>.4+3*Jt(Mn*r),12744538),i([[79,-22,-60],[85,0,-60],[79,22,-60]],1.15,5385513),s(23,64,(r,o)=>r<.12?3943205:Td,(r,o)=>{let a=-4+49*ge(o)+5*ge(2*o),c=a+(126-a)*Jt(Mn*.5*r),l=Ed(Vn(1e-5,1-Vn(0,(c-31)/95)**2))*(1+.012*Jt(17*o+r*3)*Jt(Mn*r));return[-9+(101+bo(0,c*.26))*ge(o)*l,(80+bo(0,c*.13))*Jt(o)*l,c]});for(let r=0;r<79;r++){let o=r*2.4,a=.46+1.08*r/79;t([-10+91*ge(o)*ge(a),73*Jt(o)*ge(a),30+87*Jt(a)],[15,12,13],[2760476,3154718,2432540][r%3],8,5,.45)}e([[20,102,82,-8],[23,103,83,-8],[35,103,83,-8],[42,103,83,-8],[45,101,82,-8]],r=>r<.28?Es:Zi,40,([r,o,a],c)=>[r,o,a+9*ge(c)])}function NM({loft:n,ring:t,tube:e,oval:i}){n([[6,64,94,0],[40,75,112,-4],[64,84,125,-4],[83,100,144,-2],[102,108,149,-1],[135,103,143,-5],[176,100,139,-6],[212,102,146,-6],[240,111,152,-9],[292,119,163,-10],[348,124,178,-10],[390,125,186,-6],[428,120,190,-4],[469,106,191,-7],[492,89,179,-8],[509,74,132,-9],[521,63,84,-6],[523,1,1,-6]],(s,r,[o,a,c])=>{let l=Wa(Jt(r));return l>.94?Zi:l>.89?Es:c<55?881518:ge(r)>.1?Ga:819833},44,([s,r,o],a)=>{let c=(1.8*Jt(11*a+o*.008)+2.7*Jt(4*a-o*.023))*Vn(0,1-o/360);return[s+c*ge(a),r+c*Jt(a),o]}),t(515,71,104,5,Zi,-5),t(518,69,100,2.8,Es,-5);for(let s of Ze)i([-6,s*155,462],[72,62,63],Ga,20,12),e([[79,s*88,466],[54,s*144,466],[4,s*185,455],[-54,s*150,466],[-87,s*94,466]],3.4,681311);for(let s=0;s<3;s++)e([[116-3*s,39+s*10,360],[116-3*s,47+s*10,376+5*s]],3.1,Ts)}function FM({loft:n,ring:t,tube:e}){n([[-92,50,75,0],[-72,99,149,-9],[-40,121,168,-15],[3,125,175,-15],[48,118,169,-8],[81,105,153,0],[85,1,1]],Zi,28),n([[51,118,168,-9],[57,117,168,-8],[80,110,160],[88,109,159],[90,1,1]],i=>i<.2?3367276:Mh,28),t(83,111,161,2.5,4819600);for(let i of Ze)e([[112,0,71],[112,i*12,72],[117,i*11,58],[114,i*8,30]],2.1,Ts)}function OM({loft:n,ring:t,oval:e},i){e([0,0,3],[40,41,38],bn,20,10),n([[-38,1,1],[-27,28,26],[-9,41,41],[23,42,43,-4],[70,48,45,0],[136,55,51,3],[175,55,50,2],[221,54,51,-2],[248,50,47,0,i*4],[280,8,8]],bn,20),n([[214,55,53,-2],[217,58,56,-2],[236,59,58,0,i*2],[253,63,61,0,i*4],[290,69,67,0,i*3],[322,67,69,0,-i*6],[349,58,57,0,-i*12],[371,36,35,0,-i*14],[382,1,1,0,-i*14]],(s,r,o)=>o[2]<231?Zi:Ga,24),t(220,58,57,2.5,Ts,-2)}function BM({loft:n,ring:t,tube:e},i){n([[-12,19,26],[-3,24,30],[16,24,30],[50,26,31],[112,32,36,2],[164,41,42,4],[211,45,44,5],[242,44,41,3],[273,37,38,0],[299,23,29],[309,1,1]],bn),n([[8,25,31],[12,26,32],[32,27,33],[43,27,33]],2310996),t(39,27,33,1.5,Es);for(let s of[-8,1])e([[26,s,15],[27,s+2,24],[25,s+4,34]],1.8,s<0?Es:Ts);e([[4,30*i,47],[6,32*i,87],[11,34*i,131]],1.15,Va)}function zM({loft:n,ring:t},e){n([[-42,1,1],[-31,43,39],[-7,54,49,4],[38,55,55,2],[91,60,59,-2],[155,76,72,2],[240,84,80],[329,92,83],[420,86,77]],bn,22),n([[183,84,80,0,e*5],[188,92,90,-1,e*5],[210,91,89,-2,e*5],[244,96,87,-4,e*5],[301,99,92,-8],[371,110,94,-10],[430,106,89,-8],[464,86,70,-7],[476,1,1]],(i,s,r)=>Jt(s)*e>.86?Jt(s)*e>.98?Es:Mh:r[2]<201?Mh:Zi,26),t(189,92,90,2.4,Es,-1,e*5)}function kM({loft:n,ring:t},e){n([[57,1,1,-5],[89,28,24,-6],[112,31,28,-7],[144,37,34,-8],[217,49,45,-14],[269,58,51,-15],[311,57,50,-11],[358,48,46,-4],[397,47,46,1],[421,43,43],[449,1,1]],bn,20,([i,s,r],o)=>[i+4*Vn(0,ge(o))**5,s+e*3*Jt(Mn*r/410),r]),n([[-12,38,36],[27,38,35],[60,35,32,-5],[95,37,35,-7],[101,38,36,-7],[113,38,36,-7]],Ts);for(let i of[88,100])t(i,38,36,3,i===88?Ga:Zi,-7)}function VM({grid:n,tube:t,oval:e}){let i=[[0,3,52,28],[6,24,88,18],[27,38,98,9],[61,42,105,6],[91,43,102,7],[123,43,84,8],[151,46,67,5],[187,52,56,4],[222,53,51,5],[248,46,48,8],[266,32,44,14],[277,14,35,20],[280,1,31,27]],s=r=>Math.sign(r)*Wa(r)**.68;n(i.length-1,24,(r,o)=>Jt(o)>.2&&r<.55?Zi:Ga,(r,o,a)=>{let[c,l,h,u]=i[a];return[c,l*s(ge(o)),u+(h-u)*(.5+.5*s(Jt(o)))]});for(let[r,o,a]of[[2,16,Ts],[0,6,Mh]])n(i.length-1,20,a,(c,l,h)=>{let[u,f]=i[h],m=c>.76?15*((c-.76)/.24)**2:0;return[u,(f+2)*s(ge(l)),r+m+o*(.5+.5*s(Jt(l)))]});e([72,0,90],[47,44,18],Zi,16);for(let r of Ze){t([[37,38*r,86],[56,43*r,95],[83,43*r,96],[108,40*r,87]],4,Es),t([[39,39*r,34],[73,43*r,27],[116,45*r,44],[160,48*r,31],[201,49*r,37]],o=>2+5*Jt(Mn*o),Ts,6,18),t([[86,44*r,25],[117,46*r,35],[141,47*r,30]],3,IM,6,10);for(let o=0;o<5;o++){let a=113+o*16,c=89-o*7;t([[a,r*24,c-5],[a+8,0,c],[a+16,-r*24,c-11]],2.7,Ts,6,5)}}}function HM({loft:n,tube:t,oval:e},i,s){s||n([[-23,1,1],[-14,18,20],[2,23,28],[29,25,38],[69,20,43],[89,15,40],[100,12,31],[104,1,1]],bn,16);for(let o=0;o<4;o++){let a=i*(o-1.5)*20,c=[74,85,80,62][o],l=[88,94,91,83][o],h=s?4:[9.9,10.2,9.5,8.3][o],u=[[0,a,l],[6,a*1.18,l+c*.43],[17,a*1.28,l+c*.75],[32,a*1.31,l+c*.9]];s&&t([[0,.35*a,10],u[0]],4.6,je),t(u,f=>h*(1-.3*f),s?Fe:bn,9,9);for(let f of s?[0,1,2,3]:[3])e(u[f],[h*.75,h*.76,h*.82],s?je:bn,8,5)}let r=[[5,-16*i,16],[14,-38*i,41],[30,-56*i,62],[48,-62*i,78]];if(t(r,o=>(s?6:15)*(1-.43*o),s?je:bn,10,10),e(r.at(-1),s?[5,5,5]:[9,9,10],s?Fe:bn),s)for(let o of Ze)e([0,o*10,7],[9,10,12],je)}function za(n,t,e,i,s=[0,0,0]){let r=fe(...t),o=fe(...e),a=r.clone().lerp(o,.5).add(fe(...s));n.tube([t,a.toArray(),e],c=>i*(.75+.22*Jt(Mn*c)+.88*Wa(2*c-1)**6),Fe,10,14);for(let c of[t,e])n.oval(c,[1.46*i,1.7*i,1.48*i],je,10,6)}function GM({loft:n,oval:t,tube:e}){n([[-65,1,1,25],[-57,58,40,19],[-38,81,58,1],[-12,91,67,-5],[9,95,70,-6],[46,92,72,-8],[75,79,66,-10],[96,56,51,-13],[104,1,1,-13]],Fe,26);for(let i of Ze)t([72,31*i,-7],[11,18,20],4205354,14,10),t([53,48*i,-31],[17,13,10],je),e([[-4,55*i,-31],[7,52*i,-72],[41,42*i,-87],[68,20*i,-92],[72,0,-92]],9,Fe,9,12),e([[80,9*i,12],[78,32*i,17],[67,50*i,9]],5,je);t([82,0,-32],[7,9,13],5520178);for(let i=-4;i<=4;i++)for(let s of[-70,-59])t([78-.94*i*i,i*7,s],[6,4.1,6],je,7,5)}function WM({tube:n,oval:t}){let e=i=>-48-26*Jt(Mn*(i-100)/450);n(Array.from({length:17},(i,s)=>[e(56+27*s),0,56+27*s]),9,je,8);for(let i=0;i<17;i++){let s=56+27*i,r=e(s),o=20-5*i/16;t([r,0,s],[o,1.12*o,11],Fe,10,6),t([r,0,s+12],[o*.85,o,3.7],8825510,9,4),n([[r+1,0,s],[r-20,0,s],[r-34,0,s-9]],6,Fe,6,4),n([[r-7,-28,s],[r-3,0,s],[r-7,28,s]],5,Fe,6,4)}n([[84,0,303],[87,0,364],[72,0,447]],i=>8+6*i,Fe,10,9);for(let i of Ze)for(let s=0;s<12;s++){let r=460-s*18,o=Jt((s+1)*Mn/15),a=75+74*o,c=[e(r),i*15,r],l=[81,i*10,446-s*18],h=[c,[-87,i*a*.53,r+5],[-44,i*a*.93,r-14],[4,i*a,r-34],[56,i*a*.68,r-51]];s<7?h.push(l):s<10?h.push([77,i*39,304-8*(s-7)]):h.pop(),n(h,6.1-.14*s,Fe,7,16)}}function XM({loft:n,tube:t,oval:e}){n([[-51,6,6,-53],[8,32,49,-52],[66,22,39,-48],[77,11,10,-43]],Fe,12);for(let i of Ze)n([[-35,8,16,2,i*94],[2,44,35,0,i*92],[35,68,26,-12,105*i],[76,73,23,-18,117*i],[113,52,15,-29,121*i],[124,8,6,-29,121*i]],Fe,17),t([[-66,0,45],[-70,i*57,45],[-38,i*87,6],[-8,i*94,-62],[39,i*55,-55],[70,i*10,-30],[47,i*50,-8],[7,i*90,0]],12,je,9,22),e([0,92*i,0],[29,25,27],vo)}function qM(n){n.tube([[32,0,29],[72,0,59],[100,0,39]],18,Fe),n.oval([40,0,34],[36,29,28],je),n.oval([69,0,63],[26,27,23],Fe);for(let t=-2;t<=2;t++)n.oval([100,t*12,37],[19,8,17],Fe,9,6),n.tube([[105,t*12,40],[153,t*17,33],[204,t*19,22]],6.8,Fe),n.oval([204,t*19,22],[11,9,9],je),n.tube([[204,t*19,22],[231,t*19,17],[263-4*t*t,t*18,15]],6,Fe),n.oval([231,t*19,17],[8,7,7],je,8,5),n.oval([263-4*t*t,t*18,15],[8,7,7],je,8,5)}function Jn(n,t,e,i,s=[0,0,0]){let r=fe(...t),o=fe(...e),a=fe(...s),c=o.clone().sub(r).normalize(),l=Mo(a.lengthSq()?a:km,c),h=fe().crossVectors(c,l);n.grid(12,14,(u,f)=>u<.07||u>.93?16767933:Jt(7*f+.77*u)>.15?14323838:16761505,(u,f)=>{let m=Jt(Mn*u)**.71,g=i*(.09+.91*m);return r.clone().lerp(o,u).addScaledVector(a,m).addScaledVector(l,g*.74*ge(f)).addScaledVector(h,g*Jt(f)).toArray()})}function YM(n){for(let t of Ze){for(let e=0;e<4;e++){let i=33+e*64;Jn(n,[64,35*t,i],[76,36*t,i+65],34,[10,0,0])}for(let e=0;e<3;e++)Jn(n,[39-e*24,88*t,22],[61-e*26,112*t,272-e*18],27,[18,8*t,0]),Jn(n,[-72,(24+20*e)*t,67],[-38,(61+42*e)*t,434],34,[-35,0,0]);for(let e=0;e<4;e++)Jn(n,[86,16*t,302+41*e],[44,t*149,416+5*e],36,[24,0,0]);Jn(n,[-39,t*64,110],[-8,t*134,282],32,[0,20*t,0]),Jn(n,[-43,t*17,518],[-35,t*165,451],28,[-29,0,4])}}function zm(n,t,e){let i=(s,r,o,a)=>Jn(n,s,r,o,a);if(t==="shoulder")for(let s of[-1,1])i([12*s,e*8,226],[7*s,-8*e,341],49,[6*s,e*26,0]);if(t==="upper"&&(i([12,-8,39],[9,8,270],35,[26,0,0]),i([-11,0,8],[-17,0,289],37,[-23,0,0]),i([2,e*13,17],[2,e*19,180],21,[10,e*11,0])),t==="fore")for(let s=0;s<6;s++){let r=Ha*s/6,o=ge(r),a=Jt(r);i([o*15,a*18,2],[o*21,a*25,263],17,[o*14,a*14,-10])}if(t==="thigh"){for(let s=0;s<6;s++){let r=Ha*s/6,o=ge(r),a=Jt(r);i([22*o,25*a,18],[29*o,e*10+32*a,408],38+6*o,[o*18,a*18,0])}i([43,-e*31,56],[35,54*e,399],16,[22,0,0])}if(t==="shin"){for(let s of Ze)i([-33,0,69],[-16,s*18,402],28,[-27,s*8,0]),i([17,13*s,1],[9,s*20,373],18,[6,14*s,0]);n.tube([[-30,0,-45],[-30,0,30],[-40,0,102]],9,je)}}var Ad={trunk:490,pelvis:1,neck:162,head:1,upper:321,fore:275,hand:1,thigh:433,shin:414,foot:280},ZM={trunk:"core",pelvis:"hips",upper:"shoulder",fore:"elbow",hand:"wrist",thigh:"legs",shin:"legs",foot:"legs",neck:"shoulder"},kn=16777215;function jM(n){let t=new we,e={},i=[],s=n==="player",r=n==="neural",o=n==="muscle"||r;function a(p,d,v,_="surface",y=ZM[p],b=d){if(_==="nerve"&&!r)return;let S=p+d,E=e[S]??=new we;E.parent||(E.name=S,t.add(E));let R=DM();v(R,d);let w=_==="nerve",M=w?new Ie({vertexColors:!0,transparent:!0,opacity:.84,depthTest:!1,depthWrite:!1}):new We({vertexColors:!0,roughness:.7,side:De});w&&M.color.set(6682597),r?w?i.push([M,y,!0,b]):M.color.set(_==="tissue"?2249060:5011586):_==="tissue"&&i.push([M,y,!1,d]),n==="ligament"&&(M.transparent=!0,M.opacity=.36,M.depthWrite=!1);let C=new re(R.finish(),M);C.name=S+" "+_,C.userData.region={key:p,side:d,type:_},w&&(C.renderOrder=8),E.add(C)}if(a("head",0,s?UM:GM),r&&a("head",0,p=>{for(let d of Ze){for(let v=0;v<5;v++){let _=77-v*7,y=d*(7+v*11),b=Array.from({length:15},(S,E)=>{let R=Mn*E/14;return[-8+_*ge(R),y+3*Jt(6*R),17+(_-8)*Jt(R)+4*Jt(R*8)]});p.tube(b,2.2,kn,6,25)}p.tube([[0,0,0],[-11,d*6,9],[20,d*19,49],[23,d*8,84]],4,kn)}},"nerve","central"),a("trunk",0,s?NM:WM),a("pelvis",0,s?FM:XM),a("neck",0,p=>{if(s)p.loft([[-43,3,3],[-21,73,78],[19,57,62],[69,48,56],[111,51,57],[164,12,12]],bn,22);else{p.tube([[0,0,0],[0,0,119]],8,Fe);for(let d=0;d<7;d++)p.oval([0,0,9+18*d],[15,17,8],Fe,10,6)}}),o){a("trunk",0,YM,"tissue"),a("pelvis",0,p=>{for(let d of Ze)Jn(p,[-46,79*d,-61],[-36,72*d,108],69,[-48,d*23,0])},"tissue"),a("neck",0,p=>{for(let d of Ze)Jn(p,[37,14*d,1],[-12,35*d,104],21,[10,12*d,0])},"tissue"),a("trunk",0,p=>{p.tube([[0,0,0],[-52,0,62],[-78,0,328],[-48,0,490]],4.9,kn)},"nerve","central");for(let p of Ze)a("trunk",0,d=>{d.tube([[-52,0,467],[-38,p*77,457],[0,p*200,490]],4,kn)},"nerve","arm",p);a("trunk",0,p=>{for(let d of Ze)for(let v of[129,190,251])p.tube([[-67,0,v],[-66,d*58,v-16],[-18,d*120,v-35]],2.7,kn)},"nerve","core"),a("pelvis",0,p=>{for(let d of Ze)p.tube([[0,0,0],[-24,52*d,-3],[0,95*d,0]],4,kn)},"nerve","lower"),a("neck",0,p=>p.tube([[0,0,0],[-7,0,91],[0,0,162]],4.7,kn),"nerve","central")}for(let p of Ze)if(a("hand",p,d=>HM(d,p,!s)),a("foot",p,s?VM:qM),s)a("upper",p,OM),a("fore",p,BM),a("thigh",p,zM),a("shin",p,kM);else if(a("scapula",p,d=>{d.oval([-62,-p*89,-57],[14,51,69],Fe,12,9,.22),d.tube([[-71,-p*103,-18],[-49,-p*52,-4],[-24,-p*18,3]],12,Fe),d.oval([0,0,0],[28,27,28],vo)}),a("upper",p,d=>{za(d,[0,0,10],[0,0,311],14,[-6,-4*p,0]),d.oval([0,0,0],[19,27,18],vo),d.oval([0,0,318],[26,26,26],je)}),a("fore",p,d=>{d.oval([0,11*p,263],[13,12,13],je),d.oval([0,0,0],[13,22,12],vo)}),a("thigh",p,d=>{za(d,[0,0,23],[0,p*32,397],19,[11,5*p,0]),za(d,[0,p*32,397],[0,0,430],16),d.oval([0,0,0],[32,38,26],vo),d.oval([35,0,0],[14,21,24],je)}),a("shin",p,d=>{za(d,[0,0,2],[0,-9*p,389],18,[6,-6*p,9]),za(d,[-5,p*23,0],[-5,p*23,369],8,[-4,6*p,0]),d.oval([0,0,0],[20,25,14],vo)}),o){a("upper",p,d=>zm(d,"shoulder",p),"tissue","shoulder");for(let d of["upper","fore","thigh","shin"]){a(d,p,y=>zm(y,d,p),"tissue",d==="upper"?"elbow":d==="fore"?"wrist":"legs");let v=Ad[d];a(d,p,y=>{y.tube([[0,0,0],[-13,p*10,.36*v],[-16,p*7,.78*v],[0,0,v]],3.9,kn)},"nerve",d==="upper"?"arm":d==="fore"?"distalArm":"legs"),a(d,p,y=>{y.tube([[-9,5*p,.56*v],[0,p*21,.41*v],[10,p*32,.29*v]],1.75,kn),y.oval([0,0,0],[5,5,5],kn)},"nerve")}a("fore",p,d=>Jn(d,[8,p*9,-2],[2,p*15,201],14,[12,9*p,0]),"tissue","wrist"),a("hand",p,d=>{Jn(d,[2,0,10],[27,-42*p,57],16,[10,-5*p,0]),Jn(d,[3,9*p,7],[7,26*p,80],13,[9,6*p,0])},"tissue","wrist"),r&&(a("hand",p,d=>{d.tube([[0,0,0],[1,0,53]],3,kn);for(let v of[-27,-8,8,27])d.tube([[1,0,49],[1,v,89],[12,v*1.3,137]],1.7,kn)},"nerve","wrist"),a("foot",p,d=>d.tube([[75,0,75],[93,0,34],[181,0,23],[233,0,22]],2.6,kn),"nerve","legs"))}let c=s?null:Bm(n);c&&t.add(c.mesh);function l(p){let d=p.geometry,v=d.attributes.position,_=d.attributes.normal;return p.frustumCulled=!1,{position:v,normal:_,base:v.array.slice(),normals:_.array.slice()}}let h=e.trunk0.children.map(l),u=s?Ze.map(p=>l(e["fore"+p].children[0])):[];function f(p,d){if(!s)return;let{position:v,normal:_,base:y,normals:b}=u[p<0?0:1],S=p*d*Mn/180;for(let E=0;E<y.length;E+=3){let R=y[E],w=y[E+1],M=y[E+2],C=Vn(0,bo(1,(M-42)/225)),I=S*(1-C*C*(3-2*C)),L=ge(I),O=Jt(I),T=b[E],N=b[E+1],V=b[E+2]+S*6*C*(1-C)*(R*N-w*T)/225,U=1/(Ed(T*T+N*N+V*V)||1);v.setXYZ(E/3,R*L-w*O,R*O+w*L,M),_.setXYZ(E/3,(T*L-N*O)*U,(T*O+N*L)*U,V*U)}v.needsUpdate=_.needsUpdate=!0}function m(p){let d=p.spineTwist||0,v=p.spineBow||0;for(let{position:_,normal:y,base:b,normals:S}of h){for(let E=0;E<b.length;E+=3){let R=b[E+2],w=Vn(0,bo(1,R/490)),M=1-w,C=d*M*M,I=ge(C),L=Jt(C),O=-4*v*(1-2*w),T=1/Ed(1+O*O),N=I*b[E]-L*b[E+1],V=L*b[E]+I*b[E+1],U=I*S[E]-L*S[E+1],X=L*S[E]+I*S[E+1],k=S[E+2];_.setXYZ(E/3,N*T-1960*v*w*M,V,R-N*O*T),y.setXYZ(E/3,(U+k*O)*T,X,(k-U*O)*T)}_.needsUpdate=y.needsUpdate=!0}}let g=vh(10370372),x=vh(16750637);return{root:t,frames:e,paths:c,bendTrunk:m,twistSleeve:f,tints:i,cold:g,hot:x,rest:vh(4770508),active:vh(16766305)}}function Vm(){let n=new we,t=new Map;return n.name="Athlete",n.applyPose=(e,i="player")=>{if(!t.has(i)){let U=jM(i);t.set(i,U),n.add(U.root)}for(let[U,X]of t)X.root.visible=U===i;let{frames:s,paths:r,bendTrunk:o,twistSleeve:a,tints:c,cold:l,hot:h,rest:u,active:f}=t.get(i),m=e.height/1800,g=fe(...e.hip),x=fe(...e.head),p=fe(...e.nose),d=fe(...e.neck),v=fe(...e.left.shoulder).sub(fe(...e.right.shoulder)),_=fe(...e.left.hip).sub(fe(...e.right.hip)),y=fe(...e.chest),b=y.clone().sub(g).normalize(),S=Mo(e.chestLeft?fe(...e.chestLeft):v,b),E=fe().crossVectors(S,b).normalize();function R(U,X,k,J,et,at,nt=m,Y=m,B=m){let H=s[U+X];return H.position.copy(k),H.quaternion.setFromRotationMatrix(new le().makeBasis(J,et,at)),H.scale.set(B,Y,nt),H}function w(U,X,k,J,et,at=m){let nt=J.clone().sub(k),Y=nt.length();Y<.01?nt.copy(ka):nt.divideScalar(Y);let B=Mo(et,nt),H=fe().crossVectors(nt,B);return R(U,X,k,B,H,nt,Ad[U]===1?m:Y/Ad[U],at)}w("trunk",0,g,y,E,v.length()/400),o(e);let M=fe().lerpVectors(ka,b,.56).normalize(),C=Mo(_,M);R("pelvis",0,g,fe().crossVectors(C,M),C,M,m,_.length()/190);let I=i==="player"?fe().lerpVectors(y,d,.19):y.clone().addScaledVector(E,-48*m);w("neck",0,I,x,E);let L=p.sub(x).normalize();L.lengthSq()<.9&&L.copy(E);let O=Mo(S,L);R("head",0,x,L,O,fe().crossVectors(L,O));for(let U of Ze){let X=U===1?"left":"right",k=e[X],[J,et,at,nt,Y,B,H,j,it]=["shoulder","elbow","wrist","hand","hip","knee","ankle","toe","heel"].map(vt=>fe(...k[vt])),K=j.clone().sub(it),st=K.length();K.normalize();let Et=fe().crossVectors(ka,K).normalize();R("foot",U,it,K,Et,fe().crossVectors(K,Et),m,m,st/280);let D=B.clone().sub(H).normalize().add(B.clone().sub(Y).normalize());D.length()<.15&&D.copy(K),w("thigh",U,B,Y,D),w("shin",U,H,B,D);let mt=J.clone().sub(et).normalize().add(at.clone().sub(et).normalize());mt.length()<.08&&mt.copy(E),r&&R("scapula",U,J,E,S,b),w("upper",U,et,J,mt),w("fore",U,at,et,mt);let ht=e.striking===X;a(U,ht&&e.forearmRotation||0);let _t=ht&&e.palm?.w?fe(...e.palm.w).negate():ht?E:ka;w("hand",U,at,nt,_t).visible=e.showHand!==!1}if(r){for(let U of Object.values(s))U.updateMatrix();r.update(s,e)}let T=e.command??{},N=e.striking==="left"?1:-1,V={...T,central:Vn(0,...Object.values(T)),lower:Vn(T.hips||0,T.legs||0),arm:Vn(T.shoulder||0,T.elbow||0,T.wrist||0),distalArm:Vn(T.elbow||0,T.wrist||0)};for(let[U,X,k,J]of c){let et=J&&J!==N&&["arm","distalArm","shoulder","elbow","wrist"].includes(X),at=k?V[X]:e.activation?.[X],nt=et?0:ln.clamp(at??0,0,1);k?(U.opacity=.42+.56*nt,U.color.copy(u).lerp(f,nt)):U.color.copy(l).lerp(h,nt)}return n},n}var{abs:lr,sqrt:Cd,min:Ai,max:hn,floor:cr,exp:Gm,cos:KM,sin:JM,PI:$M}=Math,Hn=(...n)=>new z(...n),ke=1.65,So=-197.4,wo=-64.4,As=-17.1,Gn=205,Xa=98,bh=75,Cs=Gn*Xa,Sh=(n,t,e)=>n+Gn*t+Cs*e,tn=n=>Gm(-n*n),pi=n=>Ai(1,hn(0,n)),To=(n,t,e)=>n+(t-n)*e;function QM(n,t,e){let i=hn(0,e-lr(n-t));return Ai(n,t)-i*i/(4*e)}var ar=[[-195,-7,40,20,92,2.1],[-150,-4,37,13,78,2.08],[-110,-2,33,8.2,64,2.05],[-80,-1,30,5.8,51,2.12],[-60,-1,29.5,4.6,41,2.26],[-49,-1,30.5,3,36,2.37],[-37,0,32,1,32,2.5],[-21,1,35,.35,30,2.87],[-3,1.8,38,0,28.6,3.1],[17,.5,40.8,-.15,27.9,3.35],[29,.4,40,-.1,26.8,3],[37,1.7,37,.7,24,2.65],[43,3,33,2,21,2.5],[49,4,23,5,17,2.25],[52,5,13,7,13,2]];function Wm(n){let t=0;for(;t<ar.length-2&&n>ar[t+1][0];)t++;let e=ar[t],i=ar[t+1],s=ar[hn(0,t-1)],r=ar[Ai(ar.length-1,t+2)],o=i[0]-e[0],a=pi((n-e[0])/o),c=a*a*(3-2*a);return e.map((l,h)=>To(l,i[h],c)+o*a*(1-a)*((1-a)*(i[h]-s[h])/(i[0]-s[0])-a*(r[h]-e[h])/(r[0]-e[0])))}function tb(n){let t=new Float32Array(Gn*Xa*bh).fill(100);for(let i=1;i<Gn-1;i++){let s=So+ke*i;if(s<-185||s>57)continue;let[,r,o,a,c,l]=Wm(s);for(let h=1;h<Xa-1;h++){let u=wo+ke*h,f=(u-r)/o;if(lr(f)>1.32)continue;let m=c;for(let[v,_]of Object.entries(gi)){if(v==="thumb")continue;let[y,b]=_[0];m+=1.25*tn((u-b*(.73+s/125))/3.9)*tn((s+1)/43)+3.2*tn((s-y)/8)*tn((u-b)/7.5)}let g=a+.13*tn((s+11)/18)*tn((u+3)/12)-.54*tn((s+11)/23)*tn((u+24)/10),x=(m-g)/2,p=(m+g)/2,d=lr(f)**l;for(let v=hn(1,cr((g-As-12)/ke));v<Ai(bh-1,(m-As+12)/ke);v++){let _=As+v*ke,y=x*((d+lr((_-p)/x)**l)**(1/l)-1),b=n?-72:-183,S=n?hn(0,(-s-59)/4)**2:hn(0,(-s-132)/11);t[Sh(i,h,v)]=hn(y+S,b-s,s-51)}}}function e(i,s){let r=new Map;for(let o=1;o<i.length;o++){let[a,c,l,h]=i[o-1],[u,f,m,g]=i[o],x=u-a,p=f-c,d=m-l,v=1/(x*x+p*p+d*d),_=hn(h,g)+s;for(let y=hn(1,cr((Ai(l,m)-As-_)/ke));y<Ai(bh-1,(hn(l,m)-As+_)/ke);y++){let b=As+y*ke-l;for(let S=hn(1,cr((Ai(c,f)-wo-_)/ke));S<Ai(Xa-1,(hn(c,f)-wo+_)/ke);S++){let E=wo+S*ke-c;for(let R=hn(1,cr((Ai(a,u)-So-_)/ke));R<Ai(Gn-1,(hn(a,u)-So+_)/ke);R++){let w=So+R*ke-a,M=pi((w*x+E*p+b*d)*v),C=Cd((w-M*x)**2+(E-M*p)**2+(b-M*d)**2)-To(h,g,M),I=Sh(R,S,y);C<s&&C<(r.get(I)??100)&&r.set(I,C)}}}}for(let[o,a]of r)t[o]=QM(t[o],a,s)}e([[-36,18,14.8,12.5],[-23,23,13.6,13.3],[-8,26,12,13],[4,29,11.25,11.6],[15,28,11.8,10.7]],3.1),e([[-27,-18,13.7,12],[-9,-26,12.1,12.1],[8,-28,11.65,11.6],[15,-27,11.6,11]],3.25),e([[-10,33,14,11],[4,44,14,8.5],[20,36,14,7]],8);for(let i of Object.values(gi))e(i,3.55);return t}function eb(n){let t=new Int32Array(n.length),e=[],i=[],s=[1,Gn,Cs],r=[0,1,Gn,Gn+1,Cs,Cs+1,Cs+Gn,Cs+Gn+1];for(let a=0;a<bh-1;a++)for(let c=0;c<Xa-1;c++)for(let l=0;l<Gn-1;l++){let h=Sh(l,c,a),u=n[h]<0,f=!1;for(let v=1;v<8;v++)if(n[h+r[v]]<0!==u){f=!0;break}if(!f)continue;let m=0,g=0,x=0,p=0;for(let v=0;v<7;v++){let _=h+r[v],y=n[_];for(let b=0;b<3;b++){if(v&1<<b)continue;let S=n[_+s[b]];if(y<0==S<0)continue;let E=y/(y-S);m+=(v&1)+(b===0?E:0),g+=(v>>1&1)+(b===1?E:0),x+=(v>>2&1)+(b===2?E:0),p++}}let d=t[h]=e.length/3;e.push(So+ke*(l+m/p),wo+ke*(c+g/p),As+ke*(a+x/p));for(let v=0;v<3;v++){if(n[h+s[v]]<0===u)continue;let _=s[(v+1)%3],y=s[(v+2)%3],b=t[h-_],S=t[h-_-y],E=t[h-y];u?i.push(d,b,S,d,S,E):i.push(d,E,S,d,S,b)}}let o=new Qt;return o.setAttribute("position",new kt(e,3)),o.setIndex(i),o.computeVertexNormals(),o}function nb(n){let t=[],e=n.attributes.position,i=n.attributes.normal,s=new Nt(12154192),r=new Nt(13597532),o=new Nt(14982518),a=s.clone(),c=Object.values(gi).map(l=>[0,4,6,8].map(h=>l[h]));for(let l=0;l<e.count;l++){let h=e.getX(l),u=e.getY(l),f=e.getZ(l),m=i.getZ(l),g=pi(-m+.15)*pi((h+84)/56),x=0,p=0;if(h>-40){for(let d of c)for(let v=0;v<d.length;v++){let[_,y,b,S]=d[v],E=h-_,R=u-y,w=f-b;if(lr(E)>21||lr(R)>17)continue;let M=Cd(E*E+R*R+w*w);if(x=hn(x,tn(M/(1.55*S))),v>0&&v<3){let[C,I,L]=d[v-1],O=_-C,T=y-I,N=b-L,V=(E*O+R*T+w*N)/Cd(O*O+T*T+N*N);p+=.13*tn((M-S)/2.8)*(tn(V/1.1)+.6*tn((V+2.8)/1.2))}}p+=.08*g*(tn((h-19+u*.15-.005*u*u)/1.4)*tn((u+12)/26)+tn((u-11-.46*h-.012*h*h)/1.45)*tn((h+6)/25))}h<-40&&(p+=.06*g*(tn((h+54+.015*u*u)/1.4)+tn((h+59+.015*u*u)/1.5))),a.copy(s).lerp(r,x*.75).lerp(o,g*.8).multiplyScalar(1-p),t.push(a.r,a.g,a.b)}n.setAttribute("color",new kt(t,3))}function ib(n,t,e){let i=Hn(...t.at(-1).slice(0,3)),s=t.at(-1)[3],r=i.clone().sub(Hn(...t.at(-3).slice(0,3))).normalize(),o=n==="thumb"?Hn(-.52,.88,.44):Hn(0,0,1),a=Hn().crossVectors(o,r).normalize(),c=Hn().crossVectors(r,a),l=[],h=[],u=[],f=18,m=new Nt(14850948),g=new Nt(16307124),x=m.clone();function p(v){let _=(v.x-So)/ke,y=(v.y-wo)/ke,b=(v.z-As)/ke,S=cr(_),E=cr(y),R=cr(b),w=Sh(S,E,R),M=C=>To(e[w+C],e[w+C+1],_-S);return To(To(M(0),M(Gn),y-E),To(M(Cs),M(Cs+Gn),y-E),b-R)}for(let v=0;v<=f;v++)for(let _=0;_<=f;_++){let y=2*v/f-1,b=2*_/f-1,S=y*(1-.21*b**4),E=b*(1-.15*y**4),R=i.clone().addScaledVector(r,s*(.8*S-.33)).addScaledVector(a,s*.615*E),w=0,M=2*s;for(let I=0;I<10;I++){let L=(w+M)/2;p(R.clone().addScaledVector(c,L))<0?w=L:M=L}R.addScaledVector(c,w+.12+.16*(1-E*E)),l.push(...R.toArray()),x.copy(m).lerp(g,pi(10*(y-.78))+.31*pi(9*(-S-.78))),u.push(x.r,x.g,x.b);let C=v*(f+1)+_;v*_&&h.push(C-f-2,C-1,C,C-f-2,C,C-f-1)}let d=new Qt;return d.setAttribute("position",new kt(l,3)),d.setAttribute("color",new kt(u,3)),d.setIndex(h),d.computeVertexNormals(),d}function sb(){let n=[],t=[],e=[],s=new Nt(2310996),r=new Nt(4426123),o=s.clone(),a=[[-194,1],[-192,2.5],[-190,2.4],[-184,2.4],[-164,2.35],[-144,2.3],[-124,2.3],[-123,2.6],[-120,2.6],[-119,2.2],[-113,2.25],[-111,2.5],[-110,2],[-110,0],[-111,-4]];for(let l=0;l<a.length;l++){let[h,u]=a[l],[,f,m,g,x,p]=Wm(h);for(let d=0;d<96;d++){let v=2*$M*d/96,_=u+.19*(d%2),y=E=>Math.sign(E)*lr(E)**(2/p);n.push(h,f+(m+_)*y(KM(v)),(x+g)/2+((x-g)/2+_)*y(JM(v))),o.copy(h===-123||h===-120?r:s).multiplyScalar(1+.045*(d%2)),e.push(o.r,o.g,o.b);let b=l*96+d,S=l*96+(d+1)%96;l&&t.push(b-96,S-96,b,b,S-96,S)}}for(let l=1;l<95;l++)t.push(0,l+1,l);let c=new Qt;return c.setAttribute("position",new kt(n,3)),c.setAttribute("color",new kt(e,3)),c.setIndex(t),c.computeVertexNormals(),c}function rb(n){let t=n.attributes.position,e=[],i=new Array(4),s=new Array(4),r={};for(let[o,a]of Object.entries(gi)){let c=a[0][1];r[o]=[{id:wh("palm",c>11?2:c<-11?0:1)},...[0,4,6].map(l=>{let[h,u,f,m]=a[l],g=a[l+1],x=a[hn(0,l-1)],p=g[0]-x[0],d=g[1]-x[1],v=g[2]-x[2],_=.5/(m*Math.hypot(p,d,v));return{a:h,b:u,c:f,kx:p*_,ky:d*_,kz:v*_,id:wh(o,l)}})]}for(let o=0;o<t.count;o++){let x=function(p,d){if(!(d<=0)){for(let v=2;v<g.length;v+=2)if(g[v]===p){g[v+1]+=d;return}g.push(p,d)}},a=t.getX(o),c=t.getY(o),l=t.getZ(o);if(a<-52)continue;s.fill(1/0);for(let p=0;p<In.length;p++){let d=In[p],v=(a-d.x)**2+(c-d.y)**2+(l-d.z)**2-d.r*d.r;if(v>=s[3])continue;let _=3;for(;_&&v<s[_-1];_--)s[_]=s[_-1],i[_]=i[_-1];s[_]=v,i[_]=p}let h=pi((a+52)/24),u=pi((84-hn(a,c))/28),f=s[0],m=0;for(let p=0;p<4;p++){let d=In[i[p]].part===In[i[0]].part;m+=s[p]=Gm((f-s[p])/(56+80*u))*(d?1:u)}let g=[3*o,1-h];for(let p=0;p<4;p++)if(s[p]){let d=i[p],v=r[In[d].part],_=h*s[p]/m;if(!v){x(d,_);continue}for(let y=1;y<v.length&&_>0;y++){let{a:b,b:S,c:E,kx:R,ky:w,kz:M}=v[y],C=pi(.5+(a-b)*R+(c-S)*w+(l-E)*M),I=_*C*C*(3-2*C);x(v[y-1].id,_-I),_=I}x(v[3].id,_)}e.push(g)}return e}function ob(n,t,e,i){let s=n.attributes.position,r=s.array,o=t.attributes.position.array;if(!i)r.set(o);else for(let a of e){let c=a[0],l=o[c],h=o[c+1],u=o[c+2],f=a[1]*l,m=a[1]*h,g=a[1]*u;for(let x=2;x<a.length;x+=2){let p=i[a[x]].m,d=a[x+1];f+=d*(p[0]*l+p[1]*h+p[2]*u+p[9]),m+=d*(p[3]*l+p[4]*h+p[5]*u+p[10]),g+=d*(p[6]*l+p[7]*h+p[8]*u+p[11])}r[c]=f,r[c+1]=m,r[c+2]=g}s.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()}var wh=(n,t)=>In.findIndex(e=>e.part===n&&e.station===t),ab=[-59,0,23];function cb(){let n=new we,t={},e=[],i=[];n.name="Hand anatomy";function s(M,C=-1){let I={rest:Hn(...M),point:Hn(...M),index:C};return e.push(I),I}let r=(M,C,I,L,O,T=O,N=0)=>{(t[M]??=[]).push({label:C,a:I,b:L,width:O,depth:T,extra:N})},o=(M,C,I,L)=>r(M,C,I,I,L,L,L);function a(M,C,I,L){for(let O=1;O<I.length;O++)r(M,C,I[O-1],I[O],L,L,L*.9)}let c={};for(let[M,C,I,L,O]of[["Scaphoid",-49,14,20,8],["Lunate",-51,0,19,7],["Triquetrum",-50,-13,18,6],["Pisiform",-48,-17,10,4],["Trapezium",-35,21,16,7],["Trapezoid",-34,10,16,5.7],["Capitate",-34,-1,18,8.3],["Hamate",-35,-15,16,7.5]]){let T=s([C,I,L]);c[M]=T,o("bone",M,T,O)}let l=s(ab);for(let[M,C,I]of[["Radiocarpal",l,c.Scaphoid],["Ulnocarpal",l,c.Triquetrum],["Scapholunate",c.Scaphoid,c.Lunate],["Lunotriquetral",c.Lunate,c.Triquetrum],["Transverse carpal",s([-42,20,9]),s([-43,-18,9])]])r("ligament",M,C,I,2.5,1,2);let h=s([-31,5,10]),u=s([-32,-19,9]);a("nerve","Median nerve",[s([-62,6,16]),s([-42,5,12]),h],1.55),a("nerve","Ulnar nerve",[s([-61,-18,14]),s([-44,-21,9]),u],1.38),a("nerve","Recurrent thenar branch",[h,s([-22,17,8]),s([-26,25,12])],1.2),a("nerve","Deep ulnar branch",[u,s([-23,-12,14]),s([-15,5,18]),s([-3,18,13])],1.24);let f={};for(let[M,C]of Object.entries(gi)){let I=M==="thumb",L=[0,4,6,8].map(K=>wh(M,K)),[O,T]=C[0],N=C[8],V=Math.hypot(N[0]-O,N[1]-T),U=(N[0]-O)/V,X=(N[1]-T)/V,k=(K,st,Et,D,mt=L[K])=>{let ht=C[[0,4,6,8][K]];return s([ht[0]+st*U-Et*X,ht[1]+st*X+Et*U,ht[2]+D],mt)},J=L.map((K,st)=>k(st,st===3?1.8:0,0,0));f[M]=J;let et=s([-26,T*.6,16]),at=I?["Metacarpal","Proximal phalanx","Distal phalanx"]:["Proximal phalanx","Middle phalanx","Distal phalanx"],nt=I?["CMC","MCP","IP"]:["MCP","PIP","DIP"],Y=C[0][3]/11;I||(r("bone",M+" metacarpal",et,J[0],4.4*Y,5*Y,2.5),o("joint",M+" CMC",et,5*Y));let B=[s([-44,I?12:T*.27,12])],H=[s([-47,T*.7,28])],j=[M==="little"?u:h],it=[T<0?u:h];I||(j.push(s([0,(T+7)*.8,6])),it.push(s([0,(T-7)*.8,6])));for(let K=0;K<3;K++){let st=[5.8,4.9,4][K]*Y,Et=K?L[K-1]:wh("palm",T>11?2:T<-11?0:1),D=M+" "+nt[K];if(r("bone",M+" "+at[K],J[K],J[K+1],st*.68,st*.75,2),o("joint",D,J[K],st),I&&K===0)r("ligament","Thumb CMC dorsoradial",s([-32,25,21]),k(0,5,4,4),1.7,1.3,1.3),r("ligament","Thumb CMC anterior oblique",s([-34,21,10]),k(0,6,-3,-5),1.7,1.3,1.3);else for(let mt of[-1,1]){let ht=st*mt*.96;r("ligament",D+(mt>0?" radial":" ulnar")+" collateral",k(K,-5,ht,1.4,Et),k(K,5,ht,-1.8),1.18,1.36,1.5)}(!I||K>0)&&r("plate",D+" volar plate",k(K,-4,0,-st,Et),k(K,5,0,-st),st*.69,1.2,1.5),B.push(k(K,0,0,-st-1.4)),H.push(k(K,0,0,st+1.2)),j.push(k(K,0,st*.95,-2.4)),it.push(k(K,0,-st*.95,-2.4))}if(o("joint",M+" distal tuft",J[3],2.8*Y),B.push(k(3,-6,0,-3.4)),H.push(k(3,-6,0,3.4)),j.push(k(3,-1,2,-2.4)),it.push(k(3,-1,-2,-2.4)),a("tendon",I?"Flexor pollicis longus":M+" deep flexor",B,1.55),a("tendon",I?"Extensor pollicis longus":M+" extensor",H,1.03),a("sensory",M+" radial digital branch",j,.86),a("sensory",M+" ulnar digital branch",it,.86),!I){for(let K of[-1,1])a("tendon",M+" superficial flexor",[B[0],k(0,8,K*2.5,-6),k(1,-3,K*3,-5,L[0]),k(1,7,K*3,-3)],.94);r("muscle",M+" lumbrical",s([-14,T*.6+3,8]),k(0,8,6,-3),2.55,3.1)}}let{thumb:m,index:g,middle:x,ring:p,little:d}=f;r("muscle","Thenar mound",s([-38,18,11]),m[1],8,6),r("muscle","Adductor pollicis",s([8,5,11]),m[1],5.9,4),r("muscle","Hypothenar mound",c.Pisiform,d[0],7.1,5);for(let[M,C]of[[m,g],[g,x],[x,p],[p,d]]){let I=M[0].rest.clone().lerp(C[0].rest,.5);r("muscle","Dorsal interosseous",s([-23,I.y*.53,16]),s([24,I.y,14],C[0].index),5,4.3)}let v=new hi(1,10,7),_=new Nt(11028806),y=new Nt(16753757);for(let[M,C]of Object.entries({bone:16048057,joint:16773074,ligament:5953223,plate:4234393,tendon:16045485,muscle:13066576,nerve:6682597,sensory:9030127})){let I=t[M],L=M==="nerve"||M==="sensory",O=L?new Ie({color:C,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}):new We({color:C,roughness:.64}),T=new fa(v,O,I.length);T.name="Hand "+(M==="muscle"?"muscles":M),T.userData.landmarks=I.map(N=>N.label),T.frustumCulled=!1,L&&(T.renderOrder=9),n.add(T),i.push({k:M,color:C,mesh:T,list:I})}let b=new Ge,S=Hn(0,0,1),E=Hn(),R=new Nt(16766305),w;return n.update=(M,C,I,L)=>{let O=w!==M;if(w=M,O)for(let{point:T,rest:N,index:V}of e){let U=M?.[V]?.m;U?T.set(U[0]*N.x+U[1]*N.y+U[2]*N.z+U[9],U[3]*N.x+U[4]*N.y+U[5]*N.z+U[10],U[6]*N.x+U[7]*N.y+U[8]*N.z+U[11]):T.copy(N)}for(let{k:T,color:N,mesh:V,list:U}of i){let X=C==="neural",k=C==="muscle",J=C==="ligament",et=T==="ligament"||T==="plate",at=T==="muscle"||T==="tendon";V.visible=T==="nerve"||T==="sensory"?X:et?J:at?k||X:!0;let nt=V.material.color;if(T==="nerve"?nt.set(4770508).lerp(R,pi(L)):X&&T!=="sensory"?nt.set(3695735):J&&!et?nt.set(7177613):T==="muscle"?nt.copy(_).lerp(y,pi(I)):nt.set(N),!!O){for(let Y=0;Y<U.length;Y++){let{a:B,b:H,width:j,depth:it,extra:K}=U[Y];b.position.lerpVectors(B.point,H.point,.5),E.subVectors(H.point,B.point);let st=E.length();st>1e-5?b.quaternion.setFromUnitVectors(S,E.divideScalar(st)):b.quaternion.identity(),b.scale.set(j,it,st/2+K),b.updateMatrix(),V.setMatrixAt(Y,b.matrix)}V.instanceMatrix.needsUpdate=!0}}},n}var Hm=new Map;function lb(n,t){if(n===t)return!0;if(!n||!t||n.length!==t.length)return!1;for(let e=0;e<n.length;e++){let i=n[e].m,s=t[e].m;if(i!==s){for(let r=0;r<i.length;r++)if(i[r]!==s[r])return!1}}return!0}function Th({wristOnly:n=!1}={}){let t=Hm.get(n);if(!t){let h=function(m,g,x){let p=new re(g,new We({vertexColors:!0,roughness:x}));p.name=m,p.castShadow=p.receiveShadow=!0,l.add(p)},l=new we;l.name="Striking hand";let u=tb(n),f=eb(u);nb(f),h("Skin",f,.67);for(let[m,g]of Object.entries(gi))h(m+" nail",ib(m,g,u),.4);n||h("Cuff",sb(),.9),t={root:l},Hm.set(n,t)}let e=new we,i=t.root.clone(),s=i.getObjectByName("Skin");e.name="Articulated hand",e.add(i);let r=s.geometry;s.geometry=r.clone();let o=Object.keys(gi).map(l=>[e.getObjectByName(l+" nail"),In.findIndex(h=>h.part===l&&h.station===8)]),a=null,c;return e.applyPose=(l,h="player",u=0,f=0)=>{let{center:m,u:g,v:x,w:p,sign:d=1,bones:v=null}=l;if(e.scale.y=d,e.quaternion.setFromRotationMatrix(new le().makeBasis(Hn(...g),Hn(...x).multiplyScalar(d),Hn(...p))),e.position.set(...m).multiplyScalar(1e3),i.visible=h==="player",!i.visible){c||(c=cb(),e.add(c)),c.visible=!0,c.update(v,h,u,f);return}if(c&&(c.visible=!1),!lb(a,v)){a=v,t.weights??=rb(r),ob(s.geometry,r,t.weights,v);for(let[_,y]of o){if(_.matrixAutoUpdate=!1,!v)_.matrix.identity();else{let b=v[y].m;_.matrix.set(b[0],b[1],b[2],b[9],b[3],b[4],b[5],b[10],b[6],b[7],b[8],b[11],0,0,0,1)}_.matrixWorldNeedsUpdate=!0}}},e}var dr=Math.PI,Ch=dr*2,{sin:Ao,cos:Eh,round:Xm,max:qa,min:ur}=Math,hr=new Map,hb=n=>n?"#ffe014":"#f8fafc";function Ah(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function qm(n,t){let e=n==="T",i=Ah(1024,1024),s=t?"#bcecff":hb(e),r=t?"#256296":e?"#111114":"#0970e4";i.fillStyle=s,i.fillRect(0,0,1024,1024),i.translate(512,512),i.scale(5.12,5.12);let o=(a,c)=>{i.fillStyle=c,i.fill(new Path2D(a))};if(e)o("M-4 -92 C-44 -92 -76 -63 -75 -13 C-74 9 -44 69 -82 44 C-61 85 -14 92 21 66 C48 46 77 -1 77 46 C101 7 82 -37 48 -55 C27 -67 -49 -59 -4 -92Z",r),o("M-56 -34 L-9 -43 C17 -47 40 -28 43 -2 L35 0 L43 6 C40 28 20 44 -2 44 C-26 44 -43 26 -44 3 L-36 3 L-44 -4 L-41 -17 Z",s),o("M-30 -26 L-5 -30 Q16 -32 28 -15 L-1 -12 L29 9 Q18 31 -3 32 Q-20 32 -29 17 L0 16 L-31 -6 L-25 -18 L-32 -25Z",r);else{i.strokeStyle=r,i.lineWidth=4.6;for(let a=0;a<12;a++)i.beginPath(),i.arc(0,0,72.8,a*dr/6+.054,(a+1)*dr/6-.054),i.stroke();o("M0 -32 C10 -32 18 -48 33 -48 Q48 -48 48 -33 C48 -19 32 -10 32 0 C32 10 48 18 48 33 Q48 48 33 48 C19 48 9 32 0 32 C-9 32 -19 48 -33 48 Q-48 48 -48 33 C-48 19 -32 10 -32 0 C-32 -10 -48 -19 -48 -33 Q-48 -48 -33 -48 C-18 -48 -10 -32 0 -32 Z",r),i.transform(1,0,-.176,1,0,0),o("M-21 -25 H6 Q14 -25 14 -17 Q14 -9 6 -9 H-14 V0 H-21 V-14 H5 Q8 -14 8 -17 Q8 -20 5 -20 H-17 Q-20 -20 -21 -25Z",s),o("M25 -3 Q23 2 18 2 H3 Q0 2 0 5 Q0 8 3 8 H17 Q23 8 23 13 H2 Q-6 13 -6 5 Q-6 -3 2 -3Z M-7 18 H25 Q23 24 17 24 H-7Z",s)}return i.getImageData(0,0,1024,1024).data}function Rd(n,t=!1){let e=new qs(n);return t&&(e.colorSpace=yn),e.wrapS=Xr,e.anisotropy=4,e}function ub(n,t){let s=nc(n,t),r=s.length-1,{pipRadius:o,relief:a}=xn[n],c=t/2,l=qm(n,!1),h=qm(n,!0),u=[Ah(2048,1024),Ah(2048,1024),Ah(2048,1024)],f=u.map(v=>v.createImageData(2048,1024)),[m,g,x]=f.map(v=>v.data),d=Array.from({length:2048},(v,_)=>Ch*((_+.5)/2048-.5)).map(Ao);for(let v=0;v<1024;v++){let _=(v+.5)/1024,y=dr*_,b=Ao(y),S=Eh(y),E=s[Xm(_*r)],R=c*b*Ch/E.n,w=c*(E.a-y),M=1024*ur(1023,qa(0,Math.floor((1-S)*512)));for(let C=0;C<2048;C++){let I=(C+.5)/2048-.5,L=I*E.n-E.odd/2,O=(L-Xm(L))*R,T=(O*O+w*w)/(o*o),N=T<1?3*a*Math.sqrt(1-T)/(o*o):0,V=O*N,U=w*N,X=127.5/Math.sqrt(1+V*V+U*U),k=(C+v*2048)*4;x[k]=128+V*X,x[k+1]=128+U*X,x[k+2]=128+X,x[k+3]=255;let J=Math.abs(I)>.25?0:4*(M+ur(1023,qa(0,Math.floor((1+d[C]*b)*512))));for(let et=0;et<3;et++)m[k+et]=l[J+et],g[k+et]=h[J+et];m[k+3]=g[k+3]=255}}return u.forEach((v,_)=>v.putImageData(f[_],0,0)),{ink:Rd(u[0].canvas,!0),ghost:Rd(u[1].canvas,!0),normal:Rd(u[2].canvas)}}var Eo=(...n)=>new z(...n),db=new hi(1,120,64).rotateX(dr/2).rotateZ(-dr/2);function fb(n){let{diameter:t,pipRadius:e,relief:i}=xn[n],s=t/2,r=nc(n),o=[],a=[],c=[];for(let y of r){y.start=o.length;for(let b=0;b<y.n;b++){let S=Ch*(b+y.odd*.5)/y.n;o.push(Eo(Ao(y.a)*Ao(S),-Ao(y.a)*Eh(S),Eh(y.a))),a.push([])}}for(let y=1;y<r.length;y++){let b=r[y-1],S=r[y],E=0,R=0;for(;E<b.n||R<S.n;){let w=b.start+E%b.n,M=S.start+R%S.n,C=(E+.5+b.odd*.5)/b.n,I=(R+.5+S.odd*.5)/S.n,L=E<b.n&&(R===S.n||C<I)?b.start+ ++E%b.n:S.start+ ++R%S.n;L!==w&&L!==M&&c.push([w,M,L])}}let l=[],h=[],u=[],f=[],m=new Map,g=(y,b,S=y)=>(l.push(y.x*b,y.y*b,y.z*b),h.push(S.x,S.y,S.z),u.push(.5+Math.atan2(y.x,-y.y)/Ch,.5+Math.asin(ur(1,qa(-1,y.z)))/dr),l.length/3-1);function x(y,b,S){let E=ur(u[y*2],u[b*2],u[S*2]);if(qa(u[y*2],u[b*2],u[S*2])-E<.5){f.push(y,b,S);return}for(let w of[y,b,S]){if(u[w*2]>.5){f.push(w);continue}m.has(w)||(m.set(w,l.length/3),l.push(l[w*3],l[w*3+1],l[w*3+2]),h.push(h[w*3],h[w*3+1],h[w*3+2]),u.push(u[w*2]+1,u[w*2+1])),f.push(m.get(w))}}let p=1-i/s,d=new Set;function v(y){let b=y.reduce((E,R)=>E.add(o[R]),Eo()).normalize(),S={dir:b,id:g(b,p)};for(let E of y)a[E].push(S)}for(let y of c){v(y);for(let b=0;b<3;b++){let S=y[b],E=y[(b+1)%3],R=ur(S,E)*o.length+qa(S,E);d.has(R)||(v([S,E]),d.add(R))}}for(let y=0;y<o.length;y++){let b=o[y],S=g(b,1),E=a[y],R=Eo().crossVectors(Math.abs(b.z)>.98?Eo(0,1,0):Eo(0,0,1),b).normalize(),w=Eo().crossVectors(b,R),M=({dir:I})=>Math.atan2(w.dot(I),R.dot(I));E.sort((I,L)=>M(I)-M(L));let C=E.map(({dir:I,id:L})=>{let O=I.dot(b),T=I.clone().addScaledVector(b,-O).normalize(),N=ur(e,s*Math.acos(ur(O,1))*.985),V=[S];for(let U of[.44,.78,1]){let X=N*U/s,k=(1-U*U)**1.5,J=b.clone().multiplyScalar(Eh(X)).addScaledVector(T,Ao(X)),et=3*i*U*Math.sqrt(1-U*U)/N,at=J.clone().addScaledVector(T,et).normalize();V.push(g(J,p+k*i/s,at))}return V.push(L),V});for(let I=0;I<C.length;I++){let L=C[I],O=C[(I+1)%C.length];x(S,L[1],O[1]);for(let T=1;T<L.length-1;T++)x(L[T],L[T+1],O[T+1]),x(L[T],O[T+1],O[T])}}let _=new Qt;return _.setAttribute("position",new kt(l,3)),_.setAttribute("normal",new kt(h,3)),_.setAttribute("uv",new kt(u,2)),_.setIndex(f),_.userData.pips=o.length,_}function Ym(n,t=!1,e=!1,i=!1,s=xn[n].diameter){let r=n+s;if(!hr.has(r)){if(hr.size>=4){let l=hr.keys().next().value,h=hr.get(l);for(let u of[h.ink,h.ghost,h.normal])u.dispose();hr.delete(l)}hr.set(r,ub(n,s))}let o=hr.get(r);e&&!o.skin&&(o.skin=fb(n));let a=new We({map:t?o.ghost:o.ink,normalMap:e||i?null:o.normal,roughness:.54,transparent:t,opacity:t?.63:1,depthWrite:!t}),c=new re(e?o.skin:db,a);return c.name=xn[n].name,c.renderOrder=t?6:1,c}var Ya=new z;function $n(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ya.copy(t),Ya[i]=0,Ya.normalize();let l=.5*o/(o+a),h=1-Ya.angleTo(n)/c;return Math.sign(Ya[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Rh=class n extends gs{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,g=u.length/6,x=new z,p=.5/o;for(let d=0,v=0;d<u.length;d+=3,v+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*r,u[d+1]=h.y*Math.sign(c.y)+l.y*r,u[d+2]=h.z*Math.sign(c.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/g)){case 0:x.set(1,0,0),m[v+0]=$n(x,l,"z","y",r,i),m[v+1]=1-$n(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),m[v+0]=1-$n(x,l,"z","y",r,i),m[v+1]=1-$n(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),m[v+0]=1-$n(x,l,"x","z",r,t),m[v+1]=$n(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),m[v+0]=1-$n(x,l,"x","z",r,t),m[v+1]=1-$n(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),m[v+0]=1-$n(x,l,"x","y",r,t),m[v+1]=1-$n(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),m[v+0]=$n(x,l,"x","y",r,t),m[v+1]=1-$n(x,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Ph(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Qt,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Zm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][f]);let g=Zm(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Zm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Te(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ji={R:457.2,height:203.2,P:{width:46,depth:54,outer:[[0,-49],[.00932601,-48.6947573,.03726924,-48.39065328],[5.13059056,-6.90887998],[7.72635445,-1.97514434,12.93965882,0],[16.81390606,-1.02000418,19.68360512,-3.81554124],[45.2858365,-46.42480963],[45.81815227,-47.66380812,46,-49],[44.53553391,-52.53553391,41,-54],[5,-54],[1.46446609,-52.53553391,0,-49]],socket:[[8,-45],[8,-24],[9.17157288,-21.17157288,12,-20],[26,-20],[28.82842712,-21.17157288,30,-24],[30,-45],[28.82842712,-47.82842712,26,-49],[12,-49],[9.17157288,-47.82842712,8,-45]]},T:{width:44,depth:74,outer:[[0,-71],[13,-4],[18,0,23,-4],[44,-71],[43.12,-73.12,41,-74],[3,-74],[.88,-73.12,0,-71]],socket:[[6,-66],[16,-13],[18.25,-11.25,20.5,-13],[37,-66],[36.41,-67.41,35,-68],[8,-68],[6.59,-67.41,6,-66]]}};function Ih(n){let t=([i,s])=>new yt(i+ji.R,s),e=[t(n[0])];for(let i of n.slice(1)){if(i.length===2){e.push(t(i));continue}let s=e.at(-1),r=t(i).sub(s),o=t(i.slice(2)).sub(s),a=2*r.cross(o),c=r.lengthSq(),l=o.lengthSq(),h=new yt((c*o.y-l*r.y)/a,(l*r.x-c*o.x)/a),u=h.clone().negate(),f=u.angleTo(o.clone().sub(h))*Math.sign(a),m=Math.ceil(Math.abs(f)/.1);for(let g=1;g<=m;g++)e.push(u.clone().rotateAround(new yt,f*g/m).add(h).add(s))}return e}function jm(n,t,e,{socket:i=!0}={}){let s=Ih(ji[n].outer),r=[s];i&&r.push(Ih(ji[n].socket).reverse());let o=new so(s);i&&o.holes.push(new Zs(r[1]));let a=[];function c(l){let h=l.index?l.toNonIndexed():l;h.deleteAttribute("uv"),a.push(h)}for(let l of r){let h=new wa([...l].reverse(),Math.max(24,Math.ceil(75*(e-t))),Math.PI/2-e,e-t);c(h.rotateX(Math.PI/2))}for(let[l,h]of[[t,!0],[e,!1]]){let u=new Ta(o);if(!h){let f=u.index.array;for(let m=0;m<f.length;m+=3)[f[m],f[m+1]]=[f[m+1],f[m]];u.computeVertexNormals()}c(u.rotateX(Math.PI/2).rotateZ(l))}return Ph(a)}var fr=ji.R,Ro=ji.height,Sn=2*Math.PI,Ki=Sn/5,Lh=2107183,Za=1383460,Km=2304820,Rs=(n,t,e,i)=>new Rh(n,t,e,1,i),Jm=(n,t,e)=>new z(n*Math.cos(t),n*Math.sin(t),e),Co=n=>Math.sign(n)*Math.pow(Math.abs(n),.42);function Pd(n,t,e,i=!0){let s=[],r=[];for(let a=0;a<=n;a++)for(let c=0;c<t;c++){if(s.push(...e(a/n,Sn*c/t)),!a)continue;let l=a*t+c,h=a*t+(c+1)%t;r.push(l-t,h-t,l,l,h-t,h)}if(i){let a=n*t;for(let c=1;c<t-1;c++)r.push(0,c+1,c,a,a+c,a+c+1)}let o=new Qt;return o.setAttribute("position",new kt(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function mb(n,t){n(Rs(36,86,9,3),15133679,479,0,t-2),n(Rs(31,78,12,4),Za,479,0,t-10),n(Rs(25,60,11,3),Lh,477,0,t-20);let e=Pd(48,16,(i,s)=>{let r=Sn-.77-(Sn-1.54)*i,o=53+(9+2*Math.cos(r))*Co(Math.cos(s)),a=(9+2*Math.cos(r))*(1+Co(Math.sin(s)));return[445+o*Math.cos(r),o*Math.sin(r),a]},!1);n(e,Lh);for(let i of[-1,1]){let s=Pd(24,20,(r,o)=>{let a=1-r,c=a**5,l=479+5*c-9*Math.sin(Math.PI*r),h=i*(27+6*a+9*c),u=11.5+5*c+1.5*r,f=15.5+5*c;return[l+f*Co(Math.cos(o)),h+u*Co(Math.sin(o)),(t-9)*r]});n(s,Lh);for(let[r,o,a]of[[31,492.5,35],[90,486.5,29]])n(new Si(3.1,3.1,2.2,12).rotateZ(Math.PI/2),659220,o,i*a,r)}}function gb(n,t){let e=Pd(19,64,(i,s)=>{let r=1-i,o=89+21*r,a=478+(19+6*r)*Co(Math.cos(s)),c=o/478*Co(Math.sin(s));return[a*Math.cos(c),a*Math.sin(c),i*(t-1.4)]});n(e,Lh),n(Rs(30,102,7,2.5),Za,478,0,t-1),n(Rs(5.5,22,11,2.1),988187,495,0,t-6),n(Rs(5.5,7,12,1.8),4015697,499,0,t-1.3);for(let i of[-1,1])n(new Si(4.5,4.5,2.5,14),Za,474,i*86,t-8)}var $m=Ro-1.65;function xb(n,t,e,i){let{width:s,depth:r,outer:o}=ji[n],a=Ro-r,c=1e3*t.spec.cordRadius,l=fr+s,h=t.points.filter(S=>S[2]).map(([S,E])=>Math.atan2(E,S)).sort((S,E)=>S-E),u=Sn/h.length,f=Ih(o),m=f.reduce((S,E,R)=>E.y>f[S].y?R:S,0),g=f.reduce((S,E,R)=>E.x>f[S].x?R:S,0),x=[[1e3*t.spec.radius,$m,0,0],[fr+6,Ro+c+.1,0,1]];for(let S=m;S<=g;S++){let E=f[S],R=f[S+1],w=f[S-1],M=E.clone().sub(w).normalize().add(R.clone().sub(E).normalize()).normalize(),C=c+(n==="P"?.5:.23);x.push([E.x-M.y*C,Ro+E.y+M.x*C,-M.y,M.x])}let p=e.map(S=>(S+Sn)%Sn).sort((S,E)=>S-E);function d(S){let E=(S%Sn+Sn)%Sn,R=p.findIndex(I=>I>E),w=R===0?p.at(-1)-Sn:R===-1?p.at(-1):p[R-1],M=R===-1?p[0]+Sn:p[R],C=Math.sin(Math.PI*(E-w)/(M-w))**2;return Jm(l+c+.75*C,E,a-2.4-.048*l*(M-w)*C)}let v=p.flatMap((S,E)=>{let R=p[E+1]??p[0]+Sn;return Array.from({length:10},(w,M)=>d(S+(R-S)*M/10))}),_=new Hi(v,!0);i(new ao(_,v.length*2,c,6,!0),Km);let y=[0];for(let S=1;S<x.length;S++)y.push(y.at(-1)+Math.hypot(x[S][0]-x[S-1][0],x[S][1]-x[S-1][1]));let b=h.reduce((S,E,R)=>S+E-R*u,0)/h.length;for(let[S,E]of h.entries()){let R=S%2?1:-1,w=C=>E+Math.min(1,C/40)*(b+S*u-E)+R*.83*C/(fr+22),M=x.map(([C,I,L,O],T)=>{let N=y[T],V=.33*c*(1+R*Math.cos(N*2*Math.PI/(u*fr)));return Jm(C+L*V,w(N),I+O*V)});M.push(d(w(y.at(-1)+5))),i(new ao(new Hi(M),24,c,6),Km)}return{hookCount:p.length,wrapCount:h.length}}function Id(n,t={}){let e=n?"T":"P",i=[],{width:s,depth:r}=ji[e],o=n?16763920:15791100,a=Ro-r;function c(x,p){let d=x.index?x.toNonIndexed():x;d.deleteAttribute("uv");let v=new Nt(p),_=new Float32Array(d.attributes.position.count*3);for(let y=0;y<_.length;y+=3)v.toArray(_,y);d.setAttribute("color",new Te(_,3)),i.push(d)}let l=80/(fr+18),h=[];function u(x,p){h.push(x),c(Rs(7,n?10:9,11,1.5).translate(fr+s-3.5,0,a-2).rotateZ(x),p),c(Rs(4.5,n?10:9,3.2,1.2).translate(fr+s+1,0,a-6.2).rotateZ(x),p)}let f=(x,p,d)=>c(jm(e,x,p,{socket:!1}).translate(0,0,Ro),d);for(let x=0;x<5;x++){let p=(x+(n?0:.25))*Ki,d=p+(n?Ki/2:0),v=(b,S,E=0,R=0,w=0)=>c(b.translate(E,R,w).rotateZ(d),S);if(n)f(p-Ki/2+l,p+Ki/2-l,o),f(d-l,d+l,Za),gb(v,a);else{f(p-Ki/2+.0015,p+Ki/2-.0015,o);let b=p+Ki/2;f(b-.0015,b+.0015,10398649),mb(v,a)}n&&u(d,Za);let _=n?5:12,y=n?(Ki-2*l-.078)/4:Ki/12;for(let b=0;b<_;b++){let S=p+y*(b-(_-1)/2);u(S,o)}}let m=xb(e,Bo(t),h,c),g=new re(Ph(i),new We({color:16777215,vertexColors:!0,roughness:.55,metalness:.04}));return g.castShadow=g.receiveShadow=!0,g.name=n?"TITAN reference":"Premier reference",g.userData.netFit=m,g}function Ld(n={}){let{spec:t,points:e,runs:i}=Bo(n),s=6,r=1e3*t.cordRadius,o=[],a=[],c=t.radius*1e3;for(let[y,b]of i.entries()){let S=y>=t.count,E=S?1:0;for(let[R,w]of b.entries()){let M=b[Math.max(0,R-1)],C=b[Math.min(b.length-1,R+1)],[I,L,O]=e[w],T=y%t.count-t.half+R-(b.length-1)/2,N=O?0:(S?-1:1)*(T%2?-1:1)*r*.8,V=o.length*s;if(o.push({id:w,a:M,b:C,x:I*1e3,y:L*1e3,z:$m+N,vertical:S,span:1e3*(e[C][E]-e[M][E])}),R)for(let U=0;U<s;U++){let X=V+U,k=V+(U+1)%s;a.push(X-s,k-s,X,k-s,k,X)}}}let l=new Qt,h=new Float32Array(3*o.length*s),u=h.slice(),f=Array.from({length:s},(y,b)=>[Math.cos(Sn*b/s),Math.sin(Sn*b/s)]);l.setAttribute("position",new Te(h,3).setUsage(uh)),l.setAttribute("normal",new Te(u,3).setUsage(uh)),l.setIndex(a);let m=new re(l,new We({color:2635072,roughness:.48,metalness:.04,emissive:527634}));m.name="Woven net",m.receiveShadow=!0,m.frustumCulled=!1;function g(y){let b=y.net;if(b.length!==e.length)throw RangeError("Net frame does not match the selected weave");let S=0;for(let{id:E,a:R,b:w,x:M,y:C,z:I,vertical:L,span:O}of o){let T=(b[w]-b[R])/O,N=1/Math.sqrt(1+T*T);for(let[V,U]of f){let X=-U*T*N,k=L?-V:X,J=L?X:V,et=U*N;u[S]=k,h[S++]=M+r*k,u[S]=J,h[S++]=C+r*J,u[S]=et,h[S++]=I+b[E]+r*et}}l.attributes.position.needsUpdate=!0,l.attributes.normal.needsUpdate=!0}let x={net:new Float32Array(e.length)},p=0,d,v;function _(y,b,S){if(S=Math.max(0,S),S===p&&(S===0||y===d&&b===v))return;d=y,v=b,p=S;let E=Math.max(1,Math.min(110,c-Math.hypot(y,b)));for(let[R,[w,M,C]]of e.entries()){let I=(1e3*w-y)**2+(1e3*M-b)**2,L=ln.clamp((c-1e3*Math.hypot(w,M))/E,0,1);x.net[R]=C?0:-S*Math.exp(-I/(2*130**2))*L*L*(3-2*L)}g(x)}return g(x),{mesh:m,updateFrame:g,update:_}}var _b=n=>["RestT","PadT","StrapT"].includes(n);function Dd(n,t,e){return _b(n)||/^(Frame|RootNut)/.test(n)?!1:n.startsWith("Carrier")?n==="Carrier"+t:n.startsWith(t==="T"?"Premier":"Titan")?!1:n.endsWith("Frame")||["Lock","Liner"].includes(n)?e==="pin":n.endsWith("Frame_M4")||["Knob","IndexInsert","IndexBolt"].includes(n)?e==="screw":!0}async function Qm(){let n=async s=>{let r=await fetch(s);if(!r.ok)throw Error("Unable to load "+s);return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json()},[t,e,i]=await Promise.all(["solids.bin","titan.bin","premier.bin"].map(n));if(!i.CarrierP||!i.PremierJaw)throw Error("Missing Premier parts");return{...t,...e,...i}}var Ji=(...n)=>new z(...n),{PI:Ud,cos:yb,sin:vb,min:Lo,max:Io,asin:Mb,atan2:bb,sqrt:Sb}=Math,pr=(n,t,e)=>{let i=new re(t,e);return n.add(i),i},t0=(n,t)=>new We({color:n,roughness:.58,...t}),Po=(n,t,e,i=3)=>n.setAttribute(t,new Te(e,i)),wb=2*Ud;async function e0(n,t=Qm()){let e=await t,i=new we,s=new we,r=new we;n.add(s),s.position.z=203.2,s.add(i,r),i.position.set(17,0,-13),r.position.set(61,0,-51);let o={Frame:2375256,Deck:1161900,Rocker:5337485,Dial:16737321,Lock:16759084,CarrierP:1388616,PremierJaw:2648202,PremierPads:2410684,PremierFrame:2244187,CarrierT:1522006,TitanJaw:2648202,TitanPads:2410684,TitanFrame:2244187,Liner:16556840},a={};for(let[c,[l,h]]of Object.entries(e)){if(!["P","T"].some(m=>Dd(c,m,"pin")))continue;let u=/^Deck|^Rocker/.test(c)?i:/^Dial|^Drive/.test(c)?r:s,f=new Qt;f.setAttribute("position",new kt(l,3)),f.setIndex(h),f.computeVertexNormals(),u!==s&&f.translate(-u.position.x,0,-u.position.z),a[c]=pr(u,f,t0(o[c]??10992326,{side:De})),a[c].name=c}return(c,l,h)=>{s.position.x=oc[c.host].radius,s.visible=c.withLip;let u=[12,17,22,27,32].includes(c.angle);for(let[m,g]of Object.entries(a)){g.visible=Dd(m,c.host,"pin")&&(u||!/^(Dial|Drive|Rocker|Lock|Index|Knob|Liner)/.test(m));let x=h||m.startsWith("Deck");g.material.transparent!==x&&(g.material.needsUpdate=!0),g.material.transparent=x,g.material.opacity=h?.24:x?.55:1,g.material.depthWrite=!x}let f=(c.angle-12)*Ud/180;i.rotation.y=-f,i.position.z=-13+1e3*l.lipZ,r.rotation.y=u?-f-Math.asin((-44.4+44*vb(f)+38*yb(f))/9.5):0}}function n0(n){let t,e,i,s,r,o,a,c,l,h,u,f,m,g,x,p,d,v,_=new Tn,y=new Ie({vertexColors:!0,side:De}),b=new Ie({color:1397633,opacity:.58,transparent:!0,depthWrite:!1}),S=new On({transparent:!0,side:De,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec3 color;
     varying vec3 mapped;
     void main(){mapped=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 mapped;
     void main(){
       float strength=max(max(mapped.r,mapped.g),mapped.b);
       gl_FragColor=vec4(mapped,smoothstep(.0,.10,strength)*.96);
       #include <colorspace_fragment>
     }`}),E=[601953,35526,4186820,16768610,16739125,16070496].map(L=>new Nt(L)),R=new Ie({color:16760153,side:De}),w=t0(2647675,{side:cn,clippingPlanes:[_],roughness:.76});function M(L){if(c===Fs(L.q)&&l===ts(L.q))return;if(e){for(let at of[e,s,r,o,i])n.remove(at),at.geometry.dispose();a.dispose()}c=Fs(L.q),l=ts(L.q);let{units:O,faces:T}=L;a=Ym(c,!1,!1,!1,l).material,t=new Qt,h=[],p=[];let N=[],V=new Map,U=Array.from(O);function X(at,nt){let Y=Lo(at,nt)*1e4+Io(at,nt);if(!V.has(Y)){let B=Ji().fromArray(O,at*3).add(Ji().fromArray(O,nt*3)).normalize();V.set(Y,U.length/3),U.push(B.x,B.y,B.z),p.push([at,nt])}return V.get(Y)}let k=(at,nt,Y)=>{let B=[at,nt,Y],H=B.map(j=>bb(U[j*3],-U[j*3+1])/wb+.5);if(Io(...H)-Lo(...H)>.5)for(let j=0;j<3;j++)H[j]<.5&&H[j]++;for(let j=0;j<3;j++){let it=B[j],K=U[3*it+2],st=Math.abs(K)>.999999?(H[(j+1)%3]+H[(j+2)%3])*.5:H[j];N.push(st,.5+Mb(K)/Ud),h.push(it)}};for(let at=0;at<T.length;at+=3){let nt=T[at],Y=T[at+1],B=T[at+2],H=X(nt,Y),j=X(Y,B),it=X(nt,B);k(nt,H,it),k(Y,j,H),k(B,it,j),k(H,j,it)}d=Float32Array.from(U),u=new Float32Array(h.length*3),f=u.slice(),m=u.slice(),g=u.slice(),Po(t,"position",u),Po(t,"normal",f),Po(t,"color",m),Po(t,"uv",Float32Array.from(N),2),e=pr(n,t,a),i=pr(n,t,S),i.renderOrder=9,i.frustumCulled=!1;let J=new Qt;Po(J,"position",g),J.setAttribute("normal",t.attributes.normal),s=pr(n,J,w);let et=new Qt;x=new Float32Array(18*h.length/3),Po(et,"position",x),o=pr(n,et,R),r=pr(n,new hi(l/2,54,36),new Ie({color:7661551,wireframe:!0,transparent:!0,opacity:.072,depthWrite:!1}));for(let at of[e,s,o])at.frustumCulled=!1;a.userData.detail=a.normalMap}function C(L,O){if(!v)return;let T=L.getWorldDirection(Ji());_.setFromNormalAndCoplanarPoint(T,O);let N=0,V=Array.from({length:4},()=>Ji());for(let X=0;X<u.length;X+=9){let k=0;for(let J=0;J<9;J+=3){let et=X+J,at=X+(J+3)%9,nt=T.x*u[et]+T.y*u[et+1]+T.z*u[et+2]+_.constant,Y=T.x*u[at]+T.y*u[at+1]+T.z*u[at+2]+_.constant;if(nt<0!=Y<0){for(let[B,H]of[[0,u],[2,g]]){let j=nt/(nt-Y);for(let it=0;it<3;it++)V[k+B].setComponent(it,H[et+it]*(1-j)+H[at+it]*j)}k++}}if(k===2)for(let J of[0,1,2,2,1,3])V[J].toArray(x,N),N+=3}let U=o.geometry;U.setDrawRange(0,N/3),U.attributes.position.needsUpdate=!0}function I(L,O,T,N){M(L),v=T==="section";let V=T==="press"||T==="stress",U=T==="clear";s.visible=o.visible=v,r.visible=U||v,r.position.copy(N),e.material=T==="press"?b:V?y:a,i.visible=T==="press",a.clippingPlanes=v?[_]:[],a.transparent=U,a.opacity=U?.39:1,a.depthWrite=!U,a.side=U?De:ai;let X=L.q.pips?a.userData.detail:null;(a.normalMap!==X||a.userData.mode!==T)&&(a.needsUpdate=!0),a.normalMap=X,a.userData.mode=T;let k=new Float32Array(d.length),J=k.slice(),et=new Float32Array(d.length/3),{faces:at}=L;k.set(O.xyz),V&&et.set(O[T]);for(let H=0;H<at.length;H+=3){let j=at[H]*3,it=at[H+1]*3,K=at[H+2]*3,st=k[it]-k[j],Et=k[it+1]-k[j+1],D=k[it+2]-k[j+2],mt=k[K]-k[j],ht=k[K+1]-k[j+1],_t=k[K+2]-k[j+2];for(let vt of[j,it,K])J[vt]+=Et*_t-D*ht,J[vt+1]+=D*mt-st*_t,J[vt+2]+=st*ht-Et*mt}for(let H=0;H<O.xyz.length;H+=3){let j=Math.hypot(J[H],J[H+1],J[H+2])||1;for(let it=H;it<H+3;it++)J[it]/=j}let nt=O.xyz.length/3;for(let[H,j]of p){let it=3*H,K=3*j,st=3*nt,Et=0,D=0;for(let mt=0;mt<3;mt++){let ht=k[K+mt]-k[it+mt];Et+=ht*J[it+mt],D+=ht*J[K+mt]}for(let mt=0;mt<3;mt++)J[st+mt]=(J[it+mt]+J[K+mt])*.5,k[st+mt]=(k[it+mt]+k[K+mt])*.5+(J[K+mt]*D-J[it+mt]*Et)*.125;et[nt++]=(et[H]+et[j])*.5}let Y=0,B=new Nt;for(let H of h){let j=3*H;if(V){let it=Lo(4.999,5*Sb(Io(0,et[H])/(T==="press"?Io(.01,L.peakPress):Io(.001,L.peakStress))));T==="press"&&et[H]<.01?B.setRGB(0,0,0):B.copy(E[Math.floor(it)]).lerp(E[Math.floor(it)+1],it%1),B.toArray(m,Y)}for(let it=0;it<3;it++,Y++)u[Y]=k[j+it],f[Y]=J[j+it],v&&(g[Y]=u[Y]-L.q.wall*f[Y])}for(let H of["position","normal","color"])t.attributes[H].needsUpdate=!0;v&&(s.geometry.attributes.position.needsUpdate=!0)}return{update:I,section:C,clip:_}}var Tb=n=>ln.smoothstep(n,0,1),Eb=n=>Ji(n.x,n.y,n.z).multiplyScalar(1e3);function Ab(n,t){let{path:e,time:i}=n.flight,s=ln.clamp(t-n.endState.time,0,i),r=.0025,o=Lo(e.length-2,Math.floor(s/r)),a=o===e.length-2?i-o*r:r;return Ji(...e[o]).lerp(Ji(...e[o+1]),a>0?(s-o*r)/a:1).multiplyScalar(1e3)}function i0(n,t){let e=n.frames.at(-1),i=Eb(e),{wx:s,wy:r,wz:o}=n.endState,a=Lo(t,n.endState.time+n.flight.time),c=Ab(n,a),l=Ji(s,r,o),h=l.length()*(a-e.time),u=new An().setFromAxisAngle(l.normalize(),h),f=ts(n.q)/2,m=Tb((a-n.endState.time)/.01),g=new Float32Array(e.xyz.length),x=Ji();for(let p=0;p<g.length;p+=3)x.fromArray(e.xyz,p).sub(i).applyQuaternion(u),x.setLength(ln.lerp(x.length(),f,m)).add(c).toArray(g,p);return{...e,xyz:g,time:a,x:c.x*.001,y:c.y*.001,z:c.z*.001,wx:s,wy:r,wz:o}}function s0(n){let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d"),i=e.createRadialGradient(48,48,0,48,48,48);i.addColorStop(0,"#020d18"),i.addColorStop(.38,"#020d1877"),i.addColorStop(1,"#020d1800"),e.fillStyle=i,e.fillRect(0,0,96,96);let s=pr(n,new Gi(1,1),new Ie({map:new qs(t),depthWrite:!1,transparent:!0}));return(r,o,a)=>{if(s.visible=o!=null&&!!r.flight&&o>=r.endState.time,!s.visible)return;let c=Io(0,a.z-ts(r.q)/2);s.position.set(a.x,a.y,.6),s.scale.setScalar(150+Lo(170,c*.37)),s.material.opacity=.82/(1+c/145)}}var Ve=(...n)=>new z(...n),Nd=n=>Ve(n.x,n.y,n.z).multiplyScalar(1e3);function Cb(n,t,e){if(e<0){let r=n.frames[0],{pos:o}=t.at(e),a=Ve(...o).sub(Nd(r)).toArray();return{...r,x:o[0]*.001,y:o[1]*.001,z:o[2]*.001,time:e,xyz:r.xyz.map((c,l)=>c+a[l%3])}}if(n.flight&&e>=n.endState.time)return i0(n,e);let i=0,s=n.frames.length-1;for(;s>i+1;){let r=i+s>>1;n.frames[r].time<e?i=r:s=r}return e-n.frames[i].time<n.frames[s].time-e?n.frames[i]:n.frames[s]}async function r0(n,t=!1){let e=new $r,i=new Ba({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});i.setPixelRatio(Math.min(2,devicePixelRatio)),n.prepend(i.domElement);let s=new vs(-1,1,1,-1,1,7e4);s.up.set(0,0,1),s.position.set(1500,-9200,2e3);let r=new _h(s,i.domElement);r.enablePan=!1,r.minZoom=.48,r.maxZoom=6;let o=new Js(16773855,2.15),a=new Js(11198463,1.65);o.position.set(3,-5,6),a.position.set(-2,3,4);let c=Vm(),l=Th({wristOnly:!0}),h=Th({wristOnly:!0}),u=new we;e.add(new co(16777215,9351105,1.48),o,a,c,l,h,u);let f=n0(e),m=await e0(u),g=s0(e),x=new ho(22e3,88,5870993,6396051);x.rotation.x=Math.PI/2,x.material.transparent=!0,x.material.opacity=.13,x.material.depthWrite=!1,e.add(x);let p;if(t){x.material.opacity=.062;let nt=new re(new Gi(35e3,35e3),new We({color:1654861,roughness:.91}));nt.position.z=-3,e.add(nt);let Y=new re(new Ys(2585,160),new Ie({color:2580592,transparent:!0,opacity:.26,depthWrite:!1}));Y.position.z=-1,e.add(Y),o.position.set(-2,-3,5),a.position.set(2,3,3),p=new re(new Ys(1,40),new Ie({color:398881,transparent:!0,opacity:.25,depthWrite:!1})),p.scale.set(390,225,1),e.add(p)}let d=(nt,Y,B,H)=>{let j=new re(new oo(nt-Y,nt,320),new Ie({color:B,transparent:!0,opacity:H,side:De,depthWrite:!1}));return j.position.z=1,e.add(j),j},v=d(2600,24,9558213,.5),_=d(1e3,19,9694690,.65);d(8500,28,6593455,.52);let y=d(58,11,16756079,.95);d(460,460,268067,.34);let b=[0,1].map(()=>d(160,160,2836,.44)),S=new we;e.add(S);function E(nt,Y,B=!1){let H=B?new Ea({color:Y,dashSize:28,gapSize:14,transparent:!0,opacity:.8}):new xs({color:Y,transparent:!0,opacity:.9}),j=new eo(new Qt().setFromPoints(nt),H);B&&j.computeLineDistances(),S.add(j)}let R,w,M,C=Ve(),I=0,L="court",O=!1,T,N=1;function V(nt,Y){let B=nt.q;if(R=nt,N=B.hand==="L"?-1:1,w)for(let j of[w.mesh,M])u.remove(j),j.geometry.dispose(),j.material.dispose();w=Ld(B),M=Id(B.host==="T",B),u.add(w.mesh,M);for(let j of S.children)j.geometry.dispose(),j.material.dispose();S.clear(),E(Y.path.map(j=>Ve(...j.pos)),16760690),E(nt.frames.map(Nd),9499616,!0),nt.flight&&E(nt.flight.path.map(j=>Ve(...j).multiplyScalar(1e3)),9365470,!0),y.position.set(B.aim,B.across,209);let H=B.distance<1e3;v.material.opacity=H?.12:.56,_.material.opacity=H?.62:.23}let U=Lm(e,n,()=>J(t?"serve":"body"));function X(nt){U.select(nt,T),J("path")}function k(){if(O||!R)return;O=!0;let nt=n.clientWidth,Y=n.clientHeight,B=nt/Y,H=R.q.distance<1e3,j=Ve(H?-585:-1300,100,735),it=Math.max(2220,(H?3e3:4420)/B);if(L==="path"&&U.focus)j.copy(U.focus.center),it=U.focus.h*Math.max(1,1/B);else if(L==="fingers"){j.copy(C);let K=R.q.serveKind==="reverse"?-1:1;j.x-=29,j.z+=K*17,it=Math.max(246,343/B)}else if(L==="rim")j.copy(C),j.lerp(Ve(466,0,202),.27),it=Math.max(257,436/B);else if(L==="net")j.copy(C).lerp(Ve(126,0,225),.39),it=Math.max(529,887/B);else if(L==="serve"){let K=ln.smoothstep(I,.02,.26),st=1-ln.smoothstep(I,-.185,.11);j.set(-1430-900*st+135*K,0,827-85*K);let Et=ln.lerp(4400,2160,st);it=Math.max(2110,Et/B)}else L==="hand"?(j.copy(C),it=Math.max(395,630/B)):L==="body"?(j.copy(Ve(...T.hip)),j.x+=210,j.z=T.height*(H?.32:.44),it=Math.max(T.height*(H?.93:1.25),2020/B)):L==="above"&&(j.z=280,it=Math.max(2420,(H?3e3:4410)/B));if(R.flight&&(L==="court"||L==="above"||L==="serve")){let K=ln.smoothstep(I,R.endState.time,R.endState.time+Math.min(.32,R.flight.time*.55));j.lerp(Ve(0,0,L==="serve"?920:210).lerp(C,L==="serve"?.48:.6),K),it=ln.lerp(it,Math.max(2200,C.z*1.46+650,C.length()*1.6/B+1e3,Math.hypot(C.x,C.y)*1.32),K)}s.position.add(j.clone().sub(r.target)),r.target.copy(j),Object.assign(s,{left:-B*it/2,right:B*it/2,top:it/2,bottom:-it/2}),s.updateProjectionMatrix(),r.update(),i.render(e,s),O=!1}function J(nt){nt!=="path"&&U.select(null),L=nt;let Y=R?.q.serveKind==="reverse"?-1:1,B=nt==="rim"?Ve(.28,-N,.225):nt==="net"?Ve(.56,-N,.62):nt==="fingers"?Ve(Y<0?-.85:-.23,-N,.19):nt==="serve"?Ve(.34,-N,.26):nt==="above"?Ve(.001,-.025,1):nt==="body"?Ve(.66,-N,.18):nt==="hand"?Ve(.55,-N,.44):Ve(.13,-N,.24);s.zoom=1,s.position.copy(r.target).addScaledVector(B.normalize(),2e4),k()}r.addEventListener("change",k),new ResizeObserver(()=>{i.setSize(n.clientWidth,n.clientHeight,!1),k()}).observe(n);function et(nt,Y,B,H,j,it=!1){if(nt!==R){let D=(nt.q.hand==="L"?-1:1)!==N;L==="path"&&J(t?"serve":"body"),V(nt,Y.feed),D&&(s.position.y=2*r.target.y-s.position.y)}I=B,T=Y.at(B),U.update(T);let K=Cb(nt,Y.feed,B),st=nt.q;C=Nd(K),T.showHand=!1,c.applyPose(T,H),l.applyPose(T.palm,H,T.activation.wrist,T.command.wrist),h.applyPose(T.freePalm,H,0,0),p&&p.position.set(T.hip[0],T.hip[1],1),[T.left,T.right].forEach(({toe:D,heel:mt},ht)=>{let _t=b[ht];_t.scale.y=.39,_t.rotation.z=Math.atan2(D[1]-mt[1],D[0]-mt[0]),_t.position.copy(Ve(...D).lerp(Ve(...mt),.5)),_t.material.opacity=.43/(1+_t.position.z/55),_t.position.z=1});let Et=1e3*ac(st).x;return u.rotation.y=K.tilt,u.position.set(1e3*K.X-139*K.tilt,0,1e3*K.H+Et*K.tilt),w.updateFrame(K),m(st,K,!1),S.visible=y.visible=j,f.update(nt,K,it&&B>=0&&B<nt.endState.time?"press":"skin",C),g(nt,B,C),k(),T}function at(nt,Y){let B=i.domElement.getBoundingClientRect(),H=new Ra,j=[];H.setFromCamera(new yt(2*(nt-B.left)/B.width-1,1-2*(Y-B.top)/B.height),s);for(let A of[c,l,h])A.traverseVisible(Z=>{Z.isMesh&&(Z.isInstancedMesh?Z.computeBoundingSphere():Z.geometry.computeBoundingSphere(),j.push(Z))});let it=H.intersectObjects(j,!1),K=it.find(A=>!A.object.material.depthTest||!A.object.material.transparent)??it[0];if(!K)return"";let{object:st,faceIndex:Et,instanceId:D}=K,{structures:mt,trianglesPerPath:ht,landmarks:_t,region:vt}=st.userData,$t=(A,Z)=>(Z===1?"Left \xB7 ":Z===-1?"Right \xB7 ":"")+A;if(mt){let A=mt[Math.floor(Et/ht)];return $t(A.name,A.side)}if(_t){let A=st;for(;A.parent&&A.parent!==e;)A=A.parent;let Z=T.striking==="left"?1:-1;return $t(_t[D],A===l?Z:-Z)}if(!vt)return"";let{key:Rt,side:Lt,type:ie}=vt;return $t(ie==="surface"?{head:"Skull",neck:"Cervical spine",trunk:"Spine and rib cage",pelvis:"Pelvis",scapula:"Scapula",upper:"Humerus and joint ends",fore:"Forearm joints",thigh:"Femur and knee",shin:"Tibia and fibula",foot:"Foot bones",hand:"Hand bones"}[Rt]:{head:"Cranial",neck:"Neck",trunk:"Trunk",pelvis:"Hip",scapula:"Shoulder",upper:"Upper arm",fore:"Forearm",thigh:"Thigh",shin:"Lower leg",foot:"Foot",hand:"Hand"}[Rt]+(ie==="nerve"?" nerve paths":" muscles"),Lt)}return{draw:et,reset:J,identify:at,focusPath:X}}var{links:o0}=Xd("body"),Ct=n=>document.getElementById(n),Ke=new URLSearchParams(location.search),Uh={apex:["throwSliders","Toss rise",5,80," cm"],travel:["throwSliders","Horizontal travel",5,38," cm"],contact:["geometrySliders","Ball center above ground",30,140," cm"],reach:["geometrySliders","Reach past the line",15,85," cm"],aim:["setSliders","Aim depth",-28,36," cm"],across:["setSliders","Aim across",-28,28," cm"],angle:["setSliders","Lip angle",0,32,"\xB0"],height:["bodySliders","Player height",150,205," cm"],power:["bodySliders","Swing effort",30,100,"%"],turn:["bodySliders","Torso turn",0,100,"%"],brush:["bodySliders","Wrist action",0,100,"%"],snap:["bodySliders","Wrist timing",-60,45," ms"],delay:["bodySliders","Signal delay",0,60," ms"],speed:["goalSliders","Target speed",5,17," m/s",.5],spin:["goalSliders","Total spin",0,1200," rpm",10]},l0=["shot","host","phase","touch","hand"],Nh={speed:12,spin:760},$=ns(Object.hasOwn(cc,Ke.get("style"))?Ke.get("style"):"low"),kd=Object.keys(pc);if(kd.includes(Ke.get("serve"))){$=Ii(Ke.get("serve"),"P","P","R",17,{clean:Ke.has("clean")?Ke.get("clean")==="1":void 0}),$.stance=$.serveKind!=="dooley"&&Object.hasOwn(mc,Ke.get("stance"))?Ke.get("stance"):Ar($.serveKind),delete $.ballId,$.variation={};for(let[n,,,t,e]of uc){let i=Ke.get("motion_"+n);i!==null&&+i>=t&&+i<=e&&($.variation[n]=+i)}}gc($,pf(Ke));var Rb=Cf((n,t)=>{$[n]=t,Ls(),$i()},!1),mr,ne,Do,Ps,Ka,Vd=!1,Ci="player",Qn,Is,gr,Fh,Fd,Od,tc=!0,xe=(n,t=1)=>Number.isFinite(n)?n.toFixed(t):"\u2014",ja=n=>Math.abs(n)<.5?"0":(n>0?"+":"")+xe(n,0),Ee=(n,t)=>Ct(n).textContent=t,ec=(n,t)=>document.querySelectorAll("[data-"+n+"]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset[n]===t))),Pb={low:"A compact toss toward the near half of the net. Change the aim to test a rim or lip hit.",high:"Let the ball drop from above the strike point. The longer fall changes how fast it meets the hand.",roll:"A Dooley-inspired weight shift and side bend. The timing and hand motion are estimates.",rally:"A descending feed near the no-hit zone. The lead toe stays outside the 1 m circle."};function Bd(){let n=$.serveKind?Ii($.serveKind):ns($.style),t=new URLSearchParams({host:$.host});$.ballId&&t.set("ballId",$.ballId),t.set("style",$.style);for(let[e,[,,,i]]of Object.entries(Os))$[e]!=null&&$[e]!==i&&t.set(e,$[e]);if($.serveKind){t.set("serve",$.serveKind),t.set("clean",+$.clean),t.set("stance",$.stance||Ar($.serveKind));for(let[e,i]of Object.entries($.variation??{}))t.set("motion_"+e,i)}for(let e in n)!["ballId","host"].includes(e)&&n[e]!==$[e]&&t.set(e,e==="lip"||e==="clean"?+$[e]:$[e]);return location.origin+location.pathname+"?"+t}function Ls(){Ka=null,Ct("undo").hidden=!0,Ee("suggestion","")}function Ja(){$.armSpan=$.height+($.spanDelta||0),$.serveKind&&($.retarget=mf($)),Rb($),Ct("playerStance").hidden=!$.serveKind,ec("style",$.style);let n=$.style==="rally";Ct("throw").hidden=n,Ct("angle").disabled=!$.lip,Ee("tip",$.serveKind?"Service-line "+pc[$.serveKind].toLowerCase()+". "+($.clean?"Palm direction adjusts for a net target.":"Palm direction stays fixed until you change the aim.")+" Choose a movement to start a new swing.":Pb[$.style]),Ct("contact").min=n?29:60;for(let s of l0)Ct(s).value=s==="shot"&&$.serveKind?$.serveKind:$[s];Ct("ballId").value=$.ballId??"",Ct("lip").checked=$.lip;for(let[s,[,,,,r]]of Object.entries(Uh)){let o=$[s]??Nh[s];Ct(s).value=s==="angle"&&o>17?17+(o-17)/5:o,Ee("value-"+s,o+r)}let t={set:$.host,...$.ballId?{ballId:$.ballId}:{}},e=new URLSearchParams(t);Ct("modelTab").href="./?"+e+"&angle="+$.angle+"#model",Ct("flightTab").href="./?"+e+"&angle="+$.angle+"#flight",document.querySelector(".brand").href=Ct("modelTab").href,Ct("toStudio").href="studio.html?"+new URLSearchParams({...t,shot:$.shot,hand:$.hand,touch:$.touch,angle:$.lip?$.angle:"bare",...n?{low:1}:{}});let i=new URLSearchParams({...t,serve:$.serveKind||(kd.includes($.shot)?$.shot:"cut"),hand:$.hand,angle:$.angle,lipOn:+$.lip});if($.serveKind){for(let[s,r]of Object.entries($.variation??{}))i.set(s,r);i.set("stance",$.stance||Ar($.serveKind)),i.set("target",$.clean?"net":"edge"),i.set("across",$.across);for(let s in Os)$[s]!=null&&i.set(s,$[s])}Ct("serveHome").href=o0.rim.href="studio.html?"+i,o0.lab.href=qd({...t,hand:$.hand,angle:$.angle,serve:$.serveKind||$.shot}),history.replaceState(null,"",Bd())}function Ib(n){let{height:t,shot:e,host:i,ballId:s,hand:r,touch:o,angle:a,lip:c}=$,l=$;$=n==="roll"?{...Ii("dooley",i,s,r,a,{withLip:c}),ballId:s}:{...ns(n),height:t,shot:e,host:i,ballId:s,hand:r,touch:o,angle:a,lip:c},gc($,l),Ls(),$i()}for(let[n,[t,e,i,s,r,o=1]]of Object.entries(Uh)){let a=document.createElement("label");a.className="slider",a.innerHTML="<span>"+e+'<output id="value-'+n+'" for="'+n+'"></output></span><input type="range" id="'+n+'" min="'+i+'" max="'+s+'" step="'+o+'">',Ct(t).append(a);let c=Ct(n);if(n==="angle"){let l=[...Array.from({length:18},(u,f)=>f),22,27,32];c.max=l.length-1;let h=Number(Ke.get("angle"));Ke.has("angle")&&l.includes(h)&&($.angle=h),c.oninput=()=>Ee("value-angle",l[c.value]+"\xB0"),c.onchange=()=>{$.angle=l[c.value],Ls(),$i()};continue}if(c.oninput=()=>Ee("value-"+n,c.value+r),n in Nh)c.oninput=()=>{Nh[n]=+c.value,Ee("value-"+n,c.value+r)};else{let l=Number(Ke.get(n));Ke.has(n)&&l>=i&&l<=s&&($[n]=Math.round(l)),c.onchange=()=>{$[n]=+c.value,Ls(),$i()}}}$.style!=="rally"&&($.contact=Math.max(60,$.contact));Object.hasOwn(xn,Ke.get("ballId"))&&($.ballId=Ke.get("ballId"));Ct("ballId").onchange=()=>{$.ballId=Ct("ballId").value||null,Ls(),$i()};for(let n of[...l0,"lip"]){let t=Ct(n);n==="lip"?$.lip=Ke.get("lip")!=="0":Array.from(t.options).some(e=>e.value===Ke.get(n))&&($[n]=Ke.get(n)),t.onchange=()=>{if($[n]=n==="lip"?t.checked:t.value,n==="shot"&&($.serveKind||["push","dooley"].includes($.shot))&&kd.includes($.shot)){let{host:e,ballId:i,hand:s,angle:r,lip:o}=$,a=$;$={...Ii($.shot,e,i,s,r,{withLip:o,clean:$.clean}),ballId:i},$.stance=Ar($.serveKind),gc($,a)}else(n==="touch"||n==="shot")&&(delete $.serveKind,delete $.variation,delete $.stance,delete $.clean);Ls(),$i()}}$.serveKind&&($.touch!=="palm"||$.shot!==Ii($.serveKind).shot)&&delete $.serveKind;["push","dooley"].includes($.shot)&&($.shot=$.shot==="push"?"flat":"cut");Ct("styles").onclick=n=>{n.target.dataset.style&&Ib(n.target.dataset.style)};Ct("choices").onclick=n=>{let t=n.target.dataset.panel;if(t){ec("panel",t);for(let e of document.querySelectorAll(".panel"))e.hidden=e.id!==t}};Ct("reset").onclick=()=>{$=$.serveKind?{...Ii($.serveKind,$.host,$.ballId,$.hand,$.angle,{withLip:$.lip}),ballId:$.ballId}:{...ns($.style),host:$.host,ballId:$.ballId},Ls(),$i()};Ct("copy").onclick=async()=>{try{await navigator.clipboard.writeText(Bd()),Ee("copy","Copied \u2713"),setTimeout(()=>Ee("copy","Copy swing link \u2197"),1600)}catch{window.prompt("Copy this swing link",Bd())}};for(let[n,t]of Go){let e=document.createElement("div");e.innerHTML='<strong id="a-'+n+'"></strong>'+t+'<div class="meter"><span id="b-'+n+'"></span><em id="c-'+n+'"></em></div>',Ct("bars").append(e)}function xr(n){cancelAnimationFrame(Od),Vd=n,Ee("play",n?"\u2161 Pause":"\u25B6 Play"),n&&((tc||Qn>=gr-.001)&&(Qn=Is,tc=!1),Fd=performance.now(),Od=requestAnimationFrame(h0))}function h0(n){Vd&&(Qn=Math.min(gr,Qn+Math.min(.075,(n-Fd)*.001)*Number(Ct("rate").value)),Fd=n,_r(),Qn>=gr?xr(!1):Od=requestAnimationFrame(h0))}Ct("play").onclick=()=>xr(!Vd);Ct("seek").oninput=()=>{ne&&(xr(!1),tc=!1,Qn=Is+(gr-Is)*Ct("seek").value/4e3,_r())};Ct("views3").onclick=n=>{let t=n.target.dataset.view;!t||!ne||(ec("view",t),mr.reset(t),_r())};Ct("modes").onclick=n=>{let t=n.target.dataset.mode;t&&(Ci=t,ec("mode",Ci),t!=="player"&&(document.querySelector(".readout").open=!0),_r())};var $a,a0,c0,u0="Tap a structure to identify it";Ct("court").onpointerdown=n=>{$a=n.isPrimary?[n.clientX,n.clientY]:null};Ct("court").onpointercancel=()=>{$a=null};Ct("court").onpointerup=n=>{if(!$a||!mr||!ne||Ci==="player")return;let[t,e]=$a;if($a=null,Math.hypot(n.clientX-t,n.clientY-e)>5)return;let i=mr.identify(n.clientX,n.clientY);i&&xr(!1),Ee("structure",i||u0)};Ct("path").onchange=()=>_r();function Dh(n){xr(!1),tc=!1,Qn=n,_r()}function _r(){if(!ne)return;(Ci!==a0||c0!==ne)&&(a0=Ci,c0=ne,Ct("structure").hidden=Ci==="player",Ee("structure",u0));let n=mr.draw(ne,Do,Qn,Ci,Ct("path").checked),t=Math.round((Qn-ne.strikeStart.time)*1e3),e=Fh.findLastIndex(([,c])=>c<=Qn+5e-4),i=Fh[e]?.[0]||"Windup";Ee("phaseName",i),Ee("time",(t>0?"+":"")+t+" ms"),Ct("seek").value=4e3*(Qn-Is)/(gr-Is),Array.from(Ct("jumps").children).forEach((c,l)=>c.setAttribute("aria-pressed",String(l===e))),Ee("caption","Body at "+i.toLowerCase());let s=n[n.striking],o=[Xo(n).kneeAngle,n.lean,s.elbowAngle,n.wristBend];for(let[c,l]of o.entries())Ee("joint"+c,xe(l,0)+"\xB0");Ee("context",{player:"Angles follow the front knee and striking arm. Torso lean is measured from upright.",skeleton:"The elbow and knee bend to reach the target with fixed segment lengths. The hand angle is relative to the forearm.",muscle:"Warmer colors show more modeled activation. Compare these bars with the earlier motor commands.",ligament:"Bands follow joint landmarks as the skeleton moves. The model does not calculate ligament strain or injury risk.",neural:"Yellow branches illustrate the timing of a command. The nerve paths are schematic."}[Ci]);for(let[c]of Go)Ee("a-"+c,Math.round(n.activation[c]*100)+"%"),Ct("b-"+c).style.transform="scaleX("+n.activation[c]+")",Ct("c-"+c).style.left=n.command[c]*100+"%",Ct("c-"+c).hidden=n.command[c]===0}function d0(n){ne=n;let t=ne.q,{feed:e}=Do=Yh($,t,ne.entry?.time),i=Wo($,ne),s=ne.handExit,r=ne.strikeStart,o=$.style==="rally",a=hc(s);Is=o?e.start:Math.min(-.31,e.start-.115),gr=ne.endState.time+(ne.flight?.time||0),Fh=[["Windup",Is],[o?"Feed":"Toss",e.start],["Contact",r.time],["Release",s.time],["Net",ne.entry?.time],["Rebound",ne.latest?.time],["Landing",ne.flight?gr:null]].filter(v=>Number.isFinite(v[1])).sort((v,_)=>v[1]-_[1]),Ct("jumps").replaceChildren();for(let[v,_]of Fh){let y=document.createElement("button");y.textContent=v,y.onclick=()=>Dh(_),Ct("jumps").append(y)}Ct("output").innerHTML=[["Off hand",xe(s.speed),"m/s"],["Spin",xe(a.total,0),"rpm"],["Peak",xe(ne.flight?.apex,2),"m"],["Landing",xe(ne.flight?.range),"m"]].map(([v,_,y])=>"<div>"+v+"<b>"+_+" <span>"+y+"</span></b></div>").join(""),Ct("joints").innerHTML=["Front knee","Torso lean","Elbow bend","Hand angle"].map((v,_)=>"<div>"+v+'<b id="joint'+_+'"></b></div>').join(""),Ee("flags",i.warnings.join(" ")),Ct("flags").hidden=!i.warnings.length;let c=i.contact,l=c[c.striking].elbowAngle;Ee("sequence","At the first touch, the torso leans "+xe(c.lean,0)+"\xB0 forward and "+xe(Math.abs(c.bank),0)+"\xB0 sideways. Elbow bend is "+xe(l,0)+"\xB0. The palm tilts "+xe(t.pitch,1)+"\xB0 down and turns at "+xe(t.twist,1)+" rad/s.");let h=ne.frames.find(v=>v.time===ne.stats[0].time),u=h&&uf(h,Do.at(h.time));Ct("wrench").hidden=!u,u&&(Ee("moment","At peak normal contact load, the ball pushes back with "+xe(u.force,0)+" N. Its external moment is "+xe(u.wrist)+" N\xB7m about the wrist, "+xe(u.elbow)+" N\xB7m about the elbow and "+xe(u.shoulder)+" N\xB7m about the shoulder."),Ct("peakJump").onclick=()=>Dh(h.time));let f=Do.at(.013-.125),m=Do.at(.013+.1),g=[["Lead knee",v=>Xo(v).kneeAngle],["Forward lean",v=>v.lean],["Side tilt",v=>Math.abs(v.bank)],["Torso turn",v=>v.rotation*($.hand==="R"?1:-1)],["Elbow bend",v=>v[v.striking].elbowAngle],["Hand angle",v=>v.wristBend]];Ct("poses").innerHTML=g.map(([v,_])=>"<tr><th>"+v+"</th>"+[f,c,m].map(y=>"<td>"+xe(Math.round(_(y)),0)+"\xB0</td>").join("")+"</tr>").join(""),Ct("chain").replaceChildren(...Go.map(([v,_,y])=>{let b=y+(v==="wrist"?$.snap:0),S=document.createElement("button");return S.textContent=_+"  "+b+" ms",S.disabled=.013+b*.001<Is,S.onclick=()=>{Ci="neural",ec("mode",Ci),Dh(.013+(b+1)*.001)},S}));let x=t.host==="P"?"Premier Spike":"Spikeball TITAN",p=xn[Fs(t)],d=[x+" set \xB7 "+p.name+" \xB7 "+(pc[$.serveKind]||rf[$.shot].name)+" \xB7 "+($.hand==="R"?"Right":"Left")+" hand \xB7 "+($.lip?$.angle+"\xB0 lip":"Original rim"),o?"The feed enters at "+xe(r.vz,2)+" m/s vertically.":"Toss to contact took "+xe(1e3*(r.time-e.start),0)+" ms. The ball moved "+xe(i.distance/10)+" cm from release and was "+(r.vz<0?"falling":"rising")+" at "+xe(Math.abs(r.vz),2)+" m/s vertically.","Spin components at release were "+ja(a.top)+" rpm topspin, "+ja(a.side)+" rpm sidespin and "+ja(a.twist)+" rpm twist.",ne.entry?"First net touch was "+ja(ne.entry.patch[0]*100)+" cm deep and "+ja(ne.entry.patch[1]*100)+" cm across. "+(ne.stats[2].peak?"The rim was hit. ":"")+($.lip?ne.stats[3].peak?"The ball engaged the lip.":"The ball missed the lip.":""):"The ball missed the net.",ne.flight?"Peak measures the ball\u2019s underside above ground after rebound. Landing measures from center. "+(o?ne.flight.range>8.5?"Beyond the 8.5 m boundary.":ne.flight.range<=1?"Inside the no-hit zone.":"Between the 1 m and 8.5 m circles.":"The rally boundary does not judge a serve."):"No landing estimate."];Ct("report").replaceChildren(...d.map(v=>{let _=document.createElement("p");return _.textContent=v,_})),Rf($,ne,Do,v=>{Dh(v),Ct("court").scrollIntoView({block:"center",behavior:"instant"})},v=>mr.focusPath(v)),tc=!0,Qn=r.time,_r()}function Qa(n){Ct("play").disabled=Ct("seek").disabled=Ct("find").disabled=!n}function $i(n=null){if(!mr)return;xr(!1),Ja(),Qa(!1),Ps?.terminate(),Ps=new Worker("motion-worker.js",{type:"module"}),Ct("busy").hidden=!1,Ee("busy",n?"Searching for a swing\u2026":"Preparing replay\u2026");function t(e){Ps.terminate(),Ct("busy").hidden=!0,Ct("flags").hidden=!1,Ee("flags",e),ne&&($={...zd},Ja(),Qa(!0),Ee("flags",e+" Restored the previous swing."))}Ps.onerror=e=>t(e.message||"Could not start the simulator. Reload and retry."),Ps.onmessage=({data:e})=>{if(e.progress){Ee("busy",e.progress);return}if(e.error){t(e.error);return}if(Ps.terminate(),n){e.matched&&(Ka={s:$,r:ne},Ct("undo").hidden=!1);let i=e.r,s=e.s,r=hc(i.handExit),o=Wo(s,i).contact,a=["power","turn","brush","aim"].filter(l=>s[l]!==$[l]).map(l=>Uh[l][1]+" "+$[l]+" \u2192 "+s[l]+Uh[l][4]),c=e.valid?e.matched?"Closest trial applied":"Kept the original swing":"No feasible match found.";Ct("suggestion").innerHTML="<b>"+c+"</b><p>Target "+n.speed+" m/s \xB7 "+n.spin+" rpm</p><p>Result "+xe(i.handExit.speed,2)+" m/s \xB7 "+xe(r.total,0)+" rpm</p><p>Peak "+xe(ne.flight?.apex,2)+" \u2192 "+xe(i.flight?.apex,2)+" m</p>"+(a.length?"<p>"+a.join("<br>")+"</p>":"")+"<p>"+xe(o.lean,0)+"\xB0 torso lean \xB7 "+xe(o[o.striking].elbowAngle,0)+"\xB0 elbow bend \xB7 "+xe(i.q.pitch)+"\xB0 palm tilt</p><p>"+e.tests+" model trials. Other movements may work too.</p>"}$=e.s,zd={...$},Ja(),Ct("busy").hidden=!0,Qa(!0),d0(e.r)},Ps.postMessage({s:$,goal:n,base:n?ne:null})}var zd;Ct("find").onclick=()=>$i({...Nh,low:Ct("prefer").checked});Ct("undo").onclick=()=>{Ka&&(Ps?.terminate(),Ct("busy").hidden=!0,xr(!1),$=Ka.s,zd={...$},Ja(),Qa(!0),d0(Ka.r),Ls())};document.querySelector('a[href="#basis"]').onclick=n=>{n.preventDefault(),Ct("basis").open=!0,Ct("basis").scrollIntoView({block:"start"})};Qa(!1);Ja();r0(Ct("court")).then(n=>{mr=n,$i()}).catch(n=>{Ee("busy","The court needs WebGL 2 and gzip support. Try a current browser."),console.error(n)});})();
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
