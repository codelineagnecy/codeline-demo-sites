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

  /* animaties: rustig, alleen een zacht opkomen */
  function toon(){document.querySelectorAll('.rv').forEach(function(e){e.style.opacity=1;e.style.transform='none'})}
  if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined'||reduce){toon();return}
  gsap.registerPlugin(ScrollTrigger);
  var hero=document.querySelector('.hero-t');
  if(hero){
    gsap.from(hero.children,{y:20,opacity:0,duration:.8,ease:'power3.out',stagger:.1,delay:.1});
    gsap.from('.roundel',{opacity:0,rotate:-9,duration:1,ease:'power3.out',delay:.2});
    gsap.from('.sticker',{opacity:0,scale:.6,rotate:-4,duration:.6,ease:'back.out(2)',delay:.9});
  }
  ScrollTrigger.batch('.rv',{start:'top 92%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:.8,ease:'power3.out',stagger:.1,overwrite:true})}});
  var pk=document.querySelector('.pagekop h1');
  if(pk)gsap.from(pk,{y:20,opacity:0,duration:.8,ease:'power3.out'});
  window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
