(function(){var d=document,k=d.getElementById('kop'),b=d.getElementById('burger'),n=d.getElementById('nav'),l=0;
addEventListener('scroll',function(){var y=scrollY||0;k.classList.toggle('vast',y>30);k.classList.toggle('weg',y>l+4&&y>520&&!(n&&n.classList.contains('open')));if(y<l-4)k.classList.remove('weg');l=y},{passive:true});
function z(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');d.body.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){z(!n.classList.contains('open'))});n.addEventListener('click',function(e){if(e.target.tagName==='A')z(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')z(false)});
var r=d.querySelectorAll('.rv');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});r.forEach(function(e){io.observe(e)})}else{r.forEach(function(e){e.classList.add('in')})}
})();
(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var cols=['#ffd23f','#c2185b','#1b6fb5','#0b7a6b','#b04f08','#5ed6a4','#ff8fb3'];
function boom(x,y,n){if(rm||!d.body.animate)return;n=n||26;for(var i=0;i<n;i++){var s=d.createElement('span');s.className='confetti';s.style.left=x+'px';s.style.top=y+'px';s.style.background=cols[i%cols.length];if(i%3==0)s.style.borderRadius='50%';d.body.appendChild(s);
var a=Math.random()*Math.PI*2,v=90+Math.random()*190,dx=Math.cos(a)*v,dy=Math.sin(a)*v-80;
var an=s.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+dx+'px,'+(dy+190)+'px) rotate('+(Math.random()*720-360)+'deg)',opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.2,.7,.3,1)'});
an.onfinish=(function(el){return function(){el.remove()}})(s)}}
d.addEventListener('click',function(e){
 var t=e.target.closest&&e.target.closest('.knop,.sticker,.logo');if(!t)return;
 boom(e.clientX,e.clientY);
 if(t.classList.contains('knop')&&t.tagName==='A'&&!t.target&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0&&!rm){
  var h=t.getAttribute('href');if(h&&h.indexOf('mailto:')!==0){e.preventDefault();setTimeout(function(){location.href=h},380)}}
});
// parallax vormen
var v=[].slice.call(d.querySelectorAll('.vorm')),tick=false;
function par(){tick=false;var y=scrollY||0;v.forEach(function(el){var s=parseFloat(el.dataset.s||0);el.style.transform='translate3d(0,'+(y*s)+'px,0)'})}
if(!rm)addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(par)}},{passive:true});
// teller pop op h1 ook zonder js
})();
