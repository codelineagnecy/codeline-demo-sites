/* DMR Exclusive · conceptsite door CodeLine Agency */
(function(){
'use strict';
var d=document,root=d.documentElement;
var $=function(s,c){return (c||d).querySelector(s)};
var $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
root.classList.add('ready');

var kop=$('.kop');
var scr=function(){if(kop)kop.classList.toggle('vast',window.scrollY>30)};scr();window.addEventListener('scroll',scr,{passive:true});

var mk=$('.menu-knop'),nav=$('.nav');
function sluit(){if(nav){nav.classList.remove('open');if(mk)mk.setAttribute('aria-expanded','false');d.body.style.overflow=''}}
if(mk&&nav){
  mk.addEventListener('click',function(){var o=nav.classList.toggle('open');mk.setAttribute('aria-expanded',o?'true':'false');d.body.style.overflow=o?'hidden':''});
  $$('a',nav).forEach(function(a){a.addEventListener('click',sluit)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')sluit()});
  window.addEventListener('resize',function(){if(window.innerWidth>1040)sluit()});
}

var rv=$$('.reveal');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.06,rootMargin:'0px 0px -20px 0px'});
  rv.forEach(function(r){io.observe(r)});
}else{rv.forEach(function(r){r.classList.add('in')})}

/* contactformulier */
var f=$('#offerte-form');
if(f){
  var pre=(location.search.match(/[?&]bericht=([^&]+)/)||[])[1];
  if(pre){try{f.bericht.value=decodeURIComponent(pre.replace(/\+/g,' '))}catch(e){}}
  var klaar=$('#o-klaar'),fout=$('#o-fout'),tekst=$('#o-tekst');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f.website.value)return;
    var bad=false;
    ['naam','auto','bericht'].forEach(function(n){var el=f.elements[n],ok=el.value.trim().length>0;el.classList.toggle('ongeldig',!ok);if(!ok)bad=true});
    fout.hidden=!bad;
    if(bad){var g=$('.ongeldig',f);if(g)g.focus();return}
    var t=['Aanvraag via de website','Naam: '+f.naam.value.trim(),'Auto: '+f.auto.value.trim(),'Ik zoek: '+f.zoek.options[f.zoek.selectedIndex].textContent,'Bericht: '+f.bericht.value.trim()].join('\n');
    tekst.textContent=t;klaar.hidden=false;klaar.scrollIntoView({behavior:'smooth',block:'center'});
    var ep=window.DMR_ENDPOINT||'';
    if(ep){try{fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t})})}catch(x){}}
  });
  var kp=$('#o-kopieer');
  if(kp)kp.addEventListener('click',function(){
    var t=tekst.textContent,ok=function(){kp.textContent='Gekopieerd ✓'};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){})}
    else{var a=d.createElement('textarea');a.value=t;d.body.appendChild(a);a.select();try{d.execCommand('copy');ok()}catch(x){}d.body.removeChild(a)}
  });
}
})();

(function(){
  document.querySelectorAll('.reel[data-reel]').forEach(function(a){
    a.addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||a.classList.contains('aan'))return;
      e.preventDefault();
      var f=document.createElement('iframe');
      f.src='https://www.instagram.com/reel/'+a.getAttribute('data-reel')+'/embed/';
      f.title='Instagram reel van DMR Exclusive';
      f.allow='autoplay; encrypted-media; fullscreen';
      f.setAttribute('allowfullscreen','');
      a.textContent='';a.classList.add('aan');a.appendChild(f);
    });
  });
})();
