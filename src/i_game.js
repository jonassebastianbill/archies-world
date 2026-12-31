
// ================= interactions =================
function poiLabel(p){switch(p.kind){case 'super':case 'lanthandel':case 'shop':case 'cafe':case 'systemet':return tr(`Gå in på ${p.name}`,`Go into ${p.name}`);case 'fuel':return tr(`Mackens pumpar (${p.brand})`,`The ${p.brand} pumps`);case 'bus':return tr(`Busshållplats ${p.name}`,`Bus stop ${p.name}`);
  case 'pier':return tr(`Brygga ${p.name}: vänta på båten`,`${p.name} jetty: wait for the boat`);case 'church':return tr(`Gå in i ${p.name}`,`Go into ${p.name}`);case 'badbar':return tr('Gå in i baren på Badholmen','Go into the bar on Badholmen');case 'chinese':return tr('Gå in på Gyllene Draken','Go into the Golden Dragon');case 'rifle':return RIFLE.sheds[p.shed]&&RIFLE.sheds[p.shed].taken?tr('Titta in i boden igen','Look in the shed again'):tr('Dörren till boden står på glänt','The shed door is ajar');case 'home':return p.big?tr('Gå in i stora huset (sov)','Go into the big house (sleep)'):tr('Gå in hemma (sov till morgonen)','Go inside at home (sleep till morning)');case 'restaurant':return tr('Gå in på Hamnkrogen','Go into Hamnkrogen');case 'boatfuel':return tr('Båtmacken: tanka båten','Boat fuel jetty: fill up the boat');case 'fika':return tr('Ta en fika i lusthuset','Have a fika in the gazebo');case 'vega':return tr('Gå in i stugan på Vega (fika, brasa)','Go into the cottage at Vega (fika, fire)');case 'sauna':return tr('Gå in i bastun','Go into the sauna');case 'treasure':return tr('Öppna den gamla kistan','Open the old chest');case 'sub':return tr('Klättra ner genom luckan','Climb down the hatch');case 'booth':return EGG.ringing?tr('Svara i telefonen','Answer the phone'):tr('Telefonkiosken','The phone box')}return p.name}
function interactPOI(p){if(extraPOIMenu(p))return;if((p.kind==='shop'||p.kind==='cafe')&&shopMenu(p))return;
  if(p.kind==='super'){const pantOK=true;openMenu({page:`LAZY-TEXT 210 · ${p.brand.toUpperCase()}`,title:p.name.toUpperCase(),lines:[{t:tr('Dörrarna glider upp. Lysrören surrar, kylarna är fulla och kassorna står öppna. Pantautomaten vid entrén blinkar grönt: 1 kr per burk.','The doors slide open. The strip lights hum, the fridges are full and the tills are open. The can machine by the entrance blinks green: 1 kr per can.'),sub:1}],opts:[
      {t:tr(`Panta ${S.pant} burkar (+${S.pant} kr)`,`Return ${S.pant} cans (+${S.pant} kr)`),dis:S.pant<1,f:()=>{S.money+=S.pant;S.recycled+=S.pant;const all=CANS.length;toast(tr('Pant','Can return'),tr(`Automaten skriver ut ett kvitto på ${S.pant} kr. Du löser in det i den öppna kassan. Pantat hittills: ${S.recycled} av ${all} burkar.`,`The machine prints a receipt for ${S.pant} kr. You cash it at the open till. Returned so far: ${S.recycled} of ${all} cans.`),'#5cff5c');S.pant=0;blip(880,0.15);closeMenu();if(S.recycled>=all)setTimeout(()=>goHeaven(false,'cans'),1800)}},
      {t:tr('Ta kanelbullar och en Pucko, lägg 18 kr i kassan','Take cinnamon buns and a chocolate milk, leave 18 kr'),dis:S.money<18,f:()=>{S.money-=18;toast(tr('Fika','Coffee break'),tr('Du äter på trappan utanför. Måsarna skriker men syns inte.','You eat on the steps outside. The gulls cry but you cannot see them.'));closeMenu()}},
      {t:tr('Köp grillkol och korv till kvällen (45 kr)','Buy charcoal and sausages for tonight (45 kr)'),dis:S.money<45,f:()=>{S.money-=45;toast(tr('Midsommarstämning','A summer evening'),tr('Det luktar tändvätska någonstans. Fast ingen är här.','You can smell lighter fluid somewhere. But nobody is here.'));closeMenu()}},...tobaccoOpts()]})}
  else if(p.kind==='lanthandel'||p.kind==='shop'||p.kind==='cafe'){openMenu({page:'LAZY-TEXT 215',title:p.name.toUpperCase(),lines:[{t:p.kind==='cafe'?tr('Kaffebryggaren är varm. Wienerbröden ligger under plastkupan.','The coffee maker is warm. The Danish pastries sit under the plastic dome.'):tr('Klockan över dörren plingar. Ingen kommer ut från lagret.','The bell over the door rings. Nobody comes out from the back.'),sub:1},p.kind==='lanthandel'?tr('Pantburkar tas bara emot på ICA och Coop.','Cans are only taken back at ICA and Coop.'):''],opts:[
      {t:tr('Ta en kaffe och en bulle, lägg 12 kr på disken','Take a coffee and a bun, leave 12 kr'),dis:S.money<12,f:()=>{S.money-=12;toast(tr('Fika','Coffee break'),tr('Kaffet är starkt. Du sitter vid fönstret och ser ut över vattnet.','The coffee is strong. You sit by the window looking out over the water.'));closeMenu()}},
      {t:tr('Ta ett paket glass, lägg 15 kr','Take an ice cream, leave 15 kr'),dis:S.money<15,f:()=>{S.money-=15;toast(tr('Glass','Ice cream'),tr('En Päronsplitt. Den smälter fortare än du hinner äta.','A pear-and-vanilla ice lolly. It melts faster than you can eat it.'));closeMenu()}},...(p.kind==='lanthandel'?tobaccoOpts():[])]})}
  else if(p.kind==='systemet'){openMenu({page:'LAZY-TEXT 216',title:'SYSTEMBOLAGET',lines:[{t:tr('Stängt. Lappen på dörren: "Fredag 9.30–18.00". Bakom disken står flaskorna i rader, utom räckhåll.','Closed. The note on the door: "Friday 9.30–18.00". Behind the counter the bottles stand in rows, out of reach.'),sub:1}],opts:[]})}
  else if(p.kind==='church'){openMenu({page:'LAZY-TEXT 400',title:p.name.toUpperCase(),lines:[{t:tr('Dörren är olåst. Det luktar sten och gamla psalmböcker. Någon har tänt ett ljus för inte så länge sedan.','The door is unlocked. It smells of stone and old hymn books. Someone lit a candle not long ago.'),sub:1}],opts:[]})}
  else if(p.kind==='fuel'){const v=P.veh;const can=v&&v.max>0&&v.type!=='boat';const need=can?v.max-v.fuel:0;const price=7.9;const cost=Math.ceil(need*price);
    openMenu({page:'LAZY-TEXT 260 · MACKEN',title:`${p.brand.toUpperCase()} VAXHOLM`,lines:[tr('Blyfri 95: 7,90 kr/l. Pumparna tar sedlar.','Unleaded 95: 7.90 kr/l. The pumps take banknotes.')+' '+(can?tr(`Tanken rymmer ${Math.round(need)} l till.`,`The tank takes ${Math.round(need)} l more.`):tr('Kör fram med något som har motor.','Drive up in something with an engine.'))],opts:[
      {t:can?tr(`Tanka fullt (${cost} kr)`,`Fill up (${cost} kr)`):tr('Tanka','Fill up'),dis:!can||need<0.5||S.money<1,f:()=>{const l=Math.min(need,S.money/price);v.fuel+=l;S.money-=l*price;toast(tr('Tankat','Filled up'),tr(`${Math.round(l)} liter för ${Math.round(l*price)} kr.`,`${Math.round(l)} litres for ${Math.round(l*price)} kr.`),'#5cff5c');closeMenu()}},
      {t:tr('Grilla en korv själv (15 kr i burken)','Grill a sausage yourself (15 kr in the tin)'),dis:S.money<15,f:()=>{S.money-=15;toast(tr('Korv med bröd','Hot dog'),tr('Senap och rostad lök. Grillen var fortfarande varm.','Mustard and crispy onions. The grill was still warm.'));closeMenu()}},...tobaccoOpts()]})}
  else if(p.kind==='bus'||p.kind==='pier'){const isBus=p.kind==='bus';const G=isBus?RGRAPH:SGRAPH;const noG=p.node==null||p.node<0;if(noG&&(isBus||!WAX.some(B=>waxStopNear(B,p.x,p.y,160)>=0))){toast(p.name,tr('Inga avgångar härifrån.','No departures from here.'));return}
    const opts=[];const seen=new Set();const wopts=[];
    if(!isBus)for(const B of WAX){const i=waxStopNear(B,p.x,p.y,160);if(i<0)continue;B.stops.forEach((st,j)=>{if(j===i||!st.name||st.name===p.name)return;const km=Math.abs(st.s-B.stops[i].s)/1000;const price=B.small?10:Math.max(20,Math.round(15+km*6));
      wopts.push({km,t:`${B.name} → ${st.name} · ${km.toFixed(1).replace('.',LANG==='sv'?',':'.')} km · ${price} kr`,dis:S.money<price,f:()=>boardWax(B,i,j,price)});seen.add(st.name)})}
    wopts.sort((a,b)=>a.km-b.km);
    const res=noG?null:dijkstra(G,p.node);
    if(res)for(const q of POIS){if(q.kind!==p.kind||q===p||q.node==null||q.node<0||seen.has(q.name)||q.name===p.name)continue;const path=gPath(G,res,q.node);if(!path||path.len<(isBus?400:250))continue;seen.add(q.name);const km=path.len/1000;const price=isBus?14:Math.max(25,Math.round(20+km*8));
      opts.push({km,t:(isBus?'':tr('Sjötaxi → ','Water taxi → '))+`${q.name} · ${km.toFixed(1).replace('.',LANG==='sv'?',':'.')} km · ${price} kr`,dis:S.money<price,f:()=>{S.money-=price;closeMenu();startRide(isBus?'bus':'boat',path,q)}})}
    opts.sort((a,b)=>a.km-b.km);
    const lines=[{t:isBus?tr('En tom röd SL-buss kommer runt kröken och stannar med dörrarna öppna. Ingen förare.','An empty red SL bus comes round the bend and stops with its doors open. No driver.'):tr('En vit Waxholmsbåt lägger till. Landgången fälls ner. Ingen står vid rodret.','A white Waxholm boat comes alongside. The gangway drops. Nobody is at the wheel.'),sub:1},P.veh?tr('Ditt fordon blir kvar här.','Your vehicle stays here.'):''];
    opts.splice(0,0,...wopts);if(!opts.length)lines.push(tr('Inga avgångar härifrån i kväll.','No departures from here tonight.'));
    openMenu({page:isBus?tr('LAZY-TEXT 280 · BUSSAR','LAZY-TEXT 280 · BUSES'):tr('LAZY-TEXT 320 · BÅTAR','LAZY-TEXT 320 · BOATS'),title:(isBus?tr('HÅLLPLATS ','STOP '):tr('BRYGGA ','JETTY '))+p.name.toUpperCase(),lines,opts:opts.slice(0,12)})}
  else if(p.kind==='home'){openMenu({page:'LAZY-TEXT 100',title:tr('HEMMA','HOME'),lines:[{t:tr('Hemma. Det luktar som det alltid har gjort. Telefonsvararen blinkar men är tom.','Home. It smells like it always has. The answering machine blinks but is empty.'),sub:1}],opts:[
      {t:tr('Sov till i morgon bitti (07:00)','Sleep until tomorrow morning (07:00)'),f:()=>{if(S.time>=7*60)S.day++;S.time=7*60;closeMenu();toast(tr('God morgon','Good morning'),tr('Du vaknar av att solen lyser in. Fortfarande tyst.','The sun wakes you. Still silent.'))}},
      {t:tr('Vila till kvällen (19:30)','Rest until the evening (19:30)'),f:()=>{if(S.time>19.5*60)S.day++;S.time=19.5*60;closeMenu()}}]})}}
function startRide(kind,path,dest){if(P.veh)leaveVehicle(true);const mesh=kind==='bus'?makeBusMesh():makeWaxBoatMesh();scene.add(mesh);S.ride={kind,path,s:0,mesh,dest,v:0};P.mode='ride';karl.visible=false;blip(520,0.12);setRadioText()}
function boardWax(B,i,j,price){if(P.veh)leaveVehicle(true);S.money-=price;const si=B.stops[i];let wait=0;
  if(!(B.at===i&&B.dwell>0)){let d;const toward=Math.sign(si.s-B.s)===B.dir||B.dwell>0;d=toward?Math.abs(si.s-B.s):(B.dir>0?(B.len-B.s)+(B.len-si.s):B.s+si.s);wait=d/8.5+22*Math.abs(B.at>=0?B.at-i:1)}
  B.s=si.s;B.at=i;B.dir=j>i?1:-1;B.dwell=3;B.v=0;poseWax(B,0);const min=Math.round(wait*10/60);if(min>=1){S.time+=min;if(S.time>=24*60){S.time-=24*60;S.day++}}
  closeMenu();S.ride={kind:'wax',B,destI:j,dest:{name:B.stops[j].name},s:0,v:0};P.mode='ride';karl.visible=false;blip(520,0.12);setRadioText();
  toast(B.name,(min>=1?tr(`Du väntar ${min} minuter på bryggan. `,`You wait ${min} minutes on the jetty. `):'')+tr(`${B.small?'Färjan':'Waxholmsbåten'} lägger till. Ingen tar betalt, men du lägger ${price} kr i lådan vid landgången.`,`The ${B.small?'ferry':'Waxholm boat'} comes alongside. Nobody takes your fare, but you leave ${price} kr in the box by the gangway.`),'#3ff3f3')}
function endWax(){const R=S.ride,B=R.B,st=B.stops[R.destI];let best=null,bd=1e9;for(const rr of [3,6,9,12,16,20,26,34])for(let k=0;k<48;k++){const a=k/48*TAU;const px=B.x+Math.cos(a)*rr,py=B.y+Math.sin(a)*rr;if((onPier(px,py)||groundAt(px,py)>0.3)&&!buildingAt(px,py,0.4)){const d=rr+Math.hypot(px-st.x,py-st.y)*0.2;if(d<bd){bd=d;best=[px,py]}}}
  const t=TERMS.find(t=>t.name===st.name);const x=best?best[0]:t?t.x:st.x,y=best?best[1]:t?t.y:st.y;
  P.x=x;P.y=y;P.h=surfAt(x,y,5);P.mode='foot';P.spd=0;karl.visible=true;S.ride=null;S.ff=false;toast(st.name,tr('Landgången fälls ner. Du kliver i land och båten backar ut igen, tom.','The gangway drops. You step ashore and the boat backs out again, empty.'),'#3ff3f3');setRadioText()}
function endRide(){const R=S.ride;scene.remove(R.mesh);const d=R.dest;let x=d.x,y=d.y;if(R.kind==='boat'){const q=ptAlong(R.path.pts,R.path.cum,R.path.len);x=q[0];y=q[1];let best=null,bd=1e9;for(let k=0;k<40;k++){const a=k/40*TAU;for(const rr of [4,8,12,18,26]){const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;if(onPier(px,py)||groundAt(px,py)>0.3){const dd=rr;if(dd<bd){bd=dd;best=[px,py]}}}}if(best){x=best[0];y=best[1]}else{x=d.x;y=d.y}}
  else{const nr=nearRoad(x,y,30,DRIVEF);if(nr){const dx=x-nr.x,dy=y-nr.y,L=Math.hypot(dx,dy)||1;x=nr.x+dx/L*(nr.rd.hw+1.5);y=nr.y+dy/L*(nr.rd.hw+1.5)}}
  P.x=x;P.y=y;P.h=surfAt(x,y,5);P.mode='foot';P.spd=0;karl.visible=true;S.ride=null;S.ff=false;toast(d.name,R.kind==='bus'?tr('Bussen stänger dörrarna och kör vidare, tom.','The bus closes its doors and drives on, empty.'):tr('Båten backar ut och glider bort mot fjärden.','The boat reverses out and glides off across the bay.'),'#3ff3f3');setRadioText()}
function updateRide(dt){const R=S.ride;if(R.kind==='wax'){const B=R.B;P.x=B.x;P.y=B.y;P.a=B.a;P.h=0.1;P.spd=B.v;if(B.at===R.destI&&B.dwell>0)endWax();return}const sp=R.kind==='bus'?12:9.5;const remain=R.path.len-R.s;R.v=Math.min(sp,R.v+(R.kind==='bus'?1.6:0.7)*dt,Math.sqrt(Math.max(0,remain))*1.2+0.5);R.s+=R.v*dt;
  const q=ptAlong(R.path.pts,R.path.cum,R.s),q2=ptAlong(R.path.pts,R.path.cum,Math.min(R.path.len,R.s+6));const a=Math.atan2(q2[1]-q[1],q2[0]-q[0]);P.x=q[0];P.y=q[1];P.spd=R.v;
  const tgtA=isFinite(a)&&(q2[0]!==q[0]||q2[1]!==q[1])?a:P.a;P.a+=angDiff(P.a,tgtA)*Math.min(1,dt*3);
  const h=R.kind==='bus'?surfAt(P.x,P.y,P.h+1):0.1;P.h=lerp(P.h,h,Math.min(1,dt*6));R.mesh.position.set(P.x,P.h,P.y);R.mesh.rotation.y=-P.a;if(R.s>=R.path.len-0.3)endRide()}

function findNear(){if(S.ride||S.sauna)return null;let best=null,bd=1e9;const fn=P.mode==='foot'&&typeof fishNear==='function'?fishNear():null;if(fn&&(fn.prio||fn.kind==='pickfish'))return fn;
  if(P.mode==='foot'||P.mode==='swim'){for(const v of vNear(P.x,P.y,6)){const d=Math.hypot(v.x-P.x,v.y-P.y)-(v.big?5:v.type==='car'?1.4:v.type==='boat'?1.8:0.4);if(d<2.4&&d<bd){if(v.type==='boat'&&Math.abs(P.h-0.3)>2.2)continue;bd=d;best={kind:'veh',v,label:v.big?tr('Kliv in i den tomma SL-bussen','Get in the empty SL bus'):v.own||v.taken?(v.type==='car'?tr(`Kliv in i ${v.model}`,`Get in the ${v.model}`):tr(`Ta ${vehName(v)}`,`Take the ${vehName(v)}`)):v.type==='car'?tr(`Stjäl ${v.model} (nyckeln sitter i)`,`Steal the ${v.model} (key in the ignition)`):v.type==='boat'?tr(`Stjäl båten (${v.model})`,`Steal the boat (${v.model})`):v.kind2==='quad'?tr(`Ta fyrhjulingen (${v.model}, nyckeln sitter i)`,`Take the quad bike (${v.model}, key in the ignition)`):v.type==='mc'?tr(`Stjäl motorcykeln (${v.model})`,`Steal the motorcycle (${v.model})`):v.type==='moped'?tr('Stjäl mopeden','Steal the moped'):v.type==='skate'?tr('Ta skateboarden','Take the skateboard'):tr('Ta cykeln (olåst)','Take the bike (unlocked)')}}}}
  if(P.mode!=='swim')for(const p of POIS){if(P.mode==='boat'&&p.kind!=='boatfuel')continue;const d=Math.hypot(p.x-P.x,p.y-P.y);const reach=p.r+(P.veh?6:0);if(d<reach&&d<bd){if(P.veh&&p.kind!=='fuel'&&p.kind!=='bus'&&p.kind!=='boatfuel')continue;if(p.kind==='fuel'&&P.veh&&P.veh.type==='boat')continue;bd=d;best={kind:'poi',p,label:poiLabel(p)}}}
  if(fn&&(!best||best.kind==='poi'&&bd>2))best=fn;
  if(!best&&P.mode==='foot'&&typeof berryNear==='function'){const b=berryNear();if(b)best={kind:'berry',b,label:tr('Plocka blåbär','Pick blueberries')}}
  if(!best&&P.veh){if(P.veh.type==='boat'){const sp=exitSpot();best={kind:'exit',label:sp?tr('Kliv i land','Step ashore'):tr('Hoppa i vattnet','Jump into the water')}}else best={kind:'exit',label:P.veh.type==='car'?tr('Kliv ur bilen','Get out of the car'):tr('Kliv av','Get off')}}
  return best}
function exitSpot(){for(const rr of [2.5,3.5,4.5,6])for(let k=0;k<16;k++){const a=k/16*TAU;const x=P.x+Math.cos(a)*rr,y=P.y+Math.sin(a)*rr;if(onPier(x,y)||groundAt(x,y)>0.2||shipDeckAt(x,y)!==null||subDeckAt(x,y)!==null)if(!buildingAt(x,y,0.4))return [x,y]}return null}
function doInteract(){if(!S.playing||S.paused)return;if(S.sauna){endSauna();return}const n=findNear();if(!n)return;
  if(n.kind==='berry'){eatBerries(n.b);return}
  if(n.kind==='fish'){fishAct();return}if(n.kind==='pickfish'){pickFish(n.T);return}
  if(n.kind==='poi')interactPOI(n.p);
  else if(n.kind==='veh'){const v=n.v;vRemove(v);if(!v.own&&!v.taken){v.taken=true;S.stolen++;const i=S.stolen%5;toast(tr('Ingen ser dig','Nobody sees you'),tr(['Ingen kommer att sakna den.','Sätet är fortfarande varmt.','Det luktar Wunderbaum och cigaretter.','En kassett sitter kvar i bandspelaren: Roxette, Joyride.','Någon har lämnat en halvfull Jolt Cola.'][i],['Nobody is going to miss it.','The seat is still warm.','It smells of air freshener and cigarettes.','A cassette is still in the tape deck: Roxette, Joyride.','Someone left a half-full bottle of Jolt Cola.'][i]),'#ff9a4a')}
    P.veh=v;v.ridden=true;P.mode=v.type;P.x=v.x;P.y=v.y;P.a=v.a;P.spd=0;P.h=v.h||P.h;blip(440,0.08);karl.visible=v.type!=='car'&&v.kind2!=='cb90';setRadioText()}
  else if(n.kind==='exit')leaveVehicle(false)}
function leaveVehicle(silent){const v=P.veh;if(!v)return;v.x=P.x;v.y=P.y;v.a=P.a;v.spd=0;v.ridden=false;v.h=P.h;vAdd(v);placeVeh(v);P.veh=null;P.spd=0;karl.visible=true;
  if(v.type==='boat'){const sp=exitSpot();if(sp){P.x=sp[0];P.y=sp[1];P.h=surfAt(sp[0],sp[1],2);P.mode='foot'}else{P.mode='swim';P.h=0;P.x+=Math.cos(P.a+Math.PI/2)*2.2;P.y+=Math.sin(P.a+Math.PI/2)*2.2}}
  else{P.mode='foot';const side=v.big?3.4:v.type==='car'?2.0:0.9;for(const sd of [1,-1]){const x=P.x+Math.cos(P.a+sd*Math.PI/2)*side,y=P.y+Math.sin(P.a+sd*Math.PI/2)*side;if(!buildingAt(x,y,0.3)&&groundAt(x,y)>-0.5||onPier(x,y)||ferryDeckAt(x,y)){P.x=x;P.y=y;break}}P.h=surfAt(P.x,P.y,P.h+0.5)}
  if(!silent)blip(330,0.08);setRadioText()}

// ================= input =================
const keys={};const isTouch=matchMedia('(pointer:coarse)').matches;
const KEYMAP={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ShiftLeft:'shift',ShiftRight:'shift',KeyT:'ff',KeyF:'use'};
addEventListener('keydown',e=>{
  if(KEYMAP[e.code]){keys[KEYMAP[e.code]]=true;if(!menuOpen)e.preventDefault()}
  if(e.code==='KeyL'&&!e.repeat){setLang(LANG==='sv'?'en':'sv');if(menuOpen)closeMenu();return}
  if(!S.playing)return;
  if(menuOpen){if(e.key==='Escape'||(e.code==='KeyI'&&menuOpen.help)){closeMenu();e.preventDefault()}else if(menuKey(e)){}else if(/^[0-9]$/.test(e.key)){const i=e.key==='0'?9:+e.key-1;const b=$('#mopt'+i);if(b&&!b.disabled)b.click()}return}
  if(e.code==='Space'&&!menuOpen&&S.playing&&!S.sauna&&!S.ride&&(P.mode==='foot'||P.mode==='skate')){if(!e.repeat){if(P.mode==='skate')kickflip();else jump()}e.preventDefault()}
  else if(e.code==='KeyE'||e.code==='Enter'||e.code==='Space'){if(!e.repeat)doInteract();e.preventDefault()}
  else if(e.code==='KeyR'){if(!e.repeat)cycleRadio()}
  else if(e.code==='KeyM'||(e.code==='Escape'&&S.map))toggleMap();
  else if(S.map&&(e.key==='+'||e.key==='='||e.code==='NumpadAdd'))zoomMap(1.5);
  else if(S.map&&(e.key==='-'||e.code==='NumpadSubtract'))zoomMap(1/1.5);
  else if(e.code==='KeyH'){if(!e.repeat)horn()}
  else if(e.code==='KeyC'){if(!e.repeat){CAM.mode=(CAM.mode+1)%3;CAM.yawOff=0;toast([tr('Kamera: bakom','Camera: behind'),tr('Kamera: snett bakifrån','Camera: three-quarter'),tr('Kamera: från sidan','Camera: from the side')][CAM.mode],'')}}
  else if(e.code==='KeyG'){if(!e.repeat)toggleGfx()}
  else if(e.code==='KeyP')togglePause();
  else if(e.code==='KeyI'){if(!e.repeat){if(S.map)toggleMap();showHelp()}}
});
addEventListener('keyup',e=>{if(KEYMAP[e.code])keys[KEYMAP[e.code]]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
function cycleRadio(){if(radioLvl<0.02){toast(tr('Ingen radio här','No radio here'),tr('Radion spelar i bilar, bussar och båtar, och i butiker, kaféer och hemma.','The radio plays in cars, buses and boats, and in shops, cafés and at home.'));return}setStation((station+1)%STATIONS.length);blip(1200,0.05)}
function togglePause(){S.paused=!S.paused;if(AC){S.paused?AC.suspend():AC.resume()}if(S.paused)toast(tr('Paus','Paused'),tr('Tryck P för att fortsätta.','Press P to continue.'))}
function toggleMap(){S.map=!S.map;$('#mapov').hidden=!S.map;if(S.map){MAPV.cx=P.x;MAPV.cy=P.y;drawBigMap()}}
function toggleGfx(){GFX.high=!GFX.high;try{localStorage.setItem('svea-gfx',GFX.high?'high':'low')}catch(e){}renderer.shadowMap.enabled=true;sunL.castShadow=GFX.high;resize();applyLang();scene.traverse(o=>{if(o.material&&o.material.needsUpdate!==undefined)o.material.needsUpdate=true})}
function bindTouch(id,k){const el=$(id);const on=e=>{e.preventDefault();keys[k]=true},off=e=>{e.preventDefault();keys[k]=false};el.addEventListener('pointerdown',on);el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off);el.addEventListener('pointerleave',off)}
bindTouch('#t-left','left');bindTouch('#t-right','right');bindTouch('#t-up','up');bindTouch('#t-down','down');
$('#t-e').addEventListener('pointerdown',e=>{e.preventDefault();if(!menuOpen)doInteract()});
$('#t-r').addEventListener('pointerdown',e=>{e.preventDefault();cycleRadio()});
$('#t-m').addEventListener('pointerdown',e=>{e.preventDefault();toggleMap()});
$('#t-c').addEventListener('pointerdown',e=>{e.preventDefault();CAM.mode=(CAM.mode+1)%3;CAM.yawOff=0});
$('#langbtn').addEventListener('click',()=>setLang(LANG==='sv'?'en':'sv'));
$('#gfxbtn').addEventListener('click',()=>toggleGfx());
$('#lang-sv').onclick=()=>setLang('sv');$('#lang-en').onclick=()=>setLang('en');
(function(){const b=n=>$(n).style,L='max(14px,env(safe-area-inset-left,0px))',R='max(14px,env(safe-area-inset-right,0px))',B=x=>`calc(${x}px + env(safe-area-inset-bottom,0px))`;
  b('#t-left').left=L;b('#t-left').bottom=B(14);b('#t-right').left=`calc(${L} + 74px)`;b('#t-right').bottom=B(14);b('#t-up').right=R;b('#t-up').bottom=B(88);b('#t-down').right=R;b('#t-down').bottom=B(14);
  for(const [id,y] of[['#t-e',14],['#t-r',70],['#t-m',126],['#t-c',182]]){b(id).right=`calc(${R} + 80px)`;b(id).bottom=B(y)}})();
// mouse: drag to orbit, wheel to zoom
const CAM={mode:0,yaw:0,yawOff:0,pitch:0.3,zoom:1,drag:null,idle:9};
canvas.addEventListener('pointerdown',e=>{if(!S.playing||isTouch&&e.pointerType==='touch'&&false)return;CAM.drag={x:e.clientX,y:e.clientY,yo:CAM.yawOff,p:CAM.pitch};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!CAM.drag)return;CAM.yawOff=CAM.drag.yo+(e.clientX-CAM.drag.x)*0.006;CAM.pitch=clamp(CAM.drag.p+(e.clientY-CAM.drag.y)*0.004,0.05,1.25)});
canvas.addEventListener('pointerup',()=>{CAM.drag=null;CAM.idle=0});canvas.addEventListener('pointercancel',()=>{CAM.drag=null});
canvas.addEventListener('wheel',e=>{if(!S.playing)return;e.preventDefault();CAM.zoom=clamp(CAM.zoom*(e.deltaY>0?1.12:1/1.12),0.35,4)},{passive:false});

// ================= simulation =================
function blockedAt(x,y,r,mode){if(!inReg(x,y,40))return 'edge';{const b=buildingAt(x,y,r);if(b&&!(P.h>=(typeof roofAt==='function'?roofAt(b,x,y):bldTop(b))-(mode==='foot'?0.45:0.25)))return 'bld'}for(const v of vNear(x,y,4)){const rr=(v.big?2.6:v.type==='car'?1.3:v.type==='boat'?1.6:0.35)+r*0.6;const dn=Math.hypot(v.x-x,v.y-y);if(dn<rr&&(mode!=='boat'||v.type==='boat')&&!(v!==P.veh&&Math.hypot(v.x-P.x,v.y-P.y)<dn))return 'veh'}return null}
function driveZone(x,y,h){if(ferryDeckAt(x,y))return 'road';const b=onBridge(x,y,h);if(b)return 'road';const nr=nearRoad(x,y,6,rd=>!rd.tunnel);if(nr&&nr.d<=1.6)return 'road';if(covAt(x,y)===C_PAVED)return 'road';if(onPier(x,y))return 'road';return 'off'}
let edgeWarn=0;
function update(dt){CLOCK.t+=dt;const ff=(keys.ff&&(S.ride||nearFerry()))?4:1;S.ff=ff>1;
  for(let it=0;it<ff;it++)step(dt);
  S.time+=dt*ff/6;if(S.time>=1440){S.time-=1440;S.day++}}
function jump(){const g=surfAt(P.x,P.y,P.h);if(P.h>g+(P.vy>-3&&P.vy<=0.5?0.35:0.12))return;P.vy=4.6;P.h=g+0.1;P.air=true;if(AC){const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=600;const g2=AC.createGain();g2.gain.setValueAtTime(0.06,t);g2.gain.exponentialRampToValueAtTime(0.0001,t+0.12);s.connect(f);f.connect(g2);g2.connect(master);s.start(t);s.stop(t+0.15)}}
let FLIP={t:-1,n:0};
function kickflip(){if(FLIP.t>=0)return;const g=surfAt(P.x,P.y,P.h);if(P.h>g+0.12)return;P.vy=4.2;P.h=g+0.1;FLIP.t=0;FLIP.n++;
  if(AC){const t=AC.currentTime;for(const [dl,fq,gn] of [[0,1800,0.09],[0.52,900,0.12]]){const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=fq;const g2=AC.createGain();g2.gain.setValueAtTime(gn,t+dl);g2.gain.exponentialRampToValueAtTime(0.0001,t+dl+0.09);s.connect(f);f.connect(g2);g2.connect(master);s.start(t+dl);s.stop(t+dl+0.12)}}
  const L=[['Kickflip!','Kickflip!'],['Rent!','Clean!'],['Tony Hawk vore stolt.','Tony Hawk would be proud.'],['Ingen såg det. Ingen alls.','Nobody saw that. Nobody at all.']];const l=FLIP.n===1?L[0]:L[Math.floor(Math.random()*L.length)];
  if(FLIP.n===1||FLIP.n%5===0)toast(tr(l[0],l[1]),FLIP.n>1?tr(`${FLIP.n} kickflips`,`${FLIP.n} kickflips`):tr('Mellanslag på skateboarden','Space on the skateboard'),'#ffd84a')}
function nearFerry(){for(const F of FERRIES){if(Math.hypot(F.x-P.x,F.y-P.y)<40)return true;for(const e of [ptAlong(F.pts,F.cum,0),ptAlong(F.pts,F.cum,F.L)])if(Math.hypot(e[0]-P.x,e[1]-P.y)<70)return true}return false}
function step(dt){updateFerries(dt);updateWax(dt);
  if(S.ride){updateRide(dt);return}
  const m=P.mode;const up=keys.up?1:0,dn=keys.down?1:0,st=(keys.right?1:0)-(keys.left?1:0);
  if(m==='foot'||m==='swim'){const sp=m==='swim'?(keys.shift?4.4:1.7):keys.shift?SPEC.foot.run:SPEC.foot.walk;const tgt=up?sp:dn?-1.0:0;P.spd+=clamp(tgt-P.spd,-10*dt,9*dt);P.a+=st*SPEC.foot.turn*dt*(m==='swim'?0.8:1);
    moveTry(P.spd*dt,0.32,m);const as=Math.abs(P.spd);P.ph+=dt*(m==='swim'?(keys.shift&&as>2?3.9:2.2):as/stride70(as)*TAU)}
  else{const v=P.veh,S0=v&&v.big?SPEC.bus:v&&v.spec?v.spec:SPEC[m];const S2=(m==='bike'||m==='skate')&&keys.shift?Object.assign({},S0,{max:S0.max*1.55,acc:S0.acc*1.7}):S0;const motor=m==='car'||m==='mc'||m==='moped'||m==='boat';const dead=motor&&!!v.wreck&&!(m==='boat'&&v.model==='Eka');const dry=motor&&(v.fuel<=0||dead);
    const roll=m==='bike'||m==='skate';const sp0=P.spd;
    if(up&&!dry)P.spd+=S2.acc*dt*Math.max(0,1-Math.max(0,P.spd)/S2.max)*(P.spd<0?3:1);else if(dn){if(P.spd>0.3)P.spd-=S2.brk*dt;else if(!dry)P.spd=Math.max(-S2.max*0.25,P.spd-S2.acc*0.5*dt);else P.spd*=1-Math.min(1,1.5*dt)}else if(!roll||P.spd<0)P.spd*=1-(m==='boat'?0.35:m==='skate'?0.15:0.25)*dt;
    // bikes and skateboards roll: gravity along the slope under them, rolling resistance when coasting, air drag above cruising speed
    if(roll&&(P.spd>0.05||up)){const ca=Math.cos(P.a),sa=Math.sin(P.a);const h1=surfAt(P.x+ca*1.2,P.y+sa*1.2,P.h),h0=surfAt(P.x-ca*1.2,P.y-sa*1.2,P.h);const sl=clamp((h1-h0)/2.4,-0.6,0.6);
      P.slope=sl;P.spd-=9.81*sl/Math.sqrt(1+sl*sl)*0.85*dt;const v=Math.max(0,P.spd);P.spd-=(0.004*Math.max(0,v*v-Math.pow(S2.max*0.8,2))+(up||dn?0:m==='skate'?0.32:0.28))*dt;
      if(P.spd<0&&sp0>=0&&!dn)P.spd=0}
    if(S2.top&&P.spd>S2.top)P.spd=S2.top;if(Math.abs(P.spd)<0.05&&!up&&!dn)P.spd=0;
    // smooth steering: the wheel turns in gradually and the lock narrows with speed; off road it stays quick and loose
    const off=m==='car'&&!!P.offroad;const as=Math.abs(P.spd);
    const steerMax=m==='car'?(off?0.55/(1+as*0.05):0.5/(1+as*0.085)):m==='boat'?(v&&v.kind2==='jetski'?0.75/(1+as*0.02):v&&v.kind2==='cb90'?0.42:0.5):(off?0.7/(1+as*0.06):0.62/(1+as*0.09));
    const rate=off?(m==='car'?5:7):(m==='car'?1.8:m==='boat'?(v&&v.kind2==='jetski'?2.6:1.6):2.6);const tgtS=st*steerMax;P.steer+=(tgtS-P.steer)*Math.min(1,dt*(st===0?rate*1.6:rate));
    const wb=v&&v.big?6:m==='car'?2.6:m==='boat'?(v&&v.kind2==='jetski'?1.4:v&&v.kind2==='cb90'?5:v&&v.wb?v.wb:2.6):1.1;P.a+=P.spd/wb*Math.tan(P.steer)*dt*(m==='boat'?0.9:1)+(m==='boat'&&Math.abs(P.spd)<1.5?st*0.25*dt:0);
    if(motor&&Math.abs(P.spd)>0.3)v.fuel=Math.max(0,v.fuel-Math.abs(P.spd)*dt*(m==='car'?0.00012:m==='boat'?0.0003:0.00005)*(m==='boat'?1:1));
    if(dry&&!dead&&(up||dn)&&!S.warnedFuel){S.warnedFuel=true;toast(tr('Tom tank','Empty tank'),m==='boat'?tr('Motorn hostar och dör. Ro inte, kliv ur och simma.','The engine coughs and dies. Get out and swim.'):tr('Motorn hostar och dör. Macken finns vid Vaxholmsvägen, eller ta en annan bil.','The engine coughs and dies. The petrol station is by Vaxholmsvägen, or take another car.'),'#ff4a3a')}
    moveTry(P.spd*dt,S2.r,m);P.ph+=dt*Math.abs(P.spd)*1.6;v.x=P.x;v.y=P.y;v.a=P.a}
  S.crashCd=Math.max(0,S.crashCd-dt);
  // cans
  if(!S.ride){const pr=P.veh?(P.veh.big?4:P.veh.type==='car'?3:2.2):1.6;const a=cGrid.get(gk(Math.floor(P.x/64),Math.floor(P.y/64)));if(a)for(const c of a){if(!c.got&&Math.hypot(c.x-P.x,c.y-P.y)<pr){c.got=true;S.pant++;blip(1500,0.06);canDirty=true;if(S.pant===1)toast(tr('En pantburk','A returnable can'),tr('Panta den på ICA eller Coop. 1 kr styck.','Return it at ICA or Coop. 1 kr each.'),'#5cff5c')}}}}
function moveTry(d,r,m){if(d===0){settle(m,0);return}const ca=Math.cos(P.a),sa=Math.sin(P.a);
  const tries=[[ca*d,sa*d],[ca*d,0],[0,sa*d]];for(let i=0;i<tries.length;i++){const nx=P.x+tries[i][0],ny=P.y+tries[i][1];const why=canMove(nx,ny,r,m,d);if(!why){P.x=nx;P.y=ny;if(i>0)P.spd*=0.85;settle(m,Math.abs(d));return}
    if(i===0&&(why==='bld'||why==='veh')&&Math.abs(P.spd)>6&&S.crashCd<=0&&m!=='foot'){S.crashCd=1;crash();P.spd=-P.spd*0.25;return}
    if(i===0&&why==='edge'&&(edgeWarn-=1)<0){edgeWarn=200;toast(tr('Kartans slut','The edge of the map'),tr('Här slutar Vaxholms skärgård i den här världen.','This is where the Vaxholm archipelago ends in this world.'))}
    if(m!=='foot'&&m!=='swim'&&i===0&&why==='off'){P.spd*=0.8}}
  P.spd*=0.5;settle(m,0)}
function canMove(x,y,r,m,d){const b=blockedAt(x,y,r,m);if(b)return b;
  if(m==='boat'){const g=groundAt(x,y);if(g>-0.45||onPier(x,y)||ferryDeckAt(x,y)||(typeof inShip==='function'&&inShip(x,y,1)))return 'land';return null}
  const s=surfAt(x,y,P.h);
  if(m==='foot'||m==='swim'){if(s>P.h+1.25&&!(m==='swim'&&s<1.6))return 'step';return null}
  if(s<-0.35&&!onBridge(x,y,P.h)&&!ferryDeckAt(x,y))return 'water';if(s>P.h+0.9)return 'step';
  if(m==='car'){const z=driveZone(x,y,P.h);P.offroad=z==='off';if(z==='off'){const cap=(P.veh&&P.veh.big?SPEC.bus.max:SPEC.car.max)*0.88;if(Math.abs(P.spd)>cap)P.spd*=0.995}}
  if(m==='car'){const ca=Math.cos(P.a),sa=Math.sin(P.a);const sg=Math.sign(d)||1;const bb=buildingAt(x+ca*(P.veh&&P.veh.big?5.8:2.1)*sg,y+sa*(P.veh&&P.veh.big?5.8:2.1)*sg,0.5);if(bb&&P.h<(typeof roofAt==='function'?roofAt(bb,x,y):bldTop(bb))-0.25)return 'bld'}
  if(m==='skate'){const nr=nearRoad(x,y,2,null);if(!nr||nr.d>0.3||!nr.rd.paved){const lim=SPEC[m].max*SPEC[m].off;if(Math.abs(P.spd)>lim)P.spd*=0.985}}
  return null}
function settle(m,moved){if(m==='boat'){P.h=0.05;return}const g=surfAt(P.x,P.y,P.h);
  if(m==='foot'||m==='swim'){const wet=g<-0.95;if(wet){if(P.mode!=='swim'){if(P.h>0.05||P.vy>0){P.vy-=9.8*1/60;P.h+=P.vy*1/60;if(P.h>0)return;P.h=Math.max(-0.9,P.vy*0.09)}P.mode='swim';setRadioText()}P.h=lerp(P.h,0,P.h<-0.05?0.06:0.3);P.vy=0;return}if(P.mode==='swim'&&!wet){P.mode='foot';setRadioText()}}
  if(P.h>g+0.08||P.vy>0){P.vy-=9.8*1/60;P.h+=P.vy*1/60;if(P.h<=g){P.h=g;if(P.vy<-6)crash();P.vy=0}}else{P.h=g;P.vy=0}}
function crash(){shake=0.5;if(AC){const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;const g=AC.createGain();g.gain.setValueAtTime(0.25,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.5);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.6)}}
let shake=0,canDirty=true;

// ================= camera =================
const camPos=new THREE.Vector3(),camLook=new THREE.Vector3();let camInit=false;
function updateCamera(dt){const R=S.ride;const m=R?R.kind:P.mode;
  const dist=(P.veh&&P.veh.big&&!R?30:m==='foot'?11:m==='swim'?9:m==='bike'||m==='skate'?13:m==='moped'||m==='mc'?16:m==='car'?19:m==='boat'?20:m==='bus'?30:36)*CAM.zoom;
  if(!CAM.drag){CAM.idle+=dt;const mv=Math.abs(P.spd)>0.4||R;if(CAM.idle>1.2&&mv)CAM.yawOff*=Math.exp(-dt*1.4)}else CAM.idle=0;
  const inVeh=!!(P.veh||R);const base=CAM.mode===2?P.a+Math.PI/2:CAM.mode===1&&!inVeh?P.a+Math.PI+0.62:P.a+Math.PI;const tgt=base+CAM.yawOff;if(!camInit){CAM.yaw=tgt}CAM.yaw+=angDiff(CAM.yaw,tgt)*Math.min(1,dt*(CAM.mode===2?0.9:CAM.drag?8:2.4));
  const pitch=CAM.pitch+(m==='bus'||m==='boat'?0.08:0);const lead=CAM.mode===2?Math.min(Math.abs(P.spd)*0.5,10)*Math.sign(P.spd):0;
  const lx=P.x+Math.cos(P.a)*lead,ly=P.y+Math.sin(P.a)*lead;const lh=P.h+(m==='swim'?0.3:1.3);
  // keep houses out of the way: if a wall or roof stands between the player and the camera, bring the camera in front of it
  // (eases back out once the view is clear); buildings the player is standing in or under are ignored
  {let lim=dist;if(!R){const hd=Math.cos(pitch)*dist,ux=Math.cos(CAM.yaw),uy=Math.sin(CAM.yaw),own=buildingAt(lx,ly,0);
      for(let s=0.8;s<=hd;s+=0.5){const x=lx+ux*s,y=ly+uy*s,h=lh+Math.tan(pitch)*s;const b=buildingAt(x,y,0.45);if(!b||b===own||b.top==null)continue;
        if(h<b.top+3.4){lim=Math.max(2.2,s-0.7)/Math.cos(pitch);break}}}
    CAM.lim=(CAM.lim==null||!camInit||lim<CAM.lim)?lim:CAM.lim+(lim-CAM.lim)*Math.min(1,dt*1.2);}
  const dist2=Math.min(dist,CAM.lim);
  const cx=lx+Math.cos(CAM.yaw)*Math.cos(pitch)*dist2,cy=ly+Math.sin(CAM.yaw)*Math.cos(pitch)*dist2;let ch=lh+Math.sin(pitch)*dist2;
  ch=Math.max(ch,surfAt(cx,cy,ch)+1.2,0.8);
  _v1.set(cx,ch,cy);if(!camInit){camPos.copy(_v1);camLook.set(lx,lh,ly);camInit=true}else{camPos.lerp(_v1,Math.min(1,dt*4));camLook.lerp(_rt.set(lx,lh,ly),Math.min(1,dt*6))}
  camera.position.copy(camPos);if(shake>0){camera.position.x+=(Math.random()-0.5)*shake;camera.position.y+=(Math.random()-0.5)*shake;shake=Math.max(0,shake-dt)}camera.lookAt(camLook)}

// ================= character & vehicle visuals =================
let karl=null;
// metres per two steps: longer strides instead of quicker steps when he runs
function stride70(s){return 1.5+s*0.28+Math.min(1.2,0.2*Math.max(0,s-2))}
function updateKarl(dt){if(!karl)return;const m=P.mode;karl.position.set(P.x,P.h,P.y);karl.rotation.y=-P.a;
  if(m==='foot'){const air=P.h>surfAt(P.x,P.y,P.h)+0.15;karl.position.y+=poseKarl(karl,air?'jump':Math.abs(P.spd)>0.1?'walk':'idle',P.ph,Math.abs(P.spd))}
  else if(m==='swim'){poseKarl(karl,'swim',P.ph,0);karl.position.y=-0.2}
  else if(m==='bike'){poseKarl(karl,'pedal',P.ph*1.6,0);karl.position.y=P.h+0.12;if(typeof pedal70==='function')pedal70(dt)}
  else if(m==='moped'||m==='mc'){poseKarl(karl,'ride',0,0);karl.position.y=P.h+(m==='mc'?0.12:0.02);karl.position.x-=Math.cos(P.a)*0.15;karl.position.z-=Math.sin(P.a)*0.15}
  else if(m==='skate'){const fl=FLIP.t>=0;poseKarl(karl,fl?'jump':'skate',P.ph,0);karl.position.y=P.h+0.12+(fl?Math.sin(Math.PI*Math.min(1,FLIP.t/0.55))*0.25:0)}
  else if(m==='boat'){const k2=P.veh&&P.veh.kind2;const HP=P.veh&&P.veh.helm;const back=HP?HP.back:k2==='jetski'?0.35:k2==='speed'?1.0:0.8;poseKarl(karl,'ride',0,0);{const A=karl.userData.arms,L=karl.userData.legs;if(k2==='jetski'){for(let i=0;i<2;i++){L[i].hip.rotation.x=(i?-1:1)*0.5}}else if(k2!=='cb90')for(let i=0;i<2;i++)A[i].sh.rotation.x=(i?1:-1)*0.3}karl.position.y=P.h+(HP?HP.y:k2==='jetski'?-0.14:k2==='speed'?-0.32:-0.35);if(HP&&HP.side){karl.position.x-=Math.sin(P.a)*HP.side;karl.position.z+=Math.cos(P.a)*HP.side}karl.position.x-=Math.cos(P.a)*back;karl.position.z-=Math.sin(P.a)*back;if(k2==='cb90')karl.visible=false}
  const v=P.veh;if(v&&v.mesh){v.mesh.position.set(P.x,P.h+(v.type==='boat'?Math.sin(CLOCK.t*1.6)*0.05:0),P.y);v.mesh.rotation.y=-P.a;v.mesh.rotation.x=(v.type==='bike'||v.type==='mc'||v.type==='moped')&&v.kind2!=='quad'?-P.steer*Math.min(1,Math.abs(P.spd)/6)*0.6:0;v.mesh.rotation.z=v.type==='boat'?clamp(P.spd*0.012,0,0.1):0;
    if(v.type==='skate'){v.mesh.rotation.order='YXZ';if(FLIP.t>=0){FLIP.t+=dt;const k=Math.min(1,FLIP.t/0.55);const e=k<0.5?2*k*k:1-2*(1-k)*(1-k);v.mesh.rotation.x=e*TAU;v.mesh.position.y+=Math.sin(Math.PI*k)*0.45;if(k>=1&&P.h<=surfAt(P.x,P.y,P.h)+0.1){FLIP.t=-1;v.mesh.rotation.x=0}}else v.mesh.rotation.x=0}
    if(v.mesh.userData.wheels)for(const w of v.mesh.userData.wheels)w.rotation.z-=P.spd*dt/(w.userData.r||0.31);if(v.mesh.userData.steer)for(const s of v.mesh.userData.steer)s.rotation.y=-(P.steer||0)*(v.type==='boat'?0.55:0.9);if(v.mesh.userData.prop)for(const p of v.mesh.userData.prop)p.rotation.x+=clamp(P.spd*dt*3,-0.8,0.8);if(v.mesh.userData.helm)for(const h of v.mesh.userData.helm)h.rotation.z=-(P.steer||0)*1.6;
    if(v.type==='car'){karl.visible=false}}
  if(typeof itemPose==='function')itemPose(karl,dt);
  // how far the fingers close: round the thing in the right hand, round handlebars, flat when swimming, half-closed and relaxed otherwise
  {const hold=m==='foot'&&HELD.kind?(HELD.kind==='cake'?0.35:HELD.kind==='bun'||HELD.kind==='sandwich'||HELD.kind==='truffles'||HELD.kind==='sausages'?0.75:1):0;const ride=m==='bike'||m==='mc'||m==='moped'||m==='boat'?0.95:m==='swim'?0.08:0.3+0.3*clamp((Math.abs(P.spd)-3)/4,0,1);karl.userData.grip=[ride,hold||ride]}
  applyArchie(karl);if(typeof itemAttach==='function'){karl.updateMatrixWorld(true);itemAttach()}
  M_HEAD.emissiveIntensity=(P.mode==='car'||S.ride)&&TOD.night>0.3?3:0;M_TAIL.emissiveIntensity=(P.mode==='car')?(keys.down?2.5:TOD.night>0.3?1:0):0;if(typeof M_HEAD2!=='undefined'){M_HEAD2.emissiveIntensity=M_HEAD3.emissiveIntensity=M_HEAD.emissiveIntensity*0.8;for(const k in M_TAIL2)M_TAIL2[k].emissiveIntensity=M_TAIL.emissiveIntensity*1.2}}

// ================= discovery & HUD =================
let DISC=null,DW=0,DH=0,discT=0,lastDX=1e9,lastDY=1e9;
function initDisc(){DW=Math.ceil((REG.x1-REG.x0)/10);DH=Math.ceil((REG.y1-REG.y0)/10);DISC=new Uint8Array(DW*DH)}
function reveal(x,y,r){const ci=(x-REG.x0)/10,cj=(y-REG.y0)/10,R=r/10;for(let j=Math.max(0,Math.floor(cj-R));j<=Math.min(DH-1,Math.ceil(cj+R));j++)for(let i=Math.max(0,Math.floor(ci-R));i<=Math.min(DW-1,Math.ceil(ci+R));i++){const d=Math.hypot(i-ci,j-cj);if(d<R){const v=Math.min(255,Math.round((1-sstep(R*0.75,R,d))*255));if(v>DISC[j*DW+i])DISC[j*DW+i]=v}}fogDirty=true}
function discovered(x,y){const i=Math.floor((x-REG.x0)/10),j=Math.floor((y-REG.y0)/10);return i>=0&&j>=0&&i<DW&&j<DH&&DISC[j*DW+i]>60}
function checkPlaces(){for(const p of PLACES){if(p.found)continue;const R=p.type==='island'?280:p.type==='village'||p.type==='town'?220:p.type==='hamlet'||p.type==='locality'?170:130;if(Math.hypot(p.x-P.x,p.y-P.y)<R){p.found=true;S.found++;toast(tr('Ny plats: ','New place: ')+p.name,tr(`${S.found} av ${PLACES.length} platser upptäckta.`,`${S.found} of ${PLACES.length} places found.`),'#3ff3f3');blip(990,0.12);if(S.found>=PLACES.length)setTimeout(()=>goHeaven(false),5000)}}}
let hudT=0,lastPlace='';
function placeLabel(){if(S.ride)return S.ride.kind==='bus'?tr(`Buss mot ${S.ride.dest.name}`,`Bus to ${S.ride.dest.name}`):tr(`Båt mot ${S.ride.dest.name}`,`Boat to ${S.ride.dest.name}`);
  const f=ferryDeckAt(P.x,P.y);if(f)return f.name;let near=null,bd=1e9;for(const p of PLACES){const d=Math.hypot(p.x-P.x,p.y-P.y)*(p.type==='island'?0.8:p.type==='town'?0.6:1);if(d<bd){bd=d;near=p}}for(const t of TERMS){const d=Math.hypot(t.x-P.x,t.y-P.y)*1.2;if(d<bd){bd=d;near={name:t.name.replace(/ brygga$/,'')}}}
  const nr=nearRoad(P.x,P.y,22,rd=>!!rd.name);if(P.mode==='swim'||P.mode==='boat')return (near?near.name+' · ':'')+tr('på vattnet','on the water');return nr?`${nr.rd.name}${near?', '+near.name:''}`:(near?near.name:'Vaxholm')}
function updateHUD(){$('#s-pos').textContent=`x ${Math.round(P.x)}, y ${Math.round(P.y)}`;$('#s-ll').textContent=`${(59.4027-P.y/111130).toFixed(5)} N, ${(18.3505+P.x/56661.975).toFixed(5)} E`;$('#tt-clock').textContent=clockStr();$('#tt-date').textContent=dateStr();$('#tt-place').textContent=placeLabel();
  const v=P.veh;$('#s-veh').textContent=S.ride?(S.ride.kind==='bus'?tr('Buss (förarlös)','Bus (driverless)'):tr('Waxholmsbåt','Waxholm boat')):P.mode==='foot'?tr('Till fots','On foot'):P.mode==='swim'?tr('Simmar','Swimming'):vehName(v);
  $('#s-spd').textContent=Math.round(Math.abs(P.spd)*3.6)+(P.mode==='boat'?tr(' km/h',' km/h'):' km/h');
  const hasF=v&&v.max>0;$('#s-fuel').textContent=hasF?`${Math.round(v.fuel)} / ${v.max} l`:'–';$('#s-fuelbar').style.width=(hasF?v.fuel/v.max*100:0)+'%';$('#s-fuelbar').style.background=hasF&&v.fuel/v.max<0.2?'var(--tt-red)':'var(--tt-green)';
  $('#s-money').textContent=fmtKr(S.money);$('#s-pant').textContent=`${S.pant} (${S.recycled}/${CANS.length})`;$('#s-found').textContent=`${S.found}/${PLACES.length}`;
  $('#ff').hidden=!S.ff;
  const near=S.playing&&!menuOpen?findNear():null;const pr=$('#prompt');
  if(near){pr.hidden=false;pr.textContent=`${isTouch?'E':'[E]'} ${near.label}`}
  else if(!S.ride&&nearFerry()&&!ferryDeckAt(P.x,P.y)){pr.hidden=false;pr.textContent=tr('Vägfärjan går fram och tillbaka. Håll T för att snabbspola.','The road ferry runs back and forth. Hold T to fast-forward.')}
  else if(S.ride){pr.hidden=false;pr.textContent=tr('Håll T för att snabbspola','Hold T to fast-forward')}else pr.hidden=true}

// ================= maps =================
let fogCv=null,fogCtx=null,fogImg=null,fogDirty=true;
function fogSync(){if(!fogCv){fogCv=document.createElement('canvas');fogCv.width=DW;fogCv.height=DH;fogCtx=fogCv.getContext('2d');fogImg=fogCtx.createImageData(DW,DH)}if(!fogDirty)return;const d=fogImg.data;for(let i=0;i<DW*DH;i++){d[4*i]=8;d[4*i+1]=10;d[4*i+2]=14;d[4*i+3]=255-DISC[i]}fogCtx.putImageData(fogImg,0,0);fogDirty=false}
const MAPV={cx:0,cy:0,z:0.5,drag:null};
const DOTC={super:'#5cff5c',fuel:'#ff4a3a',bus:'#f2a200',pier:'#3ff3f3',home:'#ffe81a',church:'#f4f4f4',cafe:'#ff9ad8',lanthandel:'#5cff5c'};
function drawMapTo(c,cx,cy,z,big){const w=c.width,h=c.height;const g=c.getContext('2d');g.fillStyle='#0b0e14';g.fillRect(0,0,w,h);fogSync();
  const toX=x=>(x-cx)*z+w/2,toY=y=>(y-cy)*z+h/2;g.imageSmoothingEnabled=z<1.5;
  if(MAPBASE){g.drawImage(MAPBASE,toX(REG.x0),toY(REG.y0),(REG.x1-REG.x0)*z,(REG.y1-REG.y0)*z)}
  g.drawImage(fogCv,toX(REG.x0),toY(REG.y0),DW*10*z,DH*10*z);
  const D=devicePixelRatio||1;
  for(const p of POIS){if(!discovered(p.x,p.y))continue;const c2=DOTC[p.kind];if(!c2)continue;const X=toX(p.x),Y=toY(p.y);if(X<-10||Y<-10||X>w+10||Y>h+10)continue;g.fillStyle='#000';g.fillRect(X-4*D,Y-4*D,8*D,8*D);g.fillStyle=c2;g.fillRect(X-3*D,Y-3*D,6*D,6*D)}
  for(const F of FERRIES){if(!discovered(F.x,F.y))continue;g.fillStyle='#e8b818';g.fillRect(toX(F.x)-4*D,toY(F.y)-3*D,8*D,6*D)}
  if(big){g.font=`${16*D}px VT323, monospace`;g.textAlign='center';for(const p of PLACES){if(!p.found)continue;const X=toX(p.x),Y=toY(p.y);g.fillStyle='rgba(0,0,0,0.7)';const tw=g.measureText(p.name).width;g.fillRect(X-tw/2-3,Y-14*D,tw+6,16*D);g.fillStyle=p.type==='island'?'#3ff3f3':'#f4f4f4';g.fillText(p.name,X,Y-2*D)}}
  const X=toX(P.x),Y=toY(P.y);g.save();g.translate(X,Y);g.rotate(P.a+Math.PI/2);g.fillStyle='#ffe81a';g.strokeStyle='#000';g.lineWidth=2*D;g.beginPath();g.moveTo(0,-9*D);g.lineTo(6*D,7*D);g.lineTo(0,3*D);g.lineTo(-6*D,7*D);g.closePath();g.stroke();g.fill();g.restore()}
function drawMinimap(){const mm=$('#minimap');const D=devicePixelRatio||1;const sz=Math.round(mm.clientWidth*D);if(mm.width!==sz){mm.width=mm.height=sz}drawMapTo(mm,P.x,P.y,sz/700,false)}
function drawBigMap(){const c=$('#bigmap');const D=devicePixelRatio||1;c.width=Math.round(c.clientWidth*D);c.height=Math.round(c.clientHeight*D);drawMapTo(c,MAPV.cx,MAPV.cy,MAPV.z*D,true)}
function zoomMap(f){MAPV.z=clamp(MAPV.z*f,0.06,6);if(S.map)drawBigMap()}
// zoom keeping the map point under the cursor (or finger) where it is
function zoomMapAt(f,clientX,clientY){const c=$('#bigmap'),r=c.getBoundingClientRect();const px=clientX-r.left-r.width/2,py=clientY-r.top-r.height/2;const wx=MAPV.cx+px/MAPV.z,wy=MAPV.cy+py/MAPV.z;MAPV.z=clamp(MAPV.z*f,0.06,6);MAPV.cx=wx-px/MAPV.z;MAPV.cy=wy-py/MAPV.z;if(S.map)drawBigMap()}
const MPTR=new Map();let mapTap=-1e9;
$('#bigmap').addEventListener('pointerdown',e=>{MPTR.set(e.pointerId,{x:e.clientX,y:e.clientY});try{$('#bigmap').setPointerCapture(e.pointerId)}catch(_){}
  if(MPTR.size===2){const [a,b]=[...MPTR.values()];MAPV.pinch={d:Math.max(10,Math.hypot(a.x-b.x,a.y-b.y)),z:MAPV.z,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};MAPV.drag=null;mapTap=0}else if(MPTR.size===1)MAPV.drag={x:e.clientX,y:e.clientY,cx:MAPV.cx,cy:MAPV.cy,moved:false}});
$('#bigmap').addEventListener('pointermove',e=>{if(MPTR.has(e.pointerId))MPTR.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(MAPV.pinch&&MPTR.size===2){const [a,b]=[...MPTR.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const pz=MAPV.pinch;zoomMapAt(pz.z*d/pz.d/MAPV.z,pz.mx,pz.my);return}
  const d=MAPV.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>4)d.moved=true;MAPV.cx=d.cx-dx/MAPV.z;MAPV.cy=d.cy-dy/MAPV.z;drawBigMap()});
const mapUp=e=>{MPTR.delete(e.pointerId);if(MPTR.size<2)MAPV.pinch=null;const d=MAPV.drag;MAPV.drag=null;if(!d||d.moved||e.type==='pointercancel')return;
  // a double click (or double tap) zooms in on that spot; shift + double click zooms out
  const t=e.timeStamp;if(t-mapTap<400){mapTap=0;zoomMapAt(e.shiftKey?0.5:2,e.clientX,e.clientY)}else mapTap=t};
$('#bigmap').addEventListener('pointerup',mapUp);$('#bigmap').addEventListener('pointercancel',mapUp);
$('#mapov').addEventListener('wheel',e=>{if(!S.map)return;e.preventDefault();zoomMapAt(e.deltaY<0?1.25:0.8,e.clientX,e.clientY)},{passive:false});
$('#mz-in').addEventListener('click',()=>zoomMap(1.5));$('#mz-out').addEventListener('click',()=>zoomMap(1/1.5));$('#mz-x').addEventListener('click',()=>{if(S.map)toggleMap()});
// double click (or double tap) the minimap for the full-size map
{let last=-1e9;$('#minimap').addEventListener('pointerup',e=>{const t=e.timeStamp;if(t-last<400){last=0;if(S.playing&&!S.map&&!menuOpen)toggleMap()}else last=t})}
$('#helpbtn').addEventListener('click',()=>{if(S.playing){if(S.map)toggleMap();if(menuOpen)closeMenu();showHelp()}});
// I: a guide to all the controls
function showHelp(){if(menuOpen){if(menuOpen.help){closeMenu();return}closeMenu()}
  openMenu({help:true,page:'LAZY-TEXT 199',title:tr('KONTROLLER','CONTROLS'),keys:[
    [tr('Röra sig','Moving about')],
    ['W A S D / ← ↑ → ↓',tr('Gå, kör och styr','Walk, drive and steer')],
    ['Shift',tr('Spring. På cykel och skateboard går det fortare','Run. Faster on bikes and skateboards')],
    [tr('Mellanslag','Space'),tr('Hoppa. Kickflip på skateboarden, hopp på cykeln, handbroms i bil, på motorcykel och moped. Stig i helikoptern','Jump. Kickflip on the skateboard, a hop on the bike, the handbrake in cars and on motorbikes and mopeds. Climb in the helicopter')],
    ['Shift',tr('I helikoptern: sjunk','In the helicopter: descend')],
    [tr('← → ↑ ↓ i luften','← → ↑ ↓ in the air'),tr('På cykel, motorcykel, fyrhjuling och skateboard: snurra och volter. Landa rätt väg','On bikes, motorbikes, quads and skateboards: spins and flips. Land the right way round')],
    ['E / Enter',tr('Kliv in och ur, gå in, plocka upp, prata, öppna','Get in and out, go inside, pick up, open')],
    [tr('Saker och fordon','Things and vehicles')],
    ['F',tr('Använd det du håller i: drick, ät, kasta, spruta, tänd ficklampan, skjut med geväret. Tomhänt: tänd en cigg eller ta en prilla','Use what you hold: drink, eat, throw, squirt, switch on the torch, fire the rifle. Empty-handed: light a cigarette or take a pinch of snus')],
    ['Q',tr('Byt vad du håller i (fickan, eller tomma händer)','Switch what you hold (your pocket, or bare hands)')],
    [tr('Dra med musen','Drag the mouse'),tr('Med geväret: sikta upp och ner','With the rifle: aim up and down')],
    ['H',tr('Tuta','Horn')],
    ['R',tr('Byt radiokanal','Change radio station')],
    ['T',tr('Håll inne: tiden går fortare','Hold: time goes faster')],
    [tr('Kartan och spelet','The map and the game')],
    ['M',tr('Kartan. Dubbelklicka på minikartan också','The map. Or double-click the minimap')],
    [tr('På kartan','On the map'),tr('Dra för att flytta. Dubbelklicka, nyp, hjul eller + / − zoomar','Drag to pan. Double-click, pinch, wheel or + / − zooms')],
    ['C',tr('Byt kameravinkel','Change camera angle')],
    ['P',tr('Paus','Pause')],
    ['G',tr('Grafik: hög eller låg','Graphics: high or low')],
    ['L',tr('Svenska / English','Svenska / English')],
    ['↑ ↓ / W S, E',tr('Bläddra och köp eller välj i menyer','Move through menus, buy or choose')],
    ['1–9, Esc',tr('Välj direkt och stäng i menyer','Pick directly and close menus')],
    ['I',tr('Den här guiden','This guide')]],opts:[]})}
addEventListener('resize',()=>{resize();if(S.map)drawBigMap()});

// ================= film grain =================
(function(){const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');const img=g.createImageData(192,192);for(let i=0;i<img.data.length;i+=4){const v=Math.random()*255;img.data[i]=img.data[i+1]=img.data[i+2]=v;img.data[i+3]=255}g.putImageData(img,0,0);const el=$('#grain');el.style.backgroundImage=`url(${c.toDataURL()})`;
  setInterval(()=>{el.style.backgroundPosition=`${Math.floor(Math.random()*192)}px ${Math.floor(Math.random()*192)}px`},80)})();
