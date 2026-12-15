(function(){
var kop=document.getElementById('kop');
function s(){kop.classList.toggle('vast',window.scrollY>40)}
s();window.addEventListener('scroll',s,{passive:true});
var b=document.getElementById('burger'),n=document.getElementById('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
var sw=document.querySelectorAll('.sw'),nm=document.getElementById('kleurnaam');
sw.forEach(function(x){x.addEventListener('click',function(){
  sw.forEach(function(y){y.setAttribute('aria-pressed','false')});x.setAttribute('aria-pressed','true');
  document.documentElement.style.setProperty('--muur',x.dataset.c);
  var dark=['#2f4257','#3b3d3f'].indexOf(x.dataset.c)>-1;
  document.documentElement.style.setProperty('--deur',dark?'#ece8df':'#2f4257');
  if(nm)nm.textContent=x.textContent;
})});
})();
