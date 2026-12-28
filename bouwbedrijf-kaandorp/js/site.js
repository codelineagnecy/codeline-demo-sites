const kop=document.querySelector('.kop'),mb=document.querySelector('.menu');
mb.onclick=()=>{const o=kop.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Sluiten':'Menu'};
addEventListener('keydown',e=>{if(e.key=='Escape'&&kop.classList.contains('open')){mb.click();mb.focus()}});
const grens=()=>{const v=document.getElementById('verhaal');kop.classList.toggle('vast',v?v.getBoundingClientRect().bottom<70:scrollY>30)};addEventListener('scroll',grens,{passive:true});grens();
const f=document.querySelector('form');
if(f){const vb=document.getElementById('vb'),meld=document.getElementById('meld');
 const maak=()=>{const d=new FormData(f),k=d.get('klus'),p=(d.get('plaats')||'').trim(),w=(d.get('wens')||'').trim(),t=d.get('tijd');vb.textContent=['Hallo Joey,',`Ik wil graag een prijsopgave voor: ${k.toLowerCase()}${p?` in ${p}`:''}.`,w,t?`Gewenste start: ${t.toLowerCase()}.`:'','Kun je laten weten wanneer je kunt komen kijken?'].filter(Boolean).join('\n\n')};
 const wens=new URLSearchParams(location.search).get('klus');if(wens){const r=[...f.klus].find(i=>i.value.toLowerCase()==wens);if(r)r.checked=true}
 f.oninput=maak;f.onsubmit=e=>e.preventDefault();maak();
 document.getElementById('kopieer').onclick=async()=>{try{await navigator.clipboard.writeText(vb.textContent);meld.textContent='Gekopieerd. Plak het bericht in Instagram.'}catch{const s=getSelection(),r=document.createRange();r.selectNodeContents(vb);s.removeAllRanges();s.addRange(r);meld.textContent='De tekst is geselecteerd. Kopieer hem met Ctrl+C of Cmd+C.'}}}
