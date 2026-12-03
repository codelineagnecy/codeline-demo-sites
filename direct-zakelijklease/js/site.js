/* Direct Zakelijklease · conceptsite door CodeLine Agency */
(function(){
'use strict';
var d=document,root=d.documentElement;
var $=function(s,c){return (c||d).querySelector(s)};
var $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
root.classList.add('ready');
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var NR='31642614024';

/* taal */
function wa(){
  var l=root.getAttribute('data-l');
  $$('[data-wa-nl]').forEach(function(a){
    var t=l==='ar'?a.getAttribute('data-wa-ar'):a.getAttribute('data-wa-nl');
    a.href='https://wa.me/'+NR+'?text='+encodeURIComponent(t||'');
  });
  $$('option[data-nl]').forEach(function(o){o.textContent=l==='ar'?o.getAttribute('data-ar'):o.getAttribute('data-nl')});
  $$('[data-ph-nl]').forEach(function(i){i.placeholder=l==='ar'?i.getAttribute('data-ph-ar'):i.getAttribute('data-ph-nl')});
}
function zetTaal(l){
  root.setAttribute('data-l',l);root.setAttribute('lang',l);root.setAttribute('dir',l==='ar'?'rtl':'ltr');ls('dzl-l',l);
  $$('.taal button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l?'true':'false')});
  wa();
}
$$('.taal button').forEach(function(b){b.addEventListener('click',function(){zetTaal(b.dataset.set)})});

/* menu */
var mk=$('.menu-knop'),nav=$('.nav');
function sluit(){if(nav){nav.classList.remove('open');if(mk)mk.setAttribute('aria-expanded','false');d.body.style.overflow=''}}
if(mk&&nav){
  mk.addEventListener('click',function(){var o=nav.classList.toggle('open');mk.setAttribute('aria-expanded',o?'true':'false');d.body.style.overflow=o?'hidden':''});
  $$('a.pg',nav).forEach(function(a){a.addEventListener('click',sluit)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')sluit()});
  window.addEventListener('resize',function(){if(window.innerWidth>1040)sluit()});
}

/* reveal */
var rv=$$('.reveal');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -20px 0px'});
  rv.forEach(function(r){io.observe(r)});
}else{rv.forEach(function(r){r.classList.add('in')})}

/* route kiezer */
var chips=$$('.chip[data-k]');
chips.forEach(function(c){c.addEventListener('click',function(){
  chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
  $$('.paneel [data-p]').forEach(function(p){p.classList.toggle('aan',p.dataset.p===c.dataset.k)});
})});

/* quiz */
var qz=$('#quiz');
if(qz){
  var ant={},vr=$$('.vraag',qz),uit=$$('.uitslag',qz);
  var toon=function(){
    uit.forEach(function(u){u.classList.remove('aan')});
    if(Object.keys(ant).length<vr.length)return;
    var k=ant.a==='ja'&&ant.b==='nee'?'fin':(ant.a==='nee'&&ant.b==='ja'?'op':'mix');
    $('[data-u="'+k+'"]',qz).classList.add('aan');
  };
  $$('.jn button',qz).forEach(function(b){b.addEventListener('click',function(){
    var q=b.closest('.vraag');ant[q.dataset.q]=b.dataset.v;
    $$('button',q).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});toon();
  })});
}

/* aanbod filter + sorteer */
var ab=$('#aanbod');
if(ab){
  var kaarten=$$('.auto-kaart',ab),ft='alle',tl=$('#telling'),leeg=$('#leeg');
  var teken=function(){
    var n=0;
    kaarten.forEach(function(k){var ok=ft==='alle'||(' '+k.dataset.tags+' ').indexOf(' '+ft+' ')>-1;k.hidden=!ok;if(ok)n++});
    if(tl){var a=tl.querySelector('.n');if(a)a.textContent=n;}
    if(leeg)leeg.classList.toggle('aan',n===0);
  };
  $$('.fchip').forEach(function(c){c.addEventListener('click',function(){
    ft=c.dataset.f;$$('.fchip').forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});teken();
  })});
  var so=$('#sorteer');
  if(so)so.addEventListener('change',function(){
    var dir=so.value==='af'?-1:1;
    kaarten.slice().sort(function(a,b){return (a.dataset.price-b.dataset.price)*dir}).forEach(function(k){ab.appendChild(k)});
  });
  teken();
}

/* contactformulier naar WhatsApp */
var fm=$('#wa-form');
if(fm){
  fm.addEventListener('submit',function(e){
    e.preventDefault();
    var l=root.getAttribute('data-l');
    var n=fm.naam.value.trim(),w=fm.soort.options[fm.soort.selectedIndex].textContent,b=fm.bericht.value.trim();
    var t=l==='ar'
      ?'مرحباً، أنا '+(n||'')+'. أبحث عن: '+w+'.\n'+b
      :'Hallo, ik ben '+(n||'')+'. Ik zoek: '+w+'.\n'+b;
    window.open('https://wa.me/'+NR+'?text='+encodeURIComponent(t),'_blank','noopener');
  });
}

zetTaal(root.getAttribute('data-l')||'nl');
})();
