(function(){
document.documentElement.classList.add('js');
var b=document.querySelector('.burger'),m=document.getElementById('menu');
if(b)b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
document.querySelectorAll('section h2,.pol,.kc,.hl,.g,.facts li').forEach(function(el){el.classList.add('rv');io?io.observe(el):el.classList.add('in')});
/* filter */
var chips=document.querySelectorAll('.chip');
chips.forEach(function(c){c.addEventListener('click',function(){
 chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');var f=c.dataset.f;
 document.querySelectorAll('.g').forEach(function(g){var cat=g.dataset.cat||'';g.classList.toggle('hide',!(f==='alles'||g.classList.contains('deco')&&f==='alles'||(!g.classList.contains('deco')&&cat.indexOf(f)>-1)))});
})});
/* lightbox */
var lb=document.getElementById('lb');
document.querySelectorAll('.gi').forEach(function(g){g.addEventListener('click',function(){
 lb.querySelector('img').src=g.dataset.src;lb.querySelector('img').alt=g.querySelector('img').alt;lb.querySelector('p').textContent=g.dataset.cap;
 if(lb.showModal)lb.showModal();else lb.setAttribute('open','')})});
if(lb){lb.querySelector('.x').addEventListener('click',function(){lb.close?lb.close():lb.removeAttribute('open')});
 lb.addEventListener('click',function(e){if(e.target===lb)lb.close()})}
/* butterfly confetti on buttons */
var svg=document.querySelector('.bfi')?document.querySelector('.bfi').innerHTML:'';
document.querySelectorAll('.btn').forEach(function(btn){btn.addEventListener('click',function(e){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 for(var i=0;i<7;i++){var c=document.createElement('span');c.className='confetti';c.innerHTML=svg;
  c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';
  c.style.setProperty('--dx',(Math.random()*240-120)+'px');c.style.setProperty('--dy',(-60-Math.random()*160)+'px');c.style.setProperty('--r',(Math.random()*360-180)+'deg');
  document.body.appendChild(c);setTimeout(function(x){x.remove()}.bind(null,c),1700)}})});
/* request form -> WhatsApp */
var f=document.getElementById('req');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
 var t='Hoi Dionne! Ik wil graag een afspraak voor: '+d.get('wat')+'.';
 if(d.get('wanneer'))t+=' Wanneer: '+d.get('wanneer')+'.';
 if(d.get('opm'))t+=' '+d.get('opm');
 t+=' Groet, '+d.get('naam');
 window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(t),'_blank','noopener')});
})();
