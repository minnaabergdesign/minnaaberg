// Every form on the home page is built here from simple solids.
// A solid gives triangles (used to hide grains behind walls) and edges (drawn denser).
// y is up, the ground is y = 0 and one form is about 2 units across.
{
const TAU=Math.PI*2;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a);
const BONE=[.89,.86,.80],PALE=[.97,.95,.91],RED=[.84,.04,.17],GOLD=[.85,.62,.30],OAK=[.80,.61,.41],DARK=[.42,.42,.43],MINT=[.55,.75,.72],SMOKE=[.66,.69,.73];

const rrect=(x,y,z,w,h,r,n=9)=>{const P=[];for(const[sx,sy,a0]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*Math.PI/2;P.push([x+sx*(w/2-r)+Math.cos(a)*r,y+sy*(h/2-r)+Math.sin(a)*r,z])}return P};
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
 // closed outlines joined into a skin: [[points], [points], ...]
 skin(rings,col,o={}){const n=rings[0].length;for(let i=0;i<rings.length-1;i++)for(let k=0;k<n;k++){const j=(k+1)%n;this.quad(rings[i][k],rings[i][j],rings[i+1][j],rings[i+1][k],col,o.w??1)}return this}
 fan(ring,col,w=1,flip){const c=[0,1,2].map(i=>ring.reduce((a,p)=>a+p[i],0)/ring.length);ring.forEach((p,k)=>{const q=ring[(k+1)%ring.length];this.tri.push(flip?[this.m(c),this.m(q),this.m(p),col,w]:[this.m(c),this.m(p),this.m(q),col,w])});return this}
 // rounded slab facing z, centre x y, front face at z
 slab(x,y,z,w,h,r,d,b,col,o={}){const R=(i,zz)=>rrect(x,y,zz,w-i*2,h-i*2,Math.max(.002,r-i));
  const rings=b?[R(b,z),R(b*.3,z-b*.3),R(0,z-b),R(0,z-d+b),R(b*.3,z-d+b*.3),R(b,z-d)]:[R(0,z),R(0,z-d)];
  this.fan(rings[0],o.face||col,o.fw??o.w??1);if(d>0){this.skin([...rings].reverse(),col,o);if(o.back!==0)this.fan(rings[rings.length-1],o.rear||col,o.w??1,true)}return this}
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

// Proportions follow current display glasses: 144 mm hinge to hinge, 47 x 40 mm lenses, 23 mm bridge, 129 mm arms
function glasses(){const f=new Form,u=2.2/144,N=72,Y=.98,FR=[.10,.10,.112],HI=[.12,.12,.135];
 const cx=35*u,wrap=x=>-.11*x*x;
 // one lens opening, grown outwards by g (more at the brow than below)
 const lens=(s,z,g)=>Array.from({length:N},(_,i)=>{const a=(s>0?i:N-i)/N*TAU,c=Math.cos(a),q=Math.sin(a),e=.56;
  let x=Math.sign(c)*Math.abs(c)**e*23.5*u,y=Math.sign(q)*Math.abs(q)**e*19.5*u;x*=1+.075*y/(19.5*u);y+=.018*(x/(23.5*u));
  if(g){x+=Math.sign(c)*Math.abs(c)**.7*g*(c>0?1.15:.95);y+=Math.sign(q)*Math.abs(q)**.7*g*(q>0?1.45:.85)}
  const X=s*(cx+x);return[X,Y+y,z+wrap(X)]});
 for(const s of[-1,1]){const g=.047,t=.066,b=.02;
  const rings=[lens(s,-t,g-b),lens(s,-t+b,g),lens(s,-b,g),lens(s,-b*.35,g-b*.3),lens(s,0,g-b),lens(s,0,b*.5),lens(s,-b*.5,.001),lens(s,-t,0),lens(s,-t,g-b)];
  f.skin(rings,FR);
  // end piece and arm, a tapering bar with an ear bend
  const path=[[1.0,.2,-.02],[1.075,.2,-.05],[1.105,.2,-.14],[1.112,.195,-.4],[1.105,.185,-.8],[1.09,.165,-1.2],[1.075,.12,-1.42],[1.06,.02,-1.62],[1.05,-.1,-1.78],[1.045,-.17,-1.86]],hh=[.06,.074,.082,.08,.07,.052,.048,.046,.042,.03],ww=[.04,.045,.04,.04,.036,.03,.028,.028,.028,.02];
  const bars=path.map(([x,y,z],i)=>{const q=path[Math.min(i+1,path.length-1)],o=path[Math.max(i-1,0)],ty=q[1]-o[1],tz=q[2]-o[2],L=Math.hypot(ty,tz)||1,uy=-tz/L,uz=ty/L,front=i<2;
   return rrect(0,0,0,ww[i]*2,hh[i]*2,.024,4).map(([a,c])=>front&&i===0?[s*(x+a*.2),Y+y+c,z+a*.9]:[s*(x+a),Y+y+c*uy,z+c*uz])});
  f.skin(s>0?[...bars].reverse():bars,HI);f.fan(bars[bars.length-1],HI);
  // nose pad
  f.at(p=>[s*(.165+p[0]),Y-.12+p[1],-.1+p[2]],()=>f.lathe(0,0,[[0,-.07],[.025,-.05],[.034,0],[.025,.05],[0,.07]],10,HI,{edge:0,w:.6}))}
 // bridge
 const br=Array.from({length:9},(_,i)=>{const x=(i/8-.5)*.3,y=.1+.05*Math.cos(x*9),h=.06+.09*Math.abs(x);return rrect(0,0,0,.07,h*1.5,.02,4).map(([a,c])=>[x,Y+y+c,-.037+a+wrap(x)])});f.skin(br,FR);
 // tinted glass: darker below, with one soft diagonal reflection
 for(const m of[-1,1]){const E=lens(m,-.036,-.001),X=m*cx,Q=24,NN=N*3,at=(q,i)=>{const h=i/3,e0=E[(h|0)%N],e1=E[((h|0)+1)%N],z=h%1,e=e0.map((v,k)=>v+(e1[k]-v)*z);return[X+(e[0]-X)*q,Y+(e[1]-Y)*q,e[2]*q+(-.036+wrap(X)+.012)*(1-q)]};
  for(let q=0;q<Q;q++)for(let i=0;i<NN;i++){const p=at((q+.5)/Q,i+.5),v=(p[1]-Y)/.3,d=(p[0]-X)*.8+(p[1]-Y),g=Math.exp(-(((d-.13)/.055)**2))+.55*Math.exp(-(((d-.27)/.025)**2)),k=.10+.09*Math.max(0,v)+.2*g;f.quad(at(q/Q,i),at((q+1)/Q,i),at((q+1)/Q,i+1),at(q/Q,i+1),[k*.8,k*.95,k*1.25],1.2)}}
 // the display floats in front of the right lens
 const gx=cx+.0,gy=Y-.03,gz=.1,flat=(x,y,w,h,r,c,z=0)=>f.fan(rrect(gx+x,gy+y,gz+z,w,h,r,6),c,4);
 flat(0,0,.5,.4,.06,[.24,.25,.28]);flat(0,0,.49,.39,.056,[.07,.075,.09],.002);
 flat(-.175,.115,.07,.07,.034,RED,.004);flat(.0,.13,.22,.024,.012,PALE,.004);flat(-.04,.093,.14,.015,.007,SMOKE,.004);
 flat(-.01,.04,.4,.018,.009,BONE,.004);flat(-.035,.004,.35,.018,.009,BONE,.004);flat(-.02,-.032,.38,.018,.009,BONE,.004);
 flat(-.115,-.115,.19,.075,.037,RED,.004);flat(.105,-.115,.19,.075,.037,[.3,.31,.34],.004);
 f.fill=1;f.crisp=.05;return f}

// iPhone 18 Pro body: 150.0 x 71.9 x 8.75 mm, full-width camera plateau, burgundy
function phone(){const f=new Form,u=1.8/150,W=71.9*u,H=1.8,D=8.75*u,R=.155,B=[.46,.10,.155],B2=[.38,.085,.13],K=[.10,.10,.115],M=[.75,.3,.36],GL=[.2,.18,.3];
 const place=(x,y,z,yaw,roll)=>p=>{let[a,b,c]=p;[a,b]=[a*Math.cos(roll)-b*Math.sin(roll),a*Math.sin(roll)+b*Math.cos(roll)];return[x+a*Math.cos(yaw)+c*Math.sin(yaw),y+b,z-a*Math.sin(yaw)+c*Math.cos(yaw)]};
 const disc=(x,y,z,r,c,w=1)=>f.fan(Array.from({length:28},(_,i)=>{const a=i/28*TAU;return[x+Math.cos(a)*r,y+Math.sin(a)*r,z]}),c,w);
 const flat=(x,y,z,w,h,r,c,k=1)=>f.fan(rrect(x,y,z,w,h,r,5),c,k);
 // back view
 f.at(place(-.42,1.0,-.42,-.42,.05),()=>{
  f.slab(0,0,D/2,W,H,R,D,.034,B,{w:1.1});
  flat(0,-.2,D/2+.003,W-.13,1.2,.11,B2,.9);
  const py=H/2-.265;f.slab(0,py,D/2+.05,W-.045,.47,.15,.05,.018,B,{back:0,w:1.4});
  for(const[x,y]of[[-.27,.105],[-.27,-.105],[-.075,0]]){const X=x,Yy=py+y;
   f.at(p=>[X+p[0],Yy+p[2],D/2+.05+p[1]],()=>{});
   const ring=(r,z)=>Array.from({length:32},(_,i)=>{const a=i/32*TAU;return[X+Math.cos(a)*r,Yy+Math.sin(a)*r,D/2+.05+z]});
   f.skin([ring(.092,0),ring(.092,.028),ring(.084,.036),ring(.074,.036),ring(.07,.026)],M,{w:3});f.fan(ring(.07,.026),K,2);
   f.skin([ring(.05,.0275),ring(.044,.0275)],GL,{w:5});disc(X,Yy,D/2+.079,.022,[.32,.28,.55],5);disc(X-.02,Yy+.025,D/2+.08,.009,PALE,8)}
  disc(.29,py+.1,D/2+.052,.036,PALE,3);disc(.29,py,D/2+.052,.007,K,4);disc(.29,py-.1,D/2+.052,.034,K,2.5);
 });
 // front view with a grocery app
 f.at(place(.36,.95,.22,.3,-.04),()=>{const z=D/2+.004;
  f.slab(0,0,D/2,W,H,R,D,.034,B,{w:1.1,face:K,fw:.5});
  const w=W-.075;flat(0,0,z,w,H-.075,R-.04,[.93,.91,.87],1);
  const Z=z+.004,x0=-w/2+.05;const bar=(x,y,l,h,c,k=2)=>flat(x+l/2,y,Z+.006,l,h,h/2,c,k);
  flat(0,.785,Z+.003,.2,.05,.025,K,4);bar(x0+.03,.785,.1,.026,K);bar(w/2-.15,.785,.09,.026,K);
  bar(x0,.67,.4,.05,[.12,.12,.13],3);flat(0,.575,Z,w-.1,.085,.042,[.80,.78,.74],1.4);disc(x0+.05,.575,Z+.003,.018,DARK,3);
  flat(0,.36,Z,w-.1,.27,.05,RED,1.6);bar(x0+.05,.425,.33,.045,PALE,3.4);bar(x0+.05,.36,.24,.022,PALE,3.4);flat(x0+.13,.28,Z+.006,.17,.05,.025,PALE,3.4);
  disc(.22,.36,Z+.003,.085,[.95,.62,.2],3);disc(.225,.45,Z+.005,.02,[.35,.6,.3],4);
  const C=[[.86,.25,.18],[.55,.7,.3],[.93,.7,.25],[.86,.62,.42]];
  for(let i=0;i<4;i++){const X=(i%2-.5)*.375,Y=-.0-(i>>1)*.41;flat(X,Y,Z,.35,.38,.04,[1,1,.99],1.3);disc(X,Y+.055,Z+.003,.085,C[i],2.6);if(i<2)disc(X+.02,Y+.145,Z+.005,.02,[.3,.52,.26],4);bar(X-.14,Y-.085,.2,.024,K,3);bar(X-.14,Y-.135,.12,.022,RED,3);disc(X+.12,Y-.125,Z+.003,.026,RED,3)}
  flat(0,-.71,Z,w-.1,.13,.065,[1,1,.99],1.5);for(let i=0;i<4;i++)disc(-.24+i*.16,-.71,Z+.003,.025,i?DARK:RED,3);bar(-.13,-.825,.26,.014,K,4);
 });
 f.fill=1;f.crisp=.05;return f}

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
function vessel({twist=1.6,waves=7,belly=.55,live=false}={}){const f=new Form,n=live?96:168,m=live?40:70,P=[];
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
 const sd=pd?(pt?f.discShare||.16:1):0,se=pe?.2:0,su=pu?.045:0;
 while(k<n){const r=rnd();
  if(r<sd){const d=pd()[1],a=rnd()*TAU,q=Math.sqrt(rnd())*d[3];put([d[0]+Math.cos(a)*q,d[1]+Math.sin(a)*q,d[2]+(rnd()-.5)*.01],[0,0,0],d[4])}
  else if(r<sd+su){const d=pu()[1],a=rnd()*TAU,z=rnd()*2-1,q=Math.sqrt(1-z*z),R=d[3]*Math.cbrt(rnd());put([d[0]+Math.cos(a)*q*R,d[1]+z*R,d[2]+Math.sin(a)*q*R],[0,0,0],d[4],.2)}
  else if(pe&&r<sd+su+se){const[,a,b,col]=pe(),t=rnd();put(a.map((v,i)=>v+(b[i]-v)*t+(rnd()-.5)*.006),[0,0,0],col.map(v=>v*1.08))}
  else{const[,a,b,c,m,col]=pt();let u=rnd(),v=rnd();if(u+v>1){u=1-u;v=1-v}put(a.map((x,i)=>x+(b[i]-x)*u+(c[i]-x)*v),m,col)}}
 let tri=null,triN,triC;if(f.solid!==false&&T.length){tri=new Float32Array(T.length*9);triN=new Float32Array(T.length*9);triC=new Uint8Array(T.length*9);T.forEach((t,i)=>{for(let v=0;v<3;v++){tri.set(t[1+v],i*9+v*3);triN.set(t[4],i*9+v*3);for(let q=0;q<3;q++)triC[i*9+v*3+q]=Math.min(255,t[5][q]*255)}})}
 return{P,N,C,tri,triN,triC,fill:f.fill??.85,crisp:f.crisp??.45}}
// Turn a photograph into grains on a plane that exactly fills the screen
function photo(px,iw,ih,crop,hw,hh,cy,n){const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Uint8Array(n*3);let k=0,miss=0;
 while(k<n){const a=Math.random(),b=Math.random(),x=Math.max(0,Math.min(iw-1,(crop[0]+a*crop[2])*iw|0)),y=Math.max(0,Math.min(ih-1,(crop[1]+b*crop[3])*ih|0)),i=(y*iw+x)*4,l=(px[i]*.3+px[i+1]*.59+px[i+2]*.11)/255;
  if(Math.random()>.1+1.1*Math.sqrt(l))continue;
  P[k*3]=(a*2-1)*hw;P[k*3+1]=cy+(1-b*2)*hh;P[k*3+2]=0;for(let j=0;j<3;j++)C[k*3+j]=Math.min(255,px[i+j]*1.12+4);k++}
 return{P,N,C,tri:null}}
window.Shapes={photo,temple,stand,glasses,phone,shelf,vessel,logo,grains};
}
