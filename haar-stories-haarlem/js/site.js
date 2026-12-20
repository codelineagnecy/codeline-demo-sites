
(function(){
 var b=document.querySelector('.burger'),n=document.querySelector('.nav nav');
 if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
 var f=document.getElementById('req');
 if(f){f.addEventListener('submit',function(e){
  e.preventDefault();
  var d=new FormData(f),t='Hoi! Ik wil graag een afspraak maken.\nNaam: '+(d.get('naam')||'')+'\nBehandeling: '+(d.get('wat')||'')+'\nWanneer: '+(d.get('wanneer')||'')+'\n'+(d.get('opm')||'');
  var o=document.querySelector('.ok'),wa=f.dataset.wa,ig=f.dataset.ig;
  if(wa){window.open('https://wa.me/'+wa+'?text='+encodeURIComponent(t),'_blank','noopener')}
  else{
   var done=function(){o.textContent='Bericht gekopieerd. Plak het in het Instagram-gesprek dat nu opent.';window.open(ig,'_blank','noopener')};
   if(navigator.clipboard){navigator.clipboard.writeText(t).then(done,done)}else{done()}
  }
 })}
})();
