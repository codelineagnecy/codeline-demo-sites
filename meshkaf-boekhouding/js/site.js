(function(){
var d=document,h=d.documentElement;
// menu
var b=d.querySelector(".burger"),n=d.querySelector(".nav");
if(b&&n){b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)});}
// FAQ
var faq=d.querySelector(".faq");
if(faq){
  var qs=[].slice.call(faq.querySelectorAll(".q")),chips=[].slice.call(d.querySelectorAll(".chip")),input=d.querySelector(".search input"),empty=d.querySelector(".empty"),cat="all";
  qs.forEach(function(q){var btn=q.querySelector("button");btn.addEventListener("click",function(){var o=q.getAttribute("data-open")==="true";q.setAttribute("data-open",!o);btn.setAttribute("aria-expanded",!o)});});
  function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
  function apply(){var t=norm(input?input.value.trim():""),shown=0;
    qs.forEach(function(q){var okc=cat==="all"||q.dataset.cat===cat,okt=!t||norm(q.textContent).indexOf(t)>-1;q.hidden=!(okc&&okt);if(!q.hidden)shown++});
    if(empty)empty.hidden=shown>0}
  chips.forEach(function(c){c.addEventListener("click",function(){chips.forEach(function(x){x.setAttribute("aria-pressed","false")});c.setAttribute("aria-pressed","true");cat=c.dataset.cat;apply()})});
  if(input)input.addEventListener("input",apply);
  function fromHash(){if(!location.hash)return;var t=null;try{t=d.querySelector(location.hash)}catch(e){}if(t&&t.classList&&t.classList.contains("q")){t.hidden=false;t.setAttribute("data-open","true");t.querySelector("button").setAttribute("aria-expanded","true")}}
  fromHash();window.addEventListener("hashchange",fromHash);
}
// kalender tekent zich zodra hij in beeld komt
var cal=d.querySelector(".cal");
if(cal){if("IntersectionObserver" in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){cal.classList.add("in");o.disconnect()}},{threshold:.35}).observe(cal)}else cal.classList.add("in")}
// contactformulier: opent WhatsApp met een ingevulde tekst, verstuurt zelf niets
var f=d.querySelector("#wa-form");
if(f){f.addEventListener("submit",function(e){e.preventDefault();
  var g=function(n){var x=f.elements[n];return x?x.value.trim():""};
  var lang=h.lang==="ar"?"ar":"nl";
  var txt=lang==="ar"
   ?"مرحباً مشكاف، أنا "+(g("naam")||"")+". أرغب في استشارة بخصوص: "+g("onderwerp")+". "+g("bericht")+" (اللغة المفضلة: "+(f.elements.taal.value==="ar"?"العربية":"الهولندية")+")"
   :"Hallo Meshkaf, ik ben "+(g("naam")||"")+". Ik heb een vraag over: "+g("onderwerp")+". "+g("bericht")+" (voorkeurstaal: "+(f.elements.taal.value==="ar"?"Arabisch":"Nederlands")+")";
  window.open("https://wa.me/31634058811?text="+encodeURIComponent(txt),"_blank","noopener");
});}
})();
