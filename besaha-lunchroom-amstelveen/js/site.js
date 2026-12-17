(function(){var d=document,k=d.getElementById('kop'),b=d.getElementById('burger'),n=d.getElementById('nav'),l=0;
addEventListener('scroll',function(){var y=scrollY||0;k.classList.toggle('vast',y>30);k.classList.toggle('weg',y>l+4&&y>520&&!(n&&n.classList.contains('open')));if(y<l-4)k.classList.remove('weg');l=y},{passive:true});
function z(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');d.body.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){z(!n.classList.contains('open'))});n.addEventListener('click',function(e){if(e.target.tagName==='A')z(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')z(false)});
var r=d.querySelectorAll('.rv');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});r.forEach(function(e){io.observe(e)})}else{r.forEach(function(e){e.classList.add('in')})}
})();
(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(rm)return;
var v=[].slice.call(d.querySelectorAll('.vorm')),a=d.querySelector('.hero-r .a'),tick=false;
function par(){tick=false;var y=scrollY||0;v.forEach(function(el){el.style.transform='translate3d(0,'+(y*parseFloat(el.dataset.s||0))+'px,0)'});if(a&&y<900&&matchMedia('(min-width:901px)').matches){a.parentNode.style.transform='translate3d(0,'+(y*.05)+'px,0)'}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(par)}},{passive:true});
// magnetische knoppen
[].slice.call(d.querySelectorAll('.knop')).forEach(function(b){
 b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)*.18,y=(e.clientY-r.top-r.height/2)*.28;b.style.transform='translate('+x+'px,'+(y-3)+'px)'});
 b.addEventListener('mouseleave',function(){b.style.transform=''})});
})();
