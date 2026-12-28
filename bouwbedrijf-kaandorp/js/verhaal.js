import{maakHuis,cl,mix,ease}from'./huis.js';
const kaal={aan:0,gevel:0,koz:0,til:0,nacht:0,az:.62,pol:1.17,af:37,ly:2.9,lx:1.7};
const K=[{...kaal,aan:1,gevel:1,koz:1,nacht:1,az:.55},{...kaal,az:.78},{...kaal,aan:1,az:.98,af:33},{...kaal,aan:1,gevel:1,az:.3,af:32,ly:3.6},{...kaal,aan:1,gevel:1,koz:1,az:-.22,af:30,ly:3},{...kaal,aan:1,gevel:1,koz:1,til:1,az:.12,pol:.86,af:23,ly:1.2,lx:.6},{...kaal,aan:1,gevel:1,koz:1,nacht:1,az:.75}];
const v=document.getElementById('verhaal'),st=[...v.querySelectorAll('.stap')],sch=v.querySelector('.schemer'),wd=v.querySelector('.waas'),wa=v.querySelector('.waas.a'),post=v.querySelector('.poster'),knop=[...v.querySelectorAll('.meter button')],kop=document.querySelector('.kop');
const traag=matchMedia('(prefers-reduced-motion:reduce)').matches;let H;try{H=maakHuis(v.querySelector('canvas'))}catch(e){v.classList.add('geen3d')}
let doel=0,nu=0,mx=0,mxs=0,laatst=-1,oud='';
const lees=()=>{const y=-v.getBoundingClientRect().top,h=st[0].offsetHeight;doel=cl(y/h,0,K.length-1)};
function toon(s){const i=Math.floor(s),f=traag?Math.round(s-i):ease(cl((s-i-.28)/.6)),a=K[i],b=K[Math.min(i+1,K.length-1)],n=mix(a.nacht,b.nacht,f),kies=Math.min(K.length-1,i+(s-i>.62?1:0));
 st.forEach((e,k)=>e.classList.toggle('op',k==kies&&!(s-i>.42&&s-i<=.62)));knop.forEach((e,k)=>{e.classList.toggle('nu',k==kies);k==kies?e.setAttribute('aria-current','step'):e.removeAttribute('aria-current')});sch.style.opacity=n;wd.style.opacity=1-n;wa.style.opacity=n;kop.classList.toggle('licht',n>.5);
 if(!H){const src=st[kies].dataset.img;if(src!=oud)post.src=oud=src;return}
 for(const k in a)H.st[k]=mix(a[k],b[k],f);H.st.az+=mxs*.12;const m=innerWidth<=820;H.st.sx=m?0:.2;H.st.sy=m?-.155:.02;H.teken()}
function lus(){nu+=(doel-nu)*(traag?1:.11);mxs+=(mx-mxs)*.05;if(Math.abs(doel-nu)<.0004)nu=doel;const sl=nu+mxs*.01+innerWidth*7+innerHeight*13;if(Math.abs(sl-laatst)>1e-5&&v.getBoundingClientRect().bottom>0){laatst=sl;toon(nu)}requestAnimationFrame(lus)}
addEventListener('scroll',lees,{passive:true});addEventListener('resize',lees);if(!traag&&matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>mx=e.clientX/innerWidth*2-1,{passive:true});
knop.forEach((b,i)=>b.onclick=()=>scrollTo({top:v.offsetTop+i*st[0].offsetHeight+2}));
lees();nu=doel;toon(nu);lus();
