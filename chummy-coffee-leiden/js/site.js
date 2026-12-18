(function(){var d=document,k=d.getElementById('kop'),b=d.getElementById('burger'),n=d.getElementById('nav'),l=0;
addEventListener('scroll',function(){var y=scrollY||0;k.classList.toggle('vast',y>30);k.classList.toggle('weg',y>l+4&&y>520&&!(n&&n.classList.contains('open')));if(y<l-4)k.classList.remove('weg');l=y},{passive:true});
function z(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');d.body.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){z(!n.classList.contains('open'))});n.addEventListener('click',function(e){if(e.target.tagName==='A')z(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')z(false)});
var r=d.querySelectorAll('.rv');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});r.forEach(function(e){io.observe(e)})}else{r.forEach(function(e){e.classList.add('in')})}
})();