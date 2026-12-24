// Draws the grains with plain WebGL. Two forms are bound at a time and the grains travel between them.
{
const VS=`attribute vec3 pA,pB,nA,nB,cA,cB;attribute vec4 s;
uniform mat4 V,Pj;uniform vec3 eye;uniform vec2 shift,mouse,asp;uniform float t,time,px,calm,touch;
varying vec3 c;varying float al;
void main(){
 float fl=s.w,d=s.x*.42;float e=smoothstep(0.,1.,clamp((t*1.42-d)/1.,0.,1.));
 if(fl>.5)e=t;
 vec3 p=mix(pA,pB,e);float mid=sin(3.14159*e)*(1.-fl)*calm;
 float a=s.y*6.283+e*4.;
 p+=mid*vec3(cos(a)*(.25+s.z*.9),(s.x-.35)*.9+.15*sin(a*2.),sin(a)*(.25+s.z*.9));
 p.y=mix(p.y,max(p.y,.01),mid);
 p.y+=fl*.02*sin(length(p.xz)*2.2-time*.5)*calm;
 vec3 n=mix(nA,nB,e);float L=length(n);vec3 v=normalize(eye-p);
 float lit=1.;float face=1.;
 if(L>.2){n/=L;lit=.42+.68*max(0.,dot(n,normalize(vec3(-.5,.75,.6))))+.12*max(0.,dot(n,vec3(.9,.1,.3)));face=mix(smoothstep(-.02,.12,dot(n,v)),1.,mid);}
 c=mix(cA,cB,e)*lit;
 vec4 q=V*vec4(p,1.);float dist=-q.z;q=Pj*q;
 q.xy+=shift*q.w;
 vec2 m=q.xy/q.w-mouse;float g=exp(-dot(m*asp,m*asp)*38.)*touch;
 q.xy+=normalize(m+.0001)*g*(.05+.1*s.z)*q.w;
 gl_Position=q;
 float fade=mix(1.,1.-smoothstep(3.2,6.6,length(p.xz)),fl);
 al=face*fade;
 gl_PointSize=al<.02?0.:px*(.62+s.z*s.z*.9)*(1.+fl*.1)/dist;
}`;
const FS=`precision mediump float;varying vec3 c;varying float al;uniform float o;
void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,.34,r)*al*o;if(a<.02)discard;gl_FragColor=vec4(c*a,a);}`;
const VT=`attribute vec3 p;uniform mat4 V,Pj;uniform vec2 shift;void main(){vec4 q=Pj*V*vec4(p,1.);q.xy+=shift*q.w;gl_Position=q;}`;
const FT=`void main(){gl_FragColor=vec4(0.);}`;
const norm=a=>{const L=Math.hypot(...a);return a.map(x=>x/L)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function look(e,c){const z=norm(e.map((v,i)=>v-c[i])),x=norm(cr([0,1,0],z)),y=cr(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt(x,e),-dt(y,e),-dt(z,e),1]}

window.Sand=function(cv,n,floor){
 const gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  const u={},c=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<c;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u,a:k=>gl.getAttribLocation(p,k)}};
 const G=prog(VS,FS),T=prog(VT,FT);
 const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
 const S=new Float32Array(n*4);for(let i=0;i<n;i++){S[i*4]=Math.random();S[i*4+1]=Math.random();S[i*4+2]=Math.random();S[i*4+3]=i<floor?1:0}
 const sb=buf(S),forms=[];
 const at=(P,k,b,size,type,nm)=>{const l=P.a(k);if(l<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,type,nm,0,0)};
 const api={set(i,g){const o=forms[i];if(o)for(const k of['P','N','C','T'])o[k]&&gl.deleteBuffer(o[k]);forms[i]={P:buf(g.P),N:buf(g.N),C:buf(g.C),T:g.tri&&buf(g.tri),k:g.tri?g.tri.length/3:0}},
 size(){const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*d;cv.height=h*d;gl.viewport(0,0,cv.width,cv.height)},
 // f: {a, b, t, yaw, pitch, dist, cy, sx, sy, time, mx, my, touch, calm}
 draw(f){const A=forms[f.a],B=forms[f.b];if(!A||!B)return;const w=cv.width,h=cv.height,as=w/h,F=1/Math.tan(.3);
  const eye=[Math.sin(f.yaw)*Math.cos(f.pitch)*f.dist,f.cy+Math.sin(f.pitch)*f.dist,Math.cos(f.yaw)*Math.cos(f.pitch)*f.dist],V=look(eye,[0,f.cy,0]),n0=.1,f0=40,Pj=[F/as,0,0,0,0,F,0,0,0,0,(f0+n0)/(n0-f0),-1,0,0,2*f0*n0/(n0-f0),0];
  gl.depthMask(true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
  const settled=f.t<.5?A:B,k=f.t<.5?f.t:1-f.t;let hide=0;
  if(settled.T){hide=1-Math.min(1,k/.1)}
  if(hide>0){gl.useProgram(T.p);for(let i=0;i<7;i++)gl.disableVertexAttribArray(i);at(T,'p',settled.T,3,gl.FLOAT,false);gl.uniformMatrix4fv(T.u.V,false,V);gl.uniformMatrix4fv(T.u.Pj,false,Pj);gl.uniform2f(T.u.shift,f.sx,f.sy);
   gl.colorMask(false,false,false,false);gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,6);gl.depthFunc(gl.LESS);gl.drawArrays(gl.TRIANGLES,0,settled.k);gl.disable(gl.POLYGON_OFFSET_FILL);gl.colorMask(true,true,true,true)}
  gl.useProgram(G.p);const u=G.u;at(G,'pA',A.P,3,gl.FLOAT,false);at(G,'pB',B.P,3,gl.FLOAT,false);at(G,'nA',A.N,3,gl.FLOAT,false);at(G,'nB',B.N,3,gl.FLOAT,false);at(G,'cA',A.C,3,gl.UNSIGNED_BYTE,true);at(G,'cB',B.C,3,gl.UNSIGNED_BYTE,true);at(G,'s',sb,4,gl.FLOAT,false);
  gl.uniformMatrix4fv(u.V,false,V);gl.uniformMatrix4fv(u.Pj,false,Pj);gl.uniform3fv(u.eye,eye);gl.uniform2f(u.shift,f.sx,f.sy);gl.uniform2f(u.mouse,f.mx,f.my);gl.uniform2f(u.asp,as,1);gl.uniform1f(u.t,f.t);gl.uniform1f(u.time,f.time);gl.uniform1f(u.calm,f.calm);gl.uniform1f(u.touch,f.touch);gl.uniform1f(u.px,h*.0205*(f.grain||1));
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  gl.depthFunc(gl.LEQUAL);gl.uniform1f(u.o,1);gl.drawArrays(gl.POINTS,0,n);
  if(hide>0&&hide<1){gl.depthFunc(gl.GREATER);gl.uniform1f(u.o,1-hide);gl.drawArrays(gl.POINTS,0,n)}
 }};
 return api};
}
