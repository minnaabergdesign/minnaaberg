// Draws the grains with plain WebGL. Two pictures are bound at a time and the grains travel between them.
{
const VS=`attribute vec3 pA,pB,cA,cB;attribute vec3 s;
uniform mat4 V,Pj;uniform vec2 mouse,asp;uniform float t,px,calm,touch;varying vec3 c;
void main(){
 float e=smoothstep(0.,1.,clamp(t*1.42-s.x*.42,0.,1.));
 vec3 p=mix(pA,pB,e);float mid=sin(3.14159*e)*calm,a=s.y*6.283+e*4.;
 p+=mid*vec3(cos(a)*(.25+s.z*.9),(s.x-.35)*.9+.15*sin(a*2.),sin(a)*(.25+s.z*.9));
 c=mix(cA,cB,e);
 vec4 q=V*vec4(p,1.);float dist=-q.z;q=Pj*q;
 vec2 m=q.xy/q.w-mouse;float g=exp(-dot(m*asp,m*asp)*38.)*touch;
 q.xy+=normalize(m+.0001)*g*(.05+.1*s.z)*q.w;
 gl_Position=q;gl_PointSize=px*(.62+s.z*s.z*.9)/dist;
}`;
const FS=`precision mediump float;varying vec3 c;
void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,.34,r);if(a<.02)discard;gl_FragColor=vec4(c*a,a);}`;
// the photograph itself, crumbling into grains where it is touched, below the ground line and while it leaves
const VI=`attribute vec2 p;uniform vec4 crop;varying vec2 uv,q;void main(){q=p;uv=crop.xy+vec2(p.x*.5+.5,.5-p.y*.5)*crop.zw;gl_Position=vec4(p,0.,1.);}`;
const FI=`precision highp float;varying vec2 uv,q;uniform sampler2D im;uniform vec2 mouse,asp,res;uniform float show,touch,sandy,time;
float h(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 cell=floor(gl_FragCoord.xy/res.x);float n=h(cell);vec2 m=(q-mouse)*asp;
 float a=1.-show;a=max(a,exp(-dot(m,m)*11.)*1.25*touch);
 float edge=sandy+.05*sin(q.x*5.+time*.35)+.03*sin(q.x*13.-time*.5);a=max(a,1.1*smoothstep(edge+.3,edge-.32,q.y));
 float k=1.-smoothstep(n-.12,n+.12,a*1.24-.12);if(k<.01)discard;gl_FragColor=vec4(texture2D(im,uv).rgb*k,k);}`;
const norm=a=>{const L=Math.hypot(...a);return a.map(x=>x/L)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function look(e,c){const z=norm(e.map((v,i)=>v-c[i])),x=norm(cr([0,1,0],z)),y=cr(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt(x,e),-dt(y,e),-dt(z,e),1]}

window.Sand=function(cv,n){
 const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  const u={},c=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<c;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u,a:k=>gl.getAttribLocation(p,k)}};
 const G=prog(VS,FS),I=prog(VI,FI),pics=[];
 const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
 const S=new Float32Array(n*3).map(Math.random);
 const sb=buf(S),pts=[],qb=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));
 const at=(P,k,b,size,type,nm)=>{const l=P.a(k);if(l<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,type,nm,0,0)};
 const drop=i=>{const o=pts[i];if(o){gl.deleteBuffer(o.P);gl.deleteBuffer(o.C)}};
 return{set(i,g){drop(i);pts[i]={P:buf(g.P),C:buf(g.C)}},
 pic(i,bmp,crop,sandy){let o=pics[i];if(!o){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bmp);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);o=pics[i]={x}}o.crop=crop;o.sandy=sandy},
 free(i){drop(i);if(pics[i])gl.deleteTexture(pics[i].x);delete pts[i];delete pics[i]},
 size(){const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*d;cv.height=h*d;gl.viewport(0,0,cv.width,cv.height)},
 // f: {a, b, t, yaw, dist, cy, time, mx, my, touch, calm, grain}
 draw(f){const A=pts[f.a],B=pts[f.b];if(!A||!B)return;const w=cv.width,h=cv.height,as=w/h,F=1/Math.tan(.3),k=f.t<.5?f.t:1-f.t;
  const V=look([Math.sin(f.yaw)*f.dist,f.cy,Math.cos(f.yaw)*f.dist],[0,f.cy,0]),n0=.6,f0=30,Pj=[F/as,0,0,0,0,F,0,0,0,0,(f0+n0)/(n0-f0),-1,0,0,2*f0*n0/(n0-f0),0];
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(G.p);const u=G.u;at(G,'pA',A.P,3,gl.FLOAT,false);at(G,'pB',B.P,3,gl.FLOAT,false);at(G,'cA',A.C,3,gl.UNSIGNED_BYTE,true);at(G,'cB',B.C,3,gl.UNSIGNED_BYTE,true);at(G,'s',sb,3,gl.FLOAT,false);
  gl.uniformMatrix4fv(u.V,false,V);gl.uniformMatrix4fv(u.Pj,false,Pj);gl.uniform2f(u.mouse,f.mx,f.my);gl.uniform2f(u.asp,as,1);gl.uniform1f(u.t,f.t);gl.uniform1f(u.calm,f.calm);gl.uniform1f(u.touch,f.touch);gl.uniform1f(u.px,h*.0205*f.grain);
  gl.drawArrays(gl.POINTS,0,n);
  const pi=f.t<.5?f.a:f.b,o=pics[pi];
  if(o&&k<.2){gl.useProgram(I.p);for(let i=0;i<5;i++)gl.disableVertexAttribArray(i);at(I,'p',qb,2,gl.FLOAT,false);gl.bindTexture(gl.TEXTURE_2D,o.x);const v=I.u;gl.uniform1i(v.im,0);gl.uniform4fv(v.crop,o.crop);gl.uniform2f(v.mouse,f.mx,f.my);gl.uniform2f(v.asp,as,1);gl.uniform2f(v.res,Math.max(1.5,w/760),0);gl.uniform1f(v.show,1-k/.2);gl.uniform1f(v.touch,f.touch);gl.uniform1f(v.sandy,o.sandy);gl.uniform1f(v.time,f.time);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 }};
};
}
