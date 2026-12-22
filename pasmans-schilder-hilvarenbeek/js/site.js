(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

// nav
var b=$(".burger"),n=$(".nav");
if(b&&n){b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)})}

// roller wipe: speel de animatie een keer per sessie
try{if(sessionStorage.getItem("ps_wipe")){document.documentElement.classList.add("nowipe")}else if($(".wall")){sessionStorage.setItem("ps_wipe","1")}}catch(e){}

// gallery: filter + lightbox
var gal=$(".gal");
if(gal){
  var items=$$(".gi",gal),cur=0,vis=[];
  var lb=$(".lb"),lbImg=$("img",lb),lbCap=$("figcaption",lb),last=null;
  function visible(){return items.filter(function(i){return !i.hidden})}
  function show(i){vis=visible();cur=(i+vis.length)%vis.length;var it=vis[cur];lbImg.src=it.dataset.src;lbImg.alt=it.dataset.alt;lbCap.textContent=it.dataset.alt}
  function open(it){last=it;lb.classList.add("on");lb.setAttribute("aria-hidden","false");show(visible().indexOf(it));$(".x",lb).focus();document.body.style.overflow="hidden"}
  function close(){lb.classList.remove("on");lb.setAttribute("aria-hidden","true");document.body.style.overflow="";if(last)last.focus()}
  items.forEach(function(it){it.addEventListener("click",function(){open(it)})});
  $(".x",lb).addEventListener("click",close);$(".p",lb).addEventListener("click",function(){show(cur-1)});$(".n",lb).addEventListener("click",function(){show(cur+1)});
  lb.addEventListener("click",function(e){if(e.target===lb)close()});
  document.addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
  $$(".fchip").forEach(function(c){c.addEventListener("click",function(){
    $$(".fchip").forEach(function(x){x.setAttribute("aria-pressed",x===c)});
    var f=c.dataset.f;items.forEach(function(it){it.hidden=!(f==="all"||it.dataset.t.indexOf(f)>-1)});
    $("#count").textContent=visible().length+" foto's";
  })});
}

// colour studio
var st=$(".stage");
if(st){
  var COL=[["Gebroken wit","#f6f3ea"],["Crème","#ece5d0"],["Zand","#d8c7a3"],["Roze klei","#dcb4a8"],["Salie","#a9b39a"],["Mos","#6f7655"],["Taupe","#9a8c7b"],["Leisteen","#5d6469"],["Terracotta","#b4694c"],["Antraciet","#33353a"]];
  var state={wall:1,door:5,frame:0};
  var label={wall:"Gevel",door:"Voordeur",frame:"Kozijnen"};
  function apply(){
    $$("[data-role]",st).forEach(function(e){e.style.fill=COL[state[e.dataset.role]][1]});
    $$("[data-strokerole]",st).forEach(function(e){e.style.stroke=COL[state[e.dataset.strokerole]][1]});
    $("#pickwall").textContent=COL[state.wall][0];$("#pickdoor").textContent=COL[state.door][0];$("#pickframe").textContent=COL[state.frame][0];
    $("#summary").textContent="Gevel: "+COL[state.wall][0]+", voordeur: "+COL[state.door][0]+", kozijnen: "+COL[state.frame][0]+".";
    var q="?g="+encodeURIComponent(COL[state.wall][0])+"&d="+encodeURIComponent(COL[state.door][0])+"&k="+encodeURIComponent(COL[state.frame][0]);
    $("#tocontact").href="contact.html"+q+"#form";
  }
  ["wall","door","frame"].forEach(function(r){
    var box=$("#sw-"+r);
    COL.forEach(function(c,i){
      var bt=document.createElement("button");bt.type="button";bt.style.background=c[1];bt.setAttribute("aria-label",label[r]+": "+c[0]);bt.setAttribute("aria-pressed",state[r]===i);
      bt.addEventListener("click",function(){state[r]=i;$$("button",box).forEach(function(x,j){x.setAttribute("aria-pressed",j===i)});apply()});
      box.appendChild(bt);
    });
  });
  var sheen=$("#sheen");sheen.addEventListener("change",function(){$("#gloss",st).style.opacity=sheen.checked?1:0});
  apply();
}

// contact form -> mailto (geen server, dus de mail opent in het eigen mailprogramma)
var f=$("#form");
if(f){
  var p=new URLSearchParams(location.search);
  if(p.get("g")){$("#msg").value="Hallo Pasmans,\n\nIk heb in de kleurenstudio gespeeld en deze combinatie leuk gevonden:\n- Gevel: "+p.get("g")+"\n- Voordeur: "+p.get("d")+"\n- Kozijnen: "+p.get("k")+"\n\nKunnen jullie hier meer over vertellen?\n"}
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var naam=$("#naam").value.trim(),tel=$("#tel").value.trim(),msg=$("#msg").value.trim();
    var body=msg+"\n\nMet vriendelijke groet,\n"+naam+(tel?"\nTelefoon: "+tel:"");
    location.href="mailto:info@pasmansschilderenstucadoorswerken.nl?subject="+encodeURIComponent("Vraag via de website")+"&body="+encodeURIComponent(body);
  });
}
})();
