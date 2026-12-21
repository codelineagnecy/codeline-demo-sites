(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
var mem={};
function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return mem[k]!==undefined?mem[k]:d}}
function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){mem[k]=v}}
function eur(c){return '\u20AC '+(c/100).toFixed(2).replace('.',',')}
function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var ACTIE=0.2;
var MENU=[
{id:'grill',name:'Lava Grill',sub:'Met Libanees brood, salade en rijst of friet',img:'grill',opt:true,items:[
 ['g1','Halve gegrilde kip','Halve kip van de lava grill',1799],['g2','Gegrilde Kebab','Gekruid gehakt',1599],['g3','Shish Tawook','Gemarineerde kipfilet',1599],['g4','Kipvleugels','Gemarineerde kipvleugels',1399],['g5','Mano Mix Grill','Shish tawook, gegrilde kebab en kipvleugels',2199]]},
{id:'pizza',name:'Pizza',sub:'21 soorten, vanaf \u20AC 8,99. Hieronder een selectie.',img:'pizza',items:[
 ['p1','Margherita','',899],['p2','Salami','',999],['p3','Peperoni','',999],['p4','Hawaii','',1099],['p5','Tonno','',1249],['p6','Pollo','',1299],['p7','D\u00F6ner','',1299],['p8','Shoarma','',1399],['p9','Calzone','',1599],['p10','Pizza Mano','',1599]]},
{id:'kapsalon',name:'Kapsalon en d\u00F6ner box',sub:'En d\u00F6ner box met frites en salade',img:'kapsalon',items:[
 ['k1','Kapsalon D\u00F6ner Kebab','',1149],['k2','Kapsalon Kip','',1250],['k3','Kapsalon Kip D\u00F6ner','',1199],['k4','Kapsalon Shoarma','',1349],['k5','Kapsalon crispy','',1449],['k6','D\u00F6ner box kip','',1049],['k7','D\u00F6ner box kalf','',1049],['k8','D\u00F6ner box mix','',1149]]}];
var ITEMS={};MENU.forEach(function(c){c.items.forEach(function(i){ITEMS[i[0]]={id:i[0],n:i[1],d:i[2],p:i[3],cat:c}})});
/* cart */
function cart(){return ls('mg_cart',[])}function saveCart(c){ss('mg_cart',c);paint()}
function key(id,o){return id+'|'+(o||'')}
function addItem(id,o){var c=cart(),k=key(id,o),f=c.filter(function(l){return l.k===k})[0];if(f)f.q++;else c.push({k:k,id:id,o:o||'',q:1});saveCart(c)}
function chg(k,d){var c=cart();c.forEach(function(l){if(l.k===k)l.q+=d});c=c.filter(function(l){return l.q>0});saveCart(c)}
function calc(c){var sub=0,n=0;c.forEach(function(l){sub+=ITEMS[l.id].p*l.q;n+=l.q});var disc=Math.round(sub*ACTIE);return {sub:sub,disc:disc,tot:sub-disc,n:n}}
function lineHtml(l,ctl){var it=ITEMS[l.id];return '<div class="ln"><div><b>'+esc(it.n)+'</b>'+(l.o?'<small>'+esc(l.o)+'</small>':'')+'</div><div>'+eur(it.p*l.q)+'</div>'+(ctl?'<div class="q"><button type="button" data-k="'+esc(l.k)+'" data-d="-1" aria-label="Minder">\u2212</button><b>'+l.q+'</b><button type="button" data-k="'+esc(l.k)+'" data-d="1" aria-label="Meer">+</button></div>':'')+'</div>'}
function totalsHtml(t){return '<div class="row"><span>Subtotaal</span><span>'+eur(t.sub)+'</span></div><div class="row d"><span>Openingskorting 20%</span><span>\u2212 '+eur(t.disc)+'</span></div><div class="row t"><span>Totaal</span><span>'+eur(t.tot)+'</span></div>'}
function paint(){
 var c=cart(),t=calc(c);
 var cnt=$('#cnt');if(cnt)cnt.textContent=t.n;var nt=$('#navtot');if(nt)nt.textContent=t.n?eur(t.tot):'';
 var body=$('#dbody'),foot=$('#dfoot');
 if(body){body.innerHTML=c.length?c.map(function(l){return lineHtml(l,true)}).join(''):'<p class="empty">Je bestelling is nog leeg.<br>Kies iets op de menupagina.</p>'}
 if(foot){foot.innerHTML=c.length?totalsHtml(t)+'<a class="btn big" href="bestellen.html">Bestelling plaatsen</a>':'<a class="btn big" href="menu.html">Naar het menu</a>'}
 var fc=$('#floatcart');if(fc){fc.classList.toggle('on',t.n>0);$('#fc-n').textContent=t.n;$('#fc-t').textContent=eur(t.tot)}
 $$('.it').forEach(function(el){var id=el.dataset.id,q=0;c.forEach(function(l){if(l.id===id)q+=l.q});var b=$('.bdg',el);if(q){if(!b){b=document.createElement('span');b.className='bdg';$('h4',el).appendChild(b)}b.textContent='\u00D7'+q}else if(b)b.remove()});
 if($('#sum'))renderSum();
}
function toast(m){var t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},1800)}
/* drawer */
var drawer=$('#drawer'),scrim=$('#scrim');
function openD(){drawer.classList.add('open');scrim.classList.add('on');drawer.setAttribute('aria-hidden','false');$('#dclose').focus()}
function closeD(){drawer.classList.remove('open');scrim.classList.remove('on');drawer.setAttribute('aria-hidden','true')}
$('#cartbtn').addEventListener('click',openD);$('#dclose').addEventListener('click',closeD);scrim.addEventListener('click',closeD);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeD()});
drawer.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(b)chg(b.dataset.k,+b.dataset.d)});
var fcb=$('#floatcart');if(fcb)fcb.addEventListener('click',openD);
/* nav */
var bg=$('.burger'),mn=$('#menu');bg.addEventListener('click',function(){var o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
/* fly */
function fly(from){if(reduce)return;var to=$('#cartbtn').getBoundingClientRect(),f=from.getBoundingClientRect(),d=document.createElement('div');d.className='dot';d.style.left=f.left+f.width/2-8+'px';d.style.top=f.top+f.height/2-8+'px';document.body.appendChild(d);
 var a=d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+(to.left+to.width/2-f.left-f.width/2)+'px,'+(to.top+to.height/2-f.top-f.height/2)+'px) scale(.3)',opacity:.4}],{duration:650,easing:'cubic-bezier(.5,-.3,.7,.9)'});
 a.onfinish=function(){d.remove();var cb=$('#cartbtn');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}}
/* menu page */
var root=$('#menu-root');
if(root){
 root.innerHTML=MENU.map(function(c){return '<section class="mcat" id="'+c.id+'"><div class="mhead"><img src="img/'+c.img+'.jpg" alt="" loading="lazy"><div><h2>'+esc(c.name)+'</h2><p>'+esc(c.sub)+'</p></div></div><div class="items">'+c.items.map(function(i){return '<div class="it" data-id="'+i[0]+'"><div class="tx"><h4>'+esc(i[1])+'</h4>'+(i[2]?'<p>'+esc(i[2])+'</p>':'')+'</div><span class="p">'+eur(i[3])+'</span><button class="add" type="button" aria-label="Voeg '+esc(i[1])+' toe">+</button></div>'}).join('')+'</div></section>'}).join('');
 var dlg=$('#opt'),pend=null;
 root.addEventListener('click',function(e){var b=e.target.closest('.add');if(!b)return;var el=b.closest('.it'),it=ITEMS[el.dataset.id];
  if(it.cat.opt){pend={id:it.id,from:b};$('#opt-t').textContent=it.n;$('#opt-d').textContent=it.d+'. Kies rijst of friet.';if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')}
  else{addItem(it.id,'');fly(b);toast(it.n+' toegevoegd')}});
 $('#opt-x').addEventListener('click',function(){dlg.close?dlg.close():dlg.removeAttribute('open')});
 $('#optform').addEventListener('submit',function(){var o=$('input[name=o]:checked').value;if(pend){addItem(pend.id,o);fly(pend.from);toast(ITEMS[pend.id].n+' toegevoegd')}pend=null});
 var tabs=$$('#tabs a'),secs=$$('.mcat');
 function spy(){var y=window.scrollY+190,cur=secs[0];secs.forEach(function(s){if(s.offsetTop<=y)cur=s});tabs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur.id)})}
 window.addEventListener('scroll',spy,{passive:true});spy();
}
/* checkout */
function renderSum(){var c=cart(),t=calc(c);$('#sum').innerHTML='<h3>Jouw bestelling</h3>'+(c.length?c.map(function(l){return lineHtml(l,true)}).join('')+totalsHtml(t):'<p class="empty">Je bestelling is leeg.<br><a href="menu.html">Naar het menu</a></p>')}
var co=$('#co');
if(co){
 var ab=$('#addrbox');
 $$('input[name=mode]',co).forEach(function(r){r.addEventListener('change',function(){ab.hidden=$('input[name=mode]:checked',co).value!=='Bezorgen'})});
 co.addEventListener('submit',function(e){e.preventDefault();var err=$('#err'),c=cart(),v=function(n){return co.elements[n].value.trim()},mode=$('input[name=mode]:checked',co).value;
  if(!c.length){err.textContent='Je bestelling is leeg. Kies eerst iets op de menupagina.';return}
  if(!v('naam')){err.textContent='Vul je naam in.';co.elements.naam.focus();return}
  if(v('tel').replace(/\D/g,'').length<8){err.textContent='Vul een geldig telefoonnummer in.';co.elements.tel.focus();return}
  if(mode==='Bezorgen'&&!v('adres')){err.textContent='Vul je adres in voor bezorging.';co.elements.adres.focus();return}
  var t=calc(c),seq=ls('mg_seq',100)+1;ss('mg_seq',seq);
  var o={id:'MG-'+seq,ts:Date.now(),mode:mode,naam:v('naam'),tel:v('tel'),adres:mode==='Bezorgen'?v('adres'):'',drink:v('drink'),opm:v('opm'),lines:c.map(function(l){var it=ITEMS[l.id];return {n:it.n,o:l.o,q:l.q,p:it.p}}),sub:t.sub,disc:t.disc,tot:t.tot,status:'nieuw'};
  var os=ls('mg_orders',[]);os.push(o);ss('mg_orders',os);ss('mg_cart',[]);location.href='status.html?id='+encodeURIComponent(o.id)});
}
/* status */
var track=$('#track');
if(track){
 var id=new URLSearchParams(location.search).get('id');
 function stat(){var o=ls('mg_orders',[]).filter(function(x){return x.id===id})[0];
  if(!o){$('#oid').textContent='niet gevonden';$('#ost').innerHTML='Deze bestelling staat niet op dit apparaat. <a href="menu.html">Naar het menu</a>';return}
  $('#oid').textContent=o.id;$('#ost').textContent=o.mode+' voor '+o.naam+'.';
  var order=['nieuw','bezig','klaar'],ix=order.indexOf(o.status);if(ix<0)ix=2;
  $$('.st',track).forEach(function(s,i){s.classList.toggle('done',i<ix||(i===ix&&ix===2));s.classList.toggle('cur',i===ix&&ix<2)});
  $('#lfill').style.width=(ix*50)+'%';
  $('#smsg').textContent=[ 'We hebben je bestelling ontvangen.','We maken je bestelling nu.',{'Hier eten':'Klaar. Eet smakelijk!','Afhalen':'Je bestelling staat klaar om af te halen.','Bezorgen':'Je bestelling is klaar voor bezorging.'}[o.mode] ][ix];
  $('#osum').innerHTML='<h3>Overzicht</h3>'+o.lines.map(function(l){return '<div class="ln"><div><b>'+l.q+'\u00D7 '+esc(l.n)+'</b>'+(l.o?'<small>'+esc(l.o)+'</small>':'')+'</div><div>'+eur(l.p*l.q)+'</div></div>'}).join('')+totalsHtml({sub:o.sub,disc:o.disc,tot:o.tot})+(o.drink?'<p class="note">Gratis drankje: '+esc(o.drink)+'</p>':'')+(o.adres?'<p class="note">Bezorgadres: '+esc(o.adres)+'</p>':'')}
 stat();setInterval(stat,1500);window.addEventListener('storage',stat);
}
/* kitchen */
var kb=$('#kb');
if(kb){
 var last='',seen={};
 var nextLab={nieuw:'Start met maken',bezig:'Markeer als klaar',klaar:'Afronden'},nextS={nieuw:'bezig',bezig:'klaar'};
 function kitchen(){var os=ls('mg_orders',[]),s=JSON.stringify(os);if(s===last)return;last=s;
  ['nieuw','bezig','klaar'].forEach(function(st){var list=os.filter(function(o){return o.status===st}).reverse();$('#k-'+st[0]).textContent=list.length;
   $('.kcol[data-s='+st+'] .kl').innerHTML=list.length?list.map(function(o){var d=new Date(o.ts),tm=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2),isNew=!seen[o.id+st];seen[o.id+st]=1;
    return '<div class="ko'+(isNew?' new':'')+'"><h4><span>'+esc(o.id)+'</span><span>'+tm+'</span></h4><div class="m">'+esc(o.mode)+' \u00B7 '+esc(o.naam)+' \u00B7 '+esc(o.tel)+(o.adres?'<br>'+esc(o.adres):'')+'</div><ul>'+o.lines.map(function(l){return '<li>'+l.q+'\u00D7 '+esc(l.n)+(l.o?' ('+esc(l.o)+')':'')+'</li>'}).join('')+'</ul>'+(o.drink?'<div class="m">Gratis drankje: '+esc(o.drink)+'</div>':'')+(o.opm?'<div class="m">Opmerking: '+esc(o.opm)+'</div>':'')+'<button class="btn" type="button" data-o="'+esc(o.id)+'">'+nextLab[st]+'</button></div>'}).join(''):'<p class="note">Geen bestellingen.</p>'})}
 kb.addEventListener('click',function(e){var b=e.target.closest('[data-o]');if(!b)return;var os=ls('mg_orders',[]);
  os=os.map(function(o){if(o.id===b.dataset.o){if(o.status==='klaar')return null;o.status=nextS[o.status]}return o}).filter(Boolean);ss('mg_orders',os);last='';kitchen()});
 $('#wipe').addEventListener('click',function(){ss('mg_orders',[]);last='';kitchen();toast('Demo-bestellingen gewist')});
 kitchen();setInterval(kitchen,1500);window.addEventListener('storage',function(){last='';kitchen()});
}
/* countdown */
var cd=$('#cd');
if(cd){var T=new Date(cd.dataset.t).getTime(),vals={};
 function tick(){var ms=T-Date.now();if(ms<0)ms=0;var p={d:Math.floor(ms/864e5),h:Math.floor(ms%864e5/36e5),m:Math.floor(ms%36e5/6e4),s:Math.floor(ms%6e4/1e3)};
  Object.keys(p).forEach(function(k){var el=$('#cd-'+k);if(vals[k]!==p[k]){el.textContent=p[k];if(vals[k]!==undefined&&!reduce){el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick')}vals[k]=p[k]}});
  if(ms===0&&!tick.done){tick.done=1;cd.insertAdjacentHTML('afterend','<p class="big">We zijn open!</p>')}}
 tick();setInterval(tick,1000)}
/* embers */
var cv=$('#embers');
if(cv&&!reduce){var cx=cv.getContext('2d'),W=0,H=0,P=[];
 function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=[];var n=W<700?26:60;for(var i=0;i<n;i++)P.push(mk(true))}
 function mk(r){return {x:Math.random()*W,y:r?Math.random()*H:H+10,r:1+Math.random()*3,v:.3+Math.random()*1.1,ph:Math.random()*6.28,a:.3+Math.random()*.6,h:Math.random()<.5?18:40}}
 function frame(){if(!document.hidden){cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
  P.forEach(function(p,i){p.y-=p.v;p.x+=Math.sin(p.ph+=.02)*.5;if(p.y<-10)P[i]=mk(false);var g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5);g.addColorStop(0,'hsla('+p.h+',100%,60%,'+p.a+')');g.addColorStop(1,'hsla('+p.h+',100%,50%,0)');cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r*5,0,6.28);cx.fill()})}
  requestAnimationFrame(frame)}
 size();window.addEventListener('resize',size);frame()}
/* reveal */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}):null;
$$('.cat,.steps li,.it,.card,.facts li,.cd,.stk,.mhead').forEach(function(el){el.classList.add('rv');io?io.observe(el):el.classList.add('in')});
paint();
})();
