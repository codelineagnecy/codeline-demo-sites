(function(){
  var root=document.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var kop=document.getElementById('kop');
  var burger=document.getElementById('burger'),nav=document.getElementById('nav');

  /* kop: vast + verbergen bij omlaag scrollen */
  (function(){
    var last=0;
    window.addEventListener('scroll',function(){
      var y=window.scrollY||0;
      kop.classList.toggle('vast',y>30);
      kop.classList.toggle('weg',y>last+4&&y>520&&!(nav&&nav.classList.contains('open')));
      if(y<last-4)kop.classList.remove('weg');
      last=y;
    },{passive:true});
  })();

  /* mobiel menu */
  if(burger&&nav){
    function zet(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open?'true':'false');document.body.style.overflow=open?'hidden':''}
    burger.addEventListener('click',function(){zet(!nav.classList.contains('open'))});
    nav.addEventListener('click',function(e){if(e.target.tagName==='A')zet(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')zet(false)});
    window.addEventListener('resize',function(){if(window.innerWidth>960)zet(false)});
  }

  /* menukaart: filter + scrollspy */
  var vega=document.getElementById('vega');
  if(vega){
    var items=document.querySelectorAll('.item'),secties=document.querySelectorAll('[data-sectie]'),leeg=document.getElementById('leeg');
    vega.addEventListener('change',function(){
      var aan=vega.checked,zichtbaar=0;
      items.forEach(function(it){var v=it.dataset.v==='1';var verberg=aan&&!v;it.classList.toggle('verberg',verberg);if(!verberg)zichtbaar++});
      secties.forEach(function(s){s.classList.toggle('leegcat',!s.querySelector('.item:not(.verberg)'))});
      if(leeg)leeg.hidden=zichtbaar>0;
    });
    var links=document.querySelectorAll('.cats nav a');
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('act',a.dataset.cat===e.target.id)})}
        });
      },{rootMargin:'-30% 0px -60% 0px'});
      secties.forEach(function(s){io.observe(s)});
    }
  }

  /* print-knop */
  var pr=document.getElementById('print');
  if(pr)pr.addEventListener('click',function(){window.print()});

  /* animaties */
  function toon(){document.querySelectorAll('.rv').forEach(function(e){e.style.opacity=1;e.style.transform='none'})}
  if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined'||reduce){toon();return}
  gsap.registerPlugin(ScrollTrigger);

  /* hero-intro */
  var hero=document.querySelector('.hero');
  if(hero){
    gsap.set('.wd',{yPercent:115,rotate:4});
    gsap.set('.hero .over,.hero .lead,.hero .acties',{y:26,opacity:0});
    gsap.set('.roundel',{scale:.7,rotate:-8,opacity:0,transformOrigin:'50% 50%'});
    gsap.set('.tag',{scale:0,rotate:-20,opacity:0});
    gsap.set(kop,{yPercent:-120});
    var tl=gsap.timeline({defaults:{ease:'power4.out'},delay:.15});
    tl.to('.hero .over',{y:0,opacity:1,duration:.7})
      .to('.wd',{yPercent:0,rotate:0,duration:1.1,stagger:.13},'-=.4')
      .to('.roundel',{scale:1,rotate:0,opacity:1,duration:1.2,ease:'back.out(1.4)'},'-=.9')
      .to('.tag',{scale:1,rotate:-7,opacity:1,duration:.8,ease:'back.out(2.2)'},'-=.3')
      .to('.hero .lead,.hero .acties',{y:0,opacity:1,duration:.8,stagger:.12},'-=.7')
      .to(kop,{yPercent:0,duration:.8},'-=.9');
    gsap.to('.roundel',{y:-10,duration:3.2,ease:'sine.inOut',yoyo:true,repeat:-1,delay:1.5});
    gsap.to('.hero-r',{yPercent:-10,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
  }

  /* bokeh: lichtjes volgen de muis licht */
  if(hero&&window.matchMedia('(pointer:fine)').matches){
    var spots=hero.querySelectorAll('.bokeh i');
    hero.addEventListener('pointermove',function(e){
      var r=hero.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      spots.forEach(function(s,i){gsap.to(s,{x:px*(20+i*8)*(i%2?-1:1),duration:1.2,ease:'power3.out',overwrite:'auto'})});
    });
  }

  /* marquee */
  var band=document.querySelector('.band-in');
  if(band){
    var w=0,x=0,boost=0;
    ScrollTrigger.create({onUpdate:function(s){boost=gsap.utils.clamp(-25,25,s.getVelocity()/140)}});
    gsap.ticker.add(function(){
      w=band.children[0].getBoundingClientRect().width;if(!w)return;
      boost*=.92;x-=(.7+Math.abs(boost));
      x=gsap.utils.wrap(-w,0,x);band.style.transform='translate3d('+x+'px,0,0)';
    });
  }

  /* onthullen bij scrollen */
  ScrollTrigger.batch('.rv',{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.1,overwrite:true})}});

  /* pagina-titels op subpagina's */
  var pk=document.querySelector('.pagekop .titel');
  if(pk){gsap.from(pk,{yPercent:40,opacity:0,duration:1.1,ease:'power4.out',delay:.1})}

  /* QR-kaart: lichte zwaai */
  var qk=document.querySelector('.qrblok .qr-kaart');
  if(qk){gsap.fromTo(qk,{rotate:-9,y:50},{rotate:-2.5,y:0,ease:'none',scrollTrigger:{trigger:qk,start:'top 95%',end:'top 45%',scrub:true}})}

  /* menu-items komen in beeld */
  document.querySelectorAll('.cat').forEach(function(c){
    gsap.from(c.querySelectorAll('header,.item'),{y:26,opacity:0,duration:.7,ease:'power3.out',stagger:.06,scrollTrigger:{trigger:c,start:'top 85%',once:true}});
  });

  window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
