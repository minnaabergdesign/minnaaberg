// The opening photograph gathers once from grains of sand. After that, and without WebGL or with reduced motion, it is simply a photograph.
{const box=document.getElementById('opening'),im=box.querySelector('img');let seen=0;try{seen=sessionStorage.getItem('mina-intro')}catch(e){}
const show=()=>box.classList.remove('wait');
const run=()=>{
 const cv=document.createElement('canvas'),gl=cv.getContext('webgl',{premultipliedAlpha:true});if(!gl)return show();
 const W=box.clientWidth,H=box.clientHeight,d=Math.min(2,devicePixelRatio||1),n=W<800?90000:220000;cv.width=W*d;cv.height=H*d;
 // the same crop as object-fit: cover
 const c=document.createElement('canvas'),k=Math.max(W/im.naturalWidth,H/im.naturalHeight);c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,(W-im.naturalWidth*k)/2,(H-im.naturalHeight*k)/2,im.naturalWidth*k,im.naturalHeight*k);
 const px=x.getImageData(0,0,W,H).data,P=new Float32Array(n*3),C=new Uint8Array(n*3);
 for(let i=0;i<n;){const a=Math.random()*W|0,b=Math.random()*H|0,j=(b*W+a)*4,l=(px[j]*.3+px[j+1]*.59+px[j+2]*.11)/255;if(Math.random()>.12+1.1*Math.sqrt(l))continue;P[i*3]=(a+.5)/W*2-1;P[i*3+1]=1-(b+.5)/H*2;P[i*3+2]=Math.random();C.set([px[j],px[j+1],px[j+2]],i*3);i++}
 const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,`attribute vec3 p,c;uniform float t,s;varying vec4 v;void main(){float r=p.z,q=fract(r*97.),e=clamp(t*1.6-r*.35-(p.x*.5+.5)*.25,0.,1.);e=1.-pow(1.-e,3.);
  vec2 o=vec2((q-.5)*.5-.12,-.35*r-.05)*(1.-e);gl_Position=vec4(p.xy+o,0.,1.);gl_PointSize=s*(.7+.6*q);v=vec4(c,1.)*smoothstep(0.,.5,e);}`],[gl.FRAGMENT_SHADER,`precision mediump float;varying vec4 v;void main(){if(length(gl_PointCoord-.5)>.5)discard;gl_FragColor=v;}`]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return show();gl.useProgram(p);
 for(const[k,a,t,z]of[['p',P,gl.FLOAT,false],['c',C,gl.UNSIGNED_BYTE,true]]){gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);const l=gl.getAttribLocation(p,k);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,t,z,0,0)}
 gl.viewport(0,0,cv.width,cv.height);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(gl.getUniformLocation(p,'s'),d*Math.max(1.5,Math.sqrt(W*H/n)*1.15));const T=gl.getUniformLocation(p,'t');
 box.append(cv);const t0=performance.now();
 (function f(now){const t=Math.max(0,Math.min(1,(now-t0)/2400));gl.uniform1f(T,t);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.POINTS,0,n);if(t<1)return requestAnimationFrame(f);
  show();cv.style.opacity=0;setTimeout(()=>{cv.remove();gl.getExtension('WEBGL_lose_context')?.loseContext()},1000);try{sessionStorage.setItem('mina-intro',1)}catch(e){}})(t0)};
if(!seen&&!matchMedia('(prefers-reduced-motion: reduce)').matches){box.classList.add('wait');im.decode().then(run).catch(show)}}
