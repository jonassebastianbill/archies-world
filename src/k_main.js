
// ================= main loop & boot =================
let pendMax=0,loadDrawT=-1e9;const LZ=(p,l)=>{if(window.LZL)LZL.set(p,l)};
let last=performance.now(),dataReady=false,worldReady=false,loadStage='',pendingN=0,timeT=0,slowT=0,miniT=0,discT2=0;
function updateLoadMsg(){const lm=$('#loadmsg');if(!lm)return;lm.textContent=!dataReady?(loadStage||tr('Hämtar kartan …','Loading the map …')):!worldReady?tr(`Bygger Vaxholm … ${pendingN} kvar`,`Building Vaxholm … ${pendingN} left`):tr('Klart. Skärgården väntar.','Ready. The archipelago is waiting.')}
window.addEventListener('error',e=>{const el=$('#err');el.hidden=false;el.textContent='Fel: '+(e.message||e)+(e.filename?` (${e.lineno}:${e.colno})`:'')});
function frame(t){const dt=Math.min(0.05,(t-last)/1000);last=t;
  if(dataReady){
    if(S.playing&&!S.paused&&!menuOpen&&!S.map)update(dt);else if(!S.playing){CLOCK.t+=dt;CAM.yawOff+=dt*0.04;S.time+=dt/30}
    TREE_UNI.uTime.value=CLOCK.t;waterUni.uTime.value=CLOCK.t;skyUni.uTime.value=CLOCK.t;
    const pc=updateChunks(P.x,P.y,worldReady?5:40,false);const pb=updateBCells(P.x,P.y,worldReady?4:40,false);pendingN=pc+pb;updateFarTrees(P.x,P.y,worldReady?3:20,false);
    if(!worldReady){pendMax=Math.max(pendMax,pendingN);LZ(0.78+0.21*(pendMax?1-pendingN/pendMax:1));if(pendingN===0){worldReady=true;pendMax=0;$('#go').disabled=false;LZ(1);if(typeof rsReady62==='function')rsReady62()}updateLoadMsg()}
    if((slowT+=dt)>0.4){slowT=0;updateVehMeshes();updateLampLights();if(canDirty||true){updateCanMesh();canDirty=false}for(const F of FERRIES)F.mesh.visible=Math.hypot(F.x-P.x,F.y-P.y)<3000;for(const B of WAX)B.mesh.visible=Math.hypot(B.x-P.x,B.y-P.y)<3500}
    if((timeT+=dt)>0.25){timeT=0;applyTime();SIGN_MATS.forEach(m=>m.emissiveIntensity=TOD.night*0.8)}
    updateKarl(dt);updateCamera(dt);if(typeof drunkCam==='function')drunkCam();updateRadio(dt);if(S.playing&&!S.paused&&!menuOpen&&!S.map)updateLife(dt);updateHeadlight();CAN_GLOW_UNI.uTime.value=CLOCK.t;
    // shadows follow the player, snapped to texels to avoid shimmer
    const ld=TOD.lightDir||TOD.dir;const tx0=Math.round(P.x/0.5)*0.5,tz0=Math.round(P.y/0.5)*0.5;sunL.target.position.set(tx0,P.h,tz0);sunL.position.set(tx0+ld.x*400,P.h+ld.y*400,tz0+ld.z*400);sunL.target.updateMatrixWorld();
    sky.position.copy(camera.position);water.position.set(camera.position.x,0,camera.position.z);
    renderer.shadowMap.needsUpdate=GFX.high;
    // v62: while the world is still being built behind the loading card, draw a few frames a second at low resolution so the work goes to the building
    if(worldReady||t-loadDrawT>250){loadDrawT=t;renderScene();renderReflection()}
    if(S.playing){if((hudT+=dt)>0.12){hudT=0;updateHUD()}if((miniT+=dt)>0.2){miniT=0;drawMinimap()}if((discT2+=dt)>0.3){discT2=0;reveal(P.x,P.y,S.ride?260:P.mode==='car'?220:170);checkPlaces()}}
    if(AC&&engGain){const m=P.mode;const motor=(m==='car'||m==='moped'||m==='mc'||(m==='boat'&&!(P.veh&&P.veh.model==='Eka'))||S.ride)&&!S.paused;const mx=S.ride?12:SPEC[m]?SPEC[m].max||10:10;const r=motor?Math.min(1,Math.abs(P.spd)/mx):0;
      engOsc.frequency.setTargetAtTime(m==='moped'?70+r*160:m==='mc'?48+r*150:m==='boat'?40+r*60:S.ride?32+r*40:36+r*80,AC.currentTime,0.1);engFilt.frequency.setTargetAtTime(m==='moped'?900:280+r*480,AC.currentTime,0.1);engOsc.type=m==='moped'?'square':'sawtooth';engGain.gain.setTargetAtTime(motor?(m==='moped'?0.02:m==='mc'?0.035:S.ride?0.025:0.04):0,AC.currentTime,0.15)}
  }else if(t-loadDrawT>250){loadDrawT=t;renderScene()}
  requestAnimationFrame(frame)}
const tick=()=>new Promise(r=>setTimeout(r,0));
async function boot(){try{
  loadStage=tr('Hämtar kartdata (1,7 MB) …','Downloading map data (1.7 MB) …');updateLoadMsg();
  let d;if(window.LZL){const buf=await LZL.fetch('vax3.json',0.44,0.64,loadStage);d=JSON.parse(new TextDecoder().decode(buf))}else{const r=await fetch('vax3.json');if(!r.ok)throw new Error('HTTP '+r.status);d=await r.json()}
  loadStage=tr('Formar öarna …','Shaping the islands …');LZ(0.66);updateLoadMsg();await tick();
  decodeWorld(d);
  loadStage=tr('Lägger ut vägar, bryggor och hus …','Laying out roads, jetties and houses …');LZ(0.70);updateLoadMsg();await tick();
  initWater();buildFar();indexBCells();buildBridges();genShoreJetties();buildPiers();buildLampsAndFlags();
  loadStage=tr('Parkerar bilar och båtar …','Parking cars and boats …');LZ(0.74);updateLoadMsg();await tick();
  populate();buildWildlife();buildBarriers();buildGraphs();buildFerries();buildWaxLines();buildPOIMeshes();buildShoreExtras();initDisc();
  karl=makeKarl();scene.add(karl);loadArchie();
  P.x=START.x;P.y=START.y;P.a=START.a;P.h=surfAt(P.x,P.y,5);reveal(P.x,P.y,220);
  CAM.yawOff=-0.5;applyTime();updateEnv(true);dataReady=true;LZ(0.78);updateLoadMsg();
}catch(e){console.error(e);const el=$('#err');el.hidden=false;el.textContent=tr('Kunde inte ladda världen: ','Could not load the world: ')+e.message;if(window.LZL)LZL.fail(el.textContent)}}
$('#go').onclick=()=>{initAudio();if(AC&&AC.state==='suspended')AC.resume();
  $('#start').hidden=true;$('#hud').hidden=false;if(isTouch)$('#touch').hidden=false;S.playing=true;CAM.yawOff=0;resize();setStation(0);
  toast(tr('Hemma, fredag kväll','Home, Friday evening'),tr('Lasse "LazyBoy" B., 35, kliver ut på trappan. Kvällssolen ligger lågt över Skarpö. Inte en båt på fjärden, inte en bil på vägen. Din blå Volvo 240 och cykeln står vid huset.','Lasse "LazyBoy" B., 35, steps out onto the porch. The evening sun is low over Skarpö. Not a boat on the water, not a car on the road. Your blue Volvo 240 and your bike are by the house.'),'#ffe81a');
  setTimeout(()=>toast(tr('Tips','Tip'),tr('Bron vid Skarpövägens början tar dig till Rindö. Därifrån går den gula vägfärjan över till Vaxholm. Stjäl en båt vid bryggorna eller simma.','The bridge at the start of Skarpövägen takes you to Rindö. From there the yellow road ferry crosses to Vaxholm. Steal a boat at the jetties, or swim.')),9000);
  setTimeout(()=>toast(tr('Tips','Tip'),tr('Butikerna har olika saker att göra. Hos frisören kan du byta frisyr. R byter radiokanal, prova Bandit 106,3.','Each shop has its own things to do. At the hairdresser you can change your haircut. R changes station, try Bandit 106.3.')),27000);
  setTimeout(()=>toast(tr('Tips','Tip'),tr('Plocka burkar längs vägarna och panta dem på ICA eller Coop. Pantar du alla kommer du till himlen. Kartan (M) visar bara det du har sett. Kameran följer dig. Dra med musen för att titta runt, C byter vy.','Pick up cans along the roads and return them at ICA or Coop. Return them all and you go to heaven. The map (M) only shows what you have seen. The camera follows you. Drag the mouse to look around, C changes view.')),18000)};
resize();applyLang();requestAnimationFrame(frame);boot();
