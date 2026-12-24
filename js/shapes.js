// Every form on the home page is built here from simple solids.
// A solid gives triangles (used to hide grains behind walls) and edges (drawn denser).
// y is up, the ground is y = 0 and one form is about 2 units across.
{
const TAU=Math.PI*2;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a);
const BONE=[.89,.86,.80],PALE=[.97,.95,.91],RED=[.84,.04,.17],GOLD=[.85,.62,.30],OAK=[.80,.61,.41],DARK=[.42,.42,.43],MINT=[.55,.75,.72],SMOKE=[.66,.69,.73];

class Form{
 constructor(){this.tri=[];this.edge=[];this.m=p=>p}
 at(m,fn){const o=this.m;this.m=p=>o(m(p));fn();this.m=o;return this}
 quad(a,b,c,d,col,w=1){this.tri.push([this.m(a),this.m(b),this.m(c),col,w],[this.m(a),this.m(c),this.m(d),col,w])}
 line(a,b,col,n1,n2,w=1){this.edge.push([this.m(a),this.m(b),col,w])}
 // box standing on y, centred on x and z
 box(x,y,z,w,h,d,col,o={}){const a=x-w/2,b=x+w/2,e=z-d/2,f=z+d/2,t=y+h,ew=o.edge??1,q=o.w??1;
  this.quad([a,y,f],[b,y,f],[b,t,f],[a,t,f],col,q);this.quad([b,y,e],[a,y,e],[a,t,e],[b,t,e],col,q);
  this.quad([b,y,f],[b,y,e],[b,t,e],[b,t,f],col,q);this.quad([a,y,e],[a,y,f],[a,t,f],[a,t,e],col,q);
  this.quad([a,t,f],[b,t,f],[b,t,e],[a,t,e],col,q);if(y>.02)this.quad([a,y,e],[b,y,e],[b,y,f],[a,y,f],col,q*.4);
  if(ew)for(const Y of[y,t]){this.line([a,Y,e],[b,Y,e],col,0,0,ew);this.line([b,Y,e],[b,Y,f],col,0,0,ew);this.line([b,Y,f],[a,Y,f],col,0,0,ew);this.line([a,Y,f],[a,Y,e],col,0,0,ew)}
  if(ew)for(const[X,Z]of[[a,e],[b,e],[b,f],[a,f]])this.line([X,y,Z],[X,t,Z],col,0,0,ew);return this}
 // stacked rings: [[radius, y], ...] turned around y with n sides
 lathe(x,z,prof,n,col,o={}){const p=(r,y,i)=>{const a=i/n*TAU+(o.rot||0);return[x+Math.cos(a)*r,y,z+Math.sin(a)*r]};
  for(let k=0;k<prof.length-1;k++)for(let i=0;i<n;i++)this.quad(p(...prof[k],i+1),p(...prof[k],i),p(...prof[k+1],i),p(...prof[k+1],i+1),col,o.w??1);
  if(o.edge!==0)for(const q of prof)if(q[0]>.03)for(let i=0;i<n;i++)this.line(p(...q,i),p(...q,i+1),col,0,0,o.edge??1);
  if(n<9)for(let k=0;k<prof.length-1;k++)for(let i=0;i<n;i++)this.line(p(...prof[k],i),p(...prof[k+1],i),col,0,0,1);return this}
 // round bar along a path
 tube(path,r,col,o={}){const n=8,ring=path.map((p,i)=>{const t=sub(path[Math.min(i+1,path.length-1)],path[Math.max(i-1,0)]),L=len(t)||1,T=t.map(v=>v/L);let u=cross(T,Math.abs(T[1])>.9?[1,0,0]:[0,1,0]);const U=len(u);u=u.map(v=>v/U);const v=cross(T,u);
   return Array.from({length:n},(_,k)=>{const a=k/n*TAU,c=Math.cos(a)*r,s=Math.sin(a)*r;return[p[0]+u[0]*c+v[0]*s,p[1]+u[1]*c+v[1]*s,p[2]+u[2]*c+v[2]*s]})});
  for(let i=0;i<ring.length-1;i++)for(let k=0;k<n;k++)this.quad(ring[i][k],ring[i][(k+1)%n],ring[i+1][(k+1)%n],ring[i+1][k],col,o.w??1);return this}
}

function temple(){const f=new Form,W=BONE;
 f.lathe(0,0,[[1.72,0],[1.72,.1],[0,.1]],72,W,{w:.35,edge:.8});
 f.lathe(0,0,[[1.3,.1],[1.3,.16],[0,.16]],12,W,{w:.35,rot:TAU/24});
 const step=(a,b,y,h,o)=>{f.box(0,y,0,a,h,b,W,o);f.box(0,y,0,b,h,a,W,o)};
 step(1.62,1.24,.16,.15);step(1.24,.96,.31,.3);
 const windows=(z,y,xs)=>xs.forEach(x=>f.box(x,y,z,.075,.1,.012,GOLD,{w:4,edge:1.5}));
 windows(.625,.4,[-.4,-.27,.27,.4]);
 const col=(x,y,z,h)=>{f.box(x,y,z,.032,h,.032,RED,{w:3.5});f.box(x,y+h-.03,z,.1,.03,.045,RED,{w:3})};
 // porch
 for(const x of[-.21,-.07,.07,.21])col(x,.31,.76,.22);f.box(0,.53,.69,.62,.05,.3,PALE);f.box(0,.58,.69,.55,.03,.26,PALE);
 // gallery floors
 const floor=(y,h,core,out)=>{f.box(0,y,0,core,h,core,W);for(let i=0;i<5;i++){const t=(i/4-.5)*out;for(const[x,z]of[[t,out/2],[t,-out/2],[out/2,t],[-out/2,t]])col(x,y,z,h)}};
 floor(.61,.2,.62,.84);f.box(0,.81,0,1,.045,1,PALE);
 for(const s of[-1,1])for(let i=0;i<7;i++){const t=(i/6-.5)*.8;f.box(t,.86,s*.46,.1,.075,.01,MINT,{w:2.5,edge:1.4});f.box(s*.46,.86,t,.01,.075,.1,MINT,{w:2.5,edge:1.4})}
 floor(.855,.22,.56,.78);f.box(0,1.075,0,1.06,.045,1.06,PALE);f.box(0,1.12,0,.66,.1,.66,PALE);
 f.lathe(0,0,[[.2,1.22],[.24,1.27],[.42,1.33],[.4,1.355],[.27,1.4],[.17,1.56],[.15,1.58],[0,1.58]],6,PALE,{w:1.5,rot:TAU/12});
 f.lathe(0,0,[[.055,1.58],[.03,1.62],[.06,1.66],[.03,1.7],[.045,1.73],[.02,1.77],[.03,1.8],[.004,1.92]],14,GOLD,{w:7});
 // tree
 f.tube([[1.05,.16,.1],[1.03,.3,.12],[1.08,.42,.1],[1.05,.55,.08]],.025,SMOKE,{w:2});f.tube([[1.04,.32,.12],[1.14,.44,.14],[1.2,.56,.12]],.016,SMOKE,{w:2});
 f.puff=[];for(let i=0;i<9;i++)f.puff.push([1.08+(rnd()-.5)*.38,.62+(rnd()-.4)*.2,.1+(rnd()-.5)*.34,.12,SMOKE]);
 return f}

function person(f,x,z,h=.36,c=SMOKE){f.lathe(x,z,[[.02,.06],[.035,.06+h*.35],[.045,.06+h*.72],[.015,.06+h*.8],[.03,.06+h*.86],[.028,.06+h*.96],[0,.06+h]],10,c,{w:2.4,edge:0})}
function stand(){const f=new Form;
 f.box(0,0,0,2.9,.06,1.9,BONE,{w:.45,edge:1.5});
 f.box(-.35,.06,-.86,2.1,1.12,.08,PALE,{edge:1.4});f.box(-1.36,.06,-.3,.08,1.12,1.1,BONE,{edge:1.4});
 f.box(.98,.06,-.55,.5,1.5,.5,RED,{w:1.5,edge:1.5});
 for(let i=0;i<13;i++)f.box(-1.2+i*.13,.06,-.8,.03,1.05,.03,OAK,{w:1.5});
 // hanging ring
 for(const[r,y]of[[.78,1.5],[.7,1.5]])f.tube(Array.from({length:49},(_,i)=>[-.25+Math.cos(i/48*TAU)*r,y,.12+Math.sin(i/48*TAU)*r]),.022,PALE,{w:2.4});
 f.lathe(-.25,.12,[[.78,1.42],[.78,1.6]],48,PALE,{w:1.2});
 for(let i=0;i<4;i++){const a=i/4*TAU+.6;f.tube([[-.25+Math.cos(a)*.75,1.6,.12+Math.sin(a)*.75],[-.25+Math.cos(a)*.75,2.1,.12+Math.sin(a)*.75]],.004,SMOKE,{w:3})}
 // round counter, plinths, table
 f.lathe(-.25,.12,[[.34,.06],[.34,.33],[.38,.33],[.38,.37],[0,.37]],36,PALE,{w:1.2});
 f.box(.95,.06,.45,.3,.42,.3,BONE);f.box(.5,.06,.62,.24,.28,.24,BONE);f.box(.95,.48,.45,.12,.12,.12,RED,{w:2});
 f.lathe(-1,.5,[[.14,.06],[.02,.08],[.02,.36],[.17,.36],[.17,.38],[0,.38]],20,OAK,{w:1.4});
 person(f,.2,.55);person(f,-.75,.62,.34);person(f,1.35,.75,.37);person(f,-.72,.1,.35);
 return f}

function glasses(){const f=new Form,N=60,Y=.95;
 const rim=(cx,s,k)=>Array.from({length:N+1},(_,i)=>{const a=i/N*TAU,c=Math.cos(a),q=Math.sin(a),p=.62;return[cx+Math.sign(c)*Math.abs(c)**p*.46*k,Y+Math.sign(q)*Math.abs(q)**p*(q<0?.34:.29)*k,.0-.05*Math.abs(cx+c*.4)**2]});
 for(const s of[-1,1]){f.tube(rim(s*.56,s,1),.038,PALE,{w:1.8});f.tube(rim(s*.56,s,.93),.012,BONE,{w:1.6});
  f.tube([[s*1.0,Y+.17,-.05],[s*1.1,Y+.18,-.14],[s*1.12,Y+.17,-.5],[s*1.1,Y+.15,-1.1],[s*1.08,Y+.02,-1.36],[s*1.06,Y-.16,-1.5]],.036,PALE,{w:1.8});
  f.box(s*1.115,Y+.12,-.48,.05,.11,.5,DARK,{w:2,edge:2})}
 f.tube([[-.13,Y+.1,0],[-.06,Y+.16,.03],[.06,Y+.16,.03],[.13,Y+.1,0]],.032,PALE,{w:2});
 // what the wearer sees: floating interface in front of the lenses
 const dot=(x,y,z,r,c)=>f.disc.push([x,y,z,r,c]);f.disc=[];f.solid=false;
 for(let r=1;r<4;r++)for(let i=0;i<30*r;i++){const a=i/(30*r)*TAU;if(r===3&&a>4.2&&a<5.6)continue;dot(.56+Math.cos(a)*r*.075,Y-.02+Math.sin(a)*r*.075,.34,.008,r===2?RED:BONE)}
 dot(.56,Y-.02,.34,.035,RED);
 for(let r=0;r<5;r++)for(let c=0;c<(r===0?9:[0,17,14,16,8][r]);c++)dot(-.84+c*.034,Y+.16-r*.085,.34,r?.008:.015,r?BONE:PALE);
 return f}

function phone(){const f=new Form,t=-.24,r=p=>{const y=p[1]-1;return[p[0]*Math.cos(.32)+p[2]*Math.sin(.32),1+y*Math.cos(t)-(-p[0]*Math.sin(.32)+p[2]*Math.cos(.32))*Math.sin(t),y*Math.sin(t)+(-p[0]*Math.sin(.32)+p[2]*Math.cos(.32))*Math.cos(t)]};
 f.at(r,()=>{f.box(0,.12,0,.92,1.78,.08,DARK,{w:.8,edge:2.5});
  f.box(0,1.62,.045,.8,.1,.02,SMOKE,{w:1.2});
  f.box(0,1.22,.05,.8,.34,.05,RED,{w:1.8,edge:1.6});
  for(let i=0;i<9;i++){const x=(i%3-1)*.275,y=.92-(i/3|0)*.29;f.box(x,y,.05,.245,.25,.03,PALE,{w:1.1,edge:1.2});
   const c=[OAK,GOLD,MINT][i%3];f.lathe(0,0,[[0,0]],3,c);const k=.055;f.at(p=>[p[0]+x,p[1]+y+.14,p[2]+.12],()=>f.lathe(0,0,[[0,-k],[k*.75,-k*.7],[k,0],[k*.75,k*.7],[0,k]],12,c,{w:3,edge:0}))}
  f.box(.62,1.0,.32,.46,.3,.02,PALE,{w:1.4,edge:1.8});f.line([.39,1.3,.335],[.62,1.13,.335],DARK,0,0,3);f.line([.85,1.3,.335],[.62,1.13,.335],DARK,0,0,3)});
 return f}

function shelf(){const f=new Form,c=OAK,X=.82,Z=.24,H=1.86;
 for(const x of[-X,X])for(const z of[-Z,Z])f.box(x,0,z,.085,H,.085,c,{w:1.5,edge:1.3});
 [.2,.68,1.16,1.62].forEach((y,i)=>{for(const x of[-X,X])f.box(x+Math.sign(x)*-.085,y-.07,0,.07,.07,.78,c,{w:1.3,edge:1.3});
  for(const z of[-.15,0,.15])f.box(0,y,z,1.92,.045,.14,c,{w:.9,edge:1.1})});
 const row=(x,y,n,h,red)=>{for(let i=0;i<n;i++){const w=.05+rnd()*.03,q=h*(.85+rnd()*.15);f.box(x+w/2,y+.045,0,w*.92,q,.27,i===red?RED:(i%4===2?SMOKE:PALE),{w:1.2,edge:1.4});x+=w}};
 row(.1,.2,9,.34,-1);row(-.7,.68,7,.36,4);row(.3,1.16,6,.33,-1);
 [0,1,2].forEach(i=>f.box(-.38,.245+i*.055,0,.44-i*.03,.05,.3,i===1?SMOKE:PALE,{w:1.2}));
 f.lathe(.4,0,[[.05,.725],[.12,.79],[.13,.86],[.05,.96],[.04,1.03],[.06,1.06]],24,PALE,{w:1.6,edge:.4});
 f.lathe(-.42,0,[[.09,1.205],[.12,1.25],[.12,1.33],[.1,1.33]],24,SMOKE,{w:1.6,edge:.4});
 return f}

// the visitor's own form
function vessel({twist=1.6,waves=7,belly=.55}={}){const f=new Form,n=168,m=70,P=[];
 for(let j=0;j<=m;j++){const h=j/m,R=.2+belly*Math.sin(Math.PI*(h*.86+.1))**1.4+.14*h**6;P.push(Array.from({length:n+1},(_,i)=>{const a=i/n*TAU,w=1+.17*Math.cos(waves*(a+twist*(h-.5)*1.5))*Math.sin(Math.PI*Math.min(1,h*.9+.12));return[Math.cos(a)*R*w,.06+h*1.78,Math.sin(a)*R*w]}))}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++)f.quad(P[j][i+1],P[j][i],P[j+1][i],P[j+1][i+1],j===m-1||j===m-2?RED:BONE);
 for(let j=2;j<=m;j+=4)for(let i=0;i<n;i++)f.line(P[j][i],P[j][i+1],j>m-3?RED:PALE,0,0,1.1);
 return f}

function logo(){const f=new Form,s=2.1/2697;f.solid=false;f.disc=window.LOGO.map(([x,y,r])=>[(x-1348)*s,(2178-y)*s+.12,0,r*s,RED]);return f}

// Turn a form into n grains. The first `floor` grains are always the raked garden.
function grains(f,n,floor){
 const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Uint8Array(n*3);let k=0;
 const put=(p,m,c,j=.06)=>{const q=1+(rnd()-.5)*j*2;for(let i=0;i<3;i++){P[k*3+i]=p[i];N[k*3+i]=m[i];C[k*3+i]=Math.max(0,Math.min(255,c[i]*q*255))}k++};
 seed=11;
 while(k<floor){const u=rnd(),r=1.95+u**1.35*5.2,ring=Math.round(r/.13)*.13,a=rnd()*TAU,j=(rnd()+rnd()-1)*.045,R=ring+j;put([Math.cos(a)*R,.012*Math.cos(j*60),Math.sin(a)*R],[Math.sin(j*30)*Math.cos(a)*.6,1,Math.sin(j*30)*Math.sin(a)*.6],[.62,.6,.565],.25)}
 const list=[],add=(w,fn)=>list.push([w,fn]);const unit=v=>{const L=len(v)||1;return v.map(x=>x/L)};
 let A=0;const T=f.tri.map(([a,b,c,col,w])=>{const m=cross(sub(b,a),sub(c,a)),L=len(m);A+=L*w;return[L*w,a,b,c,unit(m),col]}).filter(t=>t[0]>0);
 let E=0;const G=f.edge.map(([a,b,col,w])=>{const L=len(sub(b,a))*w;E+=L;return[L,a,b,col]}).filter(e=>e[0]>0);
 let D=0;const Q=(f.disc||[]).map(d=>{D+=d[3]**2;return[d[3]**2,d]});
 let U=0;const V=(f.puff||[]).map(d=>{U++;return[1,d]});
 const pick=(arr,total)=>{const cum=new Float64Array(arr.length);let s=0;arr.forEach((t,i)=>cum[i]=s+=t[0]);return()=>{const v=rnd()*total;let lo=0,hi=arr.length-1;while(lo<hi){const h=lo+hi>>1;cum[h]<v?lo=h+1:hi=h}return arr[lo]}};
 const pt=T.length&&pick(T,A),pe=G.length&&pick(G,E),pd=Q.length&&pick(Q,D),pu=V.length&&pick(V,U);
 const sd=pd?(pt?.16:1):0,se=pe?.2:0,su=pu?.045:0;
 while(k<n){const r=rnd();
  if(r<sd){const d=pd()[1],a=rnd()*TAU,q=Math.sqrt(rnd())*d[3];put([d[0]+Math.cos(a)*q,d[1]+Math.sin(a)*q,d[2]+(rnd()-.5)*.01],[0,0,0],d[4])}
  else if(r<sd+su){const d=pu()[1],a=rnd()*TAU,z=rnd()*2-1,q=Math.sqrt(1-z*z),R=d[3]*Math.cbrt(rnd());put([d[0]+Math.cos(a)*q*R,d[1]+z*R,d[2]+Math.sin(a)*q*R],[0,0,0],d[4],.2)}
  else if(pe&&r<sd+su+se){const[,a,b,col]=pe(),t=rnd();put(a.map((v,i)=>v+(b[i]-v)*t+(rnd()-.5)*.006),[0,0,0],col.map(v=>v*1.08))}
  else{const[,a,b,c,m,col]=pt();let u=rnd(),v=rnd();if(u+v>1){u=1-u;v=1-v}put(a.map((x,i)=>x+(b[i]-x)*u+(c[i]-x)*v),m,col)}}
 let tri=null;if(f.solid!==false&&T.length){tri=new Float32Array(T.length*9);T.forEach((t,i)=>{tri.set(t[1],i*9);tri.set(t[2],i*9+3);tri.set(t[3],i*9+6)})}
 return{P,N,C,tri}}
window.Shapes={temple,stand,glasses,phone,shelf,vessel,logo,grains};
}
