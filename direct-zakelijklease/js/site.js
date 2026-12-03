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

/* offerteformulier */
var of=$('#offerte-form');
if(of){
  var NR2=NR,ENDPOINT=window.DZL_ENDPOINT||'';
  var L={nl:{auto:'Voertuig',lease:'Leasevorm',duur:'Looptijd',km:'Kilometers per jaar',zonder:'Zonder aanbetaling',naam:'Naam',bedrijf:'Bedrijf',tel:'Telefoon',mail:'E-mail',bericht:'Opmerking',ja:'Ja',geen:'Geen voorkeur'},
         ar:{auto:'المركبة',lease:'نوع التأجير',duur:'المدة',km:'الكيلومترات سنوياً',zonder:'بدون دفعة أولى',naam:'الاسم',bedrijf:'الشركة',tel:'الهاتف',mail:'البريد الإلكتروني',bericht:'ملاحظات',ja:'نعم',geen:'لا تفضيل'}};
  var sel=function(id){var e=$('#'+id);return e.options[e.selectedIndex].textContent};
  var data=function(){
    var l=root.getAttribute('data-l'),T=L[l],v=function(n){return of.elements[n].value.trim()};
    var rows=[[T.auto,of.auto.value?sel('o-auto'):T.geen],[T.lease,of.lease.value?sel('o-lease'):T.geen],[T.duur,sel('o-duur')],[T.km,sel('o-km')]];
    if(of.zonder.checked)rows.push([T.zonder,T.ja]);
    rows.push([T.naam,v('naam')],[T.bedrijf,v('bedrijf')],[T.tel,v('tel')],[T.mail,v('mail')],[T.bericht,v('bericht')]);
    return rows.filter(function(r){return r[1]});
  };
  var foto=$('#o-foto'),FOTO=JSON.parse(foto.getAttribute('data-f')||'{}');
  var teken=function(){
    var dl=$('#o-lijst');dl.innerHTML='';
    data().forEach(function(r){var a=d.createElement('dt'),b=d.createElement('dd');a.textContent=r[0];b.textContent=r[1];dl.appendChild(a);dl.appendChild(b)});
    var u=FOTO[of.auto.value];
    if(u){var im=new Image();im.onload=function(){if(of.auto.value&&FOTO[of.auto.value]===u){foto.style.backgroundImage='url("'+u+'")';foto.classList.add('aan')}};im.onerror=function(){foto.classList.remove('aan')};im.src=u;if(foto.dataset.u!==u)foto.classList.remove('aan');foto.dataset.u=u}else{foto.classList.remove('aan')}
  };
  var pre=(location.search.match(/[?&]auto=([^&]+)/)||[])[1];
  if(pre){pre=decodeURIComponent(pre.replace(/\+/g,' '));$$('#o-auto option').forEach(function(o){if(o.value===pre)of.auto.value=pre})}
  $$('input,select,textarea',of).forEach(function(e){e.addEventListener('input',teken);e.addEventListener('change',teken)});
  $('.taal',d).addEventListener('click',function(){setTimeout(teken,0)});
  teken();
  of.addEventListener('submit',function(e){
    e.preventDefault();
    if(of.website.value)return;
    var bad=false;
    ['naam','tel','mail'].forEach(function(n){var el=of.elements[n],ok=el.value.trim()&&(n!=='mail'||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()));el.classList.toggle('ongeldig',!ok);if(!ok)bad=true});
    if(!of.ok.checked)bad=true;
    $('#o-fout').hidden=!bad;
    if(bad){var f=$('.ongeldig',of);if(f)f.focus();return}
    var l=root.getAttribute('data-l');
    var txt=(l==='ar'?'طلب عرض سعر\n':'Offerteaanvraag\n')+data().map(function(r){return r[0]+': '+r[1]}).join('\n');
    if(ENDPOINT){
      fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:txt,fields:data()})}).then(function(){$('#o-klaar').hidden=false});
    }else{
      window.open('https://wa.me/'+NR2+'?text='+encodeURIComponent(txt),'_blank','noopener');
      $('#o-klaar').hidden=false;
    }
  });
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
