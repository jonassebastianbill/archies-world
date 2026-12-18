// ================= loading screen (v61) =================
// Runs before anything heavy: the start card is already painted, this script fills in its texts,
// downloads three.js and the game code with a real byte count, runs them, and keeps the bar moving
// through the map download and the world build. The game reports its own steps through LZL.
(function(){'use strict';
const SIZES=__LZ_SIZES__;// bytes of each file after unpacking, written by build.sh
const VER='__LZ_VER__';
const $=s=>document.querySelector(s);
const lang=()=>{try{if(typeof LANG!=='undefined')return LANG}catch(e){}try{const l=localStorage.getItem('lazy-lang');if(l==='sv'||l==='en')return l}catch(e){}return 'en'};
const T=(sv,en)=>lang()==='sv'?sv:en;
const card=$('#start .card'),box=$('#ldr'),bar=$('#ldr-bar'),fill=$('#ldr-bar i'),txt=$('#ldr-txt'),pct=$('#ldr-pct'),sub=$('#ldr-sub'),quip=$('#ldr-quip'),tag=$('#ldr-tag'),lm=$('#loadmsg');
const t0=performance.now();
let P=0,shown=0,label='',bytes=null,done=false,failed=false,lastMove=performance.now(),gameRan=false;
// texts on the start card before the game code has arrived
function applyTexts(){const L=lang();document.documentElement.lang=L;
  if(!gameRan){document.querySelectorAll('[data-sv]').forEach(el=>{el.textContent=el.dataset[L]});
    const sv=$('#lang-sv'),en=$('#lang-en');if(sv)sv.classList.toggle('on',L==='sv');if(en)en.classList.toggle('on',L==='en');
    const d=$('#start-date');if(d)d.textContent=T('Fre 17 jun 1994','Fri 17 Jun 1994')}
  render()}
function pickLang(l){if(gameRan)return;try{localStorage.setItem('lazy-lang',l)}catch(e){}applyTexts()}
$('#lang-sv')&&$('#lang-sv').addEventListener('click',()=>pickLang('sv'));
$('#lang-en')&&$('#lang-en').addEventListener('click',()=>pickLang('en'));
const QUIPS=[['Värmer upp TV:n …','Warming up the telly …'],['Spolar tillbaka kassetten med en penna …','Rewinding the tape with a pencil …'],['Pumpar däcken på Volvon …','Pumping up the Volvo\'s tyres …'],['Ställer in Svea FM …','Tuning in Svea FM …'],['Ringer upp modemet … piiip krrr …','Dialling up the modem … beeep krrr …'],['Letar efter tändstickor till bastun …','Looking for matches for the sauna …'],['Räknar burkar i dikena …','Counting cans in the ditches …'],['Tvättar fönstren på Waxholmsbåten …','Washing the Waxholm boat\'s windows …'],['Lasse letar efter sina tofflor …','Lasse is looking for his slippers …'],['Sopar bryggan …','Sweeping the jetty …']];
let qi=Math.floor(Math.random()*QUIPS.length);
const SPIN='|/-\\';
function mb(n){return (n/1048576).toFixed(1).replace('.',lang()==='sv'?',':'.')}
let lastP=-1,doneLang=null;
function render(){
  const now=performance.now(),secs=Math.floor((now-t0)/1000);
  if(!done&&!failed){shown+=(P-shown)*0.35;if(P-shown<0.002)shown=P}else if(done)shown=1;
  const p=Math.max(0,Math.min(100,Math.floor(shown*100)));
  if(p!==lastP){lastP=p;fill.style.width=p+'%';bar.setAttribute('aria-valuenow',p);pct.textContent=p+'%'}
  if(failed){tag.textContent=T('FEL','ERROR');return}
  if(done){const k=lang();if(doneLang!==k){doneLang=k;tag.textContent=T('KLART','READY');txt.textContent=T('Klart! Skärgården väntar.','Ready! The archipelago is waiting.');sub.textContent='';quip.textContent=''}
    const go=$('#go'),t=(go&&go.textContent||T('Spela!','Play!'))+' ▶';if(playB.textContent!==t)playB.textContent=t;return}
  doneLang=null;tag.textContent=T('LADDAR','LOADING')+' '+SPIN[Math.floor(now/150)%4];
  txt.textContent=label||T('Laddar spelet …','Loading the game …');
  const slow=now-lastMove>12000;
  sub.textContent=(bytes?mb(bytes[0])+' / '+mb(bytes[1])+' MB · ':'')+secs+' s';
  quip.textContent=slow?T('Långsam uppkoppling? Det laddar fortfarande, vänta lite.','Slow connection? Still loading, hang on.'):T(QUIPS[qi][0],QUIPS[qi][1]);
}
setInterval(()=>{if(!done&&!failed&&performance.now()-t0>1500&&Math.random()<0.06)qi=(qi+1)%QUIPS.length},250);
function tick(){render();
  // the game takes over the label once it runs; the Play button only shows once the world is built
  const go=$('#go');const ready=gameRan&&go&&!go.disabled;
  if(gameRan){if(ready&&!done){done=true;box.classList.add('ok')}else if(!ready&&done){done=false;box.classList.remove('ok');P=Math.min(P,0.75);shown=P}
    if(!done&&lm&&lm.textContent)label=lm.textContent}
  // only touch the DOM when something changes: rewriting the button every frame swallowed clicks
  if(card.classList.contains('loading')===done)card.classList.toggle('loading',!done);if(playB.hidden===done)playB.hidden=!done;if(pct.hidden!==done)pct.hidden=done;if(lm&&lm.hidden===done)lm.hidden=!done;
  requestAnimationFrame(tick)}
// a Play button right in the loading box, so nobody has to scroll down to find the real one
const playB=document.createElement('button');playB.className='btn go';playB.id='ldr-play';playB.hidden=true;pct.after(playB);
playB.onclick=()=>{const go=$('#go'),inp=$('#pl47name');if(inp&&!inp.value.trim()){inp.scrollIntoView({block:'center',behavior:'smooth'});inp.focus();return}if(go&&!go.disabled)go.click()};
function fail(msg){failed=true;box.classList.add('bad');txt.textContent=msg;sub.textContent='';quip.textContent='';
  const b=document.createElement('button');b.className='lbtn';b.textContent=T('Försök igen','Try again');b.onclick=()=>location.reload();txt.after(b);render()}
// public hooks for the game: set(fraction, label), and fetch with a byte count mapped onto a slice of the bar
const LZL=window.LZL={
  set(p,l){if(p!=null&&p>P){P=Math.min(1,p);lastMove=performance.now()}if(l)label=l},
  async fetch(url,a,b,l){const r=await fetch(url);if(!r.ok)throw new Error('HTTP '+r.status+' '+url);
    const size=SIZES[url.split('?')[0]]||+r.headers.get('content-length')||0;
    if(!r.body||!size){const buf=await r.arrayBuffer();LZL.set(b);return buf}
    const rd=r.body.getReader(),parts=[];let got=0;if(l)label=l;
    for(;;){const {done:d,value}=await rd.read();if(d)break;parts.push(value);got+=value.length;bytes=[got,size];LZL.set(a+(b-a)*Math.min(1,got/size))}
    bytes=null;const out=new Uint8Array(got);let o=0;for(const v of parts){out.set(v,o);o+=v.length}return out.buffer},
  fail
};
window.addEventListener('error',e=>{if(!gameRan)fail(T('Något gick fel: ','Something went wrong: ')+(e.message||e))});
applyTexts();requestAnimationFrame(tick);
// download three.js and the game code side by side, with one combined byte count
(async()=>{try{
  const files=[['three.min.js',''],['game.js','?v='+VER]];const got=files.map(()=>0);const total=files.reduce((s,f)=>s+(SIZES[f[0]]||1),0);
  label=T('Hämtar spelet …','Downloading the game …');
  const texts=await Promise.all(files.map(async([f,q],i)=>{const r=await fetch(f+q);if(!r.ok)throw new Error('HTTP '+r.status+' '+f);
    if(!r.body){const t=await r.text();got[i]=SIZES[f]||1;return t}
    const rd=r.body.getReader(),parts=[];for(;;){const {done:d,value}=await rd.read();if(d)break;parts.push(value);got[i]+=value.length;const g=got.reduce((s,x)=>s+x,0);bytes=[g,total];LZL.set(0.4*Math.min(1,g/total))}
    return new TextDecoder().decode(await new Blob(parts).arrayBuffer())}));
  bytes=null;LZL.set(0.42,T('Startar motorn …','Starting the engine …'));
  await new Promise(r=>setTimeout(r,30));
  const run=(code,src)=>{const s=document.createElement('script');s.text=code+'\n//# sourceURL='+src;document.body.appendChild(s)};
  run(texts[0],'three.min.js');
  if(typeof THREE==='undefined'){// inline code refused here: load the files the plain way instead
    await new Promise((ok,no)=>{const s=document.createElement('script');s.src='three.min.js';s.onload=ok;s.onerror=()=>no(new Error('three.min.js'));document.body.appendChild(s)})}
  run(texts[1],'game.js');
  if(window.__LZ_RAN)gameRan=true;
  else if(!failed){await new Promise((ok,no)=>{const s=document.createElement('script');s.src='game.js?v='+VER;s.onload=ok;s.onerror=()=>no(new Error('game.js'));document.body.appendChild(s)});if(window.__LZ_RAN)gameRan=true}
}catch(e){console.error(e);fail(T('Kunde inte ladda spelet: ','Could not load the game: ')+e.message)}})();
})();
