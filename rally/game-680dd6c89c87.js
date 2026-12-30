window.__W="(()=>{var zt=(b,o,c)=>b<o?o:b>c?c:b,lt=(b,o,c)=>b+(o-b)*c,St=b=>b<0?0:b>1?1:b,kt=b=>(b=b<0?0:b>1?1:b,b*b*(3-2*b));function Et(b){return()=>{b|=0,b=b+1831565813|0;let o=Math.imul(b^b>>>15,1|b);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}var Qt=(b,o)=>{let c=Math.imul(b,374761393)+Math.imul(o,668265263)|0;return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296};function yt(b,o){let c=Math.floor(b),h=Math.floor(o),a=b-c,M=o-h;a=a*a*(3-2*a),M=M*M*(3-2*M);let g=Qt(c,h),I=Qt(c+1,h),m=Qt(c,h+1),k=Qt(c+1,h+1);return(g+(I-g)*a+(m-g)*M+(g-I-m+k)*a*M)*2-1}var Yt=(b,o)=>yt(b,o)*.55+yt(b*2.13+7.1,o*2.13-3.3)*.29+yt(b*4.3-1.7,o*4.3+9.2)*.16,Gt=400,_t={tertiary:{w:8,raise:.95,cost:1,main:1},unclassified:{w:6,raise:.5,cost:1.12,main:1},residential:{w:5.6,raise:.16,cost:1.28,main:1},service:{w:3.9,raise:.08,cost:1.5,main:1},track:{w:3.5,raise:.03,cost:1.6,main:0}},io=[[-1160,-4940,520,900,.9],[-1645,1690,420,1e3,.95],[-1350,4100,480,560,.95],[-150,5050,820,950,1],[500,7920,980,640,.9],[-1500,9700,1500,520,.8],[4200,11300,420,900,.8],[5800,2600,300,2300,.7],[4200,-700,900,420,.6],[3900,-7e3,2800,360,.8],[-1300,-6500,1500,420,.75],[6200,-8300,900,900,.8],[6500,7200,2600,300,.8],[-4300,2300,700,500,.7]],Ft=[[-100,1900,330,760,.35,1],[600,3900,240,520,.6,2],[3300,-8700,380,420,.1,1],[3200,8100,520,330,-.2,2],[-3300,4700,360,520,.15,2],[-3700,-4700,300,520,.05,2],[1900,-5300,260,560,.3,3],[-1500,-8300,430,360,.2,2],[2600,3900,420,520,.4,2],[5e3,5200,520,380,.1,1],[-3900,-300,300,420,.3,2],[1200,10100,520,420,.1,2]];function no(b){let{x0:o,z0:c,nx:h,nz:a,step:M}=b,g=o+(h-1)*M,I=c+(a-1)*M,m=typeof atob==\"function\"?atob(b.heights):Buffer.from(b.heights,\"base64\").toString(\"binary\"),k=new Float32Array(h*a);for(let n=0;n<k.length;n++){let f=b.base+(m.charCodeAt(2*n)+256*m.charCodeAt(2*n+1))/10,p=Math.max(0,f-465);k[n]=f+.45*p*p/(p+90)-Gt}let P=(n,f)=>k[zt(f,0,a-1)*h+zt(n,0,h-1)];function S(n,f){let p=(n-o)/M,y=(f-c)/M,q=Math.floor(p),L=Math.floor(y),H=p-q,O=y-L,U=H*H,v=U*H,D=O*O,K=D*O,it=(1-3*H+3*U-v)/6,et=(4-6*U+3*v)/6,rt=(1+3*H+3*U-3*v)/6,J=v/6,dt=[(1-3*O+3*D-K)/6,(4-6*D+3*K)/6,(1+3*O+3*D-3*K)/6,K/6],ut=0;for(let bt=0;bt<4;bt++){let gt=L+bt-1;ut+=dt[bt]*(it*P(q-1,gt)+et*P(q,gt)+rt*P(q+1,gt)+J*P(q+2,gt))}let nt=Math.max(o-n,n-g,c-f,f-I,0);if(nt>0){let bt=kt(nt/2500),gt=n<o?1:.35;ut+=bt*(Yt(n*35e-5,f*35e-5)*130*gt+Yt(n*.0012,f*.0012)*45*gt)}return ut}let t=128,w=Math.ceil((g-o)/t)+2,s=Math.ceil((I-c)/t)+2,r=(n,f)=>{let p=Math.floor((n-o)/t),y=Math.floor((f-c)/t);return p<0||y<0||p>=w||y>=s?-1:y*w+p},u=new Array(w*s),l=new Array(w*s),d=new Array(w*s),e=new Array(w*s),i=(n,f,p,y,q,L)=>{for(let H=Math.max(0,Math.floor((p-c)/t));H<=Math.min(s-1,Math.floor((q-c)/t));H++)for(let O=Math.max(0,Math.floor((f-o)/t));O<=Math.min(w-1,Math.floor((y-o)/t));O++)(n[H*w+O]??=[]).push(L)},x=b.roads.map((n,f)=>({id:f,p:n.p,kind:_t[n.k]?n.k:\"track\",ref:n.ref,bridge:!!n.b,..._t[n.k]||_t.track}));x.push({id:x.length,p:[[-3027.7,2580.7],[-2997,2583.9],[-2981.3,2555.7]],kind:\"residential\",ref:\"\",bridge:!1,..._t.residential});let A=[];for(let n of x)for(let f=1;f<n.p.length;f++){let p=n.p[f-1],y=n.p[f],q=y[0]-p[0],L=y[1]-p[1],H=q*q+L*L;if(H<.01)continue;let O={a:p,b:y,vx:q,vz:L,l2:H,r:n,w:n.w,yaw:Math.atan2(q,-L)};A.push(O),i(u,Math.min(p[0],y[0])-26,Math.min(p[1],y[1])-26,Math.max(p[0],y[0])+26,Math.max(p[1],y[1])+26,O)}function j(n,f,p){let y=null,q=1e18,L=u[r(n,f)];if(L)for(let H of L){if(p&&!p(H))continue;let O=zt(((n-H.a[0])*H.vx+(f-H.a[1])*H.vz)/H.l2,0,1),U=H.a[0]+O*H.vx,v=H.a[1]+O*H.vz,D=(n-U)**2+(f-v)**2;D<q&&(q=D,y={s:H,x:U,z:v,d:0,yaw:H.yaw,w:H.w,kind:H.r.kind})}return y&&(y.d=Math.sqrt(q)),y}function X(n,f,p){let y=null,q=1e18;for(let L of A){if(p&&!p(L))continue;let H=zt(((n-L.a[0])*L.vx+(f-L.a[1])*L.vz)/L.l2,0,1),O=L.a[0]+H*L.vx,U=L.a[1]+H*L.vz,v=(n-O)**2+(f-U)**2;v<q&&(q=v,y={s:L,x:O,z:U,yaw:L.yaw,w:L.w,kind:L.r.kind})}return y&&(y.d=Math.sqrt(q)),y}let C=b.water.map((n,f)=>{let p=1e9,y=-1e9,q=1e9,L=-1e9;for(let J of n)p=Math.min(p,J[0]),y=Math.max(y,J[0]),q=Math.min(q,J[1]),L=Math.max(L,J[1]);let H=n.map(J=>S(J[0],J[1])).sort((J,dt)=>J-dt),O=f<5,U=H[Math.floor(H.length*(O?.35:.2))]-(O?.2:.3),v=72,D=O?10:5,K=Math.ceil((y-p+2*v)/D)+1,it=Math.ceil((L-q+2*v)/D)+1,et=new Float32Array(K*it);for(let J=0;J<it;J++)for(let dt=0;dt<K;dt++){let ut=p-v+dt*D,nt=q-v+J*D,bt=1e18,gt=!1;for(let Ct=0,Ut=n.length-1;Ct<n.length;Ut=Ct++){let[Xt,qt]=n[Ct],[Vt,Dt]=n[Ut];qt>nt!=Dt>nt&&ut<(Vt-Xt)*(nt-qt)/(Dt-qt)+Xt&&(gt=!gt);let ct=Vt-Xt,Pt=Dt-qt,Ht=zt(((ut-Xt)*ct+(nt-qt)*Pt)/(ct*ct+Pt*Pt||1),0,1);bt=Math.min(bt,(ut-Xt-Ht*ct)**2+(nt-qt-Ht*Pt)**2)}et[J*K+dt]=(gt?-1:1)*Math.sqrt(bt)}let rt={i:f,p:n,l:p-v,t:q-v,r:y+v,b:L+v,gx:K,gz:it,st:D,sd:et,level:U,big:O,maxD:O?4.2:1.1,name:b.lakes[f]||\"\",x:(p+y)/2,z:(q+L)/2};return i(d,rt.l,rt.t,rt.r,rt.b,rt),rt});function R(n,f,p){let y=(f-n.l)/n.st,q=(p-n.t)/n.st,L=Math.floor(y),H=Math.floor(q);if(L<0||H<0||L>=n.gx-1||H>=n.gz-1)return 99;let O=y-L,U=q-H,v=H*n.gx+L;return lt(lt(n.sd[v],n.sd[v+1],O),lt(n.sd[v+n.gx],n.sd[v+n.gx+1],O),U)}let Z=x.filter(n=>n.bridge).map(n=>{let f=n.p[0],p=n.p.at(-1),y=Math.hypot(p[0]-f[0],p[1]-f[1]);return{r:n,x:(f[0]+p[0])/2,z:(f[1]+p[1])/2,len:y,ux:(p[0]-f[0])/y,uz:(p[1]-f[1])/y}}),N=b.streams.map((n,f)=>{let p=[];for(let[v,D]of n.p)(!p.length||Math.hypot(p.at(-1)[0]-v,p.at(-1)[1]-D)>2)&&p.push([v,D]);for(let v=0;v<3;v++)p=p.map((D,K)=>K&&K<p.length-1?[(p[K-1][0]+2*D[0]+p[K+1][0])/4,(p[K-1][1]+2*D[1]+p[K+1][1])/4]:D);let y=[];for(let v=0;v<p.length-1;v++){let D=p[Math.max(0,v-1)],K=p[v],it=p[v+1],et=p[Math.min(p.length-1,v+2)],rt=Math.max(1,Math.round(Math.hypot(it[0]-K[0],it[1]-K[1])/7));for(let J=0;J<rt;J++){let dt=J/rt,ut=nt=>.5*(2*K[nt]+(it[nt]-D[nt])*dt+(2*D[nt]-5*K[nt]+4*it[nt]-et[nt])*dt*dt+(3*K[nt]-D[nt]-3*it[nt]+et[nt])*dt*dt*dt);y.push([ut(0),ut(1)])}}let q=y.map((v,D)=>{let K=y[Math.max(0,D-3)],it=y[Math.min(y.length-1,D+3)],et=it[0]-K[0],rt=it[1]-K[1],J=Math.hypot(et,rt)||1,dt=yt(D*.045+f*50,3.3)*n.w*.9;return[v[0]-rt/J*dt,v[1]+et/J*dt]});for(let v of Z){let D=-1,K=240;if(q.forEach((rt,J)=>{let dt=Math.hypot(rt[0]-v.x,rt[1]-v.z);dt<K&&(K=dt,D=J)}),D<0||v.st!==void 0&&v.ds<K)continue;v.st=f,v.ds=K,v.k=D;let it=v.x-q[D][0],et=v.z-q[D][1];for(let rt=Math.max(0,D-60);rt<Math.min(q.length,D+60);rt++){let J=Math.exp(-(((rt-D)*7/110)**2));q[rt][0]+=it*J,q[rt][1]+=et*J}}let L=q.length,H=new Array(L),O=1e9,U=n.w>15;for(let v=0;v<L;v++){let D=q[v],K=q[Math.max(0,v-1)],it=q[Math.min(L-1,v+1)],et=it[0]-K[0],rt=it[1]-K[1],J=Math.hypot(et,rt)||1,dt=1e9;for(let ut of[-26,-13,0,13,26])dt=Math.min(dt,S(D[0]-rt/J*ut,D[1]+et/J*ut));O=Math.min(O,dt-(U?.75:.45)),H[v]={x:D[0],z:D[1],y:O,r:Math.max(U?1.7:1.2,n.w/2*(.16+.84*kt(v/(U?1500:700)))*(1+.16*yt(v*.09,f*9+.5)+.1*Math.sin(v*.31))),tx:et/J,tz:rt/J,dep:(U?.62:.34)*(.4+.6*kt(v/900))*(1+.45*yt(v*.05,f*7+20))}}for(let v=0;v<4;v++)for(let D=1;D<L-1;D++)H[D].y=Math.min(H[D-1].y,(H[D-1].y+H[D].y*2+H[D+1].y)/4);for(let v=1;v<L;v++){let D=H[v-1],K=H[v],it={a:D,b:K,vx:K.x-D.x,vz:K.z-D.z,main:U};it.l2=it.vx*it.vx+it.vz*it.vz||.01;let et=n.w/2+34;i(l,Math.min(D.x,K.x)-et,Math.min(D.z,K.z)-et,Math.max(D.x,K.x)+et,Math.max(D.z,K.z)+et,it)}return{name:n.name,w:n.w,pts:H,main:U}});function _(n,f,p=l[r(n,f)]){if(!p)return null;let y=1e18,q=null,L=0;for(let U of p){let v=zt(((n-U.a.x)*U.vx+(f-U.a.z)*U.vz)/U.l2,0,1),D=(n-U.a.x-v*U.vx)**2+(f-U.a.z-v*U.vz)**2;D<y&&(y=D,q=U,L=v)}let H=q.a,O=q.b;return{d:Math.sqrt(y),y:lt(H.y,O.y,L),r:lt(H.r,O.r,L),dep:lt(H.dep,O.dep,L),main:q.main,tx:H.tx,tz:H.tz}}let Q=Z.map(n=>{let f=_(n.x,n.z),p=f?f.r:5,y=Math.max(n.len/2,Math.min(p+5,n.len/2+13),6),q=f?f.y:S(n.x,n.z)-1.5,L={x:n.x,z:n.z,ux:n.ux,uz:n.uz,hl:y,w:n.r.w/2+.35,y:Math.max(q+(f?.main?2.35:1.7),S(n.x,n.z)+.75),yaw:Math.atan2(n.ux,-n.uz),r:n.r,level:q};return i(e,n.x-110,n.z-110,n.x+110,n.z+110,L),L}),Mt=b.villages.map(n=>({...n}));Mt.push({name:\"\\u041C\\u0443\\u0441\\u0442\\u0430\\u0435\\u0432\\u043E\",x:-4470,z:7707,south:1},{name:\"\\u041D\\u0430\\u0437\\u0430\\u0440\\u043E\\u0432\\u043E\",x:-2642,z:10240,south:1});let at=Et(77),T=b.buildings.map(n=>n.slice()),E=(n,f,p)=>{let y=j(n,f);return y&&y.d<p};for(let[n,f,p,y]of[[13,-2919,10215,.025],[10,-4642,7493,.83]])for(let q=0;q<n;q++)for(let L of[-1,1]){let H=31*(q-n*.5),O=(20+at()*4)*L,U=f+Math.sin(y)*H+Math.cos(y)*O,v=p+Math.cos(y)*H-Math.sin(y)*O;T.some(D=>Math.hypot(U-D[0],v-D[1])<20)||E(U,v,13)||T.push([U,v,9+at()*3,7+at()*2.4,y-Math.PI/2])}let W=(n,f,p)=>{let y=_(n,f);if(y&&y.d<y.r+p)return!0;for(let q of d[r(n,f)]||[])if(R(q,n,f)<p)return!0;return!1},G=T.filter(n=>!W(n[0],n[1],6)&&!E(n[0],n[1],2.5)),$=new Float32Array(h*a),ht=new Float32Array(h*a),Y=(n,f,p,y,q)=>{let L=Math.round((f-o)/M),H=Math.round((p-c)/M);for(let O=-q;O<=q;O++)for(let U=-q;U<=q;U++){let v=L+U,D=H+O;v<0||D<0||v>=h||D>=a||(n[D*h+v]+=y*Math.max(0,1-Math.hypot(U,O)/(q+.6)))}};for(let n of G)Y($,n[0],n[1],.75,2);for(let n of b.trees)Y(ht,n[0],n[1],.16,1);let st=(n,f,p)=>{let y=zt((f-o)/M,0,h-1.001),q=zt((p-c)/M,0,a-1.001),L=y|0,H=q|0,O=y-L,U=q-H,v=H*h+L;return lt(lt(n[v],n[v+1],O),lt(n[v+h],n[v+h+1],O),U)},pt=new Float32Array(h*a);for(let n=0;n<a;n++)for(let f=0;f<h;f++)pt[n*h+f]=Math.hypot(P(f+1,n)-P(f-1,n),P(f,n+1)-P(f,n-1))/(2*M);let tt=(n,f)=>st(pt,n,f),B=(n,f)=>Math.min(1,st($,n,f));function wt(n,f,p=S(n,f)){let y=p+Gt,q=tt(n,f),L=Yt(n*.0011+3,f*.0011-8)*1.5+(y-505)/105+(n<-5200?.38:0)-.35*q-(xt(n,f)?.35:0);return L=kt((L-.12)*1.7),L*=1-Math.min(1,B(n,f)*3),L*=1-ft(n,f).w,Math.max(L,Math.min(1,st(ht,n,f)))}let xt=(n,f)=>P(Math.round((n-o)/M),Math.round((f-c)/M)-1)>P(Math.round((n-o)/M),Math.round((f-c)/M)+1);function ft(n,f){for(let p of Ft){let y=n-p[0],q=f-p[1];if(Math.abs(y)>1e3||Math.abs(q)>1e3)continue;let L=Math.cos(p[4]),H=Math.sin(p[4]),O=Math.abs(y*L+q*H)-p[2],U=Math.abs(-y*H+q*L)-p[3],v=Math.max(O,U)+yt(n*.02,f*.02)*14;if(v<0)return{w:kt(-v/16),type:p[5],a:p[4]}}return ot}let ot={w:0,type:0,a:0};function mt(n,f){let p=0;for(let y of io){let q=((n-y[0])/y[2])**2+((f-y[1])/y[3])**2;q<1.6&&(p=Math.max(p,y[4]*kt((1.35-q)*1.1)))}return p}let F={y:0,rw:0,road:null,edge:99,level:-1e9,wet:0,stream:null,lake:null,base:0,rock:0};function vt(n,f,p=0){let y=S(n,f),q=r(n,f);F.base=y,F.rw=0,F.road=null,F.edge=99,F.level=-1e9,F.wet=0,F.stream=null,F.lake=null;let L=tt(n,f),H=y+Gt,O=B(n,f),U=St((H-500)/170),v=(.22+L*5+U*2.6)*(1-.85*O),D=Yt(n*.011,f*.011),K=yt(n*.047+4,f*.047),it=kt((L-.2)*4+U*.5+D*.6-.35);F.rock=it;let et=y+D*v+K*v*.22+yt(n*.19,f*.19)*.05*(1-O*.6);if(it>.02){let rt=1-Math.abs(yt(n*.021+9,f*.021));et+=it*(rt*rt*3.4-1.2+(1-Math.abs(yt(n*.07,f*.07)))*.9)}if(q>=0){let rt=d[q];if(rt)for(let ut of rt){let nt=R(ut,n,f)+yt(n*.05,f*.05)*2.2;if(!(nt>58))if(F.lake=ut,F.level=ut.level,nt<=0)et=ut.level-Math.min(ut.maxD,.04-nt*(ut.big?.055:.09)+Math.max(0,-nt-25)*.05),F.wet=1;else{let bt=kt(nt/55),gt=Math.max(et,ut.level+.12+Math.min(nt*.035,.7));et=lt(ut.level+.03+nt*.045,gt,bt),F.wet=1-kt(nt/14)}}let J=l[q]?_(n,f,l[q]):null;if(J){let ut=J.main?17:10,nt=J.d+yt(n*.09,f*.09)*1.3;if(nt<J.r+ut){F.stream=J;let bt=(nt-J.r)/ut,gt;if(bt<=0){let Ct=1-(nt/J.r)**2;gt=J.y-J.dep*Math.max(.05,Math.pow(Math.max(0,Ct),.7))+yt(n*.35,f*.35)*.05}else gt=lt(J.y+.02+bt*.5,Math.max(et,J.y+.3),kt(bt));F.lake&&F.wet>.5&&F.level>J.y-1.5||(et=gt,F.wet=Math.max(F.wet,1-kt(bt*2.2)),F.level=J.y)}}let dt=u[q];if(dt){let ut=0,nt=0,bt=1,gt=null,Ct=1e9,Ut=0,Xt=e[q],qt=0,Vt=0,Dt=0;if(Xt)for(let ct of Xt){let Pt=n-ct.x,Ht=f-ct.z,Tt=Math.abs(Pt*ct.ux+Ht*ct.uz),It=Math.abs(-Pt*ct.uz+Ht*ct.ux),$t=Math.hypot(Math.max(0,Tt-ct.hl),Math.max(0,It-ct.w)),Nt=kt(1-$t/62);Nt>qt&&(qt=Nt,Vt=ct.y),Tt<ct.hl-.4&&It<ct.w+9&&(Dt=1)}for(let ct of dt){let Pt=zt(((n-ct.a[0])*ct.vx+(f-ct.a[1])*ct.vz)/ct.l2,0,1),Ht=Math.hypot(n-ct.a[0]-Pt*ct.vx,f-ct.a[1]-Pt*ct.vz),Tt=Ht-ct.w/2;if(Tt<Ct&&(Ct=Tt,gt=ct),Tt>24)continue;let It=y+ct.r.raise;qt>0&&(It=lt(It,Vt-.02,qt)),ct.r.main&&F.level>-1e8&&F.wet>0&&(It=Math.max(It,F.level+.9));let $t=2.2+Math.min(20,Math.abs(It-et)*1.9),Nt=1-kt((Tt-.25)/$t);if(Nt<=0)continue;let Ot=ct.r.main?Nt:Nt*(1-F.wet*(1-Math.min(1,qt*3)));if(Ot>ut&&(ut=Ot),Ot>0){let co=It*Ot;nt+=co*Ot,Ut+=Ot*Ot}}if(Ut>0&&!Dt){let ct=nt/Ut,Pt=Ct<.35?1:0;et=lt(et,ct,ut),Pt&&p&&(et-=p)}F.rw=Dt?0:ut,F.edge=Ct,F.road=gt}}return F.y=et,F}function At(n,f){let p=e[r(n,f)];if(p)for(let y of p){let q=n-y.x,L=f-y.z;if(Math.abs(q*y.ux+L*y.uz)<=y.hl+.3&&Math.abs(-q*y.uz+L*y.ux)<=y.w+.25)return y}return null}let jt=(n,f)=>vt(n,f).y;function Rt(n,f,p=1e9){let y=At(n,f);if(y&&p>y.y-1.1)return y.y;let q=vt(n,f);return q.y+(q.edge<0&&q.rw>.95?.035*St(-q.edge):0)}function Zt(n,f){let p=r(n,f);if(p<0)return-1e9;for(let q of d[p]||[])if(R(q,n,f)<4)return q.level;let y=_(n,f);return y&&y.d<y.r+3?y.y:-1e9}function Jt(n,f,p){let y=tt(n,f),q=wt(n,f,p.base),L=ft(n,f),H=Yt(n*.006+20,f*.006),O=yt(n*.031,f*.031),U=mt(n,f),v=_(n,f);v&&(U=Math.max(U,St(1.15-(v.d-v.r)/95))),p.lake&&(U=Math.max(U,.75)),U=.07+U*.95+H*.28+O*.1+B(n,f)*.45+q*.45-y*.5;let D=kt(p.rock*1.25+O*.25-.28)*(1-.55*q),K=0;if(p.stream&&p.wet>0?K=Math.max(K,kt(p.wet*1.4-.2+O*.3)):p.wet>0&&(K=Math.max(K,kt(p.wet*1.3-.15))),p.road){let it=p.road.r.main?1:.55;K=Math.max(K,it*kt(1.05-p.edge/(p.road.r.kind===\"tertiary\"?3.2:1.8)+O*.35))}return K=Math.max(K,B(n,f)*St(.22+O*.7+H*.4)),L.w&&(L.type===1?(K=Math.max(K,L.w*(.82+.1*O)),U*=1-L.w):L.type===3?(K=Math.max(K,L.w*.9),D=Math.max(D,L.w*kt(H+.3)*.6)):U=lt(U,.1+.12*O,L.w)),[St(U),St(D),St(K),St(q)]}return{D:b,H:k,base:S,point:vt,ground:jt,drive:Rt,deckAt:At,waterLevel:Zt,streamAt:_,lakeSD:R,lakeG:d,cell:r,nearest:j,nearestWide:X,splat:Jt,forest:wt,field:ft,meadow:mt,slope:tt,village:B,roads:x,segs:A,lakes:C,streams:N,bridges:Q,villages:Mt,houses:G,x0:o,z0:c,xmax:g,zmax:I,near:E,wetAt:W}}var Lt=(b,o)=>[b/2048+.0015,o/2048+.0015,.25-.003,.25-.003],z={iron:Lt(1536,0),prof:Lt(1536,512),old:Lt(0,1024),plank:Lt(512,1024),conc:Lt(1024,1024),brick:Lt(1536,1024),wall:Lt(0,1536),hay:Lt(512,1536),wood:Lt(1024,1536),white:[.8,.8,.15,.15]},lo=b=>[b%2*.375+.002,Math.floor(b/2)*.125+.0015,.375-.004,.125-.003],ho=[[.33,.52,.5],[.42,.3,.2],[.68,.78,.62],[.8,.62,.32],[.62,.3,.22],[.58,.58,.55],[.86,.8,.66],[.42,.6,.74]],Bt=class{constructor(o,c){this.ox=o,this.oz=c,this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(o,c,h,a,M,g,I=0){let m=this.p.length/3,k=c[0]-o[0],P=c[1]-o[1],S=c[2]-o[2],t=a[0]-o[0],w=a[1]-o[1],s=a[2]-o[2],r=P*s-S*w,u=S*t-k*s,l=k*w-P*t,d=Math.hypot(r,u,l)||1;r/=d,u/=d,l/=d;for(let j of[o,c,h,a])this.p.push(j[0]-this.ox,j[1],j[2]-this.oz),this.n.push(r,u,l),this.c.push(g[0],g[1],g[2]);let[e,i,x,A]=M;I?this.u.push(e,i+A,e,i,e+x,i,e+x,i+A):this.u.push(e,i+A,e+x,i+A,e+x,i,e,i),this.i.push(m,m+1,m+2,m,m+2,m+3)}tri(o,c,h,a,M){let g=this.p.length/3,I=c[0]-o[0],m=c[1]-o[1],k=c[2]-o[2],P=h[0]-o[0],S=h[1]-o[1],t=h[2]-o[2],w=m*t-k*S,s=k*P-I*t,r=I*S-m*P,u=Math.hypot(w,s,r)||1;for(let x of[o,c,h])this.p.push(x[0]-this.ox,x[1],x[2]-this.oz),this.n.push(w/u,s/u,r/u),this.c.push(...M);let[l,d,e,i]=a;this.u.push(l,d+i,l+e,d+i,l+e/2,d),this.i.push(g,g+1,g+2)}frame(o,c,h,a){let M=Math.cos(a),g=Math.sin(a);return(I,m,k)=>[o+M*I+g*k,c+m,h-g*I+M*k]}wall(o,c,h,a,M,g,I,m,k,P=2.6,S=0){let t=Math.hypot(a-c,M-h),w=Math.max(1,Math.round(t/P));for(let s=0;s<w;s++){let r=s/w,u=(s+1)/w,l=lt(c,a,r),d=lt(h,M,r),e=lt(c,a,u),i=lt(h,M,u);this.quad(o(l,g,d),o(e,g,i),o(e,I,i),o(l,I,d),m,k,S)}}box(o,c,h,a,M,g,I,m,k,P=9,S=1){let t=M/2,w=I/2,s=h+g;this.wall(o,c-t,a+w,c+t,a+w,h,s,m,k,P),this.wall(o,c+t,a+w,c+t,a-w,h,s,m,k,P),this.wall(o,c+t,a-w,c-t,a-w,h,s,m,k,P),this.wall(o,c-t,a-w,c-t,a+w,h,s,m,k,P),this.quad(o(c-t,s,a+w),o(c+t,s,a+w),o(c+t,s,a-w),o(c-t,s,a-w),m,k),S||this.quad(o(c-t,h,a-w),o(c+t,h,a-w),o(c+t,h,a+w),o(c-t,h,a+w),m,k)}cyl(o,c,h,a,M,g,I,m,k,P=7,S=0){for(let t=0;t<P;t++){let w=t/P*6.2832,s=(t+1)/P*6.2832,r=[Math.sin(w),Math.cos(w)],u=[Math.sin(s),Math.cos(s)];this.quad(o(c+r[0]*M,h,a+r[1]*M),o(c+u[0]*M,h,a+u[1]*M),o(c+u[0]*g,h+I,a+u[1]*g),o(c+r[0]*g,h+I,a+r[1]*g),[m[0]+m[2]*t/P,m[1],m[2]/P,m[3]],k),S&&this.tri(o(c+r[0]*g,h+I,a+r[1]*g),o(c+u[0]*g,h+I,a+u[1]*g),o(c,h+I,a),m,k)}}roof(o,c,h,a,M,g,I,m,k,P){let S=c/2+g,t=h/2+g,w=M*g/(h/2),s=Math.max(1,Math.round(c/2.6));for(let r of[1,-1])for(let u=0;u<s;u++){let l=lt(-S,S,u/s)*r,d=lt(-S,S,(u+1)/s)*r;this.quad(o(l,a-w,t*r),o(d,a-w,t*r),o(d,a+M,0),o(l,a+M,0),I,m),this.quad(o(d,a-w-.07,t*r),o(l,a-w-.07,t*r),o(l,a+M-.07,0),o(d,a+M-.07,0),z.old,[.45,.4,.36])}for(let r of[1,-1]){this.tri(o(r*c/2,a,r*h/2),o(r*c/2,a,-r*h/2),o(r*c/2,a+M,0),k,P);for(let u of[1,-1]){let l=r*S;this.quad(o(l,a-w-.16,u*t),o(l,a+M-.16,0),o(l,a+M+.03,0),o(l,a-w+.03,u*t),z.white,[.8,.78,.72]),this.quad(o(l,a+M-.16,0),o(l,a-w-.16,u*t),o(l,a-w+.03,u*t),o(l,a+M+.03,0),z.white,[.8,.78,.72])}}this.box(o,0,a+M-.05,0,2*S,.1,.3,z.white,m)}out(){return{p:new Float32Array(this.p),n:new Float32Array(this.n),u:new Float32Array(this.u),c:new Float32Array(this.c),i:new Uint32Array(this.i)}}},fo={33:\"\\u0410\\u043C\\u0431\\u0443\\u043B\\u0430\\u0442\\u043E\\u0440\\u0438\\u044F\",34:\"\\u041A\\u043B\\u0443\\u0431\",44:\"\\u041C\\u0443\\u0437\\u0435\\u0439 \\u0413. \\u0421\\u0443\\u043B\\u0435\\u0439\\u043C\\u0430\\u043D\\u043E\\u0432\\u0430\",253:\"\\u041C\\u0435\\u0447\\u0435\\u0442\\u044C\",255:\"\\u0428\\u043A\\u043E\\u043B\\u0430\",263:\"\\u041C\\u0435\\u0447\\u0435\\u0442\\u044C\",471:\"\\u041C\\u0435\\u0447\\u0435\\u0442\\u044C\",475:\"\\u0428\\u043A\\u043E\\u043B\\u0430\",477:\"\\u041A\\u043B\\u0443\\u0431\",610:\"\\u041C\\u0435\\u0447\\u0435\\u0442\\u044C\",639:\"\\u041C\\u0435\\u0447\\u0435\\u0442\\u044C\",679:\"\\u0424\\u0410\\u041F\",816:\"\\u041F\\u043E\\u0436\\u0430\\u0440\\u043D\\u0430\\u044F \\u0447\\u0430\\u0441\\u0442\\u044C\",626:\"\\u0428\\u043A\\u043E\\u043B\\u0430\",670:\"\\u041A\\u043B\\u0443\\u0431\",320:\"\\u0428\\u043A\\u043E\\u043B\\u0430\",299:\"\\u041A\\u043B\\u0443\\u0431\"},Wt=256,uo=(b,o)=>Math.floor(b/Wt)+\",\"+Math.floor(o/Wt),so=[[.62,.62,.6],[.7,.7,.68],[.42,.2,.15],[.2,.36,.28],[.5,.24,.18],[.26,.32,.42],[.55,.52,.48]],ao=[[.16,.38,.27],[.42,.17,.13],[.17,.32,.5],[.36,.24,.16],[.52,.5,.46],[.12,.34,.36]];function eo(b){let o=new Map,c=(s,r)=>{let u=uo(s,r);return o.has(u)||o.set(u,{x:Math.floor(s/Wt)*Wt+Wt/2,z:Math.floor(r/Wt)*Wt+Wt/2,h:[],f:[],p:[],o:[],b:[]}),o.get(u)},h=new Map(b.D.buildings.map((s,r)=>[s[0]+\"|\"+s[1],r])),a=[],M=new Map,g=(s,r)=>Math.floor(s/40)*10007+Math.floor(r/40),I=(s,r,u,l,d)=>{let e={x:s,z:r,w:u/2,d:l/2,c:Math.cos(d),s:Math.sin(d)};a.push(e);let i=g(s,r);M.has(i)||M.set(i,[]),M.get(i).push(e)},m=(s,r,u)=>{for(let l=-1;l<2;l++)for(let d=-1;d<2;d++)for(let e of M.get(g(s+l*40,r+d*40))||[]){let i=s-e.x,x=r-e.z;if(Math.abs(i*e.c-x*e.s)<e.w+u&&Math.abs(i*e.s+x*e.c)<e.d+u)return!0}return!1},k=b.houses.map((s,r)=>{let u=h.get(s[0]+\"|\"+s[1])??1e3+r,[l,d,e,i,x]=s,A=fo[u];return i>e&&([e,i]=[i,e],x+=Math.PI/2),A?(e=Math.min(e,58),i=Math.min(i,19)):e>32||i>24?(e=Math.min(e,60),i=Math.min(i,15)):e>19&&(e=Math.min(e,19),i=Math.min(i,11.5)),e=Math.max(e,4),i=Math.max(i,3.2),{id:u,x:l,z:d,w:e,d:i,a:x,mark:A,area:e*i}});for(let s of k)I(s.x,s.z,s.w,s.d,s.a);let P=new Map,S=(s,r)=>Math.round(s/1.7)+\",\"+Math.round(r/1.7);for(let s of k){let r=Et(s.id*97+13);s.R=s.id;let u=b.nearestWide===void 0?null:b.nearest(s.x,s.z)||null;if(s.type=s.mark?s.mark===\"\\u041A\\u043B\\u0443\\u0431\"?7:(s.mark===\"\\u041C\\u0435\\u0447\\u0435\\u0442\\u044C\",6):s.w>=26?8:s.area<42?9:[0,1,1,2,3,4,5,5,1,3][Math.floor(r()*10)],s.face=u?Math.atan2(u.x-s.x,u.z-s.z):r()*6.28,c(s.x,s.z).h.push(s),s.type>=8||!u||u.d>70||u.d<7)continue;let l=Math.atan2(s.x-u.x,s.z-u.z),d=Math.cos(l),e=Math.sin(l),i=(E,W)=>[u.x+e*W+d*E,u.z+d*W-e*E],x=Math.abs(Math.cos(s.a-l))*s.w/2+Math.abs(Math.sin(s.a-l))*s.d/2,A=Math.abs(Math.sin(s.a-l))*s.w/2+Math.abs(Math.cos(s.a-l))*s.d/2,j=zt(u.d-A-2.6,u.w/2+2.6,16),X=zt(x+5+r()*3,11,s.mark?34:17),C=zt(u.d+A+16+r()*12-j,20,46),R=r()<.5?-1:1;s.yard={F:l,off:j,half:X,depth:C,sideG:R};let Z=s.mark?2:[0,0,0,1,1,2][Math.floor(r()*6)],N=ao[Math.floor(r()*ao.length)],_=(E,W,G,$,ht,Y,st=0)=>{let[pt,tt]=i(E,W),[B,wt]=i(G,$),xt=Math.hypot(B-pt,wt-tt),ft=Math.max(1,Math.round(xt/2.5));for(let ot=0;ot<ft;ot++){let mt=lt(pt,B,ot/ft),F=lt(tt,wt,ot/ft),vt=lt(pt,B,(ot+1)/ft),At=lt(tt,wt,(ot+1)/ft),jt=(mt+vt)/2,Rt=(F+At)/2,Zt=b.nearest(jt,Rt);if(Zt&&Zt.d<Zt.w/2+1.5||m(jt,Rt,.7)||b.wetAt(jt,Rt,3))continue;let Jt=S(jt,Rt),n=0;for(let f=-1;f<2;f++)for(let p=-1;p<2;p++)P.has(Math.round(jt/1.7)+f+\",\"+(Math.round(Rt/1.7)+p))&&n++;n>2||P.has(Jt)||(P.set(Jt,1),c(jt,Rt).f.push({x0:mt,z0:F,x1:vt,z1:At,st:ht,H:Y,col:N,gate:st,r:r()}))}},Q=R*(X-3.2),Mt=1.9;_(-X,j,Q-Mt,j,Z,Z===2?1.25:1.85),_(Q+Mt,j,X,j,Z,Z===2?1.25:1.85);{let[E,W]=i(Q,j);!m(E,W,1)&&!(b.nearest(E,W)?.d<b.nearest(E,W)?.w/2+1.5)&&c(E,W).o.push({k:\"gate\",x:E,z:W,a:l,col:N,w:Mt*2,open:r()<.22,orn:r()<.55})}for(let E of[-1,1])_(E*X,j,E*X,j+C*.5,Z===0?0:1,1.6),_(E*X,j+C*.5,E*X,j+C,3,1.15);_(-X,j+C,X,j+C,3,1.15),r()<.8&&!s.mark&&c(...i(0,j)).o.push({k:\"gas\",n:u,F:l,off:j-.55,half:X,g:Q,gw:Mt});let at=(E,W,G,$,ht,Y={})=>{let[st,pt]=i(W,G);if(m(st,pt,Math.max($,ht)/2+.8)||b.wetAt(st,pt,3))return;let tt=b.nearest(st,pt);tt&&tt.d<tt.w/2+3||(I(st,pt,$,ht,l),c(st,pt).o.push({k:E,x:st,z:pt,a:l+(Y.t||0),w:$,d:ht,...Y,r:r()}))},T=j+C;at(\"shed\",-R*(X-3.4),T-6,5+r()*2,3.6,{}),r()<.62&&at(\"hay\",R*(X-4),T-5,4.6,3.4,{}),r()<.7&&at(\"wood\",-R*(X-1.6),j+C*.42,.9,4+r()*2,{}),r()<.35&&at(\"well\",R*X*.35,j+5.4,1.3,1.3),r()<.4&&at(\"wc\",-R*(X-9),T-3,1.3,1.3),r()<.3&&at(\"pcar\",Q,j+7,1.9,4.2,{c:Math.floor(r()*5)});for(let E=0;E<3;E++)if(r()<.6){let[W,G]=i((r()*2-1)*(X-2),j+(E?C*.6+r()*C*.35:2));!m(W,G,2)&&!(b.nearest(W,G)?.d<6)&&c(W,G).b.push([W,G,3.2+r()*5])}}let t=new Map,w=(s,r)=>Math.floor(s/30)+\",\"+Math.floor(r/30);for(let s of b.roads){if(!s.main||s.kind===\"service\")continue;let r=s.p,u=20,l=null;for(let d=1;d<r.length;d++){let e=r[d-1],i=r[d],x=Math.hypot(i[0]-e[0],i[1]-e[1]);if(x<.1)continue;let A=(i[0]-e[0])/x,j=(i[1]-e[1])/x;for(;u<x;){let X=e[0]+A*u,C=e[1]+j*u,R=b.village(X,C)>.04,Z=s.w/2+(s.kind===\"tertiary\"?6.5:1.7),N=X-j*Z,_=C+A*Z,Q=b.nearest(N,_);u+=R?36:47;let Mt=(R||s.kind!==\"residential\")&&!(Q&&Q.d<Q.w/2+1.1)&&!m(N,_,1)&&!b.wetAt(N,_,9),at=!1;for(let W=-1;W<2;W++)for(let G=-1;G<2;G++)for(let $ of t.get(Math.floor(N/30)+W+\",\"+(Math.floor(_/30)+G))||[])$!==l&&Math.hypot($.x-N,$.z-_)<21&&(at=!0);if(!Mt||at){l=null;continue}let T={x:N,z:_,a:Math.atan2(A,j),y:b.ground(N,_),prev:l,lamp:R&&d%2===0},E=w(N,_);t.has(E)||t.set(E,[]),t.get(E).push(T),c(N,_).p.push(T),l=T}u-=x}}for(let s of b.bridges)c(s.x,s.z).o.push({k:\"bridge\",x:s.x,z:s.z,b:s});return o}function ro(b,o,c){let h=o.get(c);if(!h)return null;let a=new Bt(h.x,h.z),M=[],g=[],I=[],m=[],k=(t,w,s,r,u,l=\"wood\")=>M.push({t:0,x:t,z:w,r:s,y0:r-1,y1:r+u,m:l}),P=(t,w,s,r,u,l,d,e=\"wall\",i=null)=>M.push({t:1,x:t,z:w,w:s/2,d:r/2,c:Math.cos(u),s:Math.sin(u),y0:l-1.5,y1:l+d,m:e,br:i}),S=(t,w)=>b.ground(t,w);for(let t of h.h)wo(b,a,t,P,I);for(let t of h.f){let w=S(t.x0,t.z0),s=S(t.x1,t.z1),r=Math.hypot(t.x1-t.x0,t.z1-t.z0),u=Math.atan2(-(t.z1-t.z0),t.x1-t.x0),l=(t.x0+t.x1)/2,d=(t.z0+t.z1)/2,e=(w+s)/2,i=a.i.length,x=(C,R,Z)=>{let N=C/r+.5;return[l+Math.cos(u)*C+Math.sin(u)*Z,lt(w,s,N)+R,d-Math.sin(u)*C+Math.cos(u)*Z]},A=t.H,j=r/2,X=(C,R,Z,N,_,Q,Mt=0,at=0)=>a.quad(x(C,Z,Mt),x(R,Z,Mt),x(R,N,Mt),x(C,N,Mt),_,Q,at);if(t.st===0){let C=t.col.map(R=>R*1.25);X(-j,j,.06,A,z.prof,C),X(-j,j,A-.03,A+.05,z.white,C.map(R=>R*.7),0),a.box(x,-j,-.3,-.07,.07,A+.36,.07,z.white,[.25,.22,.2])}else if(t.st===1){let C=t.r<.4?[.5,.46,.42]:[.62,.52,.42];X(-j,j,.05,A-.1+t.r*.12,z.old,C),a.cyl(x,-j,-.3,-.09,.075,.07,A+.35,z.old,[.5,.45,.4],5),X(-j,j,A*.72,A*.72+.09,z.old,[.45,.4,.36],-.05)}else if(t.st===2){let C=Math.round(r/.17),R=t.col.map(Z=>Math.min(1,Z*1.5));for(let Z=0;Z<C;Z++){let N=-j+(Z+.5)*r/C,_=A+(Z%2?.05:-.03);X(N-.045,N+.045,.1,_,z.white,Z%5===0?R.map(Q=>Q*.85):R)}for(let Z of[.32,A-.28])X(-j,j,Z,Z+.07,z.old,[.6,.5,.42],-.03);a.box(x,-j,-.3,-.06,.09,A+.42,.09,z.old,[.55,.48,.42])}else{let C=[.62,.56,.49];for(let R of[.38,.75,1.1])a.box(x,(t.r-.5)*.1,R+(t.r-.5)*.07,0,r+.3,.075,.07,z.old,C);a.cyl(x,-j,-.4,-.06,.07,.055,1.65,z.old,[.55,.5,.45],5)}P(l,d,r,.16,u,e,A,t.st===0?\"metal\":\"fence\",t.st===0?null:{i0:i,i1:a.i.length,v:t.st===3?6:t.st===2?9:13})}for(let t of h.p){let w=t.y,s=a.frame(t.x,w,t.z,t.a),r=[.5,.44,.38];a.cyl(s,0,-.5,0,.15,.1,8.6,z.old,r,7),a.box(s,.16,-.4,0,.2,2.6,.2,z.conc,[.8,.8,.78]),a.box(s,0,7.45,0,1.9,.11,.1,z.old,r);for(let u of[-.85,-.32,.32,.85])a.cyl(s,u,7.56,0,.035,.05,.15,z.white,[.85,.88,.86],5);if(t.lamp&&(a.box(s,.75,6.6,0,1.4,.06,.06,z.white,[.5,.5,.5]),a.box(s,1.5,6.5,0,.5,.12,.2,z.white,[.75,.77,.78]),m.push([...s(1.5,6.44,0)])),k(t.x,t.z,.2,w,8,\"pole\"),t.prev){let u=t.prev;for(let l of[-.85,-.32,.32,.85]){let d=s(l,7.72,0),e=[u.x+Math.cos(u.a)*l,u.y+7.72,u.z-Math.sin(u.a)*l],i=d;for(let x=1;x<=6;x++){let A=x/6,j=4*A*(1-A)*.75,X=[lt(d[0],e[0],A),lt(d[1],e[1],A)-j,lt(d[2],e[2],A)];g.push(i[0]-h.x,i[1],i[2]-h.z,X[0]-h.x,X[1],X[2]-h.z),i=X}}}}for(let t of h.o){let w=t.k===\"gas\"?0:S(t.x,t.z),s=a.frame(t.x,w,t.z,t.a||0);if(t.k===\"gate\"){let r=t.col.map(l=>l*1.2),u=t.w/2;for(let l of[-1,1])a.box(s,l*(u+.06),-.4,0,.14,2.75,.14,z.white,[.24,.22,.21]);a.box(s,0,2.25,0,t.w+.5,.1,.5,z.prof,r),a.box(s,0,2.32,0,t.w+.3,.26,.06,z.prof,r);for(let l of[-1,1]){let d=t.open?l*1.25:0,e=(i,x,A)=>s(l*(u-Math.cos(d)*i),x,-Math.abs(Math.sin(d))*i*-1+A);for(let i of[1,-1]){let x=e(0,.08,.02*i),A=e(u-.03,.08,.02*i),j=e(u-.03,2.12,.02*i),X=e(0,2.12,.02*i);if(i*l>0?a.quad(A,x,X,j,z.prof,r):a.quad(x,A,j,X,z.prof,r),t.orn){let C=u/2,R=(_,Q)=>e(_,Q,.035*i),Z=[R(C,.55),R(C+.38,1.12),R(C,1.7),R(C-.38,1.12)],N=[.92,.86,.7];i*l>0?a.quad(Z[0],Z[3],Z[2],Z[1],z.white,N):a.quad(Z[0],Z[1],Z[2],Z[3],z.white,N)}}}if(!t.open)P(t.x,t.z,t.w,.16,t.a,w,2.2,\"metal\");else for(let l of[-1,1]){let d=s(l*(u+.06),0,0);k(d[0],d[2],.12,w,2.3,\"metal\")}}else if(t.k===\"gas\"){let{n:r,F:u,off:l,half:d,g:e,gw:i}=t,x=Math.cos(u),A=Math.sin(u),j=N=>[r.x+A*l+x*N,r.z+x*l-A*N],X=[.92,.72,.14],C=null,R=[];for(let N=-d;N<=d+.1;N+=d/3)R.push([N,2.05]);R.push([e-i-.5,2.05],[e-i-.45,4.3],[e+i+.45,4.3],[e+i+.5,2.05]),R.sort((N,_)=>N[0]-_[0]);let Z=R.filter(N=>!(N[1]<3&&N[0]>e-i-.48&&N[0]<e+i+.48));for(let[N,_]of Z){let[Q,Mt]=j(N),at=b.nearest(Q,Mt);if(at&&at.d<at.w/2+.8){C=null;continue}let T=S(Q,Mt),E=[Q,T+_,Mt];C&&Mo(a,C,E,.035,X),_<3&&a.box(a.frame(Q,T,Mt,0),0,-.3,0,.06,_+.3,.06,z.white,X.map(W=>W*.85)),C=E}}else if(t.k===\"shed\"){let r=t.r<.5?[.6,.52,.45]:[.75,.6,.45];a.wall(s,-t.w/2,t.d/2,t.w/2,t.d/2,-.4,2.1,t.r<.6?z.old:z.wall,r),a.wall(s,t.w/2,t.d/2,t.w/2,-t.d/2,-.4,2.1,z.old,r),a.wall(s,t.w/2,-t.d/2,-t.w/2,-t.d/2,-.4,2.1,z.old,r),a.wall(s,-t.w/2,-t.d/2,-t.w/2,t.d/2,-.4,2.1,z.old,r),a.roof(s,t.w,t.d,2.1,.95,.3,z.iron,[.72,.7,.66],z.old,r),a.box(s,-t.w*.2,0,t.d/2+.02,.85,1.75,.05,z.old,[.4,.34,.3]),t.r<.55&&a.cyl(s,t.w*.25,2.6,0,.09,.09,1.3,z.white,[.3,.3,.32],6),P(t.x,t.z,t.w,t.d,t.a,w,3)}else if(t.k===\"hay\"){let u=2.1,l=[.92,.78,.45];for(let d=0;d<5;d++){let e=[2.25,2.3,1.95,1.25,.15][d];a.cyl(s,0,d*.62-.1,0,u,e,.64,z.hay,l,9),u=e}k(t.x,t.z,2.2,w,3,\"hay\")}else if(t.k===\"wood\")a.wall(s,t.w/2,t.d/2,t.w/2,-t.d/2,0,1.35,z.wood,[1,1,1],1.6),a.wall(s,-t.w/2,-t.d/2,-t.w/2,t.d/2,0,1.35,z.wood,[1,1,1],1.6),a.box(s,0,0,0,t.w-.04,1.33,t.d,z.old,[.7,.55,.42]),a.box(s,0,1.36,0,t.w+.35,.05,t.d+.3,z.iron,[.7,.68,.66]),P(t.x,t.z,t.w,t.d,t.a,w,1.4);else if(t.k===\"well\"){a.box(s,0,-.2,0,1.25,1.05,1.25,z.wall,[.7,.58,.45],1.3);for(let r of[-1,1])a.box(s,r*.62,.8,0,.1,1.3,.1,z.old,[.5,.44,.4]);a.roof(a.frame(t.x,w+1.95,t.z,t.a),1.5,1.4,0,.55,.15,z.old,[.55,.42,.34],z.old,[.5,.42,.34]),k(t.x,t.z,.85,w,2)}else t.k===\"wc\"?(a.box(s,0,-.2,0,1.2,2.3,1.2,z.old,[.7,.62,.52],1.3),a.box(s,0,2.1,0,1.5,.06,1.5,z.iron,[.7,.7,.68]),P(t.x,t.z,1.2,1.2,t.a,w,2.2)):t.k===\"pcar\"?P(t.x,t.z,t.w,t.d,t.a,w,1.4,\"metal\"):t.k===\"bridge\"&&po(b,a,t.b,M)}return{key:c,x:h.x,z:h.z,geo:a.out(),lines:new Float32Array(g),col:M,labels:I,trees:h.b,lamps:m,cars:h.o.filter(t=>t.k===\"pcar\").map(t=>({x:t.x,z:t.z,a:t.a,c:t.c,y:S(t.x,t.z)}))}}function Mo(b,o,c,h,a){let M=c[0]-o[0],g=c[1]-o[1],I=c[2]-o[2],m=Math.hypot(M,g,I);if(m<.05)return;let k=Math.hypot(M,I),P=k>.05?[I/k,0,-M/k]:[1,0,0],S=[(g*P[2]-I*P[1])/m,(I*P[0]-M*P[2])/m,(M*P[1]-g*P[0])/m];for(let t=0;t<4;t++){let w=(t+.5)*1.5708,s=(t+1.5)*1.5708,r=(u,l)=>[u[0]+(P[0]*Math.cos(l)+S[0]*Math.sin(l))*h,u[1]+(P[1]*Math.cos(l)+S[1]*Math.sin(l))*h,u[2]+(P[2]*Math.cos(l)+S[2]*Math.sin(l))*h];b.quad(r(o,s),r(o,w),r(c,w),r(c,s),z.white,a)}}function po(b,o,c,h){let a=-c.yaw,M=o.frame(c.x,c.y,c.z,a),g=c.hl*2+1.2,I=c.w,m=[.86,.85,.81],k=Math.ceil(g/3);for(let S=0;S<k;S++){let t=-g/2+(S+.5)*g/k;o.box(M,0,-.42,t,I*2+.9,.42,g/k+.01,z.conc,m,9,0)}for(let S of[-1,1]){o.box(M,S*(I-.9),-1.05,0,.45,.66,g,z.conc,m.map(w=>w*.85),3),o.box(M,S*(I+.3),0,0,.3,.22,g,z.conc,m,3);for(let w=-g/2+.3;w<=g/2;w+=2)o.box(M,S*(I+.32),.2,w,.09,.92,.09,z.white,[.86,.87,.86]);for(let w of[.55,.98])o.box(M,S*(I+.32),w,0,.06,.16,g,z.white,w>.9?[.88,.88,.86]:[.7,.72,.74],4);let t=M(S*(I+.32),0,0);h.push({t:1,x:t[0],z:t[2],w:.12,d:g/2,c:Math.cos(a),s:Math.sin(a),y0:c.y-.6,y1:c.y+1.1,m:\"metal\"})}let P=c.level-c.y;for(let S of g>30?[-g/2+.9,-g/6,g/6,g/2-.9]:[-g/2+.9,g/2-.9])if(Math.abs(S)>g/2-1)o.box(M,0,P-2,S,I*2+.7,-P+1.6,1.1,z.conc,m.map(t=>t*.8),3);else for(let t of[-1,1]){o.cyl(M,t*(I-.9),P-2,S,.42,.42,-P+1,z.conc,m.map(s=>s*.82),10);let w=M(t*(I-.9),0,S);h.push({t:0,x:w[0],z:w[2],r:.5,y0:c.level-3,y1:c.y-1.2,m:\"wall\"})}}function wo(b,o,c,h,a){let M=Et(c.id*31+5),{x:g,z:I,w:m,d:k,a:P}=c,S=1e9,t=-1e9;for(let T of[-.5,.5])for(let E of[-.5,.5]){let W=g+Math.cos(P)*T*m+Math.sin(P)*E*k,G=I-Math.sin(P)*T*m+Math.cos(P)*E*k,$=b.ground(W,G);S=Math.min(S,$),t=Math.max(t,$)}let w=t-.02,s=o.frame(g,w,I,P),r=S-w-.5,u=c.mark===\"\\u041C\\u0435\\u0447\\u0435\\u0442\\u044C\",l=c.mark===\"\\u0428\\u043A\\u043E\\u043B\\u0430\",d=c.type===8,e=c.type===9,i=!!c.mark&&!u,x=d?6:e?5:c.type,A=u?[.93,.9,.82]:ho[x],j=d?3.6:e?2.3:i||u?3.5:2.75+M()*.25,X=l&&m>24?2:1,C=e?.12:.42,R=C+j*X;o.box(s,0,r,0,m+.12,C-r,k+.12,x===4?z.brick:z.conc,[.72,.7,.67],3);let Z=u?z.white:x===1?z.wall:x===4?z.brick:d?z.conc:x===5?z.old:z.plank,N=x===1?[.66,.46,.3]:x===5&&!e?[.8,.8,.76]:x===4?[.72,.36,.26]:A.map(T=>Math.min(1,T*1.15)),_=c.face-P,Q=Math.round(_/(Math.PI/2));for(let T=0;T<4;T++){let E=T%2?k:m,W=(T%2?m:k)/2,G=T*Math.PI/2,$=Math.cos(G),ht=Math.sin(G),Y=(tt,B,wt)=>s(ht*wt+$*tt,B,$*wt-ht*tt),st=((T-Q)%4+4)%4,pt=!e&&!d&&(st===0||st===1||i||u);for(let tt=0;tt<X;tt++){let B=C+tt*j,wt=B+j;if(pt){let xt=Math.max(1,Math.round(E/(i?11:8.6)));if(u){o.wall(Y,-E/2,W,E/2,W,B,wt,z.white,A,4);let ft=Math.max(2,Math.round(E/2.6));for(let ot=0;ot<ft;ot++){let mt=-E/2+(ot+.5)*E/ft;o.quad(Y(mt-.42,B+.9,W+.03),Y(mt+.42,B+.9,W+.03),Y(mt+.42,B+2.4,W+.03),Y(mt-.42,B+2.4,W+.03),z.white,[.16,.24,.3]),o.tri(Y(mt-.42,B+2.4,W+.03),Y(mt+.42,B+2.4,W+.03),Y(mt,B+2.95,W+.03),z.white,[.16,.24,.3]),o.box(Y,mt,B+.8,W+.03,1.05,.1,.12,z.white,[.3,.55,.42])}}else for(let ft=0;ft<xt;ft++){let ot=lo(x),mt=-E/2+ft*E/xt,F=mt+E/xt,vt=E/xt<5?.55:1,At=st===1&&vt<1?.4:0;o.quad(Y(mt,B,W),Y(F,B,W),Y(F,wt,W),Y(mt,wt,W),[ot[0]+ot[2]*At,ot[1],ot[2]*vt,ot[3]],[1,1,1])}}else{o.wall(Y,-E/2,W,E/2,W,B,wt,Z,N,2.7);let xt=d?Math.round(E/4.5):e?T===0?1:0:E>6?1:0;for(let ft=0;ft<xt;ft++){let ot=-E/2+(ft+.5)*E/xt;o.quad(Y(ot-.5,B+1,W+.03),Y(ot+.5,B+1,W+.03),Y(ot+.5,B+2,W+.03),Y(ot-.5,B+2,W+.03),z.white,[.17,.22,.27]);for(let[mt,F,vt,At]of[[0,.94,1.2,.09],[0,2,1.2,.09],[-.55,.94,.09,1.1],[.55,.94,.09,1.1],[0,1,.05,1]])o.box(Y,ot+mt,B+F,W+.02,vt,At,.05,z.white,[.9,.9,.86])}}}!d&&!u&&o.box(Y,E/2-.05,C,W-.03,.16,j*X,.1,z.white,x===1?[.5,.36,.24]:[.88,.87,.82])}let Mt=u?[.1,.42,.3]:so[Math.floor(M()*so.length)].map(T=>T*1.2),at=u?2.4:d?k*.22:e?.9:Math.min(3,k*(.3+M()*.07));if(o.roof(s,m,k,R,at,e?.28:.5,Mt[0]>.6?z.iron:z.prof,Mt,x===4||Z===z.brick?z.plank:Z,x===1?[.7,.52,.36]:N),!d&&!e&&!u)for(let T of[1,-1]){let E=(G,$,ht)=>s(T*(m/2+ht),$,-T*G),W=R+at*.28;o.quad(E(-.32,W,.03),E(.32,W,.03),E(.32,W+.7,.03),E(-.32,W+.7,.03),z.white,[.16,.22,.28]);for(let[G,$,ht,Y]of[[0,-.07,.9,.08],[0,.7,.9,.1],[-.37,-.03,.09,.78],[.37,-.03,.09,.78],[0,0,.04,.7]])o.box(E,G,W+$,.02,ht,Y,.05,z.white,[.92,.92,.88])}if(!d&&!u){let T=m*(M()<.5?.2:-.2);o.box(s,T,R+at*.45,k*.12,.5,at*.55+.85,.5,z.brick,[.8,.42,.32],1.2),o.box(s,T,R+at+.85,k*.12,.62,.08,.62,z.conc,[.8,.8,.8])}if(!e&&!d&&!i&&!u){let T=((Q+2)%4+4)%4,E=T*Math.PI/2,W=Math.cos(E),G=Math.sin(E),$=(T%2?m:k)/2,ht=T%2?k:m,Y=Math.min(ht*.6,4.4),st=(tt,B,wt)=>s(G*(wt+$+1.2)+W*tt,B,W*(wt+$+1.2)-G*tt);o.box(st,0,r,0,Y,2.35+C-r,2.4,z.plank,N.map(tt=>tt*.92),2.6),o.quad(st(-Y/2-.25,C+2.1,1.5),st(Y/2+.25,C+2.1,1.5),st(Y/2+.25,C+2.75,-1.2),st(-Y/2-.25,C+2.75,-1.2),z.iron,Mt),o.box(st,-Y*.2,C,1.22,.85,1.95,.05,z.old,[.6,.42,.3]),o.box(st,-Y*.2,r,1.7,1.4,.3-r,.9,z.old,[.6,.52,.45]);let pt=st(0,0,0);if(h(pt[0],pt[2],Y,2.4,P+E,w,3),M()<.6){let tt=(xt,ft,ot)=>{let mt=Q*Math.PI/2,F=Math.cos(mt),vt=Math.sin(mt),At=((Q%2+2)%2?m:k)/2,jt=(Q%2+2)%2?k:m;return s(vt*(ot+At)+F*(xt+jt*.42),ft,F*(ot+At)-vt*(xt+jt*.42))};o.cyl(tt,0,R-.75,.2,.02,.02,.1,z.white,[.8,.8,.8],4);let B=tt(0,R-.5,.35),wt=10;for(let xt=0;xt<wt;xt++){let ft=xt/wt*6.283,ot=(xt+1)/wt*6.283;o.tri(tt(Math.cos(ft)*.36,R-.5+Math.sin(ft)*.36,.42),tt(Math.cos(ot)*.36,R-.5+Math.sin(ot)*.36,.42),B,z.white,[.86,.87,.88]),o.tri(tt(Math.cos(ot)*.36,R-.5+Math.sin(ot)*.36,.42),tt(Math.cos(ft)*.36,R-.5+Math.sin(ft)*.36,.42),B,z.white,[.7,.7,.72])}}}if(u){let T=m*.5+1.1,E=[.94,.92,.85],W=[.1,.45,.32];o.cyl(s,T,r,0,1.15,1.05,6-r,z.white,E,8),o.cyl(s,T,6,0,1.35,1.35,.25,z.white,W,8,1),o.cyl(s,T,6.2,0,.85,.78,4.2,z.white,E,8),o.cyl(s,T,10.3,0,1.25,1.25,.18,z.white,W,8,1),o.cyl(s,T,10.4,0,.62,.58,1.7,z.white,E,8),o.cyl(s,T,12.05,0,.95,.02,3.3,z.prof,W,8),o.cyl(s,T,15.2,0,.03,.03,.9,z.white,[.95,.75,.25],5);for(let $=0;$<7;$++){let ht=-.9+$*.3+2.2;o.box(s,T+Math.cos(ht)*.24,16.2+Math.sin(ht)*.24,0,.1,.1,.05,z.white,[1,.8,.25])}o.cyl(s,-m*.15,R+at-.7,0,1.5,1.5,.9,z.white,E,10);for(let $=0;$<5;$++){let ht=1.6*Math.cos($*.314),Y=1.6*Math.cos(($+1)*.314);o.cyl(s,-m*.15,R+at+.2+1.9*Math.sin($*.314),0,ht,Math.max(.02,Y),1.9*(Math.sin(($+1)*.314)-Math.sin($*.314)),z.white,W,12)}let G=s(T,0,0);h(G[0],G[2],2,2,P,w,16)}if(c.mark){let T=Q*Math.PI/2,E=(Q%2+2)%2,W=(E?m:k)/2+.12,G=s(Math.sin(T)*W,C+j*(i?.93:.95),Math.cos(T)*W);if(a.push({t:c.mark,x:G[0],y:G[1],z:G[2],a:P+T}),i){let $=(ht,Y,st)=>s(Math.sin(T)*(st+W)+Math.cos(T)*ht,Y,Math.cos(T)*(st+W)-Math.sin(T)*ht);o.box($,0,r,1.1,3.6,C-r,2.2,z.conc,[.8,.8,.78]),o.box($,0,C+2.5,1.1,3.9,.16,2.4,z.prof,Mt);for(let ht of[-1,1])o.cyl($,ht*1.6,C,2,.07,.07,2.5,z.white,[.9,.9,.88],6)}}h(g,I,m+.1,k+.1,P,w,R+at)}var V,to,oo;function mo(){oo=[];for(let b of V.roads){let o=[],c=0;for(let a=1;a<b.p.length;a++){let M=b.p[a-1],g=b.p[a],I=Math.hypot(g[0]-M[0],g[1]-M[1]),m=Math.max(1,Math.round(I/5));for(let k=0;k<m;k++)o.push([lt(M[0],g[0],k/m),lt(M[1],g[1],k/m),c+I*k/m]);c+=I}let h=b.p.at(-1);o.push([h[0],h[1],c]);for(let a=0;a<2;a++)for(let M=1;M<o.length-1;M++)o[M][0]=(o[M-1][0]+2*o[M][0]+o[M+1][0])/4,o[M][1]=(o[M-1][1]+2*o[M][1]+o[M+1][1])/4;oo.push({r:b,P:o})}}function xo(b){let{x:o,z:c,size:h,n:a}=b,M=h/a,g=a+3,I=new Float32Array(g*g),m=a+1,k=4*m,P=m*m+k,S=new Float32Array(P*3),t=new Int8Array(P*3),w=new Uint8Array(P*4),s=h<=128?.1:h<=256?.18:h<=512?.35:.8,r=1e9,u=-1e9,l=o-h/2,d=c-h/2;for(let x=0;x<g;x++)for(let A=0;A<g;A++){let j=l+(A-1)*M,X=d+(x-1)*M,C=V.point(j,X,s);if(I[x*g+A]=C.y,A&&x&&A<g-1&&x<g-1){let R=V.splat(j,X,C),Z=((x-1)*m+A-1)*4;for(let N=0;N<4;N++)w[Z+N]=R[N]*255}}for(let x=0;x<m;x++)for(let A=0;A<m;A++){let j=x*m+A,X=I[(x+1)*g+A+1];S[j*3]=A*M-h/2,S[j*3+1]=X,S[j*3+2]=x*M-h/2,r=Math.min(r,X),u=Math.max(u,X);let C=I[(x+1)*g+A]-I[(x+1)*g+A+2],R=I[x*g+A+1]-I[(x+2)*g+A+1],Z=Math.hypot(C,2*M,R);t[j*3]=C/Z*127,t[j*3+1]=2*M/Z*127,t[j*3+2]=R/Z*127}let e=m*m,i=M*1.2+1;for(let x=0;x<4;x++)for(let A=0;A<m;A++){let j=x===0?A:x===1?(m-1)*m+A:x===2?A*m:A*m+m-1;S[e*3]=S[j*3],S[e*3+1]=S[j*3+1]-i,S[e*3+2]=S[j*3+2];for(let X=0;X<3;X++)t[e*3+X]=t[j*3+X];for(let X=0;X<4;X++)w[e*4+X]=w[j*4+X];e++}return[{pos:S,nor:t,spl:w,lo:r-i,hi:u},[S.buffer,t.buffer,w.buffer]]}function yo(b){let{x:o,z:c,size:h,far:a}=b,M=o-h/2,g=c-h/2,I=[],m=[],k=[],P=[],S=a?5:1,t=a?.45:.035;for(let{r:s,P:r}of oo){if(a&&s.kind===\"service\")continue;let u=s.kind===\"tertiary\"?0:s.main?1:2,l=s.w/2,d=a?[-1,0,1]:u===0?[-1.18,-.62,-.2,.2,.62,1.18]:[-1.25,-.6,0,.6,1.25],e=d.length,i=-9,x=0;for(let A=0;A<r.length;A+=S){let j=r[A],X=r[Math.min(r.length-1,A+S)];if(j===X)break;let C=(j[0]+X[0])/2,R=(j[1]+X[1])/2;if(C<M||R<g||C>=M+h||R>=g+h)continue;let Z=Q=>{let Mt=r[Math.max(0,Q-1)],at=r[Math.min(r.length-1,Q+1)],T=r[Math.min(Q,r.length-1)],E=at[0]-Mt[0],W=at[1]-Mt[1],G=Math.hypot(E,W)||1,$=I.length/3,ht=(V.drive(at[0],at[1])-V.drive(Mt[0],Mt[1]))/G,Y=d.map(st=>{let pt=T[0]-W/G*st*l,tt=T[1]+E/G*st*l;return[pt,V.drive(pt,tt)+t,tt]});return Y.forEach((st,pt)=>{I.push(st[0]-o,st[1],st[2]-c);let tt=Y[Math.min(e-1,pt+1)],B=Y[Math.max(0,pt-1)],wt=(tt[1]-B[1])/(Math.hypot(tt[0]-B[0],tt[2]-B[2])||1),xt=W/G*wt-E/G*ht,ft=-E/G*wt-W/G*ht,ot=Math.hypot(xt,1,ft);m.push(xt/ot,1/ot,ft/ot),k.push(d[pt],T[2],u)}),$},N=i===A?x:Z(A),_=Z(Math.min(r.length-1,A+S));i=A+S,x=_;for(let Q=0;Q<e-1;Q++)P.push(N+Q,N+Q+1,_+Q,N+Q+1,_+Q+1,_+Q)}}let w=[new Float32Array(I),new Float32Array(m),new Float32Array(k),new Uint32Array(P)];return[{p:w[0],n:w[1],u:w[2],i:w[3]},w.map(s=>s.buffer)]}function go(b){let{x:o,z:c,size:h,n:a}=b,M=new Float32Array(a*a*4),g=V.ground(o,c);for(let I=0;I<a;I++)for(let m=0;m<a;m++){let k=o-h/2+(m+.5)/a*h,P=c-h/2+(I+.5)/a*h,S=V.point(k,P),t=S.wet,w=S.edge,s=V.splat(k,P,S),r=(I*a+m)*4,u=(1-s[2]*1.15)*(1-s[1]*.8);if(S.road){let d=S.road.r.main?.7:-.35;u*=St((w-d)/1.1)}S.level>S.y-.05&&(u=0);let l=V.village(k,P);M[r]=S.y-g,M[r+1]=zt(u,0,1),M[r+2]=s[0],M[r+3]=Math.min(1,.35+(1-l)*.65)*(V.field(k,P).type===2?.45:1)}return[{h:M,c:g},[M.buffer]]}var Kt;function ko(b){let{x:o,z:c,size:h}=b,a=o-h/2,M=c-h/2,g=[],I=[],m=[],k=Et(Math.floor(o)*73856093^Math.floor(c)*19349663),P=(l,d,e)=>{let i=V.nearest(l,d);return!(i&&i.d<i.w/2+e)&&!V.wetAt(l,d,1.5)&&!V.deckAt(l,d)},S=(l,d)=>V.village(l,d)>.25,t=(l,d,e,i)=>{g.push(l,V.ground(l,d)-.08,d,e,i)},w=(l,d,e)=>{let i=e+400,x=yt(l*.004,d*.004)+k()*.7-.35+(i-560)/160;return x>.35?k()<.68?2:3:x>.1&&k()<.5?3:0};if(!Kt){Kt=new Map;for(let l of V.D.trees){let d=Math.floor(l[0]/512)+\",\"+Math.floor(l[1]/512);Kt.has(d)||Kt.set(d,[]),Kt.get(d).push(l)}}for(let l=Math.floor(M/512);l<=Math.floor((M+h-1)/512);l++)for(let d=Math.floor(a/512);d<=Math.floor((a+h-1)/512);d++)for(let e of Kt.get(d+\",\"+l)||[])e[0]<a||e[1]<M||e[0]>=a+h||e[1]>=M+h||S(e[0],e[1])||!P(e[0],e[1],2.2)||t(e[0],e[1],e[2]*1.25+3.2,w(e[0],e[1],V.base(e[0],e[1])));let s=21,r=Math.round(h/s);for(let l=0;l<r;l++)for(let d=0;d<r;d++){let e=a+(d+k())*h/r,i=M+(l+k())*h/r,x=V.base(e,i),A=V.forest(e,i,x),j=k();if(e<V.x0+40||i<V.z0+40||e>V.xmax-40||i>V.zmax-40)continue;if(j<A*A*.8){P(e,i,2.4)&&t(e,i,7+k()*9,w(e,i,x));continue}let X=V.slope(e,i);if(!S(e,i)&&V.field(e,i).w<.2){k()<.004+.02*Math.max(0,yt(e*.006,i*.006)-.2)&&P(e,i,3)&&t(e,i,4+k()*6,0);let R=V.meadow(e,i);R>.5&&k()<.1*R*(yt(e*.012,i*.012)>.05?1.9:.15)&&P(e,i,2.5)&&t(e,i,2+k()*3.4,1)}let C=kt((X-.17)*4+St((x+400-520)/160)*.35+yt(e*.02,i*.02)*.45);if(k()<.06*C+.002&&P(e,i,2)){let R=.35+k()*k()*2.6*(.4+C);if(I.push(e,V.ground(e,i)-R*.18,i,R,k()*6.28,k()<.5?0:1),k()<.5)for(let Z=0;Z<3;Z++){let N=e+(k()-.5)*6,_=i+(k()-.5)*6,Q=.18+k()*.4;P(N,_,1.6)&&I.push(N,V.ground(N,_)-Q*.15,_,Q,k()*6.28,1)}}}for(let l of V.streams)for(let d=2;d<l.pts.length-2;d+=1){let e=l.pts[d];if(e.x<a||e.z<M||e.x>=a+h||e.z>=M+h)continue;let i=Et(d*7919+l.pts.length);for(let x=0;x<(l.main?3:2);x++){let A=i()<.5?-1:1,j=A*(e.r+1.6+i()*i()*(l.main?20:12)),X=e.x-e.tz*j+i()*4,C=e.z+e.tx*j+i()*4,R=yt(e.x*.012,e.z*.012);i()<.32+R*.6&&P(X,C,3.2)&&!S(X,C)&&t(X,C,i()<.75?2.2+i()*3.6:6+i()*6,i()<.8?1:0)}if(i()<.3){let x=(i()*2-1)*(e.r+3),A=e.x-e.tz*x,j=e.z+e.tx*x,X=.2+i()*i()*.75,C=V.nearest(A,j);!(C&&C.d<C.w/2+2)&&!V.deckAt(A,j)&&I.push(A,V.ground(A,j)-X*.15,j,X,i()*6.28,1)}}for(let l of Ft)if(l[5]===2){let d=Math.cos(l[4]),e=Math.sin(l[4]),i=Et(Math.round(l[0]));for(let x=-l[2]+30;x<l[2]-20;x+=46)for(let A=-l[3]+30;A<l[3]-20;A+=38){let j=x+i()*18,X=A+i()*18,C=l[0]+j*d-X*e,R=l[1]+j*e+X*d;i()<.42||C<a||R<M||C>=a+h||R>=M+h||!P(C,R,4)||S(C,R)||V.slope(C,R)>.16||m.push(C,V.ground(C,R),R,l[4]+i()*.5)}}let u=[new Float32Array(g),new Float32Array(I),new Float32Array(m)];return[{t:u[0],r:u[1],b:u[2]},u.map(l=>l.buffer)]}function bo(b){let o=b.w,c=b.h,h=new Uint8ClampedArray(o*c*4);for(let a=0;a<c;a++)for(let M=0;M<o;M++){let g=V.x0+(M+.5)/o*(V.xmax-V.x0),I=V.z0+(a+.5)/c*(V.zmax-V.z0),m=V.base(g,I),k=V.point(g,I),P=V.splat(g,I,k),S=zt(1+(m-V.base(g+18,I+22))*.06,.55,1.5),t=(a*o+M)*4,w=[128,121,92],s=(u,l)=>{for(let d=0;d<3;d++)w[d]+=(u[d]-w[d])*l};if(s([92,112,64],P[0]),s([134,128,120],P[1]*.8),s([54,78,50],P[3]*.75),V.waterLevel(g,I)>k.y)w=[52,110,150];else for(let u=0;u<3;u++)w[u]*=S;h[t]=w[0],h[t+1]=w[1],h[t+2]=w[2],h[t+3]=255}return[{img:h},[h.buffer]]}self.onmessage=b=>{let o=b.data;try{if(o.type===\"init\"){V=no(o.D),to=eo(V),mo(),self.postMessage({id:o.id,r:{cells:[...to.values()].map(h=>[h.x,h.z])}});return}let c={chunk:xo,road:yo,patch:go,veg:ko,map:bo}[o.type];if(c){let[h,a]=c(o);self.postMessage({id:o.id,r:h},a)}else if(o.type===\"cell\"){let h=ro(V,to,o.key),a=h&&h.geo;self.postMessage({id:o.id,r:h},h?[a.p.buffer,a.n.buffer,a.u.buffer,a.c.buffer,a.i.buffer,h.lines.buffer]:[])}}catch(c){self.postMessage({id:o.id,err:String(c.stack||c)})}};})();\n";
(()=>{var cu=0,Rc=1,hu=2;var Cc=1,va=2,Jn=3,oi=0,Xe=1,Me=2,ci=0,Wi=1,Ic=2,Pc=3,Dc=4,uu=5,bi=100,fu=101,du=102,pu=103,mu=104,gu=200,xu=201,vu=202,_u=203,Ho=204,Vo=205,yu=206,Mu=207,bu=208,Su=209,wu=210,Eu=211,Tu=212,Au=213,Ru=214,_a=0,ya=1,Ma=2,Xi=3,ba=4,Sa=5,wa=6,Ea=7,Ta=0,Cu=1,Iu=2,Fn=0,Pu=1,Du=2,Lu=3,Uu=4,Nu=5,Fu=6,Aa=7;var Lc=300,ji=301,Qi=302,Ra=303,Ca=304,$r=306,qn=1e3,Xn=1001,Go=1002,nn=1003,zu=1004;var Kr=1005;var je=1006,Ia=1007;var _n=1008;var zn=1009,Uc=1010,Nc=1011,Ws=1012,Pa=1013,Ci=1014,yn=1015,Bn=1016,Da=1017,La=1018,Xs=1020,Fc=35902,zc=35899,Bc=1021,Oc=1022,Je=1023,Ps=1026,qs=1027,Ua=1028,Na=1029,kc=1030,Fa=1031;var za=1033,jr=33776,Qr=33777,to=33778,eo=33779,Ba=35840,Oa=35841,ka=35842,Ha=35843,Va=36196,Ga=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,ja=37815,Qa=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,ll=36283,cl=36284,hl=36285,ul=36286;var vr=2300,Wo=2301,ko=2302,mc=2400,gc=2401,xc=2402;var Bu=3200,Ys=3201;var fl=0,Ou=1,hi="",Le="srgb",qi="srgb-linear",_r="linear",me="srgb";var Vi=7680;var vc=519,ku=512,Hu=513,Vu=514,Hc=515,Gu=516,Wu=517,Xu=518,qu=519,_c=35044,Vc=35048;var Gc="300 es",Ln=2e3,yr=2001;var ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,Mr=180/Math.PI;function Zs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function cd(s,t){return(s%t+t)%t}function Vl(s,t,e){return(1-e)*s+e*t}function ar(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function en(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var It=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let A=Math.sqrt(w),T=Math.atan2(A,p*M);g=Math.sin(g*T)/A,a=Math.sin(a*T)/A}let y=a*M;if(l=l*g+f*y,c=c*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new N,Dh=new Un,ie=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],M=i[1],w=i[4],y=i[7],A=i[2],T=i[5],C=i[8];return r[0]=o*x+a*M+l*A,r[3]=o*g+a*w+l*T,r[6]=o*p+a*y+l*C,r[1]=c*x+h*M+u*A,r[4]=c*g+h*w+u*T,r[7]=c*p+h*y+u*C,r[2]=f*x+d*M+m*A,r[5]=f*g+d*w+m*T,r[8]=f*p+d*y+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new ie;function Wc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yu(){let s=br("canvas");return s.style.display="block",s}var Lh={};function Ds(s){s in Lh||(Lh[s]=!0,console.warn(s))}function Zu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){let s={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?_r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qi]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),s}var he=hd();function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var xs,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=br("canvas")),xs.width=t.width,xs.height=t.height;let i=xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,Ls=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Xl(i[o].image)):r.push(Xl(i[o]))}else r=Xl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fd=0,ql=new N,We=class s extends ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Xn,i=Xn,r=je,o=_n,a=Je,l=zn,c=s.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Zs(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Lc;We.DEFAULT_ANISOTROPY=1;var ye=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(d+1)/2,A=(p+1)/2,T=(h+f)/4,C=(u+x)/4,P=(m+g)/4;return w>y&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=C/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=P/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=C/r,i=P/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new We(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lr),mo.subVectors(this.max,lr),vs.subVectors(t.a,lr),_s.subVectors(t.b,lr),ys.subVectors(t.c,lr),mi.subVectors(_s,vs),gi.subVectors(ys,_s),Bi.subVectors(vs,ys);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Bi.z,Bi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Bi.z,0,-Bi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Bi.y,Bi.x,0];return!Yl(e,vs,_s,ys,mo)||(e=[1,0,0,0,1,0,0,0,1],!Yl(e,vs,_s,ys,mo))?!1:(go.crossVectors(mi,gi),e=[go.x,go.y,go.z],Yl(e,vs,_s,ys,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new N,new N,new N,new N,new N,new N,new N,new N],In=new N,po=new Rn,vs=new N,_s=new N,ys=new N,mi=new N,gi=new N,Bi=new N,lr=new N,mo=new N,go=new N,Oi=new N;function Yl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Oi.fromArray(s,r);let a=i.x*Math.abs(Oi.x)+i.y*Math.abs(Oi.y)+i.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dd=new Rn,cr=new N,Zl=new N,pn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(Zl)),this.expandByPoint(cr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ti=new N,Jl=new N,xo=new N,xi=new N,$l=new N,vo=new N,Kl=new N,Us=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jl.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=xi.dot(this.direction),l=-xi.dot(xo),c=xi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jl).addScaledVector(xo,f),d}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,r){$l.subVectors(e,t),vo.subVectors(n,t),Kl.crossVectors($l,vo);let o=this.direction.dot(Kl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,t);let l=a*this.direction.dot(vo.crossVectors(xi,vo));if(l<0)return null;let c=a*this.direction.dot($l.cross(xi));if(c<0||l+c>o)return null;let h=-a*xi.dot(Kl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){let i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),vi.crossVectors(n,fn),vi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),vi.crossVectors(n,fn)),vi.normalize(),_o.crossVectors(fn,vi),i[0]=vi.x,i[4]=_o.x,i[8]=fn.x,i[1]=vi.y,i[5]=_o.y,i[9]=fn.y,i[2]=vi.z,i[6]=_o.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],w=n[7],y=n[11],A=n[15],T=i[0],C=i[4],P=i[8],b=i[12],S=i[1],D=i[5],z=i[9],k=i[13],X=i[2],G=i[6],Z=i[10],U=i[14],W=i[3],nt=i[7],pt=i[11],St=i[15];return r[0]=o*T+a*S+l*X+c*W,r[4]=o*C+a*D+l*G+c*nt,r[8]=o*P+a*z+l*Z+c*pt,r[12]=o*b+a*k+l*U+c*St,r[1]=h*T+u*S+f*X+d*W,r[5]=h*C+u*D+f*G+d*nt,r[9]=h*P+u*z+f*Z+d*pt,r[13]=h*b+u*k+f*U+d*St,r[2]=m*T+x*S+g*X+p*W,r[6]=m*C+x*D+g*G+p*nt,r[10]=m*P+x*z+g*Z+p*pt,r[14]=m*b+x*k+g*U+p*St,r[3]=M*T+w*S+y*X+A*W,r[7]=M*C+w*D+y*G+A*nt,r[11]=M*P+w*z+y*Z+A*pt,r[15]=M*b+w*k+y*U+A*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,w=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,y=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,A=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,T=e*M+n*w+i*y+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=M*C,t[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*C,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*p+n*l*p)*C,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*C,t[4]=w*C,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*C,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*p-e*l*p)*C,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*C,t[8]=y*C,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*C,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*C,t[12]=A*C,t[13]=(h*x*i-m*u*i+m*n*f-e*x*f-h*n*g+e*u*g)*C,t[14]=(m*a*i-o*x*i-m*n*l+e*x*l+o*n*g-e*a*g)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,M=l*c,w=l*h,y=l*u,A=n.x,T=n.y,C=n.z;return i[0]=(1-(x+p))*A,i[1]=(d+y)*A,i[2]=(m-w)*A,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+p))*T,i[6]=(g+M)*T,i[7]=0,i[8]=(m+w)*C,i[9]=(g-M)*C,i[10]=(1-(f+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ms.set(i[0],i[1],i[2]).length(),o=Ms.set(i[4],i[5],i[6]).length(),a=Ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Pn.copy(this);let c=1/r,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Ln)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===yr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Ln)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===yr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new N,Pn=new ue,pd=new N(0,0,0),md=new N(1,1,1),vi=new N,_o=new N,fn=new N,Fh=new ue,zh=new Un,rn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,Bh=new N,bs=new Un,ei=new ue,yo=new N,hr=new N,xd=new N,vd=new Un,Oh=new N(1,0,0),kh=new N(0,1,0),Hh=new N(0,0,1),Vh={type:"added"},_d={type:"removed"},Ss={type:"childadded",child:null},jl={type:"childremoved",child:null},we=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new rn,n=new Un,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new ie}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(kh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return Bh.copy(t).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(kh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(hr,yo,this.up):ei.lookAt(yo,hr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(ei),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_d),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};we.DEFAULT_UP=new N(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new N,ni=new N,Ql=new N,ii=new N,ws=new N,Es=new N,Gh=new N,tc=new N,ec=new N,nc=new N,ic=new ye,sc=new ye,rc=new ye,Mi=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Dn.subVectors(i,e),ni.subVectors(n,e),Ql.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ni),l=Dn.dot(Ql),c=ni.dot(ni),h=ni.dot(Ql),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),ni.subVectors(t,e),Dn.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Dn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ws.subVectors(i,n),Es.subVectors(r,n),tc.subVectors(t,n);let l=ws.dot(tc),c=Es.dot(tc);if(l<=0&&c<=0)return e.copy(n);ec.subVectors(t,i);let h=ws.dot(ec),u=Es.dot(ec);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ws,o);nc.subVectors(t,r);let d=ws.dot(nc),m=Es.dot(nc);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Es,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Gh.subVectors(r,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Gh,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(ws,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function oc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=cd(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oc(o,r,t+1/3),this.g=oc(o,r,t),this.b=oc(o,r,t-1/3)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return he.workingToColorSpace(Ye.copy(this),t),Math.round(se(Ye.r*255,0,255))*65536+Math.round(se(Ye.g*255,0,255))*256+Math.round(se(Ye.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,i=Ye.g,r=Ye.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Le){he.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,i=Ye.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Mo);let n=Vl(_i.h,Mo.h,e),i=Vl(_i.s,Mo.s,e),r=Vl(_i.l,Mo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new jt;jt.NAMES=Ju;var yd=0,Nn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Wi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Vo,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},on=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},si=Md();function Md(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function bd(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=se(s,-65504,65504),si.floatView[0]=s;let t=si.uint32View[0],e=t>>23&511;return si.baseTable[e]+((t&8388607)>>si.shiftTable[e])}function Sd(s){let t=s>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[t]+(s&1023)]+si.exponentTable[t],si.floatView[0]}var Er=class{static toHalfFloat(t){return bd(t)}static fromHalfFloat(t){return Sd(t)}},De=new N,bo=new It,wd=0,$t=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ar(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}};var Tr=class extends $t{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends $t{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends $t{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ed=0,An=new ue,ac=new we,Ts=new N,dn=new Rn,ur=new Rn,He=new N,ce=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wc(t)?Ar:Tr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(dn.min,ur.min),dn.expandByPoint(He),He.addVectors(dn.max,ur.max),dn.expandByPoint(He)):(dn.expandByPoint(ur.min),dn.expandByPoint(ur.max))}dn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),He.add(Ts)),i=Math.max(i,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let c=new N,h=new N,u=new N,f=new It,d=new It,m=new It,x=new N,g=new N;function p(P,b,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),a[P].add(x),a[b].add(x),a[S].add(x),l[P].add(g),l[b].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,b=M.length;P<b;++P){let S=M[P],D=S.start,z=S.count;for(let k=D,X=D+z;k<X;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let w=new N,y=new N,A=new N,T=new N;function C(P){A.fromBufferAttribute(i,P),T.copy(A);let b=a[P];w.copy(b),w.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(T,b);let D=y.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,D)}for(let P=0,b=M.length;P<b;++P){let S=M[P],D=S.start,z=S.count;for(let k=D,X=D+z;k<X;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new $t(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new ue,ki=new Us,So=new pn,Xh=new N,wo=new N,Eo=new N,To=new N,lc=new N,Ao=new N,qh=new N,Ro=new N,oe=class extends we{constructor(t=new ce,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(lc.fromBufferAttribute(u,t),o?Ao.addScaledVector(lc,h):Ao.addScaledVector(lc.sub(e),h))}e.add(Ao)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(So.containsPoint(ki.origin)===!1&&(ki.intersectSphere(So,Xh)===null||ki.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&(Wh.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=M,A=w;y<A;y+=3){let T=a.getX(y),C=a.getX(y+1),P=a.getX(y+2);i=Co(this,p,t,n,c,h,u,T,C,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);i=Co(this,o,t,n,c,h,u,M,w,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=M,A=w;y<A;y+=3){let T=y,C=y+1,P=y+2;i=Co(this,p,t,n,c,h,u,T,C,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=g,w=g+1,y=g+2;i=Co(this,o,t,n,c,h,u,M,w,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Td(s,t,e,n,i,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===oi,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:s}}function Co(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,wo),s.getVertexPosition(l,Eo),s.getVertexPosition(c,To);let h=Td(s,t,e,n,wo,Eo,To,qh);if(h){let u=new N;Mi.getBarycoord(qh,wo,Eo,To,u),i&&(h.uv=Mi.getInterpolatedAttribute(i,a,l,c,u,new It)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,a,l,c,u,new It)),o&&(h.normal=Mi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Mi.getNormal(wo,Eo,To,f.normal),h.face=f,h.barycoord=u}return h}var Ze=class s extends ce{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function m(x,g,p,M,w,y,A,T,C,P,b){let S=y/C,D=A/P,z=y/2,k=A/2,X=T/2,G=C+1,Z=P+1,U=0,W=0,nt=new N;for(let pt=0;pt<Z;pt++){let St=pt*D-k;for(let zt=0;zt<G;zt++){let it=zt*S-z;nt[x]=it*M,nt[g]=St*w,nt[p]=X,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[p]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(zt/C),u.push(1-pt/P),U+=1}}for(let pt=0;pt<P;pt++)for(let St=0;St<C;St++){let zt=f+St+G*pt,it=f+St+G*(pt+1),_t=f+(St+1)+G*(pt+1),At=f+(St+1)+G*pt;l.push(zt,it,At),l.push(it,_t,At),W+=6}a.addGroup(d,W,b),d+=W,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ts(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){let t={};for(let e=0;e<s.length;e++){let n=ts(s[e]);for(let i in n)t[i]=n[i]}return t}function Ad(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Xc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var $u={clone:ts,merge:$e},Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Rr=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new N,Yh=new It,Zh=new It,ze=class extends Rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,Zh),e.subVectors(Zh,Yh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Rs=1,Zo=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(As,Rs,t,e);i.layers=this.layers,this.add(i);let r=new ze(As,Rs,t,e);r.layers=this.layers,this.add(r);let o=new ze(As,Rs,t,e);o.layers=this.layers,this.add(o);let a=new ze(As,Rs,t,e);a.layers=this.layers,this.add(a);let l=new ze(As,Rs,t,e);l.layers=this.layers,this.add(l);let c=new ze(As,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Cr=class extends We{constructor(t=[],e=ji,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jo=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Cr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ze(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:ci});r.uniforms.tEquirect.value=e;let o=new oe(i,r),a=e.minFilter;return e.minFilter===_n&&(e.minFilter=je),new Zo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ue=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ir=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yi=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Yn=class extends We{constructor(t=null,e=1,n=1,i,r,o,a,l,c=nn,h=nn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class extends $t{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new ue,Jh=new ue,Io=[],$h=new Rn,Pd=new ue,fr=new oe,dr=new pn,li=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),$h.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union($h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),dr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Cs),Jh.multiplyMatrices(n,Cs),fr.matrixWorld=Jh,fr.raycast(t,Io);for(let o=0,a=Io.length;o<a;o++){let l=Io[o];l.instanceId=r,l.object=this,e.push(l)}Io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(i*this.count),i,this.count,Ua,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cc=new N,Dd=new N,Ld=new ie,Wn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=cc.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ld.getNormalMatrix(t),i=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new pn,Ud=new It(.5,.5),Po=new N,Fs=class{constructor(t=new Wn,e=new Wn,n=new Wn,i=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],w=r[13],y=r[14],A=r[15];if(i[0].setComponents(c-o,d-h,p-m,A-M).normalize(),i[1].setComponents(c+o,d+h,p+m,A+M).normalize(),i[2].setComponents(c+a,d+u,p+x,A+w).normalize(),i[3].setComponents(c-a,d-u,p-x,A-w).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(c-l,d-f,p-g,A-y).normalize();else if(i[4].setComponents(c-l,d-f,p-g,A-y).normalize(),e===Ln)i[5].setComponents(c+l,d+f,p+g,A+y).normalize();else if(e===yr)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Ud.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Po.x=i.normal.x>0?t.max.x:t.min.x,Po.y=i.normal.y>0?t.max.y:t.min.y,Po.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zs=class extends Nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$o=new N,Ko=new N,Kh=new ue,pr=new Us,Do=new pn,hc=new N,jh=new N,jo=class extends we{constructor(t=new ce,e=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)$o.fromBufferAttribute(e,i-1),Ko.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$o.distanceTo(Ko);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;Kh.copy(i).invert(),pr.copy(t.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),M=h.getX(x+1),w=Lo(this,t,pr,l,p,M,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Lo(this,t,pr,l,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Lo(this,t,pr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Lo(this,t,pr,l,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lo(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if($o.fromBufferAttribute(a,i),Ko.fromBufferAttribute(a,r),e.distanceSqToSegment($o,Ko,hc,jh)>n)return;hc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(hc);if(!(c<t.near||c>t.far))return{distance:c,point:jh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Qh=new N,tu=new N,Bs=class extends jo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Qh.fromBufferAttribute(e,i),tu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qh.distanceTo(tu);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qo=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eu=new ue,yc=new Us,Uo=new pn,No=new N,Os=class extends we{constructor(t=new ce,e=new Qo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;eu.copy(i).invert(),yc.copy(t.ray).applyMatrix4(eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);No.fromBufferAttribute(u,g),nu(No,g,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)No.fromBufferAttribute(u,m),nu(No,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nu(s,t,e,n,i,r,o){let a=yc.distanceSqToPoint(s);if(a<e){let l=new N;yc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Si=class extends We{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pr=class extends We{constructor(t,e,n=Ci,i,r,o,a=nn,l=nn,c,h=Ps,u=1){if(h!==Ps&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dr=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Lr=class s extends ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zn=class s extends ce{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;M(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function M(){let y=new N,A=new N,T=0,C=(e-t)/n;for(let P=0;P<=r;P++){let b=[],S=P/r,D=S*(e-t)+t;for(let z=0;z<=i;z++){let k=z/i,X=k*l+a,G=Math.sin(X),Z=Math.cos(X);A.x=D*G,A.y=-S*n+g,A.z=D*Z,u.push(A.x,A.y,A.z),y.set(G,C,Z).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-S),b.push(m++)}x.push(b)}for(let P=0;P<i;P++)for(let b=0;b<r;b++){let S=x[b][P],D=x[b+1][P],z=x[b+1][P+1],k=x[b][P+1];(t>0||b!==0)&&(h.push(S,D,k),T+=3),(e>0||b!==r-1)&&(h.push(D,z,k),T+=3)}c.addGroup(p,T,0),p+=T}function w(y){let A=m,T=new It,C=new N,P=0,b=y===!0?t:e,S=y===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;let D=m;for(let z=0;z<=i;z++){let X=z/i*l+a,G=Math.cos(X),Z=Math.sin(X);C.x=b*Z,C.y=g*S,C.z=b*G,u.push(C.x,C.y,C.z),f.push(0,S,0),T.x=G*.5+.5,T.y=Z*.5*S+.5,d.push(T.x,T.y),m++}for(let z=0;z<i;z++){let k=A+z,X=D+z;y===!0?h.push(X,X+1,k):h.push(X+1,X,k),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new It:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],r=[],o=[],a=new N,l=new ue;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(se(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ks=class extends gn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ta=class extends ks{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Fo=new N,uc=new qc,fc=new qc,dc=new qc,ea=class extends gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Fo.subVectors(i[0],i[1]).add(i[0]),c=Fo);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Fo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),uc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),fc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),dc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(uc.calc(l),fc.calc(l),dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function iu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Nd(s,t){let e=1-s;return e*e*t}function Fd(s,t){return 2*(1-s)*s*t}function zd(s,t){return s*s*t}function gr(s,t,e,n){return Nd(s,t)+Fd(s,e)+zd(s,n)}function Bd(s,t){let e=1-s;return e*e*e*t}function Od(s,t){let e=1-s;return 3*e*e*s*t}function kd(s,t){return 3*(1-s)*s*s*t}function Hd(s,t){return s*s*s*t}function xr(s,t,e,n,i){return Bd(s,t)+Od(s,e)+kd(s,n)+Hd(s,i)}var Ur=class extends gn{constructor(t=new It,e=new It,n=new It,i=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new It){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(t,i.x,r.x,o.x,a.x),xr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends gn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(t,i.x,r.x,o.x,a.x),xr(t,i.y,r.y,o.y,a.y),xr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nr=class extends gn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends gn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends gn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(gr(t,i.x,r.x,o.x),gr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends gn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(gr(t,i.x,r.x,o.x),gr(t,i.y,r.y,o.y),gr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(iu(a,l.x,c.x,h.x,u.x),iu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new It().fromArray(i))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:ta,CatmullRomCurve3:ea,CubicBezierCurve:Ur,CubicBezierCurve3:na,EllipseCurve:ks,LineCurve:Nr,LineCurve3:ia,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:sa,SplineCurve:zr}),ra=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Mc[i.type]().fromJSON(i))}return this}},Br=class extends ra{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Nr(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Fr(this.currentPoint.clone(),new It(t,e),new It(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ur(this.currentPoint.clone(),new It(t,e),new It(n,i),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new ks(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hs=class extends Br{constructor(t){super(t),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Br().fromJSON(i))}return this}};function Vd(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ku(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Yd(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=s[f],m=s[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Or(r,o,e,a,l,c,0),o}function Ku(s,t,e,n,i){let r;if(i===sp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=su(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=su(o/n|0,s[o],s[o+1],r);return r&&Vs(r,r.next)&&(Hr(r),r=r.next),r}function Zi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||Re(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(s,t,e,n,i,r,o){if(!s)return;!o&&r&&jd(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Wd(s,n,i,r):Gd(s)){t.push(l.i,s.i,c.i),Hr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Xd(Zi(s),t),Or(s,t,e,n,i,r,2)):o===2&&qd(s,t,e,n,i,r):Or(Zi(s),t,e,n,i,r,1);break}}}function Gd(s){let t=s.prev,e=s,n=s.next;if(Re(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&mr(i,a,r,l,o,c,m.x,m.y)&&Re(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Wd(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Re(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=bc(d,m,t,e,n),M=bc(x,g,t,e,n),w=s.prevZ,y=s.nextZ;for(;w&&w.z>=p&&y&&y.z<=M;){if(w.x>=d&&w.x<=x&&w.y>=m&&w.y<=g&&w!==i&&w!==o&&mr(a,h,l,u,c,f,w.x,w.y)&&Re(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&mr(a,h,l,u,c,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=x&&w.y>=m&&w.y<=g&&w!==i&&w!==o&&mr(a,h,l,u,c,f,w.x,w.y)&&Re(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&mr(a,h,l,u,c,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xd(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Vs(n,i)&&Qu(n,e,e.next,i)&&kr(n,i)&&kr(i,n)&&(t.push(n.i,e.i,i.i),Hr(e),Hr(e.next),e=s=i),e=e.next}while(e!==s);return Zi(e)}function qd(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ep(o,a)){let l=tf(o,a);o=Zi(o,o.next),l=Zi(l,l.next),Or(o,t,e,n,i,r,0),Or(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Yd(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Ku(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(tp(c))}i.sort(Zd);for(let r=0;r<i.length;r++)e=Jd(i[r],e);return e}function Zd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Jd(s,t){let e=$d(s,t);if(!e)return t;let n=tf(e,s);return Zi(n,n.next),Zi(e,e.next)}function $d(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Vs(s,e))return e;do{if(Vs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ju(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);kr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Kd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Kd(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function jd(s,t,e,n){let i=s;do i.z===0&&(i.z=bc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Qd(i)}function Qd(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function bc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function tp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ju(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function mr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&ju(s,t,e,n,i,r,o,a)}function ep(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!np(s,t)&&(kr(s,t)&&kr(t,s)&&ip(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Vs(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vs(s,t){return s.x===t.x&&s.y===t.y}function Qu(s,t,e,n){let i=Bo(Re(s,t,e)),r=Bo(Re(s,t,n)),o=Bo(Re(e,n,s)),a=Bo(Re(e,n,t));return!!(i!==r&&o!==a||i===0&&zo(s,e,t)||r===0&&zo(s,n,t)||o===0&&zo(e,s,n)||a===0&&zo(e,t,n))}function zo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Bo(s){return s>0?1:s<0?-1:0}function np(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Qu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function kr(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function ip(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function tf(s,t){let e=Sc(s.i,s.x,s.y),n=Sc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function su(s,t,e,n){let i=Sc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var wc=class{static triangulate(t,e,n=2){return Vd(t,e,n)}},Gi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];ru(t),ou(n,t);let o=t.length;e.forEach(ru);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ou(n,e[l]);let a=wc.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ru(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ou(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Vr=class s extends ce{constructor(t=new Hs([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:rp,w,y=!1,A,T,C,P;p&&(w=p.getSpacedPoints(h),y=!0,f=!1,A=p.computeFrenetFrames(h,!1),T=new N,C=new N,P=new N),f||(g=0,d=0,m=0,x=0);let b=a.extractPoints(c),S=b.shape,D=b.holes;if(!Gi.isClockWise(S)){S=S.reverse();for(let lt=0,ut=D.length;lt<ut;lt++){let ht=D[lt];Gi.isClockWise(ht)&&(D[lt]=ht.reverse())}}function k(lt){let ht=10000000000000001e-36,ct=lt[0];for(let Mt=1;Mt<=lt.length;Mt++){let yt=Mt%lt.length,R=lt[yt],H=R.x-ct.x,K=R.y-ct.y,_=H*H+K*K,v=Math.max(Math.abs(R.x),Math.abs(R.y),Math.abs(ct.x),Math.abs(ct.y)),L=ht*v*v;if(_<=L){lt.splice(yt,1),Mt--;continue}ct=R}}k(S),D.forEach(k);let X=D.length,G=S;for(let lt=0;lt<X;lt++){let ut=D[lt];S=S.concat(ut)}function Z(lt,ut,ht){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ut,ht)}let U=S.length;function W(lt,ut,ht){let ct,Mt,yt,R=lt.x-ut.x,H=lt.y-ut.y,K=ht.x-lt.x,_=ht.y-lt.y,v=R*R+H*H,L=R*_-H*K;if(Math.abs(L)>Number.EPSILON){let B=Math.sqrt(v),Y=Math.sqrt(K*K+_*_),V=ut.x-H/B,$=ut.y+R/B,j=ht.x-_/Y,ot=ht.y+K/Y,gt=((j-V)*_-(ot-$)*K)/(R*_-H*K);ct=V+R*gt-lt.x,Mt=$+H*gt-lt.y;let st=ct*ct+Mt*Mt;if(st<=2)return new It(ct,Mt);yt=Math.sqrt(st/2)}else{let B=!1;R>Number.EPSILON?K>Number.EPSILON&&(B=!0):R<-Number.EPSILON?K<-Number.EPSILON&&(B=!0):Math.sign(H)===Math.sign(_)&&(B=!0),B?(ct=-H,Mt=R,yt=Math.sqrt(v)):(ct=R,Mt=H,yt=Math.sqrt(v/2))}return new It(ct/yt,Mt/yt)}let nt=[];for(let lt=0,ut=G.length,ht=ut-1,ct=lt+1;lt<ut;lt++,ht++,ct++)ht===ut&&(ht=0),ct===ut&&(ct=0),nt[lt]=W(G[lt],G[ht],G[ct]);let pt=[],St,zt=nt.concat();for(let lt=0,ut=X;lt<ut;lt++){let ht=D[lt];St=[];for(let ct=0,Mt=ht.length,yt=Mt-1,R=ct+1;ct<Mt;ct++,yt++,R++)yt===Mt&&(yt=0),R===Mt&&(R=0),St[ct]=W(ht[ct],ht[yt],ht[R]);pt.push(St),zt=zt.concat(St)}let it;if(g===0)it=Gi.triangulateShape(G,D);else{let lt=[],ut=[];for(let ht=0;ht<g;ht++){let ct=ht/g,Mt=d*Math.cos(ct*Math.PI/2),yt=m*Math.sin(ct*Math.PI/2)+x;for(let R=0,H=G.length;R<H;R++){let K=Z(G[R],nt[R],yt);kt(K.x,K.y,-Mt),ct===0&&lt.push(K)}for(let R=0,H=X;R<H;R++){let K=D[R];St=pt[R];let _=[];for(let v=0,L=K.length;v<L;v++){let B=Z(K[v],St[v],yt);kt(B.x,B.y,-Mt),ct===0&&_.push(B)}ct===0&&ut.push(_)}}it=Gi.triangulateShape(lt,ut)}let _t=it.length,At=m+x;for(let lt=0;lt<U;lt++){let ut=f?Z(S[lt],zt[lt],At):S[lt];y?(C.copy(A.normals[0]).multiplyScalar(ut.x),T.copy(A.binormals[0]).multiplyScalar(ut.y),P.copy(w[0]).add(C).add(T),kt(P.x,P.y,P.z)):kt(ut.x,ut.y,0)}for(let lt=1;lt<=h;lt++)for(let ut=0;ut<U;ut++){let ht=f?Z(S[ut],zt[ut],At):S[ut];y?(C.copy(A.normals[lt]).multiplyScalar(ht.x),T.copy(A.binormals[lt]).multiplyScalar(ht.y),P.copy(w[lt]).add(C).add(T),kt(P.x,P.y,P.z)):kt(ht.x,ht.y,u/h*lt)}for(let lt=g-1;lt>=0;lt--){let ut=lt/g,ht=d*Math.cos(ut*Math.PI/2),ct=m*Math.sin(ut*Math.PI/2)+x;for(let Mt=0,yt=G.length;Mt<yt;Mt++){let R=Z(G[Mt],nt[Mt],ct);kt(R.x,R.y,u+ht)}for(let Mt=0,yt=D.length;Mt<yt;Mt++){let R=D[Mt];St=pt[Mt];for(let H=0,K=R.length;H<K;H++){let _=Z(R[H],St[H],ct);y?kt(_.x,_.y+w[h-1].y,w[h-1].x+ht):kt(_.x,_.y,u+ht)}}}Q(),rt();function Q(){let lt=i.length/3;if(f){let ut=0,ht=U*ut;for(let ct=0;ct<_t;ct++){let Mt=it[ct];Ut(Mt[2]+ht,Mt[1]+ht,Mt[0]+ht)}ut=h+g*2,ht=U*ut;for(let ct=0;ct<_t;ct++){let Mt=it[ct];Ut(Mt[0]+ht,Mt[1]+ht,Mt[2]+ht)}}else{for(let ut=0;ut<_t;ut++){let ht=it[ut];Ut(ht[2],ht[1],ht[0])}for(let ut=0;ut<_t;ut++){let ht=it[ut];Ut(ht[0]+U*h,ht[1]+U*h,ht[2]+U*h)}}n.addGroup(lt,i.length/3-lt,0)}function rt(){let lt=i.length/3,ut=0;wt(G,ut),ut+=G.length;for(let ht=0,ct=D.length;ht<ct;ht++){let Mt=D[ht];wt(Mt,ut),ut+=Mt.length}n.addGroup(lt,i.length/3-lt,1)}function wt(lt,ut){let ht=lt.length;for(;--ht>=0;){let ct=ht,Mt=ht-1;Mt<0&&(Mt=lt.length-1);for(let yt=0,R=h+g*2;yt<R;yt++){let H=U*yt,K=U*(yt+1),_=ut+ct+H,v=ut+Mt+H,L=ut+Mt+K,B=ut+ct+K;ee(_,v,L,B)}}}function kt(lt,ut,ht){l.push(lt),l.push(ut),l.push(ht)}function Ut(lt,ut,ht){le(lt),le(ut),le(ht);let ct=i.length/3,Mt=M.generateTopUV(n,i,ct-3,ct-2,ct-1);I(Mt[0]),I(Mt[1]),I(Mt[2])}function ee(lt,ut,ht,ct){le(lt),le(ut),le(ct),le(ut),le(ht),le(ct);let Mt=i.length/3,yt=M.generateSideWallUV(n,i,Mt-6,Mt-3,Mt-2,Mt-1);I(yt[0]),I(yt[1]),I(yt[3]),I(yt[1]),I(yt[2]),I(yt[3])}function le(lt){i.push(l[lt*3+0]),i.push(l[lt*3+1]),i.push(l[lt*3+2])}function I(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return op(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Mc[i.type]().fromJSON(i)),new s(n,t.options)}},rp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new It(r,o),new It(a,l),new It(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new It(o,1-l),new It(c,1-u),new It(f,1-m),new It(x,1-p)]:[new It(a,1-l),new It(h,1-u),new It(d,1-m),new It(g,1-p)]}};function op(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gr=class s extends ce{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=se(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,f=new It,d=new N,m=new N,x=new N,g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=e;M++){let w=n+M*h*i,y=Math.sin(w),A=Math.cos(w);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*A,o.push(u.x,u.y,u.z),f.x=M/e,f.y=T/(t.length-1),a.push(f.x,f.y);let C=l[3*T+0]*y,P=l[3*T+1],b=l[3*T+0]*A;c.push(C,P,b)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let y=w+M*t.length,A=y,T=y+t.length,C=y+t.length+1,P=y+1;r.push(A,T,P),r.push(C,P,T)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var xn=class s extends ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*f-o;for(let w=0;w<c;w++){let y=w*u-r;m.push(y,-M,0),x.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let w=M+c*p,y=M+c*(p+1),A=M+1+c*(p+1),T=M+1+c*p;d.push(w,y,T),d.push(y,A,T)}this.setIndex(d),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ji=class s extends ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let M=[],w=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let T=A/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+w*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-w),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let w=h[p][M+1],y=h[p][M],A=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&d.push(w,y,T),(p!==n-1||l<Math.PI)&&d.push(y,A,T)}this.setIndex(d),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class s extends ce{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,M=(i+1)*d+m;o.push(x,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wi=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xr=class extends wi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ie=class extends Nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ei=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oa=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ap(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var $i=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},aa=class extends $i{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case gc:r=t,a=2*e-n;break;case xc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:o=t,l=2*n-e;break;case xc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,w=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[c+A]+w*o[l+A]+y*o[u+A];return r}},la=class extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ca=class extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oo(e,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oo(t.times,Array),values:Oo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&ap(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Wo;var Ti=class extends vn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=vr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};ha.prototype.ValueTypeName="color";var ua=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};ua.prototype.ValueTypeName="number";var fa=class extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends vn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=vr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};da.prototype.ValueTypeName="vector";var pa=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ef=new pa,ma=class{constructor(t){this.manager=t!==void 0?t:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Yr=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pc=new ue,au=new N,lu=new N,ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ec=class extends ga{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Mr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Zr=class extends Gs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ec}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ki=class extends Rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends ga{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Tc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ri=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xa=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Yc="\\[\\]\\.:\\/",lp=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",cp="[^"+Yc.replace("\\.","")+"]",hp=/((?:WC+[\/:])*)/.source.replace("WC",Zc),up=/(WCOD+)?/.source.replace("WCOD",cp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),pp=new RegExp("^"+hp+up+fp+dp+"$"),mp=["material","materials","bones","map"],Ac=class{constructor(t,e,n){let i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lp,"")}static parseTrackName(t){let e=pp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Ac;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);function Jc(s,t,e,n){let i=gp(n);switch(e){case Bc:return s*t;case Ua:return s*t/i.components*i.byteLength;case Na:return s*t/i.components*i.byteLength;case kc:return s*t*2/i.components*i.byteLength;case Fa:return s*t*2/i.components*i.byteLength;case Oc:return s*t*3/i.components*i.byteLength;case Je:return s*t*4/i.components*i.byteLength;case za:return s*t*4/i.components*i.byteLength;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Ha:return Math.max(s,16)*Math.max(t,8)/4;case Ba:case ka:return Math.max(s,8)*Math.max(t,8)/2;case Va:case Ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rl:case ol:case al:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ll:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gp(s){switch(s){case zn:case Uc:return{byteLength:1,components:1};case Ws:case Nc:case Bn:return{byteLength:2,components:1};case Da:case La:return{byteLength:2,components:4};case Ci:case Pa:case yn:return{byteLength:4,components:1};case Fc:case zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Tf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vp(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,xm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:Mp,alphamap_pars_fragment:bp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:Ep,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Ip,bsdfs:Pp,iridescence_fragment:Dp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:zp,color_fragment:Bp,color_pars_fragment:Op,color_pars_vertex:kp,color_vertex:Hp,common:Vp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Zp,colorspace_fragment:Jp,colorspace_pars_fragment:$p,envmap_fragment:Kp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:am,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:_m,lights_fragment_end:ym,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:wm,map_fragment:Em,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Pm,morphcolor_vertex:Dm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Um,morphtarget_vertex:Nm,normal_fragment_begin:Fm,normal_fragment_maps:zm,normal_pars_fragment:Bm,normal_pars_vertex:Om,normal_vertex:km,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:$m,dithering_pars_fragment:Km,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:f0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:v0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:S0,depth_vert:w0,depth_frag:E0,distanceRGBA_vert:T0,distanceRGBA_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:I0,linedashed_frag:P0,meshbasic_vert:D0,meshbasic_frag:L0,meshlambert_vert:U0,meshlambert_frag:N0,meshmatcap_vert:F0,meshmatcap_frag:z0,meshnormal_vert:B0,meshnormal_frag:O0,meshphong_vert:k0,meshphong_frag:H0,meshphysical_vert:V0,meshphysical_frag:G0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:Z0,shadow_frag:J0,sprite_vert:$0,sprite_frag:K0},Dt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},$n={basic:{uniforms:$e([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:$e([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new jt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:$e([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:$e([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:$e([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new jt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:$e([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:$e([Dt.points,Dt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:$e([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:$e([Dt.common,Dt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:$e([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:$e([Dt.sprite,Dt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:$e([Dt.common,Dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:$e([Dt.lights,Dt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};$n.physical={uniforms:$e([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var dl={r:0,b:0,g:0},es=new rn,j0=new ue;function Q0(s,t,e,n,i,r,o){let a=new jt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function x(w){let y=!1,A=m(w);A===null?p(a,l):A&&A.isColor&&(p(A,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(w,y){let A=m(y);A&&(A.isCubeTexture||A.mapping===$r)?(h===void 0&&(h=new oe(new Ze(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ts($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),es.copy(y.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(es)),h.material.toneMapped=he.getTransfer(A.colorSpace)!==me,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new oe(new xn(2,2),new Ne({name:"BackgroundMaterial",uniforms:ts($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(A.colorSpace)!==me,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,y){w.getRGB(dl,Xc(s)),n.buffers.color.setClear(dl.r,dl.g,dl.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:g,dispose:M}}function tg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(S,D,z,k,X){let G=!1,Z=u(k,z,D);r!==Z&&(r=Z,c(r.object)),G=d(S,k,z,X),G&&m(S,k,z,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(S,D,z,k),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,D,z){let k=z.wireframe===!0,X=n[S.id];X===void 0&&(X={},n[S.id]=X);let G=X[D.id];G===void 0&&(G={},X[D.id]=G);let Z=G[k];return Z===void 0&&(Z=f(l()),G[k]=Z),Z}function f(S){let D=[],z=[],k=[];for(let X=0;X<e;X++)D[X]=0,z[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,D,z,k){let X=r.attributes,G=D.attributes,Z=0,U=z.getAttributes();for(let W in U)if(U[W].location>=0){let pt=X[W],St=G[W];if(St===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),pt===void 0||pt.attribute!==St||St&&pt.data!==St.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function m(S,D,z,k){let X={},G=D.attributes,Z=0,U=z.getAttributes();for(let W in U)if(U[W].location>=0){let pt=G[W];pt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor));let St={};St.attribute=pt,pt&&pt.data&&(St.data=pt.data),X[W]=St,Z++}r.attributes=X,r.attributesNum=Z,r.index=k}function x(){let S=r.newAttributes;for(let D=0,z=S.length;D<z;D++)S[D]=0}function g(S){p(S,0)}function p(S,D){let z=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;z[S]=1,k[S]===0&&(s.enableVertexAttribArray(S),k[S]=1),X[S]!==D&&(s.vertexAttribDivisor(S,D),X[S]=D)}function M(){let S=r.newAttributes,D=r.enabledAttributes;for(let z=0,k=D.length;z<k;z++)D[z]!==S[z]&&(s.disableVertexAttribArray(z),D[z]=0)}function w(S,D,z,k,X,G,Z){Z===!0?s.vertexAttribIPointer(S,D,z,X,G):s.vertexAttribPointer(S,D,z,k,X,G)}function y(S,D,z,k){x();let X=k.attributes,G=z.getAttributes(),Z=D.defaultAttributeValues;for(let U in G){let W=G[U];if(W.location>=0){let nt=X[U];if(nt===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){let pt=nt.normalized,St=nt.itemSize,zt=t.get(nt);if(zt===void 0)continue;let it=zt.buffer,_t=zt.type,At=zt.bytesPerElement,Q=_t===s.INT||_t===s.UNSIGNED_INT||nt.gpuType===Pa;if(nt.isInterleavedBufferAttribute){let rt=nt.data,wt=rt.stride,kt=nt.offset;if(rt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<W.locationSize;Ut++)p(W.location+Ut,rt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)g(W.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,it);for(let Ut=0;Ut<W.locationSize;Ut++)w(W.location+Ut,St/W.locationSize,_t,pt,wt*At,(kt+St/W.locationSize*Ut)*At,Q)}else{if(nt.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)p(W.location+rt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let rt=0;rt<W.locationSize;rt++)g(W.location+rt);s.bindBuffer(s.ARRAY_BUFFER,it);for(let rt=0;rt<W.locationSize;rt++)w(W.location+rt,St/W.locationSize,_t,pt,St*At,St/W.locationSize*rt*At,Q)}}else if(Z!==void 0){let pt=Z[U];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(W.location,pt);break;case 3:s.vertexAttrib3fv(W.location,pt);break;case 4:s.vertexAttrib4fv(W.location,pt);break;default:s.vertexAttrib1fv(W.location,pt)}}}}M()}function A(){P();for(let S in n){let D=n[S];for(let z in D){let k=D[z];for(let X in k)h(k[X].object),delete k[X];delete D[z]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let z in D){let k=D[z];for(let X in k)h(k[X].object),delete k[X];delete D[z]}delete n[S.id]}function C(S){for(let D in n){let z=n[D];if(z[S.id]===void 0)continue;let k=z[S.id];for(let X in k)h(k[X].object),delete k[X];delete z[S.id]}}function P(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function eg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ng(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Je&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==zn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yn&&!P)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:A,maxSamples:T}}function ig(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Wn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,w=M*4,y=p.clippingState||null;l.value=y,y=h(m,f,w,d);for(let A=0;A!==w;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,y=d;w!==x;++w,y+=4)o.copy(u[w]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function sg(s){let t=new WeakMap;function e(o,a){return a===Ra?o.mapping=ji:a===Ca&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ra||a===Ca)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Jo(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $s=4,nf=[.125,.215,.35,.446,.526,.582],ss=20,$c=new Ki,sf=new jt,Kc=null,jc=0,Qc=0,th=!1,is=(1+Math.sqrt(5))/2,Js=1/is,rf=[new N(-is,Js,0),new N(is,Js,0),new N(-Js,0,is),new N(Js,0,is),new N(0,is,-Js),new N(0,is,Js),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],rg=new N,js=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=rg}=r;Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kc,jc,Qc),this._renderer.xr.enabled=th,t.scissorTest=!1,pl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Bn,format:Je,colorSpace:qi,depthBuffer:!1},i=of(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(r)),this._blurMaterial=ag(r,t,e)}return i}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,$c)}_sceneToCubeUV(t,e,n,i,r){let l=new ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(sf),u.toneMapping=Fn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new on({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new oe(new Ze,x),p=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(sf),p=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):y===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let A=this._cubeSize;pl(i,y*A,w>2?A:0,A,A),u.setRenderTarget(i),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ji||t.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;pl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,$c)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rf[(i-r-1)%rf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ss-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);let p=[],M=0;for(let C=0;C<ss;++C){let P=C/x,b=Math.exp(-P*P/2);p.push(b),C===0?M+=b:C<g&&(M+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=m,f.mipInt.value=w-n;let y=this._sizeLods[i],A=3*y*(i>w-$s?i-w+$s:0),T=4*(this._cubeSize-y);pl(e,A,T,3*y,2*y),l.setRenderTarget(e),l.render(u,$c)}};function og(s){let t=[],e=[],n=[],i=s,r=s-$s+1+nf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-$s?l=nf[o-s+$s-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),w=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,P=T>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];M.set(b,x*m*T),w.set(f,g*m*T);let S=[T,T,T,T,T,T];y.set(S,p*m*T)}let A=new ce;A.setAttribute("position",new $t(M,x)),A.setAttribute("uv",new $t(w,g)),A.setAttribute("faceIndex",new $t(y,p)),t.push(A),i>$s&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function of(s,t,e){let n=new sn(s,t,e);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ag(s,t,e){let n=new Float32Array(ss),i=new N(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hh(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function af(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function lf(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function lg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ra||l===Ca,h=l===ji||l===Qi;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new js(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new js(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function cg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hg(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let w=0,y=M.length;w<y;w+=3){let A=M[w+0],T=M[w+1],C=M[w+2];f.push(A,T,T,C,C,A)}}else if(m!==void 0){let M=m.array;x=m.version;for(let w=0,y=M.length/3-1;w<y;w+=3){let A=w+0,T=w+1,C=w+2;f.push(A,T,T,C,C,A)}}else return;let g=new(Wc(f)?Ar:Tr)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ug(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function dg(s,t,e){let n=new WeakMap,i=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let y=a.attributes.position.count*w,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*A*4*u),C=new Sr(T,y,A,u);C.type=yn,C.needsUpdate=!0;let P=w*4;for(let S=0;S<u;S++){let D=g[S],z=p[S],k=M[S],X=y*A*4*S;for(let G=0;G<D.count;G++){let Z=G*P;d===!0&&(i.fromBufferAttribute(D,G),T[X+Z+0]=i.x,T[X+Z+1]=i.y,T[X+Z+2]=i.z,T[X+Z+3]=0),m===!0&&(i.fromBufferAttribute(z,G),T[X+Z+4]=i.x,T[X+Z+5]=i.y,T[X+Z+6]=i.z,T[X+Z+7]=0),x===!0&&(i.fromBufferAttribute(k,G),T[X+Z+8]=i.x,T[X+Z+9]=i.y,T[X+Z+10]=i.z,T[X+Z+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new It(y,A)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function pg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Af=new We,cf=new Pr(1,1),Rf=new Sr,Cf=new Yo,If=new Cr,hf=[],uf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function Qs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=hf[i];if(r===void 0&&(r=new Float32Array(i),hf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function xl(s,t){let e=uf[t];e===void 0&&(e=new Int32Array(t),uf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function mg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function _g(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;pf.set(n),s.uniformMatrix2fv(this.addr,!1,pf),Oe(e,n)}}function yg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;df.set(n),s.uniformMatrix3fv(this.addr,!1,df),Oe(e,n)}}function Mg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;ff.set(n),s.uniformMatrix4fv(this.addr,!1,ff),Oe(e,n)}}function bg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function Tg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function Ig(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(cf.compareFunction=Hc,r=cf):r=Af,e.setTexture2D(t||r,i)}function Pg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Cf,i)}function Dg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||If,i)}function Lg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Rf,i)}function Ug(s){switch(s){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return vg;case 35674:return _g;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return bg;case 35667:case 35671:return Sg;case 35668:case 35672:return wg;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(s,t){s.uniform1fv(this.addr,t)}function Fg(s,t){let e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function zg(s,t){let e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Bg(s,t){let e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Og(s,t){let e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function kg(s,t){let e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Hg(s,t){let e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Vg(s,t){s.uniform1iv(this.addr,t)}function Gg(s,t){s.uniform2iv(this.addr,t)}function Wg(s,t){s.uniform3iv(this.addr,t)}function Xg(s,t){s.uniform4iv(this.addr,t)}function qg(s,t){s.uniform1uiv(this.addr,t)}function Yg(s,t){s.uniform2uiv(this.addr,t)}function Zg(s,t){s.uniform3uiv(this.addr,t)}function Jg(s,t){s.uniform4uiv(this.addr,t)}function $g(s,t,e){let n=this.cache,i=t.length,r=xl(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Af,r[o])}function Kg(s,t,e){let n=this.cache,i=t.length,r=xl(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Cf,r[o])}function jg(s,t,e){let n=this.cache,i=t.length,r=xl(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||If,r[o])}function Qg(s,t,e){let n=this.cache,i=t.length,r=xl(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Rf,r[o])}function tx(s){switch(s){case 5126:return Ng;case 35664:return Fg;case 35665:return zg;case 35666:return Bg;case 35674:return Og;case 35675:return kg;case 35676:return Hg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}var nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}},ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tx(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function mf(s,t){s.seq.push(t),s.map[t.id]=t}function ex(s,t,e){let n=s.name,i=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),o=eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){mf(e,c===void 0?new nh(a,s,t):new ih(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new sh(a),mf(e,u)),e=u}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ex(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function gf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var nx=37297,ix=0;function sx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xf=new ie;function rx(s){he._getMatrix(xf,he.workingColorSpace,s);let t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case _r:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+sx(s.getShaderSource(t),a)}else return r}function ox(s,t){let e=rx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ax(s,t){let e;switch(t){case Pu:e="Linear";break;case Du:e="Reinhard";break;case Lu:e="Cineon";break;case Uu:e="ACESFilmic";break;case Fu:e="AgX";break;case Aa:e="Neutral";break;case Nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new N;function lx(){he.getLuminanceCoefficients(ml);let s=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function hx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ux(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function no(s){return s!==""}function _f(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(s){return s.replace(fx,px)}var dx=new Map;function px(s,t){let e=re[t];if(e===void 0){let n=dx.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rh(e)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(s){return s.replace(mx,gx)}function gx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===va?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function vx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case $r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _x(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Qi&&(t="ENVMAP_MODE_REFRACTION"),t}function yx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ta:t="ENVMAP_BLENDING_MULTIPLY";break;case Cu:t="ENVMAP_BLENDING_MIX";break;case Iu:t="ENVMAP_BLENDING_ADD";break}return t}function Mx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=xx(e),c=vx(e),h=_x(e),u=yx(e),f=Mx(e),d=cx(e),m=hx(r),x=i.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),p.length>0&&(p+=`
`)):(g=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?re.tonemapping_pars_fragment:"",e.toneMapping!==Fn?ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,ox("linearToOutputTexel",e.outputColorSpace),lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=rh(o),o=_f(o,e),o=yf(o,e),a=rh(a),a=_f(a,e),a=yf(a,e),o=Mf(o),a=Mf(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=M+g+o,y=M+p+a,A=gf(i,i.VERTEX_SHADER,w),T=gf(i,i.FRAGMENT_SHADER,y);i.attachShader(x,A),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(D){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(A)||"",X=i.getShaderInfoLog(T)||"",G=z.trim(),Z=k.trim(),U=X.trim(),W=!0,nt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,T);else{let pt=vf(i,A,"vertex"),St=vf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+pt+`
`+St)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(Z===""||U==="")&&(nt=!1);nt&&(D.diagnostics={runnable:W,programLog:G,vertexShader:{log:Z,prefix:g},fragmentShader:{log:U,prefix:p}})}i.deleteShader(A),i.deleteShader(T),P=new Ks(i,x),b=ux(i,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,nx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var Sx=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ah(t),e.set(t,n)),n}},ah=class{constructor(t){this.id=Sx++,this.code=t,this.usedTimes=0}};function wx(s,t,e,n,i,r,o){let a=new wr,l=new oh,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,D,z,k){let X=z.fog,G=k.geometry,Z=b.isMeshStandardMaterial?z.environment:null,U=(b.isMeshStandardMaterial?e:t).get(b.envMap||Z),W=U&&U.mapping===$r?U.image.height:null,nt=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let pt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,St=pt!==void 0?pt.length:0,zt=0;G.morphAttributes.position!==void 0&&(zt=1),G.morphAttributes.normal!==void 0&&(zt=2),G.morphAttributes.color!==void 0&&(zt=3);let it,_t,At,Q;if(nt){let ne=$n[nt];it=ne.vertexShader,_t=ne.fragmentShader}else it=b.vertexShader,_t=b.fragmentShader,l.update(b),At=l.getVertexShaderID(b),Q=l.getFragmentShaderID(b);let rt=s.getRenderTarget(),wt=s.state.buffers.depth.getReversed(),kt=k.isInstancedMesh===!0,Ut=k.isBatchedMesh===!0,ee=!!b.map,le=!!b.matcap,I=!!U,lt=!!b.aoMap,ut=!!b.lightMap,ht=!!b.bumpMap,ct=!!b.normalMap,Mt=!!b.displacementMap,yt=!!b.emissiveMap,R=!!b.metalnessMap,H=!!b.roughnessMap,K=b.anisotropy>0,_=b.clearcoat>0,v=b.dispersion>0,L=b.iridescence>0,B=b.sheen>0,Y=b.transmission>0,V=K&&!!b.anisotropyMap,$=_&&!!b.clearcoatMap,j=_&&!!b.clearcoatNormalMap,ot=_&&!!b.clearcoatRoughnessMap,gt=L&&!!b.iridescenceMap,st=L&&!!b.iridescenceThicknessMap,dt=B&&!!b.sheenColorMap,vt=B&&!!b.sheenRoughnessMap,Rt=!!b.specularMap,mt=!!b.specularColorMap,Pt=!!b.specularIntensityMap,F=Y&&!!b.transmissionMap,ft=Y&&!!b.thicknessMap,Et=!!b.gradientMap,Ft=!!b.alphaMap,xt=b.alphaTest>0,at=!!b.alphaHash,Ot=!!b.extensions,Zt=Fn;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Zt=s.toneMapping);let Gt={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:it,fragmentShader:_t,defines:b.defines,customVertexShaderID:At,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&k._colorsTexture!==null,instancing:kt,instancingColor:kt&&k.instanceColor!==null,instancingMorph:kt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:qi,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:le,envMap:I,envMapMode:I&&U.mapping,envMapCubeUVHeight:W,aoMap:lt,lightMap:ut,bumpMap:ht,normalMap:ct,displacementMap:f&&Mt,emissiveMap:yt,normalMapObjectSpace:ct&&b.normalMapType===Ou,normalMapTangentSpace:ct&&b.normalMapType===fl,metalnessMap:R,roughnessMap:H,anisotropy:K,anisotropyMap:V,clearcoat:_,clearcoatMap:$,clearcoatNormalMap:j,clearcoatRoughnessMap:ot,dispersion:v,iridescence:L,iridescenceMap:gt,iridescenceThicknessMap:st,sheen:B,sheenColorMap:dt,sheenRoughnessMap:vt,specularMap:Rt,specularColorMap:mt,specularIntensityMap:Pt,transmission:Y,transmissionMap:F,thicknessMap:ft,gradientMap:Et,opaque:b.transparent===!1&&b.blending===Wi&&b.alphaToCoverage===!1,alphaMap:Ft,alphaTest:xt,alphaHash:at,combine:b.combine,mapUv:ee&&x(b.map.channel),aoMapUv:lt&&x(b.aoMap.channel),lightMapUv:ut&&x(b.lightMap.channel),bumpMapUv:ht&&x(b.bumpMap.channel),normalMapUv:ct&&x(b.normalMap.channel),displacementMapUv:Mt&&x(b.displacementMap.channel),emissiveMapUv:yt&&x(b.emissiveMap.channel),metalnessMapUv:R&&x(b.metalnessMap.channel),roughnessMapUv:H&&x(b.roughnessMap.channel),anisotropyMapUv:V&&x(b.anisotropyMap.channel),clearcoatMapUv:$&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:j&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(b.sheenRoughnessMap.channel),specularMapUv:Rt&&x(b.specularMap.channel),specularColorMapUv:mt&&x(b.specularColorMap.channel),specularIntensityMapUv:Pt&&x(b.specularIntensityMap.channel),transmissionMapUv:F&&x(b.transmissionMap.channel),thicknessMapUv:ft&&x(b.thicknessMap.channel),alphaMapUv:Ft&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ct||K),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(ee||Ft),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Zt,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&he.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&he.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Me,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(S,b),w(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function w(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=m[b.type],D;if(S){let z=$n[S];D=$u.clone(z.uniforms)}else D=b.uniforms;return D}function A(b,S){let D;for(let z=0,k=h.length;z<k;z++){let X=h[z];if(X.cacheKey===S){D=X,++D.usedTimes;break}}return D===void 0&&(D=new bx(s,S,b,r),h.push(D)),D}function T(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function Ex(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Tx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Sf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Tx),n.length>1&&n.sort(f||Sf),i.length>1&&i.sort(f||Sf)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Ax(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new wf,s.set(n,[o])):i>=r.length?(o=new wf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Rx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new jt};break;case"SpotLight":e={position:new N,direction:new N,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Cx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ix=0;function Px(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Dx(s){let t=new Rx,e=Cx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new ue,o=new ue;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,w=0,y=0,A=0,T=0,C=0;c.sort(Px);for(let b=0,S=c.length;b<S;b++){let D=c[b],z=D.color,k=D.intensity,X=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],k);C++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let U=D.shadow,W=e.get(D);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=D.shadow.matrix,M++}n.directional[d]=Z,d++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(z).multiplyScalar(k),Z.distance=X,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[x]=Z;let U=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,U.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=U.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=G,y++}x++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(z).multiplyScalar(k),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=Z,g++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let U=D.shadow,W=e.get(D);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,W.shadowCameraNear=U.camera.near,W.shadowCameraFar=U.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=Z,m++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(k),Z.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[p]=Z,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==w||P.numSpotShadows!==y||P.numSpotMaps!==A||P.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=w,P.numSpotShadows=y,P.numSpotMaps=A,P.numLightProbes=C,n.version=Ix++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let w=c[p];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(w.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Ef(s){let t=new Dx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Ef(s),t.set(i,[a])):r>=o.length?(a=new Ef(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`;function Fx(s,t,e){let n=new Fs,i=new It,r=new It,o=new ye,a=new Ei({depthPacking:Ys}),l=new oa,c={},h=e.maxTextureSize,u={[oi]:Xe,[Xe]:oi,[Me]:Me},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let p=this.type;this.render=function(T,C,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=s.getRenderTarget(),S=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ci),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=p!==Jn&&this.type===Jn,X=p===Jn&&this.type!==Jn;for(let G=0,Z=T.length;G<Z;G++){let U=T[G],W=U.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let nt=W.getFrameExtents();if(i.multiply(nt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,W.mapSize.y=r.y)),W.map===null||k===!0||X===!0){let St=this.type!==Jn?{minFilter:nn,magFilter:nn}:{};W.map!==null&&W.map.dispose(),W.map=new sn(i.x,i.y,St),W.map.texture.name=U.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let pt=W.getViewportCount();for(let St=0;St<pt;St++){let zt=W.getViewport(St);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),z.viewport(o),W.updateMatrices(U,St),n=W.getFrustum(),y(C,P,W.camera,U,this.type)}W.isPointLightShadow!==!0&&this.type===Jn&&M(W,P),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,S,D)};function M(T,C){let P=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new sn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,P,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,P,d,x,null)}function w(T,C,P,b){let S=null,D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let z=S.uuid,k=C.uuid,X=c[z];X===void 0&&(X={},c[z]=X);let G=X[k];G===void 0&&(G=S.clone(),X[k]=G,C.addEventListener("dispose",A)),S=G}if(S.visible=C.visible,S.wireframe=C.wireframe,b===Jn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=s.properties.get(S);z.light=P}return S}function y(T,C,P,b,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let k=t.update(T),X=T.material;if(Array.isArray(X)){let G=k.groups;for(let Z=0,U=G.length;Z<U;Z++){let W=G[Z],nt=X[W.materialIndex];if(nt&&nt.visible){let pt=w(T,nt,b,S);T.onBeforeShadow(s,T,C,P,k,pt,W),s.renderBufferDirect(P,null,k,pt,T,W),T.onAfterShadow(s,T,C,P,k,pt,W)}}}else if(X.visible){let G=w(T,X,b,S);T.onBeforeShadow(s,T,C,P,k,G,null),s.renderBufferDirect(P,null,k,G,T,null),T.onAfterShadow(s,T,C,P,k,G,null)}}let z=T.children;for(let k=0,X=z.length;k<X;k++)y(z[k],C,P,b,S)}function A(T){T.target.removeEventListener("dispose",A);for(let P in c){let b=c[P],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var zx={[_a]:ya,[Ma]:wa,[ba]:Ea,[Xi]:Sa,[ya]:_a,[wa]:Ma,[Ea]:ba,[Sa]:Xi};function Bx(s,t){function e(){let F=!1,ft=new ye,Et=null,Ft=new ye(0,0,0,0);return{setMask:function(xt){Et!==xt&&!F&&(s.colorMask(xt,xt,xt,xt),Et=xt)},setLocked:function(xt){F=xt},setClear:function(xt,at,Ot,Zt,Gt){Gt===!0&&(xt*=Zt,at*=Zt,Ot*=Zt),ft.set(xt,at,Ot,Zt),Ft.equals(ft)===!1&&(s.clearColor(xt,at,Ot,Zt),Ft.copy(ft))},reset:function(){F=!1,Et=null,Ft.set(-1,0,0,0)}}}function n(){let F=!1,ft=!1,Et=null,Ft=null,xt=null;return{setReversed:function(at){if(ft!==at){let Ot=t.get("EXT_clip_control");at?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),ft=at;let Zt=xt;xt=null,this.setClear(Zt)}},getReversed:function(){return ft},setTest:function(at){at?rt(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(at){Et!==at&&!F&&(s.depthMask(at),Et=at)},setFunc:function(at){if(ft&&(at=zx[at]),Ft!==at){switch(at){case _a:s.depthFunc(s.NEVER);break;case ya:s.depthFunc(s.ALWAYS);break;case Ma:s.depthFunc(s.LESS);break;case Xi:s.depthFunc(s.LEQUAL);break;case ba:s.depthFunc(s.EQUAL);break;case Sa:s.depthFunc(s.GEQUAL);break;case wa:s.depthFunc(s.GREATER);break;case Ea:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ft=at}},setLocked:function(at){F=at},setClear:function(at){xt!==at&&(ft&&(at=1-at),s.clearDepth(at),xt=at)},reset:function(){F=!1,Et=null,Ft=null,xt=null,ft=!1}}}function i(){let F=!1,ft=null,Et=null,Ft=null,xt=null,at=null,Ot=null,Zt=null,Gt=null;return{setTest:function(ne){F||(ne?rt(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(ne){ft!==ne&&!F&&(s.stencilMask(ne),ft=ne)},setFunc:function(ne,Ge,ke){(Et!==ne||Ft!==Ge||xt!==ke)&&(s.stencilFunc(ne,Ge,ke),Et=ne,Ft=Ge,xt=ke)},setOp:function(ne,Ge,ke){(at!==ne||Ot!==Ge||Zt!==ke)&&(s.stencilOp(ne,Ge,ke),at=ne,Ot=Ge,Zt=ke)},setLocked:function(ne){F=ne},setClear:function(ne){Gt!==ne&&(s.clearStencil(ne),Gt=ne)},reset:function(){F=!1,ft=null,Et=null,Ft=null,xt=null,at=null,Ot=null,Zt=null,Gt=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,w=null,y=null,A=null,T=null,C=new jt(0,0,0),P=0,b=!1,S=null,D=null,z=null,k=null,X=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,U=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=U>=1):W.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=U>=2);let nt=null,pt={},St=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),it=new ye().fromArray(St),_t=new ye().fromArray(zt);function At(F,ft,Et,Ft){let xt=new Uint8Array(4),at=s.createTexture();s.bindTexture(F,at),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<Et;Ot++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,Ft,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(ft+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return at}let Q={};Q[s.TEXTURE_2D]=At(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=At(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=At(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=At(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),o.setFunc(Xi),ht(!1),ct(Rc),rt(s.CULL_FACE),lt(ci);function rt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function wt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function kt(F,ft){return u[F]!==ft?(s.bindFramebuffer(F,ft),u[F]=ft,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ft),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ut(F,ft){let Et=d,Ft=!1;if(F){Et=f.get(ft),Et===void 0&&(Et=[],f.set(ft,Et));let xt=F.textures;if(Et.length!==xt.length||Et[0]!==s.COLOR_ATTACHMENT0){for(let at=0,Ot=xt.length;at<Ot;at++)Et[at]=s.COLOR_ATTACHMENT0+at;Et.length=xt.length,Ft=!0}}else Et[0]!==s.BACK&&(Et[0]=s.BACK,Ft=!0);Ft&&s.drawBuffers(Et)}function ee(F){return m!==F?(s.useProgram(F),m=F,!0):!1}let le={[bi]:s.FUNC_ADD,[fu]:s.FUNC_SUBTRACT,[du]:s.FUNC_REVERSE_SUBTRACT};le[pu]=s.MIN,le[mu]=s.MAX;let I={[gu]:s.ZERO,[xu]:s.ONE,[vu]:s.SRC_COLOR,[Ho]:s.SRC_ALPHA,[wu]:s.SRC_ALPHA_SATURATE,[bu]:s.DST_COLOR,[yu]:s.DST_ALPHA,[_u]:s.ONE_MINUS_SRC_COLOR,[Vo]:s.ONE_MINUS_SRC_ALPHA,[Su]:s.ONE_MINUS_DST_COLOR,[Mu]:s.ONE_MINUS_DST_ALPHA,[Eu]:s.CONSTANT_COLOR,[Tu]:s.ONE_MINUS_CONSTANT_COLOR,[Au]:s.CONSTANT_ALPHA,[Ru]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(F,ft,Et,Ft,xt,at,Ot,Zt,Gt,ne){if(F===ci){x===!0&&(wt(s.BLEND),x=!1);return}if(x===!1&&(rt(s.BLEND),x=!0),F!==uu){if(F!==g||ne!==b){if((p!==bi||y!==bi)&&(s.blendEquation(s.FUNC_ADD),p=bi,y=bi),ne)switch(F){case Wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ic:s.blendFunc(s.ONE,s.ONE);break;case Pc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ic:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Pc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,w=null,A=null,T=null,C.set(0,0,0),P=0,g=F,b=ne}return}xt=xt||ft,at=at||Et,Ot=Ot||Ft,(ft!==p||xt!==y)&&(s.blendEquationSeparate(le[ft],le[xt]),p=ft,y=xt),(Et!==M||Ft!==w||at!==A||Ot!==T)&&(s.blendFuncSeparate(I[Et],I[Ft],I[at],I[Ot]),M=Et,w=Ft,A=at,T=Ot),(Zt.equals(C)===!1||Gt!==P)&&(s.blendColor(Zt.r,Zt.g,Zt.b,Gt),C.copy(Zt),P=Gt),g=F,b=!1}function ut(F,ft){F.side===Me?wt(s.CULL_FACE):rt(s.CULL_FACE);let Et=F.side===Xe;ft&&(Et=!Et),ht(Et),F.blending===Wi&&F.transparent===!1?lt(ci):lt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ft=F.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),yt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(F){S!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),S=F)}function ct(F){F!==cu?(rt(s.CULL_FACE),F!==D&&(F===Rc?s.cullFace(s.BACK):F===hu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),D=F}function Mt(F){F!==z&&(Z&&s.lineWidth(F),z=F)}function yt(F,ft,Et){F?(rt(s.POLYGON_OFFSET_FILL),(k!==ft||X!==Et)&&(s.polygonOffset(ft,Et),k=ft,X=Et)):wt(s.POLYGON_OFFSET_FILL)}function R(F){F?rt(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function H(F){F===void 0&&(F=s.TEXTURE0+G-1),nt!==F&&(s.activeTexture(F),nt=F)}function K(F,ft,Et){Et===void 0&&(nt===null?Et=s.TEXTURE0+G-1:Et=nt);let Ft=pt[Et];Ft===void 0&&(Ft={type:void 0,texture:void 0},pt[Et]=Ft),(Ft.type!==F||Ft.texture!==ft)&&(nt!==Et&&(s.activeTexture(Et),nt=Et),s.bindTexture(F,ft||Q[F]),Ft.type=F,Ft.texture=ft)}function _(){let F=pt[nt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(F){it.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),it.copy(F))}function vt(F){_t.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),_t.copy(F))}function Rt(F,ft){let Et=c.get(ft);Et===void 0&&(Et=new WeakMap,c.set(ft,Et));let Ft=Et.get(F);Ft===void 0&&(Ft=s.getUniformBlockIndex(ft,F.name),Et.set(F,Ft))}function mt(F,ft){let Ft=c.get(ft).get(F);l.get(ft)!==Ft&&(s.uniformBlockBinding(ft,Ft,F.__bindingPointIndex),l.set(ft,Ft))}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,pt={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,w=null,y=null,A=null,T=null,C=new jt(0,0,0),P=0,b=!1,S=null,D=null,z=null,k=null,X=null,it.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:wt,bindFramebuffer:kt,drawBuffers:Ut,useProgram:ee,setBlending:lt,setMaterial:ut,setFlipSided:ht,setCullFace:ct,setLineWidth:Mt,setPolygonOffset:yt,setScissorTest:R,activeTexture:H,bindTexture:K,unbindTexture:_,compressedTexImage2D:v,compressedTexImage3D:L,texImage2D:gt,texImage3D:st,updateUBOMapping:Rt,uniformBlockBinding:mt,texStorage2D:j,texStorage3D:ot,texSubImage2D:B,texSubImage3D:Y,compressedTexSubImage2D:V,compressedTexSubImage3D:$,scissor:dt,viewport:vt,reset:Pt}}function Ox(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(_,v){return d?new OffscreenCanvas(_,v):br("canvas")}function x(_,v,L){let B=1,Y=K(_);if((Y.width>L||Y.height>L)&&(B=L/Math.max(Y.width,Y.height)),B<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let V=Math.floor(B*Y.width),$=Math.floor(B*Y.height);u===void 0&&(u=m(V,$));let j=v?m(V,$):u;return j.width=V,j.height=$,j.getContext("2d").drawImage(_,0,0,V,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+V+"x"+$+")."),j}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),_;return _}function g(_){return _.generateMipmaps}function p(_){s.generateMipmap(_)}function M(_){return _.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?s.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(_,v,L,B,Y=!1){if(_!==null){if(s[_]!==void 0)return s[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let V=v;if(v===s.RED&&(L===s.FLOAT&&(V=s.R32F),L===s.HALF_FLOAT&&(V=s.R16F),L===s.UNSIGNED_BYTE&&(V=s.R8)),v===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(V=s.R8UI),L===s.UNSIGNED_SHORT&&(V=s.R16UI),L===s.UNSIGNED_INT&&(V=s.R32UI),L===s.BYTE&&(V=s.R8I),L===s.SHORT&&(V=s.R16I),L===s.INT&&(V=s.R32I)),v===s.RG&&(L===s.FLOAT&&(V=s.RG32F),L===s.HALF_FLOAT&&(V=s.RG16F),L===s.UNSIGNED_BYTE&&(V=s.RG8)),v===s.RG_INTEGER&&(L===s.UNSIGNED_BYTE&&(V=s.RG8UI),L===s.UNSIGNED_SHORT&&(V=s.RG16UI),L===s.UNSIGNED_INT&&(V=s.RG32UI),L===s.BYTE&&(V=s.RG8I),L===s.SHORT&&(V=s.RG16I),L===s.INT&&(V=s.RG32I)),v===s.RGB_INTEGER&&(L===s.UNSIGNED_BYTE&&(V=s.RGB8UI),L===s.UNSIGNED_SHORT&&(V=s.RGB16UI),L===s.UNSIGNED_INT&&(V=s.RGB32UI),L===s.BYTE&&(V=s.RGB8I),L===s.SHORT&&(V=s.RGB16I),L===s.INT&&(V=s.RGB32I)),v===s.RGBA_INTEGER&&(L===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),L===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),L===s.UNSIGNED_INT&&(V=s.RGBA32UI),L===s.BYTE&&(V=s.RGBA8I),L===s.SHORT&&(V=s.RGBA16I),L===s.INT&&(V=s.RGBA32I)),v===s.RGB&&(L===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),L===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),v===s.RGBA){let $=Y?_r:he.getTransfer(B);L===s.FLOAT&&(V=s.RGBA32F),L===s.HALF_FLOAT&&(V=s.RGBA16F),L===s.UNSIGNED_BYTE&&(V=$===me?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function y(_,v){let L;return _?v===null||v===Ci||v===Xs?L=s.DEPTH24_STENCIL8:v===yn?L=s.DEPTH32F_STENCIL8:v===Ws&&(L=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===Xs?L=s.DEPTH_COMPONENT24:v===yn?L=s.DEPTH_COMPONENT32F:v===Ws&&(L=s.DEPTH_COMPONENT16),L}function A(_,v){return g(_)===!0||_.isFramebufferTexture&&_.minFilter!==nn&&_.minFilter!==je?Math.log2(Math.max(v.width,v.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?v.mipmaps.length:1}function T(_){let v=_.target;v.removeEventListener("dispose",T),P(v),v.isVideoTexture&&h.delete(v)}function C(_){let v=_.target;v.removeEventListener("dispose",C),S(v)}function P(_){let v=n.get(_);if(v.__webglInit===void 0)return;let L=_.source,B=f.get(L);if(B){let Y=B[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(_),Object.keys(B).length===0&&f.delete(L)}n.remove(_)}function b(_){let v=n.get(_);s.deleteTexture(v.__webglTexture);let L=_.source,B=f.get(L);delete B[v.__cacheKey],o.memory.textures--}function S(_){let v=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(v.__webglFramebuffer[B]))for(let Y=0;Y<v.__webglFramebuffer[B].length;Y++)s.deleteFramebuffer(v.__webglFramebuffer[B][Y]);else s.deleteFramebuffer(v.__webglFramebuffer[B]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[B])}else{if(Array.isArray(v.__webglFramebuffer))for(let B=0;B<v.__webglFramebuffer.length;B++)s.deleteFramebuffer(v.__webglFramebuffer[B]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let B=0;B<v.__webglColorRenderbuffer.length;B++)v.__webglColorRenderbuffer[B]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[B]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let L=_.textures;for(let B=0,Y=L.length;B<Y;B++){let V=n.get(L[B]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(L[B])}n.remove(_)}let D=0;function z(){D=0}function k(){let _=D;return _>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+i.maxTextures),D+=1,_}function X(_){let v=[];return v.push(_.wrapS),v.push(_.wrapT),v.push(_.wrapR||0),v.push(_.magFilter),v.push(_.minFilter),v.push(_.anisotropy),v.push(_.internalFormat),v.push(_.format),v.push(_.type),v.push(_.generateMipmaps),v.push(_.premultiplyAlpha),v.push(_.flipY),v.push(_.unpackAlignment),v.push(_.colorSpace),v.join()}function G(_,v){let L=n.get(_);if(_.isVideoTexture&&R(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&L.__version!==_.version){let B=_.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(L,_,v);return}}else _.isExternalTexture&&(L.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+v)}function Z(_,v){let L=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&L.__version!==_.version){Q(L,_,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+v)}function U(_,v){let L=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&L.__version!==_.version){Q(L,_,v);return}e.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+v)}function W(_,v){let L=n.get(_);if(_.version>0&&L.__version!==_.version){rt(L,_,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+v)}let nt={[qn]:s.REPEAT,[Xn]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},pt={[nn]:s.NEAREST,[zu]:s.NEAREST_MIPMAP_NEAREST,[Kr]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[Ia]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},St={[ku]:s.NEVER,[qu]:s.ALWAYS,[Hu]:s.LESS,[Hc]:s.LEQUAL,[Vu]:s.EQUAL,[Xu]:s.GEQUAL,[Gu]:s.GREATER,[Wu]:s.NOTEQUAL};function zt(_,v){if(v.type===yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===je||v.magFilter===Ia||v.magFilter===Kr||v.magFilter===_n||v.minFilter===je||v.minFilter===Ia||v.minFilter===Kr||v.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(_,s.TEXTURE_WRAP_S,nt[v.wrapS]),s.texParameteri(_,s.TEXTURE_WRAP_T,nt[v.wrapT]),(_===s.TEXTURE_3D||_===s.TEXTURE_2D_ARRAY)&&s.texParameteri(_,s.TEXTURE_WRAP_R,nt[v.wrapR]),s.texParameteri(_,s.TEXTURE_MAG_FILTER,pt[v.magFilter]),s.texParameteri(_,s.TEXTURE_MIN_FILTER,pt[v.minFilter]),v.compareFunction&&(s.texParameteri(_,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(_,s.TEXTURE_COMPARE_FUNC,St[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===nn||v.minFilter!==Kr&&v.minFilter!==_n||v.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");s.texParameterf(_,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function it(_,v){let L=!1;_.__webglInit===void 0&&(_.__webglInit=!0,v.addEventListener("dispose",T));let B=v.source,Y=f.get(B);Y===void 0&&(Y={},f.set(B,Y));let V=X(v);if(V!==_.__cacheKey){Y[V]===void 0&&(Y[V]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,L=!0),Y[V].usedTimes++;let $=Y[_.__cacheKey];$!==void 0&&(Y[_.__cacheKey].usedTimes--,$.usedTimes===0&&b(v)),_.__cacheKey=V,_.__webglTexture=Y[V].texture}return L}function _t(_,v,L){return Math.floor(Math.floor(_/L)/v)}function At(_,v,L,B){let V=_.updateRanges;if(V.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,L,B,v.data);else{V.sort((st,dt)=>st.start-dt.start);let $=0;for(let st=1;st<V.length;st++){let dt=V[$],vt=V[st],Rt=dt.start+dt.count,mt=_t(vt.start,v.width,4),Pt=_t(dt.start,v.width,4);vt.start<=Rt+1&&mt===Pt&&_t(vt.start+vt.count-1,v.width,4)===mt?dt.count=Math.max(dt.count,vt.start+vt.count-dt.start):(++$,V[$]=vt)}V.length=$+1;let j=s.getParameter(s.UNPACK_ROW_LENGTH),ot=s.getParameter(s.UNPACK_SKIP_PIXELS),gt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let st=0,dt=V.length;st<dt;st++){let vt=V[st],Rt=Math.floor(vt.start/4),mt=Math.ceil(vt.count/4),Pt=Rt%v.width,F=Math.floor(Rt/v.width),ft=mt,Et=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,Pt,F,ft,Et,L,B,v.data)}_.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,j),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),s.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function Q(_,v,L){let B=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(B=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(B=s.TEXTURE_3D);let Y=it(_,v),V=v.source;e.bindTexture(B,_.__webglTexture,s.TEXTURE0+L);let $=n.get(V);if(V.version!==$.__version||Y===!0){e.activeTexture(s.TEXTURE0+L);let j=he.getPrimaries(he.workingColorSpace),ot=v.colorSpace===hi?null:he.getPrimaries(v.colorSpace),gt=v.colorSpace===hi||j===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let st=x(v.image,!1,i.maxTextureSize);st=H(v,st);let dt=r.convert(v.format,v.colorSpace),vt=r.convert(v.type),Rt=w(v.internalFormat,dt,vt,v.colorSpace,v.isVideoTexture);zt(B,v);let mt,Pt=v.mipmaps,F=v.isVideoTexture!==!0,ft=$.__version===void 0||Y===!0,Et=V.dataReady,Ft=A(v,st);if(v.isDepthTexture)Rt=y(v.format===qs,v.type),ft&&(F?e.texStorage2D(s.TEXTURE_2D,1,Rt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Rt,st.width,st.height,0,dt,vt,null));else if(v.isDataTexture)if(Pt.length>0){F&&ft&&e.texStorage2D(s.TEXTURE_2D,Ft,Rt,Pt[0].width,Pt[0].height);for(let xt=0,at=Pt.length;xt<at;xt++)mt=Pt[xt],F?Et&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,mt.width,mt.height,dt,vt,mt.data):e.texImage2D(s.TEXTURE_2D,xt,Rt,mt.width,mt.height,0,dt,vt,mt.data);v.generateMipmaps=!1}else F?(ft&&e.texStorage2D(s.TEXTURE_2D,Ft,Rt,st.width,st.height),Et&&At(v,st,dt,vt)):e.texImage2D(s.TEXTURE_2D,0,Rt,st.width,st.height,0,dt,vt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,Rt,Pt[0].width,Pt[0].height,st.depth);for(let xt=0,at=Pt.length;xt<at;xt++)if(mt=Pt[xt],v.format!==Je)if(dt!==null)if(F){if(Et)if(v.layerUpdates.size>0){let Ot=Jc(mt.width,mt.height,v.format,v.type);for(let Zt of v.layerUpdates){let Gt=mt.data.subarray(Zt*Ot/mt.data.BYTES_PER_ELEMENT,(Zt+1)*Ot/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,Zt,mt.width,mt.height,1,dt,Gt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,mt.width,mt.height,st.depth,dt,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xt,Rt,mt.width,mt.height,st.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,mt.width,mt.height,st.depth,dt,vt,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,xt,Rt,mt.width,mt.height,st.depth,0,dt,vt,mt.data)}else{F&&ft&&e.texStorage2D(s.TEXTURE_2D,Ft,Rt,Pt[0].width,Pt[0].height);for(let xt=0,at=Pt.length;xt<at;xt++)mt=Pt[xt],v.format!==Je?dt!==null?F?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,xt,0,0,mt.width,mt.height,dt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,xt,Rt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Et&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,mt.width,mt.height,dt,vt,mt.data):e.texImage2D(s.TEXTURE_2D,xt,Rt,mt.width,mt.height,0,dt,vt,mt.data)}else if(v.isDataArrayTexture)if(F){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,Rt,st.width,st.height,st.depth),Et)if(v.layerUpdates.size>0){let xt=Jc(st.width,st.height,v.format,v.type);for(let at of v.layerUpdates){let Ot=st.data.subarray(at*xt/st.data.BYTES_PER_ELEMENT,(at+1)*xt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,st.width,st.height,1,dt,vt,Ot)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,vt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,st.width,st.height,st.depth,0,dt,vt,st.data);else if(v.isData3DTexture)F?(ft&&e.texStorage3D(s.TEXTURE_3D,Ft,Rt,st.width,st.height,st.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,vt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,st.width,st.height,st.depth,0,dt,vt,st.data);else if(v.isFramebufferTexture){if(ft)if(F)e.texStorage2D(s.TEXTURE_2D,Ft,Rt,st.width,st.height);else{let xt=st.width,at=st.height;for(let Ot=0;Ot<Ft;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,Rt,xt,at,0,dt,vt,null),xt>>=1,at>>=1}}else if(Pt.length>0){if(F&&ft){let xt=K(Pt[0]);e.texStorage2D(s.TEXTURE_2D,Ft,Rt,xt.width,xt.height)}for(let xt=0,at=Pt.length;xt<at;xt++)mt=Pt[xt],F?Et&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,dt,vt,mt):e.texImage2D(s.TEXTURE_2D,xt,Rt,dt,vt,mt);v.generateMipmaps=!1}else if(F){if(ft){let xt=K(st);e.texStorage2D(s.TEXTURE_2D,Ft,Rt,xt.width,xt.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,vt,st)}else e.texImage2D(s.TEXTURE_2D,0,Rt,dt,vt,st);g(v)&&p(B),$.__version=V.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function rt(_,v,L){if(v.image.length!==6)return;let B=it(_,v),Y=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,_.__webglTexture,s.TEXTURE0+L);let V=n.get(Y);if(Y.version!==V.__version||B===!0){e.activeTexture(s.TEXTURE0+L);let $=he.getPrimaries(he.workingColorSpace),j=v.colorSpace===hi?null:he.getPrimaries(v.colorSpace),ot=v.colorSpace===hi||$===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let gt=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,dt=[];for(let at=0;at<6;at++)!gt&&!st?dt[at]=x(v.image[at],!0,i.maxCubemapSize):dt[at]=st?v.image[at].image:v.image[at],dt[at]=H(v,dt[at]);let vt=dt[0],Rt=r.convert(v.format,v.colorSpace),mt=r.convert(v.type),Pt=w(v.internalFormat,Rt,mt,v.colorSpace),F=v.isVideoTexture!==!0,ft=V.__version===void 0||B===!0,Et=Y.dataReady,Ft=A(v,vt);zt(s.TEXTURE_CUBE_MAP,v);let xt;if(gt){F&&ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,Pt,vt.width,vt.height);for(let at=0;at<6;at++){xt=dt[at].mipmaps;for(let Ot=0;Ot<xt.length;Ot++){let Zt=xt[Ot];v.format!==Je?Rt!==null?F?Et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,0,0,Zt.width,Zt.height,Rt,Zt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,Pt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,0,0,Zt.width,Zt.height,Rt,mt,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,Pt,Zt.width,Zt.height,0,Rt,mt,Zt.data)}}}else{if(xt=v.mipmaps,F&&ft){xt.length>0&&Ft++;let at=K(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,Pt,at.width,at.height)}for(let at=0;at<6;at++)if(st){F?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,dt[at].width,dt[at].height,Rt,mt,dt[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Pt,dt[at].width,dt[at].height,0,Rt,mt,dt[at].data);for(let Ot=0;Ot<xt.length;Ot++){let Gt=xt[Ot].image[at].image;F?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,0,0,Gt.width,Gt.height,Rt,mt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,Pt,Gt.width,Gt.height,0,Rt,mt,Gt.data)}}else{F?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Rt,mt,dt[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Pt,Rt,mt,dt[at]);for(let Ot=0;Ot<xt.length;Ot++){let Zt=xt[Ot];F?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,0,0,Rt,mt,Zt.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,Pt,Rt,mt,Zt.image[at])}}}g(v)&&p(s.TEXTURE_CUBE_MAP),V.__version=Y.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function wt(_,v,L,B,Y,V){let $=r.convert(L.format,L.colorSpace),j=r.convert(L.type),ot=w(L.internalFormat,$,j,L.colorSpace),gt=n.get(v),st=n.get(L);if(st.__renderTarget=v,!gt.__hasExternalTextures){let dt=Math.max(1,v.width>>V),vt=Math.max(1,v.height>>V);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?e.texImage3D(Y,V,ot,dt,vt,v.depth,0,$,j,null):e.texImage2D(Y,V,ot,dt,vt,0,$,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,_),yt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,B,Y,st.__webglTexture,0,Mt(v)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,B,Y,st.__webglTexture,V),e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(_,v,L){if(s.bindRenderbuffer(s.RENDERBUFFER,_),v.depthBuffer){let B=v.depthTexture,Y=B&&B.isDepthTexture?B.type:null,V=y(v.stencilBuffer,Y),$=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=Mt(v);yt(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,j,V,v.width,v.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,j,V,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,V,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,_)}else{let B=v.textures;for(let Y=0;Y<B.length;Y++){let V=B[Y],$=r.convert(V.format,V.colorSpace),j=r.convert(V.type),ot=w(V.internalFormat,$,j,V.colorSpace),gt=Mt(v);L&&yt(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,ot,v.width,v.height):yt(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,ot,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ot,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(_,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,_),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(v.depthTexture);B.__renderTarget=v,(!B.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let Y=B.__webglTexture,V=Mt(v);if(v.depthTexture.format===Ps)yt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0);else if(v.depthTexture.format===qs)yt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function ee(_){let v=n.get(_),L=_.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==_.depthTexture){let B=_.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),B){let Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,B.removeEventListener("dispose",Y)};B.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=B}if(_.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let B=_.texture.mipmaps;B&&B.length>0?Ut(v.__webglFramebuffer[0],_):Ut(v.__webglFramebuffer,_)}else if(L){v.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[B]),v.__webglDepthbuffer[B]===void 0)v.__webglDepthbuffer[B]=s.createRenderbuffer(),kt(v.__webglDepthbuffer[B],_,!1);else{let Y=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=v.__webglDepthbuffer[B];s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,V)}}else{let B=_.texture.mipmaps;if(B&&B.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),kt(v.__webglDepthbuffer,_,!1);else{let Y=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,V)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function le(_,v,L){let B=n.get(_);v!==void 0&&wt(B.__webglFramebuffer,_,_.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&ee(_)}function I(_){let v=_.texture,L=n.get(_),B=n.get(v);_.addEventListener("dispose",C);let Y=_.textures,V=_.isWebGLCubeRenderTarget===!0,$=Y.length>1;if($||(B.__webglTexture===void 0&&(B.__webglTexture=s.createTexture()),B.__version=v.version,o.memory.textures++),V){L.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[j]=[];for(let ot=0;ot<v.mipmaps.length;ot++)L.__webglFramebuffer[j][ot]=s.createFramebuffer()}else L.__webglFramebuffer[j]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)L.__webglFramebuffer[j]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if($)for(let j=0,ot=Y.length;j<ot;j++){let gt=n.get(Y[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(_.samples>0&&yt(_)===!1){L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let j=0;j<Y.length;j++){let ot=Y[j];L.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[j]);let gt=r.convert(ot.format,ot.colorSpace),st=r.convert(ot.type),dt=w(ot.internalFormat,gt,st,ot.colorSpace,_.isXRRenderTarget===!0),vt=Mt(_);s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,dt,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,L.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),_.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),kt(L.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture),zt(s.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0)for(let ot=0;ot<v.mipmaps.length;ot++)wt(L.__webglFramebuffer[j][ot],_,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ot);else wt(L.__webglFramebuffer[j],_,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);g(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($){for(let j=0,ot=Y.length;j<ot;j++){let gt=Y[j],st=n.get(gt),dt=s.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(dt=_.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),zt(dt,gt),wt(L.__webglFramebuffer,_,gt,s.COLOR_ATTACHMENT0+j,dt,0),g(gt)&&p(dt)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(j=_.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,B.__webglTexture),zt(j,v),v.mipmaps&&v.mipmaps.length>0)for(let ot=0;ot<v.mipmaps.length;ot++)wt(L.__webglFramebuffer[ot],_,v,s.COLOR_ATTACHMENT0,j,ot);else wt(L.__webglFramebuffer,_,v,s.COLOR_ATTACHMENT0,j,0);g(v)&&p(j),e.unbindTexture()}_.depthBuffer&&ee(_)}function lt(_){let v=_.textures;for(let L=0,B=v.length;L<B;L++){let Y=v[L];if(g(Y)){let V=M(_),$=n.get(Y).__webglTexture;e.bindTexture(V,$),p(V),e.unbindTexture()}}}let ut=[],ht=[];function ct(_){if(_.samples>0){if(yt(_)===!1){let v=_.textures,L=_.width,B=_.height,Y=s.COLOR_BUFFER_BIT,V=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=n.get(_),j=v.length>1;if(j)for(let gt=0;gt<v.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,$.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer);let ot=_.texture.mipmaps;ot&&ot.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let gt=0;gt<v.length;gt++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);let st=n.get(v[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,L,B,0,0,L,B,Y,s.NEAREST),l===!0&&(ut.length=0,ht.length=0,ut.push(s.COLOR_ATTACHMENT0+gt),_.depthBuffer&&_.resolveDepthBuffer===!1&&(ut.push(V),ht.push(V),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ht)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<v.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);let st=n.get(v[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,$.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,st,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&l){let v=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Mt(_){return Math.min(i.maxSamples,_.samples)}function yt(_){let v=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function R(_){let v=o.render.frame;h.get(_)!==v&&(h.set(_,v),_.update())}function H(_,v){let L=_.colorSpace,B=_.format,Y=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||L!==qi&&L!==hi&&(he.getTransfer(L)===me?(B!==Je||Y!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),v}function K(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=Z,this.setTexture3D=U,this.setTextureCube=W,this.rebindTextures=le,this.setupRenderTarget=I,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=yt}function kx(s,t){function e(n,i=hi){let r,o=he.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Da)return s.UNSIGNED_SHORT_4_4_4_4;if(n===La)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return s.BYTE;if(n===Nc)return s.SHORT;if(n===Ws)return s.UNSIGNED_SHORT;if(n===Pa)return s.INT;if(n===Ci)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Bn)return s.HALF_FLOAT;if(n===Bc)return s.ALPHA;if(n===Oc)return s.RGB;if(n===Je)return s.RGBA;if(n===Ps)return s.DEPTH_COMPONENT;if(n===qs)return s.DEPTH_STENCIL;if(n===Ua)return s.RED;if(n===Na)return s.RED_INTEGER;if(n===kc)return s.RG;if(n===Fa)return s.RG_INTEGER;if(n===za)return s.RGBA_INTEGER;if(n===jr||n===Qr||n===to||n===eo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Oa||n===ka||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ga||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Ga)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===ol||n===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:Hx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends ai{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new lh,p={},M=e.getContextAttributes(),w=null,y=null,A=[],T=[],C=new It,P=null,b=new ze;b.viewport=new ye;let S=new ze;S.viewport=new ye;let D=[b,S],z=new xa,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=A[Q];return rt===void 0&&(rt=new Ns,A[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=A[Q];return rt===void 0&&(rt=new Ns,A[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=A[Q];return rt===void 0&&(rt=new Ns,A[Q]=rt),rt.getHandSpace()};function G(Q){let rt=T.indexOf(Q.inputSource);if(rt===-1)return;let wt=A[rt];wt!==void 0&&(wt.update(Q.inputSource,Q.frame,c||o),wt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",U);for(let Q=0;Q<A.length;Q++){let rt=T[Q];rt!==null&&(T[Q]=null,A[Q].disconnect(rt))}k=null,X=null,g.reset();for(let Q in p)delete p[Q];t.setRenderTarget(w),d=null,f=null,u=null,i=null,y=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,kt=null,Ut=null;M.depth&&(Ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?qs:Ps,kt=M.stencil?Xs:Ci);let ee={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ee),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new sn(f.textureWidth,f.textureHeight,{format:Je,type:zn,depthTexture:new Pr(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new sn(d.framebufferWidth,d.framebufferHeight,{format:Je,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),At.setContext(i),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(Q){for(let rt=0;rt<Q.removed.length;rt++){let wt=Q.removed[rt],kt=T.indexOf(wt);kt>=0&&(T[kt]=null,A[kt].disconnect(wt))}for(let rt=0;rt<Q.added.length;rt++){let wt=Q.added[rt],kt=T.indexOf(wt);if(kt===-1){for(let ee=0;ee<A.length;ee++)if(ee>=T.length){T.push(wt),kt=ee;break}else if(T[ee]===null){T[ee]=wt,kt=ee;break}if(kt===-1)break}let Ut=A[kt];Ut&&Ut.connect(wt)}}let W=new N,nt=new N;function pt(Q,rt,wt){W.setFromMatrixPosition(rt.matrixWorld),nt.setFromMatrixPosition(wt.matrixWorld);let kt=W.distanceTo(nt),Ut=rt.projectionMatrix.elements,ee=wt.projectionMatrix.elements,le=Ut[14]/(Ut[10]-1),I=Ut[14]/(Ut[10]+1),lt=(Ut[9]+1)/Ut[5],ut=(Ut[9]-1)/Ut[5],ht=(Ut[8]-1)/Ut[0],ct=(ee[8]+1)/ee[0],Mt=le*ht,yt=le*ct,R=kt/(-ht+ct),H=R*-ht;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(H),Q.translateZ(R),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ut[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let K=le+R,_=I+R,v=Mt-H,L=yt+(kt-H),B=lt*I/_*K,Y=ut*I/_*K;Q.projectionMatrix.makePerspective(v,L,B,Y,K,_),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function St(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let rt=Q.near,wt=Q.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),z.near=S.near=b.near=rt,z.far=S.far=b.far=wt,(k!==z.near||X!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,X=z.far),z.layers.mask=Q.layers.mask|6,b.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let kt=Q.parent,Ut=z.cameras;St(z,kt);for(let ee=0;ee<Ut.length;ee++)St(Ut[ee],kt);Ut.length===2?pt(z,b,S):z.projectionMatrix.copy(b.projectionMatrix),zt(Q,z,kt)};function zt(Q,rt,wt){wt===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(wt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Mr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(Q){return p[Q]};let it=null;function _t(Q,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let kt=!1;wt.length!==z.cameras.length&&(z.cameras.length=0,kt=!0);for(let I=0;I<wt.length;I++){let lt=wt[I],ut=null;if(d!==null)ut=d.getViewport(lt);else{let ct=u.getViewSubImage(f,lt);ut=ct.viewport,I===0&&(t.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(y))}let ht=D[I];ht===void 0&&(ht=new ze,ht.layers.enable(I),ht.viewport=new ye,D[I]=ht),ht.matrix.fromArray(lt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(lt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ut.x,ut.y,ut.width,ut.height),I===0&&(z.matrix.copy(ht.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),kt===!0&&z.cameras.push(ht)}let Ut=i.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(wt[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(Ut&&Ut.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<wt.length;I++){let lt=wt[I].camera;if(lt){let ut=p[lt];ut||(ut=new Dr,p[lt]=ut);let ht=u.getCameraImage(lt);ut.sourceTexture=ht}}}}for(let wt=0;wt<A.length;wt++){let kt=T[wt],Ut=A[wt];kt!==null&&Ut!==void 0&&Ut.update(kt,rt,c||o)}it&&it(Q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let At=new Tf;At.setAnimationLoop(_t),this.setAnimationLoop=function(Q){it=Q},this.dispose=function(){}}},ns=new rn,Gx=new ue;function Wx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xc(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),w=M.envMap,y=M.envMapRotation;w&&(g.envMap.value=w,ns.copy(y),ns.x*=-1,ns.y*=-1,ns.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(ns)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Xx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){let y=w.program;n.uniformBlockBinding(M,y)}function c(M,w){let y=i[M.id];y===void 0&&(m(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",g));let A=w.program;n.updateUBOMapping(M,A);let T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){let w=u();M.__bindingPointIndex=w;let y=s.createBuffer(),A=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let w=i[M.id],y=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,C=y.length;T<C;T++){let P=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,S=P.length;b<S;b++){let D=P[b];if(d(D,T,b,A)===!0){let z=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],X=0;for(let G=0;G<k.length;G++){let Z=k[G],U=x(Z);typeof Z=="number"||typeof Z=="boolean"?(D.__data[0]=Z,s.bufferSubData(s.UNIFORM_BUFFER,z+X,D.__data)):Z.isMatrix3?(D.__data[0]=Z.elements[0],D.__data[1]=Z.elements[1],D.__data[2]=Z.elements[2],D.__data[3]=0,D.__data[4]=Z.elements[3],D.__data[5]=Z.elements[4],D.__data[6]=Z.elements[5],D.__data[7]=0,D.__data[8]=Z.elements[6],D.__data[9]=Z.elements[7],D.__data[10]=Z.elements[8],D.__data[11]=0):(Z.toArray(D.__data,X),X+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,w,y,A){let T=M.value,C=w+"_"+y;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{let P=A[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(M){let w=M.uniforms,y=0,A=16;for(let C=0,P=w.length;C<P;C++){let b=Array.isArray(w[C])?w[C]:[w[C]];for(let S=0,D=b.length;S<D;S++){let z=b[S],k=Array.isArray(z.value)?z.value:[z.value];for(let X=0,G=k.length;X<G;X++){let Z=k[X],U=x(Z),W=y%A,nt=W%U.boundary,pt=W+nt;y+=nt,pt!==0&&A-pt<U.storage&&(y+=A-pt),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=U.storage}}}let T=y%A;return T>0&&(y+=A-T),M.__size=y,M.__cache={},this}function x(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function g(M){let w=M.target;w.removeEventListener("dispose",g);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var gl=class{constructor(t={}){let{canvas:e=Yu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=Le;let T=0,C=0,P=null,b=-1,S=null,D=new ye,z=new ye,k=null,X=new jt(0),G=0,Z=e.width,U=e.height,W=1,nt=null,pt=null,St=new ye(0,0,Z,U),zt=new ye(0,0,Z,U),it=!1,_t=new Fs,At=!1,Q=!1,rt=new ue,wt=new N,kt=new ye,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function le(){return P===null?W:1}let I=n;function lt(E,q){return e.getContext(E,q)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",xt,!1),I===null){let q="webgl2";if(I=lt(q,E),I===null)throw lt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ut,ht,ct,Mt,yt,R,H,K,_,v,L,B,Y,V,$,j,ot,gt,st,dt,vt,Rt,mt,Pt;function F(){ut=new cg(I),ut.init(),Rt=new kx(I,ut),ht=new ng(I,ut,t,Rt),ct=new Bx(I,ut),ht.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),Mt=new fg(I),yt=new Ex,R=new Ox(I,ut,ct,yt,ht,Rt,Mt),H=new sg(y),K=new lg(y),_=new vp(I),mt=new tg(I,_),v=new hg(I,_,Mt,mt),L=new pg(I,v,_,Mt),st=new dg(I,ht,R),j=new ig(yt),B=new wx(y,H,K,ut,ht,mt,j),Y=new Wx(y,yt),V=new Ax,$=new Lx(ut),gt=new Q0(y,H,K,ct,L,d,l),ot=new Fx(y,L,ht),Pt=new Xx(I,Mt,ht,ct),dt=new eg(I,ut,Mt),vt=new ug(I,ut,Mt),Mt.programs=B.programs,y.capabilities=ht,y.extensions=ut,y.properties=yt,y.renderLists=V,y.shadowMap=ot,y.state=ct,y.info=Mt}F();let ft=new ch(y,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(Z,U,!1))},this.getSize=function(E){return E.set(Z,U)},this.setSize=function(E,q,tt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,U=q,e.width=Math.floor(E*W),e.height=Math.floor(q*W),tt===!0&&(e.style.width=E+"px",e.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(Z*W,U*W).floor()},this.setDrawingBufferSize=function(E,q,tt){Z=E,U=q,W=tt,e.width=Math.floor(E*tt),e.height=Math.floor(q*tt),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,q,tt,et){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,q,tt,et),ct.viewport(D.copy(St).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(zt)},this.setScissor=function(E,q,tt,et){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,q,tt,et),ct.scissor(z.copy(zt).multiplyScalar(W).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(E){ct.setScissorTest(it=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,tt=!0){let et=0;if(E){let J=!1;if(P!==null){let Tt=P.texture.format;J=Tt===za||Tt===Fa||Tt===Na}if(J){let Tt=P.texture.type,Lt=Tt===zn||Tt===Ci||Tt===Ws||Tt===Xs||Tt===Da||Tt===La,Vt=gt.getClearColor(),Ht=gt.getClearAlpha(),Kt=Vt.r,Qt=Vt.g,Xt=Vt.b;Lt?(m[0]=Kt,m[1]=Qt,m[2]=Xt,m[3]=Ht,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Kt,x[1]=Qt,x[2]=Xt,x[3]=Ht,I.clearBufferiv(I.COLOR,0,x))}else et|=I.COLOR_BUFFER_BIT}q&&(et|=I.DEPTH_BUFFER_BIT),tt&&(et|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),gt.dispose(),V.dispose(),$.dispose(),yt.dispose(),H.dispose(),K.dispose(),L.dispose(),mt.dispose(),Pt.dispose(),B.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",ke),ft.removeEventListener("sessionend",wn),Cn.stop()};function Et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Mt.autoReset,q=ot.enabled,tt=ot.autoUpdate,et=ot.needsUpdate,J=ot.type;F(),Mt.autoReset=E,ot.enabled=q,ot.autoUpdate=tt,ot.needsUpdate=et,ot.type=J}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function at(E){let q=E.target;q.removeEventListener("dispose",at),Ot(q)}function Ot(E){Zt(E),yt.remove(E)}function Zt(E){let q=yt.get(E).programs;q!==void 0&&(q.forEach(function(tt){B.releaseProgram(tt)}),E.isShaderMaterial&&B.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,tt,et,J,Tt){q===null&&(q=Ut);let Lt=J.isMesh&&J.matrixWorld.determinant()<0,Vt=id(E,q,tt,et,J);ct.setMaterial(et,Lt);let Ht=tt.index,Kt=1;if(et.wireframe===!0){if(Ht=v.getWireframeAttribute(tt),Ht===void 0)return;Kt=2}let Qt=tt.drawRange,Xt=tt.attributes.position,ae=Qt.start*Kt,xe=(Qt.start+Qt.count)*Kt;Tt!==null&&(ae=Math.max(ae,Tt.start*Kt),xe=Math.min(xe,(Tt.start+Tt.count)*Kt)),Ht!==null?(ae=Math.max(ae,0),xe=Math.min(xe,Ht.count)):Xt!=null&&(ae=Math.max(ae,0),xe=Math.min(xe,Xt.count));let Ce=xe-ae;if(Ce<0||Ce===1/0)return;mt.setup(J,et,Vt,tt,Ht);let be,ve=dt;if(Ht!==null&&(be=_.get(Ht),ve=vt,ve.setIndex(be)),J.isMesh)et.wireframe===!0?(ct.setLineWidth(et.wireframeLinewidth*le()),ve.setMode(I.LINES)):ve.setMode(I.TRIANGLES);else if(J.isLine){let Jt=et.linewidth;Jt===void 0&&(Jt=1),ct.setLineWidth(Jt*le()),J.isLineSegments?ve.setMode(I.LINES):J.isLineLoop?ve.setMode(I.LINE_LOOP):ve.setMode(I.LINE_STRIP)}else J.isPoints?ve.setMode(I.POINTS):J.isSprite&&ve.setMode(I.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Jt=J._multiDrawStarts,Te=J._multiDrawCounts,fe=J._multiDrawCount,hn=Ht?_.get(Ht).bytesPerElement:1,gs=yt.get(et).currentProgram.getUniforms();for(let un=0;un<fe;un++)gs.setValue(I,"_gl_DrawID",un),ve.render(Jt[un]/hn,Te[un])}else if(J.isInstancedMesh)ve.renderInstances(ae,Ce,J.count);else if(tt.isInstancedBufferGeometry){let Jt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Te=Math.min(tt.instanceCount,Jt);ve.renderInstances(ae,Ce,Te)}else ve.render(ae,Ce)};function Gt(E,q,tt){E.transparent===!0&&E.side===Me&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,fo(E,q,tt),E.side=oi,E.needsUpdate=!0,fo(E,q,tt),E.side=Me):fo(E,q,tt)}this.compile=function(E,q,tt=null){tt===null&&(tt=E),p=$.get(tt),p.init(q),w.push(p),tt.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),E!==tt&&E.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let et=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){let Vt=Tt[Lt];Gt(Vt,tt,J),et.add(Vt)}else Gt(Tt,tt,J),et.add(Tt)}),p=w.pop(),et},this.compileAsync=function(E,q,tt=null){let et=this.compile(E,q,tt);return new Promise(J=>{function Tt(){if(et.forEach(function(Lt){yt.get(Lt).currentProgram.isReady()&&et.delete(Lt)}),et.size===0){J(E);return}setTimeout(Tt,10)}ut.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ne=null;function Ge(E){ne&&ne(E)}function ke(){Cn.stop()}function wn(){Cn.start()}let Cn=new Tf;Cn.setAnimationLoop(Ge),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(E){ne=E,ft.setAnimationLoop(E),E===null?Cn.stop():Cn.start()},ft.addEventListener("sessionstart",ke),ft.addEventListener("sessionend",wn),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(q),q=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,q,P),p=$.get(E,w.length),p.init(q),w.push(p),rt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),_t.setFromProjectionMatrix(rt,Ln,q.reversedDepth),Q=this.localClippingEnabled,At=j.init(this.clippingPlanes,Q),g=V.get(E,M.length),g.init(),M.push(g),ft.enabled===!0&&ft.isPresenting===!0){let Tt=y.xr.getDepthSensingMesh();Tt!==null&&Vn(Tt,q,-1/0,y.sortObjects)}Vn(E,q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(nt,pt),ee=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ee&&gt.addToRenderList(g,E),this.info.render.frame++,At===!0&&j.beginShadows();let tt=p.state.shadowsArray;ot.render(tt,E,q),At===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,J=g.transmissive;if(p.setupLights(),q.isArrayCamera){let Tt=q.cameras;if(J.length>0)for(let Lt=0,Vt=Tt.length;Lt<Vt;Lt++){let Ht=Tt[Lt];ho(et,J,E,Ht)}ee&&gt.render(E);for(let Lt=0,Vt=Tt.length;Lt<Vt;Lt++){let Ht=Tt[Lt];Gn(g,E,Ht,Ht.viewport)}}else J.length>0&&ho(et,J,E,q),ee&&gt.render(E),Gn(g,E,q);P!==null&&C===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,q),mt.resetDefaultState(),b=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],At===!0&&j.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Vn(E,q,tt,et){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||_t.intersectsSprite(E)){et&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(rt);let Lt=L.update(E),Vt=E.material;Vt.visible&&g.push(E,Lt,Vt,tt,kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||_t.intersectsObject(E))){let Lt=L.update(E),Vt=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),kt.copy(Lt.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(rt)),Array.isArray(Vt)){let Ht=Lt.groups;for(let Kt=0,Qt=Ht.length;Kt<Qt;Kt++){let Xt=Ht[Kt],ae=Vt[Xt.materialIndex];ae&&ae.visible&&g.push(E,Lt,ae,tt,kt.z,Xt)}}else Vt.visible&&g.push(E,Lt,Vt,tt,kt.z,null)}}let Tt=E.children;for(let Lt=0,Vt=Tt.length;Lt<Vt;Lt++)Vn(Tt[Lt],q,tt,et)}function Gn(E,q,tt,et){let J=E.opaque,Tt=E.transmissive,Lt=E.transparent;p.setupLightsView(tt),At===!0&&j.setGlobalState(y.clippingPlanes,tt),et&&ct.viewport(D.copy(et)),J.length>0&&uo(J,q,tt),Tt.length>0&&uo(Tt,q,tt),Lt.length>0&&uo(Lt,q,tt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ho(E,q,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new sn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Bn:zn,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[et.id],Lt=et.viewport||D;Tt.setSize(Lt.z*y.transmissionResolutionScale,Lt.w*y.transmissionResolutionScale);let Vt=y.getRenderTarget(),Ht=y.getActiveCubeFace(),Kt=y.getActiveMipmapLevel();y.setRenderTarget(Tt),y.getClearColor(X),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),ee&&gt.render(tt);let Qt=y.toneMapping;y.toneMapping=Fn;let Xt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),At===!0&&j.setGlobalState(y.clippingPlanes,et),uo(E,tt,et),R.updateMultisampleRenderTarget(Tt),R.updateRenderTargetMipmap(Tt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let xe=0,Ce=q.length;xe<Ce;xe++){let be=q[xe],ve=be.object,Jt=be.geometry,Te=be.material,fe=be.group;if(Te.side===Me&&ve.layers.test(et.layers)){let hn=Te.side;Te.side=Xe,Te.needsUpdate=!0,Ch(ve,tt,et,Jt,Te,fe),Te.side=hn,Te.needsUpdate=!0,ae=!0}}ae===!0&&(R.updateMultisampleRenderTarget(Tt),R.updateRenderTargetMipmap(Tt))}y.setRenderTarget(Vt,Ht,Kt),y.setClearColor(X,G),Xt!==void 0&&(et.viewport=Xt),y.toneMapping=Qt}function uo(E,q,tt){let et=q.isScene===!0?q.overrideMaterial:null;for(let J=0,Tt=E.length;J<Tt;J++){let Lt=E[J],Vt=Lt.object,Ht=Lt.geometry,Kt=Lt.group,Qt=Lt.material;Qt.allowOverride===!0&&et!==null&&(Qt=et),Vt.layers.test(tt.layers)&&Ch(Vt,q,tt,Ht,Qt,Kt)}}function Ch(E,q,tt,et,J,Tt){E.onBeforeRender(y,q,tt,et,J,Tt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(y,q,tt,et,E,Tt),J.transparent===!0&&J.side===Me&&J.forceSinglePass===!1?(J.side=Xe,J.needsUpdate=!0,y.renderBufferDirect(tt,q,et,J,E,Tt),J.side=oi,J.needsUpdate=!0,y.renderBufferDirect(tt,q,et,J,E,Tt),J.side=Me):y.renderBufferDirect(tt,q,et,J,E,Tt),E.onAfterRender(y,q,tt,et,J,Tt)}function fo(E,q,tt){q.isScene!==!0&&(q=Ut);let et=yt.get(E),J=p.state.lights,Tt=p.state.shadowsArray,Lt=J.state.version,Vt=B.getParameters(E,J.state,Tt,q,tt),Ht=B.getProgramCacheKey(Vt),Kt=et.programs;et.environment=E.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(E.isMeshStandardMaterial?K:H).get(E.envMap||et.environment),et.envMapRotation=et.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",at),Kt=new Map,et.programs=Kt);let Qt=Kt.get(Ht);if(Qt!==void 0){if(et.currentProgram===Qt&&et.lightsStateVersion===Lt)return Ph(E,Vt),Qt}else Vt.uniforms=B.getUniforms(E),E.onBeforeCompile(Vt,y),Qt=B.acquireProgram(Vt,Ht),Kt.set(Ht,Qt),et.uniforms=Vt.uniforms;let Xt=et.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=j.uniform),Ph(E,Vt),et.needsLights=rd(E),et.lightsStateVersion=Lt,et.needsLights&&(Xt.ambientLightColor.value=J.state.ambient,Xt.lightProbe.value=J.state.probe,Xt.directionalLights.value=J.state.directional,Xt.directionalLightShadows.value=J.state.directionalShadow,Xt.spotLights.value=J.state.spot,Xt.spotLightShadows.value=J.state.spotShadow,Xt.rectAreaLights.value=J.state.rectArea,Xt.ltc_1.value=J.state.rectAreaLTC1,Xt.ltc_2.value=J.state.rectAreaLTC2,Xt.pointLights.value=J.state.point,Xt.pointLightShadows.value=J.state.pointShadow,Xt.hemisphereLights.value=J.state.hemi,Xt.directionalShadowMap.value=J.state.directionalShadowMap,Xt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xt.spotShadowMap.value=J.state.spotShadowMap,Xt.spotLightMatrix.value=J.state.spotLightMatrix,Xt.spotLightMap.value=J.state.spotLightMap,Xt.pointShadowMap.value=J.state.pointShadowMap,Xt.pointShadowMatrix.value=J.state.pointShadowMatrix),et.currentProgram=Qt,et.uniformsList=null,Qt}function Ih(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=Ks.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Ph(E,q){let tt=yt.get(E);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function id(E,q,tt,et,J){q.isScene!==!0&&(q=Ut),R.resetTextureUnits();let Tt=q.fog,Lt=et.isMeshStandardMaterial?q.environment:null,Vt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:qi,Ht=(et.isMeshStandardMaterial?K:H).get(et.envMap||Lt),Kt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Qt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Xt=!!tt.morphAttributes.position,ae=!!tt.morphAttributes.normal,xe=!!tt.morphAttributes.color,Ce=Fn;et.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ce=y.toneMapping);let be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ve=be!==void 0?be.length:0,Jt=yt.get(et),Te=p.state.lights;if(At===!0&&(Q===!0||E!==S)){let Ke=E===S&&et.id===b;j.setState(et,E,Ke)}let fe=!1;et.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Te.state.version||Jt.outputColorSpace!==Vt||J.isBatchedMesh&&Jt.batching===!1||!J.isBatchedMesh&&Jt.batching===!0||J.isBatchedMesh&&Jt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Jt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Jt.instancing===!1||!J.isInstancedMesh&&Jt.instancing===!0||J.isSkinnedMesh&&Jt.skinning===!1||!J.isSkinnedMesh&&Jt.skinning===!0||J.isInstancedMesh&&Jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Jt.instancingMorph===!1&&J.morphTexture!==null||Jt.envMap!==Ht||et.fog===!0&&Jt.fog!==Tt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==j.numPlanes||Jt.numIntersection!==j.numIntersection)||Jt.vertexAlphas!==Kt||Jt.vertexTangents!==Qt||Jt.morphTargets!==Xt||Jt.morphNormals!==ae||Jt.morphColors!==xe||Jt.toneMapping!==Ce||Jt.morphTargetsCount!==ve)&&(fe=!0):(fe=!0,Jt.__version=et.version);let hn=Jt.currentProgram;fe===!0&&(hn=fo(et,q,J));let gs=!1,un=!1,or=!1,Ae=hn.getUniforms(),En=Jt.uniforms;if(ct.useProgram(hn.program)&&(gs=!0,un=!0,or=!0),et.id!==b&&(b=et.id,un=!0),gs||S!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(I,"projectionMatrix",E.projectionMatrix),Ae.setValue(I,"viewMatrix",E.matrixWorldInverse);let tn=Ae.map.cameraPosition;tn!==void 0&&tn.setValue(I,wt.setFromMatrixPosition(E.matrixWorld)),ht.logarithmicDepthBuffer&&Ae.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ae.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,un=!0,or=!0)}if(J.isSkinnedMesh){Ae.setOptional(I,J,"bindMatrix"),Ae.setOptional(I,J,"bindMatrixInverse");let Ke=J.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ae.setValue(I,"boneTexture",Ke.boneTexture,R))}J.isBatchedMesh&&(Ae.setOptional(I,J,"batchingTexture"),Ae.setValue(I,"batchingTexture",J._matricesTexture,R),Ae.setOptional(I,J,"batchingIdTexture"),Ae.setValue(I,"batchingIdTexture",J._indirectTexture,R),Ae.setOptional(I,J,"batchingColorTexture"),J._colorsTexture!==null&&Ae.setValue(I,"batchingColorTexture",J._colorsTexture,R));let Tn=tt.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&st.update(J,tt,hn),(un||Jt.receiveShadow!==J.receiveShadow)&&(Jt.receiveShadow=J.receiveShadow,Ae.setValue(I,"receiveShadow",J.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(En.envMap.value=Ht,En.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(En.envMapIntensity.value=q.environmentIntensity),un&&(Ae.setValue(I,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&sd(En,or),Tt&&et.fog===!0&&Y.refreshFogUniforms(En,Tt),Y.refreshMaterialUniforms(En,et,W,U,p.state.transmissionRenderTarget[E.id]),Ks.upload(I,Ih(Jt),En,R)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ks.upload(I,Ih(Jt),En,R),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ae.setValue(I,"center",J.center),Ae.setValue(I,"modelViewMatrix",J.modelViewMatrix),Ae.setValue(I,"normalMatrix",J.normalMatrix),Ae.setValue(I,"modelMatrix",J.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Ke=et.uniformsGroups;for(let tn=0,kl=Ke.length;tn<kl;tn++){let zi=Ke[tn];Pt.update(zi,hn),Pt.bind(zi,hn)}}return hn}function sd(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function rd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,q,tt){let et=yt.get(E);et.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),yt.get(E.texture).__webglTexture=q,yt.get(E.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){let tt=yt.get(E);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0};let od=I.createFramebuffer();this.setRenderTarget=function(E,q=0,tt=0){P=E,T=q,C=tt;let et=!0,J=null,Tt=!1,Lt=!1;if(E){let Ht=yt.get(E);if(Ht.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(I.FRAMEBUFFER,null),et=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Ht.__hasExternalTextures)R.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(Ht.__boundDepthTexture!==Xt){if(Xt!==null&&yt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Lt=!0);let Qt=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[q])?J=Qt[q][tt]:J=Qt[q],Tt=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?J=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[tt]:J=Qt,D.copy(E.viewport),z.copy(E.scissor),k=E.scissorTest}else D.copy(St).multiplyScalar(W).floor(),z.copy(zt).multiplyScalar(W).floor(),k=it;if(tt!==0&&(J=od),ct.bindFramebuffer(I.FRAMEBUFFER,J)&&et&&ct.drawBuffers(E,J),ct.viewport(D),ct.scissor(z),ct.setScissorTest(k),Tt){let Ht=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ht.__webglTexture,tt)}else if(Lt){let Ht=q;for(let Kt=0;Kt<E.textures.length;Kt++){let Qt=yt.get(E.textures[Kt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Kt,Qt.__webglTexture,tt,Ht)}}else if(E!==null&&tt!==0){let Ht=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ht.__webglTexture,tt)}b=-1},this.readRenderTargetPixels=function(E,q,tt,et,J,Tt,Lt,Vt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht){ct.bindFramebuffer(I.FRAMEBUFFER,Ht);try{let Kt=E.textures[Vt],Qt=Kt.format,Xt=Kt.type;if(!ht.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-et&&tt>=0&&tt<=E.height-J&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Vt),I.readPixels(q,tt,et,J,Rt.convert(Qt),Rt.convert(Xt),Tt))}finally{let Kt=P!==null?yt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,q,tt,et,J,Tt,Lt,Vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht)if(q>=0&&q<=E.width-et&&tt>=0&&tt<=E.height-J){ct.bindFramebuffer(I.FRAMEBUFFER,Ht);let Kt=E.textures[Vt],Qt=Kt.format,Xt=Kt.type;if(!ht.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.bufferData(I.PIXEL_PACK_BUFFER,Tt.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Vt),I.readPixels(q,tt,et,J,Rt.convert(Qt),Rt.convert(Xt),0);let xe=P!==null?yt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,xe);let Ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zu(I,Ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Tt),I.deleteBuffer(ae),I.deleteSync(Ce),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,tt=0){let et=Math.pow(2,-tt),J=Math.floor(E.image.width*et),Tt=Math.floor(E.image.height*et),Lt=q!==null?q.x:0,Vt=q!==null?q.y:0;R.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,tt,0,0,Lt,Vt,J,Tt),ct.unbindTexture()};let ad=I.createFramebuffer(),ld=I.createFramebuffer();this.copyTextureToTexture=function(E,q,tt=null,et=null,J=0,Tt=null){Tt===null&&(J!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=J,J=0):Tt=0);let Lt,Vt,Ht,Kt,Qt,Xt,ae,xe,Ce,be=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if(tt!==null)Lt=tt.max.x-tt.min.x,Vt=tt.max.y-tt.min.y,Ht=tt.isBox3?tt.max.z-tt.min.z:1,Kt=tt.min.x,Qt=tt.min.y,Xt=tt.isBox3?tt.min.z:0;else{let Tn=Math.pow(2,-J);Lt=Math.floor(be.width*Tn),Vt=Math.floor(be.height*Tn),E.isDataArrayTexture?Ht=be.depth:E.isData3DTexture?Ht=Math.floor(be.depth*Tn):Ht=1,Kt=0,Qt=0,Xt=0}et!==null?(ae=et.x,xe=et.y,Ce=et.z):(ae=0,xe=0,Ce=0);let ve=Rt.convert(q.format),Jt=Rt.convert(q.type),Te;q.isData3DTexture?(R.setTexture3D(q,0),Te=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(R.setTexture2DArray(q,0),Te=I.TEXTURE_2D_ARRAY):(R.setTexture2D(q,0),Te=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let fe=I.getParameter(I.UNPACK_ROW_LENGTH),hn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gs=I.getParameter(I.UNPACK_SKIP_PIXELS),un=I.getParameter(I.UNPACK_SKIP_ROWS),or=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,be.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xt);let Ae=E.isDataArrayTexture||E.isData3DTexture,En=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){let Tn=yt.get(E),Ke=yt.get(q),tn=yt.get(Tn.__renderTarget),kl=yt.get(Ke.__renderTarget);ct.bindFramebuffer(I.READ_FRAMEBUFFER,tn.__webglFramebuffer),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,kl.__webglFramebuffer);for(let zi=0;zi<Ht;zi++)Ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(E).__webglTexture,J,Xt+zi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(q).__webglTexture,Tt,Ce+zi)),I.blitFramebuffer(Kt,Qt,Lt,Vt,ae,xe,Lt,Vt,I.DEPTH_BUFFER_BIT,I.NEAREST);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||yt.has(E)){let Tn=yt.get(E),Ke=yt.get(q);ct.bindFramebuffer(I.READ_FRAMEBUFFER,ad),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,ld);for(let tn=0;tn<Ht;tn++)Ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,J,Xt+tn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,J),En?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.__webglTexture,Tt,Ce+tn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ke.__webglTexture,Tt),J!==0?I.blitFramebuffer(Kt,Qt,Lt,Vt,ae,xe,Lt,Vt,I.COLOR_BUFFER_BIT,I.NEAREST):En?I.copyTexSubImage3D(Te,Tt,ae,xe,Ce+tn,Kt,Qt,Lt,Vt):I.copyTexSubImage2D(Te,Tt,ae,xe,Kt,Qt,Lt,Vt);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else En?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Te,Tt,ae,xe,Ce,Lt,Vt,Ht,ve,Jt,be.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(Te,Tt,ae,xe,Ce,Lt,Vt,Ht,ve,be.data):I.texSubImage3D(Te,Tt,ae,xe,Ce,Lt,Vt,Ht,ve,Jt,be):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Tt,ae,xe,Lt,Vt,ve,Jt,be.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Tt,ae,xe,be.width,be.height,ve,be.data):I.texSubImage2D(I.TEXTURE_2D,Tt,ae,xe,Lt,Vt,ve,Jt,be);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,hn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gs),I.pixelStorei(I.UNPACK_SKIP_ROWS,un),I.pixelStorei(I.UNPACK_SKIP_IMAGES,or),Tt===0&&q.generateMipmaps&&I.generateMipmap(Te),ct.unbindTexture()},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,ct.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Yt=(s,t,e)=>s<t?t:s>e?e:s,qt=(s,t,e)=>s+(t-s)*e,Mn=s=>s<0?0:s>1?1:s,Ee=s=>(s=s<0?0:s>1?1:s,s*s*(3-2*s));function ui(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var _l=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Qe(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=_l(e,n),a=_l(e+1,n),l=_l(e,n+1),c=_l(e+1,n+1);return(o+(a-o)*i+(l-o)*r+(o-a-l+c)*i*r)*2-1}var io=(s,t)=>Qe(s,t)*.55+Qe(s*2.13+7.1,t*2.13-3.3)*.29+Qe(s*4.3-1.7,t*4.3+9.2)*.16,uh=400,yl={tertiary:{w:8,raise:.95,cost:1,main:1},unclassified:{w:6,raise:.5,cost:1.12,main:1},residential:{w:5.6,raise:.16,cost:1.28,main:1},service:{w:3.9,raise:.08,cost:1.5,main:1},track:{w:3.5,raise:.03,cost:1.6,main:0}},qx=[[-1160,-4940,520,900,.9],[-1645,1690,420,1e3,.95],[-1350,4100,480,560,.95],[-150,5050,820,950,1],[500,7920,980,640,.9],[-1500,9700,1500,520,.8],[4200,11300,420,900,.8],[5800,2600,300,2300,.7],[4200,-700,900,420,.6],[3900,-7e3,2800,360,.8],[-1300,-6500,1500,420,.75],[6200,-8300,900,900,.8],[6500,7200,2600,300,.8],[-4300,2300,700,500,.7]],Yx=[[-100,1900,330,760,.35,1],[600,3900,240,520,.6,2],[3300,-8700,380,420,.1,1],[3200,8100,520,330,-.2,2],[-3300,4700,360,520,.15,2],[-3700,-4700,300,520,.05,2],[1900,-5300,260,560,.3,3],[-1500,-8300,430,360,.2,2],[2600,3900,420,520,.4,2],[5e3,5200,520,380,.1,1],[-3900,-300,300,420,.3,2],[1200,10100,520,420,.1,2]];function Pf(s){let{x0:t,z0:e,nx:n,nz:i,step:r}=s,o=t+(n-1)*r,a=e+(i-1)*r,l=typeof atob=="function"?atob(s.heights):Buffer.from(s.heights,"base64").toString("binary"),c=new Float32Array(n*i);for(let R=0;R<c.length;R++){let H=s.base+(l.charCodeAt(2*R)+256*l.charCodeAt(2*R+1))/10,K=Math.max(0,H-465);c[R]=H+.45*K*K/(K+90)-uh}let h=(R,H)=>c[Yt(H,0,i-1)*n+Yt(R,0,n-1)];function u(R,H){let K=(R-t)/r,_=(H-e)/r,v=Math.floor(K),L=Math.floor(_),B=K-v,Y=_-L,V=B*B,$=V*B,j=Y*Y,ot=j*Y,gt=(1-3*B+3*V-$)/6,st=(4-6*V+3*$)/6,dt=(1+3*B+3*V-3*$)/6,vt=$/6,Rt=[(1-3*Y+3*j-ot)/6,(4-6*j+3*ot)/6,(1+3*Y+3*j-3*ot)/6,ot/6],mt=0;for(let F=0;F<4;F++){let ft=L+F-1;mt+=Rt[F]*(gt*h(v-1,ft)+st*h(v,ft)+dt*h(v+1,ft)+vt*h(v+2,ft))}let Pt=Math.max(t-R,R-o,e-H,H-a,0);if(Pt>0){let F=Ee(Pt/2500),ft=R<t?1:.35;mt+=F*(io(R*35e-5,H*35e-5)*130*ft+io(R*.0012,H*.0012)*45*ft)}return mt}let f=128,d=Math.ceil((o-t)/f)+2,m=Math.ceil((a-e)/f)+2,x=(R,H)=>{let K=Math.floor((R-t)/f),_=Math.floor((H-e)/f);return K<0||_<0||K>=d||_>=m?-1:_*d+K},g=new Array(d*m),p=new Array(d*m),M=new Array(d*m),w=new Array(d*m),y=(R,H,K,_,v,L)=>{for(let B=Math.max(0,Math.floor((K-e)/f));B<=Math.min(m-1,Math.floor((v-e)/f));B++)for(let Y=Math.max(0,Math.floor((H-t)/f));Y<=Math.min(d-1,Math.floor((_-t)/f));Y++)(R[B*d+Y]??=[]).push(L)},A=s.roads.map((R,H)=>({id:H,p:R.p,kind:yl[R.k]?R.k:"track",ref:R.ref,bridge:!!R.b,...yl[R.k]||yl.track}));A.push({id:A.length,p:[[-3027.7,2580.7],[-2997,2583.9],[-2981.3,2555.7]],kind:"residential",ref:"",bridge:!1,...yl.residential});let T=[];for(let R of A)for(let H=1;H<R.p.length;H++){let K=R.p[H-1],_=R.p[H],v=_[0]-K[0],L=_[1]-K[1],B=v*v+L*L;if(B<.01)continue;let Y={a:K,b:_,vx:v,vz:L,l2:B,r:R,w:R.w,yaw:Math.atan2(v,-L)};T.push(Y),y(g,Math.min(K[0],_[0])-26,Math.min(K[1],_[1])-26,Math.max(K[0],_[0])+26,Math.max(K[1],_[1])+26,Y)}function C(R,H,K){let _=null,v=1e18,L=g[x(R,H)];if(L)for(let B of L){if(K&&!K(B))continue;let Y=Yt(((R-B.a[0])*B.vx+(H-B.a[1])*B.vz)/B.l2,0,1),V=B.a[0]+Y*B.vx,$=B.a[1]+Y*B.vz,j=(R-V)**2+(H-$)**2;j<v&&(v=j,_={s:B,x:V,z:$,d:0,yaw:B.yaw,w:B.w,kind:B.r.kind})}return _&&(_.d=Math.sqrt(v)),_}function P(R,H,K){let _=null,v=1e18;for(let L of T){if(K&&!K(L))continue;let B=Yt(((R-L.a[0])*L.vx+(H-L.a[1])*L.vz)/L.l2,0,1),Y=L.a[0]+B*L.vx,V=L.a[1]+B*L.vz,$=(R-Y)**2+(H-V)**2;$<v&&(v=$,_={s:L,x:Y,z:V,yaw:L.yaw,w:L.w,kind:L.r.kind})}return _&&(_.d=Math.sqrt(v)),_}let b=s.water.map((R,H)=>{let K=1e9,_=-1e9,v=1e9,L=-1e9;for(let vt of R)K=Math.min(K,vt[0]),_=Math.max(_,vt[0]),v=Math.min(v,vt[1]),L=Math.max(L,vt[1]);let B=R.map(vt=>u(vt[0],vt[1])).sort((vt,Rt)=>vt-Rt),Y=H<5,V=B[Math.floor(B.length*(Y?.35:.2))]-(Y?.2:.3),$=72,j=Y?10:5,ot=Math.ceil((_-K+2*$)/j)+1,gt=Math.ceil((L-v+2*$)/j)+1,st=new Float32Array(ot*gt);for(let vt=0;vt<gt;vt++)for(let Rt=0;Rt<ot;Rt++){let mt=K-$+Rt*j,Pt=v-$+vt*j,F=1e18,ft=!1;for(let Et=0,Ft=R.length-1;Et<R.length;Ft=Et++){let[xt,at]=R[Et],[Ot,Zt]=R[Ft];at>Pt!=Zt>Pt&&mt<(Ot-xt)*(Pt-at)/(Zt-at)+xt&&(ft=!ft);let Gt=Ot-xt,ne=Zt-at,Ge=Yt(((mt-xt)*Gt+(Pt-at)*ne)/(Gt*Gt+ne*ne||1),0,1);F=Math.min(F,(mt-xt-Ge*Gt)**2+(Pt-at-Ge*ne)**2)}st[vt*ot+Rt]=(ft?-1:1)*Math.sqrt(F)}let dt={i:H,p:R,l:K-$,t:v-$,r:_+$,b:L+$,gx:ot,gz:gt,st:j,sd:st,level:V,big:Y,maxD:Y?4.2:1.1,name:s.lakes[H]||"",x:(K+_)/2,z:(v+L)/2};return y(M,dt.l,dt.t,dt.r,dt.b,dt),dt});function S(R,H,K){let _=(H-R.l)/R.st,v=(K-R.t)/R.st,L=Math.floor(_),B=Math.floor(v);if(L<0||B<0||L>=R.gx-1||B>=R.gz-1)return 99;let Y=_-L,V=v-B,$=B*R.gx+L;return qt(qt(R.sd[$],R.sd[$+1],Y),qt(R.sd[$+R.gx],R.sd[$+R.gx+1],Y),V)}let D=A.filter(R=>R.bridge).map(R=>{let H=R.p[0],K=R.p.at(-1),_=Math.hypot(K[0]-H[0],K[1]-H[1]);return{r:R,x:(H[0]+K[0])/2,z:(H[1]+K[1])/2,len:_,ux:(K[0]-H[0])/_,uz:(K[1]-H[1])/_}}),z=s.streams.map((R,H)=>{let K=[];for(let[$,j]of R.p)(!K.length||Math.hypot(K.at(-1)[0]-$,K.at(-1)[1]-j)>2)&&K.push([$,j]);for(let $=0;$<3;$++)K=K.map((j,ot)=>ot&&ot<K.length-1?[(K[ot-1][0]+2*j[0]+K[ot+1][0])/4,(K[ot-1][1]+2*j[1]+K[ot+1][1])/4]:j);let _=[];for(let $=0;$<K.length-1;$++){let j=K[Math.max(0,$-1)],ot=K[$],gt=K[$+1],st=K[Math.min(K.length-1,$+2)],dt=Math.max(1,Math.round(Math.hypot(gt[0]-ot[0],gt[1]-ot[1])/7));for(let vt=0;vt<dt;vt++){let Rt=vt/dt,mt=Pt=>.5*(2*ot[Pt]+(gt[Pt]-j[Pt])*Rt+(2*j[Pt]-5*ot[Pt]+4*gt[Pt]-st[Pt])*Rt*Rt+(3*ot[Pt]-j[Pt]-3*gt[Pt]+st[Pt])*Rt*Rt*Rt);_.push([mt(0),mt(1)])}}let v=_.map(($,j)=>{let ot=_[Math.max(0,j-3)],gt=_[Math.min(_.length-1,j+3)],st=gt[0]-ot[0],dt=gt[1]-ot[1],vt=Math.hypot(st,dt)||1,Rt=Qe(j*.045+H*50,3.3)*R.w*.9;return[$[0]-dt/vt*Rt,$[1]+st/vt*Rt]});for(let $ of D){let j=-1,ot=240;if(v.forEach((dt,vt)=>{let Rt=Math.hypot(dt[0]-$.x,dt[1]-$.z);Rt<ot&&(ot=Rt,j=vt)}),j<0||$.st!==void 0&&$.ds<ot)continue;$.st=H,$.ds=ot,$.k=j;let gt=$.x-v[j][0],st=$.z-v[j][1];for(let dt=Math.max(0,j-60);dt<Math.min(v.length,j+60);dt++){let vt=Math.exp(-(((dt-j)*7/110)**2));v[dt][0]+=gt*vt,v[dt][1]+=st*vt}}let L=v.length,B=new Array(L),Y=1e9,V=R.w>15;for(let $=0;$<L;$++){let j=v[$],ot=v[Math.max(0,$-1)],gt=v[Math.min(L-1,$+1)],st=gt[0]-ot[0],dt=gt[1]-ot[1],vt=Math.hypot(st,dt)||1,Rt=1e9;for(let mt of[-26,-13,0,13,26])Rt=Math.min(Rt,u(j[0]-dt/vt*mt,j[1]+st/vt*mt));Y=Math.min(Y,Rt-(V?.75:.45)),B[$]={x:j[0],z:j[1],y:Y,r:Math.max(V?1.7:1.2,R.w/2*(.16+.84*Ee($/(V?1500:700)))*(1+.16*Qe($*.09,H*9+.5)+.1*Math.sin($*.31))),tx:st/vt,tz:dt/vt,dep:(V?.62:.34)*(.4+.6*Ee($/900))*(1+.45*Qe($*.05,H*7+20))}}for(let $=0;$<4;$++)for(let j=1;j<L-1;j++)B[j].y=Math.min(B[j-1].y,(B[j-1].y+B[j].y*2+B[j+1].y)/4);for(let $=1;$<L;$++){let j=B[$-1],ot=B[$],gt={a:j,b:ot,vx:ot.x-j.x,vz:ot.z-j.z,main:V};gt.l2=gt.vx*gt.vx+gt.vz*gt.vz||.01;let st=R.w/2+34;y(p,Math.min(j.x,ot.x)-st,Math.min(j.z,ot.z)-st,Math.max(j.x,ot.x)+st,Math.max(j.z,ot.z)+st,gt)}return{name:R.name,w:R.w,pts:B,main:V}});function k(R,H,K=p[x(R,H)]){if(!K)return null;let _=1e18,v=null,L=0;for(let V of K){let $=Yt(((R-V.a.x)*V.vx+(H-V.a.z)*V.vz)/V.l2,0,1),j=(R-V.a.x-$*V.vx)**2+(H-V.a.z-$*V.vz)**2;j<_&&(_=j,v=V,L=$)}let B=v.a,Y=v.b;return{d:Math.sqrt(_),y:qt(B.y,Y.y,L),r:qt(B.r,Y.r,L),dep:qt(B.dep,Y.dep,L),main:v.main,tx:B.tx,tz:B.tz}}let X=D.map(R=>{let H=k(R.x,R.z),K=H?H.r:5,_=Math.max(R.len/2,Math.min(K+5,R.len/2+13),6),v=H?H.y:u(R.x,R.z)-1.5,L={x:R.x,z:R.z,ux:R.ux,uz:R.uz,hl:_,w:R.r.w/2+.35,y:Math.max(v+(H?.main?2.35:1.7),u(R.x,R.z)+.75),yaw:Math.atan2(R.ux,-R.uz),r:R.r,level:v};return y(w,R.x-110,R.z-110,R.x+110,R.z+110,L),L}),G=s.villages.map(R=>({...R}));G.push({name:"\u041C\u0443\u0441\u0442\u0430\u0435\u0432\u043E",x:-4470,z:7707,south:1},{name:"\u041D\u0430\u0437\u0430\u0440\u043E\u0432\u043E",x:-2642,z:10240,south:1});let Z=ui(77),U=s.buildings.map(R=>R.slice()),W=(R,H,K)=>{let _=C(R,H);return _&&_.d<K};for(let[R,H,K,_]of[[13,-2919,10215,.025],[10,-4642,7493,.83]])for(let v=0;v<R;v++)for(let L of[-1,1]){let B=31*(v-R*.5),Y=(20+Z()*4)*L,V=H+Math.sin(_)*B+Math.cos(_)*Y,$=K+Math.cos(_)*B-Math.sin(_)*Y;U.some(j=>Math.hypot(V-j[0],$-j[1])<20)||W(V,$,13)||U.push([V,$,9+Z()*3,7+Z()*2.4,_-Math.PI/2])}let nt=(R,H,K)=>{let _=k(R,H);if(_&&_.d<_.r+K)return!0;for(let v of M[x(R,H)]||[])if(S(v,R,H)<K)return!0;return!1},pt=U.filter(R=>!nt(R[0],R[1],6)&&!W(R[0],R[1],2.5)),St=new Float32Array(n*i),zt=new Float32Array(n*i),it=(R,H,K,_,v)=>{let L=Math.round((H-t)/r),B=Math.round((K-e)/r);for(let Y=-v;Y<=v;Y++)for(let V=-v;V<=v;V++){let $=L+V,j=B+Y;$<0||j<0||$>=n||j>=i||(R[j*n+$]+=_*Math.max(0,1-Math.hypot(V,Y)/(v+.6)))}};for(let R of pt)it(St,R[0],R[1],.75,2);for(let R of s.trees)it(zt,R[0],R[1],.16,1);let _t=(R,H,K)=>{let _=Yt((H-t)/r,0,n-1.001),v=Yt((K-e)/r,0,i-1.001),L=_|0,B=v|0,Y=_-L,V=v-B,$=B*n+L;return qt(qt(R[$],R[$+1],Y),qt(R[$+n],R[$+n+1],Y),V)},At=new Float32Array(n*i);for(let R=0;R<i;R++)for(let H=0;H<n;H++)At[R*n+H]=Math.hypot(h(H+1,R)-h(H-1,R),h(H,R+1)-h(H,R-1))/(2*r);let Q=(R,H)=>_t(At,R,H),rt=(R,H)=>Math.min(1,_t(St,R,H));function wt(R,H,K=u(R,H)){let _=K+uh,v=Q(R,H),L=io(R*.0011+3,H*.0011-8)*1.5+(_-505)/105+(R<-5200?.38:0)-.35*v-(kt(R,H)?.35:0);return L=Ee((L-.12)*1.7),L*=1-Math.min(1,rt(R,H)*3),L*=1-Ut(R,H).w,Math.max(L,Math.min(1,_t(zt,R,H)))}let kt=(R,H)=>h(Math.round((R-t)/r),Math.round((H-e)/r)-1)>h(Math.round((R-t)/r),Math.round((H-e)/r)+1);function Ut(R,H){for(let K of Yx){let _=R-K[0],v=H-K[1];if(Math.abs(_)>1e3||Math.abs(v)>1e3)continue;let L=Math.cos(K[4]),B=Math.sin(K[4]),Y=Math.abs(_*L+v*B)-K[2],V=Math.abs(-_*B+v*L)-K[3],$=Math.max(Y,V)+Qe(R*.02,H*.02)*14;if($<0)return{w:Ee(-$/16),type:K[5],a:K[4]}}return ee}let ee={w:0,type:0,a:0};function le(R,H){let K=0;for(let _ of qx){let v=((R-_[0])/_[2])**2+((H-_[1])/_[3])**2;v<1.6&&(K=Math.max(K,_[4]*Ee((1.35-v)*1.1)))}return K}let I={y:0,rw:0,road:null,edge:99,level:-1e9,wet:0,stream:null,lake:null,base:0,rock:0};function lt(R,H,K=0){let _=u(R,H),v=x(R,H);I.base=_,I.rw=0,I.road=null,I.edge=99,I.level=-1e9,I.wet=0,I.stream=null,I.lake=null;let L=Q(R,H),B=_+uh,Y=rt(R,H),V=Mn((B-500)/170),$=(.22+L*5+V*2.6)*(1-.85*Y),j=io(R*.011,H*.011),ot=Qe(R*.047+4,H*.047),gt=Ee((L-.2)*4+V*.5+j*.6-.35);I.rock=gt;let st=_+j*$+ot*$*.22+Qe(R*.19,H*.19)*.05*(1-Y*.6);if(gt>.02){let dt=1-Math.abs(Qe(R*.021+9,H*.021));st+=gt*(dt*dt*3.4-1.2+(1-Math.abs(Qe(R*.07,H*.07)))*.9)}if(v>=0){let dt=M[v];if(dt)for(let mt of dt){let Pt=S(mt,R,H)+Qe(R*.05,H*.05)*2.2;if(!(Pt>58))if(I.lake=mt,I.level=mt.level,Pt<=0)st=mt.level-Math.min(mt.maxD,.04-Pt*(mt.big?.055:.09)+Math.max(0,-Pt-25)*.05),I.wet=1;else{let F=Ee(Pt/55),ft=Math.max(st,mt.level+.12+Math.min(Pt*.035,.7));st=qt(mt.level+.03+Pt*.045,ft,F),I.wet=1-Ee(Pt/14)}}let vt=p[v]?k(R,H,p[v]):null;if(vt){let mt=vt.main?17:10,Pt=vt.d+Qe(R*.09,H*.09)*1.3;if(Pt<vt.r+mt){I.stream=vt;let F=(Pt-vt.r)/mt,ft;if(F<=0){let Et=1-(Pt/vt.r)**2;ft=vt.y-vt.dep*Math.max(.05,Math.pow(Math.max(0,Et),.7))+Qe(R*.35,H*.35)*.05}else ft=qt(vt.y+.02+F*.5,Math.max(st,vt.y+.3),Ee(F));I.lake&&I.wet>.5&&I.level>vt.y-1.5||(st=ft,I.wet=Math.max(I.wet,1-Ee(F*2.2)),I.level=vt.y)}}let Rt=g[v];if(Rt){let mt=0,Pt=0,F=1,ft=null,Et=1e9,Ft=0,xt=w[v],at=0,Ot=0,Zt=0;if(xt)for(let Gt of xt){let ne=R-Gt.x,Ge=H-Gt.z,ke=Math.abs(ne*Gt.ux+Ge*Gt.uz),wn=Math.abs(-ne*Gt.uz+Ge*Gt.ux),Cn=Math.hypot(Math.max(0,ke-Gt.hl),Math.max(0,wn-Gt.w)),Vn=Ee(1-Cn/62);Vn>at&&(at=Vn,Ot=Gt.y),ke<Gt.hl-.4&&wn<Gt.w+9&&(Zt=1)}for(let Gt of Rt){let ne=Yt(((R-Gt.a[0])*Gt.vx+(H-Gt.a[1])*Gt.vz)/Gt.l2,0,1),Ge=Math.hypot(R-Gt.a[0]-ne*Gt.vx,H-Gt.a[1]-ne*Gt.vz),ke=Ge-Gt.w/2;if(ke<Et&&(Et=ke,ft=Gt),ke>24)continue;let wn=_+Gt.r.raise;at>0&&(wn=qt(wn,Ot-.02,at)),Gt.r.main&&I.level>-1e8&&I.wet>0&&(wn=Math.max(wn,I.level+.9));let Cn=2.2+Math.min(20,Math.abs(wn-st)*1.9),Vn=1-Ee((ke-.25)/Cn);if(Vn<=0)continue;let Gn=Gt.r.main?Vn:Vn*(1-I.wet*(1-Math.min(1,at*3)));if(Gn>mt&&(mt=Gn),Gn>0){let ho=wn*Gn;Pt+=ho*Gn,Ft+=Gn*Gn}}if(Ft>0&&!Zt){let Gt=Pt/Ft,ne=Et<.35?1:0;st=qt(st,Gt,mt),ne&&K&&(st-=K)}I.rw=Zt?0:mt,I.edge=Et,I.road=ft}}return I.y=st,I}function ut(R,H){let K=w[x(R,H)];if(K)for(let _ of K){let v=R-_.x,L=H-_.z;if(Math.abs(v*_.ux+L*_.uz)<=_.hl+.3&&Math.abs(-v*_.uz+L*_.ux)<=_.w+.25)return _}return null}let ht=(R,H)=>lt(R,H).y;function ct(R,H,K=1e9){let _=ut(R,H);if(_&&K>_.y-1.1)return _.y;let v=lt(R,H);return v.y+(v.edge<0&&v.rw>.95?.035*Mn(-v.edge):0)}function Mt(R,H){let K=x(R,H);if(K<0)return-1e9;for(let v of M[K]||[])if(S(v,R,H)<4)return v.level;let _=k(R,H);return _&&_.d<_.r+3?_.y:-1e9}function yt(R,H,K){let _=Q(R,H),v=wt(R,H,K.base),L=Ut(R,H),B=io(R*.006+20,H*.006),Y=Qe(R*.031,H*.031),V=le(R,H),$=k(R,H);$&&(V=Math.max(V,Mn(1.15-($.d-$.r)/95))),K.lake&&(V=Math.max(V,.75)),V=.07+V*.95+B*.28+Y*.1+rt(R,H)*.45+v*.45-_*.5;let j=Ee(K.rock*1.25+Y*.25-.28)*(1-.55*v),ot=0;if(K.stream&&K.wet>0?ot=Math.max(ot,Ee(K.wet*1.4-.2+Y*.3)):K.wet>0&&(ot=Math.max(ot,Ee(K.wet*1.3-.15))),K.road){let gt=K.road.r.main?1:.55;ot=Math.max(ot,gt*Ee(1.05-K.edge/(K.road.r.kind==="tertiary"?3.2:1.8)+Y*.35))}return ot=Math.max(ot,rt(R,H)*Mn(.22+Y*.7+B*.4)),L.w&&(L.type===1?(ot=Math.max(ot,L.w*(.82+.1*Y)),V*=1-L.w):L.type===3?(ot=Math.max(ot,L.w*.9),j=Math.max(j,L.w*Ee(B+.3)*.6)):V=qt(V,.1+.12*Y,L.w)),[Mn(V),Mn(j),Mn(ot),Mn(v)]}return{D:s,H:c,base:u,point:lt,ground:ht,drive:ct,deckAt:ut,waterLevel:Mt,streamAt:k,lakeSD:S,lakeG:M,cell:x,nearest:C,nearestWide:P,splat:yt,forest:wt,field:Ut,meadow:le,slope:Q,village:rt,roads:A,segs:T,lakes:b,streams:z,bridges:X,villages:G,houses:pt,x0:t,z0:e,xmax:o,zmax:a,near:W,wetAt:nt}}var Wt={uTime:{value:0},uSnow:{value:0},uWet:{value:0},uNight:{value:0},uCloud:{value:1},tNoise:{value:null},uSun:{value:new N(0,1,0)},uSunCol:{value:new jt(1,1,1)},uAmb:{value:new jt(1,1,1)},tSky:{value:null},uSkyRot:{value:0},uFog:{value:new jt},uFogD:{value:1e-4},uSkyGain:{value:1},uNear:{value:120},uCam:{value:new N},uCar:{value:new N}},Lf=`uniform sampler2D tNoise;uniform float uTime,uSnow,uWet,uNight,uCloud;
float cloudSh(vec2 w){float c=texture2D(tNoise,w/5200.+uTime*.0011).r*.65+texture2D(tNoise,w/1900.-uTime*.0006).g*.35;return 1.-uCloud*.42*smoothstep(.52,.68,c);}`,Df=`uniform sampler2D tSky;uniform float uSkyRot,uSkyGain,uNight2;
vec3 skyTex(vec3 d,float lod){float a=atan(d.z,d.x)/6.2831853+.5+uSkyRot;float v=acos(clamp(d.y,-.02,1.))/3.14159265;return textureLod(tSky,vec2(a,1.-v*2048./1056.),lod).rgb*uSkyGain;}`;function On(s,t){return s.onBeforeCompile=e=>{for(let n in Wt)e.uniforms[n]=Wt[n];t.uniforms&&Object.assign(e.uniforms,t.uniforms),e.vertexShader=(t.vh||"")+`
`+e.vertexShader,e.fragmentShader=Lf+`
`+(t.fh||"")+`
`+e.fragmentShader;for(let[n,i]of t.v||[])e.vertexShader=e.vertexShader.replace(n,i);for(let[n,i]of t.f||[])e.fragmentShader=e.fragmentShader.replace(n,i)},s.customProgramCacheKey=()=>t.key,s}var rs="#include <worldpos_vertex>",tr=`vec4 wp0=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp0=instanceMatrix*wp0;
#endif
wp0=modelMatrix*wp0;vW=wp0.xyz;
#include <worldpos_vertex>`,Ml=class{constructor(t,e,n,i){this.G=e,this.pool=n,this.A=i;let r=this.r=new gl({canvas:t,antialias:!0,powerPreference:"high-performance"});r.toneMapping=Aa,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=va,this.scene=new Yi,this.cam=new ze(62,1,.12,26e3),this.scene.fog=new Ir(16777215,1e-4),this.hemi=new Yr(16777215,8947848,1),this.sun=new Jr(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:10,far:420}),this.sun.shadow.normalBias=.06,this.sun.shadow.bias=-4e-4,this.scene.add(this.hemi,this.sun,this.sun.target),this.quality={px:1.5,grass:1,view:1,near:150,shadow:1},this.noiseTex(),this.loadTex(),this.sky(),this.terrainInit(),this.roadInit(),this.waterInit(),this.vegInit(),this.grassInit(),this.villageInit(),this.partInit(),this.season={snow:0,wet:0},this.colGrid=new Map,this.focus=new N}noiseTex(){let e=new Uint8Array(262144),n=ui(4),i=[];for(let h=0;h<4;h++){let u=new Float32Array(65536);for(let m=0,x=[4,4,8,16][h],g=1;m<5&&x<=128;m++,x*=2,g*=.52){let p=new Float32Array(x*x);for(let M=0;M<p.length;M++)p[M]=n();for(let M=0;M<256;M++)for(let w=0;w<256;w++){let y=w/256*x,A=M/256*x,T=y|0,C=A|0,P=Ee(y-T),b=Ee(A-C),S=(D,z)=>p[z%x*x+D%x];u[M*256+w]+=g*qt(qt(S(T,C),S(T+1,C),P),qt(S(T,C+1),S(T+1,C+1),P),b)}}let f=1e9,d=-1e9;for(let m of u)f=Math.min(f,m),d=Math.max(d,m);i.push(u.map(m=>(m-f)/(d-f)))}for(let h=0;h<256*256;h++)for(let u=0;u<4;u++)e[h*4+u]=i[u][h]*255;let r=new Yn(e,256,256);r.wrapS=r.wrapT=qn,r.magFilter=je,r.minFilter=_n,r.generateMipmaps=!0,r.needsUpdate=!0,Wt.tNoise.value=r;let o=new Uint8Array(256*256*4),a=i[3],l=i[2];for(let h=0;h<256;h++)for(let u=0;u<256;u++){let f=(p,M)=>{let w=(M+256)%256*256+(p+256)%256;return a[w]*.7+l[w]*1.3},d=(f(u-1,h)-f(u+1,h))*4,m=(f(u,h-1)-f(u,h+1))*4,x=Math.hypot(d,m,1),g=(h*256+u)*4;o[g]=(d/x*.5+.5)*255,o[g+1]=(m/x*.5+.5)*255,o[g+2]=(1/x*.5+.5)*255,o[g+3]=255}let c=this.waveTex=new Yn(o,256,256);c.wrapS=c.wrapT=qn,c.magFilter=je,c.minFilter=_n,c.generateMipmaps=!0,c.needsUpdate=!0}loadTex(){let t=Math.min(8,this.r.capabilities.getMaxAnisotropy());this.T={};for(let e in this.A.img){let n=new We(this.A.img[e]);n.wrapS=n.wrapT=qn,n.anisotropy=t,e.startsWith("n_")||(n.colorSpace=Le),e.startsWith("sky")&&(n.wrapT=Xn,n.minFilter=_n),n.needsUpdate=!0,this.T[e]=n}}sky(){this.skyU={uNight2:{value:0},uStorm:{value:0},uDisc:{value:1}};let t=new Ne({side:Xe,depthWrite:!1,uniforms:{...this.skyU,tSky:Wt.tSky,uSkyRot:Wt.uSkyRot,uSkyGain:Wt.uSkyGain,uFog:Wt.uFog,uSun:Wt.uSun,uSunCol:Wt.uSunCol,uTime:Wt.uTime},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Df+`uniform float uDisc,uTime;uniform vec3 uFog,uSun,uSunCol;varying vec3 d;float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   void main(){vec3 v=normalize(d);vec3 c;if(uNight2>.5){float t=max(v.y,0.);c=mix(vec3(.022,.034,.062),vec3(.004,.007,.019),pow(t,.5));vec3 q=v*230.,i=floor(q);float s=h(i);vec3 o=fract(q)-.5;c+=vec3(.9,.95,1.)*step(.9965,s)*smoothstep(.42,.0,length(o))*(.35+.65*fract(s*917.))*smoothstep(.02,.25,v.y);float g=max(0.,1.-abs(dot(v,normalize(vec3(.5,.35,-.79))))*3.2);c+=vec3(.022,.024,.034)*g*g*(.5+h(floor(v*60.))*.25);
    float k=dot(v,uSun);c+=vec3(.86,.9,1.)*smoothstep(.99955,.99968,k)*.9+vec3(.2,.26,.4)*pow(max(k,0.),180.)*.35;}
    else{c=skyTex(v,0.);float k=max(dot(v,uSun),0.);c+=uSunCol*uDisc*(pow(k,900.)*1.4+pow(k,24.)*.10);}
    c=mix(uFog,c,smoothstep(-.005,.13,v.y));gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});this.skyM=new oe(new Ji(20,48,24),t),this.skyM.frustumCulled=!1,this.skyM.renderOrder=-10,this.scene.add(this.skyM),this.pm=new js(this.r)}setClimate(t,e,n){let i=t==="winter",r=e==="wet",o=n==="night",a=n==="evening",l=n==="morning";this.season={snow:i?1:0,wet:r?1:0,night:o,storm:r},Wt.uSnow.value=i?1:0,Wt.uWet.value=r&&!i?1:0,Wt.uNight.value=o?1:a||l?.25:0,Wt.uCloud.value=r||o?0:a||l?.45:1;let c=r?["sky_storm",.601,42,.62]:a||l?["sky_eve",.566,a?11:16,1.05]:["sky_day",.597,49.2,1.06],h=(o?38:c[2])*Math.PI/180,u=a?-2.75:l?.35:o?-1.2:-1.05;Wt.tSky.value=this.T[c[0]],Wt.uSkyGain.value=o?.03:c[3],Wt.uSkyRot.value=c[1]-.5-u/6.2831853,Wt.uSun.value.set(Math.cos(h)*Math.cos(u),Math.sin(h),Math.cos(h)*Math.sin(u)),this.skyU.uNight2.value=o?1:0,this.skyU.uDisc.value=r?0:1;let f=(A,T=1)=>new jt(A).multiplyScalar(T),d=o?f(10336511,.42):r?f(15133941,.85):a?f(16756848,2.7):l?f(16764828,2.6):f(16773336,3.25),m=o?f(5073064,.42):r?f(13030114,1.75):a?f(12174566,1.15):l?f(12899054,1.3):f(13623543,1.55),x=o?f(1382948,.6):i?f(13227236,1):a?f(8219218,.8):f(9207644,1);this.sun.color.copy(d),this.sun.intensity=1,this.hemi.color.copy(m),this.hemi.groundColor.copy(x),this.hemi.intensity=1,Wt.uSunCol.value.copy(d).multiplyScalar(.33),Wt.uAmb.value.copy(m);let g=f(o?659484:r?i?12174030:10003373:a?14726284:l?14929332:i?13425128:12372955);this.scene.fog.color.copy(g),Wt.uFog.value.copy(g),this.scene.fog.density=r?i?62e-5:42e-5:o?22e-5:a||l?11e-5:i?105e-6:85e-6,Wt.uFogD.value=this.scene.fog.density,this.r.toneMappingExposure=1;let p=new Yi,M=this.skyM.clone();p.add(M);let w=new oe(new Lr(19,24),new on({color:i?12109010:7300684}));w.rotation.x=-Math.PI/2,w.position.y=-1.5,o&&w.material.color.set(329484),p.add(w);let y=this.scene.environment;this.scene.environment=this.pm.fromScene(p,.01,.1,60).texture,this.scene.environmentIntensity=o?1.4:r?1.1:.95,y?.dispose(),this.impostors(),this.dirtyPatch=!0,this.waterM.uniforms.uIce.value=i?1:0}terrainInit(){this.chunks=new Map,this.root=new Ue,this.scene.add(this.root);let t=48,e=t+1,n=[];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=r*e+o,l=a+1,c=a+e,h=c+1;o+r&1?n.push(a,c,l,l,c,h):n.push(a,c,h,a,h,l)}for(let r=0;r<4;r++)for(let o=0;o<t;o++){let a=d=>r===0?d:r===1?(e-1)*e+d:r===2?d*e:d*e+e-1,l=e*e+r*e,c=a(o),h=a(o+1),u=l+o,f=l+o+1;r===0||r===3?n.push(c,h,u,h,f,u):n.push(c,u,h,h,u,f)}this.tIx=new $t(new Uint16Array(n),1);let i=this.T;this.terM=On(new Ie({color:16777215}),{key:"ter",uniforms:{tDry:{value:i.t_dry},tGreen:{value:i.t_green},tRock:{value:i.t_rock},tCliff:{value:i.t_cliff},tDirt:{value:i.t_dirt},tSnow:{value:i.t_snow},nG:{value:i.n_grass},nR:{value:i.n_rock}},vh:"attribute vec4 splat;varying vec4 vS;varying vec3 vW;varying float vNy;",v:[[rs,"vS=splat;vNy=normal.y;"+tr]],fh:`uniform sampler2D tDry,tGreen,tRock,tCliff,tDirt,tSnow,nG,nR;varying vec4 vS;varying vec3 vW;varying float vNy;vec3 gNrm;
   vec3 dt(sampler2D t,vec2 u,float f){vec3 m=textureLod(t,vec2(.5),10.).rgb;vec3 a=texture2D(t,u).rgb/m,b=texture2D(t,u.yx*.173+.31).rgb/m;return mix(mix(vec3(1.),b,.75),a*mix(vec3(1.),b,.4),f);}`,f:[["#include <map_fragment>",`vec2 w=vW.xz;float D=distance(vW,cameraPosition);float f=1.-smoothstep(25.,260.,D),n0=texture2D(tNoise,w/947.).r,n1=texture2D(tNoise,w/211.).g,n2=texture2D(tNoise,w/37.).b,n3=texture2D(tNoise,w/9.).a;
    vec3 cD=dt(tDry,w/3.7,f),cG=dt(tGreen,w/3.1,f),cR=dt(tRock,w/6.3,f),cE=dt(tDirt,w/2.9,f);
    vec3 dry=mix(vec3(.372,.292,.142),vec3(.275,.236,.118),n0*.9+n1*.35-.1);dry=mix(dry,vec3(.30,.205,.10),smoothstep(.55,.8,n1)*.45);
    vec3 grn=mix(vec3(.135,.17,.048),vec3(.19,.205,.07),n1);grn=mix(grn,vec3(.095,.135,.04),smoothstep(.5,.75,n0)*.6);
    vec3 fst=vec3(.062,.078,.028)*(.8+.5*n1);vec3 rck=mix(vec3(.245,.225,.195),vec3(.30,.255,.2),n1)*(.75+.5*n2);vec3 ert=mix(vec3(.27,.215,.15),vec3(.20,.152,.10),n0);
    float g=smoothstep(.12,.72,vS.x+(n1-.5)*.45+(n2-.5)*.28+(n3-.5)*.15),fo=smoothstep(.1,.75,vS.w+(n2-.5)*.3),ro=smoothstep(.28,.62,vS.y+(n2-.5)*.4+(n3-.5)*.25),di=smoothstep(.3,.68,vS.z+(n2-.5)*.32+(n3-.5)*.3);
    vec3 c=mix(dry*cD,grn*cG,g);c=mix(c,fst*mix(cG,vec3(1.),.3),fo*.8);c=mix(c,ert*cE,di);
    float st=1.-smoothstep(.72,.9,vNy);vec3 cl=vec3(1.);if(ro>.01||st>.01){vec3 m=textureLod(tCliff,vec2(.5),10.).rgb;cl=texture2D(tCliff,vec2(w.x*.8+w.y*.6,vW.y*1.5)/11.).rgb/m;}
    c=mix(c,rck*mix(cR,cl*vec3(.98,.95,.93),st),max(ro,st*.75));
    c*=.84+.32*n0;c*=mix(1.,.62,uWet);
    float sn=uSnow*smoothstep(.35,.62,vNy-st*.35-ro*.2+(n2-.5)*.3+.05)*(1.-di*.12);vec3 sc=vec3(.80,.85,.93)*mix(vec3(1.),texture2D(tSnow,w/4.).rgb/textureLod(tSnow,vec2(.5),9.).rgb,.35*f)*(.92+.12*n1);c=mix(c,sc*(1.-fo*.25),sn);
    vec2 tn=(mix(texture2D(nG,w/3.7).xy,texture2D(nR,w/6.3).xy,max(ro,di*.6))-.5)*2.;gNrm=vec3(tn.x,0.,-tn.y)*f*mix(.75,1.3,ro)*(1.-sn*.7)+vec3(n1-.5,0.,n2-.5)*.12;
    diffuseColor.rgb=c*cloudSh(w);`],["#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gNrm,0.)).xyz);"]]})}lodUpdate(){let t=this.focus,e=new Map,n=8192,i=[],r=(a,l,c)=>{let h=Math.max(0,Math.abs(t.x-a)-c/2),u=Math.max(0,Math.abs(t.z-l)-c/2),f=Math.hypot(h,u),d=a+","+l+","+c;if(c>64&&f<c*(c>512?.95:.8)*this.quality.view){let m=c/4,x=[[a-m,l-m],[a+m,l-m],[a-m,l+m],[a+m,l+m]],g=!0;for(let[p,M]of x){let w=p+","+M+","+c/2;e.set(w,1),this.need(p,M,c/2,f)||(g=!1)}if(g){for(let[p,M]of x)r(p,M,c/2);return}}e.set(d,1),this.need(a,l,c,f)&&i.push(d)};for(let a=-2;a<=2;a++)for(let l=-2;l<=2;l++){let c=a*n,h=l*n,u=c+","+h+","+n;e.set(u,1),r(c,h,n)}let o=new Set(i);for(let[a,l]of this.chunks)l.m&&(l.m.visible=o.has(a)),!e.has(a)&&l.m?(l.age=(l.age||0)+1,l.age>40&&(this.root.remove(l.m),l.m.geometry.dispose(),this.chunks.delete(a))):l.age=0;this.loadedChunks=i.length}need(t,e,n,i){let r=t+","+e+","+n,o=this.chunks.get(r);return o?!!o.m:(o={},this.chunks.set(r,o),this.pool.run({type:"chunk",x:t,z:e,size:n,n:48},i+(n>1e3?0:n*.1)).then(a=>{let l=new ce;l.setAttribute("position",new $t(a.pos,3)),l.setAttribute("normal",new $t(a.nor,3,!0)),l.setAttribute("splat",new $t(a.spl,4,!0)),l.setIndex(this.tIx),l.boundingBox=new Rn(new N(-n/2,a.lo,-n/2),new N(n/2,a.hi,n/2)),l.boundingSphere=l.boundingBox.getBoundingSphere(new pn);let c=new oe(l,this.terM);c.position.set(t,0,e),c.receiveShadow=n<=256,c.visible=!1,c.matrixAutoUpdate=!1,c.updateMatrix(),this.root.add(c),o.m=c}),!1)}roadInit(){this.roadT=new Map;let t=this.T;this.roadM=On(new Ie({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{key:"road",uniforms:{tGr:{value:t.t_gravel},tDi:{value:t.t_dirt},nR:{value:t.n_gravel}},vh:"attribute vec3 aR;varying vec3 vR,vW;",v:[[rs,"vR=aR;"+tr]],fh:"uniform sampler2D tGr,tDi,nR;varying vec3 vR,vW;vec3 gN2;",f:[["#include <map_fragment>",`vec2 w=vW.xz;float ax=abs(vR.x),n1=texture2D(tNoise,w/83.).g,n2=texture2D(tNoise,w/17.).b,n3=texture2D(tNoise,w/4.3).a,D=distance(vW,cameraPosition),f=1.-smoothstep(20.,200.,D);
    vec3 mg=textureLod(tGr,vec2(.5),10.).rgb,md=textureLod(tDi,vec2(.5),10.).rgb;vec3 gr=mix(vec3(1.),texture2D(tGr,w/2.3).rgb/mg*mix(vec3(1.),texture2D(tGr,w.yx/11.).rgb/mg,.35),mix(.45,1.,f)),di=mix(vec3(1.),texture2D(tDi,w/2.6).rgb/md,mix(.4,1.,f));
    float isT=step(1.5,vR.z),isH=1.-step(.5,vR.z);float wob=(texture2D(tNoise,vec2(vR.y/230.,.3)).r-.5)*.22;float x=vR.x+wob;
    float rut=isH>.5?exp(-pow(abs(abs(abs(x)-.45)-.2)/.085,2.)):exp(-pow(abs(abs(x)-.43)/.17,2.));
    vec3 c=mix(vec3(.25,.195,.13),vec3(.37,.31,.225),isH*.75+.2*n1);c=mix(c*di,c*gr,isH*.8+.15);c*=1.-rut*mix(.22,.12,isH)+(1.-rut)*isH*.1*n2;c*=.86+.28*n1;
    float ed=1.16-ax-(n2-.4)*.34-(n3-.5)*.2;float a=smoothstep(0.,.2,ed);if(isT>.5)a*=clamp(smoothstep(.12,.75,rut+(n2-.45)*.55+(n3-.5)*.4),0.,1.)*.95;else if(isH<.5)a*=mix(1.,smoothstep(.0,.45,rut+.35+(n2-.5)*.9),.65);
    float pud=uWet*smoothstep(.56,.66,texture2D(tNoise,w/23.).g+rut*.10);c*=mix(1.,.55,uWet);c=mix(c,vec3(.17,.2,.235),pud*.8);
    vec3 sc=mix(vec3(.66,.70,.77),vec3(.47,.49,.53),rut*.75+n3*.2)*mix(vec3(1.),gr,.18);c=mix(c,sc,uSnow);vec2 rn=texture2D(nR,w/2.3).xy-vec2(.722,.718);gN2=vec3(rn.x,0.,-rn.y)*2.*f*(1.-pud);
    a*=1.-smoothstep(3500.,5200.,D);diffuseColor=vec4(c*cloudSh(w),a);`],["#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gN2,0.)).xyz);"]]})}roadUpdate(){let e=this.focus,n=Math.floor(e.x/1024),i=Math.floor(e.z/1024);for(let r=-5;r<=5;r++)for(let o=-5;o<=5;o++){let a=(n+r)*1024+512,l=(i+o)*1024+1024/2,c=Math.hypot(Math.max(0,Math.abs(e.x-a)-1024/2),Math.max(0,Math.abs(e.z-l)-1024/2)),h=c>900?1:0;if(!(c>4800))for(let u of h?[1]:[0,1]){let f=a+","+l+","+u;if(!this.roadT.has(f)){let d={x:a,z:l,F:u};this.roadT.set(f,d),this.pool.run({type:"road",x:a,z:l,size:1024,far:u},c+(u?300:0)).then(m=>{if(d.ok=1,!m.i.length)return;let x=new ce;x.setAttribute("position",new $t(m.p,3)),x.setAttribute("normal",new $t(m.n,3)),x.setAttribute("aR",new $t(m.u,3)),x.setIndex(new $t(m.i,1));let g=d.m=new oe(x,this.roadM);g.position.set(a,0,l),g.receiveShadow=!u,g.renderOrder=u?1:2,g.visible=!1,this.scene.add(g)})}}}for(let[r,o]of this.roadT){let a=Math.hypot(Math.max(0,Math.abs(e.x-o.x)-512),Math.max(0,Math.abs(e.z-o.z)-512)),l=this.roadT.get(o.x+","+o.z+",0");o.m&&(o.m.visible=o.F?a>850||!l?.ok:a<=950),a>6500&&(o.m&&(this.scene.remove(o.m),o.m.geometry.dispose()),this.roadT.delete(r))}}waterInit(){this.waterM=new Ne({transparent:!0,side:Me,uniforms:{...this.skyU,tNoise:Wt.tNoise,uTime:Wt.uTime,tSky:Wt.tSky,uSkyRot:Wt.uSkyRot,uSkyGain:Wt.uSkyGain,uFog:Wt.uFog,uFogD:Wt.uFogD,uSun:Wt.uSun,uSunCol:Wt.uSunCol,uAmb:Wt.uAmb,tW:{value:this.waveTex},uIce:{value:0},uCar:Wt.uCar,tP:{value:null},uP:{value:new ye}},vertexShader:"attribute vec4 aW;varying vec4 vA;varying vec3 vW;void main(){vA=aW;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Df+`uniform sampler2D tNoise,tW,tP;uniform vec4 uP;uniform float uTime,uFogD,uIce;uniform vec3 uFog,uSun,uSunCol,uAmb;varying vec4 vA;varying vec3 vW;
   void main(){vec2 w=vW.xz;vec3 V=normalize(cameraPosition-vW);float D=distance(cameraPosition,vW),dep=vA.x,fl=vA.y;vec2 fw=vA.zw;{vec2 q=(w-uP.xy)/uP.w;float m=smoothstep(.49,.42,max(abs(q.x),abs(q.y)));if(m>0.){float t=vW.y-(uP.z+texture2D(tP,q+.5).r);dep=mix(dep,t,m);}}
    vec2 a,b;float t1=fract(uTime*.35),t2=fract(uTime*.35+.5);vec2 q=w/(fl>.5?3.2:7.);if(fl>.5){vec2 s1=texture2D(tW,q-fw*t1*.9).xy,s2=texture2D(tW,q-fw*t2*.9+.37).xy;a=mix(s1,s2,abs(1.-2.*t1));b=texture2D(tW,w/9.-fw*uTime*.16).xy;}else{a=texture2D(tW,q+uTime*vec2(.031,.017)).xy;b=texture2D(tW,w/19.-uTime*vec2(.008,.013)).xy;}
    vec2 n=(a+b-1.)*(fl>.5?.62:.42)/(1.+D*.0045);vec3 N=normalize(vec3(n.x,1.,n.y));
    if(uIce>.5){float c1=texture2D(tNoise,w/31.).a,c2=texture2D(tNoise,w/120.).b,cr=1.-smoothstep(.0,.018,abs(texture2D(tNoise,w/67.).g-.5));vec3 ic=mix(vec3(.42,.55,.66),vec3(.8,.86,.93),smoothstep(.38,.6,c2+c1*.25));ic=mix(ic,vec3(.85,.92,1.),cr*.35);vec3 L=ic*(uSunCol*3.*max(uSun.y,0.)*.32+uAmb*.33);vec3 R=skyTex(reflect(-V,vec3(0.,1.,0.)),4.);L=mix(L,uNight2>.5?uFog*2.:R,.28*pow(1.-max(V.y,0.),3.));gl_FragColor=vec4(mix(uFog,L,exp(-uFogD*uFogD*D*D)),1.);}
    else{float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 Rd=reflect(-V,N);Rd.y=abs(Rd.y)+.03;vec3 R=uNight2>.5?vec3(.012,.02,.04):skyTex(normalize(Rd),2.5);vec3 lit=uSunCol*3.*max(uSun.y,0.)*.3+uAmb*.33;
     vec3 body=mix(vec3(.20,.17,.095),fl>.5?vec3(.055,.085,.06):vec3(.03,.085,.105),1.-exp(-dep*1.5))*lit;vec3 H=normalize(uSun+V);float sp=pow(max(dot(N,H),0.),420.)*4.;
     float al=1.-exp(-dep*(fl>.5?3.2:2.2));al=mix(al,1.,F);vec3 c=mix(body,R,F)+uSunCol*sp;
     float fo=fl>.5?smoothstep(.62,.78,texture2D(tNoise,w/5.-fw*uTime*.3).a+(1.-smoothstep(.0,.3,dep))*.22)*smoothstep(.02,.1,dep)*.55:smoothstep(.12,.0,dep)*.25*texture2D(tNoise,w/3.+uTime*.01).a;c=mix(c,vec3(.85,.9,.92)*lit,fo);al=max(al,fo*.8);al*=smoothstep(.0,.13,dep);
     float k=exp(-uFogD*uFogD*D*D);gl_FragColor=vec4(mix(uFog,c,k),al);}
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});let t=this.G;this.water=new Ue,this.scene.add(this.water);let e=(n,i,r)=>{let o=new ce;o.setAttribute("position",new te(n,3)),o.setAttribute("aW",new te(i,4)),o.setIndex(r),o.computeBoundingSphere();let a=new oe(o,this.waterM);return a.renderOrder=3,this.water.add(a),a};for(let n of t.lakes){let i=n.big?18:6,r=Math.ceil((n.r-n.l)/i),o=Math.ceil((n.b-n.t)/i),a=[],l=[],c=[],h=new Map,u=(f,d)=>{let m=d*(r+1)+f;if(h.has(m))return h.get(m);let x=n.l+f*i,g=n.t+d*i;return a.push(x,n.level,g),l.push(n.level-t.ground(x,g),0,0,0),h.set(m,a.length/3-1),a.length/3-1};for(let f=0;f<o;f++)for(let d=0;d<r;d++){let m=n.l+(d+.5)*i,x=n.t+(f+.5)*i;if(t.lakeSD(n,m,x)>i*1.2)continue;let g=u(d,f),p=u(d+1,f),M=u(d,f+1),w=u(d+1,f+1);c.push(g,M,p,p,M,w)}e(a,l,c)}for(let n of t.streams){let i=n.pts;for(let r=0;r<i.length-1;r+=60){let o=[],a=[],l=[],c=Math.min(i.length-1,r+60),h=[-1.3,-.85,-.35,.35,.85,1.3],u=h.length;for(let f=r;f<=c;f++){let d=i[f];for(let m of h){let x=d.x-d.tz*m*d.r,g=d.z+d.tx*m*d.r;o.push(x,d.y,g),a.push(d.y-t.ground(x,g),1,d.tx,d.tz)}if(f>r)for(let m=0;m<u-1;m++){let x=(f-r)*u+m;l.push(x-u,x,x-u+1,x-u+1,x,x+1)}}e(o,a,l)}}}treeGeo(t,e){let n=ui(e),i=[],r=[],o=[],a=[],l=[],c=[],h=[],u=[],f=[],d=[],m=[[0,.5],[.5,.5],[0,0],[.5,0]][t],x=t===0?[.88,.86,.8]:t===2?[.62,.38,.22]:t===3?[.42,.33,.26]:[.4,.35,.28],g=(P,b,S,D,z=6,k=x)=>{let X=new N().subVectors(b,P),G=X.length(),Z=new N(1,0,0).cross(X).normalize(),U=new N().crossVectors(X,Z).normalize(),W=i.length/3;for(let[nt,pt,St]of[[P,S,0],[b,D,1]])for(let zt=0;zt<=z;zt++){let it=zt/z*6.2832,_t=Z.clone().multiplyScalar(Math.cos(it)).addScaledVector(U,Math.sin(it));i.push(nt.x+_t.x*pt,nt.y+_t.y*pt,nt.z+_t.z*pt),r.push(_t.x,_t.y,_t.z),a.push(zt/z,nt.y*6),o.push(...k)}for(let nt=0;nt<z;nt++){let pt=W+nt,St=pt+z+1;l.push(pt,St,pt+1,pt+1,St,St+1)}},p=(P,b,S,D,z,k)=>{let X=c.length/3,G=new N(-b.z,0,b.x);G.lengthSq()<.01&&G.set(1,0,0),G.normalize().applyAxisAngle(b,(n()-.5)*2.2);for(let[Z,U]of[[-.5,0],[.5,0],[.5,1],[-.5,1]]){let W=P.clone().addScaledVector(G,Z*S).addScaledVector(b,U*D);c.push(W.x,W.y,W.z);let nt=W.clone().sub(z);nt.y=nt.y*.8+.12,nt.normalize(),h.push(nt.x,nt.y,nt.z),f.push(m[0]+(Z+.5)*.5,m[1]+U*.5);let pt=k*(.72+.28*Yt(W.distanceTo(z)/.24,0,1.1));u.push(pt,pt,pt)}d.push(X,X+1,X+2,X,X+2,X+3)},M=(P,b,S)=>new N(P,b,S);if(t===1){for(let b=0;b<7;b++){let S=n()*6.28;g(M(0,0,0),M(Math.sin(S)*.22,.45+n()*.2,Math.cos(S)*.22),.014,.005,4)}for(let b=0;b<30;b++){let S=b*2.4,D=n(),z=.1+.26*Math.sqrt(n()),k=M(Math.sin(S)*z,.02+.42*D,Math.cos(S)*z);p(k,M(Math.sin(S)*.8,1.1-D*.3,Math.cos(S)*.8).normalize(),.44,.46,M(0,.3,0),.75+.25*D)}}else{let P=M((n()-.5)*.05,1,(n()-.5)*.05),b=M(0,-.02,0),S=t===0?.0135:t===2?.019:.016,D=5,z=k=>M(P.x*k+Math.sin(k*5+e)*.008,k,P.z*k+Math.cos(k*4+e)*.008);for(let k=1;k<=D;k++){let X=z(k/D*.96),G=t===2?[qt(.42,.72,k/D),qt(.32,.42,k/D),qt(.25,.22,k/D)]:t===0&&k===1?[.55,.52,.47]:x;g(b,X,S*(1.12-(k-1)/D),S*(1.12-k/D),6,G),b=X}if(t===0){for(let k=0;k<34;k++){let X=k/34,G=.24+.66*X,Z=k*2.4+n(),U=.2*Math.sin(Math.PI*Yt((X+.13)/1.17,0,1))**.75;k%3===0&&g(z(G-.05),z(G+.06).add(M(Math.sin(Z)*U,0,Math.cos(Z)*U)),.005,.0015,4,[.5,.45,.4]);let W=z(G).add(M(Math.sin(Z)*U*.5,0,Math.cos(Z)*U*.5));p(W,M(Math.sin(Z),.55+X*.7-n()*.5,Math.cos(Z)).normalize(),.25,.25,z(.58),.74+.3*X)}p(z(.8),M(0,1,0),.22,.21,z(.6),1),p(z(.8),M(.05,1,.05).normalize(),.22,.2,z(.6),1)}if(t===2){for(let k=0;k<30;k++){let X=k/30,G=.46+.47*X,Z=k*2.4+n(),U=.2*(1-X*.62)*(.7+n()*.4);k%3===0&&g(z(G),z(G+.03).add(M(Math.sin(Z)*U,0,Math.cos(Z)*U)),.006,.002,4,[.5,.33,.22]),p(z(G).add(M(Math.sin(Z)*U*.25,0,Math.cos(Z)*U*.25)),M(Math.sin(Z),.32+X*.55,Math.cos(Z)).normalize(),.24*(1.1-X*.35),.27*(1.1-X*.4),z(.68),.68+.36*X)}p(z(.83),M(0,1,0),.17,.18,z(.7),1)}if(t===3){for(let k=0;k<40;k++){let X=k/40,G=.1+.82*X,Z=k*2.4+n(),U=.215*(1-X*.86);p(z(G),M(Math.sin(Z),.05+X*.5+n()*.12,Math.cos(Z)).normalize(),.21*(1.1-X*.6),U+.045,z(G-.05),.66+.38*X)}p(z(.86),M(0,1,0),.09,.15,z(.6),1),p(z(.86),M(.02,1,.02).normalize(),.09,.15,z(.6),1)}}let w=(P,b,S,D,z)=>({p:P,n:b,u:S,c:D,i:z}),y=w(i,r,a,o,l),A=w(c,h,f,u,d),T=new ce,C=i.length/3;return T.setAttribute("position",new te(i.concat(c),3)),T.setAttribute("normal",new te(r.concat(h),3)),T.setAttribute("uv",new te(a.concat(f),2)),T.setAttribute("color",new te(o.concat(u),3)),T.setIndex(l.concat(d.map(P=>P+C))),T.addGroup(0,l.length,0),T.addGroup(l.length,d.length,1),T}vegInit(){this.trees=[[this.treeGeo(0,3),this.treeGeo(0,8)],[this.treeGeo(1,5),this.treeGeo(1,6)],[this.treeGeo(2,2),this.treeGeo(2,9)],[this.treeGeo(3,4),this.treeGeo(3,7)]];let t=this.T,e=`#include <begin_vertex>
   #ifdef USE_INSTANCING
   vec3 iP=vec3(instanceMatrix[3]);float sw=uTime*1.3+iP.x*.13+iP.z*.11;transformed.xz+=vec2(sin(sw),cos(sw*.83))*.012*position.y*position.y+vec2(sin(sw*3.1+position.x*22.),cos(sw*2.7+position.z*22.))*.0035*position.y;
   #endif
  `,n="uniform float uTime;varying vec3 vW;varying float vT;";this.barkM=On(new Ie({vertexColors:!0}),{key:"bark",vh:"varying vec3 vW;varying vec2 vB;",v:[[rs,"vB=uv;"+tr]],fh:"varying vec3 vW;varying vec2 vB;",f:[["#include <color_fragment>",`#include <color_fragment>
   float q=texture2D(tNoise,vec2(vB.x*.12,vB.y*.9)).a;float wh=step(.8,vColor.r);diffuseColor.rgb*=mix(.7+.6*q,mix(1.,.12,smoothstep(.62,.68,q)),wh)*cloudSh(vW.xz);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.85,.92),uSnow*.25);`]]}),this.leafM=On(new Ie({vertexColors:!0,map:t.foliage,alphaTest:.42,side:Me}),{key:"leaf",vh:n,v:[["#include <begin_vertex>",e],[rs,"vT=step(.5,uv.y);"+tr]],fh:"varying vec3 vW;varying float vT;",f:[["#include <alphatest_fragment>",`float cD=distance(vW,cameraPosition);diffuseColor.a*=(1.+max(0.,cD-30.)*.012)*smoothstep(1.2,4.2,cD);
   #include <alphatest_fragment>
   diffuseColor.rgb*=1.12*cloudSh(vW.xz);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.84,.92)*(.6+.4*vColor.r),uSnow*mix(.42,.86,vT)*(gl_FrontFacing?1.:.85));`],["#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;"],["#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*.055;
#endif`]]}),this.leafD=new Ei({depthPacking:Ys,map:t.foliage,alphaTest:.42,side:Me}),this.near=this.trees.map(o=>o.map(a=>{let l=new li(a,[this.barkM,this.leafM],700);return l.count=0,l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,l.customDepthMaterial=this.leafD,this.scene.add(l),l})),this.impRT=new sn(2048,512,{generateMipmaps:!0,minFilter:_n,type:Bn}),this.impM=new Ne({uniforms:{...Wt,tI:{value:this.impRT.texture},uFar:{value:5e3}},vertexShader:`attribute vec4 aT;attribute vec2 aK;uniform float uNear,uFar;varying vec2 vU;varying float vS,vD;varying vec3 vW;uniform vec3 uSun;
   void main(){vec3 P=aT.xyz+vec3(modelMatrix[3]);vec2 to=cameraPosition.xz-P.xz;float D=length(to);P.y-=min(D*.0007,2.2);vD=D;to/=max(D,.01);vec2 s=vec2(to.y,-to.x);float h=aT.w;if(D<uNear||D>uFar)h=0.;vec3 w=P+vec3(s.x*position.x*h,position.y*h,s.y*position.x*h);vS=.5+position.x*1.25*dot(s,normalize(uSun.xz))+.22*dot(to,normalize(uSun.xz));vW=w;vU=vec2((aK.x*2.+aK.y+(position.x/.72+.5))/8.,position.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:Lf.replace("uniform sampler2D tNoise;","uniform sampler2D tNoise,tI;")+`uniform vec3 uSunCol,uAmb,uFog;uniform float uFogD;varying vec2 vU;varying float vS,vD;varying vec3 vW;void main(){vec4 t=texture2D(tI,vU);if(t.a<.32-min(vD*.00006,.16))discard;vec3 c=t.rgb/max(t.a,.3);c=c*(uAmb*(.24+.12*vU.y)+uSunCol*3.*clamp(vS,.0,1.)*.36)*cloudSh(vW.xz);c=mix(uFog,c,exp(-uFogD*uFogD*vD*vD));gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}),this.quad=new ce,this.quad.setAttribute("position",new te([-.36,0,0,.36,0,0,.36,1,0,-.36,1,0],3)),this.quad.setIndex([0,1,2,0,2,3]),this.vegT=new Map,this.rockG=this.A.models.rocks.map(o=>{let a=new ce,l=c=>{let h=atob(c),u=new Uint8Array(h.length);for(let f=0;f<u.length;f++)u[f]=h.charCodeAt(f);return u.buffer};return a.setAttribute("position",new $t(new Float32Array(l(o.pos)),3)),a.setAttribute("uv",new $t(new Float32Array(l(o.uv)),2)),a.setIndex(new $t(new Uint16Array(l(o.ix)),1)),a.computeVertexNormals(),a}),this.rockM=["rock0","rock1"].map((o,a)=>On(new Ie({map:null}),{key:"rock",uniforms:{tR:{value:t.t_rock},tC:{value:t.t_cliff}},vh:"varying vec3 vW,vNw;",v:[[rs,"vNw=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);"+tr]],fh:"uniform sampler2D tR,tC;varying vec3 vW,vNw;",f:[["#include <map_fragment>","vec3 an=pow(abs(vNw),vec3(4.));an/=an.x+an.y+an.z;vec3 q=vW/1.9;vec3 c=texture2D(tR,q.zy).rgb*an.x+texture2D(tR,q.xz).rgb*an.y+texture2D(tR,q.xy).rgb*an.z;c/=textureLod(tR,vec2(.5),10.).rgb;float n=texture2D(tNoise,vW.xz/3.+vW.y*.1).a,n2=texture2D(tNoise,vW.xz/29.).b;vec3 b=mix(vec3(.23,.215,.19),vec3(.30,.255,.20),n2);b=mix(b,vec3(.33,.32,.17),smoothstep(.55,.7,n)*.45*step(.2,vNw.y));c=b*c*mix(1.,.6,uWet);c=mix(c,vec3(.82,.87,.94),uSnow*smoothstep(.35,.65,vNw.y+(n-.5)*.4));diffuseColor.rgb=c*cloudSh(vW.xz);"]]}));let i=new Zn(.78,.78,1.25,18,1);i.rotateX(Math.PI/2),i.translate(0,.74,0);let r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,.252+r.getX(o)*.246,.002+r.getY(o)*.246);this.baleG=i,this.baleM=new Ie({map:t.village,color:15255162})}impostors(){let t=new Yi,e=new Ki(-.36*8,.36*8,1,0,-5,5),n=new on({vertexColors:!0}),i=new on({vertexColors:!0,map:this.T.foliage,alphaTest:.35,side:Me}),r=Wt.uSnow.value;n.toneMapped=i.toneMapped=!1,i.onBeforeCompile=h=>{h.uniforms.uSnow=Wt.uSnow,h.vertexShader=`varying float vT;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vT=step(.5,uv.y);`),h.fragmentShader=`uniform float uSnow;varying float vT;
`+h.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.8,.88)*(.6+.4*vColor.r),uSnow*mix(.42,.86,vT));`)},this.trees.forEach((h,u)=>h.forEach((f,d)=>{let m=new oe(f,[n,i]);m.position.x=(u*2+d-3.5)*.72,t.add(m)}));let o=this.r,a=new jt;o.getClearColor(a);let l=o.getClearAlpha();o.setRenderTarget(this.impRT),o.setClearColor(r?10135220:2898454,0),o.clear();let c=o.toneMapping;o.toneMapping=Fn,o.render(t,e),o.toneMapping=c,o.setRenderTarget(null),o.setClearColor(a,l),n.dispose(),i.dispose()}vegUpdate(){let e=this.focus,n=Math.floor(e.x/1024),i=Math.floor(e.z/1024),r=this.season.storm?3:Math.round(5*this.quality.view);for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++){let l=(n+o)*1024+512,c=(i+a)*1024+1024/2,h=l+","+c;if(this.vegT.has(h)||l<this.G.x0-400||l>this.G.xmax+400||c<this.G.z0-400||c>this.G.zmax+400)continue;let u={x:l,z:c};this.vegT.set(h,u);let f=Math.hypot(e.x-l,e.z-c);this.pool.run({type:"veg",x:l,z:c,size:1024},f*.5).then(d=>this.vegAdd(u,d))}for(let[o,a]of this.vegT){let l=Math.max(Math.abs(a.x-e.x),Math.abs(a.z-e.z));if(a.near&&a.near.forEach(c=>c.visible=l<1250),l>1024*(r+2)&&a.ready){for(let c of[a.far,...a.near||[]])c&&(this.scene.remove(c),c===a.far?c.geometry.dispose():c.dispose());this.vegT.delete(o)}}}vegAdd(t,e){t.ready=1,t.t=e.t,t.r=e.r,t.b=e.b,t.grid=new Map;let n=(u,f)=>Math.floor(u/32)+","+Math.floor(f/32),i=(u,f,d)=>{let m=n(u,f),x=t.grid.get(m);x||t.grid.set(m,x=[]),x.push(d)},r=e.t.length/5,o=1e9,a=-1e9;if(r){let u=new Ri;u.index=this.quad.index,u.setAttribute("position",this.quad.attributes.position);let f=new Float32Array(r*4),d=new Uint8Array(r*2);for(let x=0;x<r;x++)f[x*4]=e.t[x*5]-t.x,f[x*4+1]=e.t[x*5+1],f[x*4+2]=e.t[x*5+2]-t.z,f[x*4+3]=e.t[x*5+3],d[x*2]=e.t[x*5+4],d[x*2+1]=x&1,o=Math.min(o,e.t[x*5+1]),a=Math.max(a,e.t[x*5+1]),i(e.t[x*5],e.t[x*5+2],{k:0,x:e.t[x*5],y:e.t[x*5+1],z:e.t[x*5+2],h:e.t[x*5+3],t:e.t[x*5+4],v:x&1,a:x*2.4%6.28,r:e.t[x*5+4]===1?0:.16+e.t[x*5+3]*.012});u.setAttribute("aT",new mn(f,4)),u.setAttribute("aK",new mn(d,2)),u.instanceCount=r,u.boundingSphere=new pn(new N(0,(o+a)/2,0),760+(a-o)/2);let m=t.far=new oe(u,this.impM);m.position.set(t.x,0,t.z),this.scene.add(m)}t.near=[];let l=new we,c=e.r.length/6;for(let u of[0,1]){let f=[];for(let m=0;m<c;m++)e.r[m*6+5]===u&&f.push(m);if(!f.length)continue;let d=new li(this.rockG[u],this.rockM[u],f.length);f.forEach((m,x)=>{let g=e.r[m*6+3];l.position.set(e.r[m*6],e.r[m*6+1],e.r[m*6+2]),l.rotation.set(0,e.r[m*6+4],0),l.scale.set(g,g*(u?.8:1.1),g),l.updateMatrix(),d.setMatrixAt(x,l.matrix),i(l.position.x,l.position.z,{k:1,x:l.position.x,y:l.position.y,z:l.position.z,r:g*.72,s:g})}),d.castShadow=d.receiveShadow=!0,d.computeBoundingSphere(),this.scene.add(d),t.near.push(d)}let h=e.b.length/4;if(h){let u=new li(this.baleG,this.baleM,h);l.scale.set(1,1,1);for(let f=0;f<h;f++)l.position.set(e.b[f*4],e.b[f*4+1]-.06,e.b[f*4+2]),l.rotation.set(0,e.b[f*4+3],0),l.updateMatrix(),u.setMatrixAt(f,l.matrix),i(l.position.x,l.position.z,{k:2,x:l.position.x,y:l.position.y,z:l.position.z,r:.86});u.castShadow=u.receiveShadow=!0,u.computeBoundingSphere(),this.scene.add(u),t.near.push(u)}this.nearDirty=!0}vegNear(t,e,n){let i=this.vegT.get(Math.floor(t/1024)*1024+512+","+(Math.floor(e/1024)*1024+512));if(!i?.grid)return;let r=i.grid.get(Math.floor(t/32)+","+Math.floor(e/32));if(r)for(let o of r)n(o)}nearTrees(){let t=this.focus,e=this.quality.near;Wt.uNear.value=e;let n=this.near.map(h=>h.map(()=>0)),i=new we,r=Math.floor((t.x-e-20)/32),o=Math.floor((t.x+e+20)/32),a=Math.floor((t.z-e-20)/32),l=Math.floor((t.z+e+20)/32),c=h=>{if(Math.hypot(h.x-t.x,h.z-t.z)>e+18)return;let f=this.near[h.t][h.v];if(n[h.t][h.v]>=700)return;i.position.set(h.x,h.y,h.z),i.rotation.set(0,h.a,0);let d=h.h*(h.t===1?1.25:1);i.scale.set(d,h.h,d),i.updateMatrix(),f.setMatrixAt(n[h.t][h.v]++,i.matrix)};for(let h=r;h<=o;h++)for(let u=a;u<=l;u++)this.vegNear(h*32+16,u*32+16,f=>f.k===0&&c(f));for(let h of this.cellsLive.values())if(h.trees)for(let u of h.trees)c(u);this.near.forEach((h,u)=>h.forEach((f,d)=>{f.count=n[u][d],f.instanceMatrix.needsUpdate=!0,f.visible=f.count>0}))}grassInit(){this.pN=128,this.pS=192,this.pTex=new Yn(new Uint16Array(16384*4),128,128,Je,Bn),this.pTex.magFilter=this.pTex.minFilter=je,this.pTex.needsUpdate=!0,this.gU={tP:{value:this.pTex},uP:{value:new ye(1e6,1e6,0,192)},uR:{value:62}},this.waterM.uniforms.tP=this.gU.tP,this.waterM.uniforms.uP=this.gU.uP;let e=[],n=[],i=[],r=[];for(let u=0;u<3;u++){let f=u*Math.PI/3,d=Math.cos(f)*.5,m=Math.sin(f)*.5,x=e.length/3;for(let[g,p]of[[-1,0],[1,0],[1,1],[-1,1]])e.push(g*d,p,g*m),n.push(0,1,0),i.push(g*.5+.5,p);r.push(x,x+1,x+2,x,x+2,x+3)}let o=this.grassG=new Ri;o.setAttribute("position",new te(e,3)),o.setAttribute("normal",new te(n,3)),o.setAttribute("uv",new te(i,2)),o.setIndex(r);let a=this.gMax=34e3,l=ui(12),c=new Float32Array(a*4);for(let u=0;u<a*4;u++)c[u]=l();o.setAttribute("aG",new mn(c,4)),o.instanceCount=a,this.grassM=On(new Ie({map:this.T.grass,alphaTest:.36,side:Me}),{key:"grass",uniforms:this.gU,vh:"attribute vec4 aG;uniform sampler2D tP;uniform vec4 uP;uniform float uR,uTime,uSnow;uniform vec3 uCam,uCar;varying vec3 vW;varying vec3 vG;",v:[["#include <begin_vertex>",`float T=uR*2.;vec2 b=aG.xy*T;vec2 w=b+floor((uCam.xz-b)/T+.5)*T;vec4 q=texture2D(tP,(w-uP.xy)/uP.w+.5);float dd=distance(w,uCam.xz);float keep=step(aG.z,q.g*q.g*1.05)*step(max(abs(w.x-uP.x),abs(w.y-uP.y)),uP.w*.49);
     float gr=smoothstep(.2,.6,q.b+(aG.w-.5)*.35);float sz=(.30+.42*fract(aG.w*7.3))*mix(1.,1.12,gr)*q.a*keep*(1.-smoothstep(uR*.72,uR*.97,dd))*(1.-uSnow*.35);float r=aG.w*6.283*5.;mat2 m=mat2(cos(r),sin(r),-sin(r),cos(r));vec3 transformed=position*vec3(sz*1.25,sz,sz*1.25);transformed.xz=m*transformed.xz;
     float wd=sin(uTime*1.7+w.x*.21+w.y*.17)*.5+sin(uTime*3.3+w.x*.9)*.2;transformed.xz+=vec2(.13,.08)*wd*position.y*position.y*sz*2.;vec2 cd=w-uCar.xz;float cl=length(cd);float ps=smoothstep(2.6,1.3,cl);transformed.y*=1.-ps*.85;transformed.xz+=cd/max(cl,.1)*ps*position.y*.25;
     transformed+=vec3(w.x,uP.z+q.r-.03,w.y);float pick=gr>.5?(fract(aG.w*13.)>.82?3.:1.):(fract(aG.w*13.)>.72?2.:0.);vG=vec3(pick,gr,position.y);`],[rs,`vW=transformed;
#include <worldpos_vertex>`],["#include <uv_vertex>",`#include <uv_vertex>
vMapUv=uv;`]],fh:"varying vec3 vW;varying vec3 vG;",f:[["#include <map_fragment>","vec4 sm=texture2D(map,vec2((floor(vG.x+.5)+clamp(vMapUv.x,.01,.99))*.25,vMapUv.y));sm.a*=1.+distance(vW,cameraPosition)*.02;float n0=texture2D(tNoise,vW.xz/947.).r;vec3 c=sm.rgb*mix(.62,1.18,vG.z)*(.84+.32*n0)*mix(1.,.72,uWet)*cloudSh(vW.xz);c=mix(c,vec3(.8,.85,.93),uSnow*(.55+.4*vG.z));diffuseColor=vec4(c,sm.a);"],["#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;"]]});let h=this.grass=new oe(o,this.grassM);h.frustumCulled=!1,h.receiveShadow=!0,this.scene.add(h)}patchUpdate(){let t=this.focus,e=this.gU.uP.value;if(this.pBusy||!this.dirtyPatch&&Math.hypot(t.x-e.x,t.z-e.y)<14)return;this.pBusy=!0,this.dirtyPatch=!1;let n=Math.round(t.x/6)*6,i=Math.round(t.z/6)*6;this.pool.run({type:"patch",x:n,z:i,size:this.pS,n:this.pN},-10).then(r=>{let o=this.pTex.image.data,a=Er.toHalfFloat;for(let l=0;l<o.length;l++)o[l]=a(Yt(r.h[l],-500,500));this.pTex.needsUpdate=!0,e.set(n,i,r.c,this.pS),this.pBusy=!1})}villageInit(){this.cellsLive=new Map,this.cellSet=new Set,this.vilM=On(new Ie({map:this.T.village,vertexColors:!0,side:Me}),{key:"vil",vh:"varying vec3 vW,vNw;",v:[[rs,"vNw=normal;"+tr]],fh:"varying vec3 vW,vNw;",f:[["#include <color_fragment>",`#include <color_fragment>
   float n=texture2D(tNoise,vW.xz/7.+vW.y*.13).b;diffuseColor.rgb*=(.84+.3*n)*mix(1.,.72,uWet)*cloudSh(vW.xz);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.88,.95),uSnow*smoothstep(.45,.62,vNw.y+(n-.5)*.15)*step(0.,vNw.y));`],["#include <emissivemap_fragment>","if(uNight>0.&&vMapUv.x<.75&&vMapUv.y>.5&&vColor.r>.99){vec3 e=sampledDiffuseColor.rgb;float k=smoothstep(.22,.5,e.r-e.b*1.25);float id=step(.35,fract(sin(dot(floor(vW.xz/9.),vec2(12.98,78.2)))*437.5));totalEmissiveRadiance+=vec3(1.,.62,.24)*k*uNight*2.2*id;}"]]}),this.lineM=new zs({color:2237994,transparent:!0,opacity:.75})}cellUpdate(){let t=this.focus,e=256,n=Math.round((this.season.storm?6:8)*this.quality.view),i=Math.floor(t.x/e),r=Math.floor(t.z/e);for(let o=-n;o<=n;o++)for(let a=-n;a<=n;a++){let l=i+o+","+(r+a);if(!this.cellSet.has(l)||this.cellsLive.has(l))continue;let c={i:i+o,j:r+a};this.cellsLive.set(l,c),this.pool.run({type:"cell",key:l},Math.hypot(o,a)*e).then(h=>{h&&this.cellAdd(c,h)})}for(let[o,a]of this.cellsLive){let l=Math.max(Math.abs(a.i-i),Math.abs(a.j-r));if(a.lines&&(a.lines.visible=l<=3),a.m&&(a.m.castShadow=l<=1),a.extra&&(a.extra.visible=l<=3),l>n+2&&a.ready){for(let c of[a.m,a.lines])c&&(this.scene.remove(c),c.geometry.dispose());a.extra&&this.scene.remove(a.extra);for(let c of a.gk||[]){let h=this.colGrid.get(c);h&&this.colGrid.set(c,h.filter(u=>u.cell!==a))}this.cellsLive.delete(o)}}}cellAdd(t,e){t.ready=1;let n=new ce,i=e.geo;n.setAttribute("position",new $t(i.p,3)),n.setAttribute("normal",new $t(i.n,3));let r=i.u;for(let l=1;l<r.length;l+=2)r[l]=1-r[l];n.setAttribute("uv",new $t(r,2)),n.setAttribute("color",new $t(i.c,3)),n.setIndex(new $t(i.i,1)),n.computeBoundingSphere();let o=t.m=new oe(n,this.vilM);if(o.position.set(e.x,0,e.z),o.castShadow=o.receiveShadow=!0,this.scene.add(o),e.lines.length){let l=new ce;l.setAttribute("position",new $t(e.lines,3)),l.computeBoundingSphere(),t.lines=new Bs(l,this.lineM),t.lines.position.copy(o.position),this.scene.add(t.lines)}t.trees=e.trees.map(([l,c,h],u)=>({k:0,x:l,z:c,h:h+2,y:this.G.ground(l,c)-.05,t:h<4?1:0,v:u&1,a:u*2.4,r:h<4?0:.2})),t.lamps=e.lamps,t.gk=new Set;let a=(l,c)=>{l.cell=t;for(let h=Math.floor((l.x-c)/16);h<=Math.floor((l.x+c)/16);h++)for(let u=Math.floor((l.z-c)/16);u<=Math.floor((l.z+c)/16);u++){let f=h+","+u;t.gk.add(f);let d=this.colGrid.get(f);d||this.colGrid.set(f,d=[]),d.push(l)}};for(let l of e.col)a(l,l.t?Math.hypot(l.w,l.d):l.r);for(let l of t.trees)l.r&&a({t:0,x:l.x,z:l.z,r:l.r,y0:l.y-1,y1:l.y+5,m:"wood"},l.r);this.onCell?.(t,e),this.nearDirty=!0}breakFence(t){let e=t.cell?.m?.geometry;if(!e||!t.br)return;let n=e.index.array;for(let i=t.br.i0;i<t.br.i1;i++)n[i]=0;e.index.needsUpdate=!0,t.dead=!0}colliders(t,e,n){let i=this.colGrid.get(Math.floor(t/16)+","+Math.floor(e/16));if(i)for(let r of i)r.dead||n(r)}partInit(){let t=this.PN=700;this.P=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new ce;this.pa=new Float32Array(t*3),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),e.setAttribute("position",new $t(this.pa,3).setUsage(35048)),e.setAttribute("aC",new $t(this.pc,4).setUsage(35048)),e.setAttribute("aS",new $t(this.ps,1).setUsage(35048)),this.pM=new Ne({transparent:!0,depthWrite:!1,uniforms:{uH:{value:700},uFog:Wt.uFog,uAmb:Wt.uAmb,uSunCol:Wt.uSunCol},vertexShader:"attribute vec4 aC;attribute float aS;uniform float uH;varying vec4 vC;void main(){vC=aC;vec4 p=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(420.,aS*uH/max(.4,-p.z));}",fragmentShader:`uniform vec3 uAmb,uSunCol;varying vec4 vC;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float a=smoothstep(1.,.1,r)*vC.a;if(a<.004)discard;gl_FragColor=vec4(vC.rgb*(uAmb*.45+uSunCol*1.2),a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.points=new Os(e,this.pM),this.points.frustumCulled=!1,this.points.renderOrder=6,this.scene.add(this.points);let n=2600,i=new Float32Array(n*6),r=ui(3),o=new Float32Array(n*2);for(let d=0;d<n;d++){let m=r(),x=r(),g=r();i.set([m,x,g,m,x,g],d*6),o[d*2]=0,o[d*2+1]=1}let a=new ce;a.setAttribute("position",new $t(i,3)),a.setAttribute("aE",new $t(o,1)),this.rainM=new Ne({transparent:!0,depthWrite:!1,uniforms:{uCam:Wt.uCam,uTime:Wt.uTime,uSn:Wt.uSnow,uVel:{value:new N}},vertexShader:"attribute float aE;uniform vec3 uCam,uVel;uniform float uTime,uSn;varying float vA;void main(){vec3 S=vec3(44.,22.,44.);vec3 v=mix(vec3(1.2,-15.,.6),vec3(1.4+sin(position.y*50.+uTime),-1.9,.7+cos(position.x*40.+uTime)),uSn);vec3 p=position*S+vec3(1.3,-15.,.6)*uTime*(1.-uSn)+vec3(1.4,-1.9,.7)*uTime*uSn;p=mod(p-uCam,S)-S*.5+uCam;p+=(v-uVel)*aE*mix(.028,.018,uSn);vA=1.-smoothstep(10.,22.,distance(p,uCam));vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position=q;gl_PointSize=mix(1.,90./max(1.,q.w),uSn);}",fragmentShader:"varying float vA;uniform float uSn;void main(){float a=vA*mix(.34,.85,uSn);if(uSn>.5){float r=length(gl_PointCoord-.5);if(r>.5)discard;}gl_FragColor=vec4(mix(vec3(.72,.79,.86),vec3(.96,.98,1.),uSn),a);}"}),this.rain=new Bs(a,this.rainM),this.snowP=new Os(a,this.rainM);for(let d of[this.rain,this.snowP])d.frustumCulled=!1,d.visible=!1,d.renderOrder=7,this.scene.add(d);let l=this.TN=420,c=new Float32Array(l*2*4*3),h=new Float32Array(l*2*4),u=[];for(let d=0;d<l*2;d++){let m=d*4;u.push(m,m+1,m+2,m+1,m+3,m+2)}let f=new ce;f.setAttribute("position",new $t(c,3)),f.setAttribute("aA",new $t(h,1)),f.setIndex(u),this.trk=new oe(f,new Ne({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:Me,uniforms:{uSnow:Wt.uSnow,uAmb:Wt.uAmb},vertexShader:"attribute float aA;varying float vA;void main(){vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float vA;uniform float uSnow;uniform vec3 uAmb;void main(){gl_FragColor=vec4(mix(vec3(.13,.10,.06),vec3(.42,.47,.56),uSnow)*min(1.,uAmb.g),vA);}"})),this.trk.frustumCulled=!1,this.trk.renderOrder=4,this.scene.add(this.trk),this.ti=0,this.tl=[null,null]}emit(t,e,n,i,r,o,a,l,c,h,u,f=0){let d=this.P[this.pi++%this.PN];Object.assign(d,{x:t,y:e,z:n,vx:i,vy:r,vz:o,l:a,L:a,s:l,g:c,c:h,a:u,gr:f})}track(t,e,n,i,r,o,a,l=.1){let c=this.tl[t];if(c&&a>0){let h=Math.hypot(e-c[0],i-c[2]);if(h<.32)return;if(h<2.4){let u=this.ti++%(this.TN*2)*4,f=this.trk.geometry.attributes.position.array,d=this.trk.geometry.attributes.aA.array;f.set([c[0]-c[3]*l,c[1],c[2]-c[4]*l,c[0]+c[3]*l,c[1],c[2]+c[4]*l,e-r*l,n,i-o*l,e+r*l,n,i+o*l],u*3),d[u]=d[u+1]=c[5],d[u+2]=d[u+3]=a,this.trk.geometry.attributes.position.needsUpdate=!0,this.trk.geometry.attributes.aA.needsUpdate=!0}}this.tl[t]=a>0?[e,n,i,r,o,a]:null}partUpdate(t){let e=0;for(let i of this.P){if(i.l<=0)continue;i.l-=t,i.vy-=i.gr*t;let r=Math.exp(-t*(i.gr?.4:1.6));i.vx*=r,i.vz*=r,i.gr||(i.vy*=r),i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let o=1-i.l/i.L;this.pa[e*3]=i.x,this.pa[e*3+1]=i.y,this.pa[e*3+2]=i.z,this.pc.set([i.c[0],i.c[1],i.c[2],i.a*Math.min(1,o*8)*(1-o)],e*4),this.ps[e]=i.s+i.g*o,e++}let n=this.points.geometry;n.setDrawRange(0,e),n.attributes.position.needsUpdate=n.attributes.aC.needsUpdate=n.attributes.aS.needsUpdate=!0}update(t,e,n,i){this.focus.copy(e),Wt.uTime.value+=t,Wt.uCam.value.copy(this.cam.position),Wt.uCar.value.copy(n),this.skyM.position.copy(this.cam.position),this.tk=(this.tk||0)+1,this.tk%12===1&&this.lodUpdate(),this.tk%30===3&&this.roadUpdate(),this.tk%30===8&&this.vegUpdate(),this.tk%20===12&&this.cellUpdate(),this.patchUpdate(),(!this.ntp||this.nearDirty&&this.tk%10===0||Math.hypot(this.ntp.x-e.x,this.ntp.z-e.z)>9)&&(this.ntp=e.clone(),this.nearDirty=!1,this.nearTrees());let r=Wt.uSun.value,o=.25;this.sun.target.position.set(Math.round(e.x/o)*o,e.y,Math.round(e.z/o)*o),this.sun.position.copy(this.sun.target.position).addScaledVector(r,200),this.rainM.uniforms.uVel.value.copy(i);let a=this.season.storm;this.rain.visible=a&&!this.season.snow,this.snowP.visible=!!(a&&this.season.snow),this.partUpdate(t),this.grassG.instanceCount=Math.floor(this.gMax*this.quality.grass*(this.season.snow?.45:1))}setQuality(t){let e={low:{px:.85,grass:.22,view:.62,near:80,shadow:0},mid:{px:1.1,grass:.55,view:.8,near:120,shadow:1},high:{px:1.6,grass:1,view:1,near:165,shadow:1}}[t];Object.assign(this.quality,e),this.gU.uR.value=t==="low"?40:t==="mid"?52:62,this.r.shadowMap.enabled=!!e.shadow,this.sun.castShadow=!!e.shadow;let n=t==="high"?2048:1024;this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.impM.uniforms.uFar.value=t==="low"?2600:t==="mid"?4200:5600,this.resize(),this.nearDirty=!0}resize(t=this.rs||1){this.rs=t;let e=innerWidth,n=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.quality.px)*t),this.r.setSize(e,n,!1),this.cam.aspect=e/n,this.cam.updateProjectionMatrix(),this.pM.uniforms.uH.value=n*this.r.getPixelRatio()}};var Zx={niva:{name:"\u0412\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A 4\xD74",mass:1260,L:2.24,tw:.7,R:.355,P:86e3,F:7400,drag:.92,awd:.5,travel:.3,k:3e4,c:3300,cg:.6,half:[.84,1.92],offGrip:1,offRoll:.75,wade:1.05},hatch:{name:"\u0420\u0430\u043B\u043B\u0438-\u0445\u044D\u0442\u0447\u0431\u0435\u043A",mass:1120,L:2.52,tw:.73,R:.315,P:128e3,F:8e3,drag:.62,awd:.5,travel:.22,k:36e3,c:3900,cg:.5,half:[.86,2],offGrip:.93,offRoll:1.05,wade:.72}},Uf={gravel:{mu:.92,roll:.022,rough:.01},dirt:{mu:.84,roll:.03,rough:.016},grass:{mu:.8,roll:.05,rough:.022},field:{mu:.68,roll:.085,rough:.035},rock:{mu:.86,roll:.045,rough:.05},deck:{mu:.96,roll:.016,rough:.003},river:{mu:.66,roll:.05,rough:.03},snowroad:{mu:.62,roll:.028,rough:.007},snow:{mu:.5,roll:.075,rough:.018},ice:{mu:.27,roll:.012,rough:.002}},Nf={gravel:"\u0413\u0440\u0430\u0432\u0438\u0439",dirt:"\u041F\u043E\u043B\u0435\u0432\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430",grass:"\u0421\u0442\u0435\u043F\u044C",field:"\u041F\u0430\u0448\u043D\u044F",rock:"\u041A\u0430\u043C\u043D\u0438",deck:"\u041C\u043E\u0441\u0442",river:"\u0420\u0435\u043A\u0430",snowroad:"\u0423\u043A\u0430\u0442\u0430\u043D\u043D\u044B\u0439 \u0441\u043D\u0435\u0433",snow:"\u0426\u0435\u043B\u0438\u043D\u0430",ice:"\u041B\u0451\u0434"},bl=class{constructor(t,e){this.G=t,this.env={snow:0,wet:0},this.assist=1,this.setSpec(e),this.reset(0,0,0)}setSpec(t){this.kind=t,this.s=Zx[t];let e=this.s;this.wh=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([n,i])=>({lx:n*e.tw,lz:i*e.L/2,front:i<0,comp:0,F:0,spin:0,y:0,slip:0,surf:"gravel",nx:0,ny:1,nz:0,depth:0,side:n<0?0:1})),this.I=[e.mass*.34,e.mass*1.35,e.mass*1.25]}reset(t,e,n,i){let r=this.s;this.x=t,this.z=e,this.y=(i??this.G.drive(t,e))+r.R+r.travel*.45+r.cg-.36,this.v=[0,0,0],this.w=[0,0,0];let o=this.norm(t,e,this.y),a=[Math.sin(n),0,-Math.cos(n)],l=a[0]*o[0]+a[2]*o[2];a=this.nz([a[0]-o[0]*l,-o[1]*l,a[2]-o[2]*l]),this.u=o,this.f=a,this.r=this.cr(a,o),this.steer=0,this.thr=0,this.brk=0,this.hand=0,this.speed=0,this.long=0,this.lat=0,this.yaw=n,this.rpm=900,this.gear=1,this.air=0,this.flood=0,this.stall=!1,this.depth=0,this.hit=0,this.flip=0,this.surf="gravel",this.onRoad=!0,this.slip=0,this.jolt=0}nz(t){let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]}cr(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}level(t,e,n){return this.G.waterLevel(t,e)}height(t,e,n){let i=this.G.drive(t,e,n);if(this.env.snow){let r=this.G.waterLevel(t,e);r>i&&(i=r)}return i}norm(t,e,n){let r=this.height(t-.55,e,n),o=this.height(t+.55,e,n),a=this.height(t,e-.55,n),l=this.height(t,e+.55,n);return this.nz([r-o,2*.55,a-l])}surface(t,e,n){let i=this.G,r=this.env.snow;if(i.deckAt(t,e)&&n>i.deckAt(t,e).y-1.1)return"deck";let o=i.point(t,e);if(i.waterLevel(t,e)>o.y)return r?"ice":"river";let l=o.road;if(l&&o.edge<.25&&o.rw>.3)return r?(l.r.main,"snowroad"):l.r.main?"gravel":"dirt";if(r)return"snow";if(o.rock>.55)return"rock";let c=i.field(t,e);return c.w>.5&&c.type===1?"field":"grass"}step(t,e,n){let i=this.s,r=this.G,o=Math.ceil(t*240),a=t/o;this.hit=0,this.hitM="",this.broke=null;let l=Uf[this.surf].mu*(this.env.wet?.86:1),c=Math.abs(this.long),h=Math.min(.66,Math.atan(i.L*l*9.81*1.57/Math.max(c*c,1))+.044),u=c>5&&this.long>0?Yt(Math.atan2(this.lat,c),-.6,.6)*qt(.66,.34,Math.abs(e.steer))*this.assist:0,f=Yt(e.steer*h+u,-.67,.67),d=Math.abs(e.steer)>.05?qt(10.2,7.35,Mn(c/32)):12.6;this.steer+=(f-this.steer)*(1-Math.exp(-d*t));let m=e.gas,x=e.brake,g=0;this.long<.7&&e.brake>0&&e.gas===0&&(g=e.brake,x=0),this.long<-.7&&e.gas>0&&(x=e.gas,m=0),this.thr+=((this.stall?0:m)-this.thr)*(1-Math.exp(-t*8)),x>0&&(this.thr=0),this.brk=x,this.hand=e.hand,this.rev=g;let p=this.wh.map((D,z)=>{let k=this.x+this.r[0]*D.lx-this.f[0]*D.lz,X=this.z+this.r[2]*D.lx-this.f[2]*D.lz;return D.n=this.norm(k,X,this.y),D.surf=this.surface(k,X,this.y),D});this.surf=this.wh[2].surf===this.wh[3].surf?this.wh[2].surf:this.wh[0].surf,this.onRoad=["gravel","dirt","deck","snowroad"].includes(this.surf);for(let D=0;D<o;D++)this.sub(a,n);let{f:M,r:w,u:y}=this;this.long=this.v[0]*M[0]+this.v[1]*M[1]+this.v[2]*M[2],this.lat=this.v[0]*w[0]+this.v[1]*w[1]+this.v[2]*w[2],this.speed=Math.hypot(this.v[0],this.v[2]),this.yaw=Math.atan2(M[0],-M[2]);let A=this.env.snow?-1e9:r.waterLevel(this.x,this.z),T=r.drive(this.x,this.z,this.y);this.depth=A>-1e8&&this.y<A+1.2?Math.max(0,A-T):0,this.depth>i.wade?this.flood+=t*(this.depth>i.wade+.5?1.2:.5):this.flood=Math.max(0,this.flood-t*.6),this.flood>2.4&&(this.stall=!0),y[1]<.35?this.flip+=t:this.flip=0;let C=[0,8.5,15,23,32,42,60],P=this.gear;if(this.long<-.4||g)P=0;else{for(P<1&&(P=1);P<5&&this.long>C[P]*(.78+.2*this.thr);)P++;for(;P>1&&this.long<C[P-1]*.62;)P--}this.gear=P;let b=P===0?Math.abs(this.long)/9:this.long/C[P],S=this.wh.reduce((D,z)=>Math.max(D,z.slip),0);this.rpm=qt(this.rpm,this.stall?0:850+Yt(b+S*.25,0,1.08)*4700+this.thr*420,1-Math.exp(-t*9))}sub(t,e){let n=this.s,i=9.81,r=n.mass,{f:o,r:a,u:l,v:c,w:h}=this,u=0,f=-r*i,d=0,m=[0,0,0],x=(it,_t,At,Q,rt,wt)=>{u+=Q,f+=rt,d+=wt,m[0]+=_t*wt-At*rt,m[1]+=At*Q-it*wt,m[2]+=it*rt-_t*Q},g=Math.cos(this.steer),p=Math.sin(this.steer),M=0,w=Math.hypot(c[0],c[1],c[2]),y=Math.min(n.F*this.thr,n.P*this.thr/Math.max(4,Math.abs(this.long))),A=this.rev&&!this.stall?-n.F*.55*this.rev*Mn(1+this.long/10):y,T=0,C=0,brakingForce=0;for(let it of this.wh){let _t=.36-n.cg+n.travel*.55,At=a[0]*it.lx-o[0]*it.lz+l[0]*_t,Q=a[1]*it.lx-o[1]*it.lz+l[1]*_t,rt=a[2]*it.lx-o[2]*it.lz+l[2]*_t,wt=this.x+At,kt=this.y+Q,Ut=this.z+rt,ee=Uf[it.surf],le=this.height(wt,Ut,this.y);le+=Math.sin(wt*2.7+Ut*1.9)*Math.cos(Ut*3.3-wt*1.1)*ee.rough*Math.min(1,w/5);let I=(kt-le)*Math.max(.25,it.n[1])/Math.max(.45,l[0]*it.n[0]+l[1]*it.n[1]+l[2]*it.n[2]),lt=n.travel+n.R-I;if(it.len=Yt(I-n.R,-.04,n.travel),lt<=0){it.F=0,it.comp=0,it.vis=n.travel,it.spin+=this.long*1*t/n.R,it.slip*=.99;continue}let ut=c[0]+h[1]*rt-h[2]*Q,ht=c[1]+h[2]*At-h[0]*rt,ct=c[2]+h[0]*Q-h[1]*At,Mt=it.n,yt=ut*Mt[0]+ht*Mt[1]+ct*Mt[2],R=n.k*lt-n.c*yt;lt>n.travel*.92&&(R+=(lt-n.travel*.92)*n.k*7-yt*1500),R=Yt(R,0,r*i*3.2),it.F=R,it.comp=lt,M++,C+=R;let H=it.front?[o[0]*g+a[0]*p,o[1]*g+a[1]*p,o[2]*g+a[2]*p]:o,K=H[0]*Mt[0]+H[1]*Mt[1]+H[2]*Mt[2];H=this.nz([H[0]-Mt[0]*K,H[1]-Mt[1]*K,H[2]-Mt[2]*K]);let _=this.cr(H,Mt),v=ut*H[0]+ht*H[1]+ct*H[2],L=ut*_[0]+ht*_[1]+ct*_[2],B=ee.mu*(this.env.wet&&!this.env.snow?.86:1)*(this.onRoad?1:n.offGrip);T+=B*R;let Y=B*R,V=r*.25,$=A*.25,j=Y*qt(1.25,.93,this.assist);it.slip=qt(it.slip,Math.max(0,Math.abs($)-Y*.8)/(Y+1),.05),$=Yt($,-j,j);let ot=0;this.brk&&(ot+=this.brk*Math.min(B*R*.94,r*i*.3*(it.front?1.2:.8)),brakingForce+=ot),this.hand&&!it.front&&(ot+=B*R*.8),ot+=R*ee.roll*(this.onRoad?1:n.offRoll)*Math.min(1,.35+Math.abs(v)*.06)+(A===0?r*.09:0),$-=Yt(v*V/t*.55,-ot,ot);let cornerGrip=1+(this.hand?0:(this.onRoad?.40:.22))*Mn((w-3)/8)*Mn(B/.55);
Y*=cornerGrip;let gt,st=Math.atan2(L,Math.abs(v)+.6),dt=-L*V/t*.35;if(gt=-Y*Math.sin(1.42*Math.atan((this.env.snow?9.8:11.5)*st)),Math.abs(v)<3){let ft=Ee(Math.abs(v)/3);gt=qt(Yt(dt,-Y,Y),gt,ft)}Math.abs(gt)>Math.abs(dt)*2.2&&(gt=dt*2.2),this.hand&&!it.front&&(gt*=.42);let vt=Math.hypot($,gt);if(vt>Y*1.02){let ft=Y*1.02/vt;$*=ft,gt*=ft}it.spin+=(this.hand&&!it.front?v*.15:v*(1+it.slip*1.5)+it.slip*4*Math.sign(A))*t/n.R;let Rt=Math.min(n.cg*.42,.24),mt=At-l[0]*I,Pt=Q-l[1]*I+Rt,F=rt-l[2]*I;x(mt,Pt,F,Mt[0]*R+H[0]*$+_[0]*gt,Mt[1]*R+H[1]*$+_[1]*gt,Mt[2]*R+H[2]*$+_[2]*gt)}for(let[it,_t]of[[0,1],[2,3]]){let At=(this.wh[it].comp-this.wh[_t].comp)*9e3;m[0]+=-o[0]*At*n.tw*0,m[2]+=0;let Q=At*n.tw;m[0]+=o[0]*Q,m[1]+=o[1]*Q,m[2]+=o[2]*Q}if(brakingForce>0&&M>0){
 const forward=c[0]*o[0]+c[1]*o[1]+c[2]*o[2];
 const assist=-Math.sign(forward)*Math.min(brakingForce*1.07,Math.abs(forward)*r*.42/t);
 u+=assist*o[0];f+=assist*o[1];d+=assist*o[2]
}let P=w;if(u-=n.drag*P*c[0],f-=n.drag*.3*P*c[1],d-=n.drag*P*c[2],this.depth>.05){let it=Math.min(this.depth,1.5),_t=Math.min(this.depth,1.35);f+=Math.max(0,_t-.35)*1e3*i*1.15;let At=260*it+520*it*it*w*.35;u-=c[0]*At,d-=c[2]*At,f-=c[1]*900*it}let b=1/r;c[0]+=u*b*t,c[1]+=f*b*t,c[2]+=d*b*t;let S=m[0]*a[0]+m[1]*a[1]+m[2]*a[2],D=m[0]*l[0]+m[1]*l[1]+m[2]*l[2],z=m[0]*o[0]+m[1]*o[1]+m[2]*o[2],k=h[0]*a[0]+h[1]*a[1]+h[2]*a[2],X=h[0]*l[0]+h[1]*l[1]+h[2]*l[2],G=h[0]*o[0]+h[1]*o[1]+h[2]*o[2];if(k+=S/this.I[2]*t,X+=D/this.I[1]*t,G+=z/this.I[0]*t,M>1){let it=T/Math.max(1,C),_t=c[0]*o[0]+c[1]*o[1]+c[2]*o[2],At=Math.max(Math.abs(_t),2),Q=-_t*Math.tan(this.steer)/n.L,rt=it*i*(this.hand?1.02:1.43)/At;Q=Yt(Q,-rt,rt);let wt=(this.hand?.7:qt(1.4,6.65,this.assist))*Math.min(1,At/5);X+=(Q-X)*wt*t,k*=1-1.6*t,G*=1-2.2*t}else k*=1-.5*t,G*=1-.7*t,X*=1-.3*t,this.air+=t;M>1&&(this.air>.35&&(this.jolt=Math.min(1,this.air)),this.air=0),this.depth>.6&&(k*=1-2*t,G*=1-2*t);let Z=l[1];if(Z<.86){let it=this.cr(l,[0,1,0]),_t=(.86-Z)*(Z>.2?16:3)*t;k+=(it[0]*a[0]+it[2]*a[2])*_t,G+=(it[0]*o[0]+it[2]*o[2])*_t}h[0]=a[0]*k+l[0]*X+o[0]*G,h[1]=a[1]*k+l[1]*X+o[1]*G,h[2]=a[2]*k+l[2]*X+o[2]*G;for(let it=0;it<3;it++)h[it]=Yt(h[it],-6,6);this.x+=c[0]*t,this.y+=c[1]*t,this.z+=c[2]*t;let U=it=>{let _t=this.cr(h,it);return[it[0]+_t[0]*t,it[1]+_t[1]*t,it[2]+_t[2]*t]},W=this.nz(U(o)),nt=U(l),pt=nt[0]*W[0]+nt[1]*W[1]+nt[2]*W[2];nt=this.nz([nt[0]-W[0]*pt,nt[1]-W[1]*pt,nt[2]-W[2]*pt]),this.f=W,this.u=nt,this.r=this.cr(W,nt);let St=this.height(this.x,this.z,this.y),zt=St+n.cg*.42;if(this.y<zt){let it=zt-this.y;this.y=zt,c[1]<0&&(c[1]<-4&&(this.hit=Math.max(this.hit,-c[1]*.5)),c[1]*=-.12),c[0]*=1-1.5*t,c[2]*=1-1.5*t}if(this.speed<.25&&!this.thr&&!this.rev&&M>2&&this.depth<.5){let it=1-Math.min(1,14*t);c[0]*=it,c[2]*=it,h[1]*=it}this.collide(e)}collide(t){if(!t)return;let e=this.s,n=e.half[0],i=e.half[1]-n*.92,{x0:r,z0:o,xmax:a,zmax:l}=this.G,c=(u,f,d,m)=>{this[u]<f&&(this[u]=f,this.v[m]<0&&(this.v[m]*=-.2)),this[u]>d&&(this[u]=d,this.v[m]>0&&(this.v[m]*=-.2))};c("x",r+60,a-60,0),c("z",o+60,l-60,2);let h=this.y-e.cg;for(let u of[-i,-i*.33,i*.33,i]){let f=this.f[0]*u,d=this.f[2]*u,m=A=>{if(h>A.y1-.12||h+1.5<A.y0)return;let T=this.x+f,C=this.z+d,P,b,S;if(A.t===0){let G=T-A.x,Z=C-A.z,U=Math.hypot(G,Z);if(S=n+A.r-U,S<=0)return;P=G/(U||1),b=Z/(U||1)}else{let G=T-A.x,Z=C-A.z,U=G*A.c-Z*A.s,W=G*A.s+Z*A.c,nt=Yt(U,-A.w,A.w),pt=Yt(W,-A.d,A.d),St=U-nt,zt=W-pt,it=Math.hypot(St,zt);if(it>=n)return;if(it<1e-4){let _t=A.w-Math.abs(U),At=A.d-Math.abs(W);_t<At?(St=Math.sign(U)||1,zt=0,S=_t+n):(St=0,zt=Math.sign(W)||1,S=At+n)}else St/=it,zt/=it,S=n-it;P=St*A.c+zt*A.s,b=-St*A.s+zt*A.c}let D=this.w[1],z=this.v[0]+D*d,k=this.v[2]-D*f,X=z*P+k*b;if(A.br&&-X>A.br.v){this.broke=A,t.breakFence(A);let G=A.br.v>10?.8:.88;this.v[0]*=G,this.v[2]*=G,this.hit=Math.max(this.hit,-X*.55),this.hitM="fence",this.hx=T-P*n,this.hz=C-b*n;return}if(this.x+=P*S,this.z+=b*S,X<0){let G=f*b-d*P,Z=1/e.mass+G*G/this.I[1],U=-(1.14*X)/Z;this.v[0]+=P*U/e.mass,this.v[2]+=b*U/e.mass,this.w[1]-=G*U/this.I[1]*.8;let W=-b,nt=P,pt=z*W+k*nt,St=Yt(-pt/Z*.35,-.28*U,.28*U);this.v[0]+=W*St/e.mass,this.v[2]+=nt*St/e.mass,-X>this.hit&&(this.hit=-X,this.hitM=A.m,this.hx=T-P*n,this.hz=C-b*n)}};t.colliders(this.x+f,this.z+d,m);let x=this.x+f,g=this.z+d,p=Math.floor(x/32),M=Math.floor(g/32),w=x/32-p<.5?-1:1,y=g/32-M<.5?-1:1;for(let[A,T]of[[0,0],[w,0],[0,y],[w,y]])t.vegNear((p+A)*32+16,(M+T)*32+16,C=>{if(!C.r||C.k===1&&C.s<.55)return;let P=x-C.x,b=g-C.z,S=n+C.r;P*P+b*b<S*S&&m({t:0,x:C.x,z:C.z,r:C.r,y0:C.y-1,y1:C.y+(C.k===0?6:C.k===1?C.s*.75:1.5),m:C.k===0?"wood":C.k===1?"wall":"hay"})});for(let A of t.dyn||[])Math.abs(A.x-x)<4&&Math.abs(A.z-g)<4&&m(A)}}};var de=(s,t,e)=>new N(s,t,e),nr={uMud:{value:0},uDust:{value:0}},bn=(s,t=.8,e=0,n={})=>new wi({color:s,roughness:t,metalness:e,...n}),Ii;function ro(){return Ii||(Ii={black:bn(1513755,.75),plastic:bn(2500650,.85),rubber:bn(1315860,.95),rim:bn(12172479,.35,.8),chrome:bn(14211805,.18,1),glass:new wi({color:791574,roughness:.04,metalness:.1,transparent:!0,opacity:.42,side:Me,depthWrite:!1}),inner:bn(2829616,.9,0,{side:Me}),dash:bn(1842720,.82),seat:bn(4931382,.95),head:bn(11449524,.12,.45,{emissive:16773320,emissiveIntensity:.05}),tail:bn(10491414,.3,0,{emissive:16717320,emissiveIntensity:.25}),amber:bn(14711576,.35),white:bn(15526628,.5),liner:bn(12170148,.95,0,{side:Me})},Ii)}function Jx(s,t=null){let e=new Xr({color:s,roughness:.42,metalness:.12,clearcoat:.9,clearcoatRoughness:.12,side:Me});return On(e,{key:"paint",uniforms:t||{uMud:{value:.18},uDust:{value:.25}},vh:"varying vec3 vO,vW;",v:[["#include <begin_vertex>",`#include <begin_vertex>
vO=position;vW=(modelMatrix*vec4(position,1.)).xyz;`]],fh:"uniform float uMud,uDust;varying vec3 vO,vW;float gM;",f:[["#include <color_fragment>",`#include <color_fragment>
  float n=texture2D(tNoise,vec2(vO.z*.23+vO.x*.11,vO.y*.31)).b*.6+texture2D(tNoise,vec2(vO.z*.9,vO.y*.8+vO.x*.3)).a*.4;float hgt=1.-smoothstep(.25,1.15,vO.y);gM=clamp(smoothstep(1.-uMud*1.05,1.25-uMud*.9,hgt*.75+n*.55),0.,1.);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.34,.24),uDust*(.18+.35*hgt)*(.5+n*.6));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.17,.125,.08),vec3(.7,.74,.8),uSnow),gM*.93);`],["#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.95,max(gM,uDust*.6));`],["#include <clearcoat_normal_fragment_maps>","#include <clearcoat_normal_fragment_maps>"],["material.clearcoat = clearcoat;","material.clearcoat=clearcoat*(1.-max(gM,uDust*.7));"]]})}var $x={niva:{L:3.72,w:.8,wb:2.24,tw:.7,R:.355,sill:.4,belt:.98,nose:.93,roof:1.62,wsB:-.62,wsT:-.13,rT:1.34,rB:1.62,tumble:.12,front:-1.84,rear:1.82,arch:.445,deck:null,round:.1,hoodRise:.05},hatch:{L:4,w:.845,wb:2.52,tw:.73,R:.315,sill:.27,belt:.9,nose:.74,roof:1.4,wsB:-.82,wsT:-.12,rT:1.24,rB:1.8,tumble:.16,front:-2,rear:1.98,arch:.385,deck:null,round:.18,hoodRise:.13},sedan:{L:4.05,w:.8,wb:2.42,tw:.68,R:.3,sill:.27,belt:.9,nose:.84,roof:1.4,wsB:-.62,wsT:-.12,rT:.86,rB:1.22,tumble:.12,front:-2,rear:2.05,arch:.36,deck:.88,round:.1,hoodRise:.05},uaz:{L:4.36,w:.93,wb:2.3,tw:.72,R:.37,sill:.46,belt:1.28,nose:1.22,roof:2.02,wsB:-1.96,wsT:-1.78,rT:2.08,rB:2.16,tumble:.07,front:-2.14,rear:2.18,arch:.45,deck:null,round:.18,hoodRise:.02}};function er(s,t,e){let n=new ce;return n.setAttribute("position",new te(s,3)),e&&n.setAttribute("uv",new te(e,2)),n.setIndex(t),n.computeVertexNormals(),n}function Kx(s){let t=[],e=[-s.wb/2,s.wb/2];for(let a=s.front;a<=s.rear+.001;a+=.1)t.push(a);for(let a of e)for(let l=-10;l<=10;l++)t.push(a+s.arch*Math.sin(l/10*Math.PI/2)*1.0001);for(let a of[s.front,s.rear])for(let l of[.02,.05])t.push(a+(a<0?l:-l));t.sort((a,l)=>a-l);let n=t.filter((a,l)=>a>=s.front&&a<=s.rear&&(!l||a-t[l-1]>.004)),i=[];for(let a of n){let l=Yt((a-s.front)/.42,0,1),c=Yt((s.rear-a)/.34,0,1),h=s.round*(1-Math.sqrt(1-(1-l)**2)+(1-Math.sqrt(1-(1-c)**2))*.8),u=s.w-h,f=Yt((a-s.front)/(s.wsB-s.front),0,1),d=a<s.wsB?qt(s.nose,s.belt+s.hoodRise*.2,Math.pow(f,.75)):s.belt;s.deck&&a>s.rB&&(d=qt(s.belt,s.deck,Ee((a-s.rB)/.3)));let m=1-Math.max(1-l*6,1-c*7,0);d-=(1-m)**2*.1;let x=s.sill+(1-l)*.02,g=x;for(let w of e){let y=Math.abs(a-w);y<s.arch&&(g=Math.max(g,s.R+Math.sqrt(s.arch**2-y*y)))}let p=Math.max(qt(s.sill,s.belt,.56),g+.015),M=Math.max(d-.09,p+.02);i.push([[0,g],[u-.16,g],[u-.035,g],[u-.005,Math.min(p,g+.12)],[u+.004,p],[u-.02,M],[u-.055,d-.018],[u-.13,d],[u*.5,d+.018+(a<s.wsB?s.hoodRise*.35*Math.sin(f*Math.PI):0)],[0,d+.024+(a<s.wsB?s.hoodRise*.4*Math.sin(f*Math.PI):0)]].map(w=>[...w,a]))}let r=[],o=(a,l)=>{let c=[],h=[],u=l-a+1;for(let f of[1,-1])i.forEach((d,m)=>{let x=c.length/3;for(let g=a;g<=l;g++)c.push(d[g][0]*f,d[g][1],d[g][2]);if(m)for(let g=0;g<u-1;g++){let p=x+g,M=x-u+g;f>0?h.push(M,p,M+1,M+1,p,p+1):h.push(M,M+1,p,M+1,p+1,p)}});r.push(er(c,h))};o(0,2),o(2,6),o(6,9);for(let[a,l]of[[i[0],-1],[i.at(-1),1]]){let c=[],h=[],u=[...a.slice(1).map(f=>f),...a.slice(1,-1).reverse().map(f=>[-f[0],f[1],f[2]])];c.push(0,qt(a[0][1],a[9][1],.5),a[0][2]),u.forEach(f=>c.push(...f));for(let f=0;f<u.length;f++){let d=1+f,m=1+(f+1)%u.length;l>0?h.push(0,d,m):h.push(0,m,d)}r.push(er(c,h))}return r}function jx(s){let t=0,e=0;for(let h of s)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;let n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*2),o=new Uint32Array(e),a=0,l=0;for(let h of s){if(n.set(h.attributes.position.array,a*3),i.set(h.attributes.normal.array,a*3),h.attributes.uv&&r.set(h.attributes.uv.array,a*2),h.index)for(let u of h.index.array)o[l++]=u+a;else for(let u=0;u<h.attributes.position.count;u++)o[l++]=u+a;a+=h.attributes.position.count}let c=new ce;return c.setAttribute("position",new $t(n,3)),c.setAttribute("normal",new $t(i,3)),c.setAttribute("uv",new $t(r,2)),c.setIndex(new $t(o,1)),c}var so=class{constructor(){this.b=new Map}add(t,e,n){return n&&e.applyMatrix4(n),this.b.has(t)||this.b.set(t,[]),this.b.get(t).push(e),e}box(t,e,n,i,r,o,a,l=0,c=0,h=0,u=0){let f;if(u){let d=new Hs,m=e/2-u,x=n/2-u;d.absarc(m,x,u,0,Math.PI/2),d.absarc(-m,x,u,Math.PI/2,Math.PI),d.absarc(-m,-x,u,Math.PI,Math.PI*1.5),d.absarc(m,-x,u,Math.PI*1.5,Math.PI*2),f=new Vr(d,{depth:i-u,bevelEnabled:!0,bevelSize:u*.5,bevelThickness:u*.5,bevelSegments:2,curveSegments:4}),f.translate(0,0,-(i-u)/2)}else f=new Ze(e,n,i);return f.applyMatrix4(new ue().compose(de(r,o,a),new Un().setFromEuler(new rn(l,c,h)),de(1,1,1))),this.add(t,f)}cyl(t,e,n,i,r,o,a,l="x",c=20){let h=new Zn(e,n,i,c);return l==="x"&&h.rotateZ(Math.PI/2),l==="z"&&h.rotateX(Math.PI/2),h.translate(r,o,a),this.add(t,h)}beam(t,e,n,i,r,o=de(1,0,0)){let a=e.distanceTo(n),l=n.clone().sub(e).normalize(),c=o.clone().addScaledVector(l,-o.dot(l)).normalize(),h=new N().crossVectors(l,c),u=new Ze(r,i,a);return u.applyMatrix4(new ue().makeBasis(c,h,l).setPosition(e.clone().add(n).multiplyScalar(.5))),this.add(t,u)}quad(t,e,n,i,r){return this.add(t,er([...e.toArray(),...n.toArray(),...i.toArray(),...r.toArray()],[0,1,2,0,2,3],[0,0,1,0,1,1,0,1]))}to(t){for(let[e,n]of this.b){let i=new oe(jx(n),e);i.castShadow=e!==Ii.glass&&e!==Ii.liner,i.receiveShadow=e!==Ii.glass,e===Ii.glass&&(i.renderOrder=5),t.add(i)}return t}};function os(s,t,e,n,i,r="700 78px Arial"){let o=document.createElement("canvas");o.width=512,o.height=Math.round(512*e/t);let a=o.getContext("2d");a.fillStyle=n,a.fillRect(0,0,o.width,o.height),a.fillStyle=i,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(s,256,o.height/2+4,480);let l=new Si(o);return l.colorSpace=Le,l.anisotropy=4,new oe(new xn(t,e),new wi({map:l,roughness:.6}))}function Ff(s,t,e){let n=ro(),i=new so,r=[[s*.6,-t/2],[s*.9,-t/2],[s*.985,-t*.4],[s,-t*.3],[s,t*.3],[s*.985,t*.4],[s*.9,t/2],[s*.6,t/2]].map(l=>new It(...l)),o=new Gr(r,30);if(o.rotateZ(Math.PI/2),i.add(n.rubber,o),e)for(let l=0;l<26;l++){let c=l/26*6.283;for(let h of[-1,1]){let u=new Ze(t*.42,.022,.045);u.translate(h*t*.25,s+.004,0),u.rotateX(c+(h>0?.12:0)),i.add(n.rubber,u)}}i.cyl(n.rim,s*.62,s*.62,t*.72,0,0,0,"x",26);for(let l of[1,-1]){i.cyl(n.black,s*.55,s*.55,.01,l*t*.365,0,0,"x",24);for(let c=0;c<8;c++){let h=new Ze(.03,s*.46,s*.17);h.translate(l*t*.375,s*.33,0),h.rotateX(c*Math.PI/4),i.add(n.rim,h)}i.cyl(n.rim,s*.19,s*.19,.05,l*t*.39,0,0,"x",14),i.cyl(n.black,s*.09,s*.09,.06,l*t*.4,0,0,"x",10)}let a=new Ue;return i.to(a)}function oo(s,t,e={}){let n=$x[s],i=ro(),r=new Ue,o=new so,a=Jx(t,e.hero?nr:null),l=e.hero;for(let U of Kx(n))o.add(a,U);let c=n.w-.075,h=n.w-.075-n.tumble,u=n.belt-.01,f=n.roof,d=de(c,u,n.wsB),m=de(h,f-.045,n.wsT),x=de(h,f-.05,n.rT),g=de(c,u,n.rB),p=s==="uaz",M=p?-.7:qt(n.wsT,n.rT,s==="niva"?.56:.44),w=(U,W,nt)=>U.clone().lerp(W,nt),y=U=>de(-U.x,U.y,U.z),A=de(h,f-.03,M),T=de(c,u,M+.03);for(let U of[1,-1]){let W=it=>U>0?it:y(it),nt=de(U,.25,0);if(o.beam(a,W(d),W(m),.075,.055,nt),o.beam(a,W(g),W(x),s==="niva"?.17:p?.2:.13,.055,nt),o.beam(i.black,W(T),W(A),.09,.045,nt),o.beam(a,W(m).add(de(0,0,-.02)),W(x).add(de(0,0,.02)),.075,.06,nt),s==="niva"&&o.beam(a,W(de(c,u,1.02)),W(de(h,f-.05,.98)),.07,.05,nt),p)for(let it of[.35,1.3])o.beam(a,W(de(c,u,it)),W(de(h,f-.05,it)),.16,.05,nt);let pt=(it,_t,At,Q)=>{let rt=[it,_t,At,Q].map(W);rt.forEach(wt=>wt.x-=U*.018),o.quad(i.glass,...rt)};pt(d,T,A,m),pt(T,g,x,A),o.box(i.black,.03,.028,n.rB-n.wsB-.2,U*(n.w-.012),u-.005,(n.wsB+n.rB)/2);let St=qt(n.sill,n.belt,.56);s!=="uaz"&&o.box(i.black,.016,.045,n.wb-n.arch*2-.03,U*(n.w+.006),St-.05,0);for(let it of[n.wsB+.1,M+.06])o.box(i.black,.006,n.belt-n.sill-.08,.009,U*(n.w-.004),(n.belt+n.sill)/2+0,it);o.box(s==="niva"?i.black:i.chrome,.03,.028,.15,U*(n.w+.012),n.belt-.13,M-.1,0,0,0),o.box(i.black,.07,.03,.03,U*(n.w+0),n.belt+.05,n.wsB+.16),o.box(i.black,.17,.125,.07,U*(n.w+.11),n.belt+.1,n.wsB+.17,0,U*.12,0,.02);let zt=new xn(.145,.1);zt.translate(U*(n.w+.11),n.belt+.1,n.wsB+.212),o.add(i.chrome,zt);for(let it of[-n.wb/2,n.wb/2]){let At=[],Q=[];for(let kt=0;kt<=18;kt++){let Ut=kt/18*Math.PI,ee=Math.cos(Ut),le=Math.sin(Ut);for(let[I,lt]of[[n.arch-.012,-.03],[n.arch-.012,.028],[n.arch+.045,.022],[n.arch+.055,-.02]])At.push(U*(n.w+lt),n.R+le*I,it+ee*I);if(kt)for(let I=0;I<3;I++){let lt=kt*4+I;Q.push(lt-4,lt,lt-3,lt-3,lt,lt+1)}}let rt=er(At,Q);o.add(s==="uaz"?a:i.plastic,rt);let wt=new Zn(n.arch-.01,n.arch-.01,.42,18,1,!1,-Math.PI/2,Math.PI);wt.rotateZ(Math.PI/2),wt.translate(U*(n.w-.26),n.R,it),o.add(i.inner,wt),o.box(i.black,.2,.2,.02,U*(n.w-.13),n.R-.1,it+n.arch+.02)}}i.plastic.side=Me,o.quad(i.glass,y(d),d,m,y(m)),o.quad(i.glass,g.clone().add(de(0,0,-.01)),y(g),y(x),x);{let U=[],W=[],St=n.wsT-.05,zt=n.rT+.05;for(let _t=0;_t<=10;_t++)for(let At=0;At<=8;At++){let Q=At/8*2-1,rt=_t/10;if(U.push(Q*(h+.012),f-.045+.045*(1-Q**4)+.022*Math.sin(rt*Math.PI)-.012*Math.abs(rt*2-1)**8,qt(St,zt,rt)),At&&_t){let wt=_t*9+At;W.push(wt-8-2,wt-1,wt-8-1,wt-8-1,wt-1,wt)}}o.add(a,er(U,W));let it=U.slice();for(let _t=1;_t<it.length;_t+=3)it[_t]-=.035;o.add(i.liner,er(it,W.slice().reverse()))}o.beam(a,y(d).add(de(0,0,0)),d.clone(),.06,.04,de(0,1,0)),o.beam(a,y(m),m.clone(),.06,.05,de(0,1,0)),o.beam(a,y(x),x.clone(),.08,.05,de(0,1,0)),n.deck||o.beam(a,y(g),g.clone(),.1,.05,de(0,1,0));let C=n.front,P=n.nose;if(s==="niva"){o.box(i.black,1.12,.235,.03,0,P-.185,C-.006);for(let U=0;U<5;U++)o.box(i.plastic,.7,.016,.04,0,P-.275+U*.046,C-.018);for(let U of[-1,1])o.cyl(i.chrome,.108,.108,.045,U*.47,P-.185,C-.012,"z",26),o.cyl(i.head,.092,.098,.05,U*.47,P-.185,C-.02,"z",26),o.box(i.amber,.17,.06,.04,U*.62,P-.02,C+.03,0,-U*.12,0),o.box(i.white,.1,.055,.04,U*.49,P-.015,C+.012);o.box(i.plastic,1.6,.13,.13,0,n.sill+.05,C-.055,0,0,0,.03),o.box(i.chrome,1.42,.045,.02,0,n.sill+.06,C-.125);for(let U of[-1,1])o.box(i.plastic,.12,.12,.28,U*.77,n.sill+.05,C+.06);o.box(i.black,.9,.12,.04,0,n.sill-.08,C+.05)}else if(s==="hatch"){o.box(i.black,.82,.1,.03,0,P-.12,C-.004),o.box(i.black,1.15,.17,.05,0,n.sill+.1,C-.006);for(let U of[-1,1])o.box(i.head,.34,.13,.09,U*.58,P-.1,C+.035,-.18,-U*.24,0,.03),o.box(i.amber,.08,.09,.06,U*.755,P-.11,C+.13,0,-U*.6,0),o.cyl(i.head,.062,.062,.03,U*.62,n.sill+.13,C-.01,"z",18);o.box(a,1.62,.05,.16,0,n.sill+.02,C-.02,0,0,0,.02),o.box(i.black,1.6,.03,.22,0,n.sill-.025,C-.03)}else if(s==="sedan"){o.box(i.black,1.36,.15,.02,0,P-.125,C-.003);for(let U=0;U<4;U++)o.box(i.chrome,.86,.01,.03,0,P-.17+U*.03,C-.01);for(let U of[-1,1])o.box(i.head,.27,.135,.03,U*.56,P-.125,C-.012,0,0,0,.02),o.box(i.amber,.06,.12,.05,U*.735,P-.125,C+.02);o.box(i.chrome,1.62,.1,.09,0,n.sill+.13,C-.05,0,0,0,.02)}else{for(let U of[-1,1])o.cyl(i.chrome,.115,.115,.05,U*.6,.98,C-.01,"z",24),o.cyl(i.head,.1,.1,.05,U*.6,.98,C-.022,"z",24),o.box(i.amber,.08,.05,.04,U*.78,1.13,C+.04);o.box(i.black,.62,.2,.02,0,.96,C-.004),o.box(i.white,1.72,.13,.07,0,.56,C-.06)}let b=n.rear;if(s==="niva"){for(let U of[-1,1])o.box(i.tail,.3,.1,.03,U*.6,.8,b+.008),o.box(i.amber,.09,.098,.032,U*.705,.8,b+.01),o.box(i.white,.07,.05,.033,U*.5,.775,b+.01);o.box(i.plastic,1.6,.13,.13,0,n.sill+.05,b+.055,0,0,0,.03),o.box(i.chrome,1.42,.04,.02,0,n.sill+.06,b+.125),o.box(i.black,.5,.03,.03,0,.92,b+.015),o.cyl(i.chrome,.028,.028,.16,.52,.33,b+.02,"z",12)}else if(s==="hatch"){for(let U of[-1,1])o.box(i.tail,.2,.26,.08,U*.68,.74,b-.015,0,U*.3,0,.03),o.cyl(i.chrome,.045,.045,.14,U*.42,.26,b+.01,"z",16);o.box(i.black,1.3,.15,.04,0,.36,b+0);for(let U of[-1,1])o.box(a,.04,.22,.2,U*.52,f+.05,n.rT+.04,.25,0,0);o.box(a,1.36,.035,.26,0,f+.16,n.rT+.1,-.12)}else if(s==="sedan"){for(let U of[-1,1])o.box(i.tail,.32,.12,.03,U*.56,.74,b+.008),o.box(i.amber,.07,.12,.032,U*.74,.74,b+.006);o.box(i.chrome,1.62,.1,.09,0,n.sill+.13,b+.05,0,0,0,.02)}else{for(let U of[-1,1])o.cyl(i.tail,.055,.055,.03,U*.76,.95,b+.01,"z",14);o.box(i.white,.35,.13,.08,.6,.55,b+.05),o.box(i.white,.35,.13,.08,-.6,.55,b+.05),o.box(i.black,.012,1.1,.012,0,1.25,b+.006)}o.box(i.black,n.w*2-.4,.1,n.L-1,0,n.sill+.01,0),o.cyl(i.black,.05,.05,n.tw*2,0,n.R,-n.wb/2,"x",10),o.cyl(i.black,.05,.05,n.tw*2,0,n.R,n.wb/2,"x",10);let S=n.belt-.03,D=.36,z=n.sill+.12,k=n.wsB+.4;o.box(i.dash,(c-.03)*2,.2,.36,0,S-.09,n.wsB+.2,0,0,0,.05),o.box(i.dash,(c-.05)*2,.36,.12,0,S-.33,n.wsB+.16);let X=p?-1.2:.12;for(let U of[-D,D])o.box(i.seat,.48,.14,.5,U,z+.1,X+.1,0,0,0,.05),o.box(i.seat,.46,.58,.13,U,z+.42,X+.4,-.18,0,0,.05),o.box(i.seat,.24,.17,.09,U,z+.8,X+.47,-.12,0,0,.04);p||(o.box(i.seat,1.12,.14,.46,0,z+.1,X+.88,0,0,0,.05),o.box(i.seat,1.12,.52,.12,0,z+.38,X+1.13,-.2,0,0,.05));for(let U of[-1,1])o.box(i.inner,.03,n.belt-n.sill-.05,n.rB-n.wsB-.2,U*(n.w-.13),(n.belt+n.sill)/2-.005,(n.rB+n.wsB)/2+.05);let G={spec:n,paint:a,wheels:[]};if(l){o.box(i.dash,.44,.18,.17,-D,S+.07,n.wsB+.27,-.2,0,0,.04);for(let _t=0;_t<2;_t++)o.box(i.black,.2,.09,.02,.02,S-.05-_t*.12,n.wsB+.385,-.1);for(let _t of[-.72,.1,.62])o.box(i.black,.15,.07,.02,_t,S-.04,n.wsB+.385);o.cyl(i.black,.013,.013,.32,.02,z+.25,-.14,"y",8),o.add(i.black,new Ji(.032,12,8).translate(.02,z+.42,-.14)),o.cyl(i.black,.011,.011,.25,.12,z+.2,0,"y",8),o.box(i.dash,.26,.22,.75,0,z+0,-.05);G.wipers=[];
for(const gx of [-.50,.075]){
 const pivot=new Ue, arm=new Ue;
 pivot.position.set(gx,u+.032,n.wsB-.012);
 pivot.rotation.x=Math.atan2(n.wsT-n.wsB,f-.045-u);
 const rod=new oe(new Ze(.30,.011,.012),i.black),blade=new oe(new Ze(.32,.021,.017),i.black);
 rod.position.x=.15;blade.position.set(.363,.003,-.006);arm.add(rod,blade);pivot.add(arm);r.add(pivot);G.wipers.push(arm)
}let U=document.createElement("canvas");U.width=512,U.height=176,G.gc=U.getContext("2d"),G.gt=new Si(U),G.gt.colorSpace=Le;let W=new oe(new xn(.385,.132),new on({map:G.gt,toneMapped:!1}));W.position.set(-D,S+.115,n.wsB+.377),W.rotation.x=-.2,r.add(W);let nt=G.wheel=new Ue,pt=new so;pt.add(i.black,new Wr(.187,.0165,10,40));pt.box(i.amber,.031,.036,.036,0,.187,0,0,0,0,.005);for(let _t of[-.35,Math.PI+.35,-Math.PI/2]){let At=new Ze(.17,.03,.016);At.translate(.095,0,-.02),At.rotateZ(_t),pt.add(i.plastic,At)}pt.box(i.plastic,.12,.09,.05,0,-.005,-.022,0,0,0,.03),pt.to(nt),G.wheelBase=new Ue,G.wheelBase.position.set(-D,S+.07,n.wsB+.5),G.wheelBase.rotation.x=-.42,G.wheelBase.add(nt),r.add(G.wheelBase),o.beam(i.black,de(-D,S+.06,n.wsB+.48),de(-D,S-.09,n.wsB+.28),.06,.06,de(1,0,0)),G.mirror=new oe(new xn(.25,.066),new on({color:9083044})),G.mirror.position.set(0,f-.155,n.wsT+.03),G.mirror.rotation.y=-.16,r.add(G.mirror),o.box(i.black,.27,.082,.02,0,f-.155,n.wsT+.014,0,-.16,0,.01),o.box(i.black,.02,.08,.02,0,f-.1,n.wsT+.01),G.eye=de(-D,n.belt+(f-n.belt)*.677,X+.27),G.hood=de(0,n.belt+.27,n.wsB-.22);let St=os("\u041D 702 \u0410\u0410 02",.52,.112,"#eef0ea","#121416");St.position.set(0,s==="niva"?n.sill+.06:n.sill+.07,C-(s==="niva"?.14:.035)),St.rotation.y=Math.PI;let zt=os("\u041D 702 \u0410\u0410 02",.52,.112,"#eef0ea","#121416");zt.position.set(0,s==="niva"?.7:.52,b+.022),r.add(St,zt);for(let _t of[-1,1]){let At=os("02",.34,.34,"#f2f0e8","#15181a","800 330px Arial");At.position.set(_t*(n.w+.012),qt(n.sill,n.belt,.62),M-.34),At.rotation.y=_t*Math.PI/2,r.add(At);let Q=os("BASHSTYLE",.78,.085,e.dark||"#15181a","#f2f0e8","800 74px Arial");Q.position.set(_t*(n.w+.01),n.sill+.085,0),Q.rotation.y=_t*Math.PI/2,r.add(Q)}let it=os("BAYMAK RALLY",1,.085,"#15181a","#f2f0e8","800 40px Arial");if(it.position.copy(m).setX(0).add(de(0,-.028,-.028)),it.rotation.set(-Math.atan2(n.wsT-n.wsB,f-u),Math.PI,0,"YXZ"),r.add(it),s==="niva"){for(let At of[-.55,.55])o.box(i.black,.035,.05,1.25,At,f+.05,.62);for(let At=0;At<5;At++)o.box(i.black,1.12,.025,.03,0,f+.08,.05+At*.28);o.box(i.black,1.14,.03,.03,0,f+.17,.02),o.box(i.black,1.14,.03,.03,0,f+.17,1.22);for(let At of[-.56,.56])o.box(i.black,.03,.03,1.22,At,f+.17,.62);for(let At=0;At<4;At++)o.cyl(i.black,.075,.065,.07,-.42+At*.28,f+.13,-.05,"z",18),o.cyl(i.head,.066,.066,.02,-.42+At*.28,f+.13,-.09,"z",18);let _t=Ff(n.R*.97,.2,1);_t.rotation.z=Math.PI/2,_t.position.set(.12,f+.2,.78),r.add(_t),o.box(i.seat,.36,.2,.5,-.34,f+.19,.72,0,0,0,.03)}}o.to(r);let Z=Ff(n.R,s==="niva"||p?.2:.21,l);for(let U of[-1,1])for(let W of[-1,1]){let nt=new Ue,pt=Z.clone();nt.add(pt),nt.position.set(W*n.tw,n.R,U*n.wb/2),r.add(nt),G.wheels.push({p:nt,w:pt,front:U<0,x:W})}return r.userData=G,{group:r,ref:G}}function zf(s,t){let e=s.gc;e.fillStyle="#0b0d0e",e.fillRect(0,0,512,176);let n=(i,r,o,a,l,c,h,u)=>{e.strokeStyle="#3b4246",e.lineWidth=3,e.beginPath(),e.arc(i,r,o,0,7),e.stroke();for(let d=0;d<=l;d+=c){let m=2.35+d/l*4.71;e.strokeStyle=u&&d>=u?"#ff5a3c":"#dfe6e4",e.lineWidth=d%(c*2)?2:4,e.beginPath(),e.moveTo(i+Math.cos(m)*(o-4),r+Math.sin(m)*(o-4)),e.lineTo(i+Math.cos(m)*(o-14),r+Math.sin(m)*(o-14)),e.stroke(),d%(c*2)===0&&(e.fillStyle="#cfd8d5",e.font="600 14px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(d,i+Math.cos(m)*(o-27),r+Math.sin(m)*(o-27)))}let f=2.35+Yt(a/l,0,1.02)*4.71;e.strokeStyle="#ff6a2b",e.lineWidth=5,e.beginPath(),e.moveTo(i-Math.cos(f)*10,r-Math.sin(f)*10),e.lineTo(i+Math.cos(f)*(o-18),r+Math.sin(f)*(o-18)),e.stroke(),e.fillStyle="#24292b",e.beginPath(),e.arc(i,r,9,0,7),e.fill(),e.fillStyle="#8d9996",e.font="12px Arial",e.fillText(h,i,r+o*.52)};n(118,90,80,t.kmh,180,10,bmText("км/ч")),n(394,90,80,t.rpm/100,70,5,bmText("об/мин ×100"),60),e.fillStyle="#dfe6e4",e.font="700 34px Arial",e.textAlign="center",e.fillStyle="#f8a266",e.font="700 28px Arial",e.fillText(t.gear,256,31),
e.font="700 45px Arial",e.fillStyle="#f9faf3",e.fillText(Math.round(t.kmh),256,74),e.font="600 15px Arial",e.fillStyle="#abc1b5",e.fillText(t.km.toFixed(1)+" км",256,111),t.stall?(e.fillStyle="#ff4a30",e.fillText(bmText("ДВИГАТЕЛЬ"),256,136)):t.lights&&(e.fillStyle="#5fc48a",e.fillText(bmText("ФАРЫ"),256,136)),s.gt.needsUpdate=!0}var as=(s,t)=>{let e=atob(s),n=new Uint8Array(e.length);for(let i=0;i<n.length;i++)n[i]=e.charCodeAt(i);return new t(n.buffer)},fh={horse:{walk:1.35,run:10.5,r:.75,label:"\u0422\u0430\u0431\u0443\u043D \u043B\u043E\u0448\u0430\u0434\u0435\u0439",cap:70},cow:{walk:.95,run:4.6,r:.8,label:"\u0421\u0442\u0430\u0434\u043E \u043A\u043E\u0440\u043E\u0432",cap:70},sheep:{walk:.8,run:4.4,r:.45,label:"\u041E\u0442\u0430\u0440\u0430 \u043E\u0432\u0435\u0446",cap:110},husky:{walk:1.5,run:9,r:.35,label:"\u0421\u043E\u0431\u0430\u043A\u0430",cap:36}},Qx={horse:[[.3,.13,.055],[.13,.06,.035],[.42,.23,.1],[.035,.03,.03],[.55,.52,.47],[.22,.1,.05]],cow:[[.3,.115,.045],[.045,.04,.04],[.4,.22,.1],[.16,.08,.05]],sheep:[[.62,.57,.48],[.55,.5,.42],[.1,.085,.075]],husky:[[.3,.19,.1],[.06,.06,.06],[.5,.42,.3]]},Sl=class{constructor(t,e,n){this.E=t,this.G=e,this.mesh={},this.warn="";let i=ui(99);for(let a in fh){let l=n[a],c=l.n,h=new Ri;h.setAttribute("position",new $t(as(l.pos,Float32Array),3)),h.setAttribute("normal",new $t(as(l.nor,Int8Array),3,!0)),h.setAttribute("aSI",new $t(as(l.si,Uint8Array),4)),h.setAttribute("aSW",new $t(as(l.sw,Uint8Array),4,!0));let u=as(l.mat,Uint8Array),f=new Float32Array(c*2);for(let C=0;C<c;C++){let P=l.mats[u[C]],b=P[0],S=(P[1]+P[2]+P[3])/3;f[C*2]=/Eye_Black|Hoove|Muzzle|Hair|006|002/.test(b)?1:/Eye_White|Horn/.test(b)?2:/Light|001|003/.test(b)?3:0,a==="sheep"&&(f[C*2]=S<.12?1:0),f[C*2+1]=S}h.setAttribute("aM",new $t(f,2)),h.setIndex(new $t(as(l.ix,Uint16Array),1));let d=fh[a].cap,m=new mn(new Float32Array(d*4),4),x=new mn(new Float32Array(d*4),4),g=new mn(new Float32Array(d*4),4);for(let C of[m,x,g])C.setUsage(Vc);h.setAttribute("iP",m),h.setAttribute("iA",x),h.setAttribute("iC",g),h.instanceCount=0;let p=new Yn(as(l.bones,Float32Array),l.nb*3,l.F*4,Je,yn);p.needsUpdate=!0;let M=`attribute vec4 aSI,aSW,iP,iA,iC;attribute vec2 aM;uniform sampler2D tB;varying vec3 vW;varying vec2 vM;varying vec4 vC;varying vec3 vRest;
   mat4 bm(float i,float r){int x=int(i)*3,y=int(r);vec4 a=texelFetch(tB,ivec2(x,y),0),b=texelFetch(tB,ivec2(x+1,y),0),c=texelFetch(tB,ivec2(x+2,y),0);return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);}
   mat4 sk(float r){return bm(aSI.x,r)*aSW.x+bm(aSI.y,r)*aSW.y+bm(aSI.z,r)*aSW.z+bm(aSI.w,r)*aSW.w;}`,w=`mat4 S1=sk(iA.x),S2=sk(iA.y);vec3 p1=(S1*vec4(position,1.)).xyz,p2=(S2*vec4(position,1.)).xyz;vec3 lp=mix(p1,p2,iA.z);vRest=lp;${a==="sheep"?"float ph=iA.w,lg=smoothstep(.36,.0,lp.y);float side=lp.x>0.?0.:3.14159;lp.z+=sin(ph+side+(lp.z>0.?0.:3.14159))*lg*.13*iC.w;float hd=smoothstep(.24,.42,lp.z)*(1.-step(1.5,iC.w))*(1.-iC.w)*step(0.,iC.w);if(iC.w<0.){hd=smoothstep(.22,.42,lp.z);float a=1.15*hd;vec2 o=vec2(.25,.62);vec2 q=vec2(lp.z,lp.y)-o;lp.zy=o+vec2(q.x*cos(a)+q.y*sin(a),-q.x*sin(a)+q.y*cos(a));}":""}
    float cy=cos(iP.w),sy=sin(iP.w);mat3 RY=mat3(cy,0.,-sy,0.,1.,0.,sy,0.,cy);vec3 transformed=RY*(lp*iC.a_)+iP.xyz;`.replace("iC.a_",a==="sheep"?"1.":"iC.w"),y=(C,P)=>On(C,{key:P+a,uniforms:{tB:{value:p}},vh:M,v:[["#include <beginnormal_vertex>","mat4 S0=sk(iA.x);vec3 objectNormal=normalize(mat3(S0)*normal);{float cy=cos(iP.w),sy=sin(iP.w);objectNormal=mat3(cy,0.,-sy,0.,1.,0.,sy,0.,cy)*objectNormal;}"],["#include <begin_vertex>",w+"vW=transformed;vM=aM;vC=iC;"]],fh:"varying vec3 vW;varying vec2 vM;varying vec4 vC;varying vec3 vRest;",f:[["#include <color_fragment>",`vec3 b=vC.rgb;float n=texture2D(tNoise,vRest.zy*.55+vC.r*7.).a,n2=texture2D(tNoise,vRest.zy*3.+vRest.x).a;float id=fract(vC.r*91.7+vC.g*53.);${a==="cow"?"float sp=smoothstep(.50,.54,texture2D(tNoise,vRest.zy*.16+vec2(id*3.,vRest.x*.10+id)).a);b=mix(b,vec3(.66,.60,.52),sp*step(.35,id));":a==="sheep"?"b*=.72+.6*n2;":"b*=.85+.35*n;"}
     if(vM.x>2.5)b=mix(b,b*1.5+.05,.55);else if(vM.x>1.5)b=vec3(.45,.40,.30);else if(vM.x>.5)b=${a==="sheep"?"vec3(.06,.05,.045)":"b*.28+vec3(.012)"};b*=mix(.62,1.05,smoothstep(.0,.55,vRest.y));b*=.88+.24*n2;diffuseColor.rgb=b*mix(1.,.7,uWet)*cloudSh(vW.xz);`]]}),A=new oe(h,y(new Ie,"an"));A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0;let T=new Ei({depthPacking:Ys});T.onBeforeCompile=C=>{C.uniforms.tB={value:p},C.vertexShader=M+`
`+C.vertexShader.replace("#include <begin_vertex>",w)},T.customProgramCacheKey=()=>"and"+a,A.customDepthMaterial=T,t.scene.add(A),this.mesh[a]={me:A,iP:m,iA:x,iC:g,F:l.F,dur:l.dur,n:0}}this.herds=[];let r=(a,l,c,h,u)=>{if(e.waterLevel(l,c)>-1e8||e.village(l,c)>.2||e.slope(l,c)>.2)return!1;let f={kind:a,x:l,z:c,hx:l,hz:c,tx:l,tz:c,cross:u,wait:15+i()*30,a:[],rad:(a==="sheep"?7:a==="cow"?15:14)+h*.45};for(let d=0;d<h;d++){let m=i()*6.28,x=Math.sqrt(i())*f.rad;f.a.push(this.mk(a,l+Math.sin(m)*x,c+Math.cos(m)*x,i,d))}return this.herds.push(f),!0};for(let a of e.villages){let l=0;for(let c=0;c<40&&l<4;c++){let h=i()*6.28,u=480+i()*1300,f=["cow","sheep","horse","cow"][l];r(f,a.x+Math.sin(h)*u,a.z+Math.cos(h)*u,f==="sheep"?16+i()*12|0:f==="cow"?10+i()*9|0:7+i()*8|0)&&l++}}for(let a=0,l=0;a<200&&l<26;a++){let c=qt(e.x0+600,e.xmax-600,i()),h=qt(e.z0+600,e.zmax-600,i());e.forest(c,h)<.2&&r(i()<.6?"horse":i()<.6?"cow":"sheep",c,h,8+i()*9|0)&&l++}for(let a=0,l=0;a<400&&l<16;a++){let c=e.segs[i()*e.segs.length|0];if(c.r.kind!=="tertiary"&&c.r.kind!=="unclassified")continue;let h=c.a[0],u=c.a[1],f=Math.sqrt(c.l2),d=-c.vz/f,m=c.vx/f,x=i()<.5?-1:1;if(this.herds.some(y=>Math.hypot(y.x-h,y.z-u)<700)||e.village(h,u)>.1)continue;let g=26,p=h+d*g*x,M=u+m*g*x;if(e.waterLevel(h-d*g*x,u-m*g*x)>-1e8)continue;let w=["cow","horse","sheep"][l%3];r(w,p,M,w==="sheep"?14:8+i()*4|0,{x:h,z:u,px:d,pz:m,o:g,e:x,bx:h,bz:u})&&l++}let o=e.houses.filter((a,l)=>l%19===4);for(let a of o){let l=e.nearest(a[0],a[1]);if(!l||l.d>40)continue;let c=l.w/2+1.4,h=Math.max(l.d,.1),u=l.x+(a[0]-l.x)/h*c,f=l.z+(a[1]-l.z)/h*c;this.herds.push({kind:"husky",x:u,z:f,hx:u,hz:f,tx:u,tz:f,dog:1,rad:3,wait:9,a:[this.mk("husky",u,f,i,0)]})}{
 const rng=ui(3403);
 // Keep the original grazing herds. Move the one crossing which falls on a bridge.
 this.herds=this.herds.filter(h=>!(h.cross&&e.deckAt(h.cross.x,h.cross.z)));
 for(const [x,z,kind] of [[-2530,480,'horse'],[-2210,-4100,'cow'],[-250,4350,'sheep'],[3200,-9430,'cow'],[-4240,1550,'horse']]){
   const q=e.nearestWide(x,z,s=>s.r.kind==='tertiary');
   if(!q||e.deckAt(q.x,q.z)||e.waterLevel(q.x,q.z)>-1e8||e.village(q.x,q.z)>.15)continue;
   const px=Math.cos(q.yaw),pz=Math.sin(q.yaw),side=rng()<.5?1:-1,off=14;
   if(e.waterLevel(q.x-px*off*side,q.z-pz*off*side)>-1e8)continue;
   r(kind,q.x+px*off*side,q.z+pz*off*side,kind==='sheep'?13:8,{x:q.x,z:q.z,px,pz,o:off,e:side,bx:q.x,bz:q.z});
 }
 let crossingIndex=0;
 for(const h of this.herds){
   const lane=h.cross;if(!lane)continue;
   const q=e.nearest(lane.x,lane.z);if(!q)continue;
   const id=crossingIndex++,standing=id%2===0||Math.hypot(q.x+2435,q.z+1802)<30;
   lane.px=Math.cos(q.yaw);lane.pz=Math.sin(q.yaw);
   lane.o=q.w*.5+7+rng()*3;
   lane.hold=standing;lane.width=q.w;
   h.wait=standing?16+rng()*6:1.2+rng()*3.8;
   h.rad=6;h.x=h.hx=q.x+lane.px*lane.o*lane.e;h.z=h.hz=q.z+lane.pz*lane.o*lane.e;
   for(let j=0;j<h.a.length;j++){
     let animal=h.a[j],onRoad=standing&&j<Math.min(4,Math.ceil(h.a.length*.33));
     let along=(j%5-2)*3.1+(rng()-.5)*.8;
     let side=onRoad?(j%2?1:-1)*q.w*(.08+rng()*.18):(q.w*.5+1.6+Math.floor(j/5)*2.65+rng())*lane.e;
     if(!standing)side+=lane.e*1.25;
     let X=q.x+along*lane.pz+side*lane.px,Z=q.z-along*lane.px+side*lane.pz;
     if(e.waterLevel(X,Z)>-1e8)continue;
     animal.x=animal.gx=X;animal.z=animal.gz=Z;animal.y=e.drive(X,Z)+.03;
     animal.st=onRoad?'idle':'eat';animal.t=h.wait+2+rng()*3
   }
 }
 // Space dogs along actual streets, including small villages with few house footprints.
 const dogList=this.herds.filter(h=>h.dog);
 for(const v of e.villages){
   const homes=e.houses.filter(h=>Math.hypot(h[0]-v.x,h[1]-v.z)<920);
   let count=dogList.filter(h=>Math.hypot(h.x-v.x,h.z-v.z)<920).length;
   const target=Math.min(25,Math.max(4,Math.round(homes.length/8.5)));
   const addDog=(q,side)=>{
     if(!q||e.deckAt(q.x,q.z))return;
     const dist=side*(q.w*.5+1.05+rng()*1.7),X=q.x+Math.cos(q.yaw)*dist,Z=q.z+Math.sin(q.yaw)*dist;
     if(dogList.some(d=>Math.hypot(d.x-X,d.z-Z)<34)||e.waterLevel(X,Z)>-1e8||e.slope(X,Z)>.22)return;
     let near=e.nearest(X,Z);if(!near||near.d<near.w*.5+.44)return;
     let dog={kind:'husky',x:X,z:Z,hx:X,hz:Z,tx:X,tz:Z,dog:1,rad:3,wait:9,a:[this.mk('husky',X,Z,rng,0)]};
     this.herds.push(dog);dogList.push(dog);count++;
   };
   const center=e.nearestWide(v.x,v.z);
   if(center&&count<target)addDog(center,1);
   const spots=homes.map(a=>[a,rng()]).sort((a,b)=>a[1]-b[1]);
   for(const [a] of spots){
     if(count>=target)break;
     const q=e.nearest(a[0],a[1]);if(!q||q.d>52)continue;
     addDog(q,Math.sign((a[0]-q.x)*Math.cos(q.yaw)+(a[1]-q.z)*Math.sin(q.yaw))||1)
   }
 }
}
this.R=i}mk(t,e,n,i,r){let o=Qx[t],a=o[Math.floor(i()*o.length)],l=.85+i()*.3;return{kind:t,x:e,z:n,y:this.G.ground(e,n),yaw:i()*6.28,ty:0,st:i()<.75?"eat":"idle",t:i()*14,ph:i(),v:0,s:t==="sheep"?1:r%6===5?.72:.94+i()*.14,c:a.map(c=>c*l),clip:0,gx:e,gz:n,fear:0}}update(t,e,n){let i=this.G,r=this.R;for(let o in this.mesh)this.mesh[o].n=0;this.warn="",this.barks=[],this.contacts=[];for(let o of this.herds){let a=Math.hypot(o.x-e.x,o.z-e.z);if(a>620)continue;if(o.cross&&a<385){
 const lane=o.cross;
 o.wait-=t;
 if(o.wait<=0){
   const pause=lane.hold;
   lane.hold=false;
   lane.e*=-1;
   o.x=lane.x+lane.px*lane.o*lane.e;
   o.z=lane.z+lane.pz*lane.o*lane.e;
   o.wait=(2*lane.o/fh[o.kind].walk)+12+r()*12;
   o.moving=1;
   o.a.forEach((c,j)=>{
     if(c.st==='run')return;
     const f=(j%5-2)*3.4+r()-.5,d=(lane.o+Math.floor(j/5)*2.3-2.6)*lane.e;
     c.gx=lane.x+lane.px*d+lane.pz*f;
     c.gz=lane.z+lane.pz*d-lane.px*f;
     c.dl=r()*(pause?3:2.1);
     c.t=5+c.dl+Math.hypot(c.x-c.gx,c.z-c.gz)/fh[o.kind].walk;
     c.st='go'
   })
 }
}
let l=fh[o.kind];for(let c of o.a){this.think(c,o,l,t,e,n,a);let h=this.mesh[o.kind];if(h.n>=l.cap)continue;let u=h.n++,f=h.F,d=c.st==="run"?3:c.v>.15?2:c.st==="eat"?1:0;d!==c.clip&&(c.clip=d);let m=d===2?c.v/l.walk:d===3?Yt(c.v/(l.run*.8),.6,1.3):1;c.ph=(c.ph+t*m/h.dur[d]*(o.kind==="sheep"?0:1))%1;let x=c.ph*f,g=Math.floor(x)%f,p=(g+1)%f,M=d;o.kind==="sheep"&&(M=0,c.leg=(c.leg||0)+t*c.v*7.5),h.iP.setXYZW(u,c.x,c.y,c.z,c.yaw),h.iA.setXYZW(u,M*f+g,M*f+p,x-Math.floor(x),c.leg||0),h.iC.setXYZW(u,c.c[0],c.c[1],c.c[2],o.kind==="sheep"?c.st==="eat"&&c.v<.15?-1:Math.min(1,c.v):c.s)}if(a<130&&!o.dog){let c=(o.a[0].x-e.x)*e.f[0]+(o.a[0].z-e.z)*e.f[2];o.a.some(u=>{let f=i.nearest(u.x,u.z);return f&&f.d<f.w/2+1.5&&Math.hypot(u.x-e.x,u.z-e.z)<110})&&c>-5&&(this.warn=l.label+" \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435")}}for(let o in this.mesh){let a=this.mesh[o];a.me.geometry.instanceCount=a.n,a.me.visible=a.n>0;for(let l of[a.iP,a.iA,a.iC])l.needsUpdate=!0}}think(t,e,n,i,r,o,a){let l=this.G,c=this.R,h=t.x-r.x,u=t.z-r.z,f=Math.max(.001,Math.hypot(h,u)),d=r.speed,m=0,x=t.yaw;if(e.dog){let p=Math.hypot(t.x-e.hx,t.z-e.hz);if(f<34&&d>1.5&&p<75&&t.st!=="back"){t.st="run";let M=r.x+r.r[0]*2.6*Math.sign(h*r.r[0]+u*r.r[2]||1)+r.f[0]*.5,w=r.z+r.r[2]*2.6*Math.sign(h*r.r[0]+u*r.r[2]||1)+r.f[2]*.5;x=Math.atan2(M-t.x,w-t.z),m=Yt(Math.hypot(M-t.x,w-t.z)*1.5,1,n.run),t.bk=(t.bk||0)-i,t.bk<0&&(t.bk=.28+c()*.7,this.barks.push(f))}else p>4?(t.st=p>9?"run":"back",x=Math.atan2(e.hx-t.x,e.hz-t.z),m=p>9?5:1.4):t.st="idle"}else{let p=(h*r.f[0]+u*r.f[2])*Math.sign(r.long||1),M=h*r.r[0]+u*r.r[2];if(f<6+d*.35&&d>3&&(p>-3||f<7)&&Math.abs(M)<5+d*.18||f<3.2||o&&f<48){t.st="run",t.t=1.6+c()*2;let y=Math.sign(M||c()-.5);t.fy=Math.atan2(r.r[0]*y+r.f[0]*.45+h/f*.6,r.r[2]*y+r.f[2]*.45+u/f*.6)+(c()-.5)*.5}if(t.t-=i,t.st==="run")x=t.fy,m=n.run*(.75+.3*t.ph),t.t<0&&(t.st="idle",t.t=2+c()*4,t.gx=t.x,t.gz=t.z);else if(t.st==="go")if((t.dl||0)>0)t.dl-=i;else{let y=t.gx-t.x,A=t.gz-t.z,T=Math.hypot(y,A);x=Math.atan2(y,A),m=n.walk,(T<1.2||t.t<0)&&(t.st="eat",t.t=6+c()*16)}else if(t.t<0){let y=c();if(y<.62)t.st="eat",t.t=8+c()*18;else if(y<.75)t.st="idle",t.t=3+c()*6;else{t.st="go",t.dl=0,t.t=12;let A=c()*6.28,T=Math.sqrt(c())*e.rad;t.gx=e.x+Math.sin(A)*T,t.gz=e.z+Math.cos(A)*T}}}t.v+=(m-t.v)*(1-Math.exp(-i*(m>t.v?4:5)));let g=Math.atan2(Math.sin(x-t.yaw),Math.cos(x-t.yaw));if((t.v>.1||m>0)&&(t.yaw+=Yt(g,-1,1)*i*(t.st==="run"?6:2.2)),t.v>.05){let p=t.x+Math.sin(t.yaw)*t.v*i,M=t.z+Math.cos(t.yaw)*t.v*i;if(a<200){for(let y of e.a)if(y!==t){let A=p-y.x,T=M-y.z,C=A*A+T*T,P=n.r*1.7;if(C<P*P&&C>.001){let b=Math.sqrt(C);p+=A/b*(P-b)*.25,M+=T/b*(P-b)*.25}}this.E.colliders(p,M,y=>{let A=(p-y.x)*(y.c??1)-(M-y.z)*(y.s??0),T=(p-y.x)*(y.s??0)+(M-y.z)*(y.c??1);(y.t?Math.abs(A)<y.w+n.r*.6&&Math.abs(T)<y.d+n.r*.6:Math.hypot(p-y.x,M-y.z)<y.r+n.r*.6)&&(p=t.x,M=t.z,t.fy=t.yaw+1.6,t.yaw+=i*3)})}let w=l.waterLevel(p,M);w>-1e8&&w-l.ground(p,M)>.75&&!Wt.uSnow.value?(t.fy=(t.fy||0)+2,t.gx=e.x,t.gz=e.z):(t.x=p,t.z=M)}if(t.v>.05||!t.yo){t.yo=1;let p=l.drive(t.x,t.z,t.y+3)+.03,M=l.waterLevel(t.x,t.z);Wt.uSnow.value&&M>p&&(p=M),t.y=qt(t.y,p,t.v>.05?Math.min(1,i*12):1)}if(f<5){let p=t.x-r.x,M=t.z-r.z,w=Yt(p*r.f[0]+M*r.f[2],-1.5,1.5),y=p-r.f[0]*w,A=M-r.f[2]*w,T=Math.hypot(y,A),C=.85+n.r*.55;T<C&&(t.x+=y/(T||1)*(C-T+.05),t.z+=A/(T||1)*(C-T+.05),n.r>.4&&this.contacts.push({nx:-y/(T||1),nz:-A/(T||1),k:e.kind}))}}};var fi=(s,t)=>[s/2048+.0015,t/2048+.0015,.25-.003,.25-.003],V1={iron:fi(1536,0),prof:fi(1536,512),old:fi(0,1024),plank:fi(512,1024),conc:fi(1024,1024),brick:fi(1536,1024),wall:fi(0,1536),hay:fi(512,1536),wood:fi(1024,1536),white:[.8,.8,.15,.15]};var wl=class{constructor(){this.on=!0,this.c=null}start(){if(this.c){this.c.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.c=new t,n=this.out=e.createGain();n.gain.value=.8;let i=e.createDynamicsCompressor();n.connect(i),i.connect(e.destination);let r=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),o=r.getChannelData(0),a=0;for(let x=0;x<o.length;x++){let g=Math.random()*2-1;a=(a+.04*g)/1.04,o[x]=g*.35+a*4}let l=(x,g,p)=>{let M=e.createBufferSource();M.buffer=r,M.loop=!0;let w=e.createBiquadFilter();w.type=x,w.frequency.value=g,w.Q.value=p;let y=e.createGain();return y.gain.value=0,M.connect(w),w.connect(y),y.connect(n),M.start(0,Math.random()),{l:w,g:y}},c=24,h=new Float32Array(c),u=new Float32Array(c);[0,.45,1,.35,.62,.18,.38,.12,.26,.08,.17,.05,.1].forEach((x,g)=>u[g]=x*(g%2?.8:1));let f=e.createPeriodicWave(h,u);this.o=[1,1.008,.5].map((x,g)=>{let p=e.createOscillator();p.setPeriodicWave(f);let M=e.createGain();return M.gain.value=[.5,.35,.4][g],p.connect(M),p.k=x,p.g=M,p.start(),p});let d=e.createWaveShaper(),m=new Float32Array(513);for(let x=0;x<513;x++){let g=x/256-1;m[x]=Math.tanh(g*2.4)}d.curve=m,this.ef=e.createBiquadFilter(),this.ef.type="lowpass",this.ef.Q.value=.8,this.eg=e.createGain(),this.eg.gain.value=0,this.o.forEach(x=>x.g.connect(d)),d.connect(this.ef),this.ef.connect(this.eg),this.eg.connect(n),this.in=l("bandpass",900,.6),this.gr=l("bandpass",700,.5),this.lo=l("lowpass",130,.7),this.wi=l("bandpass",420,.35),this.wa=l("bandpass",1500,.4),this.am=l("bandpass",300,.4),this.ra=l("highpass",2600,.3),this.h=[392,494].map(x=>{let g=e.createOscillator();g.type="sawtooth",g.frequency.value=x;let p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=900;let M=e.createGain();return M.gain.value=0,g.connect(p),p.connect(M),M.connect(n),g.start(),M})}catch{this.c=null}}set(t,e,n=.06){t.setTargetAtTime(e,this.c.currentTime,n)}idle(){this.c&&this.set(this.out.gain,0,.1)}update(t,e,n,i,r,o,a){if(!this.c)return;let l=e.speed,c=this.on&&i.play?.8:0;this.set(this.out.gain,c);let h=e.rpm/60;for(let m of this.o)this.set(m.frequency,h*m.k,.03);let u=e.stall?0:e.thr;this.set(this.ef.frequency,(260+u*1500+e.rpm*.18)*(a?.62:1)),this.set(this.eg.gain,e.stall?0:(.085+u*.15)*(a?.8:1)*(rallyMix.motor?.51:1)),this.set(this.in.l.frequency,400+e.rpm*.22),this.set(this.in.g.gain,e.stall?0:u*.05);let f={gravel:1,dirt:.7,grass:.42,field:.6,rock:1,deck:.25,river:.4,snowroad:.4,snow:.5,ice:.12}[e.surf]*(e.air>.05?0:1),d=Math.min(1,Math.abs(e.lat)*.12);this.set(this.gr.g.gain,Math.min(.5,f*(l*.011+d*.4))),this.set(this.gr.l.frequency,(e.surf==="grass"||e.surf==="snow"?380:820)+l*14),this.set(this.lo.g.gain,Math.min(.55,l*.016)),this.set(this.wi.g.gain,Math.min(.32,l*l*22e-5)*(a?.5:1)),this.set(this.wa.g.gain,e.depth>.08?Math.min(.5,.05+l*.05):0),this.set(this.am.g.gain,r.storm?.1:.028),this.set(this.ra.g.gain,r.storm&&!r.snow?.06:0);for(let m of this.h)this.set(m.gain,n.horn?.22:0,.012);for(let m of o||[])this.bark(1/(1+m*.12))}env(t,e,n){let i=this.c.currentTime;t.gain.setValueAtTime(0,i),t.gain.linearRampToValueAtTime(e,i+.004),t.gain.exponentialRampToValueAtTime(8e-4,i+n)}burst(t,e,n,i,r){let o=this.c,a=o.createBufferSource();a.buffer=this.nb;let l=o.createBiquadFilter();l.type=t,l.frequency.value=e,l.Q.value=n;let c=o.createGain();a.connect(l),l.connect(c),c.connect(this.out),this.env(c,i,r),a.start(0,Math.random()),a.stop(o.currentTime+r+.05)}tone(t,e,n,i,r="sine"){let o=this.c,a=o.createOscillator(),l=o.createGain(),c=o.currentTime;a.type=r,a.frequency.setValueAtTime(t,c),a.frequency.exponentialRampToValueAtTime(e,c+i),a.connect(l),l.connect(this.out),this.env(l,n,i),a.start(),a.stop(c+i+.05)}hit(t,e){if(!this.c||!this.on)return;let n=this.c.currentTime;if(n-(this.lh||0)<.09)return;this.lh=n;let i=Yt(e*.075,.05,.9);if(t==="water"){this.burst("bandpass",900,.4,i*.7,.9);return}if(t==="hay"){this.burst("lowpass",420,.6,i,.25);return}this.tone(105,38,i,.28),this.burst("lowpass",t==="metal"?2600:1100,.7,i*.8,t==="fence"?.42:.24),t==="metal"&&(this.tone(610,540,i*.22,.5,"triangle"),this.tone(1130,1010,i*.12,.35,"triangle")),(t==="fence"||t==="pole"||t==="wood")&&this.burst("bandpass",t==="fence"?1500:620,2,i*.8,.16)}bark(t){if(!this.on||rallyMix.dog(t))return;let e=330+Math.random()*90;this.tone(e*1.5,e*.7,t*.3,.13,"sawtooth"),this.burst("bandpass",1100,1.3,t*.4,.11)}beep(t){this.c&&this.on&&this.tone(t,t,.16,.22,"triangle")}};var El=class{constructor(t){this.G=t,this.g=new Map,this.c=new Map;let e=r=>{let o=r[0]+","+r[1],a=this.g.get(o);return a||this.g.set(o,a={x:r[0],z:r[1],e:[]}),a};for(let r of t.segs){let o=e(r.a),a=e(r.b),l=Math.sqrt(r.l2)*r.r.cost;o.e.push([a,l,r.r]),a.e.push([o,l,r.r])}let n=null,i=new Set;for(let r of this.g.values()){if(i.has(r))continue;let o=[r];i.add(r);for(let a=0;a<o.length;a++)for(let[l]of o[a].e)i.has(l)||(i.add(l),o.push(l));(!n||o.length>n.length)&&(n=o)}this.main=n;for(let r of t.villages)r.node=this.near(r.x,r.z)}near(t,e){let n,i=1e18;for(let r of this.main){let o=(r.x-t)**2+(r.z-e)**2;o<i&&(i=o,n=r)}return n}between(t,e){let n=t+">"+e;if(this.c.has(n))return this.c.get(n);let i=this.G.villages.find(a=>a.name===t),r=this.G.villages.find(a=>a.name===e),o=i&&r&&i!==r?this.path(i.node,r.node):null;return this.c.set(n,o),o}from(t,e,n,i){return this.path(this.near(t,e),this.near(n,i))}path(t,e){if(!t||!e||t===e)return null;let n=new Map([[t,0]]),i=new Map,r=[[0,t]],o=c=>{r.push(c);let h=r.length-1;for(;h;){let u=h-1>>1;if(r[u][0]<=r[h][0])break;[r[u],r[h]]=[r[h],r[u]],h=u}},a=()=>{let c=r[0],h=r.pop();if(r.length){r[0]=h;let u=0;for(;;){let f=2*u+1;if(f>=r.length||(f+1<r.length&&r[f+1][0]<r[f][0]&&f++,r[u][0]<=r[f][0]))break;[r[f],r[u]]=[r[u],r[f]],u=f}}return c};for(;r.length;){let[c,h]=a();if(h===e)break;if(!(c>n.get(h)))for(let[u,f,d]of h.e){let m=c+f;m<(n.get(u)??1e18)&&(n.set(u,m),i.set(u,[h,d]),o([m,u]))}}if(!i.has(e))return null;let l=[];for(let c=e;;){let h=i.get(c);if(l.push({x:c.x,z:c.z,r:h?.[1]}),c===t)break;c=h[0]}return l.reverse(),tv(l)}plan(t,e,n){let i=[19.5,26.5,34][e],r=[2.6,3.8,5.2][e],o=5,a=Math.ceil(t.len/o),l=(n.snow?.78:1)*(n.wet?.93:1),c=new Float32Array(a+1);for(let h=0;h<=a;h++){let u=t.atS(h*o);c[h]=i*l*(u.kind==="tertiary"?1:u.kind==="track"?.7:.8)}for(let h of t.turns){let u=Math.round(h.s/o);c[u]=Math.min(c[u],l*(4.4+8.9/Math.max(.34,Math.abs(h.angle)))*(.8+e*.13))}for(let h=a-1;h>=0;h--)c[h]=Math.min(c[h],Math.sqrt(c[h+1]**2+2*o*r*l));return{sp:c,a:r*l,ds:o}}};function tv(s){s[0].s=0;let t=[],e=[];for(let c=1;c<s.length;c++){let h=s[c-1],u=s[c],f=u.x-h.x,d=u.z-h.z,m=Math.hypot(f,d)||.01;u.s=h.s+m;let x=Math.atan2(f,-d);if(t.push({a:h,b:u,yaw:x,dx:f,dz:d,len:m,r:u.r}),c>1){let g=x-t[c-2].yaw;g=Math.atan2(Math.sin(g),Math.cos(g)),Math.abs(g)>.28&&e.push({s:h.s,angle:g})}}let n=s.at(-1).s,i=c=>{c=Yt(c,0,n);let h=0,u=t.length-1;for(;h<u;){let m=h+u>>1;t[m].b.s<c?h=m+1:u=m}let f=t[h],d=(c-f.a.s)/f.len;return{x:f.a.x+f.dx*d,z:f.a.z+f.dz*d,yaw:f.yaw,w:f.r.w,kind:f.r.kind,s:c}},r=(c,h=0)=>{let u=i(c),f=i(c-4),d=i(c+4);u.yaw=Math.atan2(d.x-f.x,f.z-d.z),u.x=(u.x*2+f.x+d.x)/4,u.z=(u.z*2+f.z+d.z)/4;let m=Math.min(1.9,u.w*.235)*h;return u.x+=Math.cos(u.yaw)*m,u.z+=Math.sin(u.yaw)*m,u},o=(c,h,u=0,f=n)=>{let d=1e18,m=0;for(let x of t){if(x.b.s<u||x.a.s>f)continue;let g=Yt(((c-x.a.x)*x.dx+(h-x.a.z)*x.dz)/(x.len*x.len),0,1),p=(c-x.a.x-g*x.dx)**2+(h-x.a.z-g*x.dz)**2;p<d&&(d=p,m=x.a.s+x.len*g)}return{s:m,d:Math.sqrt(d)}},a=[],l=Math.max(2,Math.ceil(n/420));for(let c=1;c<=l;c++)a.push(i(n*c/l));return{P:s,len:n,turns:e,gates:a,atS:i,lane:r,project:o}}var bmLex={"Большебасаево": "Оло Басай", "Кусеево": "Күсей", "Исянбетово": "Иҫәнбәт", "Ахмерово": "Әхмәр", "Тактагулово": "Туҡтағол", "1-е Туркменево": "1-се Төрөкмән", "2-е Туркменево": "2-се Төрөкмән", "Мустаево": "Мостай", "Назарово": "Наҙар", "Туяляс": "Төйәләҫ", "Магнитный Ключ": "Магнит шишмәһе", "Агаслы": "Ағаслы", "Балыклы": "Балыҡлы", "Оптакай": "Әптекәй", "Султанкуль": "Солтанкүл", "Ялангаскуль": "Яланғаскүл", "Амбулатория": "Амбулатория", "Клуб": "Клуб", "Музей Г. Сулейманова": "Ғ. Сөләймәнов музейы", "Мечеть": "Мәсет", "Школа": "Мәктәп", "ФАП": "ФАП", "Пожарная часть": "Янғын һүндереү бүлеге", "Большебасаево, Кусеево, Туяляс и горы на западе. Рельеф и дороги Баймакского района.": "Оло Басай, Күсей, Төйәләҫ һәм көнбайыштағы тауҙар. Баймаҡ районы юлдары буйлап сәйәхәт ит.", "Свободная езда": "Ирекле йөрөү", "Гонка 1 × 1": "Ярыш 1 × 1", "Внедорожник 4×4": "Джип 4×4", "Ралли-хэтчбек": "Ралли-хэтчбек", "Старт": "Старт", "Финиш": "Финиш", "Сезон": "Миҙгел", "Лето": "Йәй", "Зима": "Ҡыш", "Погода": "Һауа торошо", "Ясно": "Аяҙ", "Дождь": "Ямғыр", "Снегопад": "Ҡар", "Время суток": "Тәүлек ваҡыты", "День": "Көндөҙ", "Утро": "Иртән", "Закат": "Ҡояш байығанда", "Ночь": "Төндә", "Соперник": "Көндәш", "Лёгкий": "Еңел", "Средний": "Уртаса", "Сложный": "Ҡатмарлы", "Графика": "Графика", "Авто": "Авто", "Высокая": "Юғары", "Средняя": "Уртаса", "Лёгкая": "Еңел", "Поехали": "Алға!", "Сразу в интересное место": "Ҡыҙыҡлы урынға күсеү", "Грейдер": "Грейдер", "Мост": "Күпер", "Брод": "Кисеү", "Озеро": "Күл", "Горы": "Тауҙар", "Табун": "Өйөр", "Дороги, дома, вода:": "Юлдар, йорттар, һыу ятҡылыҡтары:", "(ODbL). Рельеф: Mapzen Terrain Tiles / SRTM. Текстуры: Poly Haven, модели животных: Quaternius (CC0)": "(ODbL). Рельеф — Mapzen Terrain Tiles / SRTM. Текстуралар — Poly Haven, хайуан моделдәре — Quaternius (CC0)", "Открыть карту": "Картаны асыу", "Пауза": "Тәнәфес", "руль и газ": "руль һәм газ", "Пробел": "Буш ара", "ручник": "ҡул тормозы", "камера": "камера", "на дорогу": "юлға", "сигнал": "сигнал", "фары": "фаралар", "карта": "карта", "пауза": "тәнәфес", "Тормоз": "Тормоз", "Газ": "Газ", "Вид": "Күренеш", "Дорога": "Юл", "W A S D / стрелки": "W A S D / уҡтар", "газ, тормоз, руль": "газ, тормоз, руль", "ручник, для заноса": "ҡул тормозы, шыуҙырыу өсөн", "снаружи, за рулём, капот, сверху": "тыштан, руль артынан, капоттан, өҫтән", "Мышь / B": "Сысҡан / B", "осмотреться / посмотреть назад": "тирә-яҡҡа / артҡа ҡарау", "на дорогу / на грейдер": "юлға / грейдерға", "сигнал / фары / звук": "сигнал / фаралар / тауыш", "большая карта": "ҙур карта", "Геймпад": "Геймпад", "стик, курки, A — ручник, Y — камера": "стик, төймәләр, A — ҡул тормозы, Y — камера", "Продолжить": "Дауам итеү", "Начать заново": "Яңынан башлау", "В меню": "Менюға", "Ещё раз": "Тағы бер тапҡыр", "Закрыть [M]": "Ябыу [M]", "Перенестись к метке": "Билдәгә күсеү", "Клик ставит метку, колесо меняет масштаб": "Билдә ҡуйыр өсөн сирт, масштабты тәгәрмәс менән үҙгәрт", "Загружаю карту района": "Район картаһы йөкләнә", "Музыка": "Музыка", "Штурман": "Штурман", "громкость музыки": "музыка тауышы", "км/ч": "км/сәғ", "об/мин ×100": "әйл/мин ×100", "ДВИГАТЕЛЬ": "МОТОР", "ФАРЫ": "ФАРАЛАР", "Гравий": "Ҡырсынташ", "Полевая дорога": "Баҫыу юлы", "Степь": "Дала", "Пашня": "Һөрөнтө ер", "Камни": "Таштар", "Река": "Йылға", "Укатанный снег": "Тапалған ҡар", "Целина": "Көрт", "Лёд": "Боҙ", "Табун лошадей на дороге": "Юлда йылҡы өйөрө!", "Стадо коров на дороге": "Юлда һыйыр көтөүе!", "Отара овец на дороге": "Юлда һарыҡтар!", "Собака": "Эт", "Не загрузился файл ": "Файл йөкләнмәне — ", "Не загрузилась карта": "Карта йөкләнмәне", "Строю рельеф и реки": "Ер өҫтө һәм йылғалар төҙөлә", "Расставляю дома, заборы и стада": "Йорттар, кәртәләр һәм көтөүҙәр урынлаштырыла", "Выращиваю степь": "Дала йәшәрә", "ФИНИШ": "ФИНИШ", "КОНТРОЛЬ": "ТИКШЕРЕҮ", "СТАРТ": "АЛҒА!", "Ты сошёл с трассы. R вернёт обратно": "Юлдан сыҡтың. Кире ҡайтыр өсөн R төймәһенә баҫ", "Ворота пропущены. R вернёт к последней точке": "Ҡапҡаны үтеп киттең. Һуңғы нөктәгә ҡайтыр өсөн R төймәһенә баҫ", "1-й, впереди на ": "1-се урын, алда — ", "2-й, отстаёшь на ": "2-се урын, артта — ", " м  ·  КП ": " м  ·  Нөктә ", " из ": " / ", "Победа": "Еңеү!", "Второе место": "Икенсе урын", "<tr><td>Твоё время</td><td>": "<tr><td>Һинең ваҡытың</td><td>", "</td></tr><tr><td>Соперник</td><td>": "</td></tr><tr><td>Көндәш</td><td>", "ещё ": "финишҡа тағы ", " м до финиша": " м", "Новый рекорд": "Яңы рекорд", "Рекорд": "Рекорд", "Самая высокая вершина района": "Райондың иң бейек түбәһе", "Песчаный карьер у Кусеево": "Күсей эргәһендәге ҡом карьеры", "Мост у 1-го Туркменево": "1-се Төрөкмән эргәһендәге күпер", "Мост через Туяляс": "Төйәләҫ аша күпер", "Мост у Ахмерово": "Әхмәр эргәһендәге күпер", "Брод через Туяляс": "Төйәләҫ кисеүе", "Открыто: ": "Асылды — ", "Выбери другой финиш": "Башҡа финиш һайла", "Метка": "Билдә", "С": "Т", "Вид снаружи": "Тыштан күренеш", "За рулём": "Руль артынан", "Капот": "Капоттан", "Сверху": "Өҫтән", "Звук включён": "Тауыш ҡабыҙылды", "Звук выключен": "Тауыш һүндерелде", "Забор сломан. Хозяин не обрадуется": "Кәртә һынды. Хужаһы ҡыуанмаҫ", "Двигатель заглох: слишком глубоко. Нажми R": "Һыу тәрән, мотор һүнде. R төймәһенә баҫ", "Перевернулся. Нажми R": "Машина түңкәрелде. R төймәһенә баҫ", "Приехали: ": "Килеп еттек — ", "Вода ": "Һыу ", " км до финиша": " км ҡалды", ", дорога в ": ", юлға тиклем ", "→ направо через ": "→ уңға, ", "← налево через ": "← һулға, ", "Не получилось запустить: ": "Уйын асылманы — ", ". Нужен браузер с WebGL 2.": ". WebGL 2 булған браузер кәрәк.", "АМБУЛАТОРИЯ": "АМБУЛАТОРИЯ", "КЛУБ": "КЛУБ", "МУЗЕЙ Г. СУЛЕЙМАНОВА": "Ғ. СӨЛӘЙМӘНОВ МУЗЕЙЫ", "МЕЧЕТЬ": "МӘСЕТ", "ШКОЛА": "МӘКТӘП", "ПОЖАРНАЯ ЧАСТЬ": "ЯНҒЫН ҺҮНДЕРЕҮ БҮЛЕГЕ"},isBA=true,bmStatic=[];
try{isBA=localStorage.getItem('bmLang')!=='ru'}catch{}
function bmText(v){return isBA&&typeof v==='string'&&Object.prototype.hasOwnProperty.call(bmLex,v)?bmLex[v]:v}
function bmPlace(v){return isBA&&v.startsWith("Озеро ")?bmText(v.slice(6))+" күле":bmText(v)}
function bmRefresh(){
 document.documentElement.lang=isBA?"ba":"ru";
 for(const [t,ru] of bmStatic)t.nodeValue=ru.replace(ru.trim(),bmText(ru.trim()));
 Bt("ov").title=bmText("Открыть карту");
 for(const b of Bt('lang').children)b.setAttribute('aria-pressed',String((b.dataset.locale==="ba")===isBA));
}
function bmInit(){
 const nodes=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let q;
 while(q=nodes.nextNode()){
  if(['STYLE','SCRIPT','AUDIO'].includes(q.parentElement.tagName))continue;
  if(Object.prototype.hasOwnProperty.call(bmLex,q.nodeValue.trim()))bmStatic.push([q,q.nodeValue])
 }
 bmRefresh();
 for(const b of Bt('lang').children)b.onclick=()=>{
  isBA=b.dataset.locale==='ba';try{localStorage.setItem('bmLang',isBA?'ba':'ru')}catch{}
  bmRefresh();
  for(const key of ['from','to'])for(const opt of Bt(key).options)opt.textContent=bmText(opt.value);
  for(const el of Bt("quick").children)el.textContent=bmText(el.dataset.place);
  Bt("wetO").textContent=bmText(bt.season==="winter"?"Снегопад":"Дождь");
  if(Nt){Nt.scene.traverse(mesh=>{if(mesh.userData?.bmRepaint)mesh.userData.bmRepaint()});ir()}
  b.blur()
 };
}

var Bt=s=>document.getElementById(s),Tl=window.__A,Zf=new URLSearchParams(location.search),Al=(s,t)=>window.bmWeb.phase(s,t),mh=class{constructor(t){this.w=[],this.q=[],this.cb=new Map,this.id=1;let e=URL.createObjectURL(new Blob([window.__W],{type:"text/javascript"}));for(let n=0;n<t;n++){let i=new Worker(e);i.busy=0,i.onerror=err=>window.bmWeb.problem(err),i.onmessage=r=>{let{id:o,r:a,err:l}=r.data;i.busy--;let c=this.cb.get(o);this.cb.delete(o),l?(console.error("worker",l),window.bmWeb.problem(l)):c?.(a),this.pump()},this.w.push(i)}}init(t){return Promise.all(this.w.map(e=>new Promise(n=>{let i=this.id++;this.cb.set(i,n),e.busy++,e.postMessage({type:"init",D:t,id:i})})))}run(t,e=0){return new Promise(n=>{t.id=this.id++,t.pri=e,this.cb.set(t.id,n),this.q.push(t),this.dirty=1,this.pump()})}pump(){this.dirty&&(this.q.sort((t,e)=>t.pri-e.pri),this.dirty=0);for(let t of this.w)for(;t.busy<2&&this.q.length;){let e=this.q.shift();t.busy++,t.postMessage(e)}}get pending(){return this.cb.size}},bt={mode:"free",car:"niva",season:"summer",weather:"clear",tod:"day",level:1,qual:"auto",cam:0,play:!1,pause:!1};try{Object.assign(bt,JSON.parse(localStorage.getItem("baymak4")||"{}"),{play:!1,pause:!1})}catch{}var _h=()=>{try{let{mode:s,car:t,season:e,weather:n,tod:i,level:r,qual:o,cam:a,from:l,to:c}=bt;localStorage.setItem("baymak4",JSON.stringify({mode:s,car:t,season:e,weather:n,tod:i,level:r,qual:o,cam:a,from:l,to:c}))}catch{}},Ct,Nt,O,ds,Hn,cn,Fe,Pi,ps,ge=null,Fi=!1,Sn=null,kn=null,Ll=0,ls=!1,jn=new Set,pe={x:0,y:0,t:0,drag:!1},ev=s=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error(bmText("Не загрузился файл ")+s.slice(0,60))),n.src=s});async function nv(){let[s,t]=await Promise.all([Tl.geo,Tl.models].map(h=>typeof h=="string"?fetch(h).then(u=>{if(!u.ok)throw new Error(bmText("Не загрузилась карта"));return u.json()}):h));Al(.2,bmText("Строю рельеф и реки"));let e={},n=Object.keys(Tl.img),i=0,r=Promise.all(n.map(async h=>{e[h]=await ev(Tl.img[h]),Al(.2+.25*++i/n.length)}));Pi=new mh((navigator.hardwareConcurrency||4)>6?3:2);let o=Pi.init(s);await new Promise(h=>setTimeout(h,30)),Ct=Pf(s);let[a]=await o;await r,Al(.5,bmText("Расставляю дома, заборы и стада")),await new Promise(h=>setTimeout(h,20)),Nt=new Ml(Bt("game"),Ct,Pi,{img:e,models:t}),Nt.cellSet=new Set(a.cells.map(([h,u])=>Math.floor(h/256)+","+Math.floor(u/256))),Nt.dyn=[],ds=new El(Ct),Hn=new Sl(Nt,Ct,t),cn=new wl,O=new bl(Ct,bt.car),Nt.onCell=iv,sv(),uv(),lv(),ov(),mv(),Pi.run({type:"map",w:900,h:1195},5e3).then(h=>{let u=document.createElement("canvas");u.width=900,u.height=1195,u.getContext("2d").putImageData(new ImageData(h.img,900,1195),0,0),ps=_v(u),Kf()}),vv(),wh(),Eh(),Nt.setQuality(bt.qual==="auto"?matchMedia("(pointer:coarse)").matches?"low":"high":bt.qual),rr=bt.qual==="auto"?matchMedia("(pointer:coarse)").matches?0:2:-1,Th(),addEventListener("resize",()=>{Nt.resize(),lo()}),requestAnimationFrame(Fl);let startedAt=performance.now(),l=0,c=()=>{l=Math.max(l,Pi.pending),Al(.55+.45*(1-Pi.pending/Math.max(1,l)),bmText("Выращиваю степь")),Nt.near.length&&Nt.cellsLive.size&&Pi.pending<l*.25||performance.now()-startedAt>15000?window.bmWeb.finish(Nt,ev):setTimeout(c,150)};setTimeout(c,400)}var yh=(s,t,e,n="#f4f3ec",i="#15181a",r="700 60px Arial")=>{let o=os(bmText(s),t,e,n,i,r);o.material=new Ie({map:o.material.map});o.userData.bmRepaint=()=>{
 const tex=o.material.map,canvas=tex.image,g=canvas.getContext("2d");g.fillStyle=n;g.fillRect(0,0,canvas.width,canvas.height);g.fillStyle=i;g.fillText(bmText(s),256,canvas.height/2+4,480);tex.needsUpdate=true
};return o};function iv(s,t){let e=s.extra=new Ue;for(let n of t.labels){let i=Math.max(2.2,n.t.length*.23),r=yh(n.t.toUpperCase(),i,.5,n.t==="\u041C\u0435\u0447\u0435\u0442\u044C"?"#1c5c46":"#27466b","#f4f1e6","700 52px Arial");r.position.set(n.x,n.y,n.z),r.rotation.y=n.a,r.translateZ(.06),e.add(r)}for(let n of t.cars){let i=["sedan","uaz","niva","sedan","hatch"][n.c],r=oo(i,[13617851,8227462,4024907,9056039,2968178][n.c]).group;r.position.set(n.x,n.y,n.z),r.rotation.y=n.a+(n.c&1?Math.PI:0),e.add(r)}e.children.length&&Nt.scene.add(e)}function sv(){let s=new Zn(.035,.035,2.7,8),t=new Ie({color:10133667}),e=new Ie({color:9410200}),n=(i,r,o,a,l,c)=>{let h=new Ue,u=Ct.ground(i,r);for(let g of l>1?[-l*.36,l*.36]:[0]){let p=new oe(s,t);p.position.set(g,1.2,-.05),p.castShadow=!0,h.add(p)}let f=a();f.position.set(0,2.2,0),h.add(f);let d=new oe(new xn(l,c),e);d.rotation.y=Math.PI,d.position.set(0,2.2,-.012),h.add(d),h.position.set(i,u,r),h.rotation.y=o,Nt.scene.add(h);let m={t:0,x:i,z:r,r:.12,y0:u-1,y1:u+2.4,m:"metal"},x=Math.floor(i/16)+","+Math.floor(r/16);Nt.colGrid.has(x)||Nt.colGrid.set(x,[]),Nt.colGrid.get(x).push(m)};for(let i of Ct.villages){let r=0,o=[];for(let a of Ct.segs){if(r>3||a.r.kind!=="tertiary"&&a.r.kind!=="unclassified")continue;let l=Ct.village(a.a[0],a.a[1]),c=Ct.village(a.b[0],a.b[1]);if(Math.hypot(a.a[0]-i.x,a.a[1]-i.z)>1900||l<.03==c<.03||o.some(M=>Math.hypot(M[0]-a.a[0],M[1]-a.a[1])<500))continue;o.push(a.a),r++;let h=c>l?1:-1,u=Math.sqrt(a.l2),f=a.vx/u*h,d=a.vz/u*h,m=c>l?a.a:a.b,x=a.w/2+2,g=m[0]-d*x,p=m[1]+f*x;n(g,p,Math.atan2(-f,-d),()=>yh(i.name,Math.max(2,i.name.length*.2),.55),Math.max(2,i.name.length*.2),.55)}}for(let i of Hn.herds)if(i.cross)for(let r of[-1,1]){let o=Ct.nearest(i.cross.bx,i.cross.bz);if(!o)continue;let a=Math.sin(o.yaw)*r,l=-Math.cos(o.yaw)*r,c=Ct.nearest(i.cross.bx-a*110,i.cross.bz-l*110);if(!c||c.d>30)continue;let h=c.w/2+1.8,u=c.x-l*h,f=c.z+a*h;n(u,f,Math.atan2(-a,-l),rv,.95,.85)}}var Rl;function rv(){if(!Rl){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d");t.lineJoin="round",t.beginPath(),t.moveTo(128,16),t.lineTo(244,232),t.lineTo(12,232),t.closePath(),t.fillStyle="#f6f4ec",t.fill(),t.strokeStyle="#c8231c",t.lineWidth=20,t.stroke(),t.fillStyle="#15181a",t.fillRect(78,140,86,38),t.fillRect(158,126,34,26);for(let e of[82,98,140,154])t.fillRect(e,176,9,34);t.fillRect(72,142,6,34),t.fillRect(166,114,5,14),t.fillRect(180,114,5,14),Rl=new Si(s),Rl.colorSpace=Le}return new oe(new xn(.95,.95),new Ie({map:Rl,alphaTest:.5}))}var Ni;function ov(){let s=new ce;s.setAttribute("position",new te([0,0,-.35,0,0,.35,-1,0,.1,0,0,-.35,0,0,.35,1,0,.1],3)),s.setAttribute("aB",new te([0,0,1,0,0,1],1));let t=new Ne({side:Me,uniforms:{uTime:Wt.uTime,uFog:Wt.uFog},vertexShader:"attribute float aB;uniform float uTime;varying float d;void main(){vec3 p=position;float k=instanceMatrix[3].x;float f=sin(uTime*7.+k)*smoothstep(-.2,.6,sin(uTime*.5+k*.1));p.y+=aB*f*.5;vec4 q=viewMatrix*modelMatrix*instanceMatrix*vec4(p,1.);d=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:`uniform vec3 uFog;varying float d;void main(){gl_FragColor=vec4(mix(vec3(.05,.045,.04),uFog,clamp(d/900.,0.,.8)),1.);
#include <colorspace_fragment>
}`});Ni=new li(s,t,22),Ni.frustumCulled=!1,Nt.scene.add(Ni),Ni.d=Array.from({length:22},(e,n)=>({r:20+Math.random()*60,h:22+Math.random()*50,p:Math.random()*6.28,s:.12+Math.random()*.16,k:n%5===0?1.5:.55,x:0,z:0}))}function av(){let s=new we,t=Wt.uTime.value;Ni.visible=!Nt.season.night&&!Nt.season.storm,Ni.d.forEach((e,n)=>{if(!e.on||Math.hypot(e.x-O.x,e.z-O.z)>420){let r=Math.random()*6.28,o=80+Math.random()*250;e.x=O.x+Math.sin(r)*o,e.z=O.z+Math.cos(r)*o,e.y=Ct.base(e.x,e.z),e.on=1}let i=e.p+t*e.s;s.position.set(e.x+Math.sin(i)*e.r,e.y+e.h+Math.sin(t*.3+e.p)*4,e.z+Math.cos(i)*e.r),s.rotation.set(0,i+Math.PI/2+Math.PI,.35),s.scale.setScalar(e.k),s.updateMatrix(),Ni.setMatrixAt(n,s.matrix)}),Ni.instanceMatrix.needsUpdate=!0}var Ve=[];function lv(){let s=[["sedan",14209988],["uaz",7307128],["sedan",8137250],["niva",3757116],["hatch",2837626],["uaz",12170404],["sedan",5069412],["niva",13222834]];for(let[e,n]of s){let i=oo(e,n);i.group.visible=!1,Nt.scene.add(i.group),Ve.push({m:i,k:e,on:0,s:0,v:0,col:{t:1,x:0,z:0,w:.82,d:1.95,c:1,s:0,y0:0,y1:2,m:"metal"},stun:0})}let t=oo("hatch",1859502);t.group.visible=!1,Nt.scene.add(t.group),Ve.rival=t}function cv(s){if(Nt.dyn.length=0,ge){Ve.forEach(t=>{t.m.group.visible=!1,t.on=0});return}for(let t of Ve){if(!t.on){if((t.wait=(t.wait??Math.random()*4)-s)>0)continue;t.wait=2+Math.random()*4;let f=Ct.villages[Math.random()*Ct.villages.length|0].name,d=Ct.villages[Math.random()*Ct.villages.length|0].name,m=ds.between(f,d);if(!m)continue;let x=m.project(O.x,O.z);if(x.d>650)continue;let g=x.s+(Math.random()<.65?1:-1)*(260+Math.random()*330);if(g<30||g>m.len-60)continue;let p=m.lane(g,.9);if(Math.hypot(p.x-O.x,p.z-O.z)<190||Ve.some(M=>M.on&&Math.hypot(M.x-p.x,M.z-p.z)<40))continue;Object.assign(t,{on:1,p:m,s:g,v:10,x:p.x,z:p.z,cruise:(t.k==="uaz"?12:15)+Math.random()*6,stun:0,off:0})}let e=t.p.atS(t.s),n=e.kind==="tertiary"?1:.62,i=t.cruise*n*(Nt.season.snow?.75:1);for(let f of t.p.turns)f.s>t.s&&f.s-t.s<45&&(i=Math.min(i,5+3/Math.abs(f.angle)));let r=Math.sin(e.yaw),o=-Math.cos(e.yaw),a=(f,d,m)=>{let x=f-t.x,g=d-t.z,p=x*r+g*o,M=Math.abs(-x*o+g*r);p>0&&p<7+t.v*1.9&&M<m&&(i=Math.min(i,Math.max(0,(p-7)*.7)))};a(O.x,O.z,1.9);for(let f of Ve)f!==t&&f.on&&a(f.x,f.z,1.7);for(let f of Hn.herds)if(Math.abs(f.x-t.x)<90&&Math.abs(f.z-t.z)<90&&!f.dog)for(let d of f.a)a(d.x,d.z,2.1);t.stun>0&&(t.stun-=s,i=0),t.v+=Yt(i-t.v,-7*s,2.4*s),t.s+=t.v*s;let l=t.p.lane(t.s,.9);t.x=l.x,t.z=l.z;let c=Math.hypot(t.x-O.x,t.z-O.z);if(t.s>t.p.len-15||c>760){t.on=0,t.m.group.visible=!1,t.wait=1;continue}let h=t.m.group;h.visible=!0,Mh(h,l.x,l.z,l.yaw,s,t.v,t.m.ref);let u=-l.yaw;Object.assign(t.col,{x:l.x,z:l.z,c:Math.cos(u),s:Math.sin(u),y0:h.position.y-.5,y1:h.position.y+1.7,car:t}),Nt.dyn.push(t.col),t.v>5&&e.kind!=="x"&&Math.random()<s*t.v*.9&&!Nt.season.storm&&!Nt.season.snow&&c<220&&Nt.emit(l.x-r*2,h.position.y+.3,l.z-o*2,0,.5,0,2.2,1,4,[.66,.57,.43],.17)}}var hv=new ue,Cl=new N,dh=new N,Il=new N;function Mh(s,t,e,n,i,r,o){let a=[Math.sin(n),-Math.cos(n)],l=[Math.cos(n),Math.sin(n)],c=(x,g)=>Ct.drive(t+a[0]*x+l[0]*g,e+a[1]*x+l[1]*g,s.userData.y??1e9),h=c(1.3,0),u=c(-1.3,0),f=c(0,.7),d=c(0,-.7),m=(h+u)/2;s.userData.y=m,Il.set(-a[0]*2.6,-(h-u),-a[1]*2.6).normalize(),Cl.set(l[0]*1.4,f-d,l[1]*1.4).normalize(),dh.crossVectors(Il,Cl).normalize(),Cl.crossVectors(dh,Il),s.quaternion.setFromRotationMatrix(hv.makeBasis(Cl,dh,Il)),s.position.set(t,m+.01,e);for(let x of o.wheels)x.w.rotation.x-=r*i/.33}var Bl;function uv(){Bl=[0,1].map(s=>{let t=new Ue,e=new Ie({color:s?15854038:14707002}),n=new Ie({color:1711639});for(let r of[-1,1]){let o=new oe(new Ze(.35,4.9,.35),e);o.position.set(r*5.6,2.3,0),o.castShadow=!0;let a=new oe(new Ze(1.1,.5,1.1),n);a.position.set(r*5.6,.2,0),t.add(o,a)}for(let r of[0,Math.PI]){let o=yh(s?"\u0424\u0418\u041D\u0418\u0428":"\u041A\u041E\u041D\u0422\u0420\u041E\u041B\u042C",11.4,.95,s?"#f1e9d6":"#e0693a","#15100a","800 40px Arial");o.position.set(0,4.7,r?-.19:.19),o.rotation.y=r,t.add(o)}let i=new oe(new Ze(11.6,1,.34),n);return i.position.y=4.7,t.add(i),t.visible=!1,Nt.scene.add(t),t})}function fv(){let s=kn=ds.between(bt.from,bt.to);ge={...ds.plan(s,bt.level,Nt.season),count:3.4,time:0,player:0,safe:0,next:0,ai:4,v:0,aiT:null,p:s};let t=s.lane(5,.9);ms(t.x,t.z,t.yaw),Ve.rival.group.visible=!0,Mh(Ve.rival.group,...Object.values((e=>({x:e.x,z:e.z,y:e.yaw}))(s.lane(4,-.9))),0,0,Ve.rival.ref)}var Ul=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+(s%60).toFixed(2).padStart(5,"0");function dv(s){let t=ge,e=t.p;if(t.count>0){let h=Math.ceil(t.count-.4);t.count-=s;let u=Math.ceil(t.count-.4);if(Bt("count").textContent=u>0?u:bmText("СТАРТ"),u!==h&&(cn.beep(u>0?440:880),u===0&&rallyMix.say("go")),t.count<=0&&setTimeout(()=>Bt("count").textContent="",600),t.count>.4)return!1}t.time+=s;let n=Math.min(t.sp.length-1,Math.floor(t.ai/t.ds));t.v+=Yt(t.sp[n]-t.v,-t.a*1.4*s,t.a*s),t.ai=Math.min(e.len,t.ai+t.v*s),t.ai>=e.len&&t.aiT===null&&(t.aiT=t.time);let i=e.lane(t.ai,-.9);Ve.rival.group.visible=t.aiT===null,Mh(Ve.rival.group,i.x,i.z,i.yaw,s,t.v,Ve.rival.ref),Math.random()<s*t.v*.8&&!Nt.season.snow&&!Nt.season.storm&&Nt.emit(i.x-Math.sin(i.yaw)*2,Ve.rival.group.position.y+.3,i.z+Math.cos(i.yaw)*2,0,.6,0,2.4,1,4.5,[.66,.57,.43],.2);let r=e.gates[t.next],o=t.next?e.gates[t.next-1].s:0,a=e.project(O.x,O.z,o-90,r.s+100);a.d<18?(t.player=Yt(a.s,0,r.s),a.d<5&&(t.safe=t.player)):t.time%3<s&&Kn(bmText("Ты сошёл с трассы. R вернёт обратно"),2);let l=t.next===e.gates.length-1;Bl.forEach((h,u)=>{h.visible=u===Number(l),h.visible&&(h.position.set(r.x,Ct.drive(r.x,r.z),r.z),h.rotation.y=-r.yaw)}),Math.hypot(r.x-O.x,r.z-O.z)<8.5?(t.safe=r.s,t.next++,t.next===e.gates.length?pv():cn.beep(660)):a.s>r.s+10&&a.d<18&&Kn(bmText("Ворота пропущены. R вернёт к последней точке"),1.5),Bt("rt").textContent=Ul(t.time);let c=t.player-t.ai;return Bt("rp").textContent=(c>=0?bmText("1-й, впереди на "):bmText("2-й, отстаёшь на "))+Math.abs(Math.round(c))+bmText(" м  ·  КП ")+t.next+bmText(" из ")+e.gates.length,Bt("prog").children[0].style.width=100*t.player/e.len+"%",Bt("prog").children[1].style.left=100*t.ai/e.len+"%",!0}function pv(){let s=ge,t=s.aiT===null||s.aiT>s.time;bt.pause=!0;let e="bm4|"+[bt.from,bt.to,bt.season,bt.weather,bt.level,bt.car].join("|"),n=1/0;try{n=+localStorage.getItem(e)||1/0,s.time<n&&localStorage.setItem(e,s.time)}catch{}Bt("fh").textContent=t?bmText("Победа"):bmText("Второе место"),Bt("ft").textContent=bmText(bt.from)+" \u2192 "+bmText(bt.to)+", "+(s.p.len/1e3).toFixed(1)+" \u043A\u043C",Bt("fr").innerHTML=bmText("<tr><td>Твоё время</td><td>")+Ul(s.time)+bmText("</td></tr><tr><td>Соперник</td><td>")+(s.aiT?Ul(s.aiT):bmText("ещё ")+Math.ceil(s.p.len-s.ai)+bmText(" м до финиша"))+"</td></tr><tr><td>"+(s.time<n?bmText("Новый рекорд"):"\u0420\u0435\u043A\u043E\u0440\u0434")+"</td><td>"+Ul(Math.min(n,s.time))+"</td></tr>",Bt("finish").classList.remove("hid"),cn.beep(t?990:330),rallyMix.say("finish")}var ln=[];function mv(){let s=[0,0,-1];for(let i=0;i<Ct.H.length;i++)if(Ct.H[i]>s[2]){let r=Ct.x0+i%Ct.D.nx*32,o=Ct.z0+Math.floor(i/Ct.D.nx)*32;r>Ct.x0+300&&o>Ct.z0+300&&o<Ct.zmax-300&&(s=[r,o,Ct.H[i]])}for(let i of Ct.lakes.slice(0,5))ln.push({n:"\u041E\u0437\u0435\u0440\u043E "+i.name,x:i.x,z:i.z,r:Math.max(i.r-i.l,i.b-i.t)/2+20});ln.push({n:"\u0421\u0430\u043C\u0430\u044F \u0432\u044B\u0441\u043E\u043A\u0430\u044F \u0432\u0435\u0440\u0448\u0438\u043D\u0430 \u0440\u0430\u0439\u043E\u043D\u0430",x:s[0],z:s[1],r:130},{n:"\u041F\u0435\u0441\u0447\u0430\u043D\u044B\u0439 \u043A\u0430\u0440\u044C\u0435\u0440 \u0443 \u041A\u0443\u0441\u0435\u0435\u0432\u043E",x:1900,z:-5300,r:260}),Ct.bridges.filter(i=>i.r.kind==="tertiary").forEach((i,r)=>ln.push({n:["\u041C\u043E\u0441\u0442 \u0443 1-\u0433\u043E \u0422\u0443\u0440\u043A\u043C\u0435\u043D\u0435\u0432\u043E","\u041C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0422\u0443\u044F\u043B\u044F\u0441","\u041C\u043E\u0441\u0442 \u0443 \u0410\u0445\u043C\u0435\u0440\u043E\u0432\u043E"][r]||"\u041C\u043E\u0441\u0442",x:i.x,z:i.z,r:30}));for(let i of Ct.villages)ln.push({n:i.name,x:i.x,z:i.z,r:260});let e=ao();ln.push({n:"\u0411\u0440\u043E\u0434 \u0447\u0435\u0440\u0435\u0437 \u0422\u0443\u044F\u043B\u044F\u0441",x:e.x,z:e.z,r:28});let n;try{n=new Set(JSON.parse(localStorage.getItem("bm4poi")||"[]"))}catch{n=new Set}ln.got=n}function gv(){for(let s of ln)if(!ln.got.has(s.n)&&Math.hypot(O.x-s.x,O.z-s.z)<s.r){ln.got.add(s.n);try{localStorage.setItem("bm4poi",JSON.stringify([...ln.got]))}catch{}Kn(bmText("Открыто: ")+bmPlace(s.n)+"  \xB7  "+ln.got.size+bmText(" из ")+ln.length,4);break}}function ao(){if(ao.c)return ao.c;let s=Ct.streams[0],t=null;for(let e=600;e<s.pts.length-400;e++){let n=s.pts[e],i=Math.hypot(n.x+2300,n.z-3e3);if(i>4200||Ct.nearest(n.x,n.z)?.d<45||n.dep>.6)continue;let r=[-34,34].map(a=>Ct.slope(n.x-n.tz*a,n.z+n.tx*a)),o=n.dep+Math.max(...r)*4+i/9e3+Ct.meadow(n.x,n.z)*-.2;(!t||o<t.sc)&&(t={sc:o,x:n.x,z:n.z,tx:n.tx,tz:n.tz})}return ao.c=t}var bh={\u0413\u0440\u0435\u0439\u0434\u0435\u0440:()=>co(-2620,-1500,"tertiary",0),\u041C\u043E\u0441\u0442:()=>{let s=Ct.bridges.find(e=>e.r.kind==="tertiary"&&e.x<4e3),t=Ct.nearestWide(s.x-s.ux*62,s.z-s.uz*62,e=>e.r.main);Pl(t.x,t.z,s.x,s.z)},\u0411\u0440\u043E\u0434:()=>{let s=ao();Pl(s.x+s.tz*46,s.z-s.tx*46,s.x,s.z)},\u041E\u0437\u0435\u0440\u043E:()=>{let s=Ct.lakes[1],t=0,e,n;for(;t<6.3;t+=.2){let i=40;for(;i<900&&(e=s.x+Math.sin(t)*i,n=s.z+Math.cos(t)*i,!(Ct.lakeSD(s,e,n)>26));i+=8);if(Ct.slope(e,n)<.12&&Ct.forest(e,n)<.3)break}Pl(e,n,s.x+60,s.z+90)},\u0413\u043E\u0440\u044B:()=>{let s=Ct.nearestWide(-6900,1200,t=>!0);ms(s.x,s.z,-1.5)},\u0422\u0430\u0431\u0443\u043D:()=>{let s=Hn.herds.filter(t=>t.kind==="horse"&&!t.cross).sort((t,e)=>Math.hypot(t.x+2300,t.z-3e3)-Math.hypot(e.x+2300,e.z-3e3))[0];Pl(s.x+48,s.z+30,s.x,s.z)}},Pl=(s,t,e,n)=>ms(s,t,Math.atan2(e-s,-(n-t)));function co(s,t,e,n){let i=Ct.nearestWide(s,t,e?a=>a.r.kind===e:null),r=i.yaw;Math.cos(r-n)<0&&(r+=Math.PI);let o=i.w>5?i.w*.23:0;ms(i.x+Math.cos(r)*o,i.z+Math.sin(r)*o,r)}function ms(s,t,e){O.reset(s,t,e),an.lean=0,Di=!1,pe.x=pe.y=0,Nt.tl=[null,null],jn.clear(),Nt.dirtyPatch=!0,Nt.tk=0}function Sh(s){let t=Ct.villages.find(e=>e.name===s)||Ct.villages[0];if(s==="\u0411\u043E\u043B\u044C\u0448\u0435\u0431\u0430\u0441\u0430\u0435\u0432\u043E"){co(-2199,2986,null,-1.98);return}co(t.x,t.z,null,0)}function Jf(){if(ge){let n=ge.p.lane(Math.max(0,ge.safe-3),.9);ms(n.x,n.z,n.yaw);return}let s=Ct.nearestWide(O.x,O.z),t=s.yaw;Math.cos(t-O.yaw)<0&&(t+=Math.PI);let e=s.w>5?s.w*.23:0;ms(s.x+Math.cos(t)*e,s.z+Math.sin(t)*e,t)}var xv={niva:10299935,hatch:12589089};function wh(){Fe&&Nt.scene.remove(Fe.group),Fe=oo(bt.car,xv[bt.car],{hero:!0}),Nt.scene.add(Fe.group),O.setSpec(bt.car),O.reset(O.x,O.z,O.yaw),nr.uMud.value=.12,nr.uDust.value=.15;let s=Fe.lamps=[];for(let t of[-1,1]){let e=new Zr(16773328,0,120,.46,.55,1.25);e.position.set(t*.5,1.25,Fe.ref.spec.front-.1),e.target.position.set(t*1.3,-1.1,-26),Fe.group.add(e,e.target),s.push(e)}Tv()}function Eh(){Nt.setClimate(bt.season,bt.weather,bt.tod),O.env={snow:bt.season==="winter"?1:0,wet:bt.weather==="wet"?1:0},Fi=bt.tod==="night"||bt.tod==="evening",Bt("wetO").textContent=bt.season==="winter"?bmText("Снегопад"):bmText("Дождь")}function gh(s){Sn=s,kn=null,vh=0}function di(s){cn.start(),_h(),bt.play=!0,bt.pause=!1,ge=null,Bt("menu").classList.add("hid"),Bt("hud").classList.remove("hid"),Bt("finish").classList.add("hid"),Bt("pause").classList.add("hid"),document.body.classList.add("play"),Bl.forEach(t=>t.visible=!1),Ve.rival.group.visible=!1,Ve.forEach(t=>t.on=0),s?(bh[s](),gh(null)):bt.mode==="race"&&bt.from!==bt.to?(fv(),Sn={name:bt.to}):(Sh(bt.from),bt.from!==bt.to&&gh(Ct.villages.find(t=>t.name===bt.to))),di.q=s,Bt("race").classList.toggle("hid",!ge),Bt("keys").style.opacity=1,clearTimeout(di.t),di.t=setTimeout(()=>Bt("keys").style.opacity=0,14e3),Bt("count").textContent="",jn.clear(),document.activeElement?.blur?.(),rallyMix.start()}function Th(){rallyMix.stop();bt.play=!1,bt.pause=!1,ge=null,Sn=null,kn=null,Bt("menu").classList.remove("hid"),Bt("hud").classList.add("hid"),Bt("pause").classList.add("hid"),Bt("finish").classList.add("hid"),document.body.classList.remove("play"),Bl.forEach(s=>s.visible=!1),Ve.rival.group.visible=!1,Sh(bt.from),ir()}function Ol(s=!bt.pause){!bt.play||!Bt("finish").classList.contains("hid")||(bt.pause=s,Bt("pause").classList.toggle("hid",!s),jn.clear())}function Kn(s,t=2.5,e=!1){let n=Bt("msg");n.textContent=bmText(s),n.classList.add("on"),n.classList.toggle("warn",e),Ll=t}function vv(){let s=Ct.villages.map(t=>t.name).sort((t,e)=>t.localeCompare(e,"ru"));bt.from=s.includes(bt.from)?bt.from:"\u0411\u043E\u043B\u044C\u0448\u0435\u0431\u0430\u0441\u0430\u0435\u0432\u043E",bt.to=s.includes(bt.to)?bt.to:"\u041A\u0443\u0441\u0435\u0435\u0432\u043E";for(let t of["from","to"])Bt(t).innerHTML=s.map(e=>`<option value="${e}">${bmText(e)}</option>`).join(""),Bt(t).value=bt[t],Bt(t).onchange=()=>{bt[t]=Bt(t).value,t==="from"&&Sh(bt.from),ir()};for(let t of["season","weather","tod","level","qual"])Bt(t).value=bt[t],Bt(t).onchange=()=>{bt[t]=t==="level"?+Bt(t).value:Bt(t).value,t==="qual"?(rr=bt.qual==="auto"?2:-1,Nt.dyn_=1,Nt.setQuality(bt.qual==="auto"?"high":bt.qual),Nt.resize(1)):t!=="level"&&Eh(),ir()};for(let t of["mode","car"])for(let e of Bt(t).children)e.onclick=()=>{bt[t]=e.dataset.v,t==="car"&&wh(),ir()};for(let t in bh){let e=document.createElement("button");e.dataset.place=t,e.textContent=bmText(t),e.onclick=()=>di(t),Bt("quick").append(e)}Bt("go").onclick=()=>di(),Bt("resume").onclick=()=>Ol(!1),Bt("again").onclick=Bt("fagain").onclick=()=>di(di.q),Bt("tomenu").onclick=Bt("fmenu").onclick=Th,Bt("ov").onclick=()=>sr(),Bt("mclose").onclick=()=>sr(!1),Bt("mtp").onclick=()=>{let t=us||O;sr(!1),bt.play||di("\u0413\u0440\u0435\u0439\u0434\u0435\u0440"),co(t.x,t.z,null,0)},yv()}function ir(){for(let t of["mode","car"])for(let e of Bt(t).children)e.classList.toggle("on",e.dataset.v===bt[t]);let s=bt.from!==bt.to?ds.between(bt.from,bt.to):null;Bt("dist").textContent=s?(s.len/1e3).toFixed(1)+" \u043A\u043C":bmText("Выбери другой финиш"),Bt("lvlF").classList.toggle("hid",bt.mode!=="race"),Bt("qualF").classList.toggle("hid",bt.mode==="race"),Bt("quickF").classList.toggle("hid",bt.mode==="race"),ir.r=s,_h(),Kf()}var cs=s=>(s-Ct.x0)/(Ct.xmax-Ct.x0)*900,hs=s=>(s-Ct.z0)/(Ct.zmax-Ct.z0)*1195;function _v(s){let e=document.createElement("canvas");e.width=1800,e.height=2390;let n=e.getContext("2d");n.imageSmoothingQuality="high",n.drawImage(s,0,0,1800,2390),n.scale(2,2),n.lineJoin=n.lineCap="round",n.strokeStyle="#3b7fa6";for(let r of Ct.streams)n.lineWidth=r.main?1.7:1,n.beginPath(),r.pts.forEach((o,a)=>a%4||n[a?"lineTo":"moveTo"](cs(o.x),hs(o.z))),n.stroke();let i=(r,o,a,l=[])=>{n.setLineDash(l),n.lineWidth=o,n.strokeStyle=a;for(let c of Ct.roads)r(c)&&(n.beginPath(),c.p.forEach((h,u)=>n[u?"lineTo":"moveTo"](cs(h[0]),hs(h[1]))),n.stroke());n.setLineDash([])};i(r=>r.kind==="track",.5,"rgba(70,58,38,.75)",[2.4,1.4]),i(r=>r.main,2.2,"#3c3424"),i(r=>r.kind==="service"||r.kind==="residential",.9,"#e9dfc4"),i(r=>r.kind==="unclassified",1.3,"#f2e3b4"),i(r=>r.kind==="tertiary",1.6,"#f4c95d"),n.fillStyle="#4a2a1c";for(let r of Ct.houses)n.save(),n.translate(cs(r[0]),hs(r[1])),n.rotate(-r[4]),n.fillRect(-r[2]*.03,-r[3]*.03,r[2]*.06,r[3]*.06),n.restore();return e}function $f(s,t,e){s.textAlign="center",s.textBaseline="middle",s.lineJoin="round";let n=(i,r,o,a,l=1,c=600)=>{let[h,u]=t(r,o);s.font=c+" "+e*l+'px "Golos Text",sans-serif',s.lineWidth=e*.28,s.strokeStyle="rgba(15,19,12,.85)",s.strokeText(bmText(i),h,u),s.fillStyle=a,s.fillText(bmText(i),h,u)};for(let i of Ct.villages)n(i.name,i.x,i.z-420,"#fbf5e4",1,700);for(let i of Ct.lakes)i.name&&n(i.name,i.x,i.z,"#bfe2f5",.8);n(bmText("Туяляс"),-1408,3950,"#bfe2f5",.8),n(bmText("Магнитный Ключ"),4e3,-6700,"#bfe2f5",.8)}var Ah=(s,t,e,n)=>{if(t){s.lineJoin=s.lineCap="round";for(let[i,r]of[["rgba(20,10,4,.8)",1.9],["#ff7a42",1]])s.strokeStyle=i,s.lineWidth=n*r,s.beginPath(),t.P.forEach((o,a)=>{let[l,c]=e(o.x,o.z);s[a?"lineTo":"moveTo"](l,c)}),s.stroke()}};function Kf(){if(!ps)return;let s=Bt("ov"),t=s.getContext("2d"),e=720/900;t.drawImage(ps,0,0,720,956);let n=(i,r)=>[cs(i)*e,hs(r)*e];Ah(t,ir.r,n,5),$f(t,n,24);for(let[i,r]of[[bt.from,"#f1e9d6"],[bt.to,"#e0693a"]]){let o=Ct.villages.find(c=>c.name===i),[a,l]=n(o.x,o.z);t.fillStyle=r,t.strokeStyle="#14180f",t.lineWidth=4,t.beginPath(),t.arc(a,l,10,0,7),t.fill(),t.stroke()}}var us=null,Pe={k:1,x:0,z:0};function sr(s=!ls){ls=s,Bt("bigmap").classList.toggle("hid",!s),s&&(jn.clear(),Pe={k:Math.max(innerHeight/1195*1.6,.9),x:O.x,z:O.z},lo())}function lo(){if(!ls||!ps)return;let s=Bt("bigmap").firstElementChild,t=Math.min(2,devicePixelRatio||1);s.width=innerWidth*t,s.height=innerHeight*t;let e=s.getContext("2d");e.scale(t,t);let n=innerWidth,i=innerHeight,r=Pe.k,o=n/2-cs(Pe.x)*r,a=i/2-hs(Pe.z)*r,l=(u,f)=>[cs(u)*r+o,hs(f)*r+a];e.drawImage(ps,o,a,900*r,1195*r),Ah(e,ge?ge.p:kn,l,4),$f(e,l,16);for(let u of ln)if(!Ct.villages.some(f=>f.name===u.n)){let[f,d]=l(u.x,u.z);e.beginPath(),e.arc(f,d,5,0,7),e.fillStyle=ln.got.has(u.n)?"#e0693a":"rgba(241,233,214,.55)",e.fill()}if(us){let[u,f]=l(us.x,us.z);e.fillStyle="#e0693a",e.beginPath(),e.moveTo(u,f),e.lineTo(u-9,f-20),e.arc(u,f-22,9,Math.PI,0),e.closePath(),e.fill()}let[c,h]=l(O.x,O.z);jf(e,c,h,O.yaw,13)}var jf=(s,t,e,n,i)=>{s.save(),s.translate(t,e),s.rotate(n),s.fillStyle="#fff",s.strokeStyle="#14180f",s.lineWidth=i*.22,s.beginPath(),s.moveTo(0,-i),s.lineTo(i*.72,i*.8),s.lineTo(0,i*.4),s.lineTo(-i*.72,i*.8),s.closePath(),s.stroke(),s.fill(),s.restore()};function yv(){let s=Bt("bigmap").firstElementChild,t=null,e=(n,i)=>[Ct.x0+((n-innerWidth/2)/Pe.k+cs(Pe.x))/900*(Ct.xmax-Ct.x0),Ct.z0+((i-innerHeight/2)/Pe.k+hs(Pe.z))/1195*(Ct.zmax-Ct.z0)];s.onpointerdown=n=>{t={x:n.clientX,y:n.clientY,a:Pe.x,b:Pe.z,m:0},s.setPointerCapture(n.pointerId)},s.onpointermove=n=>{if(!t)return;let i=n.clientX-t.x,r=n.clientY-t.y;t.m=Math.max(t.m,Math.hypot(i,r)),Pe.x=t.a-i/Pe.k/900*(Ct.xmax-Ct.x0),Pe.z=t.b-r/Pe.k/1195*(Ct.zmax-Ct.z0),lo()},s.onpointerup=n=>{if(t&&t.m<5){let[i,r]=e(n.clientX,n.clientY);us={x:i,z:r,name:bmText("Метка")},ge||gh(us)}t=null,lo()},s.onwheel=n=>{n.preventDefault();let[i,r]=e(n.clientX,n.clientY),o=Yt(Pe.k*Math.exp(-n.deltaY*.0014),.45,9),a=Pe.k/o;Pe.x=i+(Pe.x-i)*a,Pe.z=r+(Pe.z-r)*a,Pe.k=o,lo()}}function Mv(){let s=Bt("mini"),t=s.getContext("2d"),e=196,n=.3+.14*(1-Mn(O.speed/30)),i=(Ct.xmax-Ct.x0)/900;t.save(),t.clearRect(0,0,392,392),t.beginPath(),t.arc(e,e,e,0,7),t.clip(),t.fillStyle="#3a4030",t.fillRect(0,0,392,392),t.translate(e,e+44),t.rotate(-O.yaw);let r=(h,u)=>[(h-O.x)*n,(u-O.z)*n];ps&&t.drawImage(ps,-(O.x-Ct.x0)*n,-(O.z-Ct.z0)*n,(Ct.xmax-Ct.x0)*n,(Ct.zmax-Ct.z0)*n),Ah(t,ge?ge.p:kn,r,7);let o=ge?ge.p:null;for(let h of Ve)if(h.on){let[u,f]=r(h.x,h.z);t.fillStyle="#f1e9d6",t.fillRect(u-5,f-5,10,10)}for(let h of Hn.herds)if(!h.dog&&Math.abs(h.x-O.x)<600&&Math.abs(h.z-O.z)<600){let[u,f]=r(h.x,h.z);t.fillStyle="#6a4326",t.beginPath(),t.arc(u,f,8,0,7),t.fill()}if(ge){let h=ge.p.atS(ge.ai),[u,f]=r(h.x,h.z);t.fillStyle="#6fb1e6",t.beginPath(),t.arc(u,f,9,0,7),t.fill()}t.restore(),jf(t,e,e+44,0,17),t.fillStyle="#fff",t.font='700 22px "Golos Text"',t.textAlign="center";let a=-O.yaw;t.strokeStyle="rgba(0,0,0,.7)",t.lineWidth=5;let l=e+Math.sin(a)*172,c=e-Math.cos(a)*172+8;t.strokeText(bmText("С"),l,c),t.fillText(bmText("С"),l,c)}addEventListener("keydown",s=>{if(s.target.tagName!=="SELECT"&&(s.target.tagName!=="INPUT"||s.code==="Escape")&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault(),!s.repeat)){if(s.code==="KeyM"&&(bt.play||ls)){sr();return}if(s.code==="Escape"){ls?sr(!1):Ol();return}!bt.play||bt.pause||ls||(jn.add(s.code),Rh(s.code))}});function Rh(s){if(["Equal","Minus","NumpadAdd","NumpadSubtract"].includes(s)){rallyMix.adjust(s==="Equal"||s==="NumpadAdd"?1:-1);return}s==="KeyC"&&(bt.cam=(bt.cam+1)%4,an.lean=0,Di=!1,pe.x=pe.y=0,Kn([bmText("Вид снаружи"),bmText("За рулём"),bmText("Капот"),bmText("Сверху")][bt.cam],1.2),_h()),s==="KeyR"&&Jf(),s==="KeyT"&&!ge&&co(O.x,O.z,"tertiary",O.yaw),s==="KeyL"&&(Fi=!Fi),s==="KeyV"&&(cn.on=!cn.on,rallyMix.mute(),Kn(cn.on?bmText("Звук включён"):bmText("Звук выключен"),1.2))}addEventListener("keyup",s=>jn.delete(s.code));addEventListener("blur",()=>{jn.clear(),bt.play&&!Zf.has("test")&&Ol(!0)});Bt("game").addEventListener("pointerdown",s=>{pe.drag=!0,pe.px=s.clientX,pe.py=s.clientY});addEventListener("pointerup",()=>pe.drag=!1);addEventListener("pointermove",s=>{pe.drag&&(pe.x=pe.x+(s.clientX-pe.px)*.005,pe.y=Yt(pe.y+(s.clientY-pe.py)*.004,-.5,1),pe.px=s.clientX,pe.py=s.clientY,pe.t=1.6)});matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch");for(let s of Bt("touch").children){let t=s.dataset.k;s.addEventListener("contextmenu",e=>e.preventDefault()),s.addEventListener("pointerdown",e=>{e.preventDefault(),e.stopPropagation(),t?jn.add(t):s.dataset.t==="cam"?Rh("KeyC"):s.dataset.t==="reset"?Jf():Ol()});for(let e of["pointerup","pointercancel","pointerleave"])s.addEventListener(e,()=>t&&jn.delete(t))}var Bf=!1;function bv(){let s=(...l)=>l.some(c=>jn.has(c))?1:0,t=s("KeyW","ArrowUp"),e=s("KeyS","ArrowDown"),n=s("KeyD","ArrowRight")-s("KeyA","ArrowLeft"),i=s("Space"),r=s("KeyH"),o=s("KeyB"),a=navigator.getGamepads?.()?.[0];if(a){let l=a.axes[0]||0;Math.abs(l)>.1&&(n=Math.sign(l)*Math.pow(Math.abs(l),1.4)),t=Math.max(t,a.buttons[7]?.value||0),e=Math.max(e,a.buttons[6]?.value||0),i=i||+!!a.buttons[0]?.pressed,r=r||+!!a.buttons[2]?.pressed;let c=!!a.buttons[3]?.pressed;c&&!Bf&&Rh("KeyC"),Bf=c,Math.abs(a.axes[2]||0)>.15&&(pe.x=-a.axes[2]*2,pe.t=.3)}return xh&&Object.assign({},{}),xh||{gas:t,brake:e,steer:n,hand:i,horn:r,back:o}}var xh=null,Di=!1,pi=0,_e=new N,Li=new N,Of=new ue,kf=new N,fs=new N,zl=new N,an={y:0};function Sv(s){kf.fromArray(O.r),fs.fromArray(O.u),zl.fromArray(O.f);let t=Fe.group;Of.makeBasis(kf,fs,zl.clone().negate()),t.quaternion.setFromRotationMatrix(Of),t.position.set(O.x,O.y,O.z).addScaledVector(fs,-O.s.cg+.045),Fe.ref.wheels.forEach((n,i)=>{let r=O.wh[i],o=.36+O.s.travel*.55-(r.F>0?r.len:O.s.travel*.92);n.p.position.y=qt(n.p.position.y,o,1-Math.exp(-s*40)),n.p.rotation.y=n.front?-O.steer:0,n.w.rotation.x=-r.spin}),Fe.ref.wheel.rotation.z=-O.steer*5.2;
if(Fe.ref.wipers){
 const wet=bt.weather==="wet",phase=Fe.ref.wipe||0;
 Fe.ref.wipe=wet&&!bt.pause?(phase+s*(bt.season==="winter"?3.4:5.1))%(Math.PI*2):wet?phase:0;
 const a=.132+.735*(1-Math.cos(Fe.ref.wipe));
 for(const blade of Fe.ref.wipers)blade.rotation.z=a
}let e=ro();e.tail.emissiveIntensity=O.brk||O.hand?3.2:Fi?.9:.12,e.head.emissiveIntensity=Fi?3:.04;for(let n of Fe.lamps)n.intensity=Fi?Nt.season.night?1100:260:0}function wv(s,t){let e=Nt.cam,n=Fe.group,i=O.speed;if(window.__cam){let h=window.__cam;e.position.set(...h[0]),e.up.set(0,1,0),e.lookAt(...h[1]),e.fov=h[2]||50,e.near=.1,e.updateProjectionMatrix(),e.updateMatrixWorld();return}if(pe.t-=s,pe.t<0&&!pe.drag){let h=Math.exp(-s*(i>1?4:.6));pe.x*=h,pe.y*=h}pi*=Math.exp(-s*6);let r=t.back?Math.PI:0,o=62,a=.12,l=bt.play?bt.cam:9,c=innerWidth<innerHeight?12:0;if(Ev(l===1),l===1||l===2){let h=(l===1?Fe.ref.eye:Fe.ref.hood).clone();l===1&&(an.lean=qt(an.lean||0,(!r&&!pe.drag&&Math.abs(pe.x)<.12&&O.long>0?Yt(O.steer*.29+t.steer*.086*Mn(i/9),-.16,.16)*Mn(i/2):0),1-Math.exp(-s*6.7)),h.x+=an.lean*.115,h.z-=Math.min(.014,Math.abs(an.lean)*.07)),_e.copy(h).applyQuaternion(n.quaternion).add(n.position);let u=pe.x-r-(l===1&&!r?an.lean:0);Li.set(-Math.sin(-u)*10*-1,(l===1?-1.36:-1.15)+pe.y*-6+(l===2?.1:0),-Math.cos(u)*10).applyQuaternion(n.quaternion).add(_e),e.position.copy(_e),e.up.copy(fs).lerp(new N(0,1,0),l===1?.61:.35).normalize(),e.lookAt(Li),o=l===1?74:66,a=l===1?.075:.15,o+=i*(l===1?.064:.12)}else if(l===9){let h=performance.now()*5e-5,u=O.yaw+2.55+Math.sin(h)*.35,f=7.4;_e.set(O.x+Math.sin(u)*f,0,O.z-Math.cos(u)*f),_e.y=Math.max(Ct.drive(_e.x,_e.z)+1.25,O.y+.9);let d=innerWidth>820?1.9:0;Li.set(O.x-Math.cos(u)*d*1,O.y+.35,O.z-Math.sin(u)*d*1),e.up.set(0,1,0),e.position.copy(_e),e.lookAt(Li),o=46}else if(l===3)_e.set(O.x-O.f[0]*17,O.y+27,O.z-O.f[2]*17),Di?e.position.lerp(_e,1-Math.exp(-s*3)):e.position.copy(_e),e.up.set(0,1,0),e.lookAt(O.x+O.f[0]*7,O.y,O.z+O.f[2]*7),Di=!0,o=52;else{let h=i>2.5&&O.long>0?Math.atan2(O.v[0],-O.v[2]):O.yaw,u=Math.atan2(Math.sin(h-O.yaw),Math.cos(h-O.yaw))*.45;Di||(an.y=O.yaw,an.h=O.y);let f=O.yaw+u-an.y;f=Math.atan2(Math.sin(f),Math.cos(f)),an.y+=f*(1-Math.exp(-s*(i>1?5.2:3))),an.h=qt(an.h,O.y,Di?1-Math.exp(-s*9):1);let d=an.y+pe.x+r,m=5.5+i*.035,x=1.75+i*.008+pe.y*4;_e.set(O.x-Math.sin(d)*m,an.h+x,O.z+Math.cos(d)*m);let g=Ct.drive(_e.x,_e.z,_e.y+2)+.7,p=Ct.waterLevel(_e.x,_e.z)+.5;_e.y=Math.max(_e.y,g,p);let M=1;for(let w=1;w>.34;w-=.11){let y=qt(O.x,_e.x,w),A=qt(O.z,_e.z,w);Nt.colliders(y,A,T=>{if(T.t!==1||T.m!=="wall"||_e.y>T.y1)return;let C=y-T.x,P=A-T.z;Math.abs(C*T.c-P*T.s)<T.w+.35&&Math.abs(C*T.s+P*T.c)<T.d+.35&&(M=Math.min(M,w-.12))})}an.p=qt(an.p??1,M,1-Math.exp(-s*(M<(an.p??1)?14:2.5))),_e.x=qt(O.x,_e.x,an.p),_e.z=qt(O.z,_e.z,an.p),e.up.set(0,1,0),e.position.copy(_e),Li.set(O.x+Math.sin(d)*3.4,an.h+.72-pe.y*.5,O.z-Math.cos(d)*3.4),e.lookAt(Li),Di=!0,o=60+i*.28}if(pi>.004&&l!==9){let h=pi*(l===1?.15:1);e.position.x+=(Math.random()-.5)*h*.3,e.position.y+=(Math.random()-.5)*h*.3,e.rotateZ((Math.random()-.5)*h*.05)}o=Math.min(o+c,92),(Math.abs(e.fov-o)>.05||e.near!==a)&&(e.fov=qt(e.fov,o,Di||l===1?Math.min(1,s*6):1),e.near=a,e.updateProjectionMatrix()),e.updateMatrixWorld()}function Ev(s){ro().glass.opacity=s?.07:.44}var Ui;function Tv(){Ui??={rt:new sn(416,110,{type:Bn}),c:new ze(18,416/110,.4,4e3),n:0},Ui.rt.texture.wrapS=qn,Ui.rt.texture.repeat.x=-1,Ui.rt.texture.offset.x=1,Fe.ref.mirror.material=new on({map:Ui.rt.texture})}function Av(){if(!bt.play||bt.cam!==1||td()==="low"||Ui.n++%3)return;let s=Ui.c;s.position.copy(Fe.group.position).addScaledVector(fs,1.55).addScaledVector(zl,-1.6),Li.copy(s.position).addScaledVector(zl,-10).addScaledVector(fs,-.5),s.up.copy(fs),s.lookAt(Li),Fe.group.visible=!1;let t=Nt.r.shadowMap.autoUpdate;Nt.r.shadowMap.autoUpdate=!1,Nt.r.setRenderTarget(Ui.rt),Nt.r.render(Nt.scene,s),Nt.r.setRenderTarget(null),Nt.r.shadowMap.autoUpdate=t,Fe.group.visible=!0}var Qf=0,Hf=0;function Nl(s,t){let e=O.speed,n=O.surf,i=O.r[0],r=O.r[2];if(O.hit>1.2)if(pi=Math.min(1.2,pi+O.hit*.09),cn.hit(O.hitM,O.hit),O.broke){let c=O.broke;for(let h=0;h<26;h++)Nt.emit(O.hx+(Math.random()-.5)*2,O.y+(Math.random()-.2),O.hz+(Math.random()-.5)*2,O.v[0]*.6+(Math.random()-.5)*6,2+Math.random()*5,O.v[2]*.6+(Math.random()-.5)*6,1.3,.12+Math.random()*.16,0,[.42,.33,.24],1,11);Kn(bmText("Забор сломан. Хозяин не обрадуется"),2.2)}else if(O.hitM==="metal"&&O.hit>3)for(let c=0;c<14;c++)Nt.emit(O.hx,O.y,O.hz,(Math.random()-.5)*7,Math.random()*4,(Math.random()-.5)*7,.45,.07,0,[4,2.4,1],1,9);else for(let c=0;c<8;c++)Nt.emit(O.hx,O.y-.2,O.hz,(Math.random()-.5)*3,1,(Math.random()-.5)*3,.9,.6,1.4,[.6,.52,.42],.25);O.jolt>0&&(pi=Math.min(1,pi+O.jolt*.5),cn.hit("jolt",O.jolt*5),O.jolt=0);let o=O.env.wet&&!O.env.snow,a=O.depth<.05&&!o&&e>3?O.env.snow?n==="ice"?.15:.9:n==="gravel"||n==="dirt"?.9:n==="field"?1:n==="deck"?0:.28:0;for(let c=2;c<4;c++){let h=O.wh[c];if(!h.F)continue;let u=O.x+i*h.lx-O.f[0]*h.lz,f=O.z+r*h.lx-O.f[2]*h.lz,d=O.y-O.s.cg+.12,m=a*(e*.5+h.slip*14+Math.abs(O.lat)*2.5)*s*1.5;for(let p=0;(p<m||Math.random()<m-p)&&!(p>3);p++){let M=O.env.snow?[.86,.9,.96]:n==="field"?[.42,.33,.23]:[.7,.6,.45];Nt.emit(u+(Math.random()-.5)*.4,d,f+(Math.random()-.5)*.4,O.v[0]*.22+(Math.random()-.5)*1.6,.7+Math.random()*1.1,O.v[2]*.22+(Math.random()-.5)*1.6,1.3+Math.random()*1.6,.7,2.4+e*.09,M,.055+.13*Math.min(1,e/22),0)}if(O.depth>.08&&e>1){let p=e*s*9;for(let M=0;M<p&&M<5;M++){let w=h.lx>0?1:-1;Nt.emit(u+(Math.random()-.5)*.6,O.y-O.s.cg+O.depth*.8,f+(Math.random()-.5)*.6,i*w*(1+e*.33)*Math.random()+O.v[0]*.4,1.2+e*.27*Math.random(),r*w*(1+e*.33)*Math.random()+O.v[2]*.4,.85,.16,.55,[.86,.92,.96],.42,9)}}let x=(n==="grass"||n==="field"||n==="snow"||n==="snowroad"||o)&&O.depth<.05?(n==="snow"||n==="field"?.5:.26)+Math.min(.3,h.slip+Math.abs(O.lat)*.08):Math.abs(O.lat)>2.5||h.slip>.2?.3:0,g=O.height(u,f,O.y)+.045;Nt.track(c-2,u,g,f,i,r,n==="deck"||n==="ice"?0:x,.1)}if(O.depth>.12&&Hf<=.12&&e>5){cn.hit("water",e);for(let c=0;c<30;c++)Nt.emit(O.x+O.f[0]*1.8+(Math.random()-.5)*2,O.y-.2,O.z+O.f[2]*1.8+(Math.random()-.5)*2,O.v[0]*.5+(Math.random()-.5)*7,2+Math.random()*e*.24,O.v[2]*.5+(Math.random()-.5)*7,1,.3,.9,[.88,.93,.97],.5,9)}Hf=O.depth;let l=nr;if(O.depth>.35)l.uMud.value=Math.max(0,l.uMud.value-s*.1),l.uDust.value=Math.max(0,l.uDust.value-s*.2);else{let c=e*s;o||n==="field"||n==="river"?l.uMud.value=Math.min(1,l.uMud.value+c*(n==="field"||n==="grass"?.0011:4e-4)):n==="grass"&&(l.uMud.value=Math.min(.6,l.uMud.value+c*22e-5)),a>.5&&(l.uDust.value=Math.min(1,l.uDust.value+c*4e-4))}O.stall&&!Nl.st&&(Nl.st=1,Kn(bmText("Двигатель заглох: слишком глубоко. Нажми R"),6,!0)),O.stall||(Nl.st=0),O.flip>1.6&&Kn(bmText("Перевернулся. Нажми R"),1,!0)}var vh=0,Vf=0;function Rv(s){ge||!Sn||(vh-=s)>0||(vh=2.5,kn=ds.from(O.x,O.z,Sn.x,Sn.z),Math.hypot(O.x-Sn.x,O.z-Sn.z)<(Sn===us?25:170)&&(Kn(bmText("Приехали: ")+bmText(Sn.name),3.5),rallyMix.say("finish"),Sn=null,kn=null))}function Cv(s){if(Ll>0&&(Ll-=s)<=0&&Bt("msg").classList.remove("on"),Hn.warn&&O.speed>5&&Ll<=.2&&Kn(Hn.warn,.6,!0),(Vf-=s)>0)return;Vf=1/15,Bt("kmh").textContent=Math.round(O.speed*3.6),Bt("gear").textContent=O.gear===0?"R":O.speed<.4?"N":O.gear;let t=Bt("rpm").firstElementChild;t.style.width=Yt(O.rpm/62,0,100)+"%",t.className=O.rpm>5100?"red":"",Bt("surf").textContent=O.depth>.1?bmText("Вода ")+Math.round(O.depth*100)+" см":bmText(Nf[O.surf]),Mv();let e=Bt("nav"),n="",i="",road=null,progress=0;
if(ge&&ge.p.gates[ge.next]){
 n=bt.to;i=((ge.p.len-ge.player)/1e3).toFixed(1)+bmText(" км до финиша");road=ge.p;progress=ge.player
}else if(!ge&&Sn&&kn){
 let r=kn.project(O.x,O.z);n=Sn.name;i=((kn.len-r.s)/1e3).toFixed(1)+" км";
 if(r.d>30)i+=bmText(", дорога в ")+Math.round(r.d)+" м";else{road=kn;progress=r.s}
}
rallyMix.showBends(road,progress);e.children[0].textContent=bmText(n),e.children[1].textContent=i,bt.cam===1&&zf(Fe.ref,{kmh:O.speed*3.6,rpm:O.rpm,gear:O.gear===0?"R":O.speed<.4?"N":O.gear,km:Qf,stall:O.stall,lights:Fi})}// Embedded, offline sounds. Reuse the game's context. Stream the full track instead of decoding it to a large PCM buffer.
const rallyMix=(()=>{
 const song=Bt('bmSong'), clips=Object.create(null), prefs={music:32,voice:true};
 try{const p=JSON.parse(localStorage.getItem('bm5mix')||'{}');
 if(Number.isFinite(p.music))prefs.music=Yt(Math.round(p.music),0,100);if(typeof p.voice==='boolean')prefs.voice=p.voice}catch{}
 let ctx,bus,acoustics,engine,eg,ef,source,loading,lastDog=-20,check=0,lastHerd=-20,lastWild=-20,lastTurn=-20,turns=[],pending='',playing=false,duck=1;
 const sliders=[...document.querySelectorAll('.musicRange')], switches=[...document.querySelectorAll('.speaker')];
 function sync(save=false){
  for(const s of sliders){s.value=prefs.music;s.nextElementSibling.textContent=prefs.music+'%'}
  for(const b of switches)b.setAttribute('aria-pressed',String(prefs.voice));
  if(save)try{localStorage.setItem('bm5mix',JSON.stringify(prefs))}catch{}
  volume();
 }
 function volume(){
  if(!song)return;
  song.volume=prefs.music/100*duck;
  song.muted=!cn?.on||!prefs.music;
 }
 function silence(){pending='';if(source){source.onended=null;try{source.stop()}catch{}source=null}duck=1;volume()}
 function setMusic(v){prefs.music=Yt(Math.round(v),0,100);sync(true)}
 for(let s of sliders){s.oninput=()=>setMusic(+s.value);s.onchange=()=>s.blur()}
 for(let b of switches)b.onclick=()=>{prefs.voice=!prefs.voice;if(!prefs.voice)silence();sync(true);b.blur()};
 function init(){
  if(!cn.c||ctx)return;
  ctx=cn.c;
  bus=ctx.createGain();bus.gain.value=.93;bus.connect(ctx.destination);
  acoustics=ctx.createGain();acoustics.gain.value=1;acoustics.connect(cn.out);
  let samples=JSON.parse(Bt('bmFx').textContent);
  loading=Promise.all(Object.entries(samples).map(async([key,data])=>{
   try{
    let b=atob(data),raw=new Uint8Array(b.length);
    for(let i=0;i<b.length;i++)raw[i]=b.charCodeAt(i);
    const buf=await new Promise((ok,bad)=>ctx.decodeAudioData(raw.buffer,ok,bad));
    const a=buf.getChannelData(0);let peak=.01;
    for(let i=0;i<a.length;i++)peak=Math.max(peak,Math.abs(a[i]));
    let scale=Math.min(4,.91/peak);
    for(let i=0;i<a.length;i++)a[i]*=scale;
    clips[key]=buf;
    if(key==='motor')mountMotor(buf);
    if(pending===key&&bt.play&&!bt.pause&&!ls){pending='';say(key)}
   }catch(e){console.warn('Baymak audio',key,e)}
  }));
 }
 function mountMotor(buf){
  const hz=buf.sampleRate,a=buf.getChannelData(0),start=Math.floor(.08*hz),len=a.length-2*start,blend=Math.floor(.09*hz);
  if(len<=3*blend)return;
  const loop=ctx.createBuffer(1,len-blend,hz),data=loop.getChannelData(0);
  data.set(a.subarray(start+blend,start+len));
  for(let i=0;i<blend;i++){
   const j=data.length-blend+i,u=i/blend;data[j]=a[start+i]*Math.sin(u*Math.PI/2)+data[j]*Math.cos(u*Math.PI/2)
  }
  engine=ctx.createBufferSource();engine.buffer=loop;engine.loop=true;
  ef=ctx.createBiquadFilter();ef.type='lowpass';eg=ctx.createGain();eg.gain.value=0;
  engine.connect(ef);ef.connect(eg);eg.connect(acoustics);engine.start();
 }
 function sample(name,amp,rate=1,pan=0,voice=false){
  if(!ctx||!clips[name]||!cn.on)return;
  const node=ctx.createBufferSource(), gain=ctx.createGain();node.buffer=clips[name];node.playbackRate.value=rate;
  gain.gain.value=amp;node.connect(gain);let out=voice?bus:acoustics;
  if(pan&&ctx.createStereoPanner){let p=ctx.createStereoPanner();p.pan.value=Yt(pan,-.96,.96);gain.connect(p);p.connect(out)}else gain.connect(out);
  node.start();return node;
 }
 function say(key){
  if(!ctx||!prefs.voice||!cn.on||!bt.play||ls||(bt.pause&&key!=='finish'))return false;
  if(!clips[key]){if(key==='go')pending=key;return false}
  if(source&&!['finish','herd','go'].includes(key))return false;
  silence();source=sample(key,.87,1,0,true);if(!source)return false;
  const line=source;line.onended=()=>{if(source===line)source=null};return true;
 }
 function dog(strength){
  if(!ctx||!clips.bark)return false;
  if(!bt.play||bt.pause||ls||!cn.on||ctx.currentTime-lastDog<1.38)return true;
  lastDog=ctx.currentTime;sample('bark',Math.min(.59,.84*strength),.9+.2*Math.random());return true;
 }
 function upcoming(path,s){
  if(!path)return null;
  let first=null,second=null;
  for(const t of path.turns){
   if(t.s<=s+5||Math.abs(t.angle)<=.5)continue;
   if(!first){if(t.s-s>420)return null;first=t;continue}
   if(t.s-first.s<=65)second=t;
   break;
  }
  return first?{first,second,dist:first.s-s}:null;
 }
 function showBends(path,s){
  const el=Bt('bmBends'),p=upcoming(path,s);
  const mark=t=>t.angle>0?'↱':'↰';
  const rounded=d=>Math.max(5,Math.round(d/5)*5);
  let caption='';
  if(p&&p.dist<=220){
   caption=mark(p.first)+' '+rounded(p.dist)+' м';
   if(p.second)caption+='   ·   '+mark(p.second)+' +'+Math.round(p.second.s-p.first.s)+' м';
  }
  if(el.textContent!==caption)el.textContent=caption;
 }
 function ahead(now){
  if(!prefs.voice||O.long<3||(ge&&ge.count>.4))return;
  if(Hn.warn&&now-lastHerd>11){if(say('herd'))lastHerd=now;return}
  if(source||now-lastHerd<2.2||now-lastTurn<1.78)return;
  const path=ge?.p||kn;if(!path)return;
  const pos=ge?{s:ge.player,d:0}:path.project(O.x,O.z);
  if(pos.d>28)return;
  if(ge){const road=path.atS(pos.s);if(Math.hypot(road.x-O.x,road.z-O.z)>25)return}
  const bends=upcoming(path,pos.s);
  if(!bends||bends.dist>Yt(O.speed*4.3,36,145))return;
  let turn=bends.first,where=path.atS(turn.s);
  const dx=where.x-O.x,dz=where.z-O.z;
  if(dx*O.f[0]+dz*O.f[2]<3||Math.hypot(dx,dz)>165)return;
  const announced=(t,p)=>turns.some(b=>now-b.time<18&&Math.sign(t.angle)===b.dir&&Math.hypot(b.x-p.x,b.z-p.z)<15);
  if(announced(turn,where)){
   if(!bends.second||bends.dist>O.speed*1.6||bends.second.s-pos.s>O.speed*2.85)return;
   turn=bends.second;where=path.atS(turn.s);
   if(announced(turn,where))return;
  }
  if(say(turn.angle>0?'right':'left')){
   turns.push({x:where.x,z:where.z,dir:Math.sign(turn.angle),time:now});if(turns.length>10)turns.shift();lastTurn=now
  }
 }
 function nearby(now){
  if(now-lastWild<5.4)return;
  let nearest=78,best=null,pan=0;
  for(const h of Hn.herds){
   if(h.dog||Math.abs(h.x-O.x)>120||Math.abs(h.z-O.z)>120||now-(h.lastSound??-50)<12||!clips[h.kind])continue;
   for(const a of h.a){let dx=a.x-O.x,dz=a.z-O.z,d=Math.hypot(dx,dz);
    if(d<nearest){nearest=d;best=h;pan=(dx*O.r[0]+dz*O.r[2])/(d+2)}
   }
  }
  if(best&&nearest<Math.min(61,32+O.speed*.93)){
   best.lastSound=lastWild=now;
   sample(best.kind,(bt.cam===1?.58:.76)/(1+nearest*.041),.91+Math.random()*.18,pan*.83)
  }
 }
 function update(dt){
  const running=bt.play&&!bt.pause&&!ls&&!document.hidden;
  if(running!==playing){playing=running;
   if(!playing){song.pause();if(!Bt('finish').classList.contains('hid'))pending='';else silence()}
   else song.play().catch(()=>{});
  }
  if(!ctx)return;
  if(engine){
   const amp=running&&!O.stall&&cn.on?(bt.cam===1?.86:1)*(.112+.19*Yt(O.thr||0,0,1)):0;
   cn.set(eg.gain,amp,.055);cn.set(ef.frequency,(bt.cam===1?950:2250)+O.thr*1450,.1);
   cn.set(engine.playbackRate,Yt(O.rpm/2700,.43,2.1)*(bt.car==='hatch'?1.09:1),.065);
  }
  const target=source?.34:1;
  if(Math.abs(target-duck)>.0005){duck=qt(duck,target,1-Math.exp(-dt*(source?16:4.7)));if(Math.abs(target-duck)<.001)duck=target;volume()}
  if(!running||!cn.on)return;
  if((check-=dt)<=0){check=.17;const now=ctx.currentTime;ahead(now);nearby(now)}
 }
 function start(){
  silence();if(!song.src)song.src=song.dataset.src;lastDog=lastWild=lastHerd=lastTurn=-50;turns=[];check=0;
  init();playing=true;volume();song.play().catch(()=>{});
  if(!ge)say('go')
 }
 function mute(){if(!cn.on)silence();volume()}
 function stop(){playing=false;song.pause();silence()}
 function adjust(dir){setMusic(prefs.music+dir*5);Kn('Музыка '+prefs.music+'%',1)}
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden&&bt.play){stop();cn.idle();jn.clear();Ol(true)}
 });
 sync();return {start,update,showBends,say,dog,mute,stop,adjust,get motor(){return !!engine},get keys(){return Object.keys(clips)}}
})();

var Gf=0,rr=2,Dl=0,ph=0,Wf=0,td=()=>rr<0?bt.qual:["low","mid","high"][rr];function Iv(s){if(document.hidden||s>.4||!bt.play||(Dl+=s,ph++,Dl<2.2))return;let t=ph/Dl;if(Dl=ph=0,Wf++,Wf<3||Zf.has("test"))return;let e=Nt.dyn_||1;t<42?e>.72?e*=.87:rr>0?(rr--,Nt.setQuality(td()),e=.9):e>.5&&(e*=.9):t>57&&e<1&&(e=Math.min(1,e*1.06)),e!==Nt.dyn_&&(Nt.dyn_=e,Nt.resize(e))}var Xf=new N,qf=new N,Yf={gas:0,brake:0,steer:0,hand:1,horn:0,back:0};function ed(s){let t=Math.min(s,.05),e=!bt.pause&&!ls,n=bt.play&&e?bv():Yf;if(ge&&e&&bt.play&&(dv(t)||(n={...Yf,gas:0})),e){O.step(t,n,Nt),Qf+=O.speed*t/1e3,cv(t),Hn.update(t,O,n.horn);for(let i of Hn.contacts){let r=O.v[0]*i.nx+O.v[2]*i.nz;r<-1&&(O.v[0]-=i.nx*r*.55,O.v[2]-=i.nz*r*.55,-r>3&&(pi=Math.min(1,pi+.35),cn.hit("hay",-r)))}bt.play&&(Nl(t,n),Nt.tk%25===0&&gv()),av(),Rv(t),cn.update(t,O,n,bt,Nt.season,Hn.barks,bt.cam===1)}else cn.idle();rallyMix.update(t);Sv(t),wv(t,n),Xf.set(O.v[0],0,O.v[2]),qf.set(O.x,O.y,O.z),Nt.update(e?t:0,qf,Fe.group.position,Xf),bt.play&&Cv(t),Av(),Nt.r.info.autoReset=!1,Nt.r.info.reset(),Nt.r.render(Nt.scene,Nt.cam)}function Fl(s){requestAnimationFrame(Fl);let t=(s-Gf)/1e3;if(Gf=s,!nd)try{ed(Yt(t,.001,1)),Iv(t)}catch(e){Fl.e||(Fl.e=1,console.error(e))}}var nd=!1;window.__T={S:bt,begin:di,get V(){return O},get E(){return Nt},get ani(){return Hn},get G(){return Ct},get T(){return Ve},get race(){return ge},get pool(){return Pi},frame:ed,set manual(s){nd=s},set auto(s){xh=s},applyClimate:Eh,applyCar:wh,teleport:ms,toMenu:Th,toggleMap:sr,U:Wt,QUICK:bh,nav:()=>ds,mud:nr,set lights(s){Fi=s}};window.bmWeb.run(async()=>{bmInit();await nv()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
