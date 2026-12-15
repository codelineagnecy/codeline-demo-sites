(function(){
var D=window.LEILAK,T=D.T,lang='nl';
try{lang=localStorage.getItem('leilak-lang')||'nl'}catch(e){}
var cart={};try{cart=JSON.parse(localStorage.getItem('leilak-cart')||'{}')}catch(e){}
function save(){try{localStorage.setItem('leilak-cart',JSON.stringify(cart))}catch(e){}}
function fmt(n){return '€ '+n.toFixed(2).replace('.',',')}
var html=document.documentElement;
function tr(k){return T[k]?T[k][lang==='ar'?1:0]:k}
function applyLang(){
  html.lang=lang;html.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(function(e){var k=e.getAttribute('data-t');if(T[k])e.textContent=tr(k)});
  document.querySelectorAll('[data-ph]').forEach(function(e){e.placeholder=tr(e.getAttribute('data-ph'))});
  document.querySelectorAll('[data-ak]').forEach(function(e){var a=D.A[e.getAttribute('data-ak')];if(a)e.textContent=a[lang==='ar'?1:0]});
  document.querySelectorAll('[data-ta]').forEach(function(e){e.setAttribute('aria-label',tr(e.getAttribute('data-ta')))});
  render();
}
document.getElementById('taal').addEventListener('click',function(){lang=lang==='ar'?'nl':'ar';try{localStorage.setItem('leilak-lang',lang)}catch(e){}applyLang()});
/* filter */
var fbtn=document.querySelectorAll('.filters button');
fbtn.forEach(function(b){b.addEventListener('click',function(){
  fbtn.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
  F=b.dataset.f;flt()
})});
var F='all',zq=document.getElementById('zoek');
function flt(){
  var q=(zq.value||'').trim().toLowerCase(),n=0;
  document.querySelectorAll('.prod').forEach(function(p){
    var ok=(F==='all'||p.dataset.cat===F)&&(!q||p.dataset.search.indexOf(q)>-1);
    p.classList.toggle('weg',!ok);if(ok)n++});
  document.getElementById('geen').hidden=n>0
}
if(zq)zq.addEventListener('input',flt);
document.querySelectorAll('.merken button').forEach(function(b){b.addEventListener('click',function(){
  zq.value=b.dataset.q;F='all';fbtn.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f==='all'?'true':'false')});flt();
  document.getElementById('shop').scrollIntoView()
})});
/* mand */
var lade=document.getElementById('lade'),sl=document.getElementById('sluier'),mb=document.getElementById('mandje');
var lastFocus=null;
function open(){lastFocus=document.activeElement;lade.hidden=false;sl.hidden=false;mb.setAttribute('aria-expanded','true');document.getElementById('lade-x').focus()}
function close(){lade.hidden=true;sl.hidden=true;mb.setAttribute('aria-expanded','false');if(lastFocus)lastFocus.focus()}
mb.addEventListener('click',open);document.getElementById('lade-x').addEventListener('click',close);sl.addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lade.hidden)close()});
var info=D.INFO;
function count(){var n=0;for(var k in cart)n+=cart[k];return n}
function render(){
  var rg=document.getElementById('regels'),leeg=document.getElementById('leeg'),onder=document.getElementById('onder');
  document.getElementById('aantal').textContent=count();
  rg.innerHTML='';var tot=0;
  Object.keys(cart).forEach(function(id){
    var it=info[id];if(!it||!cart[id])return;
    tot+=it.price*cart[id];
    var li=document.createElement('li');li.className='regel';
    li.innerHTML='<div><b></b><div class="sub"></div></div><div class="aant"><button type="button" data-d="-1"></button><span></span><button type="button" data-d="1"></button></div>';
    li.querySelector('b').textContent=it.name;
    li.querySelector('.sub').textContent=tr('size')+' · '+fmt(it.price);
    var bs=li.querySelectorAll('button');bs[0].textContent='−';bs[1].textContent='+';
    bs[0].setAttribute('aria-label',tr('less')+': '+it.name);bs[1].setAttribute('aria-label',tr('more')+': '+it.name);
    li.querySelector('span').textContent=cart[id];
    bs[0].onclick=function(){chg(id,-1)};bs[1].onclick=function(){chg(id,1)};
    rg.appendChild(li)
  });
  var n=count();leeg.hidden=n>0;onder.hidden=n===0;
  document.getElementById('totaal').textContent=fmt(tot);
  buildLink()
}
function chg(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();render()}
function buildLink(){
  var lines=[],ar=lang==='ar';
  Object.keys(cart).forEach(function(id){var it=info[id];if(it)lines.push('- '+cart[id]+'x '+it.name+' ('+(ar?'3 مل':'3 ml')+')')});
  var ful=document.querySelector('input[name=ful]:checked'),pick=!ful||ful.value==='pick';
  var nm=(document.getElementById('klant').value||'').trim();
  var msg=ar?('مرحباً ليلك، أريد أن أطلب:\n'+lines.join('\n')+'\n\n'+(pick?'الاستلام من البازار':'أريد الشحن')+(nm?'\nالاسم: '+nm:'')+'\nمن فضلك أكدوا السعر والتوصيل.')
            :('Hallo Leilak, ik wil graag bestellen:\n'+lines.join('\n')+'\n\n'+(pick?'Ik haal het af op De Bazaar.':'Graag laten verzenden.')+(nm?'\nNaam: '+nm:'')+'\nKunnen jullie de prijs en levering bevestigen?');
  document.getElementById('bestel').href='https://wa.me/'+D.WA+'?text='+encodeURIComponent(msg)
}
document.querySelectorAll('input[name=ful]').forEach(function(r){r.addEventListener('change',buildLink)});
document.getElementById('klant').addEventListener('input',buildLink);
document.querySelectorAll('.voeg').forEach(function(b){b.addEventListener('click',function(){
  var id=b.closest('.prod').dataset.id;chg(id,1);
  b.classList.add('ok');b.textContent=tr('added');
  setTimeout(function(){b.classList.remove('ok');b.textContent=tr('add')},1400)
})});
var cf=document.getElementById('cf');
if(cf){
  var cn=document.getElementById('cf-naam'),co=document.getElementById('cf-onderwerp'),cb=document.getElementById('cf-bericht'),cs=document.getElementById('cf-send');
  var cfLink=function(){
    var ar=lang==='ar',n=(cn.value||'').trim(),m=(cb.value||'').trim(),top=co.options[co.selectedIndex].textContent;
    var msg=(ar?'مرحباً ليلك،\n':'Hallo Leilak,\n')+top+(m?'\n'+m:'')+(n?'\n'+(ar?'الاسم: ':'Naam: ')+n:'');
    cs.href='https://wa.me/'+D.WA+'?text='+encodeURIComponent(msg)
  };
  [cn,co,cb].forEach(function(e){e.addEventListener('input',cfLink);e.addEventListener('change',cfLink)});
  document.getElementById('taal').addEventListener('click',function(){setTimeout(cfLink,0)});
  cfLink();
}
applyLang();
})();
