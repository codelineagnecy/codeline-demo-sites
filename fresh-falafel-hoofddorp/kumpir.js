// Kumpir: volledig in code getekend. Elke topping valt in de aardappel.
{const c=document.getElementById('kumpir'),x=c.getContext('2d'),W=1000,H=820,TAU=Math.PI*2,stil=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rng=s=>()=>(s=s*16807%2147483647)/2147483647,mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const S=mk(W,H),s=S.getContext('2d'),R=rng(41),CX=500,CY=430;
const ov=(g,cx,cy,rx,ry,j=0,sd=3)=>{const r=rng(sd);g.beginPath();const n=40,p=[];for(let i=0;i<n;i++){const a=i/n*TAU,k=1+(r()-.5)*j;p.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k])}g.moveTo((p[0][0]+p[n-1][0])/2,(p[0][1]+p[n-1][1])/2);p.forEach((q,i)=>{const o=p[(i+1)%n];g.quadraticCurveTo(q[0],q[1],(q[0]+o[0])/2,(q[1]+o[1])/2)});g.closePath()};
/* schaduw, folie, schil, puree */
{s.fillStyle='rgba(30,6,34,.28)';ov(s,CX+10,CY+215,400,74);s.filter='blur(14px)';s.fill();s.filter='none';
 const n=34,out=[],inn=[];for(let i=0;i<n;i++){const a=i/n*TAU,k=1+(R()-.5)*.05;out.push([CX+Math.cos(a)*432*k,CY+38+Math.sin(a)*262*k]);inn.push([CX+Math.cos(a)*366,CY+22+Math.sin(a)*206])}
 for(let i=0;i<n;i++){const j=(i+1)%n,a=i/n*TAU,l=205+Math.cos(a+2.4)*34+(R()-.5)*52;for(const[t,d]of[[[out[i],out[j],inn[i]],0],[[inn[i],out[j],inn[j]],-26]]){const v=Math.max(120,Math.min(250,l+d+(R()-.5)*26));s.fillStyle=`rgb(${v},${v+1},${v+5})`;s.strokeStyle=s.fillStyle;s.beginPath();t.forEach((q,m)=>m?s.lineTo(...q):s.moveTo(...q));s.closePath();s.fill();s.stroke()}}
 let g=s.createLinearGradient(0,CY-190,0,CY+240);g.addColorStop(0,'#a8733c');g.addColorStop(.55,'#8a5526');g.addColorStop(1,'#5f3514');s.fillStyle=g;ov(s,CX,CY+16,372,212,.03,5);s.fill();s.save();s.clip();for(let i=0;i<420;i++){s.fillStyle=`rgba(${R()>.5?'60,30,10':'214,160,96'},${.12+R()*.25})`;s.beginPath();s.ellipse(CX+(R()-.5)*760,CY+(R()-.5)*450,1+R()*5,1+R()*2.4,R()*3,0,TAU);s.fill()}s.restore();
 g=s.createRadialGradient(CX-60,CY-60,20,CX,CY,330);g.addColorStop(0,'#fff3c9');g.addColorStop(.7,'#f7dd97');g.addColorStop(1,'#dfb45f');s.fillStyle=g;ov(s,CX,CY-2,322,164,.05,9);s.fill();s.save();s.clip();for(let i=0;i<260;i++){s.fillStyle=R()>.5?'rgba(255,250,226,.55)':'rgba(208,158,72,.28)';s.beginPath();s.ellipse(CX+(R()-.5)*640,CY+(R()-.5)*330,5+R()*17,3+R()*8,R()*3,0,TAU);s.fill()}s.restore()}
/* toppings */
const K=(r,a)=>a[Math.floor(r()*a.length)],stuk=(g,q,kl,rd)=>{const w=q*(1+rd()*.7),h=q*.62;g.fillStyle=kl[1];g.beginPath();g.roundRect(-w/2,-h/2+4,w,h,q*.22);g.fill();g.fillStyle=kl[0];g.beginPath();g.roundRect(-w/2,-h/2,w,h,q*.22);g.fill();g.strokeStyle='rgba(60,20,5,.35)';g.lineWidth=2;for(let i=-1;i<2;i++){g.beginPath();g.moveTo(w*.24*i-4,-h*.3);g.lineTo(w*.24*i+5,h*.28);g.stroke()}};
const TOP={kaas:{n:70,d(g,r){g.strokeStyle=K(r,['#ffd24a','#ffc21f','#ffe082']);g.lineWidth=7;g.beginPath();g.moveTo(-20,0);g.quadraticCurveTo(0,(r()-.5)*26,20,(r()-.5)*8);g.stroke()}},
 rodekool:{n:52,d(g,r){g.strokeStyle=K(r,['#7b1f6e','#99308a','#5c1452']);g.lineWidth=7;g.beginPath();g.arc(0,8,16+r()*9,Math.PI*1.1,Math.PI*1.95);g.stroke();g.strokeStyle='rgba(255,220,250,.55)';g.lineWidth=2;g.stroke()}},
 wortel:{n:48,d(g,r){g.strokeStyle=K(r,['#f47b20','#ff9334','#e0640f']);g.lineWidth=6;g.beginPath();g.moveTo(-17,0);g.quadraticCurveTo(0,(r()-.5)*24,17,3);g.stroke()}},
 mais:{n:52,d(g,r){g.fillStyle='#d99400';g.beginPath();g.ellipse(0,3,10,8,0,0,TAU);g.fill();g.fillStyle=K(r,['#ffcf33','#ffdc5e']);g.beginPath();g.ellipse(0,0,10,8,0,0,TAU);g.fill();g.fillStyle='#fff8';g.beginPath();g.ellipse(-3,-3,3,2,0,0,TAU);g.fill()}},
 olijf:{n:20,d(g){g.lineWidth=9;g.strokeStyle='#26251f';g.beginPath();g.ellipse(0,0,13,10,0,0,TAU);g.stroke();g.lineWidth=2;g.strokeStyle='#fff6';g.beginPath();g.ellipse(0,-1,15,12,0,3.6,4.8);g.stroke()}},
 kip:{n:24,d(g,r){stuk(g,34,K(r,[['#e2a24e','#a8651f'],['#d98f36','#98561a'],['#efbb6d','#b5752a']]),r)}},
 shoarma:{n:24,d(g,r){stuk(g,33,K(r,[['#9c5430','#5c2b14'],['#b36638','#6d3519'],['#834223','#4b210f']]),r)}},
 tonijn:{n:30,d(g,r){g.fillStyle=K(r,['#e9c3a6','#dcae8e','#f3d6bf']);ov(g,0,0,20+r()*8,13,.3,1+Math.floor(r()*99));g.fill();g.strokeStyle='#b98567';g.lineWidth=1.6;for(let i=-1;i<2;i++){g.beginPath();g.moveTo(-14,i*5);g.lineTo(14,i*5+2);g.stroke()}}},
 falafel:{n:8,d(g,r){const a=g.createRadialGradient(-12,-14,4,0,0,42);a.addColorStop(0,'#c98c47');a.addColorStop(.6,'#8f5722');a.addColorStop(1,'#5b3110');g.fillStyle=a;ov(g,0,0,40,37,.09,2+Math.floor(r()*99));g.fill();for(let i=0;i<26;i++){const b=r()*TAU,d=r()*32;g.fillStyle=K(r,['#e0ad6799','#4d270c99','#5f7d2f99']);g.beginPath();g.arc(Math.cos(b)*d,Math.sin(b)*d,1.6+r()*3,0,TAU);g.fill()}}},
 hummus:{n:5,d(g,r){g.fillStyle='#c9a263';ov(g,0,7,54,30,.08,7);g.fill();g.fillStyle='#ecd2a0';ov(g,0,0,54,30,.08,7);g.fill();g.strokeStyle='#d8b678';g.lineWidth=4;g.beginPath();for(let i=0;i<46;i++){const a=i/46*TAU*2,q=6+i*.72;g.lineTo(Math.cos(a)*q,Math.sin(a)*q*.52)}g.stroke();g.fillStyle='#c8551f';for(let i=0;i<7;i++){g.beginPath();g.arc((r()-.5)*56,(r()-.5)*22,2,0,TAU);g.fill()}}},
 peterselie:{n:36,d(g,r){g.fillStyle=K(r,['#3f7d2a','#5a9a35','#2f6320']);for(let i=0;i<3;i++){g.beginPath();g.ellipse(Math.cos(i*2.1)*6,Math.sin(i*2.1)*5,7,4,i*2.1,0,TAU);g.fill()}}},
 knoflook:{saus:'#fffdf4',r2:'#d9d2ba'},pikant:{saus:'#d92a1c',r2:'#8f120a'}};
let L=[],t0=performance.now(),loop=0;
function voeg(k,vert=0){const r=rng(97+k.length*31+k.charCodeAt(0)*17+k.charCodeAt(2)),T=TOP[k],h=L.reduce((a,l)=>a+(TOP[l.k].saus?0:10),0),P=[];
 if(T.saus){let a=0;for(let i=0;i<=240;i++){const u=i/240;const q=u*TAU*7+(k=='pikant'?1.6:0),b=Math.sin(u*Math.PI);P.push([CX-236+u*472+Math.cos(q)*17,CY-8-h*.75*b+Math.sin(q)*(k=='pikant'?44:54)*b**.7])}}
 else for(let i=0;i<T.n;i++){const a=r()*TAU,d=Math.sqrt(r())*.92,m=Math.max(.72,1-L.length*.03);P.push({x:CX+Math.cos(a)*d*270*m,y:CY-8+Math.sin(a)*d*134*m-h*(1-d*d*.75),a:(r()-.5)*2.4,w:r()*.55,s:Math.floor(r()*1e6)+1})}
 if(!T.saus)P.sort((a,b)=>a.y-b.y);L.push({k,P,t:performance.now()+vert});start()}
function haal(k){L=L.filter(l=>l.k!=k);const o=L;L=[];o.forEach(l=>{voeg(l.k);L[L.length-1].t=-1e9});start()}
function teken(){const nu=performance.now();let bezig=false;x.clearRect(0,0,W,H);x.drawImage(S,0,0);x.lineCap=x.lineJoin='round';
 for(const l of L){const T=TOP[l.k],dt=stil?9:(nu-l.t)/1000;if(T.saus){const n=Math.floor(Math.max(0,Math.min(1,dt/1))*240);if(dt<1)bezig=true;if(n<2)continue;for(const[k,w,dy]of[[T.r2,14,5],[T.saus,12,0]]){x.strokeStyle=k;x.lineWidth=w;x.beginPath();for(let i=0;i<=n;i++)x.lineTo(l.P[i][0],l.P[i][1]+dy);x.stroke()}x.strokeStyle='#fff7';x.lineWidth=2.5;x.beginPath();for(let i=0;i<=n;i++)x.lineTo(l.P[i][0]-3,l.P[i][1]-5);x.stroke();continue}
  for(const q of l.P){const u=(dt-q.w)/.5;if(u<=0){bezig=true;continue}if(u<1.5)bezig=true;let y=q.y,a=q.a;if(u<1){y=q.y-(1-u*u)*620;a+=(1-u)*4}else if(u<1.4)y-=Math.sin((u-1)/.4*Math.PI)*12;x.save();x.translate(q.x,y);x.scale(1.22,1.22);if(u>=1){x.fillStyle='rgba(70,30,0,.16)';x.beginPath();x.ellipse(2,9,l.k=='falafel'?36:16,l.k=='falafel'?18:7,0,0,TAU);x.fill()}x.rotate(l.k=='falafel'||l.k=='hummus'?a*.15:a);T.d(x,rng(q.s));x.restore()}}
 if(bezig)requestAnimationFrame(teken);else loop=0}
function start(){if(!loop){loop=1;requestAnimationFrame(teken)}}
teken();const knop=[...document.querySelectorAll('[data-t]')],vb=document.getElementById('vb');
const tekst=()=>{if(!vb)return;const n=knop.filter(b=>b.getAttribute('aria-pressed')=='true').map(b=>b.textContent.toLowerCase());vb.textContent=n.length?`Hoi! Ik wil graag een kumpir met ${n.length>1?n.slice(0,-1).join(', ')+' en '+n.at(-1):n[0]}. Kan dat, en wanneer kan ik hem ophalen?`:'Kies hierboven wat er op je kumpir moet.'};
knop.forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',o);o?voeg(b.dataset.t):haal(b.dataset.t);tekst()});
const leeg=document.getElementById('leeg');if(leeg)leeg.onclick=()=>{L=[];knop.forEach(b=>b.setAttribute('aria-pressed',false));tekst();start()};
(c.dataset.start||'').split(' ').filter(Boolean).forEach((k,i)=>{voeg(k,500+i*430);knop.find(b=>b.dataset.t==k)?.setAttribute('aria-pressed',true)});tekst()}
