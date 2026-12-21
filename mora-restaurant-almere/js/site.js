(function(){
 var d=document,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 d.documentElement.classList.add('js');
 var b=d.querySelector('.burger'),n=d.querySelector('.nav nav');
 if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
 // reveal
 var els=d.querySelectorAll('.rv');
 if('IntersectionObserver' in window&&!rm){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  els.forEach(function(e){io.observe(e)});
 }else{els.forEach(function(e){e.classList.add('in')})}
 // parallax
 var pars=d.querySelectorAll('[data-par]');
 if(pars.length&&!rm){
  var tick=false;
  function upd(){tick=false;pars.forEach(function(p){var r=p.parentNode.getBoundingClientRect();var c=r.top+r.height/2-innerHeight/2;var m=r.height*.06;var o=Math.max(-m,Math.min(m,c*-.05));p.style.transform='translateY('+o.toFixed(1)+'px) scale(1.14)'})}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
 }
 // menu tabs
 var tabs=d.querySelectorAll('.tab');
 tabs.forEach(function(t){t.addEventListener('click',function(){
  tabs.forEach(function(x){x.classList.toggle('on',x===t)});
  d.querySelectorAll('.cat').forEach(function(c){c.classList.toggle('show',c.dataset.c===t.dataset.t)});
 })});
 // print
 var p=d.getElementById('print');if(p)p.addEventListener('click',function(){window.print()});
 // reservation form -> WhatsApp
 var f=d.getElementById('req');
 if(f){f.addEventListener('submit',function(e){
  e.preventDefault();
  var x=new FormData(f),ar=f.dataset.lang==='ar';
  var t=ar?('مرحبا، أريد الحجز.\nالاسم: '+(x.get('naam')||'')+'\nالغرض: '+(x.get('wat')||'')+'\nالموعد: '+(x.get('wanneer')||'')+'\nعدد الأشخاص: '+(x.get('aantal')||'')+'\n'+(x.get('opm')||'')):
   ('Hoi! Ik wil graag reserveren.\nNaam: '+(x.get('naam')||'')+'\nWaarvoor: '+(x.get('wat')||'')+'\nWanneer: '+(x.get('wanneer')||'')+'\nAantal personen: '+(x.get('aantal')||'')+'\n'+(x.get('opm')||''));
  window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(t),'_blank','noopener');
 })}
})();
