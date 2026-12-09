(function(){
  var root=document.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var kop=document.getElementById('kop');
  var loader=document.querySelector('.loader');

  function klaar(){root.classList.remove('js');if(loader)loader.style.display='none'}
  if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined'||reduce){
    klaar();
    // kop-gedrag en tellers werken ook zonder animatie
    initKop();
    document.querySelectorAll('[data-tel]').forEach(function(b){b.textContent=fmt(+b.dataset.tel)+(b.dataset.plus||'')});
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  function fmt(n){return n.toLocaleString('nl-NL')}

  function initKop(){
    var last=0;
    window.addEventListener('scroll',function(){
      var y=window.scrollY||0;
      kop.classList.toggle('vast',y>30);
      kop.classList.toggle('weg',y>last&&y>520);
      last=y;
    },{passive:true});
  }
  initKop();

  /* woorden splitsen voor scroll-onthulling */
  var verhaal=document.querySelector('[data-woorden]');
  if(verhaal){
    var woorden=verhaal.textContent.trim().split(/\s+/);
    verhaal.setAttribute('aria-label',verhaal.textContent.trim());
    verhaal.innerHTML=woorden.map(function(w){return '<span class="w" aria-hidden="true">'+w+'</span>'}).join(' ');
  }

  /* beginstanden */
  gsap.set('.loader-in span',{yPercent:110});
  gsap.set('.woord',{yPercent:115,rotate:6});
  gsap.set('.zweef',{scale:.6,opacity:0});
  gsap.set(kop,{yPercent:-120});
  gsap.set('.hero .over,.hero .lead,.hero .acties',{y:30,opacity:0});

  /* intro */
  var intro=gsap.timeline({defaults:{ease:'power4.out'}});
  intro
    .to('.loader-in span',{y:0,yPercent:0,duration:.9,stagger:.07})
    .to('.loader p',{opacity:.7,duration:.5},'-=.4')
    .to('.loader',{yPercent:-100,duration:1,ease:'power4.inOut',delay:.45})
    .add(function(){loader.style.display='none'},'>')
    .to('.woord',{yPercent:0,rotate:0,duration:1.1,stagger:.12},'-=.55')
    .to('.zweef',{scale:1,opacity:1,duration:1.1,stagger:.15,ease:'back.out(1.5)'},'-=.8')
    .to('.hero .over,.hero .lead,.hero .acties',{y:0,opacity:1,duration:.8,stagger:.1},'-=.7')
    .to(kop,{yPercent:0,duration:.8},'-=.8');

  /* hero: zweven + muis + scroll */
  document.querySelectorAll('.zweef').forEach(function(el,i){
    gsap.to(el,{y:'+=14',rotate:'+='+(i%2?2:-2),duration:3+i*.6,ease:'sine.inOut',yoyo:true,repeat:-1});
    gsap.to(el,{yPercent:-12*(i+1),ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  });
  var hero=document.querySelector('.hero');
  if(window.matchMedia('(pointer:fine)').matches){
    hero.addEventListener('pointermove',function(e){
      var r=hero.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      document.querySelectorAll('.zweef').forEach(function(el){
        var d=+el.dataset.diep||30;
        gsap.to(el,{x:px*d,duration:.9,ease:'power3.out',overwrite:'auto',
          // alleen x via muis, y blijft zweven
        });
      });
    });
  }

  /* marquees: eigen snelheid + extra bij scrollen */
  var banden=[];
  document.querySelectorAll('.band-in').forEach(function(b){
    var span=b.children[0];
    banden.push({el:b,dir:+b.dataset.richting||-1,x:0,w:function(){return span.getBoundingClientRect().width}});
  });
  var boost=0;
  ScrollTrigger.create({onUpdate:function(s){boost=gsap.utils.clamp(-30,30,s.getVelocity()/120)}});
  gsap.ticker.add(function(){
    boost*=.92;
    banden.forEach(function(b){
      var w=b.w();if(!w)return;
      b.x+=b.dir*(.8+Math.abs(boost))*(boost<0?-1:1)*1;
      b.x=gsap.utils.wrap(-w,0,b.x);
      b.el.style.transform='translate3d('+b.x+'px,0,0)';
    });
  });

  /* woord-voor-woord onthulling */
  var ws=document.querySelectorAll('.verhaal .w');
  if(ws.length){
    gsap.to(ws,{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'.verhaal',start:'top 80%',end:'bottom 45%',scrub:true}});
  }

  /* titels: letters opkomen */
  document.querySelectorAll('.beelden .groot,.volg .groot,.contact .groot').forEach(function(h){
    gsap.from(h,{yPercent:40,opacity:0,duration:1,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 88%'}});
  });

  /* tellers */
  document.querySelectorAll('[data-tel]').forEach(function(b){
    var t=+b.dataset.tel,plus=b.dataset.plus||'',o={v:0};
    ScrollTrigger.create({trigger:b,start:'top 90%',once:true,onEnter:function(){
      gsap.to(o,{v:t,duration:1.8,ease:'power2.out',onUpdate:function(){b.textContent=fmt(Math.round(o.v))+plus}});
    }});
  });

  /* horizontaal scrollen van de sfeerbeelden (desktop) */
  var mm=gsap.matchMedia();
  mm.add('(min-width: 901px)',function(){
    var spoor=document.querySelector('.spoor'),wrap=document.querySelector('.spoor-wrap');
    var afstand=function(){return Math.max(0,spoor.scrollWidth-window.innerWidth+40)};
    gsap.to(spoor,{x:function(){return -afstand()},ease:'none',scrollTrigger:{trigger:'.beelden',start:'top top',end:function(){return '+='+afstand()},pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1}});
    gsap.utils.toArray('.kaart .foto img').forEach(function(img){
      gsap.fromTo(img,{scale:1.22},{scale:1.02,ease:'none',scrollTrigger:{trigger:'.beelden',start:'top top',end:function(){return '+='+afstand()},scrub:true}});
    });
  });
  mm.add('(max-width: 900px)',function(){
    gsap.utils.toArray('.kaart').forEach(function(k){
      gsap.from(k,{y:70,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:k,start:'top 88%'}});
    });
  });

  /* magnetische knoppen */
  if(window.matchMedia('(pointer:fine)').matches){
    document.querySelectorAll('.pil').forEach(function(p){
      p.addEventListener('pointermove',function(e){
        var r=p.getBoundingClientRect();
        gsap.to(p,{x:(e.clientX-r.left-r.width/2)*.22,y:(e.clientY-r.top-r.height/2)*.35,duration:.4,ease:'power3.out'});
      });
      p.addEventListener('pointerleave',function(){gsap.to(p,{x:0,y:0,duration:.6,ease:'elastic.out(1,.5)'})});
    });
  }

  window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
