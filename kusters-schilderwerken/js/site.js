(function(){
var kop=document.getElementById('kop');
function s(){kop.classList.toggle('vast',window.scrollY>(document.body.classList.contains('home')?window.innerHeight*.5:40))}
s();window.addEventListener('scroll',s,{passive:true});
var b=document.getElementById('burger'),n=document.getElementById('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
function lum(h){var r=parseInt(h.substr(1,2),16)/255,g=parseInt(h.substr(3,2),16)/255,bl=parseInt(h.substr(5,2),16)/255;
 [r,g,bl]=[r,g,bl].map(function(v){return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*bl}
var chips=document.querySelectorAll('.chip');
var kn=document.getElementById('kn'),gk=document.getElementById('gekozen'),ok=document.getElementById('offerte-knop');
var root=document.documentElement;
chips.forEach(function(c){c.addEventListener('click',function(){
  chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');
  var col=c.dataset.c;root.style.setProperty('--kleur',col);
  root.style.setProperty('--op',lum(col)>.4?'#101010':'#ffffff');
  kn.textContent=c.dataset.n;
  if(gk){gk.hidden=false;gk.innerHTML='<i style="background:'+col+'"></i>Gekozen kleur: '+c.dataset.n}
  if(ok){ok.href='contact.html?kleur='+encodeURIComponent(c.dataset.n)+'#offerte'}
  var wa=document.getElementById('wa');if(wa){wa.href='https://wa.me/31657734678?text='+encodeURIComponent('Hallo Lars, ik wil graag een offerte voor schilderwerk. Ik denk aan de kleur '+c.dataset.n+'.')}
})});
var q=new URLSearchParams(location.search),msg=document.getElementById('f-msg');
if(msg){var t='';
  if(q.get('dienst'))t+='Ik wil graag een offerte voor: '+q.get('dienst')+'.\n';
  if(q.get('kleur'))t+='Ik denk aan de kleur '+q.get('kleur')+'.\n';
  if(t)msg.value=t}
var f=document.getElementById('offerte');
if(f){f.addEventListener('submit',function(e){e.preventDefault();
  var body='Naam: '+f.naam.value+'\nE-mail: '+f.email.value+'\n\n'+f.bericht.value;
  location.href='mailto:'+f.getAttribute('action').replace('mailto:','')+'?subject='+encodeURIComponent('Offerte aanvragen')+'&body='+encodeURIComponent(body)})}
})();
