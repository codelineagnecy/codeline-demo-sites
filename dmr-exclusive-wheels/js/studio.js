/* DMR Exclusive · Velgen Studio · conceptsite door CodeLine Agency */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var PX=1.95,PXMM=0.1535,GY=34;
var f1=function(x){return Math.round(x*10)/10};

/* ---------- data ---------- */
var BODIES={
 hatch:{n:'Hatchback',R:50,pm:.1587,w:[185,590],tw:205,min:16,max:20,sill:268,x0:84,x1:722,
  d:'M84 268 L82 230 C80 200 86 170 98 148 L100 146 L174 70 C180 62 190 60 204 60 L360 58 C380 58 392 62 404 72 L478 138 C488 146 500 148 514 150 L664 168 C696 172 716 184 722 206 L722 242 C722 256 718 264 708 268 Z',
  glass:['M112 144 L176 76 C180 70 188 68 198 68 L316 66 L316 142 Z','M328 66 L372 66 C384 66 392 70 400 78 L462 142 L328 142 Z'],
  seam:'M322 68 L322 266 M464 144 L472 266 M194 146 L190 266',hdl:[[380,156],[250,156]],
  mir:'M452 132 L476 130 C480 130 482 134 480 138 L458 142 Z',
  head:'M664 170 C690 174 710 184 716 200 L678 196 Z',tail:'M82 196 L92 168 L94 198 Z',
  belt:'M110 146 L466 144 L664 170'},
 sedan:{n:'Sedan',R:46,pm:.1415,w:[190,586],tw:225,min:16,max:21,sill:266,x0:52,x1:722,
  d:'M52 266 L50 214 C50 196 56 188 70 186 L70 160 C74 152 84 150 98 150 L170 148 C190 146 204 134 224 114 C236 102 250 94 268 92 L400 90 C424 90 440 96 454 108 L500 150 C510 154 520 156 534 158 L660 170 C700 174 718 186 722 214 L722 252 C722 262 718 266 708 266 Z',
  glass:['M176 150 C200 134 216 114 238 102 C248 97 256 95 268 95 L328 94 L328 150 Z','M340 94 L400 93 C420 93 434 98 446 108 L488 150 L340 150 Z'],
  seam:'M334 96 L334 264 M490 152 L498 264 M200 150 L196 264',hdl:[[392,160],[262,160]],
  mir:'M446 146 L470 144 C474 144 476 148 474 152 L452 154 Z',
  head:'M676 172 C700 176 716 186 720 204 L686 198 Z',tail:'M52 196 L66 188 L68 206 L52 210 Z',
  belt:'M176 152 L500 152 L660 172'},
 suv:{n:'SUV',R:50,pm:.1316,w:[185,560],tw:255,min:18,max:22,sill:264,x0:62,x1:700,
  d:'M62 264 L58 214 C56 190 58 150 66 128 L82 82 C86 72 96 66 110 66 L400 64 C428 64 440 66 452 78 L520 138 C530 146 542 150 556 152 L660 164 C684 168 698 180 700 204 L700 244 C700 258 696 264 686 264 Z',
  glass:['M88 146 L96 88 C100 80 106 76 114 76 L318 74 L318 146 Z','M330 74 L408 73 C424 73 436 78 444 88 L496 146 L330 146 Z'],
  seam:'M324 76 L324 262 M498 148 L506 262 M196 150 L192 262',hdl:[[392,160],[262,160]],
  mir:'M494 138 L518 136 C522 136 524 140 522 144 L500 148 Z',
  head:'M660 166 C682 170 696 182 698 198 L668 194 Z',tail:'M60 186 L70 160 L72 190 Z',
  belt:'M88 148 L498 148 L660 166'},
 coupe:{n:'Coupé',R:48,pm:.146,w:[195,589],tw:245,min:16,max:21,sill:268,x0:66,x1:718,
  d:'M66 268 L62 226 C60 208 68 198 84 194 L150 160 C170 158 220 108 280 102 L380 100 C410 100 428 108 444 122 L506 156 C520 162 536 166 560 168 L650 182 C690 188 712 200 718 224 L718 256 C718 264 714 268 704 268 Z',
  glass:['M196 158 C230 124 262 106 290 104 L380 102 C404 102 420 108 434 120 L480 158 Z'],
  seam:'M340 104 L340 264 M482 158 L488 264',hdl:[[396,176]],
  mir:'M440 140 L462 140 C466 140 466 144 464 147 L446 150 Z',
  head:'M654 186 C684 192 706 202 714 214 L672 206 Z',tail:'M68 214 L84 200 L86 214 Z',
  belt:'M150 162 L520 160 L650 184'}
};
var BCOL=[['Zwart glans','#14161a'],['Wit','#e8e8e4'],['Zilver','#a7abb1'],['Nardo grijs','#7a7d82'],['Rood','#b0141f'],['Blauw','#1d3b6b'],['Groen','#1f4d3a'],['Oranje','#d9642b']];
var WCOL=[
 ['Zwart glans','#141416','#2a2a2e',.28],['Mat zwart','#222324','#323336',.05],['Gunmetal','#5b5f66','#7b8088',.2],
 ['Antraciet gepolijst','#3b3e44','#d5d8dd',.3],['Zilver','#c3c7cd','#e6e8eb',.35],['Wit','#e9e8e3','#fafaf7',.2],['Brons','#8a6a44','#a98456',.22],['Goud','#b2913f','#d2b266',.3]];
var STY=[['five','5-Spaak'],['multi','10-Spaak'],['turbine','Turbine'],['mesh','Mesh'],['split','Twin-Spaak'],['conc','Concave']];
var DROP=[[0,'Standaard'],[30,'−30 mm'],[50,'−50 mm'],[90,'−90 mm']];

/* ---------- wheel ---------- */
function spokes(st,r,fc,hi){
  var s='',i,a,k=function(x){return f1(x*r)};
  var rot=function(deg,inner){return '<g transform="rotate('+f1(deg)+')">'+inner+'</g>'};
  var sw=f1(.012*r),fill=' fill="'+fc+'" stroke="'+hi+'" stroke-width="'+sw+'"';
  if(st==='five'){
    var d='M'+k(.16)+' '+k(-.075)+' L'+k(.9)+' '+k(-.2)+' Q'+k(.97)+' 0 '+k(.9)+' '+k(.2)+' L'+k(.16)+' '+k(.075)+' Z';
    for(i=0;i<5;i++)s+=rot(i*72,'<path d="'+d+'"'+fill+'/>');
  }else if(st==='multi'){
    var d2='M'+k(.18)+' '+k(-.04)+' L'+k(.92)+' '+k(-.078)+' L'+k(.92)+' '+k(.078)+' L'+k(.18)+' '+k(.04)+' Z';
    for(i=0;i<10;i++)s+=rot(i*36,'<path d="'+d2+'"'+fill+'/>');
  }else if(st==='split'){
    var d3='M'+k(.18)+' '+k(-.035)+' L'+k(.93)+' '+k(-.085)+' L'+k(.93)+' '+k(.085)+' L'+k(.18)+' '+k(.035)+' Z';
    for(i=0;i<5;i++){s+=rot(i*72-9,'<path d="'+d3+'"'+fill+'/>')+rot(i*72+9,'<path d="'+d3+'"'+fill+'/>')}
  }else if(st==='turbine'){
    var d4='M'+k(.14)+' 0 C'+k(.42)+' '+k(-.2)+' '+k(.68)+' '+k(.08)+' '+k(.93)+' '+k(-.03);
    for(i=0;i<12;i++)s+=rot(i*30,'<path d="'+d4+'" fill="none" stroke="'+fc+'" stroke-width="'+k(.092)+'" stroke-linecap="round"/>');
  }else if(st==='mesh'){
    for(i=0;i<14;i++){a=i*Math.PI*2/14;
      s+='<line x1="'+k(.2*Math.cos(a))+'" y1="'+k(.2*Math.sin(a))+'" x2="'+k(.93*Math.cos(a+.3))+'" y2="'+k(.93*Math.sin(a+.3))+'" stroke="'+fc+'" stroke-width="'+k(.045)+'" stroke-linecap="round"/>';
      s+='<line x1="'+k(.2*Math.cos(a))+'" y1="'+k(.2*Math.sin(a))+'" x2="'+k(.93*Math.cos(a-.3))+'" y2="'+k(.93*Math.sin(a-.3))+'" stroke="'+fc+'" stroke-width="'+k(.045)+'" stroke-linecap="round"/>';
    }
    s+='<circle r="'+k(.56)+'" fill="none" stroke="'+fc+'" stroke-width="'+k(.035)+'"/>';
  }else{
    var d5='M'+k(.14)+' '+k(-.1)+' L'+k(.92)+' '+k(-.19)+' Q'+k(.98)+' 0 '+k(.92)+' '+k(.19)+' L'+k(.14)+' '+k(.1)+' Z';
    for(i=0;i<6;i++)s+=rot(i*60,'<path d="'+d5+'"'+fill+'/><line x1="'+k(.3)+'" y1="0" x2="'+k(.88)+'" y2="0" stroke="rgba(0,0,0,.38)" stroke-width="'+k(.022)+'" stroke-linecap="round"/>');
  }
  return s;
}
function wheel(r,st,col,R){
  var fc=col[1],lip=col[2],hi='rgba(255,255,255,'+col[3]+')',o='';
  if(R){
    o+='<circle r="'+R+'" fill="#0c0c0e"/><circle r="'+f1(R-1.2)+'" fill="none" stroke="#1d1d21" stroke-width="1.2"/>';
    o+='<circle r="'+f1(r+(R-r)*.55)+'" fill="none" stroke="#141417" stroke-width="'+f1((R-r)*.5)+'" opacity=".8"/>';
    o+='<circle r="'+f1(r+1.4)+'" fill="none" stroke="#2c2c31" stroke-width="1"/>';
  }
  o+='<circle r="'+f1(r)+'" fill="#060607"/>';
  o+='<circle r="'+f1(r*.62)+'" fill="#33343a" stroke="#1c1d21" stroke-width="'+f1(r*.035)+'"/>';
  o+='<circle r="'+f1(r*.47)+'" fill="none" stroke="#25262b" stroke-width="'+f1(r*.04)+'"/>';
  var rad=r*.64,a1=-1.15,a2=-.3;
  o+='<path d="M'+f1(rad*Math.cos(a1))+' '+f1(rad*Math.sin(a1))+' A'+f1(rad)+' '+f1(rad)+' 0 0 1 '+f1(rad*Math.cos(a2))+' '+f1(rad*Math.sin(a2))+'" fill="none" stroke="#b3121c" stroke-width="'+f1(r*.13)+'" stroke-linecap="round"/>';
  o+='<g class="spin">'+spokes(st,r,fc,hi);
  o+='<circle r="'+f1(r*.2)+'" fill="'+fc+'" stroke="'+hi+'" stroke-width="'+f1(r*.012)+'"/>';
  for(var i=0;i<5;i++){var a=i*Math.PI*2/5-Math.PI/2;o+='<circle cx="'+f1(r*.135*Math.cos(a))+'" cy="'+f1(r*.135*Math.sin(a))+'" r="'+f1(r*.022)+'" fill="#c9cbd0"/>'}
  o+='<circle r="'+f1(r*.075)+'" fill="#0b0b0c" stroke="'+lip+'" stroke-width="'+f1(r*.01)+'"/><circle r="'+f1(r*.028)+'" fill="#e5202e"/></g>';
  o+='<circle r="'+f1(r*.965)+'" fill="none" stroke="'+lip+'" stroke-width="'+f1(r*.07)+'"/>';
  o+='<circle r="'+f1(r*.93)+'" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="'+f1(r*.012)+'"/>';
  return o;
}

/* ---------- scenes ---------- */
function defs(p,B){
  var arches=B.w.map(function(x){return '<circle cx="'+x+'" cy="'+(290-B.R)+'" r="'+(B.R+10)+'" fill="#000"/>'}).join('');
  return '<defs>'+
   '<linearGradient id="'+p+'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17171c"/><stop offset="1" stop-color="#0a0a0c"/></linearGradient>'+
   '<radialGradient id="'+p+'spot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e5202e" stop-opacity=".30"/><stop offset="1" stop-color="#e5202e" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="'+p+'floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1b20"/><stop offset="1" stop-color="#0a0a0c"/></linearGradient>'+
   '<linearGradient id="'+p+'gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".38" stop-color="#fff" stop-opacity=".02"/><stop offset=".72" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>'+
   '<linearGradient id="'+p+'gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3946"/><stop offset=".5" stop-color="#0d131a"/><stop offset="1" stop-color="#05080b"/></linearGradient>'+
   '<mask id="'+p+'m" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="340"><rect width="800" height="340" fill="#fff"/>'+arches+'</mask>'+
   '<clipPath id="'+p+'ca"><rect x="0" y="0" width="800" height="'+(B.sill+6)+'"/></clipPath>'+
  '</defs>';
}
function bg(p){
  return '<rect width="800" height="400" fill="url(#'+p+'bg)"/><ellipse cx="400" cy="300" rx="420" ry="150" fill="url(#'+p+'spot)"/>'+
   '<rect y="324" width="800" height="76" fill="url(#'+p+'floor)"/><rect y="323.5" width="800" height="1" fill="#fff" opacity=".1"/>';
}
function wm(left){return '<text x="'+(left?12:788)+'" y="'+(left?391:352)+'" text-anchor="'+(left?'start':'end')+'" font-family="Inter,Arial,sans-serif" font-size="11" letter-spacing="1.5" fill="#fff" opacity=".4">DMR EXCLUSIVE · VELGEN STUDIO</text>'}

function car(p,key,bc,st,wc,inch,drop,withBg){
  var B=BODIES[key],r=f1(inch*12.7*B.pm),dy=f1(drop*B.pm),cy=290-B.R,c=bc[1],o='';
  o+=defs(p,B);
  if(withBg!==false)o+=bg(p);
  o+='<g transform="translate(0 '+GY+')">';
  o+='<ellipse cx="400" cy="291" rx="360" ry="9" fill="#000" opacity=".6"/>';
  o+='<g transform="translate(0 '+dy+')"><g clip-path="url(#'+p+'ca)"><rect x="'+(B.w[0]-20)+'" y="'+(B.sill-30)+'" width="'+(B.w[1]-B.w[0]+40)+'" height="34" fill="#030304"/>'+
     B.w.map(function(x){return '<circle cx="'+x+'" cy="'+cy+'" r="'+(B.R+10)+'" fill="#050507"/>'}).join('')+'</g></g>';
  B.w.forEach(function(x){o+='<g transform="translate('+x+' '+cy+')">'+wheel(r,st,wc,B.R)+'</g>'});
  o+='<g transform="translate(0 '+dy+')"><g mask="url(#'+p+'m)">';
  o+='<path d="'+B.d+'" fill="'+c+'"/>';
  o+='<path d="'+B.d+'" fill="url(#'+p+'gl)"/>';
  o+='<path d="'+B.belt+'" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.4"/>';
  B.glass.forEach(function(g){o+='<path d="'+g+'" fill="url(#'+p+'gs)"/>'});
  o+='<path d="'+B.seam+'" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="1.2"/>';
  B.hdl.forEach(function(h){o+='<rect x="'+h[0]+'" y="'+h[1]+'" width="26" height="5" rx="2.5" fill="#000" fill-opacity=".35"/>'});
  o+='<path d="'+B.mir+'" fill="'+c+'" stroke="#000" stroke-opacity=".35"/>';
  o+='<path d="'+B.head+'" fill="#fff3cf"/><path d="'+B.tail+'" fill="#d1121f"/>';
  o+='<path d="M'+(B.x0+4)+' '+(B.sill-9)+' L'+(B.x1-4)+' '+(B.sill-9)+' L'+(B.x1-6)+' '+B.sill+' L'+(B.x0+2)+' '+B.sill+' Z" fill="#000" fill-opacity=".38"/>';
  o+='</g></g></g>';
  o+=wm();
  return o;
}

/* ---------- helpers ---------- */
function mk(tag,cls,attrs){var e=document.createElement(tag);if(cls)e.className=cls;for(var k in attrs||{})e.setAttribute(k,attrs[k]);return e}
function chip(label,pressed,extra){var b=mk('button','chip',{type:'button','aria-pressed':pressed?'true':'false'});b.textContent=label;if(extra)for(var k in extra)b.setAttribute(k,extra[k]);return b}
function sw(col,label,pressed){var b=mk('button','sw',{type:'button','aria-pressed':pressed?'true':'false','aria-label':label,title:label});b.style.background=col;return b}
function tireInfo(key,inch){
  var B=BODIES[key],r=inch*12.7*B.pm,sidewall=(B.R-r)/B.pm,pr=Math.round(sidewall/B.tw*100/5)*5;
  return B.tw+'/'+pr+' R'+inch;
}

/* ---------- studio ---------- */
function studio(root){
  var full=root.getAttribute('data-mode')==='full';
  var stage=$('.stage-svg',root),S={zoom:false,mode:'car',body:'coupe',bc:3,st:'five',wc:3,inch:20,drop:0,spin:false,pr:48,sx:1,pos:[{x:0,y:0},{x:0,y:0}],photo:null,ix:0,iy:0,iw:800,ih:400};
  var uid='s'+Math.random().toString(36).slice(2,5)+'_';

  function fill(sel,items,fn){var c=$(sel,root);if(!c)return null;c.innerHTML='';items.forEach(function(it,i){c.appendChild(fn(it,i))});return c}
  fill('[data-k=body]',Object.keys(BODIES),function(k){var b=chip(BODIES[k].n,k===S.body);b.dataset.v=k;b.addEventListener('click',function(){S.body=k;clampInch();draw()});return b});
  fill('[data-k=bc]',BCOL,function(c,i){var b=sw(c[1],c[0],i===S.bc);b.dataset.v=i;b.addEventListener('click',function(){S.bc=i;draw()});return b});
  fill('[data-k=wc]',WCOL,function(c,i){var b=sw(c[1],c[0],i===S.wc);b.style.background='linear-gradient(135deg,'+c[1]+' 0 58%,'+c[2]+' 58% 100%)';b.dataset.v=i;b.addEventListener('click',function(){S.wc=i;draw()});return b});
  fill('[data-k=st]',STY,function(s){var b=mk('button','stijl',{type:'button','aria-pressed':s[0]===S.st?'true':'false','aria-label':s[1]});b.dataset.v=s[0];b.innerHTML='<svg viewBox="-46 -46 92 92" aria-hidden="true"></svg><span>'+s[1]+'</span>';b.addEventListener('click',function(){S.st=s[0];draw()});return b});
  fill('[data-k=drop]',DROP,function(d){var b=chip(d[1],d[0]===S.drop);b.dataset.v=d[0];b.addEventListener('click',function(){S.drop=d[0];draw()});return b});

  var inch=$('[data-k=inch]',root);
  function clampInch(){var B=BODIES[S.body];if(inch){inch.min=B.min;inch.max=B.max}S.inch=Math.min(B.max,Math.max(B.min,S.inch))}
  if(inch)inch.addEventListener('input',function(){S.inch=+inch.value;draw()});
  clampInch();

  var zoomB=$('[data-k=zoom]',root);
  if(zoomB)zoomB.addEventListener('click',function(){S.zoom=!S.zoom;draw()});
  var spinB=$('[data-k=spin]',root);
  if(spinB)spinB.addEventListener('click',function(){S.spin=!S.spin;draw()});
  var rs=$('[data-k=reset]',root);
  if(rs)rs.addEventListener('click',function(){S.body='coupe';S.bc=3;S.st='five';S.wc=3;S.inch=20;S.drop=0;S.spin=false;S.zoom=false;clampInch();draw()});

  /* foto-modus */
  var pr=$('[data-k=pr]',root),sxI=$('[data-k=sx]',root),file=$('[data-k=file]',root),tabs=$$('[data-tab]',root);
  function setMode(m){
    S.mode=m;
    tabs.forEach(function(t){t.setAttribute('aria-selected',t.dataset.tab===m?'true':'false')});
    $$('[data-for]',root).forEach(function(e){var f=e.dataset.for;e.hidden=!(f==='both'||f===m)});
    draw();
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){setMode(t.dataset.tab)})});
  function useImage(im,preset){
    var m=1600,sc=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');
    c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    var s2=Math.min(800/c.width,400/c.height);
    S.iw=c.width*s2;S.ih=c.height*s2;S.ix=(800-S.iw)/2;S.iy=(400-S.ih)/2;
    try{S.photo=c.toDataURL('image/jpeg',.9)}catch(e){S.photo=im.src}
    if(preset){S.pr=Math.round(preset.r*S.iw);S.sx=preset.sx;S.pos=preset.p.map(function(q){return {x:S.ix+q[0]*S.iw,y:S.iy+q[1]*S.ih}})}
    else{S.pr=Math.round(S.ih*.14);S.sx=1;S.pos=[{x:S.ix+S.iw*.27,y:S.iy+S.ih*.68},{x:S.ix+S.iw*.74,y:S.iy+S.ih*.68}]}
    if(pr)pr.value=S.pr;
    if(sxI)sxI.value=Math.round(S.sx*100);
    var h=$('[data-k=hint]',root);if(h)h.hidden=false;
    draw();
  }
  if(file)file.addEventListener('change',function(){
    var f=file.files&&file.files[0];if(!f)return;
    var fr=new FileReader();
    fr.onload=function(){var im=new Image();im.onload=function(){useImage(im,null)};im.src=fr.result};
    fr.readAsDataURL(f);
  });
  var demo=$('[data-k=demo]',root);
  if(demo)demo.addEventListener('click',function(){
    var im=new Image();
    im.onload=function(){useImage(im,{r:31.5/565,sx:.97,p:[[.208,.5972],[.7938,.6077]]})};
    im.src=demo.getAttribute('data-src');
  });
  if(pr)pr.addEventListener('input',function(){S.pr=+pr.value;draw()});
  if(sxI)sxI.addEventListener('input',function(){S.sx=sxI.value/100;draw()});

  /* slepen */
  var drag=null;
  function pt(e){var m=stage.getScreenCTM().inverse(),p=stage.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m)}
  stage.addEventListener('pointerdown',function(e){
    var g=e.target.closest&&e.target.closest('.pw');if(!g||S.mode!=='photo')return;
    var i=+g.dataset.i,p=pt(e);drag={i:i,dx:S.pos[i].x-p.x,dy:S.pos[i].y-p.y};
    try{stage.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();
  });
  stage.addEventListener('pointermove',function(e){
    if(!drag)return;var p=pt(e);S.pos[drag.i]={x:p.x+drag.dx,y:p.y+drag.dy};
    var g=$('.pw[data-i="'+drag.i+'"]',stage);if(g)g.setAttribute('transform','translate('+f1(S.pos[drag.i].x)+' '+f1(S.pos[drag.i].y)+') scale('+S.sx+' 1)');
  });
  var up=function(){drag=null};
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  stage.addEventListener('wheel',function(e){
    if(S.mode!=='photo'||!e.target.closest||!e.target.closest('.pw'))return;
    e.preventDefault();S.pr=Math.max(20,Math.min(160,S.pr+(e.deltaY<0?2:-2)));if(pr)pr.value=S.pr;draw();
  },{passive:false});

  /* download */
  var dl=$('[data-k=dl]',root);
  if(dl)dl.addEventListener('click',function(){
    var svg=stage.cloneNode(true);$$('.guide',svg).forEach(function(n){n.parentNode.removeChild(n)});
    svg.setAttribute('xmlns',NS);svg.setAttribute('width','1600');svg.setAttribute('height','800');svg.removeAttribute('class');
    var url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    var im=new Image();
    im.onload=function(){
      var c=document.createElement('canvas');c.width=1600;c.height=800;c.getContext('2d').drawImage(im,0,0,1600,800);
      c.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='dmr-velgen-preview.png';document.body.appendChild(a);a.click();document.body.removeChild(a)},'image/png');
    };
    im.src=url;
  });

  var cur=[0,28,800,336],raf=0;
  function setVB(t){
    cancelAnimationFrame(raf);
    var from=cur.slice(),t0=null,dur=380;
    var same=from.every(function(v,i){return Math.abs(v-t[i])<.5});
    if(same){stage.setAttribute('viewBox',t.join(' '));cur=t.slice();return}
    function step(ts){
      if(t0===null)t0=ts;var k=Math.min(1,(ts-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      cur=from.map(function(v,i){return v+(t[i]-v)*e});
      stage.setAttribute('viewBox',cur.map(f1).join(' '));
      if(k<1)raf=requestAnimationFrame(step);else cur=t.slice();
    }
    raf=requestAnimationFrame(step);
  }
  function spec(){
    var w=WCOL[S.wc][0],sty=STY.filter(function(s){return s[0]===S.st})[0][1];
    if(S.mode==='photo')return {t:'Eigen foto · '+sty+' · '+w,msg:'Ik heb in de Velgen Studio op een foto van mijn eigen auto gekeken naar '+sty+' velgen in '+w+'.'};
    var dr=DROP.filter(function(d){return d[0]===S.drop})[0][1];
    return {t:BODIES[S.body].n+' · '+S.inch+'″ · '+sty+' · '+w,
      msg:'Ik heb in de Velgen Studio gekeken naar '+S.inch+' inch '+sty+' velgen in '+w+' op een '+BODIES[S.body].n+' ('+BCOL[S.bc][0]+'), hoogte: '+dr+'. Indicatieve bandmaat: '+tireInfo(S.body,S.inch)+'. Kunnen jullie me een prijs en advies geven?'};
  }

  function draw(){
    var wc=WCOL[S.wc],o='',sp=spec();
    if(S.mode==='car'){
      o=car(uid,S.body,BCOL[S.bc],S.st,wc,S.inch,S.drop,true);
    }else{
      o='<defs><linearGradient id="'+uid+'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17171c"/><stop offset="1" stop-color="#0a0a0c"/></linearGradient></defs>';
      o+='<rect width="800" height="400" fill="url(#'+uid+'bg)"/>';
      if(S.photo){
        o+='<image href="'+S.photo+'" x="'+f1(S.ix)+'" y="'+f1(S.iy)+'" width="'+f1(S.iw)+'" height="'+f1(S.ih)+'"/>';
        S.pos.forEach(function(p,i){
          o+='<g class="pw" data-i="'+i+'" transform="translate('+f1(p.x)+' '+f1(p.y)+') scale('+S.sx+' 1)" style="cursor:grab"><circle class="soft" r="'+(S.pr+3)+'" fill="rgba(0,0,0,.35)"/>'+wheel(S.pr,S.st,wc,0)+'<circle class="guide" r="'+(S.pr+6)+'" fill="none" stroke="#e5202e" stroke-width="1.5" stroke-dasharray="4 4"/></g>';
        });
        o+=wm(true);
      }else{
        o+='<g font-family="Inter,Arial,sans-serif" text-anchor="middle"><circle cx="400" cy="170" r="46" fill="none" stroke="#e5202e" stroke-width="1.5" stroke-dasharray="5 5"/><text x="400" y="176" font-size="30" fill="#e5202e">+</text><text x="400" y="252" font-size="18" fill="#f4f4f5">Upload een zijaanzicht-foto van je auto</text><text x="400" y="278" font-size="13" fill="#9a9aa3">Daarna sleep je de velgen op de juiste plek, of probeer de voorbeeldfoto</text></g>';
      }
    }
    stage.innerHTML=o;
    stage.classList.toggle('draait',S.spin);
    var tvb=S.mode==='car'?[0,28,800,336]:[0,0,800,400];
    if(S.mode==='car'&&S.zoom){var Bz=BODIES[S.body];tvb=[Bz.w[1]-125,Bz.w[0]*0+(290-Bz.R+GY)-70,250,125]}
    setVB(tvb);
    if(zoomB)zoomB.setAttribute('aria-pressed',S.zoom?'true':'false');
    /* ui */
    $$('[data-k=body] .chip',root).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===S.body?'true':'false')});
    $$('[data-k=bc] .sw',root).forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.v===S.bc?'true':'false')});
    $$('[data-k=wc] .sw',root).forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.v===S.wc?'true':'false')});
    $$('[data-k=st] .stijl',root).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===S.st?'true':'false');
      var sv=$('svg',b),sty=b.dataset.v;sv.innerHTML=wheel(34,sty,wc,0)});
    $$('[data-k=drop] .chip',root).forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.v===S.drop?'true':'false')});
    if(inch)inch.value=S.inch;
    var iv=$('[data-k=inch-v]',root);if(iv)iv.textContent=S.inch+'″';
    var bm=$('[data-k=band]',root);if(bm)bm.textContent=tireInfo(S.body,S.inch);
    var wn=$('[data-k=wc-n]',root);if(wn)wn.textContent=wc[0];
    var bn=$('[data-k=bc-n]',root);if(bn)bn.textContent=BCOL[S.bc][0];
    var sn=$('[data-k=spec]',root);if(sn)sn.textContent=sp.t;
    if(spinB)spinB.setAttribute('aria-pressed',S.spin?'true':'false');
    $$('[data-k=ask]',root).forEach(function(a){a.href='contact.html?bericht='+encodeURIComponent(sp.msg)});
  }
  if(full)setMode('car');else draw();
}

/* ---------- hero ---------- */
function hero(el){
  var combos=[['five',3],['turbine',0],['mesh',4],['conc',7],['split',2],['multi',6]];
  var i=0,tag=$('#hero-spec');
  function show(){
    var c=combos[i%combos.length],w=WCOL[c[1]],sty=STY.filter(function(s){return s[0]===c[0]})[0][1];
    el.innerHTML=car('h_','suv',BCOL[i%2?0:3],c[0],w,21,i%3===2?30:0,true);
    el.classList.add('draait');
    if(tag)tag.textContent='21″ · '+sty+' · '+w[0];
    i++;
  }
  show();
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce)setInterval(show,4200);
}

document.addEventListener('DOMContentLoaded',function(){
  $$('.studio').forEach(studio);
  var h=$('#hero-stage');if(h)hero(h);
});
})();
