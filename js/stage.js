// The stage behind the text: grains of sand that gather into photographs, words and the logo as the page scrolls.
// A view is a list of {el, s}: el = its <section>, s = {pic, fit, x, air, face, sandy} or {word} or {logo}, and late for a view that follows a light section.
window.Stage=function(cv){
 const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches,small=innerWidth<800,n=small?110000:200000,D=5,HH=D*Math.tan(.3),CY=.86;
 let sand=null;try{sand=Sand(cv,n)}catch(e){console.error(e)}
 if(!sand){document.body.classList.add('flat');return null}
 let slots=[],used=1,secs=[],stops=[[0,0]],goal=0,pos=0,t0=0,last=0,W,H,cw=0,ch=0,view=0,cover=null,hid=[1e9,1e9];
 // slot 0: loose sand, where every view starts
 {const P=new Float32Array(n*3),C=new Uint8Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*3.4;P.set([Math.cos(a)*r,.02+.05*Math.random()+.35*Math.exp(-r*r*1.4)*Math.random(),Math.sin(a)*r],i*3);C.set([150,146,137],i*3)}sand.set(0,{P,C})}
 // one grain per picked pixel, bright pixels more often; z = depth of a word, whose grains also trickle down; crop = [x, y, w, h] of the picture that fills the screen
 const grains=(px,iw,ih,crop,hw,dust,z)=>{const P=new Float32Array(n*3),C=new Uint8Array(n*3);let k=0;
  while(k<n){const a=Math.random(),b=Math.random(),x=Math.max(0,Math.min(iw-1,(crop[0]+a*crop[2])*iw|0)),y=Math.max(0,Math.min(ih-1,(crop[1]+b*crop[3])*ih|0)),i=(y*iw+x)*4,l=(px[i]*.3+px[i+1]*.59+px[i+2]*.11)/255;
   if(Math.random()>dust+1.1*Math.sqrt(l))continue;
   P[k*3]=(a*2-1)*hw;P[k*3+1]=CY+(1-b*2)*HH;P[k*3+2]=(Math.random()-.5)*z;let v=1.12;
   if(z){v=.8+Math.random()*.35;if(Math.random()<.2){const f=-Math.log(1-Math.random()*.98);P[k*3+1]-=f*.17;P[k*3]+=(Math.random()-.5)*.12*f;v*=.62*Math.exp(-f*.55)}}
   for(let j=0;j<3;j++)C[k*3+j]=Math.min(255,px[i+j]*v+4);k++}
  return{P,C}};
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};
 // words and the logo are drawn at screen proportions and then turned into sand
 const draw=o=>{const as=cw/ch,wide=as>1.05,h=900,w=Math.round(h*as),[c,x]=canvas(w,h),s=o.s;x.fillStyle='#000';x.fillRect(0,0,w,h);
  const bx=wide?w*.5:w*.08,bw=wide?w*.45:w*.84,cy=h*(wide?.36:.33);
  if(s.logo){const k=Math.min(bw/2697,h*.5/2178)*(wide?.86:1),ox=bx+(bw-2697*k)/2,oy=cy-1089*k;x.fillStyle='#d5102f';for(const[a,b,r]of LOGO){x.beginPath();x.arc(ox+a*k,oy+b*k,r*k,0,6.3);x.fill()}}
  else{x.fillStyle='#efebe3';x.textAlign='center';x.textBaseline='middle';x.font='500 100px Zen';const f=Math.min(100*bw/x.measureText(s.word).width,h*.42);x.font=`500 ${f}px Zen`;x.fillText(s.word,bx+bw/2,cy)}
  sand.set(o.i,grains(x.getImageData(0,0,w,h).data,w,h,[0,0,1,1],HH*as,0,.09));o.ok=true};
 const fit=o=>{if(!o.s.pic){if(o.ok)draw(o);return}if(!o.px)return;
  const s=o.s,as=cw/ch,ia=o.w/o.h,wide=as>1.05,mid=(v,w)=>Math.max(0,Math.min(1-w,v-w*.5)),k=s.air;let c;
  if(s.fit==='whole'&&(wide||s.x==null))c=wide?(as>ia?[1-as/ia,0,as/ia,1]:[mid(.5,as/ia),0,as/ia,1]):[0,-.24*(ia/as-1)-.04,1,ia/as];
  else if(k&&as<ia/k)c=[mid(s.x,k*as/ia),(1-k)*.8,k*as/ia,k];
  else{const w=Math.min(1,as/ia),h=Math.min(1,ia/as);c=[s.face&&wide?0:mid(s.x??.5,w),s.face?(as<1?.13:(1-h)*.2):(1-h)*.5,w,h]}
  sand.set(o.i,grains(o.px,o.w,o.h,c,HH*as,.1,0));sand.pic(o.i,o.c,c,s.sandy??-.5);o.ok=true};
 const load=async(o,v)=>{if(!o.s.pic){try{await document.fonts.load('500 100px Zen',o.s.word||'A')}catch(e){}if(v===view)draw(o);return}
  const b=await createImageBitmap(await(await fetch(`img/${o.s.pic}.webp`)).blob());if(v!==view)return;const[c,x]=canvas(o.w=b.width,o.h=b.height);o.c=c;x.drawImage(b,0,0);o.px=x.getImageData(0,0,o.w,o.h).data;fit(o)};
 const read=()=>{const y=scrollY;let i=0;while(i<stops.length-2&&y>stops[i+1][0])i++;if(stops.length<2){goal=0;return}const[a,p]=stops[i],[b,q]=stops[i+1];goal=p+(q-p)*Math.max(0,Math.min(1,(y-a)/(b-a)))};
 const measure=()=>{if(!secs.length)return;W=innerWidth;H=innerHeight;if(cw!==cv.clientWidth||ch!==cv.clientHeight){cw=cv.clientWidth;ch=cv.clientHeight;sand.size();slots.forEach(fit)}
  stops=[];const max=document.documentElement.scrollHeight-H;secs.forEach((s,i)=>{const y=i?Math.min(max-2,s.el.offsetTop+(s.el.offsetHeight-H)/2):0;if(s.s.late)stops.push([y-H*.75,i-1]);stops.push([y,i])});
  hid=cover?[cover.offsetTop,cover.nextElementSibling?.matches('section')?cover.offsetTop+cover.offsetHeight-H:1e9]:[1e9,1e9];read()};
 addEventListener('scroll',read,{passive:true});addEventListener('resize',measure);addEventListener('load',measure);
 let mx=9,my=9,tx=9,ty=9,touch=0,tg=0;
 addEventListener('pointermove',e=>{tx=e.clientX/W*2-1;ty=1-e.clientY/H*2;if(tg===0){mx=tx;my=ty}tg=1},{passive:true});
 for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(e.pointerType!=='mouse')tg=0});document.addEventListener('pointerleave',()=>tg=0);
 const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 (function frame(now){requestAnimationFrame(frame);if(!t0||scrollY>hid[0]&&scrollY<hid[1])return;const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
  pos+=(goal-pos)*(quiet?1:1-Math.exp(-dt*6));if(Math.abs(goal-pos)<.0004)pos=goal;
  const i=Math.max(0,Math.min(secs.length-2,pos|0)),fr=pos-i,A=secs[i],B=secs[i+1]||A,e=ss(.22,.78,fr);
  secs.forEach((s,k)=>{const o=1-ss(.2,.38,Math.abs(pos-k));if(s.op!==o){s.op=o;s.t.style.opacity=o;s.t.classList.toggle('off',o<.3)}});
  if(!A.o.ok&&!B.o.ok)return;
  const sa=A.o.ok?A:B,sb=B.o.ok?B:A,born=quiet?1:ss(.1,3,(now-t0)/1000);let a=sa.o.i,b=sb.o.i,t=a===b?0:e,pa=sa.s.pic?1:0,pb=sb.s.pic?1:0;
  if(born<1&&fr<.2){b=a;pb=pa;pa=0;a=0;t=born}
  const pw=pa*(1-t)+pb*t,time=quiet?0:(now-t0)/1000,wide=W/H>1.05;
  mx+=(tx-mx)*.12;my+=(ty-my)*.12;touch+=((quiet?0:tg)-touch)*.08;
  // only words and the logo turn a little; a photograph always faces the viewer
  sand.draw({a,b,t,yaw:(Math.sin(time*.3)*.1+(tg&&wide?mx*.1:0))*(1-pw)*(a?1:t),dist:D,cy:CY,time,mx,my,touch,calm:quiet?0:1,grain:(small?.62:.8)*(.55+.45*pw)});
 })(0);
 // cover: the light part of the page that hides the stage
 return{async open(list,under){const v=++view;slots.forEach(o=>sand.free(o.i));slots=[];t0=0;cover=under;
  secs=list.map(({el,s})=>{const o={s,i:used++};slots.push(o);return{el,s,o,t:el.firstElementChild}});measure();pos=goal;
  // the view on screen first, then its neighbours
  const near=slots.map((o,i)=>[Math.abs(i-goal),o]).sort((a,b)=>a[0]-b[0]);
  for(const[,o]of near){try{await load(o,v)}catch(e){console.error(e)}if(v!==view)return;if(!t0)t0=last=performance.now();await new Promise(r=>setTimeout(r,40))}}}
};
