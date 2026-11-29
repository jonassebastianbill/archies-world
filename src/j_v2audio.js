// ================= audio =================
let AC=null,master,radioBus,engOsc,engGain,engFilt,noiseBuf,hissGain,station=0,song=null,stepN=0,nextT=0,songBars=0;
const STATIONS=[
  {name:'Svea FM',freq:'92,4',genre:['Lugnt i natten','Calm through the night'],bpm:70},
  {name:'Radio Svea',freq:'104,7',genre:['Eurodisco','Eurodisco'],bpm:126},
  {name:'Dansbandskanalen',freq:'89,3',genre:['Dansband','Dance band'],bpm:146},
  {name:'P-Pop',freq:'97,1',genre:['Synthpop','Synth pop'],bpm:106},
  {name:'Bandit',freq:'106,3',genre:['Rock\'n\'roll','Rock\'n\'roll'],bpm:158},
  {name:'',freq:'',genre:['',''],bpm:0},
];
const TITLE_A=[['Sommar','Summer'],['Natten','The night'],['Ljuset','The light'],['Vägen','The road'],['Dimman','The mist'],['Stjärnor','Stars'],['Vinden','The wind'],['Drömmen','The dream'],['Sjön','The lake'],['Gryningen','Dawn']];
const TITLE_B=[['över fälten','over the fields'],['vid sjön','by the lake'],['på E4:an','on the E4'],['utan slut','without end'],['som var','that was'],['i juni','in June'],['hem igen','home again'],['i backspegeln','in the mirror'],['tills gryningen','until dawn'],['i radion','on the radio']];
const ARTISTS=[['Nattljus','Vit Dimma','Mälarvind','Lena Sjöström','Kassett 94','Ödegård'],['Dr. Pixel','Nova Nord','Midnight Pulse','Laser Lena','Turbo Kids','E-Zone'],['Lasse & Kvällarna','Tvillingarna Ek','Kristinas','Bröderna Dahl','Kvintetten Vals','Sven-Görans'],['Glasögonen','Sommarlov','Lisa Ljung','Popkollo','Västkust','Nattåget'],['Rostiga Fälgar','The Hjulkapsylerna','Bensin & Blod','Lasse Läder','Svarta Saaben','Rocky Rindö']];
const STATION_SONGS=[
  [{seed:19940617,t:['Midsommarnatt på fjärden','Midsummer night on the bay'],a:'Mälarvind'},{seed:19940618,t:['Kastellets ljus','The lights of the fortress'],a:'Lena Sjöström'}],
  [{seed:126001,t:['Laser i natt','Laser tonight'],a:'Laser Lena'},{seed:126002,t:['Eurodröm 94','Eurodream 94'],a:'Nova Nord'}],
  [{seed:146001,t:['Dansa med mig i Vaxholm','Dance with me in Vaxholm'],a:'Lasse & Kvällarna'},{seed:146002,t:['Kärlek på färjan','Love on the ferry'],a:'Tvillingarna Ek'}],
  [{seed:106001,t:['Walkman-sommar','Walkman summer'],a:'Sommarlov'},{seed:106002,t:['Rosa moln','Pink clouds'],a:'Lisa Ljung'}],
  [{seed:158001,t:['Raggare på Rindö','Greasers on Rindö'],a:'Svarta Saaben'},{seed:158002,t:['Saab 99 Turbo Boogie','Saab 99 Turbo Boogie'],a:'Rostiga Fälgar'}]];
const BANDIT_DJ=[['Bandit 106,3. Vi spelar det högt, för ingen klagar längre.','Bandit 106.3. We play it loud, because nobody complains any more.'],['Vrid upp! Hela skärgården är ditt dansgolv i kväll.','Turn it up! The whole archipelago is your dance floor tonight.'],['Rock\'n\'roll dör aldrig. Det verkar vara det enda som inte gjorde det.','Rock and roll never dies. It seems to be the only thing that didn\'t.']];
const BANDIT_T=[['Full gas till Vaxholm','Full throttle to Vaxholm'],['Läderjacka','Leather jacket'],['Hon kör en Amazon','She drives an Amazon'],['Rock i hamnen','Rock in the harbour'],['Tändstift','Spark plug'],['Lördagsnatt','Saturday night'],['Raggarbil','Hot rod'],['Ingen kvar','Nobody left']];
function initAudio(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null;return}
  master=AC.createGain();master.gain.value=0.85;master.connect(AC.destination);
  radioBus=AC.createGain();radioBus.gain.value=0.34;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6500;radioBus.connect(lp);lp.connect(master);
  const len=Math.floor(AC.sampleRate*3.2),ir=AC.createBuffer(2,len,AC.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  const conv=AC.createConvolver();conv.buffer=ir;const wet=AC.createGain();wet.gain.value=0.42;radioBus.connect(conv);conv.connect(wet);wet.connect(lp);
  noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const hs=AC.createBufferSource();hs.buffer=noiseBuf;hs.loop=true;const hf=AC.createBiquadFilter();hf.type='bandpass';hf.frequency.value=5000;hf.Q.value=0.4;hissGain=AC.createGain();hissGain.gain.value=0;hs.connect(hf);hf.connect(hissGain);hissGain.connect(master);hs.start();
  engOsc=AC.createOscillator();engOsc.type='sawtooth';engOsc.frequency.value=50;engFilt=AC.createBiquadFilter();engFilt.type='lowpass';engFilt.frequency.value=380;engGain=AC.createGain();engGain.gain.value=0;engOsc.connect(engFilt);engFilt.connect(engGain);engGain.connect(master);engOsc.start();
  setInterval(scheduler,25);
}
const mtof=n=>440*Math.pow(2,(n-69)/12);
const CHORDQ={M:[0,4,7],m:[0,3,7],M7:[0,4,7,11],m7:[0,3,7,10],m9:[0,3,7,10,14],add9:[0,4,7,14],sus:[0,5,7,10]};
function newSong(){
  const st=STATIONS[station];if(!st.bpm){song=null;setRadioText();return}
  // each station has two signature songs that come back now and then, the rest are made up on the spot
  const sig=STATION_SONGS[station]&&Math.random()<0.4?STATION_SONGS[station][Math.random()<0.5?0:1]:null;
  const r=mulberry32(sig?sig.seed:(Math.random()*1e9)|0);let root,prog,scale;
  if(station===0){root=50+Math.floor(r()*6);prog=pick([[[0,'M7'],[9,'m9'],[5,'M7'],[7,'sus']],[[0,'add9'],[4,'m7'],[5,'M7'],[5,'m7']],[[9,'m9'],[5,'M7'],[0,'add9'],[7,'sus']],[[0,'M7'],[2,'m7'],[5,'M7'],[0,'add9']],[[5,'M7'],[4,'m7'],[2,'m9'],[7,'sus']],[[0,'add9'],[7,'sus'],[9,'m9'],[5,'add9']]],r);scale=[0,2,4,7,9]}
  else if(station===1){root=55+Math.floor(r()*8);prog=pick([[[0,'m'],[8,'M'],[3,'M'],[10,'M']],[[0,'m'],[5,'m'],[8,'M'],[7,'M']],[[0,'m'],[10,'M'],[8,'M'],[10,'M']],[[0,'m'],[3,'M'],[10,'M'],[5,'m']]],r);scale=[0,3,5,7,10]}
  else if(station===2){root=55+Math.floor(r()*8);prog=pick([[[0,'M'],[5,'M'],[7,'M'],[0,'M']],[[0,'M'],[9,'m'],[5,'M'],[7,'M']],[[0,'M'],[4,'m'],[5,'M'],[7,'M']],[[0,'M'],[2,'m'],[7,'M'],[0,'M']]],r);scale=[0,2,4,5,7,9,11]}
  else if(station===3){root=55+Math.floor(r()*8);prog=pick([[[9,'m'],[5,'M'],[0,'M'],[7,'M']],[[0,'M'],[7,'M'],[9,'m'],[5,'M']],[[5,'M'],[7,'M'],[0,'M'],[9,'m']],[[9,'m'],[7,'M'],[5,'M'],[7,'M']]],r);scale=[0,2,4,7,9]}
  else{root=40+Math.floor(r()*7);prog=pick([[[0,'M'],[5,'M'],[0,'M'],[7,'M']],[[0,'M'],[0,'M'],[5,'M'],[7,'M']],[[0,'M'],[10,'M'],[5,'M'],[0,'M']],[[0,'M'],[3,'M'],[5,'M'],[0,'M']],[[0,'M'],[5,'M'],[7,'M'],[5,'M']]],r);scale=[0,3,5,6,7,10]}
  const mel=[];let deg=Math.floor(r()*scale.length);const dens=[0.2,0.5,0.75,0.42,0.55][station];
  for(let i=0;i<64;i++){const ok=station===0||station===2?i%2===0:true;if(ok&&(r()<dens||(i%4===0&&r()<0.6&&station!==0))){deg=clamp(deg+Math.floor(r()*5)-2,0,scale.length*2-1);mel.push(scale[deg%scale.length]+12*Math.floor(deg/scale.length))}else mel.push(null)}
  for(let i=32;i<64;i++)if(r()<0.7)mel[i]=mel[i-32];
  song={root,prog,mel,title:sig?[sig.t,['','']]:station===4?[pick(BANDIT_T,r),['','']]:[pick(TITLE_A,r),pick(TITLE_B,r)],artist:sig?sig.a:pick(ARTISTS[station],r)};songBars=0;setRadioText();
}
function env(g,t,peak,a,dec){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec)}
function kick(t,v){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+0.13);env(g,t,v,0.003,0.26);o.connect(g);g.connect(radioBus);o.start(t);o.stop(t+0.32)}
function noiseHit(t,type,f,v,dec){const s=AC.createBufferSource();s.buffer=noiseBuf;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=AC.createGain();env(g,t,v,0.001,dec);s.connect(fl);fl.connect(g);g.connect(radioBus);s.start(t,Math.random()*0.5);s.stop(t+dec+0.05)}
function tone(t,f,dur,type,v,cut,det,att){const o=AC.createOscillator();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;const g=AC.createGain();const a=att||0.008;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,dur*0.6));g.gain.exponentialRampToValueAtTime(0.0001,t+dur+(att?dur*0.4:0));o.connect(fl);fl.connect(g);g.connect(radioBus);o.start(t);o.stop(t+dur*1.5+0.05)}
function epiano(t,f,dur,v){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),g2=AC.createGain();o.type='sine';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.001;
  const w=AC.createOscillator(),wg=AC.createGain();w.frequency.value=0.6+Math.random()*0.3;wg.gain.value=6;w.connect(wg);wg.connect(o.detune);wg.connect(o2.detune);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.012);g.gain.exponentialRampToValueAtTime(v*0.35,t+0.5);g.gain.exponentialRampToValueAtTime(0.0001,t+dur+1.2);
  g2.gain.setValueAtTime(0.0001,t);g2.gain.exponentialRampToValueAtTime(v*0.4,t+0.008);g2.gain.exponentialRampToValueAtTime(0.0001,t+0.6);
  o.connect(g);o2.connect(g2);g.connect(radioBus);g2.connect(radioBus);[o,o2,w].forEach(x=>{x.start(t);x.stop(t+dur+1.3)})}
function chordNotes(root,ch){return CHORDQ[ch[1]].map(i=>root+ch[0]+i)}
function playStep(t,spb){
  const s=stepN%16,bar=Math.floor(stepN/16)%8,ch=song.prog[bar%4],cn=chordNotes(song.root,ch),m=song.mel[stepN%64];
  if(station===0){
    if(s===0){cn.forEach((n,i)=>{tone(t,mtof(n),spb*16*0.9,'sawtooth',0.016,650,i%2?-9:9,1.4);tone(t,mtof(n),spb*16*0.9,'triangle',0.02,1200,0,1.2)});tone(t,mtof(song.root+ch[0]-24),spb*7,'sine',0.17,400)}
    if(s===10)tone(t,mtof(song.root+ch[0]-24+(bar%2?7:0)),spb*5,'sine',0.12,400);
    if(s===0||s===6||s===11){const k=s===0?[0,1,2]:s===6?[1,3]:[2];k.forEach((i,j)=>epiano(t+j*0.03,mtof(cn[i%cn.length]+12),spb*3,0.05))}
    if(m!=null)epiano(t,mtof(song.root+24+m),spb*3,0.045);
    if(s%4===2)noiseHit(t,'highpass',7000,0.018,0.06);
    if(s===4||s===12)noiseHit(t,'bandpass',900,0.03,0.25);
  }else if(station===1){
    if(s%4===0)kick(t,0.9);if(s%4===2)noiseHit(t,'highpass',8000,0.16,0.05);if(s===4||s===12)noiseHit(t,'bandpass',1600,0.35,0.14);
    if(s%2===1)tone(t,mtof(cn[0]-24+(s%4===3?12:0)),spb*0.9,'sawtooth',0.18,700);
    if(s===0||s===3||s===6||s===10)cn.forEach((n,i)=>tone(t,mtof(n),spb*1.6,'square',0.045,2400,i*6-6));
    if(m!=null)tone(t,mtof(song.root+12+m),spb*1.8,'sawtooth',0.07,3200,7);
  }else if(station===2){
    if(s===0||s===8){kick(t,0.55);tone(t,mtof(cn[0]-24+(s===8?7:0)),spb*3,'triangle',0.3,900)}
    if(s===4||s===12){noiseHit(t,'bandpass',3000,0.12,0.08);cn.forEach(n=>tone(t,mtof(n),spb*1.4,'sawtooth',0.035,1800))}
    if(m!=null){tone(t,mtof(song.root+12+m),spb*1.9,'sawtooth',0.05,2600,-8);tone(t,mtof(song.root+12+m),spb*1.9,'square',0.03,2000,8)}
  }else if(station===4){
    // Bandit: driving rock'n'roll, kick on 1 and 3, loud snare on 2 and 4, eighth-note power chords and walking bass
    if(s===0||s===8||s===7)kick(t,0.85);if(s===4||s===12){noiseHit(t,'bandpass',1400,0.42,0.18);noiseHit(t,'highpass',5000,0.12,0.12)}if(s%2===0)noiseHit(t,'highpass',8500,s%4===0?0.1:0.05,0.04);if(s===0&&bar===0)noiseHit(t,'highpass',4000,0.2,0.9);
    if(s%2===0){const pc=[0,7,12];const boog=(s%8>=4)?2:0;pc.forEach((iv,i)=>{const f=mtof(song.root+ch[0]+12+(i===1?iv+boog:iv));tone(t,f,spb*1.6,'sawtooth',0.05,1600,i*9-9);tone(t,f*1.003,spb*1.6,'square',0.03,1100)})}
    if(s%2===0){const walk=[0,4,7,9,10,9,7,4][(s/2)|0];tone(t,mtof(song.root+ch[0]-12+walk),spb*1.7,'sawtooth',0.15,520)}
    if(m!=null&&s%2===0&&bar>=2)tone(t,mtof(song.root+24+m),spb*2.2,'square',0.045,2800,12);
  }else{
    if(s===0||s===8||s===10)kick(t,0.7);if(s===4||s===12)noiseHit(t,'bandpass',1800,0.3,0.16);if(s%2===0)noiseHit(t,'highpass',9000,0.08,0.03);
    if(s%2===0)tone(t,mtof(cn[0]-12),spb*1.8,'square',0.08,500);
    tone(t,mtof(cn[s%3]+12),spb*0.8,'sawtooth',0.035,1500+800*Math.sin(stepN/20));
    if(m!=null&&s%2===0)tone(t,mtof(song.root+12+m),spb*2,'triangle',0.09,4000);
  }
  if(s===15){songBars++;if(songBars>=(station===0?16:24))newSong()}
}
// the radio only plays where there is one: in cars, buses and motorboats, on the Waxholm boats, and from shops, cafés, fuel stations and home
const RADIO_POI=/^(super|lanthandel|cafe|shop|restaurant|fuel|boatfuel|home|fika|vega)$/;let radioLvl=0,radioWhere=null,radioChk=0;
function radioHere(){{const pl=typeof partyLevel==='function'?partyLevel():0;if(pl>0.03)return {l:pl,w:'Badholmen',party:true}}if(S.ride)return {l:0.75,w:S.ride.kind==='bus'?tr('Bussen','The bus'):tr('Salongen','The saloon')};
  if(P.veh&&(P.mode==='car'||P.mode==='boat')&&!P.veh.noRadio)return {l:1,w:null};
  if(P.mode!=='foot'&&P.mode!=='swim'&&P.mode!=='skate'&&P.mode!=='bike')return {l:0,w:null};
  let best=0,w=null;for(const p of POIS){if(!RADIO_POI.test(p.kind))continue;const d=Math.hypot(p.x-P.x,p.y-P.y);const R=p.r+8;if(d>R)continue;const l=0.75*(1-sstep(p.r*0.55,R,d));if(l>best){best=l;w=p.name}}return {l:best,w}}
let partyPrev=null;
function updateRadio(dt){radioChk-=dt;if(radioChk>0||!AC)return;radioChk=0.25;const r=S.playing?radioHere():{l:0,w:null};
  // the party on Badholmen plays eurodisco; the radio goes back to where it was when you leave
  if(r.party&&partyPrev==null){partyPrev=station;if(station!==1)setStation(1)}else if(!r.party&&partyPrev!=null){const s0=partyPrev;partyPrev=null;if(station!==s0)setStation(s0)}const was=radioLvl>0.02;const wasW=radioWhere;radioLvl=r.l;radioWhere=r.w;
  radioBus.gain.setTargetAtTime(0.34*r.l,AC.currentTime,0.35);hissGain.gain.setTargetAtTime((station===0?0.006:0.002)*r.l*(STATIONS[station].bpm?1:0),AC.currentTime,0.35);
  const el=$('#radio');if(el)el.style.display=r.l>0.02?'':'none';if((r.l>0.02)!==was||wasW!==r.w)setRadioText()}
function scheduler(){if(!AC||!song||S.paused)return;if(radioLvl<0.01){nextT=0;return}const spb=60/STATIONS[station].bpm/4;if(nextT<AC.currentTime)nextT=AC.currentTime+0.05;while(nextT<AC.currentTime+0.15){playStep(nextT,spb);stepN++;nextT+=spb}}
function setStation(i){station=i;stepN=0;if(AC){nextT=AC.currentTime+0.1;hissGain.gain.setTargetAtTime((i===0?0.006:0.002)*radioLvl*(STATIONS[i].bpm?1:0),AC.currentTime,0.3)}newSong()}
function horn(){if(!AC||!P.veh||(P.veh.type!=='car'&&P.veh.type!=='boat'))return;const t=AC.currentTime;[415,523].forEach(f=>{const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(0.05,t);g.gain.setValueAtTime(0.05,t+0.35);g.gain.exponentialRampToValueAtTime(0.0001,t+0.42);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.45)})}
function blip(f,d){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.setValueAtTime(f*1.5,t+d*0.5);g.gain.setValueAtTime(0.05,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+0.02)}

// ================= text =================
const DAYS=[['Fre','Fri'],['Lör','Sat'],['Sön','Sun'],['Mån','Mon'],['Tis','Tue'],['Ons','Wed'],['Tor','Thu']];
function dateStr(){const d=17+S.day;const jul=d>30;const dd=jul?d-30:d;return `${tx(DAYS[S.day%7])} ${dd} ${jul?'jul':'jun'} 1994`}
function clockStr(){const m=Math.floor(S.time)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
const NEWS=[['VM i USA: Sverige möter Kamerun på söndag i Pasadena.','World Cup in the USA: Sweden play Cameroon on Sunday in Pasadena.'],['Värmebölja i Mälardalen, upp mot 28 grader.','Heatwave in the Mälaren valley, up to 28 degrees.'],['Tänk på älgen i skymningen, säger Vägverket.','Watch out for moose at dusk, says the road authority.'],['Folkomröstningen om EU hålls i november.','The EU referendum will be held in November.'],['Badtemperatur: Vaxholm 17 grader, Mälaren 21.','Water temperature: Vaxholm 17 degrees, Mälaren 21.'],['Allt fler köper mobiltelefon.','More and more people are buying mobile phones.'],['Sommarlovet har börjat. Glöm inte solkrämen.','Summer holidays have begun. Remember the sunscreen.'],['Jordgubbarna är tidiga i år, rapporterar odlarna.','The strawberries are early this year, growers report.']];
const DJ=[['Det här är en automatisk sändning från {st}.','This is an automated broadcast from {st}.'],['Hej till alla som lyssnar. Om någon lyssnar.','Hello to everyone listening. If anyone is listening.'],['Klockan är {t}. Vi fortsätter med mer musik.','The time is {t}. More music coming up.'],['Sjörapporten: sydvästlig vind 4 meter per sekund, god sikt i Stockholms skärgård.','Shipping forecast: south-westerly wind 4 metres per second, good visibility in the Stockholm archipelago.'],['Ring in era önskningar. Linjerna är öppna.','Call in your requests. The lines are open.']];
function setRadioText(){
  const st=STATIONS[station];const el=$('#r-st'),tick=$('#r-tick');
  const pre=radioWhere?radioWhere+' · ':'';
  if(!st.bpm){el.textContent=pre+tr('Radio av','Radio off');tick.textContent=tr('Tryck R för att byta kanal.','Press R to change station.');return}
  el.textContent=`${pre}${st.freq} ${st.name} · ${tx(st.genre)}`;
  if(song){const title=`${tx(song.title[0])} ${tx(song.title[1])}`.trim();const dj=tx(station===4&&Math.random()<0.6?pick(BANDIT_DJ,Math.random):pick(DJ,Math.random)).replace('{st}',st.name).replace('{t}',clockStr());tick.textContent=`♪ ${tr('Nu','Now')}: "${title}" ${tr('med','by')} ${song.artist}  ·  ${dj}  ·  ${tr('Nyheter','News')}: ${tx(pick(NEWS,Math.random))}  ·  `;tick.style.animation='none';void tick.offsetWidth;tick.style.animation=''}
}

// ================= UI =================
function toast(title,body,col){const el=document.createElement('div');el.className='toast tt';if(col)el.style.borderLeftColor=col;el.innerHTML='<b></b><span></span>';el.querySelector('b').textContent=title;el.querySelector('span').textContent=body||'';const box=$('#toasts');box.appendChild(el);while(box.children.length>4)box.firstChild.remove();setTimeout(()=>el.classList.add('gone'),5600);setTimeout(()=>el.remove(),6300)}
let menuOpen=null;
function openMenu(cfg){menuOpen=cfg;const m=$('#menu');m.innerHTML='';const hd=document.createElement('div');hd.className='hd';hd.innerHTML='<span></span><span></span>';hd.children[0].textContent=cfg.page;hd.children[1].textContent=clockStr();m.appendChild(hd);
  const h=document.createElement('h2');h.textContent=cfg.title;m.appendChild(h);
  for(const line of cfg.lines||[]){const p=document.createElement('p');if(line.sub)p.className='sub';p.textContent=line.t||line;m.appendChild(p)}
  if(cfg.keys){const t=document.createElement('table');t.className='keys';for(const r of cfg.keys){const tr2=document.createElement('tr');if(r.length===1){tr2.className='h';const td=document.createElement('td');td.colSpan=2;td.textContent=r[0];tr2.appendChild(td)}else for(let i=0;i<2;i++){const td=document.createElement('td');if(!i)td.className='k';td.textContent=r[i];tr2.appendChild(td)}t.appendChild(tr2)}m.appendChild(t)}
  cfg.opts.forEach(o=>{if(o._w)return;const f=o.f;o._w=1;o.f=()=>{const m0=S.money;f();if(S.money<m0-0.001&&typeof giveFor==='function')giveFor(o.t)}});
  cfg.opts.forEach((o,i)=>{const b=document.createElement('button');b.id='mopt'+i;b.innerHTML=`<span class="n">${i<9?i+1:i===9?0:''}</span><span></span>`;b.lastChild.textContent=o.t;if(o.dis)b.disabled=true;b.onclick=()=>{if(!o.dis)o.f()};m.appendChild(b)});
  const b=document.createElement('button');b.id='mclose';b.innerHTML='<span class="n">Esc</span><span></span>';b.lastChild.textContent=tr('Lämna','Leave');b.onclick=closeMenu;m.appendChild(b);
  if(cfg.opts.length){const hn=document.createElement('p');hn.className='sub mhint';hn.textContent=tr('↑ ↓ välj · E köp/välj · Esc lämna','↑ ↓ pick · E buy/choose · Esc leave');m.appendChild(hn)}
  m.hidden=false;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  menuBtns().forEach((b,j)=>{b.onpointerenter=()=>menuSel(j,true)});
  const keep=menuSelT===cfg.title;menuSelT=cfg.title;menuSel(keep?Math.min(menuSelI,menuBtns().length-1):0,true)}
let menuSelI=0,menuSelT='';
function menuBtns(){return [...$('#menu').querySelectorAll('button:not([disabled])')]}
function menuSel(i,noWrap){const bs=menuBtns();if(!bs.length)return;i=noWrap?Math.max(0,Math.min(bs.length-1,i)):(i+bs.length)%bs.length;menuSelI=i;bs.forEach((b,j)=>b.classList.toggle('sel',j===i));const m=$('#menu'),b=bs[i];if(b.offsetTop<m.scrollTop)m.scrollTop=b.offsetTop-8;else if(b.offsetTop+b.offsetHeight>m.scrollTop+m.clientHeight)m.scrollTop=b.offsetTop+b.offsetHeight-m.clientHeight+8}
function menuKey(e){const c=e.code;
  if(c==='ArrowUp'||c==='KeyW'||c==='ArrowDown'||c==='KeyS'){e.preventDefault();const d=(c==='ArrowUp'||c==='KeyW')?-1:1;const m=$('#menu');if(!menuOpen.opts.length){m.scrollTop+=d*60;return true}menuSel(menuSelI+d);return true}
  if(c==='KeyE'||c==='Enter'||c==='NumpadEnter'||c==='Space'){e.preventDefault();if(!e.repeat){const b=menuBtns()[menuSelI];if(b)b.click()}return true}
  return false}
function closeMenu(){menuOpen=null;menuSelT='';$('#menu').hidden=true;if(document.activeElement)document.activeElement.blur()}
const fmtKr=v=>Math.round(v)+' kr';
function fmtMin(abs){const d=Math.floor(abs/1440),m=Math.floor(abs%1440);return (d>S.day?tx(DAYS[d%7])+' ':'')+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function fmtDur(m){return m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`}
const absTime=()=>S.time+S.day*1440;

