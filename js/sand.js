// Draws the grains with plain WebGL. Two forms are bound at a time and the grains travel between them.
{
const VS=`attribute vec3 pA,pB,nA,nB,cA,cB;attribute vec4 s;
uniform mat4 V,Pj;uniform vec3 eye;uniform vec2 shift,mouse,asp;uniform float t,time,px,calm,touch,crisp;
varying vec3 c;varying float al;
void main(){
 float fl=s.w,d=s.x*.42;float e=smoothstep(0.,1.,clamp((t*1.42-d)/1.,0.,1.));
 if(fl>.5)e=t;
 vec3 p=mix(pA,pB,e);float mid=sin(3.14159*e)*(1.-fl)*calm;
 float a=s.y*6.283+e*4.;
 p+=mid*vec3(cos(a)*(.25+s.z*.9),(s.x-.35)*.9+.15*sin(a*2.),sin(a)*(.25+s.z*.9));
 p.y=mix(p.y,max(p.y,.01),mid);
 p.y+=fl*.02*(1.-smoothstep(0.,.15,p.y))*sin(length(p.xz)*2.2-time*.5)*calm;
 vec3 n=mix(nA,nB,e);float L=length(n);vec3 v=normalize(eye-p);
 float lit=1.;float face=1.;
 vec3 spec=vec3(0.);
 if(L>.2){n/=L;float nv=dot(n,v);vec3 key=normalize(vec3(-.5,.75,.6));
  lit=.34+.7*max(0.,dot(n,key))+.14*max(0.,dot(n,vec3(.9,.1,.3)));
  float rim=pow(1.-clamp(nv,0.,1.),2.6)*(.35+.65*max(0.,n.y*.6+abs(n.x)*.6));float gl=pow(max(0.,dot(n,normalize(key+v))),34.);
  spec=vec3(1.,.96,.92)*(rim*.5+gl*.42);face=mix(smoothstep(-.02,.12,nv),1.,mid);}
 c=mix(cA,cB,e)*lit+spec;
 vec4 q=V*vec4(p,1.);float dist=-q.z;q=Pj*q;
 q.xy+=shift*q.w;
 vec2 m=q.xy/q.w-mouse;float g=exp(-dot(m*asp,m*asp)*38.)*touch;
 q.xy+=normalize(m+.0001)*g*(.05+.1*s.z)*q.w;
 gl_Position=q;
 float fade=mix(1.,1.-smoothstep(3.2,6.6,length(p.xz)),fl);
 al=face*fade*mix(crisp,1.,max(fl,min(1.,g*3.)));
 gl_PointSize=al<.02?0.:px*(.62+s.z*s.z*.9)*(1.+fl*.1)/dist;
}`;
const FS=`precision mediump float;varying vec3 c;varying float al;uniform float o;
void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,.34,r)*al*o;if(a<.02)discard;gl_FragColor=vec4(c*a,a);}`;
const VT=`attribute vec3 p,nr,cl;uniform mat4 V,Pj;uniform vec2 shift;varying vec3 w,n,c;void main(){w=p;n=nr;c=cl;vec4 q=Pj*V*vec4(p,1.);q.xy+=shift*q.w;gl_Position=q;}`;
// the photograph itself, crumbling into grains where it is touched, below the ground line and while it leaves
const VI=`attribute vec2 p;uniform vec4 crop;varying vec2 uv,q;void main(){q=p;uv=crop.xy+vec2(p.x*.5+.5,.5-p.y*.5)*crop.zw;gl_Position=vec4(p,0.,1.);}`;
const FI=`precision highp float;varying vec2 uv,q;uniform sampler2D im;uniform vec2 mouse,asp,res;uniform float show,touch,sandy,time;
float h(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 cell=floor(gl_FragCoord.xy/res.x);float n=h(cell);vec2 m=(q-mouse)*asp;
 float a=1.-show;a=max(a,exp(-dot(m,m)*11.)*1.25*touch);
 float edge=sandy+.05*sin(q.x*5.+time*.35)+.03*sin(q.x*13.-time*.5);a=max(a,1.1*smoothstep(edge+.3,edge-.32,q.y));
 float k=1.-smoothstep(n-.12,n+.12,a*1.24-.12);if(k<.01)discard;gl_FragColor=vec4(texture2D(im,uv).rgb*k,k);}`;
const FT=`precision highp float;varying vec3 w,n,c;uniform vec3 eye;uniform float k,fill;void main(){vec3 N=normalize(n),v=normalize(eye-w);if(dot(N,v)<0.)N=-N;vec3 key=normalize(vec3(-.5,.75,.6));
 float d=.3+.7*max(0.,dot(N,key))+.14*max(0.,dot(N,vec3(.9,.1,.3)));float rim=pow(1.-clamp(dot(N,v),0.,1.),2.6)*(.35+.65*max(0.,N.y*.6+abs(N.x)*.6)),g=pow(max(0.,dot(N,normalize(key+v))),40.);
 vec3 o=c*d*fill+vec3(1.,.96,.92)*(rim*.5+g*.35);gl_FragColor=vec4(o*k,k);}`;
const norm=a=>{const L=Math.hypot(...a);return a.map(x=>x/L)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function look(e,c){const z=norm(e.map((v,i)=>v-c[i])),x=norm(cr([0,1,0],z)),y=cr(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt(x,e),-dt(y,e),-dt(z,e),1]}

window.Sand=function(cv,n,floor){
 const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  const u={},c=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<c;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u,a:k=>gl.getAttribLocation(p,k)}};
 const G=prog(VS,FS),T=prog(VT,FT),I=prog(VI,FI),pics=[];
 const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
 const S=new Float32Array(n*4);for(let i=0;i<n;i++){S[i*4]=Math.random();S[i*4+1]=Math.random();S[i*4+2]=Math.random();S[i*4+3]=i<floor?1:0}
 const sb=buf(S),forms=[],qb=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));
 const at=(P,k,b,size,type,nm)=>{const l=P.a(k);if(l<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,type,nm,0,0)};
 const api={set(i,g){const o=forms[i];if(o)for(const k of['P','N','C','T','TN','TC'])o[k]&&gl.deleteBuffer(o[k]);forms[i]={P:buf(g.P),N:buf(g.N),C:buf(g.C),T:g.tri&&buf(g.tri),TN:g.tri&&buf(g.triN),TC:g.tri&&buf(g.triC),fill:g.fill,crisp:g.crisp,k:g.tri?g.tri.length/3:0}},
 pic(i,bmp,crop,sandy){let o=pics[i];if(!o){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bmp);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);o=pics[i]={x}}o.crop=crop;o.sandy=sandy},
 free(i){const o=forms[i];if(o)for(const k of['P','N','C','T','TN','TC'])o[k]&&gl.deleteBuffer(o[k]);if(pics[i])gl.deleteTexture(pics[i].x);delete forms[i];delete pics[i]},
 size(){const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*d;cv.height=h*d;gl.viewport(0,0,cv.width,cv.height)},
 // f: {a, b, t, yaw, pitch, dist, cy, sx, sy, time, mx, my, touch, calm}
 draw(f){const A=forms[f.a],B=forms[f.b];if(!A||!B)return;const w=cv.width,h=cv.height,as=w/h,F=1/Math.tan(.3);
  const eye=[Math.sin(f.yaw)*Math.cos(f.pitch)*f.dist,f.cy+Math.sin(f.pitch)*f.dist,Math.cos(f.yaw)*Math.cos(f.pitch)*f.dist],V=look(eye,[0,f.cy,0]),n0=.6,f0=30,Pj=[F/as,0,0,0,0,F,0,0,0,0,(f0+n0)/(n0-f0),-1,0,0,2*f0*n0/(n0-f0),0];
  gl.depthMask(true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
  const settled=f.t<.5?A:B,k=f.t<.5?f.t:1-f.t;let hide=0;
  if(settled.T){hide=1-Math.min(1,k/.1)}
  if(hide>0){gl.useProgram(T.p);for(let i=0;i<7;i++)gl.disableVertexAttribArray(i);at(T,'p',settled.T,3,gl.FLOAT,false);gl.uniformMatrix4fv(T.u.V,false,V);gl.uniformMatrix4fv(T.u.Pj,false,Pj);gl.uniform2f(T.u.shift,f.sx,f.sy);
   at(T,'nr',settled.TN,3,gl.FLOAT,false);at(T,'cl',settled.TC,3,gl.UNSIGNED_BYTE,true);gl.uniform3fv(T.u.eye,eye);gl.uniform1f(T.u.k,hide);gl.uniform1f(T.u.fill,settled.fill);
   gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,2);gl.depthFunc(gl.LESS);gl.drawArrays(gl.TRIANGLES,0,settled.k);gl.disable(gl.POLYGON_OFFSET_FILL)}
  gl.useProgram(G.p);const u=G.u;at(G,'pA',A.P,3,gl.FLOAT,false);at(G,'pB',B.P,3,gl.FLOAT,false);at(G,'nA',A.N,3,gl.FLOAT,false);at(G,'nB',B.N,3,gl.FLOAT,false);at(G,'cA',A.C,3,gl.UNSIGNED_BYTE,true);at(G,'cB',B.C,3,gl.UNSIGNED_BYTE,true);at(G,'s',sb,4,gl.FLOAT,false);
  gl.uniformMatrix4fv(u.V,false,V);gl.uniformMatrix4fv(u.Pj,false,Pj);gl.uniform3fv(u.eye,eye);gl.uniform2f(u.shift,f.sx,f.sy);gl.uniform2f(u.mouse,f.mx,f.my);gl.uniform2f(u.asp,as,1);gl.uniform1f(u.t,f.t);gl.uniform1f(u.time,f.time);gl.uniform1f(u.calm,f.calm);gl.uniform1f(u.touch,f.touch);gl.uniform1f(u.crisp,1-hide*(1-(settled.crisp??1)));gl.uniform1f(u.px,h*.0205*(f.grain||1));
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  gl.depthFunc(gl.LEQUAL);gl.uniform1f(u.o,1);gl.drawArrays(gl.POINTS,0,n);
  if(hide>0&&hide<1){gl.depthFunc(gl.GREATER);gl.uniform1f(u.o,1-hide);gl.drawArrays(gl.POINTS,0,n)}
  const pi=f.t<.5?f.a:f.b,o=pics[pi];
  if(o&&k<.2){gl.useProgram(I.p);for(let i=0;i<7;i++)gl.disableVertexAttribArray(i);at(I,'p',qb,2,gl.FLOAT,false);gl.disable(gl.DEPTH_TEST);gl.bindTexture(gl.TEXTURE_2D,o.x);const v=I.u;gl.uniform1i(v.im,0);gl.uniform4fv(v.crop,o.crop);gl.uniform2f(v.mouse,f.mx,f.my);gl.uniform2f(v.asp,as,1);gl.uniform2f(v.res,Math.max(1.5,w/760),0);gl.uniform1f(v.show,1-k/.2);gl.uniform1f(v.touch,f.touch);gl.uniform1f(v.sandy,o.sandy);gl.uniform1f(v.time,f.time);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 }};
 return api};
}
