import{maakKom,cl,mix,glad}from'./kom.js';
const v=document.getElementById('verhaal'),st=[...v.querySelectorAll('.stap')],Sg=v.querySelector('.lucht.s'),B=v.querySelector('.lucht.b'),kop=document.querySelector('.kop'),stil=matchMedia('(prefers-reduced-motion:reduce)').matches;
const b={breek:0,goud:1,vul:1,klop:0,az:.5,pol:1.0,af:12.4,ly:1.2,draai:0,sch:.34,s:0,b:0};
const K=[{...b},{...b,breek:1,goud:0,vul:0,az:.75,pol:1.02,af:15.5,ly:1.45,draai:.5},{...b,vul:0,az:1.15,pol:1.12,af:11.8,draai:.7},{...b,vul:1,klop:.62,az:.6,pol:.92,af:13.6,ly:1.75,draai:.9,s:1,sch:.2},{...b,az:.35,pol:.62,af:12.2,ly:1.2,draai:1.2,s:1,b:1,sch:.2}];
let C;try{C=maakKom(v.querySelector('canvas'))}catch(e){v.classList.add('geen3d')}
let doel=0,nu=0,mx=0,ms=0,oud=-1,tv=0;const lees=()=>{const r=v.getBoundingClientRect();doel=cl(-r.top/st[0].offsetHeight,0,K.length-1);const uit=r.bottom<90;kop.classList.toggle('vast',uit);if(uit)kop.classList.remove('nacht');else if(oud!=-1)oud=-2};
function toon(s){const i=Math.floor(s),r=s-i,f=stil?Math.round(r):glad((r-.22)/.7),x=K[i],y=K[Math.min(i+1,K.length-1)],k=Math.min(K.length-1,i+(r>.62?1:0));st.forEach((e,n)=>e.classList.toggle('op',n==k&&!(r>.38&&r<=.62)));
 const g=mix(x.s,y.s,f);Sg.style.opacity=g;B.style.opacity=mix(x.b,y.b,f);kop.classList.toggle('nacht',g<.5&&!kop.classList.contains('vast'));if(!C)return;
 for(const n in x)if(n in C.st)C.st[n]=mix(x[n],y[n],f);
 if(i==0){C.st.vul=C.st.goud=1-glad(f*2.1);C.st.breek=glad((f-.42)/.58)}
 if(i==1){C.st.breek=1-glad(f*1.7);C.st.goud=cl((f-.52)/.48)}
 if(i==2){C.st.vul=glad(f*1.7);C.st.klop=cl((f-.4)/.6)*.62}
 if(i==3)C.st.klop=.62*(1-glad(f*1.8));
 const m=innerWidth<=820;C.st.az+=ms*.14;C.st.sx=m?0:.18;C.st.sy=m?-.17:.02;if(m)C.st.af*=1.12;C.teken()}
function lus(t=0){const dt=Math.min(.6,(t-tv)/1000);tv=t;nu+=(doel-nu)*(stil?1:1-Math.exp(-dt*7));ms+=(mx-ms)*(1-Math.exp(-dt*3));if(Math.abs(doel-nu)<.0004)nu=doel;const h=nu+ms*.01+innerWidth*7+innerHeight*13;if(Math.abs(h-oud)>1e-5&&v.getBoundingClientRect().bottom>0){oud=h;toon(nu)}requestAnimationFrame(lus)}
addEventListener('scroll',lees,{passive:true});addEventListener('resize',lees);if(!stil&&matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>mx=e.clientX/innerWidth*2-1,{passive:true});lees();nu=doel;toon(nu);lus();
