
// ================= shops, look, wildlife, birds, fish, ambience =================
// ---------- Lasse's look: hair and dressing gown ----------
S.look={hair:'long',hairCol:'natural',robe:'blue'};S.torch=false;
const HAIR_COL={natural:[1,1,1],blond:[1.9,1.6,0.95],black:[0.32,0.28,0.27],red:[1.9,0.85,0.5],brown:[0.95,0.68,0.46],silver:[1.45,1.5,1.55]};
const ROBE_COL={blue:[1,1,1],red:[1.75,0.62,0.55],green:[0.75,1.15,0.72],brown:[1.25,0.95,0.72],black:[0.42,0.42,0.45],pink:[1.9,1.05,1.2]};
function applyLook(){const h=karl&&karl.userData&&karl.userData.hair;if(!h)return;const L=S.look;
  for(const o of h.long)o.visible=L.hair==='long';if(typeof applyWear==='function')applyWear();
  for(const o of h.bald)o.visible=L.hair!=='shaved'&&L.hair!=='afro';
  const hc=HAIR_COL[L.hairCol]||HAIR_COL.natural;for(const o of [...h.long,...h.bald])o.material.color.setRGB(hc[0],hc[1],hc[2]);
  const rc=ROBE_COL[L.robe]||ROBE_COL.blue;for(const o of h.robe)o.material.color.setRGB(rc[0],rc[1],rc[2])}
function pay(n){if(S.money<n)return false;S.money-=n;return true}
function spawnNear(type,model){const rx=mulberry32((Math.random()*1e9)|0);for(let k=0;k<60;k++){const a=rx()*TAU,d=2.5+rx()*5;const x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;
    if(type==='boat'){if(groundAt(x,y)>-0.8||onPier(x,y))continue}else if(buildingAt(x,y,0.8)||groundAt(x,y)<0.3)continue;
    const v=makeVeh(type,x,y,rx()*TAU,rx);if(model)v.model=model;v.own=true;vAdd(v);updateVehMeshes();return v}return null}
// the nearest open water (not a pier) for a rental boat, searched outwards up to 400 m
function rentWaterNear(x,y){for(let d=6;d<=400;d+=6){const n=Math.max(16,Math.round(d*TAU/6));for(let k=0;k<n;k++){const a=k/n*TAU,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(groundAt(px,py)<-1.2&&!onPier(px,py))return [px,py]}}return null}
function waterNear(x,y,R){for(let k=0;k<24;k++){const a=k/24*TAU;for(const d of [R*0.3,R*0.6,R]){if(groundAt(x+Math.cos(a)*d,y+Math.sin(a)*d)<-0.8)return [x+Math.cos(a)*d,y+Math.sin(a)*d]}}return null}
function advance(min){S.time+=min;if(S.time>=1440){S.time-=1440;S.day++}applyTime()}

// a shop menu that fits what the shop actually is; returns false to fall back to the generic one
function shopMenu(p){const T=p.type||'',nm=p.name.toUpperCase();const O=[];let line='';const page='LAZY-TEXT 215';
  const opt=(sv,en,price,f)=>O.push({t:tr(sv,en)+(price?` (${price} kr)`:''),dis:price>0&&S.money<price,f:()=>{if(price&&!pay(price))return;f();closeMenu()}});
  if(T==='hairdresser'){line=tr('Stolen är varm och saxarna ligger framme. En Hennes-katalog från maj ligger uppslagen. Du klipper dig själv framför spegeln, enligt bilderna på väggen.','The chair is warm and the scissors are laid out. A catalogue from May lies open. You cut your own hair in the mirror, following the pictures on the wall.');
    opt('Putsa och behåll det långa i nacken','Trim it and keep it long at the back',90,()=>{S.look.hair='long';applyLook();toast(tr('Frisören','The hairdresser'),tr('Som vanligt. Fast lite fräschare.','Same as always. Just a bit fresher.'))});
    opt('Snagga det kort runt om','Crop it short all round',120,()=>{S.look.hair='short';applyLook();toast(tr('Snaggad','Cropped'),tr('Det kliar i nacken. Det känns som 1984 igen.','Your neck itches. It feels like 1984 again.'))});
    opt('Raka allt, helt blankt','Shave it all off',80,()=>{S.look.hair='shaved';applyLook();toast(tr('Blankrakad','Clean shaven'),tr('Huvudet glänser i lysrörsljuset.','Your head shines under the strip light.'))});
    opt('Sätt på en afroperuk','Put on an afro wig',150,()=>{S.look.hair='afro';applyLook();toast(tr('Afro','Afro'),tr('Den är enorm. Du ser ut som en discokung från 1977.','It is enormous. You look like a disco king from 1977.'),'#ffd84a')});
    opt('Bleka det blont','Bleach it blond',160,()=>{S.look.hairCol='blond';if(S.look.hair==='shaved')S.look.hair='short';applyLook();toast(tr('Blekt','Bleached'),tr('Det luktar väteperoxid. Du ser ut som en surfare från Torö.','It smells of peroxide. You look like a surfer from Torö.'))});
    opt('Färga det svart','Dye it black',160,()=>{S.look.hairCol='black';if(S.look.hair==='shaved')S.look.hair='short';applyLook();toast(tr('Svart','Black'),tr('Mörkt som en hårdrockare. Bandit skulle gilla det.','Dark like a heavy metal fan. Bandit would approve.'))});
    opt('Färga det rött','Dye it red',160,()=>{S.look.hairCol='red';if(S.look.hair==='shaved')S.look.hair='short';applyLook();toast(tr('Rött','Red'),tr('Kopparrött. Det syns på långt håll. Inte för att någon tittar.','Copper red. It shows from far away. Not that anyone is looking.'))});
    opt('Tona det silvergrått','Tone it silver grey',140,()=>{S.look.hairCol='silver';if(S.look.hair==='shaved')S.look.hair='short';applyLook();toast(tr('Silver','Silver'),tr('Värdigt. Som en kapten på Waxholmsbolaget.','Distinguished. Like a Waxholm boat captain.'))});
    opt('Tvätta ur färgen','Wash the colour out',40,()=>{S.look.hairCol='natural';applyLook();toast(tr('Naturligt','Natural'),tr('Tillbaka till din egen färg.','Back to your own colour.'))})}
  else if(T==='clothes'){line=tr('Klädställningarna står i rader. Det spelar Ace of Base ur en bandspelare bakom disken. Ingen tar betalt, men du lägger pengarna i kassalådan.','The racks stand in rows. Ace of Base plays from a tape deck behind the counter. Nobody takes payment, but you leave the money in the till.');
    const robes=[['red','vinröd','wine red'],['green','skogsgrön','forest green'],['brown','kamelbrun','camel brown'],['black','svart','black'],['pink','laxrosa','salmon pink'],['blue','blå, som din gamla','blue, like your old one']];
    for(const [k,sv,en] of robes)if(S.look.robe!==k)opt(`Byt till en ${sv} morgonrock`,`Change into a ${en} dressing gown`,k==='blue'?60:120,()=>{S.look.robe=k;applyLook();toast(tr('Ny morgonrock','New dressing gown'),tr('Den sitter bra. Tofflorna behåller du.','It fits well. You keep the slippers.'))})}
  else if(T==='dry_cleaning'){line=tr('Påsar med kemtvätt hänger på en skena. Lapparna har namn som ingen längre svarar på.','Bags of dry cleaning hang on a rail. The tickets carry names nobody answers to any more.');
    opt('Lämna in morgonrocken och få den som ny','Hand in the dressing gown and get it back like new',45,()=>{S.look.robe='blue';applyLook();advance(30);toast(tr('Kemtvätt','Dry cleaning'),tr('Du väntar en halvtimme i kalsongerna. Den luktar nytvättat.','You wait half an hour in your underpants. It smells freshly cleaned.'))})}
  else if(T==='optician'){line=tr('Glasögonbågar i alla färger. Ett syntavla hänger på väggen: E, F P, T O Z.','Frames in every colour. An eye chart hangs on the wall: E, F P, T O Z.');
    opt('Läs syntavlan','Read the eye chart',0,()=>toast(tr('Syntavlan','Eye chart'),tr('Du ser ända ner till nästsista raden. Bra nog för att köra.','You can read down to the second-last line. Good enough to drive.')));
    opt('Ta ett par pilotsolglasögon','Take a pair of aviator sunglasses',95,()=>{S.shades=true;toast(tr('Solglasögon','Sunglasses'),tr('Kvällssolen bländar inte längre. Du ser coolare ut än någonsin.','The evening sun no longer dazzles you. You look cooler than ever.'))})}
  else if(T==='bakery'||T==='coffee'||T==='chocolate'||T==='deli'){
    line=T==='chocolate'?tr('Det luktar kakao. Tryfflarna ligger på rad under glaset.','It smells of cocoa. The truffles sit in rows under the glass.'):T==='deli'?tr('Ostar på hyllorna, rökt fisk i kylen. Ett handskrivet kort: "Dagens: gravad lax".','Cheeses on the shelves, smoked fish in the fridge. A handwritten card: "Today: cured salmon".'):tr('Kaffebryggaren är varm. Bullarna ligger under plastkupan.','The coffee maker is warm. The buns sit under the plastic dome.');
    if(T==='chocolate'){opt('Ta en ask tryfflar','Take a box of truffles',35,()=>toast(tr('Choklad','Chocolate'),tr('Du äter dem alla på bryggan. Ingen att dela med.','You eat them all on the jetty. Nobody to share with.')));opt('Ta en varm choklad med grädde','Have a hot chocolate with cream',20,()=>toast(tr('Varm choklad','Hot chocolate'),tr('Mitt i juni. Men det är gott ändå.','In the middle of June. But it is good anyway.')))}
    else if(T==='deli'){opt('Gör en smörgås med gravad lax','Make a cured salmon sandwich',45,()=>toast(tr('Lax','Salmon'),tr('Dill, hovmästarsås och rågbröd. Det smakar midsommar.','Dill, mustard sauce and rye bread. It tastes like midsummer.')));opt('Ta med sill och nypotatis till midsommar','Take herring and new potatoes for midsummer',60,()=>toast(tr('Midsommarmat','Midsummer food'),tr('Du har mat till midsommarafton. Bara gästerna fattas.','You have food for Midsummer Eve. Only the guests are missing.')))}
    else{opt('Ta en kaffe och en kanelbulle','Have a coffee and a cinnamon bun',14,()=>{advance(15);toast(tr('Fika','Coffee break'),tr('Kaffet är starkt. Du sitter vid fönstret och ser ut över vattnet.','The coffee is strong. You sit by the window looking out over the water.'))});
      opt('Ta en prinsesstårta med hem','Take a princess cake home',85,()=>toast(tr('Prinsesstårta','Princess cake'),tr('Grön marsipan och en rosa ros. Du bär den försiktigt.','Green marzipan and a pink rose. You carry it carefully.')));
      opt('Ta en Kalaspuffar-påse för vägen','Take a bag of puffed cereal for the road',12,()=>toast(tr('Snacks','Snacks'),tr('Det prasslar i fickan resten av kvällen.','Your pocket rustles for the rest of the evening.')))}}
  else if(T==='florist'){line=tr('Hinkar med pioner, prästkragar och midsommarblomster. Vattnet är fortfarande friskt.','Buckets of peonies, oxeye daisies and wildflowers. The water is still fresh.');
    opt('Binda en midsommarkrans','Make a midsummer flower crown',40,()=>toast(tr('Midsommarkrans','Flower crown'),tr('Du sätter den på huvudet. Den doftar sommar.','You put it on your head. It smells of summer.')));
    opt('Ta en bukett pioner till din fru','Take a bouquet of peonies for your wife',65,()=>toast(tr('Pioner','Peonies'),tr('Du ställer dem i vatten hemma. Om hon kommer tillbaka.','You will put them in water at home. In case she comes back.')))}
  else if(T==='rental'){line=tr('Hyrcyklarna står i ställ utanför. Nycklarna hänger på en tavla. Prislista: 80 kr per dag.','The rental bikes stand in racks outside. The keys hang on a board. Price list: 80 kr per day.');
    opt('Hyr en tioväxlad racer','Rent a ten-speed racer',80,()=>{const v=spawnNear('bike','Crescent racer');toast(tr('Hyrcykel','Rental bike'),v?tr('Den står utanför dörren.','It is waiting outside the door.'):tr('Ingen plats utanför.','No room outside.'))});
    opt('Hyr en tandemcykel','Rent a tandem',120,()=>{const v=spawnNear('bike','Monark tandem');toast(tr('Tandem','Tandem'),tr('Det andra sätet förblir tomt.','The second seat stays empty.'))})}
  else if(T==='boat'){line=tr('Utombordare, flytvästar och sjökort över Stockholms skärgård. Nycklarna till uthyrningsbåtarna sitter på krokar.','Outboards, life jackets and charts of the Stockholm archipelago. The keys to the rental boats hang on hooks.');
    opt('Hyr en snipa med utombordare','Rent a wooden boat with an outboard',150,()=>{const w=rentWaterNear(P.x,P.y);let v=null;if(w){const ox=P.x,oy=P.y;P.x=w[0];P.y=w[1];v=spawnNear('boat','Snipa (hyrd)');P.x=ox;P.y=oy}
      if(!v){S.money+=150;toast(tr('Hyrbåt','Rental boat'),tr('Ingen båt kunde läggas i här. Du får tillbaka pengarna.','No boat could be put in here. You get your money back.'));return}
      v.fuel=v.max;const dx=v.x-P.x,dy=v.y-P.y,d=Math.round(Math.hypot(dx,dy)),a=Math.atan2(dx,dy)*180/Math.PI,k=((Math.round(a/45)%8)+8)%8;
      toast(tr('Hyrbåt','Rental boat'),tr(`Båten ligger vid vattnet, ${d} m åt ${['norr','nordost','öster','sydost','söder','sydväst','väster','nordväst'][k]}.`,`The boat is waiting at the water, ${d} m to the ${['north','north-east','east','south-east','south','south-west','west','north-west'][k]}.`))});
    opt('Ta ett sjökort','Take a chart',30,()=>{reveal(P.x,P.y,1400);toast(tr('Sjökort','Chart'),tr('Kartan visar nu mer av fjärdarna runt Vaxholm.','Your map now shows more of the waters around Vaxholm.'))})}
  else if(T==='hardware'){line=tr('Spikar i lösvikt, färgburkar och en hylla med ficklampor.','Nails sold by weight, tins of paint and a shelf of torches.');
    opt('Ta en ficklampa och batterier','Take a torch and batteries',49,()=>{S.torch=true;toast(tr('Ficklampa','Torch'),tr('Den lyser framför dig när det skymmer.','It lights the way in front of you when it gets dark.'))});
    opt('Ta en burk Falu rödfärg','Take a tin of Falu red paint',110,()=>toast(tr('Rödfärg','Red paint'),tr('Du kan måla stugan i sommar. Ingen kommer att störa.','You could paint the cottage this summer. Nobody will disturb you.')))}
  else if(T==='toys'){line=tr('Hyllor med Lego, studsbollar och en skateboard i fönstret.','Shelves of Lego, bouncy balls and a skateboard in the window.');
    opt('Ta skateboarden i fönstret','Take the skateboard in the window',190,()=>{spawnNear('skate');toast(tr('Skateboard','Skateboard'),tr('Den ligger utanför dörren.','It is outside the door.'))});
    opt('Ta en vattenpistol','Take a water pistol',25,()=>toast(tr('Vattenpistol','Water pistol'),tr('Ingen att spruta på. Du sprutar på en mås. Den syns inte.','Nobody to squirt. You squirt at a gull. You cannot see it.')))}
  else if(T==='massage'){line=tr('Dämpad belysning, en brits och en kassett med valsång.','Dim lights, a massage table and a tape of whale song.');
    opt('Vila en timme på britsen','Rest for an hour on the table',60,()=>{advance(60);toast(tr('Vila','Rest'),tr('Valarna sjunger. Du somnar nästan.','The whales sing. You almost fall asleep.'))})}
  else return false;
  openMenu({page,title:nm,lines:[{t:line,sub:1}],opts:O});return true}

// ---------- extra places: Hamnkrogen and the boat fuel jetty ----------
function addExtraPOIs(){addJonasPlace();if(typeof addCustomPlaces==='function')try{addCustomPlaces()}catch(e){console.error('places',e)}
  POIS.push({kind:'restaurant',name:'Hamnkrogen',x:58,y:123,r:12});
  POIS.push({kind:'boatfuel',name:tx(['Båtmacken','Boat fuel jetty']),brand:'Preem',x:297,y:-117,r:14})}
function makeSignPost(name){const g=new THREE.Group();const wood=mat(0x4a3424,{roughness:0.9});g.add(bx(0.12,2.8,0.12,wood,0,1.4,0));g.add(bx(1.1,0.08,0.08,wood,0.5,2.7,0));
  const s=makeSign([name],'#1d2b3a','#f2e6c8',1.0,0.5);s.position.set(0.55,2.32,0);s.rotation.y=Math.PI/2;g.add(s);return g}
function makeFuelStation(){const g=new THREE.Group();const red=mat(0xd02018,{roughness:0.5}),wht=mat(0xf0eee8,{roughness:0.6}),grey=mat(0x6a6c70,{metalness:0.4,roughness:0.5}),dark=mat(0x26282c,{roughness:0.7});
  const py=makePylon(['PREEM'],'#f4f2ee','#d02018');g.add(py);
  // canopy on four posts, set back from the road, two pumps underneath
  const cz=7.5;for(const [x,z] of [[-4,cz-2.5],[4,cz-2.5],[-4,cz+2.5],[4,cz+2.5]])g.add(bx(0.3,4.6,0.3,wht,x,2.3,z));
  g.add(bx(10.5,0.7,7,wht,0,4.95,cz));g.add(bx(10.6,0.32,7.1,red,0,4.55,cz));g.add(bx(10.6,0.1,7.1,mat(0x2a5aa8),0,4.35,cz));
  for(const x of [-2,2]){g.add(bx(1.4,0.2,0.8,mat(0x8a8a86),x,0.1,cz));const p=new THREE.Group();p.add(bx(0.9,1.6,0.5,wht,0,0.95,0));p.add(bx(0.92,0.35,0.52,red,0,1.6,0));p.add(bx(0.6,0.3,0.02,dark,0,1.25,0.26));p.add(bx(0.6,0.3,0.02,dark,0,1.25,-0.26));p.add(bx(0.08,0.4,0.12,dark,0.5,1.0,0.1));p.position.set(x,0,cz);g.add(p)}
  // little kiosk behind
  g.add(bx(6,3,4,wht,0,1.5,cz+7));g.add(bx(6.2,0.4,4.2,red,0,3.1,cz+7));g.add(bx(4,1.4,0.05,mat(0x405060,{roughness:0.1,metalness:0.3}),0,1.4,cz+4.98));
  const s=makeSign(['PREEM'],'#d02018','#ffffff',3,0.7);s.position.set(0,3.6,cz+4.95);g.add(s);
  g.userData.side=true;return g}
function makeBoatFuel(){const g=new THREE.Group();const wood=mat(0x7a6248,{roughness:0.95}),post=mat(0x3a2e24,{roughness:0.9}),wht=mat(0xf0eee8,{roughness:0.6}),red=mat(0xd02018,{roughness:0.5});
  // a floating jetty from the shore out into the sound, with a pump and a hut
  g.add(bx(18,0.25,3,wood,-7,0.45,0));for(let x=-16;x<=2;x+=3){g.add(bx(0.22,1.6,0.22,post,x,-0.2,1.6));g.add(bx(0.22,1.6,0.22,post,x,-0.2,-1.6))}
  const p=new THREE.Group();p.add(bx(0.8,1.5,0.5,wht,0,1.3,0));p.add(bx(0.82,0.35,0.52,red,0,1.95,0));p.add(bx(0.1,0.8,0.1,mat(0x222222),0.45,1.2,0));p.position.set(0,0,-0.6);g.add(p);
  g.add(bx(2.4,2.2,2,mat(0xb8261e,{roughness:0.8}),-12,1.65,0));g.add(bx(2.7,0.2,2.3,wht,-12,2.85,0));
  const s=makeSign([tx(['BÅTMACK','BOAT FUEL']),'PREEM'],'#f4f2ee','#d02018',2.4,1.1);s.position.set(-6,2.6,0);s.rotation.y=Math.PI/2;g.add(s);
  g.add(bx(0.12,2.2,0.12,post,-6,1.5,0));
  // 59.40375 N, 18.35574 E: the pump end sits out on the water, the jetty runs back to the nearest shore
  {const X=297,Y=-117;let best=null;for(let k=0;k<32;k++){const a=k/32*TAU;for(let d=4;d<=40;d+=2){if(groundAt(X+Math.cos(a)*d,Y+Math.sin(a)*d)>0.2){if(!best||d<best.d)best={d,a};break}}}
    const lx=best?Math.cos(best.a):-1,ly=best?Math.sin(best.a):0;let px=X,py=Y;if(best&&best.d>18){px=X+lx*(best.d-16);py=Y+ly*(best.d-16)}
    g.position.set(px,0,py);g.rotation.y=Math.atan2(ly,-lx)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}

function extraPOIMenu(p){if(eggMenu(p))return true;if(p.kind==='rifle')return rifleMenu(p);
  if(p.kind==='treasure'){openTreasure(p);return true}
  if(p.kind==='sub'){openMenu({page:'LAZY-TEXT 194',title:tr('UBÅTEN','THE SUBMARINE'),lines:[{t:tr('Du klättrar nerför stegen genom luckan. Det luktar diesel, kall kålsoppa och gamla strumpor. Några röda nödlampor lyser fortfarande. Besättningen är borta.','You climb down the ladder through the hatch. It smells of diesel, cold cabbage soup and old socks. A few red emergency lamps are still on. The crew is gone.'),sub:1},{t:tr('På en brits i officersmässen ligger en tummad tidning. Under britsen står en flaska vodka.','On a bunk in the wardroom lies a well-thumbed magazine. Under the bunk stands a bottle of vodka.')}],opts:[
    {t:tr('Ta tidningen','Take the magazine'),f:()=>{closeMenu();give('magazine');toast(tr('Bögtidning','Gay magazine'),tr('En rysk gaytidning. Sidorna är tummade, någon i besättningen har läst den många gånger. Tryck F för att bläddra.','A Russian gay magazine. The pages are well thumbed, someone in the crew has read it many times. Press F to leaf through it.'),'#f07ab0')}},
    {t:tr('Ta vodkaflaskan','Take the bottle of vodka'),f:()=>{closeMenu();give('vodka');toast(tr('Vodka','Vodka'),tr('Halvfull. Etiketten är på ryska. Den smakar som den luktar.','Half full. The label is in Russian. It tastes the way it smells.'),'#f4f0e6')}},
    {t:tr('Titta in i kontrollrummet','Look into the control room'),f:()=>{closeMenu();toast(tr('Kontrollrummet','The control room'),tr('Mätare, rattar och ett sjökort över Stockholms skärgård med blyertsstreck ända in till Vaxholm. Någon har ritat ett frågetecken vid Oxdjupet.','Gauges, wheels and a chart of the Stockholm archipelago with pencil lines all the way in to Vaxholm. Someone has drawn a question mark at Oxdjupet.'),'#ff5040')}}]});return true}
  if(p.kind==='fika'){openMenu({page:'LAZY-TEXT 121',title:tr('LUSTHUSET','THE GAZEBO'),lines:[{t:tr('På bordet står en termos kaffe och det ligger kanelbullar under en kökshandduk. En lapp: "Ta för dig, det är gratis."','On the table there is a thermos of coffee and cinnamon buns under a tea towel. A note: "Help yourself, it is free."'),sub:1}],opts:[
    {t:tr('Ta en kopp kaffe','Take a cup of coffee'),f:()=>{closeMenu();give('mug');toast(tr('Fika','Fika'),tr('Gratis kaffe smakar alltid bäst.','Free coffee always tastes best.'))}},
    {t:tr('Ta en kanelbulle','Take a cinnamon bun'),f:()=>{closeMenu();give('bun');toast(tr('Fika','Fika'),tr('Nybakad. Av vem, undrar du.','Freshly baked. By whom, you wonder.'))}},
    {t:tr('Sätt dig på bänken en stund','Sit on the bench for a while'),f:()=>{closeMenu();advance(20);toast(tr('Fika','Fika'),tr('Du tittar ut över vattnet. Bastun står längst ut på bryggan.','You look out over the water. The sauna stands at the end of the jetty.'))}}]});return true}
  if(p.kind==='vega'){openMenu({page:'LAZY-TEXT 122',title:tr('STUGAN PÅ VEGA','THE COTTAGE AT VEGA'),lines:[{t:tr('Den röda stugan är olåst. I köket puttrar perkolatorn och det står en burk hallongrottor på vaxduken. Inne i stugan sprakar en brasa i den öppna spisen, fast ingen är hemma.','The red cottage is unlocked. The percolator bubbles in the kitchen and there is a tin of raspberry biscuits on the oilcloth. Inside, a fire crackles in the open fireplace, though nobody is home.'),sub:1}],opts:[
    {t:tr('Fika i köket','Have a fika in the kitchen'),f:()=>{closeMenu();advance(20);give('mug');toast(tr('Fika på Vega','Fika at Vega'),tr('Kaffet är starkt och hallongrottorna smular. Göken hörs från skogen.','The coffee is strong and the biscuits crumble. A cuckoo calls from the forest.'),'#c0503a')}},
    {t:tr('Värm dig vid brasan','Warm yourself by the fire'),f:()=>{closeMenu();advance(40);toast(tr('Vid brasan','By the fire'),tr('Du sjunker ner i fåtöljen framför den öppna spisen. Björkveden sprakar, kinderna blir varma och kläderna torra. Väggklockan tickar.','You sink into the armchair in front of the fireplace. The birch logs crackle, your cheeks warm up and your clothes dry. The wall clock ticks.'),'#e07a2a')}},
    {t:tr('Ta en hallongrotta med dig','Take a raspberry biscuit with you'),f:()=>{closeMenu();give('bun');toast(tr('Vega','Vega'),tr('Du stoppar den i fickan på morgonrocken. Nej, i handen.','You put it in your dressing gown pocket. No, in your hand.'))}}]});return true}
  if(p.kind==='sauna'){openMenu({page:'LAZY-TEXT 120',title:tr('BASTUN','THE SAUNA'),lines:[{t:tr('Den gula bastun står på bryggan längst ut, bredvid pontonen. Kaminen är redan varm och veden ligger i korgen.','The yellow sauna stands on the jetty at the far end, next to the pontoon. The stove is already warm and the wood is in the basket.'),sub:1}],opts:[{t:tr('Bada bastu','Have a sauna'),f:startSauna},{t:tr('Ta en kall öl ur hinken vid dörren','Take a cold beer from the bucket by the door'),f:()=>{closeMenu();give('beer');toast(tr('Bastuöl','Sauna beer'),tr('Den har legat i en zinkhink med sjövatten. Iskall. Det är så det ska vara.','It has been sitting in a zinc bucket of lake water. Ice cold. That is how it should be.'),'#ff9a40')}},{t:tr('Hoppa i sjön från flotten','Jump in the water from the float'),f:()=>{closeMenu();P.mode='swim';P.x=JP.sauna.x+3.5;P.y=JP.sauna.y;P.h=0;splash(P.x,P.y,1.2);toast(tr('Plask','Splash'),tr('Vattnet är 17 grader. Det känns som 4.','The water is 17 degrees. It feels like 4.'),'#3ff3f3')}}]});return true}
  if(p.kind==='badbar'){const cock=(k,pr,sv,en)=>({t:tr(`${sv} (${pr} kr)`,`${en} (${pr} kr)`),dis:S.money<pr,f:()=>{pay(pr);closeMenu();give(k);toast(tr('Baren på Badholmen','The bar on Badholmen'),tr('Du lägger pengarna i glasburken på disken och blandar själv. Isen klirrar i takt med basen.','You put the money in the glass jar on the counter and mix it yourself. The ice clinks in time with the bass.'),'#ff60e0')}});
    openMenu({page:'LAZY-TEXT 296 · BADHOLMEN',title:tr('BAREN PÅ BADHOLMEN','THE BAR ON BADHOLMEN'),lines:[{t:tr('Discoljusen blinkar och musiken dunkar ut över vattnet, men dansgolvet är tomt. Bakom disken står flaskorna framdukade och en lapp: "Blanda själv. Pengarna i burken."','The disco lights flash and the music thumps out over the water, but the dance floor is empty. Behind the counter the bottles are lined up with a note: "Mix it yourself. Money in the jar."'),sub:1}],opts:[
      cock('cock_blue',59,'Blue Lagoon','Blue Lagoon'),cock('cock_sunrise',65,'Tequila Sunrise','Tequila Sunrise'),cock('cock_pina',69,'Piña Colada','Piña Colada'),cock('cock_gt',55,'Gin och tonic','Gin and tonic'),
      {t:tr('Dansa en stund ensam','Dance on your own for a while'),f:()=>{closeMenu();startDance()}}]});return true}
  if(p.kind==='chinese'){openMenu({page:'LAZY-TEXT 237 · GYLLENE DRAKEN',title:tr('KINARESTAURANGEN GYLLENE DRAKEN','THE GOLDEN DRAGON CHINESE RESTAURANT'),lines:[{t:tr('Röda lyktor, ett akvarium med en ensam guldfisk och en vinkande guldkatt vid kassan. På varje bord står en skål med räkchips. I köket fräser woken, men ingen syns till. En lapp vid kassan: "Lägg pengarna i katten."','Red lanterns, an aquarium with one lonely goldfish and a waving golden cat by the till. Every table has a bowl of prawn crackers. The wok sizzles in the kitchen, but nobody is there. A note by the till: "Put the money in the cat."'),sub:1}],opts:[
    {t:tr('Fyra små rätter (69 kr)','Four small dishes (69 kr)'),dis:S.money<69,f:()=>{pay(69);advance(40);closeMenu();toast('Gyllene Draken',tr('Vårrullar, sötsur fläskfilé, biff med bambuskott och kyckling med cashewnötter, i fyra små skålar på en snurrbricka. Ris så det räcker till hela Vaxholm.','Spring rolls, sweet and sour pork, beef with bamboo shoots and chicken with cashews, in four little bowls on a lazy Susan. Rice enough for the whole of Vaxholm.'),'#f2c440')}},
    {t:tr('Fyla små lättöl (40 kr)','Fyla små lättöl, four small light beers (40 kr)'),dis:S.money<40,f:()=>{pay(40);advance(25);closeMenu();give('lattol');toast('Gyllene Draken',tr('Fyra små lättöl på en röd bricka. Du dricker tre vid bordet och tar den fjärde med dig ut.','Four small light beers on a red tray. You drink three at the table and take the fourth out with you.'),'#f2c440')}},
    {t:tr('Ta en lyckokaka','Take a fortune cookie'),f:()=>{closeMenu();const F=[['Du kommer att hitta det du letar efter. Kanske på kartan.','You will find what you are looking for. Perhaps on the map.'],['En långresa över vatten väntar dig. Den går klockan kvart över.','A long journey over water awaits you. It leaves at quarter past.'],['Den som pantar burkar samlar skatter.','He who returns cans gathers treasure.']];const q=F[Math.floor(Math.random()*F.length)];toast(tr('Lyckokakan','The fortune cookie'),tr(q[0],q[1]),'#f2c440')}}]});return true}
  if(p.kind==='restaurant'){openMenu({page:'LAZY-TEXT 230',title:'HAMNKROGEN',lines:[{t:tr('Borden är dukade på verandan mot hamnen. Ljusen i lyktorna har brunnit ner. I köket står grytorna kvar på spisen.','The tables are laid on the veranda facing the harbour. The candles in the lanterns have burned down. In the kitchen the pots are still on the stove.'),sub:1}],opts:[
    {t:tr('Ät toast Skagen och en öl på verandan (95 kr)','Have toast Skagen and a beer on the veranda (95 kr)'),dis:S.money<95,f:()=>{pay(95);advance(45);closeMenu();toast('Hamnkrogen',tr('Räkorna är färska. Solen går ner bakom Kastellet medan du äter.','The prawns are fresh. The sun sets behind the fortress while you eat.'))}},
    {t:tr('Ta en kaffe och en kaka (25 kr)','Have a coffee and a biscuit (25 kr)'),dis:S.money<25,f:()=>{pay(25);advance(15);closeMenu();toast('Hamnkrogen',tr('Du sitter ensam på verandan och lyssnar på måsarna.','You sit alone on the veranda listening to the gulls.'))}}]});return true}
  if(p.kind==='boatfuel'){const v=P.veh;const can=v&&v.type==='boat';const need=can?v.max-v.fuel:0;const price=8.4;const cost=Math.ceil(need*price);
    openMenu({page:'LAZY-TEXT 261 · BÅTMACKEN',title:tr('BÅTMACKEN · PREEM MARIN','BOAT FUEL · PREEM MARINE'),lines:[{t:tr('Bensin till utombordare: 8,40 kr/l. Pumpen tar sedlar. Mitt emot ligger Kastellet.','Outboard petrol: 8.40 kr/l. The pump takes banknotes. Across the sound lies the fortress.'),sub:1},can?tr(`Tanken rymmer ${Math.round(need)} l till.`,`The tank takes ${Math.round(need)} l more.`):tr('Lägg till med en båt för att tanka.','Come alongside in a boat to fill up.')],opts:[
      {t:can?tr(`Tanka fullt (${cost} kr)`,`Fill up (${cost} kr)`):tr('Tanka båten','Fill up the boat'),dis:!can||need<0.5||S.money<1,f:()=>{const l=Math.min(need,S.money/price);v.fuel+=l;S.money-=l*price;toast(tr('Tankat','Filled up'),tr(`${Math.round(l)} liter för ${Math.round(l*price)} kr.`,`${Math.round(l)} litres for ${Math.round(l*price)} kr.`),'#5cff5c');closeMenu()}},
      {t:tr('Köp en glass i kiosken (12 kr)','Buy an ice cream at the kiosk (12 kr)'),dis:S.money<12,f:()=>{pay(12);closeMenu();toast(tr('Glass','Ice cream'),tr('En Sandwich. Du äter den på bryggkanten.','An ice cream sandwich. You eat it on the edge of the jetty.'))}}]});return true}
  return false}

// ---------- wildlife on Skarpö and Rindö ----------
let ISLE=null;const ANIMALS=[];
function isleAt(x,y){if(!ISLE)return 0;const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);if(i<0||j<0||i>=CW||j>=CHH)return 0;return ISLE[j*CW+i]}
function floodIsle(sx,sy,id){let i0=Math.floor((sx-REG.x0)/CS),j0=Math.floor((sy-REG.y0)/CS);let k0=-1;
  for(let r=0;r<40&&k0<0;r++)for(let a=-r;a<=r&&k0<0;a++)for(let b=-r;b<=r;b++){const i=i0+a,j=j0+b;if(i<0||j<0||i>=CW||j>=CHH)continue;const k=j*CW+i;if(COV[k]!==0&&!ISLE[k]){k0=k;break}}
  if(k0<0)return [];const MAX=600000;const q=new Int32Array(MAX);let h=0,t=0;q[t++]=k0;ISLE[k0]=id;const hab=[];
  while(h<t){const k=q[h++];const c=COV[k];if((c===C_FOREST||c===C_NAT||c===C_SCRUB||c===C_GRASS||c===C_FARM)&&(k%7===0))hab.push(k);const i=k%CW;
    for(const n of [k-1,k+1,k-CW,k+CW]){if(n<0||n>=COV.length)continue;if((n===k-1&&i===0)||(n===k+1&&i===CW-1))continue;if(COV[n]===0||ISLE[n])continue;if(t>=MAX)break;ISLE[n]=id;q[t++]=n}}
  return hab}
const SPECIES={
  deer:{len:1.15,bh:0.5,bw:0.38,leg:0.62,neck:0.42,head:0.24,col:0x8c5a34,belly:0xd8c0a0,walk:1.3,run:11,flee:34,scale:1},
  fox:{len:0.72,bh:0.3,bw:0.24,leg:0.32,neck:0.16,head:0.2,col:0xc8622a,belly:0xf0e6d8,walk:1.6,run:9,flee:24,scale:1},
  badger:{len:0.78,bh:0.32,bw:0.36,leg:0.17,neck:0.06,head:0.2,col:0x7a7672,belly:0x2a2826,walk:0.9,run:4.5,flee:12,scale:1},
  moose:{len:2.5,bh:1.0,bw:0.75,leg:1.15,neck:0.6,head:0.62,col:0x3a2a20,belly:0x6a5a4a,walk:1.4,run:8,flee:16,scale:1},
  hare:{len:0.5,bh:0.25,bw:0.2,leg:0.2,neck:0.07,head:0.15,col:0x8a7456,belly:0xe6dccb,walk:1.1,run:13,flee:18,scale:1}};
function ell(rx,ry,rz,m,x,y,z,seg){const g=new THREE.SphereGeometry(1,seg||14,Math.max(6,(seg||14)*0.7|0));g.scale(rx,ry,rz);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;return o}
function cyl(r0,r1,h,m,seg){const g=new THREE.CylinderGeometry(r0,r1,h,seg||7);g.translate(0,-h/2,0);const o=new THREE.Mesh(g,m);o.castShadow=true;return o}
function makeAnimalMesh(kind){const sp=SPECIES[kind];const g=new THREE.Group();const fur=mat(sp.col,{roughness:0.95}),bel=mat(sp.belly,{roughness:0.95}),blk=mat(0x1a1612,{roughness:0.8}),wht=mat(0xf2efe6,{roughness:0.9});
  const L=sp.len,H=sp.leg,bh=sp.bh,bw=sp.bw;const by=H+bh*0.42;
  // body: chest, barrel and haunch blended
  g.add(ell(L*0.5,bh*0.5,bw*0.5,fur,0,by,0,16));g.add(ell(L*0.3,bh*0.55,bw*0.52,fur,L*0.22,by+bh*0.04,0));g.add(ell(L*0.28,bh*0.5,bw*0.5,fur,-L*0.26,by+bh*0.03,0));
  g.add(ell(L*0.38,bh*0.25,bw*0.4,bel,0,by-bh*0.3,0));
  if(kind==='moose')g.add(ell(L*0.22,bh*0.35,bw*0.3,fur,L*0.24,by+bh*0.4,0));
  if(kind==='deer')g.add(ell(0.08,0.14,0.15,wht,-L*0.5,by+0.04,0));
  // legs on pivots: [front L, front R, back L, back R]
  const legs=[];for(const [fx,fz] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const pv=new THREE.Group();pv.position.set(fx*L*0.36,by-bh*0.1,fz*bw*0.28);
    const up=cyl(kind==='badger'?0.06:H*0.09,H*0.06,(by-bh*0.1)*0.55,fx<0&&kind!=='badger'?fur:fur);pv.add(up);
    const lo=cyl(H*0.05,H*0.035,(by-bh*0.1)*0.47,kind==='fox'||kind==='badger'?blk:fur);lo.position.y=-(by-bh*0.1)*0.53;pv.add(lo);
    const hoof=ell(H*0.05,0.03*sp.leg+0.015,H*0.04,blk,0.01,-(by-bh*0.1)+0.02,0,6);pv.add(hoof);
    g.add(pv);legs.push(pv)}
  // neck and head on one pivot so it can drop to graze
  const hp=new THREE.Group();hp.position.set(L*0.42,by+bh*0.2,0);g.add(hp);
  const nk=sp.neck;const ng=new THREE.CylinderGeometry(bw*0.2,bw*0.32,nk+0.08,8);const nm=new THREE.Mesh(ng,fur);nm.castShadow=true;
  const na=kind==='badger'?0.25:kind==='fox'?0.75:0.95;nm.position.set(Math.sin(na)*nk*0.5*0.6,Math.cos(na)*nk*0.5,0);nm.rotation.z=-na*0.6;hp.add(nm);
  const hx=Math.sin(na)*nk*0.6+sp.head*0.25,hy=Math.cos(na)*nk;const hd=new THREE.Group();hd.position.set(hx,hy,0);hp.add(hd);
  const hs=sp.head;hd.add(ell(hs*0.55,hs*0.42,hs*0.4,kind==='badger'?wht:fur,0,0,0,12));
  if(kind==='badger'){for(const z of [-1,1])hd.add(ell(hs*0.7,hs*0.16,hs*0.1,blk,hs*0.15,hs*0.08,z*hs*0.2,8));hd.add(ell(hs*0.5,hs*0.22,hs*0.22,wht,hs*0.6,-hs*0.1,0,8))}
  const snoutC=kind==='fox'?fur:kind==='badger'?wht:kind==='moose'?fur:bel;
  const sn=ell(hs*(kind==='moose'?0.62:kind==='fox'?0.55:0.45),hs*(kind==='moose'?0.34:0.22),hs*(kind==='moose'?0.3:0.2),snoutC,hs*(kind==='moose'?0.75:0.65),-hs*0.12,0,10);hd.add(sn);
  hd.add(ell(hs*0.08,hs*0.07,hs*0.09,blk,hs*(kind==='moose'?1.32:1.12),-hs*0.12,0,6));
  for(const z of [-1,1])hd.add(ell(hs*0.06,hs*0.06,hs*0.04,blk,hs*0.3,hs*0.12,z*hs*0.33,6));
  if(kind!=='badger')for(const z of [-1,1]){const hr=kind==='hare';const e=new THREE.Mesh(new THREE.ConeGeometry(hs*(kind==='fox'?0.17:hr?0.13:0.2),hs*(kind==='fox'?0.45:kind==='moose'?0.35:hr?1.55:0.55),5),kind==='fox'?blk:fur);e.position.set(-hs*(hr?0.3:0.15),hs*(hr?0.9:0.48),z*hs*(hr?0.15:0.24));e.rotation.x=z*(hr?0.18:0.35);if(hr){e.rotation.z=0.35;const tip=ell(hs*0.07,hs*0.12,hs*0.06,blk,0,hs*0.7,0,5);e.add(tip)}e.castShadow=true;hd.add(e)}
  if(kind==='fox')hd.add(ell(hs*0.3,hs*0.15,hs*0.3,wht,hs*0.35,-hs*0.25,0,8));
  if(kind==='moose'){hd.add(ell(hs*0.12,hs*0.3,hs*0.1,fur,hs*0.4,-hs*0.6,0,6));
    // June: young antlers still in velvet
    for(const z of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.06,0.35,6),mat(0x5a4636,{roughness:1}));a.position.set(-hs*0.05,hs*0.55,z*hs*0.3);a.rotation.x=z*0.7;hd.add(a);
      const pl=ell(0.22,0.05,0.16,mat(0x5a4636,{roughness:1}),-hs*0.05,hs*0.72,z*hs*0.55,8);pl.rotation.x=z*0.4;hd.add(pl)}}
  if(kind==='deer'&&Math.random()<0.5)for(const z of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.02,0.2,5),mat(0x6a5038,{roughness:1}));a.position.set(0,hs*0.5,z*hs*0.12);a.rotation.x=z*0.2;hd.add(a)}
  // tail
  const tl=new THREE.Group();tl.position.set(-L*0.5,by+bh*0.15,0);g.add(tl);
  if(kind==='fox'){const t=ell(0.32,0.09,0.09,fur,-0.28,-0.08,0,10);t.rotation.z=0.35;tl.add(t);tl.add(ell(0.07,0.06,0.06,wht,-0.58,-0.2,0,6))}
  else if(kind==='badger')tl.add(ell(0.1,0.04,0.06,fur,-0.06,0,0,6));else if(kind==='hare')tl.add(ell(0.05,0.05,0.05,wht,-0.01,0.02,0,6));else tl.add(ell(0.05,0.07,0.04,kind==='deer'?wht:fur,-0.03,-0.02,0,6));
  g.userData={legs,head:hp,tail:tl};return g}
function buildWildlife(){ISLE=new Uint8Array(CW*CHH);
  const homes=[{id:1,x:START.x,y:START.y,n:{deer:6,fox:3,badger:3}},{id:2,x:2800,y:800,n:{deer:10,fox:4,badger:4,moose:1}},
    // the Bogesund forest west of Vaxholm: full of animals
    {id:3,x:-3600,y:1550,R:2100,forest:true,n:{deer:34,hare:20,fox:9,badger:8,moose:7}}];
  const rx=mulberry32(6170);
  const HABS={};let nid=1;
  for(const H of homes){let id=isleAt(H.x,H.y);if(!id){id=nid++;HABS[id]=floodIsle(H.x,H.y,id)}else if(!HABS[id])HABS[id]=[];
    // Skarpö and Rindö can touch in the land data, so each one's animals start within its own radius of the seed
    const R=H.R||(H.id===1?900:1900);const hab=HABS[id].filter(k=>Math.hypot(REG.x0+(k%CW+0.5)*CS-H.x,REG.y0+(Math.floor(k/CW)+0.5)*CS-H.y)<R);H.id=id;if(hab.length<20)continue;
    for(const [kind,n] of Object.entries(H.n))for(let c=0;c<n;c++){for(let k=0;k<300;k++){const cell=hab[Math.floor(rx()*hab.length)];const x=REG.x0+(cell%CW+0.5)*CS,y=REG.y0+(Math.floor(cell/CW)+0.5)*CS;
        if(groundAt(x,y)<0.8||buildingAt(x,y,6))continue;const cv=COV[cell];if((kind==='moose'||kind==='badger')&&cv!==C_FOREST&&k<250)continue;if(H.forest&&cv!==C_FOREST&&cv!==C_NAT&&k<220)continue;
        if(kind==='moose'&&nearRoad(x,y,90,DRIVEF)&&k<280)continue;if(kind==='deer'&&cv===C_RES&&k<200)continue;
        ANIMALS.push({kind,isle:H.id,x,y,a:rx()*TAU,spd:0,tx:x,ty:y,st:'idle',t:rx()*6,ph:rx()*10,graze:0,mesh:null,sp:SPECIES[kind]});break}}}}
function animalOK(A,x,y){return isleAt(x,y)===A.isle&&groundAt(x,y)>0.5&&!buildingAt(x,y,1.2)&&!onBridge(x,y,groundAt(x,y))}
function updateWildlife(dt){const pv=P.veh;const scare=pv&&(pv.type==='car'||pv.type==='mc'||pv.type==='moped')?1.7:1;
  for(const A of ANIMALS){const d=Math.hypot(A.x-P.x,A.y-P.y);if(A.dead){deadAnimal(A,dt,d);continue}if(d>900){if(A.mesh){A.mesh.visible=false}continue}
    const sp=A.sp;A.t-=dt;
    if(d<sp.flee*scare&&!S.ride&&A.st!=='flee'&&(P.mode!=='ride')){A.st='flee';A.t=4+Math.random()*3;
      const aw=Math.atan2(A.y-P.y,A.x-P.x)+(Math.random()-0.5)*0.8;const fd=A.kind==='moose'?40:90;let ok=false;for(let k=0;k<10&&!ok;k++){const aa=aw+(k%2?1:-1)*k*0.3;const x=A.x+Math.cos(aa)*fd,y=A.y+Math.sin(aa)*fd;if(animalOK(A,x,y)){A.tx=x;A.ty=y;ok=true}}if(!ok){A.tx=A.x;A.ty=A.y}}
    if(A.t<=0){if(A.st==='walk'||A.st==='flee'){A.st='idle';A.t=3+Math.random()*9}else{A.st='walk';A.t=10+Math.random()*14;for(let k=0;k<12;k++){const aa=Math.random()*TAU,dd=15+Math.random()*60;const x=A.x+Math.cos(aa)*dd,y=A.y+Math.sin(aa)*dd;if(animalOK(A,x,y)){A.tx=x;A.ty=y;break}}}}
    let want=0;if(A.st!=='idle'){const dx=A.tx-A.x,dy=A.ty-A.y,L=Math.hypot(dx,dy);if(L<1.5){A.st='idle';A.t=2+Math.random()*8}else{const ta=Math.atan2(dy,dx);let da=ta-A.a;da=Math.atan2(Math.sin(da),Math.cos(da));A.a+=clamp(da,-2.5*dt,2.5*dt);want=A.st==='flee'?sp.run*(A.kind==='moose'&&d>12?0.45:1):sp.walk}}
    A.spd+=(want-A.spd)*Math.min(1,dt*(A.st==='flee'?3:1.5));
    if(A.spd>0.05){const nx=A.x+Math.cos(A.a)*A.spd*dt,ny=A.y+Math.sin(A.a)*A.spd*dt;if(animalOK(A,nx,ny)){A.x=nx;A.y=ny}else{A.st='idle';A.t=1+Math.random()*3;A.a+=Math.PI*(0.5+Math.random())}}
    A.graze+=((A.st==='idle'&&A.kind!=='badger'?1:0)-A.graze)*Math.min(1,dt*1.2);
    if(d<420){if(!A.mesh){A.mesh=makeAnimalMesh(A.kind);scene.add(A.mesh)}const m=A.mesh;m.visible=true;
      const gh=groundAt(A.x,A.y);m.position.set(A.x,gh,A.y);m.rotation.y=-A.a;
      const g2=groundAt(A.x+Math.cos(A.a)*sp.len*0.5,A.y+Math.sin(A.a)*sp.len*0.5),g1=groundAt(A.x-Math.cos(A.a)*sp.len*0.5,A.y-Math.sin(A.a)*sp.len*0.5);m.rotation.z=Math.atan2(g2-g1,sp.len)*0.8;
      const run=A.spd/sp.walk;A.ph+=dt*(A.st==='flee'?A.spd/(sp.leg*0.9):A.spd/(sp.leg*0.55)+0.0);const amp=Math.min(0.55,0.32*Math.min(1,run))+(A.st==='flee'?0.25:0);const u=m.userData;
      const gal=A.st==='flee'&&A.kind!=='badger'&&A.kind!=='moose';
      for(let i=0;i<4;i++){const off=gal?(i<2?0:Math.PI*0.85)+(i%2)*0.35:[0,Math.PI,Math.PI,0][i];u.legs[i].rotation.z=Math.sin(A.ph+off)*amp}
      if(gal)m.position.y+=Math.abs(Math.sin(A.ph))*0.12*sp.leg;
      u.head.rotation.z=-A.graze*(A.kind==='fox'?0.6:1.05)+Math.sin(CLOCK.t*0.7+A.ph)*0.04+(A.st==='flee'?0.15:0);
      u.tail.rotation.z=A.kind==='fox'?(A.st==='flee'?0.25:-0.25):Math.sin(CLOCK.t*3+A.ph)*0.15}
    else if(A.mesh)A.mesh.visible=false}}

// ---------- birds: gulls over the water, swifts in the evening air ----------
const BIRDS=[];
function makeGull(dark){const g=new THREE.Group();const w=mat(dark?0x2a2624:0xf4f2ee,{roughness:0.8}),gr=mat(dark?0x1e1a18:0xa8b0b8,{roughness:0.8}),bk=mat(0x1a1a1a),yl=mat(0xe8c040);
  const s=dark?0.55:1;g.add(ell(0.24*s,0.08*s,0.08*s,w,0,0,0,10));g.add(ell(0.08*s,0.07*s,0.065*s,w,0.22*s,0.04*s,0,8));
  if(!dark){const bkm=new THREE.Mesh(new THREE.ConeGeometry(0.018,0.08,5),yl);bkm.rotation.z=-Math.PI/2;bkm.position.set(0.32,0.03,0);g.add(bkm)}
  const tail=new THREE.Mesh(new THREE.BoxGeometry(0.12*s,0.01,0.1*s),w);tail.position.set(-0.26*s,0,0);g.add(tail);
  const wings=[];for(const z of [-1,1]){const pv=new THREE.Group();pv.position.set(0.02,0.03*s,z*0.05*s);const shp=new THREE.Shape();
      if(dark){shp.moveTo(0,0);shp.quadraticCurveTo(0.1,0.25,-0.12,0.42);shp.quadraticCurveTo(-0.02,0.2,-0.1,0)}else{shp.moveTo(0.06,0);shp.lineTo(0.05,0.35);shp.lineTo(-0.06,0.68);shp.lineTo(-0.14,0.6);shp.lineTo(-0.12,0.3);shp.lineTo(-0.1,0)}
      const geo=new THREE.ShapeGeometry(shp);geo.rotateX(z>0?Math.PI/2:-Math.PI/2);const wm=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:dark?0x1e1a18:0xc8ccd2,roughness:0.8,side:THREE.DoubleSide}));
      wm.castShadow=true;pv.add(wm);if(!dark){const tip=ell(0.05,0.005,0.05,bk,-0.1,0,z*0.62,6);pv.add(tip)}g.add(pv);wings.push(pv)}
  g.userData.wings=wings;return g}
function initBirds(){for(let i=0;i<7;i++){const m=makeGull(false);scene.add(m);BIRDS.push({kind:'gull',m,cx:P.x,cy:P.y,r:20+Math.random()*40,h:12+Math.random()*25,ph:Math.random()*TAU,w:(0.12+Math.random()*0.12)*(Math.random()<0.5?1:-1),fl:Math.random()*10,glide:0})}
  for(let i=0;i<9;i++){const m=makeGull(true);scene.add(m);BIRDS.push({kind:'swift',m,cx:P.x,cy:P.y,r:15+Math.random()*30,h:8+Math.random()*18,ph:Math.random()*TAU,w:0.7+Math.random()*0.6,fl:Math.random()*10,glide:0,q:Math.random()*TAU})}}
function updateBirds(dt){if(!BIRDS.length)initBirds();const t=CLOCK.t;const night=TOD.night||0;
  for(const B of BIRDS){const dc=Math.hypot(B.cx-P.x,B.cy-P.y);
    if(dc>220){// move the flock centre to somewhere near the player: gulls over water, swifts anywhere
      for(let k=0;k<10;k++){const a=Math.random()*TAU,d=40+Math.random()*120;const x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(B.kind==='gull'&&groundAt(x,y)>-0.5&&k<9)continue;B.cx=x;B.cy=y;break}}
    B.ph+=B.w*dt*(B.kind==='swift'?1:1);let x,y,h,yaw,bank;
    if(B.kind==='gull'){x=B.cx+Math.cos(B.ph)*B.r;y=B.cy+Math.sin(B.ph)*B.r;h=Math.max(groundAt(x,y),0)+B.h+Math.sin(t*0.3+B.fl)*3;yaw=B.ph+Math.sign(B.w)*Math.PI/2;bank=-Math.sign(B.w)*0.35}
    else{const q=B.q+t*0.13;x=B.cx+Math.cos(B.ph)*B.r+Math.sin(B.ph*2.3+q)*8;y=B.cy+Math.sin(B.ph*1.3)*B.r*0.7+Math.cos(B.ph*1.7)*8;h=Math.max(groundAt(x,y),0)+B.h+Math.sin(B.ph*3.1)*4;
      const dx=-Math.sin(B.ph)*B.r+Math.cos(B.ph*2.3+q)*8*2.3,dy=Math.cos(B.ph*1.3)*B.r*0.7*1.3-Math.sin(B.ph*1.7)*8*1.7;yaw=Math.atan2(dy,dx);bank=Math.sin(B.ph*2.3)*0.6}
    const m=B.m;m.position.set(x,h,y);m.rotation.set(0,-yaw,0);m.rotateX(bank);
    m.visible=B.kind==='gull'?night<0.85:night<0.6&&TOD.el<30;
    // flap in bursts, then glide
    B.glide-=dt;let flap;if(B.kind==='gull'){if(B.glide<-2.5)B.glide=2+Math.random()*4;flap=B.glide>0?0.15+Math.sin(t*2)*0.05:Math.sin(t*7+B.fl)*0.6}else flap=Math.sin(t*16+B.fl)*0.7;
    const w=m.userData.wings;w[0].rotation.x=-flap;w[1].rotation.x=flap}}

// ---------- fish jumping at the start of sunset and in the early morning ----------
const FISHJ=[],RIPPLES=[];let fishT=2;
const M_RIPPLE=new THREE.MeshBasicMaterial({color:0xe8eef4,transparent:true,opacity:0.5,depthWrite:false,side:THREE.DoubleSide});
function fishHour(){const m=S.time%1440;return (m>=20*60+15&&m<=21*60+50)||(m>=3*60+30&&m<=6*60+15)}
function makeFish(){const g=new THREE.Group();const sv=mat(0xa8b0b4,{metalness:0.6,roughness:0.3});g.add(ell(0.18,0.05,0.035,sv,0,0,0,10));const t=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.1,4),sv);t.rotation.z=Math.PI/2;t.position.x=-0.2;g.add(t);g.add(ell(0.12,0.02,0.025,mat(0x4a5a5a),0.01,0.03,0,6));return g}
function updateFish(dt){
  if(fishHour()&&!S.ride&&(fishT-=dt)<=0){fishT=1.2+Math.random()*4;
    for(let k=0;k<8;k++){const a=Math.random()*TAU,d=12+Math.random()*60;const x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(groundAt(x,y)>-1.2)continue;
      let F=FISHJ.find(f=>!f.on);if(!F){if(FISHJ.length>5)break;F={m:makeFish(),on:false};scene.add(F.m);FISHJ.push(F)}
      Object.assign(F,{on:true,x,y,t:0,dur:0.55+Math.random()*0.35,hh:0.35+Math.random()*0.6,a:Math.random()*TAU,dist:0.6+Math.random()*0.9,splashed:false});F.m.visible=true;ripple(x,y,0.6);splash(x,y,0.35);break}}
  for(const F of FISHJ){if(!F.on)continue;F.t+=dt;const u=F.t/F.dur;if(u>=1){F.on=false;F.m.visible=false;const ex=F.x+Math.cos(F.a)*F.dist,ey=F.y+Math.sin(F.a)*F.dist;ripple(ex,ey,1);splash(ex,ey,0.8);continue}
    const x=F.x+Math.cos(F.a)*F.dist*u,y=F.y+Math.sin(F.a)*F.dist*u,h=4*F.hh*u*(1-u)-0.05;F.m.position.set(x,h,y);F.m.rotation.set(0,-F.a,0);F.m.rotateZ((0.5-u)*2.4)}
  for(const R of RIPPLES){if(!R.on)continue;R.t+=dt;const u=R.t/2.2;if(u>=1){R.on=false;R.m.visible=false;continue}const s=R.s*(0.2+u*2.2);R.m.scale.set(s,s,s);R.m.material.opacity=0.55*(1-u)}}
function ripple(x,y,s){let R=RIPPLES.find(r=>!r.on);if(!R){if(RIPPLES.length>14)return;const m=new THREE.Mesh(new THREE.RingGeometry(0.85,1,32),M_RIPPLE.clone());m.rotation.x=-Math.PI/2;scene.add(m);R={m,on:false};RIPPLES.push(R)}
  R.on=true;R.t=0;R.s=s;R.m.visible=true;R.m.position.set(x,0.04,y)}

// ---------- ambience: birdsong, gulls, splashes ----------
let AMB=null,ambT=1,gullT=3;
function ambOut(x,y){if(!AC)return null;if(!AMB){AMB=AC.createGain();AMB.gain.value=0.55;AMB.connect(master)}
  const g=AC.createGain();let pan=0;if(x!=null){const d=Math.hypot(x-P.x,y-P.y);g.gain.value=Math.min(1,12/(d+4));const ca=Math.cos(CAM.yaw||0),sa=Math.sin(CAM.yaw||0);pan=clamp(((x-P.x)*sa-(y-P.y)*ca)/(d+1),-1,1)*0.8}
  if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=isFinite(pan)?pan:0;g.connect(p);p.connect(AMB)}else g.connect(AMB);return g}
function chirp(out,t,f0,f1,dur,v){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+dur*0.2);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+0.02)}
function songChaffinch(out,t){const n=7+Math.floor(Math.random()*5);let f=5200+Math.random()*600;for(let i=0;i<n;i++){chirp(out,t,f,f*0.8,0.055,0.05);t+=0.075;f*=0.965}chirp(out,t+0.02,3000,4200,0.09,0.06);chirp(out,t+0.13,4400,2600,0.16,0.06)}
function songBlackbird(out,t){const n=4+Math.floor(Math.random()*4);for(let i=0;i<n;i++){const f=1500+Math.random()*1300,d=0.12+Math.random()*0.18;const o=AC.createOscillator(),g=AC.createGain(),vb=AC.createOscillator(),vg=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*(0.85+Math.random()*0.3),t+d);vb.frequency.value=28;vg.gain.value=f*0.012;vb.connect(vg);vg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.06,t+0.03);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(out);o.start(t);vb.start(t);o.stop(t+d+0.02);vb.stop(t+d+0.02);t+=d+0.03+Math.random()*0.05}
  for(let i=0;i<5;i++){chirp(out,t,5200+Math.random()*1500,4200,0.04,0.018);t+=0.05}}
function songWarbler(out,t){let f=4800+Math.random()*400;for(let i=0;i<12;i++){chirp(out,t,f*1.06,f*0.94,0.07,0.035);t+=0.085;f*=0.97}}
function gullCry(out,t){const n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++){const o=AC.createOscillator(),bp=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';const f=900+Math.random()*250;o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*1.45,t+0.08);o.frequency.exponentialRampToValueAtTime(f*0.7,t+0.32);
    bp.type='bandpass';bp.frequency.value=1700;bp.Q.value=2.2;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.07,t+0.05);g.gain.exponentialRampToValueAtTime(0.0001,t+0.34);o.connect(bp);bp.connect(g);g.connect(out);o.start(t);o.stop(t+0.36);t+=0.38+Math.random()*0.15}}
function splash(x,y,v){const out=ambOut(x,y);if(!out)return;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1100+Math.random()*600;f.Q.value=0.8;const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.25*v,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+0.28);s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*0.5);s.stop(t+0.3);
  const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(320,t);o.frequency.exponentialRampToValueAtTime(110,t+0.12);og.gain.setValueAtTime(0.12*v,t);og.gain.exponentialRampToValueAtTime(0.0001,t+0.15);o.connect(og);og.connect(out);o.start(t);o.stop(t+0.17)}
function updateAmbience(dt){if(!AC||S.paused)return;const enclosed=P.mode==='car'||S.ride&&S.ride.kind==='bus';if(AMB)AMB.gain.setTargetAtTime(enclosed?0.18:0.55,AC.currentTime,0.4);
  const el=TOD.el||0;const onLand=groundAt(P.x,P.y)>0.3;
  if((ambT-=dt)<=0){ambT=(el<-5?6:1.2)+Math.random()*(el<-5?10:3.5);
    if(onLand&&el>-6.5){const a=Math.random()*TAU,d=10+Math.random()*45;const x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(groundAt(x,y)>0.3){const out=ambOut(x,y);const t=AC.currentTime+0.02;const r=Math.random();
        // blackbirds sing in the light evening and at dawn, chaffinches and warblers by day
        if(el<8?r<0.6:r<0.2)songBlackbird(out,t);else if(r<0.7)songChaffinch(out,t);else songWarbler(out,t)}}}
  if((gullT-=dt)<=0){gullT=3+Math.random()*9;const g=BIRDS.filter(b=>b.kind==='gull'&&b.m.visible);if(g.length){const b=g[Math.floor(Math.random()*g.length)];const p=b.m.position;if(Math.hypot(p.x-P.x,p.z-P.y)<160)gullCry(ambOut(p.x,p.z),AC.currentTime+0.02)}}}

// ---------- torch on foot ----------
let TORCH=null;function updateTorch(){if(!S.torch)return;if(!TORCH){TORCH=new THREE.SpotLight(0xfff0d0,0,32,0.42,0.6,1.3);scene.add(TORCH,TORCH.target)}
  const on=(P.mode==='foot'||P.mode==='bike'||P.mode==='skate')&&(TOD.night||0)>0.2;TORCH.intensity=on?160*(TOD.night||0):0;
  if(on){const ca=Math.cos(P.a),sa=Math.sin(P.a);TORCH.position.set(P.x+ca*0.4,P.h+1.3,P.y+sa*0.4);TORCH.target.position.set(P.x+ca*12,P.h,P.y+sa*12);TORCH.target.updateMatrixWorld()}}

// ---------- blueberry patches (blåbärsris) in the forest: walk up, press E, eat ----------
let BBUSH=null,BBERRY=null,berryAt={x:1e9,y:1e9},BER_EATEN=0;const BER_PICKED=new Set();const BERG=9;
function berryCell(gx,gy){const r=hash2(gx,gy,9091),r1=hash2(gx,gy,9092),r2=hash2(gx,gy,9093);const x=(gx+0.15+r1*0.7)*BERG,y=(gy+0.15+r2*0.7)*BERG;const cv=covAt(x,y);
  const dens=cv===C_FOREST?0.2:cv===C_NAT?0.07:cv===C_SCRUB?0.05:0;if(r>dens)return null;const gh=groundAt(x,y);if(gh<1||rdistAt(x,y)<4||bmaskAt(x,y))return null;{const nr=nearRoad(x,y,4,null);if(nr&&nr.d<1.4)return null}return {x,y,gh,k:gx+','+gy,s:0.8+r1*0.6,a:r2*TAU}}
function initBerries(){const bush=[],bm=[];const lg=new THREE.IcosahedronGeometry(0.16,1);
  for(let i=0;i<14;i++){const a=i*2.4,d=0.12+((i*37)%10)/10*0.55;const g=lg.clone();g.scale(1.1,0.55,1.1);g.translate(Math.cos(a)*d,0.08+((i*13)%5)*0.03,Math.sin(a)*d);bush.push(g)}
  const bg=new THREE.SphereGeometry(0.028,6,4);for(let i=0;i<22;i++){const a=i*2.1,d=0.1+((i*53)%10)/10*0.6;const g=bg.clone();g.translate(Math.cos(a)*d,0.17+((i*7)%4)*0.035,Math.sin(a)*d);bm.push(g)}
  const merge=a=>{const pos=[],nor=[];for(const g of a){const q=g.toNonIndexed();pos.push(...q.attributes.position.array);nor.push(...q.attributes.normal.array)}const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));return m};
  BBUSH=new THREE.InstancedMesh(merge(bush),new THREE.MeshStandardMaterial({color:0x4f7a34,roughness:0.9}),400);BBUSH.count=0;BBUSH.frustumCulled=false;BBUSH.receiveShadow=true;scene.add(BBUSH);
  BBERRY=new THREE.InstancedMesh(merge(bm),new THREE.MeshStandardMaterial({color:0x2a3a78,roughness:0.35,metalness:0.05}),400);BBERRY.count=0;BBERRY.frustumCulled=false;scene.add(BBERRY)}
function updateBerries(force){if(!BBUSH)initBerries();if(!force&&Math.hypot(P.x-berryAt.x,P.y-berryAt.y)<12)return;berryAt={x:P.x,y:P.y};
  const R=90,cx=Math.round(P.x/BERG),cy=Math.round(P.y/BERG),n=Math.ceil(R/BERG);let c=0,cb=0;
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){if(i*i+j*j>n*n||c>=400)continue;const b=berryCell(cx+i,cy+j);if(!b)continue;
    _gq.setFromAxisAngle(_gy,b.a);_gs.set(b.s,b.s,b.s);_gp.set(b.x,b.gh-0.02,b.y);_gm.compose(_gp,_gq,_gs);BBUSH.setMatrixAt(c++,_gm);if(!BER_PICKED.has(b.k))BBERRY.setMatrixAt(cb++,_gm)}
  BBUSH.count=c;BBERRY.count=cb;BBUSH.instanceMatrix.needsUpdate=true;BBERRY.instanceMatrix.needsUpdate=true}
function berryNear(){if(P.mode!=='foot')return null;const cx=Math.round(P.x/BERG),cy=Math.round(P.y/BERG);let best=null,bd=1.9;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const b=berryCell(cx+i,cy+j);if(!b||BER_PICKED.has(b.k))continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<bd){bd=d;best=b}}return best}
function eatBerries(b){BER_PICKED.add(b.k);BER_EATEN++;updateBerries(true);blip(660,0.06);
  const L=[['Söta, ljumma blåbär. Fingrarna blir lila.','Sweet, sun-warm blueberries. Your fingers turn purple.'],['En mygga hittar dig. Bären var värda det.','A mosquito finds you. The berries were worth it.'],['Du hittar en hel tuva. Ingen annan kommer att plocka dem i år.','You find a whole clump. Nobody else will pick them this year.'],['Ett bär var en lingon-wannabe. Surt.','One berry was a lingonberry in disguise. Sour.'],['Mormor skulle ha gjort blåbärssoppa.','Grandma would have made blueberry soup.']];
  const l=BER_EATEN===10?['Din tunga är helt blå nu.','Your tongue is completely blue now.']:BER_EATEN===25?['Du har ätit en hel liter blåbär. Magen kurrar oroväckande.','You have eaten a whole litre of blueberries. Your stomach makes worrying noises.']:L[(BER_EATEN-1)%L.length];
  toast(tr('Blåbär','Blueberries'),tr(l[0],l[1]),'#6a7aff')}

// ---------- alcohol: enough sips and you are drunk for 10 minutes; every drink while drunk makes it stronger (S.drunkLv 1..4) ----------
const DRUNK_S=10*60;let drunkBlur=-1;
function drinkAlc(u){S.alc=(S.alc||0)+u;
  if(S.drunkT>0){const lv0=S.drunkLv||1;S.drunkLv=Math.min(4,lv0+0.4*u);if(Math.floor(S.drunkLv*2)>Math.floor(lv0*2)){const st=S.drunkLv>=3.5?[tr('Asfull','Totally plastered'),tr('Du ser dubbelt och benen vill inte.','You see double and your legs will not listen.')]:S.drunkLv>=2.5?[tr('Ordentligt full','Properly drunk'),tr('Allt snurrar. Det går fortfarande över inom tio minuter.','Everything spins. It will still pass within ten minutes.')]:[tr('Fullare','Drunker'),tr('Varje glas gör det värre.','Every glass makes it worse.')];toast(st[0],st[1],'#c88aff')}return}
  if(S.alc>=5){toast(tr('Full','Drunk'),tr('Allt flyter ihop och marken gungar. Det går över om tio minuter, men ju mer du dricker desto värre blir det.','Everything blurs and the ground sways. It passes in ten minutes, but the more you drink the worse it gets.'),'#c88aff');S.drunkT=DRUNK_S;S.drunkLv=1}}
function updateDrunk(dt){S.alc=Math.max(0,(S.alc||0)-dt/90);if(S.drunkT>0){S.drunkT=Math.max(0,S.drunkT-dt);const k=drunkK();
    if(P.mode==='foot'&&Math.abs(P.spd)>0.3){P.a+=Math.sin(CLOCK.t*1.3)*Math.sin(CLOCK.t*0.37+1)*0.35*dt*k;if(k>2.2)P.spd*=1-Math.max(0,Math.sin(CLOCK.t*0.8))*0.9*dt}
    else if(P.veh&&!S.ride&&Math.abs(P.spd)>1&&k>1.2)P.a+=Math.sin(CLOCK.t*0.9)*Math.sin(CLOCK.t*0.23+2)*0.05*dt*(k-1);
    if(S.drunkT===0){S.alc=0;S.drunkLv=0;toast(tr('Nykter','Sober'),tr('Världen har slutat gunga. Du är törstig.','The world has stopped swaying. You are thirsty.'),'#c88aff')}}
  const px=Math.round(Math.min(7,drunkK()*2.4)*10)/10;if(px!==drunkBlur){drunkBlur=px;renderer.domElement.style.filter=px>0?`blur(${px}px) saturate(${(1.1+px*0.05).toFixed(2)})${px>4?' hue-rotate('+Math.round((px-4)*6)+'deg)':''}`:''}}
// 0 when sober; fades in over 3 s and out over the last 150 s, times the strength level
function drunkK(){return S.drunkT>0?Math.min(1,S.drunkT/150,(DRUNK_S-S.drunkT+3)/3)*(S.drunkLv||1):0}
const _dqB=new THREE.Quaternion(),_dqS=new THREE.Quaternion();let _dqHas=false;
function drunkCam(){if(_dqHas&&camera.quaternion.equals(_dqS))camera.quaternion.copy(_dqB);_dqHas=false;const k=drunkK();if(k<=0)return;_dqB.copy(camera.quaternion);camera.rotateZ(Math.sin(CLOCK.t*0.9)*0.05*k);camera.rotateX(Math.sin(CLOCK.t*0.61+0.5)*0.018*k);camera.rotateY(Math.sin(CLOCK.t*0.47)*0.02*k+(k>3?Math.sin(CLOCK.t*2.3)*0.012*(k-3):0));_dqS.copy(camera.quaternion);_dqHas=true}
function updateLife(dt){updateDrunk(dt);updateGrass();updateRocks();updateReeds();updateBerries();updateBarriers();updateEggs(dt);updateHeaven(dt);updateWildlife(dt);updateBirds(dt);updateFish(dt);updateAmbience(dt);updateTorch();updateSauna(dt);if(typeof updateVegaSmoke==='function')updateVegaSmoke(dt);if(typeof updateGardens==='function')updateGardens();if(typeof updateShip==='function')updateShip();if(typeof updateTreasure==='function')updateTreasure(dt);if(typeof updateBall==='function')updateBall(dt);if(typeof updateCemetery==='function')updateCemetery(dt);updateChinese();updateShopfronts(dt);updateRifle(dt);updateBadholmen();if(typeof updateItems==='function')updateItems(dt)}

// ---------- grass tufts and wildflowers around the player ----------
// a field of alpha-tested tufts within ~42 m, laid on a fixed 1.1 m world grid so nothing pops as you move
let GRASS=null,grassAt={x:1e9,y:1e9};
function grassTexture(){const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');g.clearRect(0,0,128,128);const r=mulberry32(77);
  for(let i=0;i<46;i++){const x=10+r()*108,h=50+r()*74,lean=(r()-0.5)*34,w=2+r()*3;const sh=0.55+r()*0.45;g.fillStyle=`rgb(${(70+r()*50)*sh|0},${(110+r()*60)*sh|0},${(40+r()*30)*sh|0})`;
    g.beginPath();g.moveTo(x-w,128);g.quadraticCurveTo(x+lean*0.3,128-h*0.6,x+lean,128-h);g.quadraticCurveTo(x+lean*0.3+1,128-h*0.6,x+w,128);g.fill()}
  for(let i=0;i<5;i++){const x=20+r()*88,y=30+r()*50;const col=['#f4f0e0','#e8d040','#c86ad0','#f8f8f8','#4a70d0'][i];g.fillStyle=col;for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.26)*3,y+Math.sin(k*1.26)*3,2.6,0,TAU);g.fill()}g.fillStyle='#e8c020';g.beginPath();g.arc(x,y,1.8,0,TAU);g.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
function initGrass(){const geo=new THREE.BufferGeometry();const P_=[],U=[],N_=[];
  for(let k=0;k<3;k++){const a=k*Math.PI/3,ca=Math.cos(a)*0.55,sa=Math.sin(a)*0.55;const v=[[-ca,0,-sa,0,0],[ca,0,sa,1,0],[ca,1,sa,1,1],[-ca,0,-sa,0,0],[ca,1,sa,1,1],[-ca,1,-sa,0,1]];for(const q of v){P_.push(q[0],q[1],q[2]);U.push(q[3],q[4]);N_.push(0,1,0)}}
  geo.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));geo.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));
  const m=new THREE.MeshStandardMaterial({map:grassTexture(),alphaTest:0.4,side:THREE.DoubleSide,roughness:0.95});
  m.onBeforeCompile=sh=>{sh.uniforms.uTime=TREE_UNI.uTime;sh.vertexShader='uniform float uTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vec4 wp0=instanceMatrix*vec4(0.,0.,0.,1.);float sway=sin(uTime*1.7+wp0.x*0.35+wp0.z*0.27)*0.12+sin(uTime*3.1+wp0.x*0.9)*0.04;transformed.x+=sway*position.y;transformed.z+=sway*0.6*position.y;`)};
  const MAXN=16000;GRASS=new THREE.InstancedMesh(geo,m,MAXN);GRASS.instanceMatrix.setUsage(THREE.DynamicDrawUsage);GRASS.count=0;GRASS.frustumCulled=false;GRASS.receiveShadow=true;
  GRASS.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(MAXN*3),3);scene.add(GRASS)}
const _gm=new THREE.Matrix4(),_gq=new THREE.Quaternion(),_gs=new THREE.Vector3(),_gp=new THREE.Vector3(),_gc=new THREE.Color(),_gy=new THREE.Vector3(0,1,0);
function updateGrass(){if(!GRASS)initGrass();if(Math.hypot(P.x-grassAt.x,P.y-grassAt.y)<6)return;grassAt={x:P.x,y:P.y};
  const G=0.85,R=42,cx=Math.round(P.x/G),cy=Math.round(P.y/G),n=Math.ceil(R/G);let c=0;
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){if(i*i+j*j>n*n)continue;const gx=cx+i,gy=cy+j;let h=(gx*73856093^gy*19349663)>>>0;h=(h^(h>>>13))*1274126177>>>0;const r1=(h&1023)/1024,r2=((h>>>10)&1023)/1024,r3=((h>>>20)&1023)/1024;
    const x=(gx+r1-0.5)*G,y=(gy+r2-0.5)*G;const cv=covAt(x,y);const dens=cv===C_GRASS?0.95:cv===C_FARM?0.9:cv===C_NAT?0.8:cv===C_FOREST?0.42:cv===C_RES?0.5:cv===C_SCRUB?0.6:cv===C_WET?0.85:0;if(r3>dens)continue;
    const gh=groundAt(x,y);if(gh<0.5||inField(x,y)||inGarden(x,y)||inCem(x,y)||rdistAt(x,y)<6||bmaskAt(x,y)||onPier(x,y))continue;
    const s=(0.35+r1*0.5)*(cv===C_RES?0.6:cv===C_FOREST?0.8:1)*(cv===C_WET?1.4:1);_gq.setFromAxisAngle(_gy,r2*TAU);_gs.set(s*1.3,s*1.8,s*1.3);_gp.set(x,gh-0.03,y);_gm.compose(_gp,_gq,_gs);GRASS.setMatrixAt(c,_gm);
    _gc.setRGB(0.78+r3*0.3,0.82+r1*0.25,0.62+r2*0.2);if(cv===C_FARM||cv===C_NAT)_gc.multiplyScalar(1.05).offsetHSL(-0.02,0,0.02);GRASS.setColorAt(c,_gc);if(++c>=GRASS.instanceMatrix.count)break}
  GRASS.count=c;GRASS.instanceMatrix.needsUpdate=true;GRASS.instanceColor.needsUpdate=true}

// ---------- Jonas's place on Skarpö: gazebo, pontoon sauna, boats, the big house ----------
const JP={house:{x:1200,y:-733},gazebo:{x:1196,y:-710.5},sauna:(()=>{const S1=JPIER.S1,f=JPIER.f,r=JPIER.r;return {x:S1[0]-f[0]*0.1-r[0]*3.65,y:S1[1]-f[1]*0.1-r[1]*3.65,a:Math.atan2(f[0],f[1])}})()};
// a point in the sauna's own frame (local +z towards the open water) in world x,y
function saunaPt(lx,lz){const c=Math.cos(JP.sauna.a),s=Math.sin(JP.sauna.a);return [JP.sauna.x+lx*c+lz*s,JP.sauna.y-lx*s+lz*c]}
function jettyPt(a,b){return [JPIER.S1[0]+JPIER.f[0]*a+JPIER.r[0]*b,JPIER.S1[1]+JPIER.f[1]*a+JPIER.r[1]*b]}
function addJonasPlace(){
  POIS.push({kind:'home',name:tx(['Stora huset','The big house']),x:JP.house.x,y:JP.house.y,r:11,big:true});
  POIS.push({kind:'fika',name:tx(['Lusthuset','The gazebo']),x:JP.gazebo.x,y:JP.gazebo.y,r:3.6});
  {const [px,py]=saunaPt(0.9,-2.7);POIS.push({kind:'sauna',name:tx(['Bastun','The sauna']),x:px,y:py,r:3.0})}
  const [flx,fly]=jettyPt(3.9,3.5),[ekx,eky]=[JPIER.S0[0]+JPIER.f[0]*26+JPIER.r[0]*1.95,JPIER.S0[1]+JPIER.f[1]*26+JPIER.r[1]*1.95];const fl=makeVeh('boat',flx,fly,Math.atan2(JPIER.r[1],JPIER.r[0]),mulberry32(5));fl.model='Örnsvik Flamingo 60 hk';fl.col=0xf4f2ee;fl.own=true;fl.fuel=40;fl.max=60;vAdd(fl);VEH.push(fl);
  const ek=makeVeh('boat',ekx,eky,Math.atan2(JPIER.f[1],JPIER.f[0]),mulberry32(6));ek.model='Eka';ek.col=0x2a5a9a;ek.own=true;ek.fuel=10;ek.max=10;vAdd(ek);VEH.push(ek);
  scene.add(makeGazebo(JP.gazebo.x,JP.gazebo.y));scene.add(makeSauna(JP.sauna.x,JP.sauna.y))}
function makeGazebo(x,y){const g=new THREE.Group();const wht=mat(0xf2f0ea,{roughness:0.6}),blue=mat(0x2f5f9e,{roughness:0.55}),fl=mat(0xb8a890,{roughness:0.9});const N=10,R=2.0;
  const base=new THREE.Mesh(new THREE.CylinderGeometry(R+0.15,R+0.25,0.45,32),mat(0x8a8a84,{roughness:0.95}));base.position.y=0.1;g.add(base);
  const floor=new THREE.Mesh(new THREE.CylinderGeometry(R,R,0.08,32),fl);floor.position.y=0.36;g.add(floor);
  for(let i=0;i<N;i++){const a=i/N*TAU;const px=Math.cos(a)*R*0.95,pz=Math.sin(a)*R*0.95;g.add(bx(0.13,2.4,0.13,wht,px,1.6,pz));
    if(i!==0){const a2=(i+0.5)/N*TAU,L=2*R*0.95*Math.sin(Math.PI/N);const rail=bx(L,0.08,0.07,wht,Math.cos(a2)*R*0.93,1.25,Math.sin(a2)*R*0.93);rail.rotation.y=-a2+Math.PI/2;g.add(rail);
      for(let k=1;k<6;k++){const t=k/6-0.5;const sp=bx(0.04,0.8,0.04,wht,Math.cos(a2)*R*0.93-Math.sin(a2)*t*L,0.82,Math.sin(a2)*R*0.93+Math.cos(a2)*t*L);g.add(sp)}
      const fr=bx(L,0.14,0.06,wht,Math.cos(a2)*R*0.93,2.68,Math.sin(a2)*R*0.93);fr.rotation.y=-a2+Math.PI/2;g.add(fr)}}
  const roof=new THREE.Mesh(new THREE.ConeGeometry(R+0.55,1.9,N,1),blue);roof.position.y=3.75;roof.rotation.y=Math.PI/N;roof.castShadow=true;g.add(roof);
  const rim=new THREE.Mesh(new THREE.CylinderGeometry(R+0.58,R+0.58,0.14,N,1,true),wht);rim.position.y=2.83;rim.rotation.y=Math.PI/N;g.add(rim);
  const fin=new THREE.Mesh(new THREE.SphereGeometry(0.13,12,8),wht);fin.position.y=4.8;g.add(fin);g.add(bx(0.05,0.35,0.05,wht,0,4.6,0));
  // a table and a bench inside
  const tb=new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.6,0.05,20),wht);tb.position.y=1.15;g.add(tb);g.add(bx(0.08,0.75,0.08,wht,0,0.77,0));
  g.position.set(x,groundAt(x,y),y);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
let SAUNA=null;
function makeSauna(x,y){const g=new THREE.Group();const yel=mat(0xd8b55e,{roughness:0.85}),blk=mat(0x232426,{roughness:0.7}),wht=mat(0xf0eee6,{roughness:0.6}),pine=mat(0xc98e52,{roughness:0.8}),pineD=mat(0xa86c3a,{roughness:0.85}),steel=mat(0x3a3c40,{metalness:0.6,roughness:0.45}),copper=mat(0xc87a46,{metalness:0.9,roughness:0.3}),glass=new THREE.MeshStandardMaterial({color:0x9fb8c8,transparent:true,opacity:0.18,roughness:0.05,metalness:0.2,depthWrite:false});
  const W=4.2,D=3.0,H=2.3,F=0.9;// width (x), depth (local z: +z faces the open water), wall height, floor level on the float
  // it stands on the jetty deck; a low plinth under the walls
  g.add(bx(W+0.1,0.1,D+0.1,mat(0x5e5040,{roughness:0.95}),0,F-0.04,0));
  // a zinc bucket of lake water by the door with beers cooling in it
  {const zinc=new THREE.MeshStandardMaterial({color:0x9aa0a4,metalness:0.7,roughness:0.4,side:THREE.DoubleSide});const bz=-D/2-0.42,bxp=1.5;const bk=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.13,0.28,16,1,true),zinc);bk.position.set(bxp,F+0.14,bz);g.add(bk);g.add(cyl(0.13,0.13,0.01,zinc,bxp,F+0.01,bz,16));
    g.add(cyl(0.162,0.162,0.01,new THREE.MeshStandardMaterial({color:0x3a5a62,roughness:0.1,metalness:0.2}),bxp,F+0.21,bz,16));const br=mat(0x5a2e0c,{roughness:0.15});
    for(const [dx,dz,t] of [[0.05,0.04,0.12],[-0.06,0.03,-0.16],[0.0,-0.07,0.22]]){const b=cyl(0.03,0.03,0.22,br,bxp+dx,F+0.27,bz+dz,10);b.rotation.z=t;g.add(b);const cp=cyl(0.014,0.014,0.03,mat(0xc9b23a,{metalness:0.6,roughness:0.4}),bxp+dx-Math.sin(t)*0.12,F+0.27+Math.cos(t)*0.12,bz+dz,8);cp.rotation.z=t;g.add(cp)}}
  // walls: back (door), sides, and the front with the big window
  const wt=0.12;g.add(bx(W,H,wt,yel,0,F+H/2,-D/2));
  for(const s of [-1,1])g.add(bx(wt,H,D,yel,s*W/2,F+H/2,0));
  g.add(bx(W,0.75,wt,yel,0,F+0.375,D/2));g.add(bx(W,0.25,wt,yel,0,F+H-0.125,D/2));
  for(const s of [-1,1])g.add(bx(0.35,H-1,wt,yel,s*(W/2-0.175),F+0.75+(H-1)/2,D/2));
  // window: white frame with small panes, like the old mullioned windows
  const wx0=-W/2+0.35,wx1=W/2-0.35,wy0=F+0.75,wy1=F+H-0.25;const ww=wx1-wx0,wh=wy1-wy0;
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(ww,wh),glass);gl.position.set(0,(wy0+wy1)/2,D/2);g.add(gl);
  for(let i=0;i<=6;i++)g.add(bx(0.05,wh,0.07,wht,wx0+ww*i/6,(wy0+wy1)/2,D/2));for(let j=0;j<=3;j++)g.add(bx(ww,0.05,0.07,wht,0,wy0+wh*j/3,D/2));
  // corner boards and the door
  for(const sx of [-1,1])for(const sz of [-1,1])g.add(bx(0.16,H,0.16,wht,sx*W/2,F+H/2,sz*D/2));
  g.add(bx(0.8,1.85,0.05,mat(0xb89a68,{roughness:0.8}),0.9,F+0.93,-D/2-0.07));g.add(bx(0.06,0.06,0.1,steel,0.6,F+1.0,-D/2-0.12));
  // black roof, low pitch, overhanging
  const rp=0.35;for(const s of [-1,1]){const r=bx(W+0.6,0.06,D/2+0.45,blk,0,F+H+0.18,s*(D/4+0.2));r.rotation.x=s*rp;g.add(r)}
  g.add(bx(W+0.6,0.1,0.1,blk,0,F+H+0.4,0));
  // inside: pine panels, two benches along the back wall, stove in front of the window
  g.add(bx(W-0.25,H-0.05,0.03,pine,0,F+H/2,-D/2+0.08));for(const s of [-1,1])g.add(bx(0.03,H-0.05,D-0.2,pine,s*(W/2-0.08),F+H/2,0));
  g.add(bx(W-0.25,0.03,D-0.2,pineD,0,F+0.03,0));g.add(bx(W-0.25,0.03,D-0.2,pine,0,F+H-0.03,0));
  g.add(bx(W-0.3,0.06,0.6,pine,0,F+0.95,-D/2+0.45));g.add(bx(W-0.3,0.4,0.04,pineD,0,F+0.74,-D/2+0.75));
  g.add(bx(W-0.3,0.06,0.5,pine,0,F+0.5,-D/2+1.0));
  const sx=0.2,sz=D/2-0.62;g.add(bx(0.48,0.85,0.48,steel,sx,F+0.45,sz));
  const stones=new THREE.Group();for(let i=0;i<34;i++){const st=new THREE.Mesh(new THREE.IcosahedronGeometry(0.035+Math.random()*0.025,1),mat(i%3?0x6e6a64:0x8a857c,{roughness:1}));st.scale.y=0.7;st.position.set(sx+(Math.random()-0.5)*0.4,F+0.9+Math.random()*0.1,sz+(Math.random()-0.5)*0.4);stones.add(st)}g.add(stones);
  const pipe=new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.075,H+0.5,20),copper);pipe.position.set(sx,F+0.9+(H+0.5)/2,sz+0.1);g.add(pipe);
  const fireM=new THREE.MeshBasicMaterial({color:0xff8a2a});const fire=new THREE.Mesh(new THREE.PlaneGeometry(0.24,0.2),fireM);fire.position.set(sx,F+0.38,sz-0.245);fire.rotation.y=Math.PI;g.add(fire);
  g.add(bx(0.3,0.03,0.02,steel,sx,F+0.5,sz-0.25));
  // wood basket and bucket
  g.add(bx(0.4,0.3,0.3,mat(0x8a6a44,{roughness:0.9}),-1.4,F+0.17,sz));for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.36,6),mat(0xc8a878,{roughness:1}));l.rotation.z=Math.PI/2;l.position.set(-1.4,F+0.33+(i%2)*0.05,sz-0.1+i*0.05);g.add(l)}
  const bk=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.13,0.25,16),mat(0xb07a44,{roughness:0.6}));bk.position.set(-0.8,F+0.15,sz+0.05);g.add(bk);
  const light=new THREE.PointLight(0xff9a40,0,5.5,1.6);light.position.set(sx,F+0.5,sz-0.5);g.add(light);
  g.position.set(x,0,y);g.rotation.y=JP.sauna.a;// local +z towards the open water
  g.traverse(o=>{if(o.isMesh&&o!==gl&&o!==fire){o.castShadow=true;o.receiveShadow=true}});
  const st=saunaPt(-0.35,-D/2+0.42),lk=saunaPt(0.15,D/2+2.2);SAUNA={g,fireM,light,F,seat:new THREE.Vector3(st[0],F+0.98+0.78,st[1]),look:new THREE.Vector3(lk[0],F+0.85,lk[1])};return g}
function makeHollowHull(len,beam,depth,outCol,inCol,bowK){const g=new THREE.Group();
  const outline=k=>{const s=new THREE.Shape();const L=len/2*k,B=beam/2*k;s.moveTo(L,0);s.bezierCurveTo(L*0.7,B*(bowK||0.9),L*0.15,B,0,B);s.lineTo(-L*0.92,B*0.92);s.quadraticCurveTo(-L,B*0.88,-L,B*0.6);s.lineTo(-L,-B*0.6);s.quadraticCurveTo(-L,-B*0.88,-L*0.92,-B*0.92);s.lineTo(0,-B);s.bezierCurveTo(L*0.15,-B,L*0.7,-B*(bowK||0.9),L,0);return s};
  const ring=(k0,k1,col,dep)=>{const s=outline(k0);s.holes.push(new THREE.Path(outline(k1).getPoints(40).reverse()));const geo=new THREE.ExtrudeGeometry(s,{depth:dep,bevelEnabled:false,curveSegments:20});geo.rotateX(-Math.PI/2);const m=new THREE.Mesh(geo,mat(col,{roughness:0.45}));m.castShadow=true;return m};
  const outer=ring(1,0.95,outCol,depth);outer.position.y=-depth*0.45;g.add(outer);
  const inner=ring(0.952,0.92,inCol,depth*0.92);inner.position.y=-depth*0.45+0.02;g.add(inner);
  // keel shape below the waterline and a white floor inside
  const kg=new THREE.ExtrudeGeometry(outline(0.96),{depth:0.2,bevelEnabled:true,bevelSize:0.12,bevelThickness:0.18,bevelSegments:4,curveSegments:20});kg.rotateX(-Math.PI/2);const keel=new THREE.Mesh(kg,mat(outCol,{roughness:0.45}));keel.position.y=-depth*0.45-0.15;g.add(keel);
  const fg=new THREE.ShapeGeometry(outline(0.93),20);fg.rotateX(-Math.PI/2);const floor=new THREE.Mesh(fg,mat(inCol,{roughness:0.7}));floor.position.y=-depth*0.45+0.1;g.add(floor);
  const rail=ring(1.005,0.95,inCol===0xf4f2ee?0x9a9a98:0xe8e6e0,0.04);rail.position.y=depth*0.55-0.01;g.add(rail);return g}
function makeFlamingo(){// Örnsvik Flamingo: white GRP day boat, windscreen, two seats, 60 hp outboard
  const g=makeHollowHull(5.3,2.05,0.95,0xf4f2ee,0xd8d6d0,0.95);
  const stripe=bx(3.6,0.07,2.02,mat(0x1d3f7a,{roughness:0.4}),-0.4,0.28,0);g.add(stripe);
  const deck=new THREE.ShapeGeometry((()=>{const s=new THREE.Shape();s.moveTo(2.65,0);s.bezierCurveTo(1.9,0.9,1.4,0.98,1.0,0.98);s.lineTo(1.0,-0.98);s.bezierCurveTo(1.4,-0.98,1.9,-0.9,2.65,0);return s})(),16);deck.rotateX(-Math.PI/2);const dm=new THREE.Mesh(deck,mat(0xf4f2ee,{roughness:0.4}));dm.position.y=0.52;g.add(dm);
  // wrap-around windscreen: curved in plan, raked back, chrome rail along the top and a post at each end
  {const N=18,R=0.44,rk=0.55,pos=[],idx=[],top=[];for(let i=0;i<=N;i++){const z=-0.93+1.86*i/N,t=z/0.93,x=1.04-0.46*t*t;const tx=x-R*Math.sin(rk),ty=0.53+R*Math.cos(rk),tz=z*0.97;pos.push(x,0.53,z,tx,ty,tz);top.push(new THREE.Vector3(tx,ty,tz))}
    for(let i=0;i<N;i++){const a=2*i;idx.push(a,a+2,a+1,a+1,a+2,a+3)}const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));wg.setIndex(idx);wg.computeVertexNormals();
    const ws=new THREE.Mesh(wg,new THREE.MeshStandardMaterial({color:0x9ab0bc,transparent:true,opacity:0.38,roughness:0.04,metalness:0.1,side:THREE.DoubleSide,depthWrite:false}));ws.castShadow=false;ws.userData.noShadow=true;g.add(ws);
    const chrome=mat(0xc8ccd0,{metalness:0.85,roughness:0.25});g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(top),32,0.016,6,false),chrome));
    for(const e of [0,N]){const b=new THREE.Vector3(pos[6*e],pos[6*e+1],pos[6*e+2]),t=top[e];const post=new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.014,b.distanceTo(t),6),chrome);post.position.copy(b).add(t).multiplyScalar(0.5);post.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),t.clone().sub(b).normalize());g.add(post)}}
  g.add(bx(0.55,0.55,0.55,mat(0xe8e6e0),0.4,0.15,0.45));
  for(const z of [-0.45,0.45]){g.add(bx(0.55,0.12,0.55,mat(0x2a3a5a,{roughness:0.8}),-0.25,0.1,z));g.add(bx(0.1,0.5,0.55,mat(0x2a3a5a,{roughness:0.8}),-0.55,0.35,z))}
  g.add(bx(1.0,0.12,1.8,mat(0x2a3a5a,{roughness:0.8}),-1.9,0.1,0));
  const wheel=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.025,8,20),mat(0x1a1a1a));wheel.position.set(0.5,0.66,0.45);wheel.rotation.set(0,Math.PI/2,0.5,'ZYX');g.add(wheel);
  const ob=new THREE.Group();ob.add(bx(0.42,0.52,0.36,mat(0x1a1a1c,{roughness:0.35}),0,0.55,0));ob.add(bx(0.3,0.12,0.32,mat(0x1a1a1c),0.02,0.86,0));ob.add(bx(0.14,0.85,0.12,mat(0x2a2a2c),0,-0.05,0));ob.add(bx(0.08,0.02,0.3,mat(0x9a9a9a,{metalness:0.8}),-0.02,-0.45,0));
  const lab=makeSign(['60'],'#1a1a1c','#f2f0ea',0.3,0.15);lab.position.set(-0.22,0.6,0);lab.rotation.y=-Math.PI/2;ob.add(lab);ob.position.set(-2.82,0,0);g.add(ob);
  g.traverse(o=>{if(o.isMesh&&!o.userData.noShadow)o.castShadow=true});return g}
function makeEka(){// classic Swedish rowing boat: blue outside, white inside, thwarts and oars
  const g=makeHollowHull(4.1,1.45,0.62,0x2a5a9a,0xf2f0ea,0.75);const wood=mat(0xb08a5a,{roughness:0.85});
  for(const x of [-1.2,0,1.0])g.add(bx(0.24,0.04,1.3*(x>0.8?0.75:1),mat(0xf2f0ea,{roughness:0.7}),x,0.12,0));
  for(const z of [-1,1]){const oar=new THREE.Group();const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,2.4,8),wood);sh.rotation.z=Math.PI/2;oar.add(sh);const bl=bx(0.5,0.02,0.13,wood,-1.35,0,0);oar.add(bl);oar.position.set(0.1,0.2,z*0.42);oar.rotation.y=z*0.05;g.add(oar)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
// a sauna by the water: sit on the top bench, the fire in front of you and the sound through the big window
function startSauna(){closeMenu();if(P.veh)leaveVehicle(true);S.sauna={t:0,prev:{x:P.x,y:P.y}};karl.visible=false;toast(tr('Bastu','Sauna'),tr('Du lägger på en vedklabbe och sätter dig på översta laven. Elden sprakar. Utanför fönstret ligger vattnet blankt. Tryck E för att gå ut.','You put another log on and sit on the top bench. The fire crackles. Outside the big window the water is still. Press E to step out.'),'#ff9a40')}
function endSauna(){const sp=S.sauna;S.sauna=null;karl.visible=true;const ex=saunaPt(0.9,-2.6);P.x=ex[0];P.y=ex[1];P.h=surfAt(P.x,P.y,1);P.a=Math.atan2(-JPIER.f[1],-JPIER.f[0]);camInit=false;
  const min=Math.round(sp.t*10/60)+15;advance(min);toast(tr('Bastu','Sauna'),tr(`Du var inne i ${min} minuter. Du kliver ut på bryggan och ångan stiger från axlarna.`,`You were inside for ${min} minutes. You step out onto the jetty, steam rising off your shoulders.`),'#ff9a40')}
let crackT=0;
function updateSauna(dt){if(!SAUNA)return;const d=Math.hypot(P.x-JP.sauna.x,P.y-JP.sauna.y);const fl=0.75+0.25*Math.sin(CLOCK.t*13)*Math.sin(CLOCK.t*7.3+1)+Math.random()*0.1;
  SAUNA.fireM.color.setRGB(1.6*fl,0.62*fl,0.18*fl);SAUNA.light.intensity=(S.sauna||d<40)?6*fl:0;
  if(!S.sauna)return;S.sauna.t+=dt;if(keys.up||keys.down||keys.left||keys.right){endSauna();return}
  const sway=Math.sin(CLOCK.t*0.4)*0.03;camera.position.copy(SAUNA.seat);camera.position.y+=sway;const fov=camera.fov;camera.lookAt(SAUNA.look);$('#prompt')&&($('#prompt').hidden=true);
  if(AC&&(crackT-=dt)<=0){crackT=0.06+Math.random()*0.5;const out=ambOut(null);const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=1500+Math.random()*3000;const g2=AC.createGain();g2.gain.setValueAtTime(0.0001,t);g2.gain.exponentialRampToValueAtTime(0.05+Math.random()*0.08,t+0.003);g2.gain.exponentialRampToValueAtTime(0.0001,t+0.03+Math.random()*0.05);s.connect(f);f.connect(g2);g2.connect(out);s.start(t,Math.random()*0.8);s.stop(t+0.1)}}

// ---------- granite boulders with the mossy rock texture from Jonas's landscape model ----------
let ROCKS=null,rocksAt={x:1e9,y:1e9};
function initRocks(){const geo=new THREE.IcosahedronGeometry(1,3);const p=geo.attributes.position,uv=[];const v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=nt(v.x*1.3+3,v.z*1.3+v.y*0.7)*0.45+nt(v.x*3.1,v.y*3.1+v.z)*0.18;v.multiplyScalar(0.78+n);v.y=v.y<0?v.y*0.6:v.y*0.72;p.setXYZ(i,v.x,v.y,v.z);uv.push(Math.atan2(v.z,v.x)/TAU*2+0.5,v.y*0.7+0.5)}
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
  const m=new THREE.MeshStandardMaterial({color:0xd8d4cc,roughness:0.92,metalness:0});ENV_MATS.push(m);
  new THREE.TextureLoader().load('nature/rock.jpg',t=>{t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;m.map=t;m.needsUpdate=true},undefined,()=>{});
  ROCKS=new THREE.InstancedMesh(geo,m,1600);ROCKS.count=0;ROCKS.castShadow=true;ROCKS.receiveShadow=true;ROCKS.frustumCulled=false;ROCKS.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(1600*3),3);scene.add(ROCKS)}
const _re=new THREE.Euler();
function updateRocks(){if(!ROCKS)initRocks();if(Math.hypot(P.x-rocksAt.x,P.y-rocksAt.y)<30)return;rocksAt={x:P.x,y:P.y};
  const G=7,R=240,cx=Math.round(P.x/G),cy=Math.round(P.y/G),n=Math.ceil(R/G);let c=0;
  for(let j=-n;j<=n&&c<1600;j++)for(let i=-n;i<=n;i++){if(i*i+j*j>n*n)continue;const gx=cx+i,gy=cy+j;let h=(gx*92837111^gy*689287499)>>>0;h=(h^(h>>>15))*2246822519>>>0;const r1=(h&1023)/1024,r2=((h>>>10)&1023)/1024,r3=((h>>>20)&1023)/1024;
    const x=(gx+r1)*G,y=(gy+r2)*G;const cv=covAt(x,y);const gh=groundAt(x,y);const sd=shoreD(x,y);const nat=cv===C_FOREST||cv===C_NAT||cv===C_ROCK||cv===C_SCRUB;
    const shore=sd>-0.6&&sd<5&&gh>-0.4;const off=!shore&&sd<=-0.6&&sd>-10&&gh>-1.3&&!(x>130&&x<320&&y>-20&&y<130);
    const patch=nt(x*0.025+5,y*0.025+9);
    const dens=cv===C_ROCK?0.5:shore?(cv===C_PAVED?0:nat?0.5:cv===C_WET?0.06:0.22*sstep(0.3,0.6,patch)):off?0.2*sstep(0.45,0.7,patch):cv===C_FOREST?0.12:cv===C_NAT?0.1:cv===C_SCRUB?0.08:0;if(r3>dens)continue;
    if((!shore&&!off&&gh<0.1)||rdistAt(x,y)<5||bmaskAt(x,y)||onPier(x,y)||onPier(x+3,y)||onPier(x-3,y)||onPier(x,y+3)||onPier(x,y-3))continue;
    if(shore&&nat&&r2<0.42){// a granite slab: broad, low and smooth, sloping into the water
      const sx=2.4+r1*4.5,sy=0.4+r3*0.55,sz=2+r2*3.5;_re.set((r2-0.5)*0.25,r3*TAU,(r1-0.5)*0.2);_gq.setFromEuler(_re);_gs.set(sx,sy,sz);_gp.set(x,Math.max(gh,-0.3)-sy*0.25,y)}
    else if(off){const s=0.45+Math.pow(r1,1.6)*1.5;_re.set((r2-0.5)*0.5,r3*TAU,(r1-0.5)*0.4);_gq.setFromEuler(_re);_gs.set(s*(0.9+r2*0.5),s*(0.6+r3*0.4),s*(0.9+r1*0.4));_gp.set(x,Math.max(gh,-0.15-s*0.45),y)}
    else{const s=0.4+Math.pow(r1,2.2)*(cv===C_ROCK||shore?2.6:1.6);_re.set((r2-0.5)*0.5,r3*TAU,(r1-0.5)*0.4);_gq.setFromEuler(_re);_gs.set(s*(0.9+r2*0.5),s*(0.7+r3*0.5),s*(0.9+r1*0.4));_gp.set(x,gh-s*0.18,y)}
    {const rad=Math.max(_gs.x,_gs.z)*1.15;const nr=nearRoad(x,y,rad+2,null);if(nr&&nr.d<rad+0.6)continue}// never on or overhanging a road or path
    _gm.compose(_gp,_gq,_gs);ROCKS.setMatrixAt(c,_gm);
    _gc.setRGB(0.85+r2*0.25,0.85+r2*0.22,0.85+r3*0.2);ROCKS.setColorAt(c,_gc);if(++c>=1600)break}
  ROCKS.count=c;ROCKS.instanceMatrix.needsUpdate=true;ROCKS.instanceColor.needsUpdate=true}

// ---------- hedges and fences: OSM barriers plus garden boundaries around houses ----------
const OSM_BARRIERS=[["w",[-15.5,-31,-22,-35.5]],["w",[623.5,-55.5,626.5,-60,632,-55,630.5,-45]],["r",[503.5,-113,526,-93.5,519.5,-84.5]],["w",[606,-36.5,607,-44,606,-47,604,-49,602.5,-49,587,-45.5]],["w",[-998,-440,-987,-461.5,-976.5,-481,-913.5,-488.5,-879,-487.5,-826,-483.5,-783,-472,-773.5,-463.5,-746,-428.5,-742.5,-419.5,-739,-409.5]],["w",[-1619,2010,-1620.5,2027.5,-1654.5,2015.5,-1656,2017]],["f",[-1489,2070.5,-1505.5,2182]],["w",[-1714,1989.5,-1675.5,2009,-1666,2012,-1660,2013.5,-1658.5,2016.5]],["f",[-1642.5,2032.5,-1649,2143.5]],["w",[167,6,177,11.5,190.5,22]],["h",[-133.5,-265,-148,-237]],["h",[-226,-288.5,-190.5,-285]],["f",[817,-351,813.5,-354.5,806.5,-388.5,820,-401.5]],["f",[828.5,-409,860,-371.5,845,-358,840.5,-354.5]],["f",[-1005,-544,-1001,-545,-998.5,-545,-992,-542.5,-994,-536]],["f",[4762,-2120,4747.5,-2117.5,4694.5,-2015]],["h",[-1351.5,-2224.5,-1311,-2241.5]],["h",[-251.5,-2831,-224,-2780,-220.5,-2779,-213.5,-2784,-208,-2788.5,-204.5,-2793,-203.5,-2795]],["h",[-232,-2846.5,-203.5,-2795,-199.5,-2801]],["h",[-115,-2699.5,-109,-2674.5]],["f",[6273.5,2309.5,6297.5,2334.5,6284.5,2347,6260.5,2322,6273.5,2309.5]],["r",[34,25.5,44,9,39,6.5]],["r",[907.5,-377.5,899,-368.5,899.5,-365.5]],["r",[1426,553.5,1433.5,566.5,1441.5,571,1455.5,567.5,1457.5,568.5,1466,591]],["r",[1419.5,554,1428,575,1435,573.5,1440.5,574.5,1443.5,579,1451,600]],["f",[3368,67,3393.5,139.5,3405,136]]];
const BAR=[];// pieces: {k:'h'|'f'|'w',x,y,a,len}
const barGrid=new Map();
function barAdd(k,ax,ay,bx_,by_){const L=Math.hypot(bx_-ax,by_-ay);if(L<0.5)return;const n=Math.max(1,Math.round(L/2.4));for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n;const x=ax+(bx_-ax)*(t0+t1)/2,y=ay+(by_-ay)*(t0+t1)/2;const p={k,x,y,a:Math.atan2(by_-ay,bx_-ax),len:L/n};BAR.push(p);const key=gk(Math.floor(x/64),Math.floor(y/64));let arr=barGrid.get(key);if(!arr){arr=[];barGrid.set(key,arr)}arr.push(p)}}
function barOK(x,y){if(groundAt(x,y)<0.35||buildingAt(x,y,0.7)||onPier(x,y))return false;const nr=nearRoad(x,y,8,()=>true);return !(nr&&nr.d<nr.rd.hw+0.6)}
function buildBarriers(){for(const [k,p] of OSM_BARRIERS){for(let i=0;i+3<p.length;i+=2){if(Math.hypot((p[i]+p[i+2])/2-1210,(p[i+1]+p[i+3])/2+705)<55)continue;barAdd(k==='r'?'w':k,p[i],p[i+1],p[i+2],p[i+3])}}
  // garden boundaries: OSM has no property lines here, so each house gets a front boundary along its road with a gate gap, and sides back toward the house
  for(const b of BLD){if(b.area<45||b.area>320||/shed|garage|commercial|retail|industrial|church|apartments/.test(b.type))continue;const cv=covAt(b.cx,b.cy);if(cv!==C_RES&&cv!==C_GRASS&&cv!==C_NAT&&cv!==C_FOREST)continue;
    if(Math.hypot(b.cx-1210,b.cy+705)<60)continue;const r=mulberry32(b.seed^0x5bd1);const kind=r();if(kind>0.78)continue;const k=kind<0.42?'h':'f';const nr=nearRoad(b.cx,b.cy,32,DRIVEF);if(!nr||nr.rd.bridge||nr.rd.rank>=6)continue;
    let dx=b.cx-nr.x,dy=b.cy-nr.y;const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;if(dl<nr.rd.hw+4)continue;const tx_=-dy,ty_=dx;const off=nr.rd.hw+1.3;const fx=nr.x+dx*off,fy=nr.y+dy*off;
    const half=clamp(Math.sqrt(b.area)*0.95+4,8,17),gate=1.6;const depth=Math.min(dl-off+Math.sqrt(b.area)*0.6+6,26);
    const seg=(ax,ay,bx_,by_)=>{const L=Math.hypot(bx_-ax,by_-ay);const n=Math.max(1,Math.round(L/1.2));let s0=null;for(let i=0;i<=n;i++){const x=ax+(bx_-ax)*i/n,y=ay+(by_-ay)*i/n;const ok=barOK(x,y);if(ok&&s0==null)s0=[x,y];if((!ok||i===n)&&s0){const e=ok?[x,y]:[ax+(bx_-ax)*(i-1)/n,ay+(by_-ay)*(i-1)/n];barAdd(k,s0[0],s0[1],e[0],e[1]);s0=null}}};
    seg(fx-tx_*half,fy-ty_*half,fx-tx_*gate,fy-ty_*gate);seg(fx+tx_*gate,fy+ty_*gate,fx+tx_*half,fy+ty_*half);
    if(r()<0.7){seg(fx-tx_*half,fy-ty_*half,fx-tx_*half+dx*depth,fy-ty_*half+dy*depth);seg(fx+tx_*half,fy+ty_*half,fx+tx_*half+dx*depth,fy+ty_*half+dy*depth)}}}
function fenceTexture(){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.clearRect(0,0,256,128);g.fillStyle='#f2f0e8';
  for(let x=4;x<256;x+=21){g.beginPath();g.moveTo(x,128);g.lineTo(x,18);g.lineTo(x+6,6);g.lineTo(x+12,18);g.lineTo(x+12,128);g.fill()}g.fillStyle='#dedcd2';g.fillRect(0,34,256,9);g.fillRect(0,92,256,9);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
function hedgeTexture(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#2e4a22';g.fillRect(0,0,128,128);const r=mulberry32(9);for(let i=0;i<1400;i++){const v=r();g.fillStyle=`rgb(${30+v*50|0},${60+v*70|0},${22+v*30|0})`;g.beginPath();g.ellipse(r()*128,r()*128,1.5+r()*2.5,1+r()*1.5,r()*TAU,0,TAU);g.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
let BARM=null,barAt={x:1e9,y:1e9};
function initBarMeshes(){const hg=new THREE.BoxGeometry(1,1,1);hg.translate(0,0.5,0);const hp=hg.attributes.position;for(let i=0;i<hp.count;i++){const y=hp.getY(i);if(y>0.9){hp.setX(i,hp.getX(i)*1.0);hp.setZ(i,hp.getZ(i)*0.85)}}hg.computeVertexNormals();
  const hm=new THREE.MeshStandardMaterial({map:hedgeTexture(),roughness:0.95});ENV_MATS.push(hm);
  const fg=new THREE.PlaneGeometry(1,1);fg.translate(0,0.5,0);const fm=new THREE.MeshStandardMaterial({map:fenceTexture(),alphaTest:0.5,side:THREE.DoubleSide,roughness:0.7});ENV_MATS.push(fm);
  const wg=new THREE.BoxGeometry(1,1,1);wg.translate(0,0.5,0);const wm=mat(0x8a8680,{roughness:0.95});
  BARM={h:new THREE.InstancedMesh(hg,hm,1500),f:new THREE.InstancedMesh(fg,fm,1500),w:new THREE.InstancedMesh(wg,wm,600)};for(const m of Object.values(BARM)){m.count=0;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}}
function updateBarriers(){if(!BAR.length)return;if(!BARM)initBarMeshes();if(Math.hypot(P.x-barAt.x,P.y-barAt.y)<35)return;barAt={x:P.x,y:P.y};const cnt={h:0,f:0,w:0};const R=260;
  const gx0=Math.floor((P.x-R)/64),gx1=Math.floor((P.x+R)/64),gy0=Math.floor((P.y-R)/64),gy1=Math.floor((P.y+R)/64);
  for(let gx=gx0;gx<=gx1;gx++)for(let gy=gy0;gy<=gy1;gy++){const a=barGrid.get(gk(gx,gy));if(!a)continue;for(const p of a){const M=BARM[p.k];if(cnt[p.k]>=M.instanceMatrix.count)continue;
    const h=p.k==='h'?1.15+((p.x*7+p.y*3)%1+1)%1*0.4:p.k==='f'?0.95:0.8,w=p.k==='h'?0.85:p.k==='w'?0.5:1;_gq.setFromAxisAngle(_gy,-p.a);_gs.set(p.len+(p.k==='h'?0.25:0.02),h,w);_gp.set(p.x,groundAt(p.x,p.y)-0.05,p.y);_gm.compose(_gp,_gq,_gs);M.setMatrixAt(cnt[p.k]++,_gm)}}
  for(const k in BARM){BARM[k].count=cnt[k];BARM[k].instanceMatrix.needsUpdate=true}}

// ---------- easter eggs ----------
const EGG={booth:null,ringT:20,ringing:false,gnomes:[],found:0,ufo:null,typed:''};
function makeBooth(){const g=new THREE.Group();const red=mat(0xb8261e,{roughness:0.5}),gl=new THREE.MeshStandardMaterial({color:0xaac0cc,transparent:true,opacity:0.3,roughness:0.05,side:THREE.DoubleSide,depthWrite:false});
  for(const [x,z] of [[-0.5,-0.5],[0.5,-0.5],[-0.5,0.5],[0.5,0.5]])g.add(bx(0.08,2.3,0.08,red,x,1.15,z));g.add(bx(1.1,0.3,1.1,red,0,2.4,0));
  for(const [x,z,ry] of [[0,-0.5,0],[0,0.5,0],[-0.5,0,Math.PI/2],[0.5,0,Math.PI/2]]){const p=new THREE.Mesh(new THREE.PlaneGeometry(0.95,1.9),gl);p.position.set(x,1.2,z);p.rotation.y=ry;g.add(p)}
  g.add(bx(0.25,0.4,0.15,mat(0x2a2a2a),0.4,1.4,0));const s=makeSign(['TELE'],'#b8261e','#ffffff',0.9,0.25);s.position.set(0,2.4,0.56);s.rotation.y=Math.PI/2;g.add(s);return g}
function makeGnome(){const g=new THREE.Group();g.add(ell(0.12,0.16,0.12,mat(0x2a5aa8),0,0.2,0,10));g.add(ell(0.08,0.08,0.08,mat(0xe8b898),0,0.42,0,10));g.add(ell(0.07,0.09,0.07,mat(0xf2f0ea),0,0.36,0.04,8));
  const hat=new THREE.Mesh(new THREE.ConeGeometry(0.085,0.25,12),mat(0xc81e1e));hat.position.y=0.6;g.add(hat);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
function initEggs(){
  // a red phone box in Vaxholm that rings when you are near
  for(let k=0;k<200&&!EGG.booth;k++){const a=k*0.7,d=6+k*0.4;const x=30+Math.cos(a)*d,y=-20+Math.sin(a)*d;const nr=nearRoad(x,y,8,DRIVEF);if(!nr||nr.d<nr.rd.hw+1||nr.d>nr.rd.hw+3||buildingAt(x,y,1.5)||groundAt(x,y)<0.5)continue;
    const m=makeBooth();m.position.set(x,groundAt(x,y),y);m.rotation.y=-nr.a;scene.add(m);EGG.booth={x,y,m};POIS.push({kind:'booth',name:tx(['Telefonkiosken','The phone box']),x,y,r:3})}
  // seven garden gnomes hidden around the islands, one at Jonas's gazebo
  const spots=[[1199,-707]];const r=mulberry32(777);for(let k=0;k<4000&&spots.length<7;k++){const b=BLD[Math.floor(r()*BLD.length)];if(!b||b.area<50||b.area>250||covAt(b.cx,b.cy)!==C_RES)continue;if(spots.some(s=>Math.hypot(s[0]-b.cx,s[1]-b.cy)<900))continue;
    for(let t=0;t<12;t++){const a=r()*TAU,d=Math.sqrt(b.area)*0.7+2+r()*3;const x=b.cx+Math.cos(a)*d,y=b.cy+Math.sin(a)*d;if(buildingAt(x,y,0.6)||groundAt(x,y)<0.5||rdistAt(x,y)<4)continue;spots.push([x,y]);break}}
  for(const [x,y] of spots){const m=makeGnome();m.position.set(x,groundAt(x,y),y);m.rotation.y=Math.random()*TAU;scene.add(m);EGG.gnomes.push({x,y,m,got:false})}
  // something hovers over the Rindö forest after midnight
  const u=new THREE.Group();const disc=new THREE.Mesh(new THREE.SphereGeometry(4,32,12),new THREE.MeshStandardMaterial({color:0x9aa0a8,metalness:0.9,roughness:0.25,emissive:0x203040}));disc.scale.y=0.22;u.add(disc);
  const dome=new THREE.Mesh(new THREE.SphereGeometry(1.4,24,12,0,TAU,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0x88ffcc,emissive:0x44ffaa,emissiveIntensity:1.2,transparent:true,opacity:0.7}));dome.position.y=0.5;u.add(dome);
  for(let i=0;i<8;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(0.22,8,6),new THREE.MeshBasicMaterial({color:i%2?0xff5050:0x50ffcc}));l.position.set(Math.cos(i/8*TAU)*3.6,-0.1,Math.sin(i/8*TAU)*3.6);u.add(l)}
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.2,4.5,34,24,1,true),new THREE.MeshBasicMaterial({color:0x88ffcc,transparent:true,opacity:0.12,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));beam.position.y=-17;beam.renderOrder=8;u.add(beam);
  u.visible=false;scene.add(u);EGG.ufo={m:u,x:2350,y:420}}
function eggMenu(p){if(p.kind!=='booth')return false;const L=[['Hallå? ... Det är din fru. Jag glömde stänga av spisen. Kan du kolla? ... Klick.','Hello? ... It is your wife. I forgot to turn off the stove. Can you check? ... Click.'],
  ['Grattis! Du har vunnit en weekendresa till Vaxholm. Du är redan här. Tack för samtalet.','Congratulations! You have won a weekend trip to Vaxholm. You are already here. Thank you for calling.'],
  ['Det här är Fröken Ur. Vid nästa ton är klockan... tidernas ände. Apokalypsen har redan varit. Pip, pip, pip.','This is Fröken Ur, the speaking clock. At the third stroke it will be... the end of times. The apocalypse has already happened. Beep, beep, beep.'],
  ['Hej, är det Pizzeria Kastellet? En Vesuvio och en Hawaii. ... Va? Fel nummer?','Hi, is this Pizzeria Kastellet? One ham pizza and one Hawaiian. ... What? Wrong number?'],
  ['En röst viskar: "Du försov dig, Lasse. Upptäck allt, så ses vi." Sedan bara brus.','A voice whispers: "You overslept, Lasse. Discover everything, and we will meet." Then only static.']];
  const l=EGG.ringing?pick(L,Math.random):['Kopplingstonen surrar. Du har inga 50-öringar.','The dial tone hums. You have no coins.'];EGG.ringing=false;EGG.ringT=40+Math.random()*60;
  openMenu({page:'LAZY-TEXT 190 · TELEVERKET',title:tr('TELEFONKIOSKEN','THE PHONE BOX'),lines:[{t:tx(l),sub:1}],opts:[]});return true}
function ringSound(){if(!AC||!EGG.booth)return;const out=ambOut(EGG.booth.x,EGG.booth.y);const t=AC.currentTime;for(let k=0;k<2;k++)for(let i=0;i<14;i++){const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=i%2?440:480;g.gain.setValueAtTime(0.025,t+k*0.5+i*0.028);g.gain.setValueAtTime(0,t+k*0.5+i*0.028+0.025);o.connect(g);g.connect(out);o.start(t+k*0.5+i*0.028);o.stop(t+k*0.5+i*0.028+0.03)}}
let eggSlow=0;
function updateEggs(dt){if(!EGG.ufo)initEggs();
  if(EGG.booth){const d=Math.hypot(P.x-EGG.booth.x,P.y-EGG.booth.y);if(d<60){EGG.ringT-=dt;if(EGG.ringT<=0&&!EGG.ringing){EGG.ringing=true;toast(tr('Ring ring','Ring ring'),tr('Telefonen i kiosken ringer.','The phone in the box is ringing.'),'#ff4a3a')}if(EGG.ringing&&(eggSlow+=dt)>3){eggSlow=0;ringSound()}}}
  for(const G of EGG.gnomes){if(G.got)continue;G.m.rotation.y+=dt*0.2;if(Math.hypot(P.x-G.x,P.y-G.y)<1.6){G.got=true;G.m.visible=false;EGG.found++;S.money+=50;blip(1320,0.2);
    toast(tr(`Trädgårdstomte ${EGG.found} av ${EGG.gnomes.length}`,`Garden gnome ${EGG.found} of ${EGG.gnomes.length}`),EGG.found<EGG.gnomes.length?tr('Under den låg en femtiolapp. Fler tomtar gömmer sig i trädgårdarna.','Under it was a fifty-kronor note. More gnomes hide in the gardens.'):tr('Alla tomtar hittade! Du utnämns till Tomtekung av Vaxholm. Din morgonrock blir guldfärgad.','All gnomes found! You are crowned Gnome King of Vaxholm. Your dressing gown turns gold.'),'#ffe81a');
    if(EGG.found===EGG.gnomes.length){ROBE_COL.gold=[2.1,1.7,0.6];S.look.robe='gold';applyLook()}}}
  const m=S.time%1440,U=EGG.ufo;const on=m<120;U.m.visible=on;if(on){U.m.position.set(U.x+Math.sin(CLOCK.t*0.3)*30,groundAt(U.x,U.y)+48+Math.sin(CLOCK.t*1.1)*2,U.y+Math.cos(CLOCK.t*0.23)*30);U.m.rotation.y+=dt*0.8;
    if(!S.abducted&&Math.hypot(P.x-U.m.position.x,P.y-U.m.position.z)<5&&P.mode==='foot'){S.abducted=true;U.x=1e6;U.m.visible=false;advance(150);P.x=514;P.y=46;P.h=surfAt(P.x,P.y,5);camInit=false;
      toast(tr('???','???'),tr('Ett grönt ljus. Ett surrande. Sedan ingenting. Du vaknar vid Kastellet och klockan har gått två och en halv timme. Någon har strukit din morgonrock.','A green light. A hum. Then nothing. You wake up by the fortress and two and a half hours have passed. Someone has ironed your dressing gown.'),'#88ffcc')}}}
addEventListener('keydown',e=>{if(!S.playing||menuOpen)return;if(e.key&&e.key.length===1){EGG.typed=(EGG.typed+e.key.toLowerCase()).slice(-12);
  if(/himmel$|heaven$/.test(EGG.typed)){EGG.typed='';goHeaven(true)}
  else if(/abba$/.test(EGG.typed)){EGG.typed='';toast('Waterloo?',tr('Någonstans långt bort spelar någon fyra ackord på ett piano. Sedan tystnar det.','Somewhere far away someone plays four chords on a piano. Then silence.'),'#ff9ad8')}
  else if(/1994$/.test(EGG.typed)){EGG.typed='';{S.cheat94=(S.cheat94|0)+1;S.money+=1000;blip(880,0.1);toast('1994',tr('Fusk! 1 000 kr dyker upp i plånboken.','Cheat! 1,000 kr appears in your wallet.'),'#ffe81a')}}
  else if(/brons$/.test(EGG.typed)){EGG.typed='';S.money+=94;toast(tr('VM 94','World Cup 94'),tr('Sverige tar brons i USA! Fast det har inte hänt än. Du hittar 94 kr i fickan.','Sweden take bronze in the USA! Though it has not happened yet. You find 94 kr in your pocket.'),'#ffe81a')}}});

// ---------- the end: discover every place and you go to heaven ----------
function goHeaven(cheat,why){if(S.heaven)return;S.heaven={t:0,cheat,why};closeMenu&&closeMenu();if(P.veh)leaveVehicle(true);
  const o=document.createElement('div');o.id='heaven';o.style.cssText='position:fixed;inset:0;z-index:50;pointer-events:none;opacity:0;transition:opacity 6s ease;background:radial-gradient(ellipse at 50% 35%,#fffef6 0%,#fff3c8 35%,#f6d98a 70%,#e8c060 100%);overflow:hidden;font-family:inherit';
  let clouds='';for(let i=0;i<14;i++){const x=Math.random()*100,y=40+Math.random()*60,s=120+Math.random()*260;clouds+=`<div style="position:absolute;left:${x}%;top:${y}%;width:${s}px;height:${s*0.45}px;border-radius:50%;background:#fff;filter:blur(18px);opacity:.85;transform:translate(-50%,-50%);animation:hvdrift ${18+Math.random()*20}s linear infinite alternate"></div>`}
  o.innerHTML=`<style>@keyframes hvdrift{from{margin-left:-60px}to{margin-left:60px}}#heaven .tt{background:#000;color:#fff;max-width:560px;margin:12vh auto 0;padding:18px 22px;line-height:1.5;position:relative;pointer-events:auto}#heaven .tt b{color:#ffe81a}#heaven button{margin-top:14px;margin-right:8px;font:inherit;background:#3ff3f3;color:#000;border:0;padding:6px 12px;cursor:pointer}</style>${clouds}
    <svg viewBox="0 0 200 120" style="position:absolute;left:50%;bottom:4%;width:min(70vw,620px);transform:translateX(-50%);opacity:.9"><g fill="none" stroke="#d8b040" stroke-width="2.2"><path d="M20 118V40Q100-10 180 40V118"/><path d="M100 118V22"/>${Array.from({length:15},(_,i)=>`<path d="M${28+i*10.5} 118V${44-Math.sin((i+1)/16*Math.PI)*26}"/>`).join('')}<circle cx="100" cy="66" r="14"/></g></svg>
    <div class="tt"><div style="color:#3ff3f3">LAZY-TEXT 999 · HIMLEN</div><p><b>${why==='cans'?tr('Du har pantat varenda burk i Vaxholm.','You have returned every single can in Vaxholm.'):tr('Du har upptäckt hela Vaxholm.','You have discovered all of Vaxholm.')}</b></p><p>${tr('Ljuset blir vitare. Vågorna tystnar. Du svävar uppåt, förbi Kastellet, förbi måsarna, genom molnen. Vid pärleporten står alla. Din fru vinkar och säger: "Där är du ju, Lasse. Vi har väntat sedan i fredags. Du försov dig."','The light turns white. The waves fall silent. You float upwards, past the fortress, past the gulls, through the clouds. Everyone is standing at the pearly gates. Your wife waves and says: "There you are, Lasse. We have been waiting since Friday. You overslept."')}</p><p>${why==='cans'?tr('Sankte Per bläddrar i en tjock bunt pantkvitton och ler. "Varenda burk. Vi har en särskild plats för sådana som du. Och klädkoden är godkänd."','Saint Peter leafs through a thick stack of can receipts and smiles. "Every single can. We have a special place for people like you. And the dress code is approved."'):tr('Sankte Per kollar listan och nickar mot din morgonrock. "Klädkod: godkänd."','Saint Peter checks the list and nods at your dressing gown. "Dress code: approved."')}</p><p style="color:#aaa">${tr(`Tid i Vaxholm: ${S.day} dygn. Stulna fordon: ${S.stolen}. Pantade burkar: ${S.recycled}. Pengar kvar: ${Math.round(S.money)} kr.`,`Time in Vaxholm: ${S.day} days. Vehicles stolen: ${S.stolen}. Cans returned: ${S.recycled}. Money left: ${Math.round(S.money)} kr.`)}</p><p style="font-size:12px;color:#888">THE END · LazyBoy's World</p>
    <button id="hv-stay">${tr('Stanna kvar på jorden en stund till','Stay on earth a little longer')}</button><button id="hv-again">${tr('Börja om','Start again')}</button></div>`;
  document.body.appendChild(o);requestAnimationFrame(()=>o.style.opacity='1');
  o.querySelector('#hv-stay').onclick=()=>{o.remove();S.heaven=null;camInit=false};o.querySelector('#hv-again').onclick=()=>location.reload();
  if(AC){const t=AC.currentTime;[0,4,7,11,14].forEach((n,i)=>{const os=AC.createOscillator(),g=AC.createGain();os.type='sine';os.frequency.value=mtof(60+n);g.gain.setValueAtTime(0.0001,t+i*0.6);g.gain.exponentialRampToValueAtTime(0.05,t+i*0.6+1.5);g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.6+9);os.connect(g);g.connect(master);os.start(t+i*0.6);os.stop(t+i*0.6+9.2)})}}
function updateHeaven(dt){if(!S.heaven)return;S.heaven.t+=dt;const t=S.heaven.t;karl.visible=true;karl.position.y=P.h+t*t*0.6;camera.position.set(P.x-8,P.h+4+t*t*0.6,P.y-8);camera.lookAt(P.x,karl.position.y+1,P.y)}
