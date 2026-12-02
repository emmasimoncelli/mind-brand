/* Mind · grani animati: pallini tondi che prendono la forma dei tracciati originali, respirano e si raccolgono */
var Grani=(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,DPR=Math.min(2,devicePixelRatio||1),CACHE={};

/* punti dentro un tracciato, in unità del suo viewBox; più radi verso il basso a destra, come la grana del sito */
function punti(d,vb,N,fade){var k=d.length+'|'+d.slice(0,32)+'|'+N+'|'+fade;if(CACHE[k])return CACHE[k];
 var sc=320/Math.max(vb[2],vb[3]),w=Math.ceil(vb[2]*sc),h=Math.ceil(vb[3]*sc),c=document.createElement('canvas');c.width=w;c.height=h;
 var g=c.getContext('2d',{willReadFrequently:true});g.scale(sc,sc);g.translate(-vb[0],-vb[1]);g.fill(new Path2D(d),'evenodd');
 var a=g.getImageData(0,0,w,h).data,ins=[],q;for(q=0;q<w*h;q++)if(a[q*4+3]>120)ins.push(q);
 var P=[],n=0;if(!ins.length)return [];
 while(P.length<N&&n++<N*60){var p=ins[(Math.random()*ins.length)|0],x=(p%w+Math.random())/w,y=((p/w|0)+Math.random())/h,t=(x*.4+y*.9-.1)/1.2;t=t<0?0:t>1?1:t;if(Math.random()>1-fade*t)continue;P.push([vb[0]+x*vb[2],vb[1]+y*vb[3]])}
 return CACHE[k]=P}

/* forma che sta al centro del riquadro, con un margine */
function centro(fr,dx,dy){return function(W,H,vb){var s=Math.min(W*fr/vb[2],H*fr/vb[3]);return{x:(W-vb[2]*s)/2-vb[0]*s+(dx||0)*W,y:(H-vb[3]*s)/2-vb[1]*s+(dy||0)*H,s:s}}}

function campo(cv,o){
 var x=cv.getContext('2d'),P=[],W=0,H=0,vis=false,last=0,pts=null,vb=null,pl=null,b=null,libero=!!o.libero,s=o.breathe?0:1,t0=performance.now(),mode='auto',idle=0,primo=true;
 for(var i=0;i<o.n;i++)P.push({x:0,y:0,a:Math.random()*6.283,far:Math.pow(Math.random(),2.6),k:.5+Math.random()*1.1,r:.7+Math.random()*.6,c2:Math.random()<(o.mix||0),sp:.6+Math.random()*.8,ph:Math.random()*6.283});
 function luogo(){if(pts&&W)b=pl(W,H,vb)}
 function size(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(w===W&&h===H)return;
  if(W)P.forEach(function(p){p.x*=w/W;p.y*=h/H});W=w;H=h;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);luogo();
  if(primo){primo=false;P.forEach(function(p,i){if(RM&&pts&&!libero){var t=meta(p,i,0);p.x=t[0];p.y=t[1]}else{p.x=Math.random()*W;p.y=Math.random()*H}})}
  if(RM)draw()}
 /* dove deve andare ogni pallino: dentro la forma, spostato in fuori quando espira */
 function meta(p,i,t){var f=pts[i%pts.length],tx=b.x+f[0]*b.s,ty=b.y+f[1]*b.s;
  if(o.breathe||o.apri){var L=Math.max(vb[2],vb[3])*b.s,off=(1-s)*p.far*(o.amp||.55)*L;tx+=(Math.cos(p.a)*.7+.3)*off;ty+=(Math.sin(p.a)*.7+.5)*off}
  var mo=o.mossa===undefined?1.2:o.mossa;return [tx+Math.sin(t*.7+p.ph)*mo,ty+Math.cos(t*.6+p.ph*1.3)*mo*.8]}
 function draw(){x.setTransform(DPR,0,0,DPR,0,0);x.clearRect(0,0,W,H);
  [false,true].forEach(function(c2){if(c2&&!o.col2)return;x.fillStyle=c2?o.col2:o.col;x.beginPath();P.forEach(function(p){if(!!p.c2!==c2&&o.col2)return;var r=o.r*p.r;x.moveTo(p.x+r,p.y);x.arc(p.x,p.y,r,0,6.283)});x.fill()})}
 function frame(now){if(!vis)return;requestAnimationFrame(frame);var dt=Math.min(.05,(now-last)/1000);last=now;if(!W)return;var t=now/1000;
  if(o.breathe){if(mode==='auto'){var ph=((now-t0)/1000%10)/10,tg=ph<.4?(1-Math.cos(Math.PI*ph/.4))/2:(1+Math.cos(Math.PI*(ph-.4)/.6))/2;s+=(tg-s)*Math.min(1,dt*3)}
   else if(mode==='in')s+=(1-s)*dt/1.2;else{s-=s*dt/1.8;idle+=dt;if(idle>6){mode='auto';t0=now-9500}}}
  else if(o.apri)s+=((1-(o.ap||0))-s)*Math.min(1,dt*2.2);
  if(o.rt)o.r+=(o.rt-o.r)*Math.min(1,dt*3);
  P.forEach(function(p,i){
   if(!libero&&pts&&b){var m=meta(p,i,t),e=1-Math.exp(-p.k*2.2*dt);p.x+=(m[0]-p.x)*e;p.y+=(m[1]-p.y)*e}
   else{p.a+=Math.sin(t*.3+p.ph)*.6*dt;var sp=(o.vel||12)*p.sp*dt;p.x+=Math.cos(p.a)*sp;p.y+=Math.sin(p.a)*sp*.6-1*dt;if(p.x<-6)p.x=W+6;if(p.x>W+6)p.x=-6;if(p.y<-6)p.y=H+6;if(p.y>H+6)p.y=-6}});
  draw()}
 new ResizeObserver(size).observe(cv);size();
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(RM){if(v)draw();return}if(v&&!vis){vis=true;last=performance.now();requestAnimationFrame(frame)}else if(!v)vis=false}).observe(cv);
 /* tenere premuto: inspira; lasciare: espira */
 if(o.hold&&!RM){var h=o.hold;h.addEventListener('pointerdown',function(e){h.setPointerCapture&&h.setPointerCapture(e.pointerId);mode='in'});['pointerup','pointercancel','lostpointercapture'].forEach(function(k){h.addEventListener(k,function(){if(mode==='in'){mode='out';idle=0}})});
  h.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();mode='in'}});h.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter'){mode='out';idle=0}})}
 var api={
  forma:function(d,v,place){pts=punti(d,v,o.n,o.fade===undefined?.6:o.fade);vb=v;pl=place||centro(.8);luogo();P.forEach(function(p){p.k=.5+Math.random()*1.1});if(RM&&W){P.forEach(function(p,i){var t=meta(p,i,0);p.x=t[0];p.y=t[1]});draw()}return api},
  icona:function(k,place){var j=ICONE[k];return api.forma(j.d,j.v.split(' ').map(Number),place)},
  libero:function(v){libero=v;if(v)P.forEach(function(p){p.a=Math.random()*6.283});if(RM&&W){if(!v&&pts)P.forEach(function(p,i){var t=meta(p,i,0);p.x=t[0];p.y=t[1]});draw()}return api},
  ricalcola:function(){luogo();return api},
  colore:function(c,c2){o.col=c;if(c2!==undefined)o.col2=c2;if(RM&&W)draw();return api}};
 return api}
return{campo:campo,centro:centro,RM:RM}})();
