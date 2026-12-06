/* Schildersbedrijf Foppen · conceptsite door CodeLine Agency */
(function(){
'use strict';
var d=document,root=d.documentElement;
var $=function(s,c){return (c||d).querySelector(s)};
var $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
root.classList.add('ready');

/* header */
var kop=$('.kop');
var scr=function(){if(kop)kop.classList.toggle('vast',window.scrollY>40)};
scr();window.addEventListener('scroll',scr,{passive:true});

/* menu */
var mk=$('.menu-knop'),nav=$('.nav');
function sluit(){if(nav){nav.classList.remove('open');if(mk)mk.setAttribute('aria-expanded','false');d.body.style.overflow=''}}
if(mk&&nav){
  mk.addEventListener('click',function(){var o=nav.classList.toggle('open');mk.setAttribute('aria-expanded',o?'true':'false');d.body.style.overflow=o?'hidden':''});
  $$('a',nav).forEach(function(a){a.addEventListener('click',sluit)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')sluit()});
  window.addEventListener('resize',function(){if(window.innerWidth>1040)sluit()});
}

/* reveal */
var rv=$$('.reveal');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -20px 0px'});
  rv.forEach(function(r){io.observe(r)});
}else{rv.forEach(function(r){r.classList.add('in')})}

/* kleurkiezer */
var kamer=$('#kamer');
if(kamer){
  var wand=$('.wand',kamer),nm=$('#k-naam'),ra=$('#k-ral'),st=$$('.staal',kamer);
  var kies=function(b){
    st.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    wand.style.fill=b.dataset.c;nm.textContent=b.dataset.n;ra.textContent=b.dataset.r;
  };
  st.forEach(function(b){b.addEventListener('click',function(){kies(b)})});
  kies(st[0]);
}

/* voor/na */
$$('.vg-doos').forEach(function(box){
  var r=$('input',box),set=function(){box.style.setProperty('--p',r.value+'%')};
  r.addEventListener('input',set);set();
});

/* offerteformulier */
var f=$('#offerte-form');
if(f){
  var klaar=$('#o-klaar'),fout=$('#o-fout'),tekst=$('#o-tekst');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f.website.value)return;
    var bad=false;
    ['naam','plaats','klus','bericht'].forEach(function(n){
      var el=f.elements[n],ok=el.value.trim().length>0;
      el.classList.toggle('ongeldig',!ok);if(!ok)bad=true;
    });
    fout.hidden=!bad;
    if(bad){var g=$('.ongeldig',f);if(g)g.focus();return}
    var regels=['Offerteaanvraag via de website',
      'Naam: '+f.naam.value.trim(),
      'Plaats: '+f.plaats.value.trim(),
      'Soort klus: '+f.klus.options[f.klus.selectedIndex].textContent,
      'Particulier of zakelijk: '+f.soort.options[f.soort.selectedIndex].textContent,
      'Omschrijving: '+f.bericht.value.trim()];
    var t=regels.join('\n');
    tekst.textContent=t;klaar.hidden=false;klaar.scrollIntoView({behavior:'smooth',block:'center'});
    var ep=window.FOPPEN_ENDPOINT||'';
    if(ep){try{fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t})})}catch(x){}}
  });
  var kp=$('#o-kopieer');
  if(kp)kp.addEventListener('click',function(){
    var t=tekst.textContent;
    var ok=function(){kp.textContent='Gekopieerd ✓'};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){})}
    else{var a=d.createElement('textarea');a.value=t;d.body.appendChild(a);a.select();try{d.execCommand('copy');ok()}catch(x){}d.body.removeChild(a)}
  });
}
})();
