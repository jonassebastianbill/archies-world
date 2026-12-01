
// ================= v29 (Jonas 2026-11-30): cheats, LazyBoy at the wheel, his voice in the world, aiming, animals =================

// ---------- cheat codes: 80085 a Porsche (on land) or a Stridsbåt 90 (on the water), 7015 a bottle of wine ----------
ITEMS.wine={sv:'vinflaska',en:'bottle of wine',drink:8,alc:1.3};
if(ARMP.vodka)ARMP.wine=ARMP.vodka;GRIP.wine={g:0.1,r:0.037};
SIP_L.wine=['Rött, direkt ur flaskan. Det smakar ek och söndagsmiddag.','Red, straight from the bottle. It tastes of oak and Sunday dinner.'];
THROW_L.wine=[['Flaskan landar i gräset utan att gå sönder. Det känns som slöseri.','The bottle lands in the grass without breaking. It feels like a waste.']];
{const _m=makeItemMesh;makeItemMesh=function(k){if(k!=='wine')return _m(k);const g=new THREE.Group();
  const gl=new THREE.MeshStandardMaterial({color:0x1c3a1e,roughness:0.08,metalness:0.2,transparent:true,opacity:0.85});g.add(lathe([[0,0],[0.037,0],[0.038,0.19],[0.034,0.215],[0.016,0.25],[0.014,0.3],[0,0.3]],gl,20));
  const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.0385,0.0385,0.08,20,1,true),new THREE.MeshStandardMaterial({map:labelTex('#efe6cc','#6a1420','VIN'),roughness:0.7}));lb.position.y=0.1;g.add(lb);
  g.add(cyl(0.0155,0.0155,0.04,mat(0x7a1424,{roughness:0.5,metalness:0.3}),0,0.3,0));return g}}
function cheatSpawn(){const onWater=P.mode==='boat'||P.mode==='swim'||groundAt(P.x,P.y)<0;const rx=mulberry32((Math.random()*1e9)|0);let v=null;
  if(!onWater){for(const r of [4.2,6,8,11])for(let k=0;k<16&&!v;k++){const a=P.a+((k+1)>>1)*(k&1?1:-1)*TAU/16,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(groundAt(x,y)>0.3&&!buildingAt(x,y,1.6)){v=makeVeh('car',x,y,P.a,rx);v.model='Porsche Boxster';v.col=0x8a0c14;v.spec=SPEC2.boxster;v.fuel=64;v.max=64}}
    if(!v)return toast('80085',tr('Det finns ingen plats för en Porsche här.','There is no room for a Porsche here.'),'#aaaaaa')}
  else{for(const r of [10,14,18,24])for(let k=0;k<16&&!v;k++){const a=P.a+((k+1)>>1)*(k&1?1:-1)*TAU/16,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;let ok=true;for(const [dx,dy] of [[0,0],[8,0],[-8,0],[0,3],[0,-3]])if(groundAt(x+dx*Math.cos(P.a)-dy*Math.sin(P.a),y+dx*Math.sin(P.a)+dy*Math.cos(P.a))>-0.8)ok=false;if(ok)v=boatKind(makeVeh('boat',x,y,P.a,rx),'cb90',rx)}
    if(!v)return toast('80085',tr('För grunt för en Stridsbåt 90 här. Ut på djupare vatten.','Too shallow for a Combat Boat 90 here. Head for deeper water.'),'#aaaaaa')}
  v.own=true;v.cheat=true;VEH.push(v);vAdd(v);blip(880,0.1);
  toast('80085',v.type==='car'?tr('En röd Porsche Boxster står plötsligt bredvid dig. Nycklarna sitter i.','A red Porsche Boxster is suddenly parked next to you. The keys are in it.'):tr('Kustbevakningens Stridsbåt 90 gungar plötsligt bredvid dig. Ingen ombord.','The coast guard\'s Combat Boat 90 is suddenly bobbing next to you. Nobody on board.'),'#ffe81a')}
const CHEAT29={typed:''};
addEventListener('keydown',e=>{if(!S.playing||menuOpen||!e.key||e.key.length!==1)return;CHEAT29.typed=(CHEAT29.typed+e.key).slice(-8);
  if(/80085$/.test(CHEAT29.typed)){CHEAT29.typed='';cheatSpawn()}
  else if(/7015$/.test(CHEAT29.typed)){CHEAT29.typed='';if(P.mode!=='foot'){toast('7015',tr('Kliv ur först, sedan blir det vin.','Get out first, then there will be wine.'),'#aaaaaa');return}give('wine');toast('7015',tr('En flaska rött dyker upp i handen. Korken är redan dragen.','A bottle of red appears in your hand. The cork is already out.'),'#ffe81a')}});

// ---------- LazyBoy sits at the wheel and can be seen through the car windows ----------
const _seatV=new THREE.Vector3();
const CARP=[[1,-0.52,0.992,0.532,0.416,-0.183,-0.247],[0.941,0.346,0.983,-0.517,-0.117,-0.217,-0.114]];
{const _k=updateKarl;updateKarl=function(dt){_k(dt);try{vehTilt29(dt)}catch(e){}const v=P.veh;if(P.mode!=='car'||!v||v.big||!v.mesh||!karl)return;const st=v.mesh.userData.seat;if(!st)return;
  karl.visible=true;poseKarl(karl,'ride',0,0);const A=karl.userData.arms,L=karl.userData.legs;
  // sitting: thighs along the seat, shins down to the pedals; both hands on the rim at ten to two (poses solved against the rig)
  for(let i=0;i<2;i++){L[i].hip.rotation.z=1.65;L[i].knee.rotation.z=-0.6;L[i].hip.rotation.x=(i?1:-1)*0.06;const p=CARP[i];A[i].sh.rotation.set(p[1],p[6],p[0]);A[i].el.rotation.z=p[2];A[i].wr.rotation.set(p[3],p[4],p[5])}karl.userData.torso.rotation.z=0;karl.userData.head.rotation.z=0.05;
  applyArchie(karl);
  const sw=v.mesh.userData.swheel;const ox=sw?sw[0]-0.5:st[0]+0.12,oy=sw?sw[1]-1.335:st[1]-0.95;v.mesh.updateMatrixWorld(true);_seatV.set(ox,oy,st[2]).applyMatrix4(v.mesh.matrixWorld);karl.position.copy(_seatV);karl.quaternion.copy(v.mesh.quaternion)}}

// ---------- his voice comes from him: placed at his head, a little quieter, with the air and a faint echo of the place around it ----------
const VOX3={verb:null};
function voxVerb(){if(VOX3.verb||!AC)return VOX3.verb;const len=Math.floor(AC.sampleRate*0.9),ir=AC.createBuffer(2,len,AC.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++){const t=i/AC.sampleRate;d[i]=(Math.random()*2-1)*Math.exp(-t*7)*(t<0.012?0:1)}}
  const cv=AC.createConvolver();cv.buffer=ir;const wet=AC.createGain();wet.gain.value=0.14;cv.connect(wet);wet.connect(master);VOX3.verb=cv;return cv}
const _vh=new THREE.Vector3(),_vf=new THREE.Vector3(),_vu=new THREE.Vector3();
function voxListener(){if(!AC||!camera)return;const L=AC.listener;camera.getWorldDirection(_vf);_vu.set(0,1,0).applyQuaternion(camera.quaternion);const p=camera.position;
  if(L.positionX){L.positionX.value=p.x;L.positionY.value=p.y;L.positionZ.value=p.z;L.forwardX.value=_vf.x;L.forwardY.value=_vf.y;L.forwardZ.value=_vf.z;L.upX.value=_vu.x;L.upY.value=_vu.y;L.upZ.value=_vu.z}
  else if(L.setPosition){L.setPosition(p.x,p.y,p.z);L.setOrientation(_vf.x,_vf.y,_vf.z,_vu.x,_vu.y,_vu.z)}}
function voxHeadPos(){if(karl&&karl.visible&&typeof headWorld==='function'){headWorld(_vh);if(isFinite(_vh.x))return _vh}return _vh.set(P.x,P.h+1.5,P.y)}
function panAt(pn,h){if(pn.positionX){pn.positionX.value=h.x;pn.positionY.value=h.y;pn.positionZ.value=h.z}else pn.setPosition(h.x,h.y,h.z)}
// each sound: a gentle band-pass (the close-mic boom and hiss go), half the old level, placed at his head in 3D, with a faint echo of the surroundings
vox=function(k,o){o=o||{};if(Array.isArray(k))k=k[Math.floor(Math.random()*k.length)];if(!AC||!S.playing)return false;const now=AC.currentTime,dl=o.delay||0;
  if(!o.over&&VOX.busy>now+dl)return false;if(o.cd&&VOX.cd[o.cd]>CLOCK.t)return false;const b=voxLoad(k);if(!b||b==='loading')return false;voxListener();
  const s=AC.createBufferSource();s.buffer=b;s.playbackRate.value=0.985+Math.random()*0.03;
  const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=140;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;lp.Q.value=0.5;
  const g=AC.createGain();g.gain.value=(o.vol||1)*0.5;const pn=AC.createPanner();pn.panningModel='HRTF';pn.distanceModel='inverse';pn.refDistance=2.2;pn.rolloffFactor=1;pn.maxDistance=200;panAt(pn,voxHeadPos());
  s.connect(hp);hp.connect(lp);lp.connect(g);g.connect(pn);pn.connect(master);const v=voxVerb();if(v){const sd=AC.createGain();sd.gain.value=(o.vol||1)*0.35;g.connect(sd);sd.connect(v)}
  s.start(now+dl);s.onended=()=>{try{pn.disconnect();g.disconnect()}catch(e){}};VOX.live=VOX.live||[];VOX.live.push({pn,end:now+dl+b.duration+0.2});
  if(!o.over)VOX.busy=now+dl+b.duration;if(o.cd)VOX.cd[o.cd]=CLOCK.t+(o.cdT||60);return true};
// he moves while he talks: keep the sound on his head
{const _u=update;update=function(dt){_u(dt);if(!AC||!VOX.live||!VOX.live.length)return;voxListener();const h=voxHeadPos(),now=AC.currentTime;
  for(let i=VOX.live.length-1;i>=0;i--){const L=VOX.live[i];if(now>L.end){VOX.live.splice(i,1);continue}panAt(L.pn,h)}}}

// ---------- aiming the rifle: the crosshair stays in the middle and the bullet goes where it points; near an animal it locks on ----------
const AIM={t:0,pt:null,on:false,br:null,down:null};
const _ad=new THREE.Vector3(),_ao=new THREE.Vector3();
function aimArmed(){return HELD.kind==='rifle'&&P.mode==='foot'&&!menuOpen&&!S.ride&&!(typeof CANNON!=='undefined'&&CANNON.on)}
function aimTarget(){camera.updateMatrixWorld();camera.getWorldDirection(_ad);_ao.copy(camera.position);const s=Math.max(0.5,(P.x-_ao.x)*_ad.x+(P.h+1.4-_ao.y)*_ad.y+(P.y-_ao.z)*_ad.z+0.6);
  const o=[_ao.x+_ad.x*s,_ao.y+_ad.y*s,_ao.z+_ad.z*s],d=[_ad.x,_ad.y,_ad.z];const h=traceShot(o,d,420);return h?[h.x,h.y,h.z]:[o[0]+d[0]*400,o[1]+d[1]*400,o[2]+d[2]*400]}
aimDir=function(){const o=muzzle0();const A=RIFLE.lockA;let T=null;if(A&&!A.dead&&A.mesh&&A.mesh.visible)T=animalCentre(A);else if(aimArmed())T=AIM.pt;if(!T)return aimFree();
  const dx=T[0]-o[0],dy=T[1]-o[1],dz=T[2]-o[2],L=Math.hypot(dx,dy,dz)||1;return [dx/L,dy/L,dz/L]};
{const _r=updateRifle;updateRifle=function(dt){_r(dt);const armed=aimArmed();
  if(!AIM.br){const b=document.createElement('div');b.style.cssText='position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;pointer-events:none;z-index:30;display:none';
    b.innerHTML='<svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="#ff3a2a" stroke-width="2.4"><path d="M3 13V3h10M31 3h10v10M41 31v10H31M13 41H3V31"/></svg>';document.body.appendChild(b);AIM.br=b}
  if(!armed){AIM.on=false;AIM.br.style.display='none';return}
  if(!AIM.on){AIM.on=true;AIM.v=0}
  AIM.t-=dt;if(AIM.t<=0){AIM.t=0.08;AIM.pt=aimTarget();
    // lock onto the animal nearest the crosshair, within about 50 px, with a clear line of fire
    let lock=null,best=1e9;const o=muzzle0(),W=innerWidth/2,H=innerHeight/2;for(const A of ANIMALS){if(A.dead||!A.mesh||!A.mesh.visible)continue;const C=animalCentre(A);const L=Math.hypot(C[0]-o[0],C[1]-o[1],C[2]-o[2]);if(L>260||L<2)continue;
      const p=_v1.set(C[0],C[1],C[2]).project(camera);if(p.z>1)continue;const px=Math.hypot(p.x*W,p.y*H);const tol=50+Math.min(60,900*(A.sp.len||1)/L);if(px>tol||px>=best)continue;
      const h=traceShot(o,[(C[0]-o[0])/L,(C[1]-o[1])/L,(C[2]-o[2])/L],L+2);if(h&&h.kind==='animal'&&h.A===A){best=px;lock=A}}
    if(lock&&!RIFLE.lockA)blip(1400,0.03);RIFLE.lockA=lock}
  const d=aimDir();RIFLE.aimV=Math.asin(clamp(d[1],-1,1));
  // the crosshair in the middle of the screen; a red bracket around a locked animal
  RIFLE.xh.style.display='block';RIFLE.xh.style.transform=`translate(${innerWidth/2}px,${innerHeight/2}px)`;
  const A=RIFLE.lockA;if(A){const C=animalCentre(A);const p=_v1.set(C[0],C[1],C[2]).project(camera);AIM.br.style.display='block';AIM.br.style.transform=`translate(${(p.x*0.5+0.5)*innerWidth}px,${(-p.y*0.5+0.5)*innerHeight}px)`}else AIM.br.style.display='none'}}
// with the rifle: drag left/right to turn, up/down to raise and lower the rifle; a short click fires
canvas.addEventListener('pointerdown',e=>{AIM.down={x:e.clientX,y:e.clientY,t:performance.now()};AIM.last={x:e.clientX,y:e.clientY}});
canvas.addEventListener('pointermove',e=>{if(!CAM.drag||!aimArmed())return;const L=AIM.last||{x:e.clientX,y:e.clientY};const dx=e.clientX-L.x,dy=e.clientY-L.y;AIM.last={x:e.clientX,y:e.clientY};
  CAM.yawOff=0;CAM.pitch=CAM.drag.p;P.a+=dx*0.0032;AIM.v=clamp(AIM.v-dy*0.0028,-0.6,0.75)});
canvas.addEventListener('pointerup',e=>{const D=AIM.down;AIM.down=null;if(!D||!aimArmed()||!S.playing||S.paused)return;if(Math.hypot(e.clientX-D.x,e.clientY-D.y)<5&&performance.now()-D.t<300)fireRifle()});
// the aiming camera: just behind and above the right shoulder, looking exactly along the aim, so the crosshair in the middle is where the bullet goes
AIM.v=0;const _aq1=new THREE.Quaternion(),_aq2=new THREE.Quaternion(),_am1=new THREE.Matrix4(),_av3=new THREE.Vector3(),_av4=new THREE.Vector3(),_aup=new THREE.Vector3(0,1,0);
{const _c=updateCamera;updateCamera=function(dt){_c(dt);const k=CAM.aimK||0;if(k<0.01||!aimArmed()){if(camera.fov!==50){camera.fov=50;camera.updateProjectionMatrix()}return}
  // the mouse wheel still works while aiming: in narrows the view like a scope, out pulls the camera back
  {const fv=50*(1-k)+50*clamp(CAM.zoom,0.3,1)*k;if(Math.abs(camera.fov-fv)>0.01){camera.fov=fv;camera.updateProjectionMatrix()}}const _ad=2.4*clamp(CAM.zoom,1,2.6);
  const A=RIFLE.lockA;if(A&&!A.dead){const C=animalCentre(A),ex=P.x,ey=P.h+1.62,ez=P.y;const tv=Math.atan2(C[1]-ey,Math.hypot(C[0]-ex,C[2]-ez));AIM.v+=(tv-AIM.v)*Math.min(1,dt*4)}
  const v=AIM.v,a=P.a,fx=Math.cos(a)*Math.cos(v),fy=Math.sin(v),fz=Math.sin(a)*Math.cos(v),rx=-Math.sin(a),rz=Math.cos(a);
  const sx=P.x+rx*0.45,sy=P.h+1.66,sz=P.y+rz*0.45;let cx=sx-fx*_ad,cy=sy-fy*_ad+0.12,cz=sz-fz*_ad;cy=Math.max(cy,surfAt(cx,cz,cy+1)+0.35);
  _am1.lookAt(_av3.set(cx,cy,cz),_av4.set(cx+fx,cy+fy,cz+fz),_aup);_aq2.setFromRotationMatrix(_am1);_aq1.copy(camera.quaternion);
  camera.position.lerp(_av3.set(cx,cy,cz),k);camera.quaternion.copy(_aq1).slerp(_aq2,k)}}
// ---------- animals: one smooth body each, jointed legs, proper heads, and they look up at you ----------
function profAt(keys,t){if(t<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++)if(t<=keys[i][0]){const a=keys[i-1],b=keys[i];const s=(t-a[0])/(b[0]-a[0]);const u=s*s*(3-2*s);return a[1]+(b[1]-a[1])*u}return keys[keys.length-1][1]}
// a lofted blob along x: w(t), h(t) half sizes, c(t) centre height, t from back (0) to front (1)
function blobGeo(x0,x1,W,Hh,C,nr,na,e){const rows=[];for(let j=0;j<=nr;j++){const t=j/nr,x=x0+(x1-x0)*t,w=Math.max(0.004,profAt(W,t)),h=Math.max(0.004,profAt(Hh,t)),c=profAt(C,t);const pts=[];
    for(let i=0;i<=na;i++){const a=i/na*TAU,ca=Math.cos(a),sa=Math.sin(a);const k=e||2.2;const cz=Math.sign(ca)*Math.pow(Math.abs(ca),2/k),sy=Math.sign(sa)*Math.pow(Math.abs(sa),2/k);pts.push([cz*w,c+sy*h])}rows.push({x,pts})}
  let ylo=1e9,yhi=-1e9;for(const r of rows)for(const p of r.pts){ylo=Math.min(ylo,p[1]);yhi=Math.max(yhi,p[1])}
  return loftGeo(rows,{y0:ylo,y1:yhi,out:p=>{const t=clamp((p.x-x0)/(x1-x0),0,1);return [0,p.y-profAt(C,t),p.z]}})}
// fur: belly colour below, coat on the sides, a darker back, and fine hair strokes along the body
function furMat(key,belly,coat,back,o){o=o||{};return vmat('fur:'+key,()=>new THREE.MeshStandardMaterial({roughness:0.93,map:vtex('fur:'+key,128,256,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,belly);g.addColorStop(o.b0||0.3,belly);g.addColorStop(o.b1||0.42,coat);g.addColorStop(0.8,coat);g.addColorStop(1,back);x.fillStyle=g;x.fillRect(0,0,w,h);
  const r=mulberry32(key.length*977+key.charCodeAt(0));for(let i=0;i<2600;i++){const px=r()*w,py=r()*h;x.strokeStyle=r()<0.5?'rgba(0,0,0,0.09)':'rgba(255,240,220,0.07)';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px+4+r()*7,py+(r()-0.5)*2);x.stroke()}
  if(o.patch)o.patch(x,w,h)})}))}
function segLeg(pv,segs,mats,r0){// a chain of tapered segments: each [length, angle, r top, r bottom]; returns the joint groups
  let parent=pv;const joints=[];let a0=0;for(let i=0;i<segs.length;i++){const [l,a,ra,rb]=segs[i];const j=new THREE.Group();j.rotation.z=a-a0;a0=a;parent.add(j);joints.push(j);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(ra,rb,l,8),mats[Math.min(i,mats.length-1)]);m.position.y=-l/2;m.castShadow=true;j.add(m);const k=new THREE.Mesh(new THREE.SphereGeometry(rb*1.08,8,6),mats[Math.min(i,mats.length-1)]);k.position.y=-l;j.add(k);
    const nx=new THREE.Group();nx.position.y=-l;j.add(nx);parent=nx}
  return {joints,foot:parent}}
const ANI29={
  deer:{belly:'#e6d6bc',coat:'#a5602e',back:'#7a4420',legc:0x8a5530,dark:0x2a1e16,
    W:[[0,0.02],[0.06,0.12],[0.25,0.17],[0.55,0.15],[0.8,0.15],[0.95,0.1],[1,0.03]],H:[[0,0.04],[0.08,0.2],[0.28,0.24],[0.55,0.21],[0.8,0.25],[0.95,0.17],[1,0.04]],C:[[0,0.86],[0.3,0.84],[0.55,0.8],[0.8,0.85],[1,0.9]]},
  moose:{belly:'#3a2c22',coat:'#33261c',back:'#1e1610',legc:0xb8ab98,dark:0x1a1410,
    W:[[0,0.04],[0.06,0.3],[0.25,0.36],[0.55,0.36],[0.8,0.35],[0.95,0.24],[1,0.05]],H:[[0,0.06],[0.08,0.42],[0.3,0.46],[0.55,0.44],[0.78,0.55],[0.92,0.48],[1,0.08]],C:[[0,1.72],[0.3,1.7],[0.55,1.68],[0.78,1.84],[1,1.85]]},
  fox:{belly:'#f2ebe0',coat:'#cc6a2a',back:'#a4501c',legc:0x1e1612,dark:0x161210,
    W:[[0,0.02],[0.08,0.08],[0.3,0.11],[0.6,0.1],[0.85,0.1],[1,0.03]],H:[[0,0.03],[0.08,0.1],[0.3,0.13],[0.6,0.11],[0.85,0.14],[1,0.04]],C:[[0,0.41],[0.5,0.4],[1,0.43]]},
  badger:{belly:'#262422',coat:'#8a8680',back:'#9a9690',legc:0x1c1a18,dark:0x141210,
    W:[[0,0.03],[0.1,0.15],[0.4,0.19],[0.7,0.18],[0.92,0.12],[1,0.03]],H:[[0,0.03],[0.1,0.11],[0.4,0.14],[0.7,0.13],[0.92,0.1],[1,0.03]],C:[[0,0.27],[0.5,0.28],[1,0.25]]},
  hare:{belly:'#ece4d6',coat:'#8a7456',back:'#6a5a44',legc:0x8a7456,dark:0x1a1410,
    W:[[0,0.03],[0.12,0.1],[0.35,0.11],[0.7,0.08],[0.9,0.07],[1,0.02]],H:[[0,0.04],[0.12,0.12],[0.35,0.12],[0.7,0.09],[0.9,0.09],[1,0.03]],C:[[0,0.3],[0.35,0.31],[0.8,0.34],[1,0.37]]}};
makeAnimalMesh=function(kind){const sp=SPECIES[kind],D=ANI29[kind];if(!D)return null;const g=new THREE.Group();const L=sp.len,x0=-L*0.55,x1=L*0.55;
  const fm=furMat(kind,D.belly,D.coat,D.back,{patch:kind==='deer'?(x,w,h)=>{x.fillStyle='#f4efe4';x.beginPath();x.ellipse(4,h*0.62,10,26,0,0,TAU);x.fill()}:kind==='badger'?(x,w,h)=>{x.fillStyle='rgba(30,28,26,0.6)';x.fillRect(0,0,w,h*0.32)}:null});
  const body=new THREE.Mesh(blobGeo(x0,x1,D.W,D.H,D.C,22,18,2.3),fm);body.castShadow=true;g.add(body);
  const legM=mat(D.legc,{roughness:0.9}),dark=mat(D.dark,{roughness:0.6}),coatM=mat(new THREE.Color(D.coat).getHex(),{roughness:0.93});
  // legs: shoulders and hips sit inside the body; hind legs bend at the stifle and the hock
  const legs=[],knees=[];const top=(t)=>profAt(D.C,t)-profAt(D.H,t)*0.35;
  for(const [fx,fz] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const t=fx>0?0.8:0.2,lx=x0+(x1-x0)*t,ly=top(t),wz=profAt(D.W,t)*0.6;const pv=new THREE.Group();pv.position.set(lx,ly,fz*wz);g.add(pv);const Hp=ly;
    const th=kind==='badger'?0.05:kind==='moose'?0.1:kind==='hare'&&fx<0?0.05:L*0.06;let ch;
    if(fx>0)ch=segLeg(pv,[[Hp*0.52,-0.12,th,th*0.55],[Hp*0.5,0.03,th*0.45,th*0.32]],[coatM,legM]);
    else ch=segLeg(pv,[[Hp*(kind==='hare'?0.45:0.4),0.42,th*1.25,th*0.6],[Hp*(kind==='hare'?0.4:0.38),-0.5,th*0.5,th*0.36],[Hp*0.3,0.02,th*0.34,th*0.3]],[coatM,legM,legM]);
    const ft=kind==='fox'||kind==='badger'||kind==='hare'?ell(th*0.9,th*0.45,th*0.75,dark,th*0.4,0,0,8):new THREE.Mesh(new THREE.CylinderGeometry(th*0.35,th*0.45,th*0.7,8),dark);if(!ft.isGroup&&!ft.geometry.parameters.radius)ft.position.y=-th*0.2;ch.foot.add(ft);
    legs.push(pv);knees.push(ch.joints)}
  // neck and head on one pivot at the withers, so it can drop to graze and turn to look
  const hp=new THREE.Group();const tf=0.9;hp.position.set(x0+(x1-x0)*tf,profAt(D.C,tf)+profAt(D.H,tf)*0.2,0);g.add(hp);const hs=sp.head;
  const nk=sp.neck,na=kind==='badger'?0.2:kind==='fox'?0.75:kind==='hare'?0.6:kind==='deer'?0.55:0.85;const nx=Math.sin(na)*nk*0.7,ny=Math.cos(na)*nk;
  {const nr=profAt(D.H,0.92)*0.9,nw=profAt(D.W,0.92)*0.8;const ng=blobGeo(0,1,[[0,nw],[1,hs*0.38]],[[0,nr],[1,hs*0.42]],[[0,0],[1,0]],8,12,2);const nm=new THREE.Mesh(ng,fm);nm.scale.set(Math.hypot(nx,ny)+hs*0.2,1,1);nm.rotation.z=Math.atan2(ny,nx);nm.castShadow=true;hp.add(nm)}
  const hd=new THREE.Group();hd.position.set(nx,ny,0);hp.add(hd);
  const sl=kind==='moose'?1.55:kind==='fox'?1.25:kind==='badger'?1.1:kind==='hare'?0.85:1.05;const hl=hs*sl;
  const HW=kind==='moose'?[[0,hs*0.32],[0.35,hs*0.36],[0.7,hs*0.24],[0.9,hs*0.24],[1,hs*0.12]]:kind==='fox'?[[0,hs*0.34],[0.35,hs*0.36],[0.65,hs*0.16],[1,hs*0.05]]:kind==='badger'?[[0,hs*0.4],[0.4,hs*0.32],[0.8,hs*0.14],[1,hs*0.06]]:[[0,hs*0.32],[0.35,hs*0.34],[0.7,hs*0.2],[1,hs*0.08]];
  const HH=kind==='moose'?[[0,hs*0.34],[0.35,hs*0.36],[0.7,hs*0.3],[0.92,hs*0.3],[1,hs*0.12]]:kind==='fox'?[[0,hs*0.3],[0.35,hs*0.3],[0.65,hs*0.14],[1,hs*0.05]]:[[0,hs*0.32],[0.35,hs*0.34],[0.75,hs*0.18],[1,hs*0.07]];
  const HC=kind==='moose'?[[0,0],[0.6,-hs*0.08],[1,-hs*0.18]]:[[0,0],[0.6,-hs*0.06],[1,-hs*0.12]];
  const hm=furMat(kind+'H',kind==='fox'?'#f4efe6':D.belly,D.coat,D.back,{b0:0.2,b1:0.35,patch:kind==='badger'?(x,w,h)=>{x.fillStyle='#f2efe8';x.fillRect(0,0,w,h);x.fillStyle='#141210';for(const y of [0.62,0.78])x.fillRect(0,h*(y-0.06),w*0.85,h*0.08)}:null});
  const head=new THREE.Mesh(blobGeo(-hl*0.25,hl*0.75,HW,HH,HC,14,14,2.2),hm);head.castShadow=true;hd.add(head);
  hd.add(ell(hs*0.07,hs*0.06,hs*0.08,dark,hl*0.75,HC[HC.length-1][1]+hs*0.02,0,8));
  const eyeM=vmat('aniEye',()=>new THREE.MeshStandardMaterial({color:0x0c0a08,roughness:0.08,metalness:0.2}));for(const z of [-1,1])hd.add(ell(hs*0.055,hs*0.055,hs*0.04,eyeM,hl*0.12,hs*0.12,z*profAt(HW,0.37)*0.96,8));
  if(kind==='deer'||kind==='fox')hd.add(ell(hl*0.22,hs*0.08,hs*0.14,mat(0xf2ede4,{roughness:0.9}),hl*0.5,-hs*0.22,0,8));
  if(kind==='moose'){const bell=ell(hs*0.1,hs*0.32,hs*0.06,coatM,hl*0.05,-hs*0.55,0,8);hd.add(bell);hd.add(ell(hs*0.36,hs*0.3,hs*0.3,coatM,hl*0.62,-hs*0.2,0,10))}
  // ears: thin curved leaves
  if(kind!=='badger'){const el=kind==='hare'?hs*1.5:kind==='fox'?hs*0.45:kind==='moose'?hs*0.45:hs*0.55,ew=kind==='hare'?hs*0.2:kind==='fox'?hs*0.24:hs*0.26;
    const eg=vgeo('ear:'+kind,()=>{const s=new THREE.Shape();s.moveTo(-ew/2,0);s.quadraticCurveTo(-ew*0.6,el*0.6,0,el);s.quadraticCurveTo(ew*0.6,el*0.6,ew/2,0);s.closePath();const g2=new THREE.ExtrudeGeometry(s,{depth:0.006,bevelEnabled:false});g2.translate(0,0,-0.003);return g2});
    const em=kind==='fox'?dark:kind==='hare'?coatM:coatM;for(const z of [-1,1]){const e=new THREE.Mesh(eg,em);e.position.set(-hl*0.05,hs*0.26,z*hs*0.2);e.rotation.set(z*(kind==='hare'?0.25:0.55),z>0?-0.4:0.4,kind==='hare'?0.35:0.15,'YXZ');e.castShadow=true;hd.add(e);
      if(kind==='hare'){const tip=ell(ew*0.4,el*0.1,0.008,dark,0,el*0.9,0,6);e.add(tip)}}}
  // antlers: a roe buck's short three-tined ones, a bull moose's palms still in velvet in June
  if(kind==='deer'&&Math.random()<0.5){const am=mat(0x6a5038,{roughness:1});for(const z of [-1,1]){hd.add(vtube([[-hl*0.02,hs*0.25,z*hs*0.12],[-hl*0.05,hs*0.55,z*hs*0.17],[-hl*0.1,hs*0.85,z*hs*0.15]],0.012,am,8,5));hd.add(vtube([[-hl*0.04,hs*0.5,z*hs*0.16],[hl*0.06,hs*0.65,z*hs*0.17]],0.009,am,4,5))}}
  if(kind==='moose'&&Math.random()<0.6){const am=mat(0x5a4636,{roughness:1});for(const z of [-1,1]){hd.add(vtube([[-hl*0.1,hs*0.26,z*hs*0.2],[-hl*0.12,hs*0.36,z*hs*0.5]],0.035,am,4,6));const pl=ell(0.24,0.04,0.17,am,-hl*0.12,hs*0.4,z*hs*0.68,10);pl.rotation.set(z*0.3,0,0.15);hd.add(pl)}}
  // tails
  const tl=new THREE.Group();tl.position.set(x0+0.02,profAt(D.C,0.05)+profAt(D.H,0.05)*0.6,0);g.add(tl);
  if(kind==='fox'){tl.add(new THREE.Mesh(blobGeo(-0.62,0,[[0,0.02],[0.3,0.085],[0.75,0.07],[1,0.03]],[[0,0.02],[0.3,0.085],[0.75,0.07],[1,0.03]],[[0,0],[1,0]],12,10,2),furMat('foxT','#a4501c','#c8642a','#a4501c',{patch:(x,w,h)=>{x.fillStyle='#f4f0e8';x.fillRect(0,0,w*0.18,h)}})));tl.rotation.z=0.4}
  else if(kind==='hare')tl.add(ell(0.045,0.05,0.04,mat(0xf4f0e8,{roughness:0.95}),-0.01,0.0,0,8));
  else if(kind==='badger')tl.add(ell(0.09,0.035,0.05,coatM,-0.06,0,0,8));
  else if(kind==='deer')tl.add(ell(0.03,0.05,0.03,coatM,-0.02,-0.02,0,6));else tl.add(ell(0.05,0.1,0.04,coatM,-0.03,-0.06,0,6));
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.userData={legs,head:hp,hd,tail:tl,knees};return g};
// bend the knees and hocks with the stride, and lift the head to watch you when you are close
{const _u=updateLife;updateLife=function(dt){_u(dt);for(const A of ANIMALS){const m=A.mesh;if(!m||!m.visible||A.dead)continue;const u=m.userData;if(!u.knees)continue;
  const gal=A.st==='flee'&&A.kind!=='badger'&&A.kind!=='moose';const amp=Math.min(1,A.spd/Math.max(0.3,A.sp.walk))*(gal?1.4:1);
  for(let i=0;i<4;i++){const off=gal?(i<2?0:Math.PI*0.85)+(i%2)*0.35:[0,Math.PI,Math.PI,0][i];const sw=Math.cos(A.ph+off),lift=Math.max(0,sw)*amp;const J=u.knees[i];
    if(i<2){J[1].rotation.z=0.15-lift*0.9}else{J[1].rotation.z=-0.92-lift*0.5;if(J[2])J[2].rotation.z=0.52+lift*0.6}}
  const d=Math.hypot(P.x-A.x,P.y-A.y);const alert=A.st==='idle'&&d<A.sp.flee*2.2&&d>A.sp.flee*0.8?1:0;A.alert=(A.alert||0)+(alert-(A.alert||0))*Math.min(1,dt*2);
  if(A.alert>0.01){u.head.rotation.z+=(0.25-u.head.rotation.z)*A.alert;const la=angDiff(A.a,Math.atan2(P.y-A.y,P.x-A.x));u.head.rotation.y=clamp(-la,-1.1,1.1)*A.alert}else u.head.rotation.y*=Math.exp(-dt*3)}}}

// ---------- the mint green house on Skarpö (x1250 y-793): ten cats and wine bottles in the grass around it ----------
WALLC.mintg=0x9fd6bc;
const MINT={x:1250,y:-793,a:1.12,cats:[],bottles:[]};
BFIX.add.push({x:MINT.x,y:MINT.y,a:MINT.a,r:[-4.6,-3.4,4.6,3.4],ov:{wall:'mintg',roofc:'black',kind:'house',g:'M',wallH:3.4,pitch:38}});
BFIX.add.push({x:MINT.x,y:MINT.y,a:MINT.a,r:[-1.4,3.4,1.4,5.0],ov:{wall:'white',roofc:'black',kind:'house',g:'M',wallH:2.5,pitch:18,noChim:1}});
function mintW(u,v){const c=Math.cos(MINT.a),s=Math.sin(MINT.a);return [MINT.x+u*c-v*s,MINT.y+u*s+v*c]}
function mintSpot(r0,r1,rx){for(let k=0;k<40;k++){const a=rx()*TAU,r=r0+rx()*(r1-r0),x=MINT.x+Math.cos(a)*r,y=MINT.y+Math.sin(a)*r;if(groundAt(x,y)>0.3&&!buildingAt(x,y,0.8))return [x,y]}return null}
function addMintGarden(){const rx=mulberry32(19940617);
  // wine bottles lying in the grass, some empty-looking, all with a cork in
  for(let i=0;i<8;i++){const p=mintSpot(6,16,rx);if(!p)continue;const m=makeItemMesh('wine');const g=new THREE.Group();m.rotation.z=Math.PI/2;m.position.set(0.15,0.038,0);g.add(m);
    g.position.set(p[0],groundAt(p[0],p[1]),p[1]);g.rotation.y=rx()*TAU;g.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(g);
    const b={x:p[0],y:p[1],m:g,got:false};b.poi={kind:'mintwine',b,name:'',x:p[0],y:p[1],r:1.5};POIS.push(b.poi);MINT.bottles.push(b)}
  // ten cats: some asleep in the sun, some sitting, some washing, some strolling about
  const st=['lie','lie','sit','sit','groom','walk','lie','sit','walk','groom'];
  for(let i=0;i<10;i++){const p=mintSpot(4.5,14,rx);if(!p)continue;const m=makeCatMesh();m.scale.setScalar(0.9+rx()*0.25);scene.add(m);
    MINT.cats.push({m,x:p[0],y:p[1],a:rx()*TAU,st:st[i],t:rx()*20,tx:p[0],ty:p[1],ph:rx()*10,run:0})}}
function mintCatPose(c,dt){const U=c.m.userData,k=Math.min(1,dt*5);let by=0,bz=0,leg=null;
  if(c.st==='lie'){by=-0.13;leg=[1.35,1.35,-1.25,-1.25]}else if(c.st==='sit'||c.st==='groom'||c.st==='look'){by=-0.05;bz=0.45;leg=[0,0,-1.1,-1.1]}
  U.body.position.y+=(by-U.body.position.y)*k;U.body.rotation.z+=(bz-U.body.rotation.z)*k;
  if(leg)U.legs.forEach((l,i)=>{l.rotation.z+=(leg[i]-l.rotation.z)*k});
  else{const sp=c.run?6:0.7,ph=c.ph*sp*3.2;U.legs.forEach((l,i)=>{l.rotation.z=Math.sin(ph+(i%2?Math.PI:0)+(i>1?Math.PI/2:0))*0.6})}
  U.hd.rotation.x=c.st==='groom'?Math.sin(c.ph*3)*0.25:0;U.hd.rotation.z=c.st==='lie'?-0.2:c.st==='groom'?-0.6+Math.sin(c.ph*4)*0.15:0}
function updateMintCats(dt){if(!MINT.cats.length)return;const far=Math.hypot(P.x-MINT.x,P.y-MINT.y)>160;
  for(const c of MINT.cats){c.m.visible=!far;if(far)continue;c.t-=dt;c.ph+=dt;const dx=P.x-c.x,dy=P.y-c.y,d=Math.hypot(dx,dy);let sp=0;
    if(P.mode==='foot'&&d<1.4&&!c.run){c.run=1;c.t=3;c.st='walk';c.a=Math.atan2(-dy,-dx)}
    else if(P.mode==='foot'&&d<3.5&&!c.run&&c.st!=='look'){c.st='look';c.t=4+Math.random()*3;if(vox('go_to_hell_you_cat_bastard',{cd:'mcat',cdT:50}))toast(tr('Katterna','The cats'),tr('"Dra åt helvete, din jävla katt!"','"Go to hell you cat bastard!"'))}
    if(c.run){sp=6;c.a+=angDiff(c.a,Math.atan2(-dy,-dx))*Math.min(1,dt*6);if(c.t<=0){c.run=0;c.st='walk';const p=mintSpot(4.5,14,Math.random);if(p){c.tx=p[0];c.ty=p[1]}}}
    else if(c.st==='look'){c.a+=angDiff(c.a,Math.atan2(dy,dx))*Math.min(1,dt*4);if(c.t<=0||d>6){c.st=Math.random()<0.5?'sit':'lie';c.t=10+Math.random()*30}}
    else if(c.st==='walk'){const ex=c.tx-c.x,ey=c.ty-c.y,e=Math.hypot(ex,ey);c.a+=angDiff(c.a,Math.atan2(ey,ex))*Math.min(1,dt*3);sp=0.7;if(e<0.4||c.t<-25){c.st=['lie','sit','groom'][Math.floor(Math.random()*3)];c.t=15+Math.random()*40}}
    else if(c.t<=0){c.st='walk';c.t=0;const p=mintSpot(4.5,14,Math.random);if(p){c.tx=p[0];c.ty=p[1]}else c.st='sit'}
    if(sp){const nx=c.x+Math.cos(c.a)*sp*dt,ny=c.y+Math.sin(c.a)*sp*dt;if(!buildingAt(nx,ny,0.3)&&groundAt(nx,ny)>0.2&&Math.hypot(nx-MINT.x,ny-MINT.y)<26){c.x=nx;c.y=ny}else c.a+=dt*4}
    c.m.position.set(c.x,groundAt(c.x,c.y),c.y);c.m.rotation.y=-c.a;mintCatPose(c,dt)}}
function mintWineMenu(p){const b=p.b;if(b.got)return true;
  b.got=true;scene.remove(b.m);const i=POIS.indexOf(p);if(i>=0)POIS.splice(i,1);give('wine');blip(660,0.08);
  const left=MINT.bottles.filter(q=>!q.got).length;toast(tr('Vinflaska','Bottle of wine'),tr(`En hel flaska rött i gräset, korken i. ${left?`${left} till ligger kvar här.`:'Det var den sista.'}`,`A full bottle of red in the grass, cork still in. ${left?`${left} more are lying around here.`:'That was the last one.'}`),'#c84060');return true}
{const _acp=addCustomPlaces;addCustomPlaces=function(){_acp();try{addMintGarden()}catch(e){console.warn('mint',e)}}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='mintwine')return mintWineMenu(p);return _x(p)}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='mintwine')return tr('Plocka upp vinflaskan','Pick up the bottle of wine');return _l(p)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);updateMintCats(dt)}}

// ---------- windows: no more flicker, and closer to real Swedish windows (casing, frame, two casements with glazing bars, sill, a room behind the glass) ----------
// the hand-built houses drew the glass in exactly the same plane as the frame behind it, so the two fought on screen; now every part has its own depth
const WIN29={tex:[],mats:new Map(),lit:[]};
function winRoomTex(k,lit){const key=k+(lit?'L':'');if(WIN29.tex[key])return WIN29.tex[key];const W=128,H=160,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const r=mulberry32(77+k*13);
  const gr=g.createLinearGradient(0,0,0,H);if(lit){gr.addColorStop(0,'#6a4a2a');gr.addColorStop(0.5,'#c88a48');gr.addColorStop(1,'#7a5434')}else{gr.addColorStop(0,'#0c0f12');gr.addColorStop(0.55,'#1a1f24');gr.addColorStop(1,'#101316')}g.fillStyle=gr;g.fillRect(0,0,W,H);
  // something in the room: a doorway, a picture, a lamp shade
  g.fillStyle=lit?'rgba(60,30,10,0.45)':'rgba(0,0,0,0.35)';g.fillRect(W*(0.3+r()*0.3),H*0.35,W*0.18,H*0.65);
  g.fillStyle=lit?'rgba(255,230,170,0.5)':'rgba(120,120,110,0.18)';g.fillRect(W*(0.15+r()*0.5),H*(0.25+r()*0.1),W*0.14,H*0.1);
  if(lit){const rg=g.createRadialGradient(W*0.5,H*0.3,2,W*0.5,H*0.3,W*0.7);rg.addColorStop(0,'rgba(255,220,150,0.7)');rg.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=rg;g.fillRect(0,0,W,H)}
  // curtains, gathered at both sides, in one of a few 90s colours
  if(k%4!==3){const cc=['#e8e0cc','#c8b48a','#a8c0b0','#d8c8d8','#b84a3a','#e0d6a8'][Math.floor(r()*6)];for(const sd of [0,1]){const cw=W*(0.16+r()*0.08);for(let x=0;x<cw;x++){const f=0.72+0.28*Math.sin(x*0.9+sd*2);g.fillStyle=cc;g.globalAlpha=lit?0.92:0.8;g.fillRect(sd?W-1-x:x,0,1,H);g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${(1-f)*0.6})`;g.fillRect(sd?W-1-x:x,0,1,H)}}
    if(k%4===1){g.fillStyle=cc;g.globalAlpha=0.85;g.fillRect(0,0,W,H*0.1);g.globalAlpha=1}}
  // a pot plant on the sill now and then
  if(k%3===0){g.fillStyle=lit?'#3a2414':'#14100c';g.fillRect(W*0.42,H*0.88,W*0.16,H*0.12);g.fillStyle=lit?'#2a4a1a':'#0e1a0c';for(let i=0;i<7;i++){g.beginPath();g.ellipse(W*(0.5+(r()-0.5)*0.25),H*(0.82-r()*0.12),W*0.06,H*0.035,r()*3,0,TAU);g.fill()}}
  // shadow of the frame on the inside: the glass sits in a deep reveal
  const sh=g.createLinearGradient(0,0,0,H*0.18);sh.addColorStop(0,'rgba(0,0,0,0.55)');sh.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sh;g.fillRect(0,0,W,H*0.18);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;WIN29.tex[key]=t;return t}
function winGlass(k,lit){const key=k+':'+(lit?1:0);let m=WIN29.mats.get(key);if(m)return m;
  m=new THREE.MeshStandardMaterial({map:winRoomTex(k,false),roughness:0.06,metalness:0.25,color:0xb8c0c8});m.userData.envK=1.6;ENV_MATS.push(m);
  if(lit){m.emissive=new THREE.Color(0xffffff);m.emissiveMap=winRoomTex(k,true);m.emissiveIntensity=0;WIN29.lit.push(m)}WIN29.mats.set(key,m);return m}
const M_SILL29=mat(0x5c6064,{metalness:0.45,roughness:0.45});
addWin=function(g,x,y,z,w,h,face,fr,big){const grp=new THREE.Group();const hs=Math.abs(Math.floor(x*7.3+y*3.1+z*5.7))%997;
  const ring=(W,H,b,d,z0,m)=>{for(const [bw,bh,px,py] of [[W,b,0,H/2-b/2],[W,b,0,-H/2+b/2],[b,H-2*b,-W/2+b/2,0],[b,H-2*b,W/2-b/2,0]])grp.add(bx(bw,bh,d,m,px,py,z0+d/2))};
  const fb=0.065,cb=0.085;// frame (karm) and casing (foder) widths
  // casing around the frame, a crown above it, and a sheet metal sill below
  ring(w+2*cb,h+2*cb,cb,0.035,0.004,fr);
  grp.add(bx(w+2*cb+0.1,0.05,0.09,fr,0,h/2+cb+0.025,0.045));grp.add(bx(w+2*cb+0.06,0.03,0.05,fr,0,h/2+cb+0.065,0.03));
  grp.add(bx(w+2*cb+0.04,0.035,0.15,M_SILL29,0,-h/2-cb-0.0175,0.075));
  // the frame stands proud of the casing, the casements sit inside it, the glass is set back behind them
  ring(w,h,fb,0.07,0.004,fr);
  const iw=w-2*fb,ih=h-2*fb,two=iw>0.62,sb=0.045;const lit=(hs%5)<2;const gm=winGlass(hs%8,lit);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(iw,ih),gm);gl.position.z=0.012;grp.add(gl);
  const sashes=two?[[-iw/4,iw/2],[iw/4,iw/2]]:[[0,iw]];
  for(const [sx,sw] of sashes){for(const [bw,bh,px,py] of [[sw,sb,0,ih/2-sb/2],[sw,sb,0,-ih/2+sb/2],[sb,ih-2*sb,-sw/2+sb/2,0],[sb,ih-2*sb,sw/2-sb/2,0]])grp.add(bx(bw,bh,0.035,fr,sx+px,py,0.03));
    // glazing bar (spröjs): one across each casement, two on tall windows
    const nb=ih>1.3?2:ih>0.75?1:0;for(let i=1;i<=nb;i++)grp.add(bx(sw-2*sb,0.022,0.02,fr,sx,-ih/2+sb+(ih-2*sb)*(nb===1?0.62:i/(nb+1)),0.026));
    // the handle
    if(two)grp.add(bx(0.02,0.09,0.03,M_SILL29,sx+(sx<0?sw/2-sb/2:-sw/2+sb/2),0,0.06))}
  grp.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=false}});
  if(face==='z')grp.position.set(x,y,z);else if(face==='nz'){grp.position.set(x,y,z);grp.rotation.y=Math.PI}else if(face==='x'){grp.position.set(x,y,z);grp.rotation.y=Math.PI/2}else{grp.position.set(x,y,z);grp.rotation.y=-Math.PI/2}
  g.add(grp)};
{const _u=updateLife;updateLife=function(dt){_u(dt);const n=typeof TOD!=='undefined'?TOD.night:0;for(const m of WIN29.lit)m.emissiveIntensity=n*0.9}}

// the painted windows on all other buildings: casing, crown, metal sill, frame, two casements with a glazing bar, the glass set back in shadow;
// every edge is now filtered, so the windows no longer shimmer and flicker as you move
function facadeTex29(){const N=256,D=new Uint8Array(N*N*4);const ex=(d,k)=>Math.exp(-Math.max(0,d)/k);
  const inR=(u,v,a,b,c,d)=>u>a&&u<b&&v>c&&v<d;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const tu=(x+0.5)/N,tv=(y+0.5)/N;const bw=1/13;const bu=(tu%bw)/bw;let r=0.9+0.08*hash2(Math.floor(tu/bw),0,3)-0.18*sstep(0.86,0.97,bu)+0.05*sstep(0.0,0.12,bu);
    r*=0.96+0.04*NT[((N-1-y)&255)*256+((x*3)&255)];let G=0,B=0,A=1;
    if(inR(tu,tv,0.262,0.738,0.82,0.852)){G=1;A=tv<0.826?0.78:0.97}// crown
    else if(inR(tu,tv,0.27,0.73,0.28,0.302)){G=1;A=tv>0.296?0.74:0.6}// sheet metal sill
    else if(inR(tu,tv,0.275,0.725,0.302,0.82)){
      if(!inR(tu,tv,0.31,0.69,0.322,0.797)){G=1;A=0.9+0.08*(tv-0.3)/0.5;if(inR(tu,tv,0.306,0.694,0.318,0.801))A=0.7}// casing, with the shadow line where it meets the frame
      else if(!inR(tu,tv,0.332,0.668,0.338,0.781)){G=1;A=0.97}// frame
      else{const L=tu<0.5,s0=L?0.332:0.5,s1=L?0.5:0.668;const su=0.015,sv=0.012;
        if(tu<s0+su||tu>s1-su||tv<0.338+sv||tv>0.781-sv){G=1;A=0.86+0.06*(tv-0.338)/0.44}// casement
        else if(Math.abs(tv-0.61)<0.0045){G=1;A=0.84}// glazing bar
        else{B=1;const top=tv>0.61?0.781-sv:0.61-0.0045,lft=s0+su;A=clamp(1-0.6*ex(top-tv,0.03)-0.35*ex(tu-lft,0.018),0,1)}}}// glass, shaded by the frame above and to the left
    const k=4*(y*N+x);D[k]=clamp(r,0,1)*255;D[k+1]=G*255;D[k+2]=B*255;D[k+3]=A*255}
  const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=ANISO;t.needsUpdate=true;return t}
M_FACADE_UNI.tFacade.value=facadeTex29();
{const _ob=M_WALL.onBeforeCompile;M_WALL.onBeforeCompile=sh=>{_ob(sh);let f=sh.fragmentShader;const R=(a,b)=>{if(f.indexOf(a)<0){console.warn('win29 patch miss',a.slice(0,40));return}f=f.replace(a,b)};
  R('float inCase=wOn*step(0.5,fl)*step(0.27,tu)*step(tu,0.73)*step(0.28,tv)*step(tv,0.86)*(1.-step(0.31,tu)*step(tu,0.69)*step(0.285,tv)*step(tv,0.8));','float inCase=0.;');
  R('float sillSh=wOn*step(0.29,tu)*step(tu,0.71)*smoothstep(0.2,0.27,tv)*(1.-step(0.27,tv));','float aw=fwidth(fu)*0.7+1e-4,av=fwidth(fv)*0.7+1e-4;float sillSh=wOn*smoothstep(0.28-aw,0.28+aw,tu)*(1.-smoothstep(0.72-aw,0.72+aw,tu))*smoothstep(0.21,0.28,tv)*(1.-smoothstep(0.28-av,0.28+av,tv));');
  R('float trim=(1.-step(0.13,dEnd))*step(-0.05,v)*step(0.5,fl);','float ax=fwidth(vUvF.x)*0.7+1e-4,ay=fwidth(v)*0.7+1e-4;float trim=(1.-smoothstep(0.13-ax,0.13+ax,dEnd))*step(-0.05,v)*step(0.5,fl);');
  R('trim=max(trim,step(wallH-0.24,v)*step(v,wallH+0.05)*step(0.5,fl));','trim=max(trim,smoothstep(wallH-0.24-ay,wallH-0.24+ay,v)*step(v,wallH+0.05)*step(0.5,fl));');
  R('col=mix(col,trimCol,max(frame,trim));','col=mix(col,trimCol,trim);col=mix(col,trimCol*fz.a,frame);');
  R('col=mix(col,gcol,glass);','gcol*=mix(0.3,1.,fz.a);gcol+=vec3(0.045,0.055,0.07)*(1.-uNight)*smoothstep(0.35,1.,gy)*(1.-cur);col=mix(col,gcol,glass);');
  R('roughnessFactor=mix(roughnessFactor,0.05,gGlass);','roughnessFactor=mix(roughnessFactor,mix(0.07,0.55,clamp(length(fwidth(vUvF))*5.,0.,1.)),gGlass);');
  sh.fragmentShader=f};M_WALL.needsUpdate=true}

// ---------- more clothes: dressing gowns in new colours and patterns, hats, glasses; bought in the clothes shops and the optician's, or found out in the world ----------
S.owned=new Set(['robe:blue','shoe:slippers']);S.look.hat=null;S.look.glasses='aviator';
// gowns: plain colours and patterns are painted over the gown's own cloth texture, so the folds and shading stay
const ROBE29={white:{sv:'vit hotell',en:'white hotel',c:'#eeebe2'},yellow:{sv:'citrongul',en:'lemon yellow',c:'#e8c83a'},turq:{sv:'turkos',en:'turquoise',c:'#2aa6a0'},purple:{sv:'lila',en:'purple',c:'#6a3a8a'},
  tartan:{sv:'rutig skotsk',en:'tartan',p:'tartan'},stripes:{sv:'randig frotté',en:'striped terry',p:'stripes'},tiger:{sv:'tigermönstrad',en:'tiger print',p:'tiger'},leopard:{sv:'leopardmönstrad',en:'leopard print',p:'leopard'},hawaii:{sv:'hawaiiblommig',en:'Hawaiian flower',p:'hawaii'}};
const ROBE_NAME={blue:['blå','blue'],red:['vinröd','wine red'],green:['skogsgrön','forest green'],brown:['kamelbrun','camel brown'],black:['svart','black'],pink:['laxrosa','salmon pink'],gold:['guld','gold']};
for(const k in ROBE29)ROBE_NAME[k]=[ROBE29[k].sv,ROBE29[k].en];
const ROBE_TEX={};let ROBE_ORIG=null;
function robePattern(kind,u,v,r){const hx=s=>{const n=parseInt(s.slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
  if(kind==='tartan'){const a=Math.sin(u*TAU*14),b=Math.sin(v*TAU*14),fa=Math.abs(Math.sin(u*TAU*42))>0.92,fb=Math.abs(Math.sin(v*TAU*42))>0.92;let c=[0.12,0.26,0.16];if(a>0.55)c=[0.1,0.12,0.3];if(b>0.55)c=a>0.55?[0.06,0.08,0.16]:[0.14,0.18,0.34];if(fa||fb)c=[0.62,0.1,0.1];return c}
  if(kind==='stripes'){const s=(v*18)%1;return s<0.35?[0.92,0.9,0.86]:s<0.7?[0.16,0.36,0.62]:s<0.85?[0.92,0.9,0.86]:[0.8,0.2,0.2]}
  if(kind==='tiger'){const w=Math.sin(u*TAU*9+Math.sin(v*TAU*3)*2.2+Math.sin(v*TAU*11)*0.6);return w>0.72?[0.08,0.05,0.03]:[0.92,0.52,0.14]}
  if(kind==='leopard'){const s=r.spots;let c=[0.86,0.66,0.34];for(const p of s){const d=Math.hypot(u-p[0],(v-p[1])*1.2);if(d<p[2]){c=d>p[2]*0.62?[0.1,0.07,0.04]:[0.66,0.42,0.18];break}}return c}
  if(kind==='hawaii'){let c=[0.1,0.46,0.6];for(const f of r.flowers){const dx=u-f[0],dy=v-f[1],d=Math.hypot(dx,dy);if(d<f[2]){const a=Math.atan2(dy,dx);const pet=f[2]*(0.6+0.4*Math.abs(Math.cos(a*2.5)));if(d<f[2]*0.22)return [0.98,0.86,0.2];if(d<pet)return f[3]}}
    const lf=Math.sin(u*TAU*7+v*TAU*5)*Math.sin(u*TAU*5-v*TAU*9);if(lf>0.6)c=[0.12,0.42,0.2];return c}
  return hx(ROBE29[kind].c)}
function robeTex(kind){if(ROBE_TEX[kind])return ROBE_TEX[kind];const src=ROBE_ORIG&&ROBE_ORIG.image;if(!src)return null;const N=512;const cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d');
  try{g.drawImage(src,0,0,N,N)}catch(e){return null}const img=g.getImageData(0,0,N,N),D=img.data;let mean=0;for(let i=0;i<D.length;i+=4)mean+=D[i]*0.3+D[i+1]*0.59+D[i+2]*0.11;mean/=N*N;
  const rr=mulberry32(4242),R={spots:[],flowers:[]};for(let i=0;i<900;i++)R.spots.push([rr(),rr(),0.008+rr()*0.009]);
  const fc=[[0.95,0.3,0.45],[0.98,0.95,0.92],[0.95,0.55,0.15],[0.85,0.2,0.25]];for(let i=0;i<260;i++)R.flowers.push([rr(),rr(),0.016+rr()*0.014,fc[i%4]]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=4*(y*N+x);const L=(D[k]*0.3+D[k+1]*0.59+D[k+2]*0.11)/Math.max(1,mean);const c=robePattern(kind,x/N,y/N,R);const s=Math.min(1.6,0.25+0.75*L);
    D[k]=Math.min(255,c[0]*s*255);D[k+1]=Math.min(255,c[1]*s*255);D[k+2]=Math.min(255,c[2]*s*255)}
  g.putImageData(img,0,0);const t=new THREE.CanvasTexture(cv);t.colorSpace=ROBE_ORIG.colorSpace;t.flipY=ROBE_ORIG.flipY;t.wrapS=ROBE_ORIG.wrapS;t.wrapT=ROBE_ORIG.wrapT;t.anisotropy=ANISO;ROBE_TEX[kind]=t;return t}
{const _al=applyLook;applyLook=function(){_al();const h=karl&&karl.userData&&karl.userData.hair;if(!h||!h.robe.length)return;const m=h.robe[0].material;if(!ROBE_ORIG)ROBE_ORIG=m.map;
  const k=S.look.robe;if(ROBE29[k]){const t=robeTex(k);if(t){for(const o of h.robe){o.material.map=t;o.material.color.setRGB(1,1,1);o.material.needsUpdate=true}}}
  else if(m.map!==ROBE_ORIG){for(const o of h.robe){o.material.map=ROBE_ORIG;o.material.needsUpdate=true}}
  applyHat()}}

// hats: built around the top of his head, +x forward
const HAT29={kapten:{sv:'kaptensmössa',en:'captain\'s cap'},keps:{sv:'keps',en:'baseball cap'},bucket:{sv:'fiskehatt',en:'bucket hat'},cowboy:{sv:'cowboyhatt',en:'cowboy hat'},luva:{sv:'toppluva',en:'bobble hat'},viking:{sv:'vikingahjälm',en:'Viking helmet'},sydvast:{sv:'sydväst',en:'sou\'wester'}};
function knitTex(){const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');const cols=['#1e3e8a','#e8e2d0','#c8202a'];for(let y=0;y<64;y++){g.fillStyle=cols[Math.floor(y/8)%3];g.fillRect(0,y,64,1)}
  g.fillStyle='rgba(0,0,0,0.18)';for(let y=0;y<64;y+=2)for(let x=0;x<64;x+=4)g.fillRect(x+(y%4?2:0),y,1,1);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,1);return t}
function makeHat(k){const g=new THREE.Group();const M=(c,o)=>mat(c,Object.assign({roughness:0.85,side:THREE.DoubleSide},o||{}));
  if(k==='kapten'){const w=M(0xf4f2ec),bk=M(0x101014,{roughness:0.4}),au=M(0xd8b040,{metalness:0.8,roughness:0.3});
    g.add(cyl(0.104,0.1,0.056,bk,0,0.028,0,24));g.add(cyl(0.128,0.106,0.05,w,0,0.08,0,24));const top=cyl(0.128,0.128,0.008,w,0,0.108,0,24);g.add(top);
    g.add(cyl(0.106,0.106,0.006,au,0,0.051,0,24));const pk=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,0.006,24,1,false,-Math.PI/2.6,Math.PI/1.3),bk);pk.position.set(0.035,0.012,0);pk.rotation.z=-0.16;pk.scale.set(1,1,1.05);g.add(pk);
    const bd=new THREE.Mesh(new THREE.TorusGeometry(0.02,0.006,6,12),au);bd.position.set(0.106,0.07,0);bd.rotation.y=Math.PI/2;g.add(bd)}
  else if(k==='keps'){const c=M(0xb8202a),wt=M(0xf0ece2);const d=sph(0.104,c,0,0.0,0,1,1.08,1);d.geometry=new THREE.SphereGeometry(0.104,20,12,0,TAU,0,Math.PI/2);g.add(d);
    const pk=new THREE.Mesh(new THREE.CylinderGeometry(0.095,0.095,0.007,20,1,false,-Math.PI/2.4,Math.PI/1.2),c);pk.position.set(0.06,0.004,0);pk.rotation.z=-0.12;g.add(pk);g.add(sph(0.012,c,0,0.112,0));
    const lg=new THREE.Mesh(new THREE.PlaneGeometry(0.07,0.035),new THREE.MeshStandardMaterial({map:labelTex('#b8202a','#f0ece2','LB',128,64),roughness:0.8}));lg.position.set(0.098,0.04,0);lg.rotation.y=Math.PI/2;lg.rotation.x=0;lg.rotation.z=0;lg.rotateX(-0.5);g.add(lg)}
  else if(k==='bucket'){const c=M(0xd8ccaa);{const h=lathe([[0,0.115],[0.09,0.113],[0.104,0.095],[0.11,0.0],[0.155,-0.022],[0.16,-0.026],[0.11,-0.002],[0,0.0]],c,24);h.position.y=0.012;g.add(h)}}
  else if(k==='sydvast'){const c=M(0xf0c018,{roughness:0.35});const h=lathe([[0,0.115],[0.07,0.11],[0.105,0.07],[0.112,0.0],[0.15,-0.03],[0.155,-0.036],[0.11,-0.004],[0,0.0]],c,24);h.scale.set(1.15,1,1);h.position.x=-0.015;h.position.y=0.01;g.add(h)}
  else if(k==='cowboy'){const c=M(0x7a5232);const cr=lathe([[0,0.12],[0.06,0.13],[0.09,0.1],[0.1,0.0],[0,0.0]],c,24);cr.scale.set(1.12,1,0.95);g.add(cr);
    // the brim is one ring, curled up at the sides and dipping a little at the front and back
    const rg=new THREE.RingGeometry(0.095,0.205,48,5),rp=rg.attributes.position;for(let i=0;i<rp.count;i++){const x=rp.getX(i),y=rp.getY(i),r=Math.hypot(x,y),k=sstep(0.12,0.205,r),sd=Math.abs(y)/r;rp.setZ(i,k*k*(0.075*Math.pow(sd,3)-0.012*Math.pow(Math.abs(x)/r,2)))}rg.computeVertexNormals();
    const br=new THREE.Mesh(rg,c);br.rotation.x=-Math.PI/2;br.scale.set(1.1,0.92,1);g.add(br);
    g.add(cyl(0.101,0.101,0.022,M(0x2a1a10),0,0.014,0,24))}
  else if(k==='luva'){const t=knitTex();const c=new THREE.MeshStandardMaterial({map:t,roughness:1,side:THREE.DoubleSide});const d=new THREE.Mesh(new THREE.SphereGeometry(0.108,20,12,0,TAU,0,Math.PI/2),c);d.scale.y=1.2;g.add(d);g.add(cyl(0.11,0.11,0.04,M(0x1e3e8a,{roughness:1}),0,0.0,0,24));
    const pp=sph(0.035,M(0xe8e2d0,{roughness:1}),0,0.135,0);g.add(pp)}
  else if(k==='viking'){const fe=M(0x8a8c8e,{metalness:0.8,roughness:0.35}),hn=M(0xe8dcc0,{roughness:0.6});const d=new THREE.Mesh(new THREE.SphereGeometry(0.112,20,12,0,TAU,0,Math.PI/2),fe);d.scale.y=1.05;g.add(d);
    g.add(cyl(0.114,0.114,0.022,M(0x6a5030,{metalness:0.4}),0,0.006,0,24));const ns=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.07,0.018),fe);ns.position.set(0.112,-0.03,0);g.add(ns);
    for(const s of [-1,1]){const hp=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0.05,s*0.1),new THREE.Vector3(0.01,0.09,s*0.17),new THREE.Vector3(0.04,0.17,s*0.2),new THREE.Vector3(0.07,0.22,s*0.18)]);
      const tg=new THREE.TubeGeometry(hp,12,0.022,8,false);const p=tg.attributes.position;// taper the horn to a point
      for(let i=0;i<p.count;i++){const seg=Math.floor(i/9)/12;const c=hp.getPoint(Math.min(1,seg));const x=p.getX(i)-c.x,y=p.getY(i)-c.y,z=p.getZ(i)-c.z,f=1-seg*0.85;p.setXYZ(i,c.x+x*f,c.y+y*f,c.z+z*f)}tg.computeVertexNormals();g.add(new THREE.Mesh(tg,hn))}}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
const HATW={m:null,k:null,rel:null};const _htM=new THREE.Matrix4(),_htQ=new THREE.Quaternion(),_htP=new THREE.Vector3(),_htS=new THREE.Vector3(1,1,1),_htE=new THREE.Euler();const HAT_OFF={f:-0.006,u:0.108,t:0.12};
function applyHat(){const k=S.look.hat;if(HATW.k!==k){if(HATW.m){scene.remove(HATW.m);HATW.m=null}HATW.k=k;if(k){HATW.m=makeHat(k);scene.add(HATW.m)}}
  const W=HELD.wear;if(W&&W.crown&&k)W.crown.visible=false}
function placeHat(){const m=HATW.m;if(!m||!karl)return;const show=karl.visible&&P.mode!=='car'&&!S.sauna;m.visible=show;if(!show)return;
  if(S.look.crown&&HELD.wear&&HELD.wear.crown)HELD.wear.crown.visible=false;
  if(S.look.hair==='afro'){m.scale.setScalar(1.5)}else m.scale.setScalar(1.12);
  headWorld(_iv);const a=P.a,cx=Math.cos(a),cz=Math.sin(a);
  if(HEADB){HEADB.updateWorldMatrix(true,false);if(!HATW.rel&&P.mode==='foot'&&Math.abs(P.spd)<0.05&&!HELD.act){_htE.set(0,-a,HAT_OFF.t);_htQ.setFromEuler(_htE);_htP.set(_iv.x+cx*HAT_OFF.f,_iv.y+HAT_OFF.u,_iv.z+cz*HAT_OFF.f);_htM.compose(_htP,_htQ,_htS);HATW.rel=new THREE.Matrix4().copy(HEADB.matrixWorld).invert().multiply(_htM)}
    if(HATW.rel){_htM.multiplyMatrices(HEADB.matrixWorld,HATW.rel);const sc=m.scale.x;_htM.decompose(m.position,m.quaternion,_htP);m.scale.setScalar(sc);if(S.look.hair==='afro')m.position.y+=0.08;return}}
  _htE.set(0,-a,HAT_OFF.t);m.quaternion.setFromEuler(_htE);m.position.set(_iv.x+cx*HAT_OFF.f,_iv.y+HAT_OFF.u+(S.look.hair==='afro'?0.08:0),_iv.z+cz*HAT_OFF.f)}
{const _ia=itemAttach;itemAttach=function(){_ia.apply(this,arguments);try{placeHat()}catch(e){}}}

// glasses: the aviators, round metal ones and a 90s wraparound sports pair
const GL29={aviator:{sv:'pilotsolglasögon',en:'aviator sunglasses'},round:{sv:'runda glasögon',en:'round glasses'},sport:{sv:'sportsolglasögon',en:'wraparound sports shades'}};
function glassesParts(kind){const g=new THREE.Group();
  if(kind==='round'){const fr=mat(0x2a2a2c,{metalness:0.8,roughness:0.3}),ln=new THREE.MeshStandardMaterial({color:0x2a4a3a,roughness:0.05,metalness:0.6,transparent:true,opacity:0.75});
    for(const z of [-0.034,0.034]){const l=new THREE.Mesh(new THREE.CircleGeometry(0.022,20),ln);l.rotation.y=Math.PI/2;l.position.set(0,0,z);g.add(l);const r=new THREE.Mesh(new THREE.TorusGeometry(0.022,0.0018,6,24),fr);r.rotation.y=Math.PI/2;r.position.set(0.001,0,z);g.add(r)}
    const br=new THREE.Mesh(new THREE.TorusGeometry(0.012,0.0016,6,10,Math.PI),fr);br.rotation.y=Math.PI/2;br.position.set(0.002,0.004,0);g.add(br);
    for(const z of [-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.003,0.003),fr);a.position.set(-0.06,0.004,z*0.06);a.rotation.y=z*0.12;g.add(a)}}
  else{const fr=mat(0x18181c,{roughness:0.4}),ln=new THREE.MeshStandardMaterial({color:0x5a2a8a,roughness:0.04,metalness:0.95,emissive:0x100818});
    const band=new THREE.Mesh(new THREE.CylinderGeometry(0.085,0.085,0.032,24,1,true,Math.PI/2-0.9,1.8),ln);band.position.set(-0.075,-0.002,0);g.add(band);
    const top=new THREE.Mesh(new THREE.TorusGeometry(0.085,0.004,6,24,1.8),fr);top.rotation.x=Math.PI/2;top.rotation.z=-0.9;top.position.set(-0.075,0.016,0);g.add(top);
    for(const z of [-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.008,0.004),fr);a.position.set(-0.08,0.008,z*0.074);a.rotation.y=z*0.06;g.add(a)}}
  g.traverse(o=>{if(o.isMesh)o.castShadow=false});return g}
function applyGlasses(){const W=HELD.wear;if(!W||!W.shades)return;const kind=S.look.glasses||'aviator';if(W.shades.userData.kind29===kind)return;
  if(!W.shades.userData.avi){W.shades.userData.avi=W.shades.children.slice()}
  for(const c of W.shades.children.slice())W.shades.remove(c);if(kind==='aviator')for(const c of W.shades.userData.avi)W.shades.add(c);else W.shades.add(...glassesParts(kind).children.slice());W.shades.userData.kind29=kind}
{const _aw=applyWear;applyWear=function(){_aw();applyGlasses();applyHat()}}
function wearGlasses(k){S.look.glasses=k;S.shades=!!k;S.look.shades=!!k;applyWear();if(HELD.wear.shades)HELD.wear.shades.visible=!!k}

// the shops
function clothesMenu(p){const nm=p.name||'';const O=[];const opt=(t,price,f)=>O.push({t:t+(price?` (${price} kr)`:''),dis:price>0&&S.money<price,f:()=>{if(price&&!pay(price))return;f();closeMenu()}});
  const robe=(k,price)=>{if(S.look.robe===k)return;const n=ROBE_NAME[k];opt(tr(`Byt till en ${n[0]} morgonrock`,`Change into a ${n[1]} dressing gown`),S.owned.has('robe:'+k)?0:price,()=>{S.owned.add('robe:'+k);S.look.robe=k;S.look.outfit='robe';applyLook();blip(880,0.06);toast(tr('Ny morgonrock','New dressing gown'),tr('Den sitter bra. Tofflorna behåller du.','It fits well. You keep the slippers.'))})};
  const hat=(k,price)=>{if(S.look.hat===k)return;const n=HAT29[k];opt(tr(`Ta en ${n.sv}`,`Take a ${n.en}`),S.owned.has('hat:'+k)?0:price,()=>{S.owned.add('hat:'+k);S.look.hat=k;applyHat();blip(880,0.06);toast(tr('Ny hatt','New hat'),tr(`Du sätter på dig ${n.sv}n och tittar dig i spegeln. Det funkar.`,`You put on the ${n.en} and look in the mirror. It works.`))})};
  let line;const sport=/sport|didrik/i.test(nm),second=/second|studion/i.test(nm);
  if(sport){line=tr('Vindjackor, regnställ och mössor. Det luktar gummi och nytt nylon.','Windcheaters, rain gear and hats. It smells of rubber and new nylon.');for(const k of ['keps','luva','bucket','sydvast'])hat(k,k==='sydvast'?180:k==='luva'?90:120);for(const k of ['blue','black','turq','stripes'])robe(k,k==='blue'?60:140)}
  else if(second){line=tr('Second hand. Galgarna skramlar. Det mesta luktar mottfärg och någon annans parfym.','Second hand. The hangers rattle. Most things smell of mothballs and someone else\'s perfume.');for(const k of ['tiger','leopard','tartan','brown','pink','gold'].filter(k=>k!=='gold'))robe(k,k==='tiger'||k==='leopard'?95:70);for(const k of ['cowboy','kapten','bucket'])hat(k,k==='cowboy'?140:110)}
  else{line=tr('Klädställningarna står i rader. Det spelar Ace of Base ur en bandspelare bakom disken. Ingen tar betalt, men du lägger pengarna i kassalådan.','The racks stand in rows. Ace of Base plays from a tape deck behind the counter. Nobody takes payment, but you leave the money in the till.');
    for(const k of ['red','green','brown','black','pink','white','yellow','turq','purple','tartan','stripes','blue'])robe(k,k==='blue'?60:ROBE29[k]&&ROBE29[k].p?180:120);for(const k of ['luva','bucket'])hat(k,k==='luva'?90:120)}
  const out=(k,price)=>{if(S.look.outfit===k)return;const n=OUT29[k];opt(tr(`Klä dig i ${n.sv}`,`Put on the ${n.en}`),S.owned.has('out:'+k)?0:price,()=>{S.owned.add('out:'+k);putOn('out',k);blip(880,0.06);toast(tr('Nya kläder','New clothes'),OUT_L[k]?tr(OUT_L[k][0],OUT_L[k][1]):'')})};
  const shoe=(k,price)=>{if(S.look.shoes===k)return;const n=SHOE29[k];opt(k==='slippers'?tr('Byt tillbaka till tofflorna','Change back into the slippers'):tr(`Ta ${n.sv}`,`Take ${n.en}`),S.owned.has('shoe:'+k)||k==='slippers'?0:price,()=>{S.owned.add('shoe:'+k);putOn('shoe',k);blip(880,0.06)})};
  if(sport){out('ski',890);out('shell',450);out('swim',149);shoe('sneakers',399);shoe('boots',229)}else if(second){out('denim',220);out('dress',160);out('suit',390);shoe('leather',150);shoe('boots',90)}else{out('suit',1490);out('dress',590);out('denim',690);out('swim',199);shoe('leather',699);shoe('sneakers',499)}
  shoe('slippers',0);
  if(S.look.hat)opt(tr('Ta av dig hatten','Take your hat off'),0,()=>{S.look.hat=null;applyHat()});
  openMenu({page:'LAZY-TEXT 215',title:nm.toUpperCase(),lines:[{t:line,sub:1}],opts:O});return true}
function opticianMenu(p){const O=[];const opt=(t,price,f)=>O.push({t:t+(price?` (${price} kr)`:''),dis:price>0&&S.money<price,f:()=>{if(price&&!pay(price))return;f();closeMenu()}});
  opt(tr('Läs syntavlan','Read the eye chart'),0,()=>toast(tr('Syntavlan','Eye chart'),tr('Du ser ända ner till nästsista raden. Bra nog för att köra.','You can read down to the second-last line. Good enough to drive.')));
  for(const [k,price] of [['aviator',95],['round',150],['sport',220]]){if(S.shades&&S.look.glasses===k)continue;const n=GL29[k];opt(tr(`Ta ett par ${n.sv}`,`Take a pair of ${n.en}`),S.owned.has('gl:'+k)?0:price,()=>{S.owned.add('gl:'+k);wearGlasses(k);blip(880,0.06);toast(tr('Glasögon','Glasses'),k==='sport'?tr('Lila spegelglas. Du ser ut som en längdåkare 1992.','Purple mirror lenses. You look like a cross-country skier in 1992.'):k==='round'?tr('Runda metallbågar. Lite intellektuell, lite Lennon.','Round metal frames. A bit intellectual, a bit Lennon.'):tr('Kvällssolen bländar inte längre. Du ser coolare ut än någonsin.','The evening sun no longer dazzles you. You look cooler than ever.'))})}
  if(S.shades)opt(tr('Ta av dig glasögonen','Take your glasses off'),0,()=>wearGlasses(null));
  openMenu({page:'LAZY-TEXT 216',title:(p.name||'').toUpperCase(),lines:[{t:tr('Glasögonbågar i alla färger. En syntavla hänger på väggen: E, F P, T O Z.','Frames in every colour. An eye chart hangs on the wall: E, F P, T O Z.'),sub:1}],opts:O});return true}
{const _sm=shopMenu;shopMenu=function(p){if(p.type==='clothes')return clothesMenu(p);if(p.type==='optician')return opticianMenu(p);return _sm(p)}}

// the wardrobe: V puts on anything you own
function wardrobeMenu(){const O=[];const L=S.look;
  for(const s of S.owned){const [t,k]=s.split(':');if(t==='robe'&&(L.robe!==k||L.outfit!=='robe')){const n=ROBE_NAME[k]||[k,k];O.push({t:tr(`Morgonrock: ${n[0]}`,`Dressing gown: ${n[1]}`),f:()=>{L.robe=k;L.outfit='robe';applyLook();closeMenu()}})}
    if(t==='out'&&L.outfit!==k){const n=OUT29[k];O.push({t:tr(`Kläder: ${n.sv}`,`Clothes: ${n.en}`),f:()=>{putOn('out',k);closeMenu()}})}
    if(t==='shoe'&&L.shoes!==k){const n=SHOE29[k];O.push({t:tr(`Skor: ${n.sv}`,`Shoes: ${n.en}`),f:()=>{putOn('shoe',k);closeMenu()}})}
    if(t==='hat'&&L.hat!==k){const n=HAT29[k];O.push({t:tr(`Hatt: ${n.sv}`,`Hat: ${n.en}`),f:()=>{L.hat=k;applyHat();closeMenu()}})}
    if(t==='gl'&&!(S.shades&&L.glasses===k)){const n=GL29[k];O.push({t:tr(`Glasögon: ${n.sv}`,`Glasses: ${n.en}`),f:()=>{wearGlasses(k);closeMenu()}})}}
  if(L.hat)O.push({t:tr('Ta av hatten','Take the hat off'),f:()=>{L.hat=null;applyHat();closeMenu()}});
  if(S.shades)O.push({t:tr('Ta av glasögonen','Take the glasses off'),f:()=>{wearGlasses(null);closeMenu()}});
  O.push({t:tr('Stäng','Close'),f:()=>closeMenu()});
  openMenu({page:'LAZY-TEXT 217',title:tr('GARDEROBEN','WARDROBE'),lines:[{t:tr(`Du har ${S.owned.size} plagg och saker att välja bland. Hittar du fler ute i världen hamnar de här.`,`You have ${S.owned.size} clothes and things to choose from. Anything you find out in the world ends up here.`),sub:1}],opts:O})}
addEventListener('keydown',e=>{if(e.code!=='KeyV'||!S.playing||S.paused||e.repeat)return;if(menuOpen){if(menuOpen.page==='LAZY-TEXT 217')closeMenu();return}if(P.mode!=='foot')return;wardrobeMenu()});

// clothes to find: lying where they belong, glowing faintly like the cans
const FINDS29=[{id:'robe:white',x:247,y:53,near:'hotel',sv:'En vit hotellmorgonrock hänger på ett räcke. Ingen saknar den.',en:'A white hotel dressing gown hangs on a railing. Nobody will miss it.'},
  {id:'out:disco',x:231.6,y:61.4,sv:'En blå skjorta och ett par jeans hänger över en stol på Kabyssen. Någon dansade hem i bara strumporna.',en:'A blue dress shirt and a pair of jeans hang over a chair at Kabyssen. Someone danced home in their socks.'},
  {id:'shoe:sneakers',x:225.6,y:60.5,sv:'Ett par vita sneakers står under ett bord på Kabyssen.',en:'A pair of white sneakers stands under a table at Kabyssen.'},
  {id:'hat:viking',x:514,y:46,sv:'En vikingahjälm ligger vid Kastellet. Kvar efter något spel för turister.',en:'A Viking helmet lies by the fortress. Left over from some show for tourists.'},
  {id:'hat:keps',x:-357.3,y:-435.8,sv:'En keps med LB på glömd på skolgården.',en:'A cap with LB on it, forgotten in the schoolyard.'},
  {id:'robe:hawaii',x:-1889.4,y:-278,sv:'En hawaiiblommig morgonrock på en solstol. Den doftar kokos.',en:'A Hawaiian flower dressing gown on a sun lounger. It smells of coconut.'},
  {id:'hat:bucket',x:900,y:382,sv:'En fiskehatt ligger kvar på Badholmen.',en:'A bucket hat has been left behind on Badholmen.'},
  {id:'hat:kapten',x:294,y:33,sv:'En kaptensmössa ligger på kajen vid Waxholmsbåtarna.',en:'A captain\'s cap lies on the quay by the Waxholm boats.'},
  {id:'hat:cowboy',x:1416,y:-725,sv:'En cowboyhatt flyter nästan i land vid pontonen.',en:'A cowboy hat has nearly washed ashore by the pontoon.'},
  {id:'robe:leopard',x:MINT.x,y:MINT.y,sv:'En leopardmönstrad morgonrock på trappan till det mintgröna huset. Full av katthår.',en:'A leopard print dressing gown on the steps of the mint green house. Covered in cat hair.'},
  {id:'out:swim',x:900,y:382,sv:'Ett par badbyxor hänger på tork vid Badholmen.',en:'A pair of swim shorts hangs out to dry at Badholmen.'},
  {id:'shoe:boots',x:68,y:-280,sv:'Ett par gröna gummistövlar står vid Norrhamnen. Precis din storlek.',en:'A pair of green rubber boots stands by Norrhamnen. Exactly your size.'},
  {id:'out:ski',x:-357.3,y:-435.8,sv:'En skidoverall från sportlovet ligger kvar i skolans hittegodslåda. Mitt i juni.',en:'A ski suit from the winter holiday is still in the school lost property box. In the middle of June.'},
  {id:'gl:sport',x:-11,y:-23,sv:'Ett par lila sportsolglasögon ligger på en parkbänk.',en:'A pair of purple sports shades lies on a park bench.'}];
function findSpot(x,y){if(typeof BADH!=='undefined'&&Math.hypot(x-900,y-382)<1){x=BADH.px;y=BADH.py}for(const r of [3,5,8,12,16,22])for(let k=0;k<16;k++){const a=k/16*TAU,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(groundAt(px,py)>0.25&&!buildingAt(px,py,0.6)&&!onPier(px,py))return [px,py]}
  for(const r of [3,6,10])for(let k=0;k<16;k++){const a=k/16*TAU,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(onPier(px,py))return [px,py]}return null}
function findMesh(id){const [t,k]=id.split(':');let m;if(t==='hat')m=makeHat(k);else if(t==='gl'){m=new THREE.Group();m.add(...glassesParts(k).children.slice());m.scale.setScalar(1.6);m.position.y=0.03}
  else{m=new THREE.Group();const c=ROBE29[k];const col=t==='out'?({swim:'#1a5ab8',ski:'#e0207a',suit:'#2a2e38',dress:'#c41e2c',shell:'#21c0b0',denim:'#6f8fb8',disco:'#3d6cc8'})[k]:t==='shoe'?({boots:'#3a5a2a',sneakers:'#f4f2ee',leather:'#111111'})[k]:c&&c.c?c.c:k==='hawaii'?'#1a7698':k==='leopard'?'#d8a858':'#ffffff';const f=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.08,0.35),new THREE.MeshStandardMaterial({color:col,roughness:0.95}));f.position.y=0.04;m.add(f);
    const bl=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.02,0.06),new THREE.MeshStandardMaterial({color:col,roughness:0.95}));bl.position.set(0,0.08,0.05);m.add(bl)}
  const w=new THREE.Group();w.add(m);const ring=new THREE.Mesh(new THREE.RingGeometry(0.32,0.42,32),new THREE.MeshBasicMaterial({color:0xffe070,transparent:true,opacity:0.5,depthWrite:false,blending:THREE.AdditiveBlending}));ring.rotation.x=-Math.PI/2;ring.position.y=0.02;w.add(ring);w.userData.ring=ring;return w}
function addFinds29(){for(const F of FINDS29){const s=findSpot(F.x,F.y);if(!s)continue;const m=findMesh(F.id);const h=surfAt(s[0],s[1],30);m.position.set(s[0],h,s[1]);m.rotation.y=Math.random()*TAU;scene.add(m);F.m=m;F.poi={kind:'cloth29',F,name:'',x:s[0],y:s[1],r:1.6};POIS.push(F.poi)}}
function takeFind(F){S.owned.add(F.id);const [t,k]=F.id.split(':');if(t==='robe'){S.look.robe=k;S.look.outfit='robe';applyLook()}else if(t==='out'||t==='shoe')putOn(t,k);else if(t==='hat'){S.look.hat=k;applyHat()}else wearGlasses(k);
  scene.remove(F.m);const i=POIS.indexOf(F.poi);if(i>=0)POIS.splice(i,1);F.got=true;blip(990,0.12);const got=FINDS29.filter(q=>q.got).length;
  toast(tr('Hittat','Found'),tr(`${F.sv} Du tar på dig den. (${got} av ${FINDS29.length} upphittade plagg. V öppnar garderoben.)`,`${F.en} You put it on. (${got} of ${FINDS29.length} found clothes. V opens the wardrobe.)`),'#ffd84a');return true}
{const _acp=addCustomPlaces;addCustomPlaces=function(){_acp();try{addFinds29()}catch(e){console.warn('finds',e)}}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='cloth29')return takeFind(p.F);return _x(p)}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='cloth29'){const [t,k]=p.F.id.split(':');const n=t==='hat'?[HAT29[k].sv,HAT29[k].en]:t==='gl'?[GL29[k].sv,GL29[k].en]:t==='out'?[OUT29[k].sv,OUT29[k].en]:t==='shoe'?[SHOE29[k].sv,SHOE29[k].en]:[`${ROBE_NAME[k][0]} morgonrock`,`${ROBE_NAME[k][1]} dressing gown`];return tr(`Ta upp: ${n[0]}`,`Pick up: ${n[1]}`)}return _l(p)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);const t=CLOCK.t;for(const F of FINDS29)if(F.m&&!F.got){const r=F.m.userData.ring;r.material.opacity=0.3+0.25*Math.sin(t*3);r.scale.setScalar(1+0.08*Math.sin(t*3))}}}

// ---------- vehicle physics: bodies follow the slope of the road, vehicles leave the ground over crests and cliffs, and nothing steers in the air ----------
const LANDV={car:1,mc:1,moped:1,bike:1,skate:1};const VP29={dt:1/60,air:false,pitch:0,roll:0,airT:0};
function landVeh(m){return !!LANDV[m]}
function vehDims(v){const big=v&&v.big;const two=v&&(v.type==='bike'||v.type==='mc'||v.type==='moped'||v.type==='skate')&&v.kind2!=='quad';return {wb:big?6:v&&v.type==='car'?2.6:v&&v.type==='skate'?0.6:1.3,tr:big?2.3:v&&v.type==='car'?1.5:two?0:1.1,two}}
function groundTilt(x,y,a,h,d){const ca=Math.cos(a),sa=Math.sin(a),hw=d.wb/2,ht=d.tr/2;const f=surfAt(x+ca*hw,y+sa*hw,h+0.6),b=surfAt(x-ca*hw,y-sa*hw,h+0.6);let pitch=Math.atan2(f-b,d.wb),roll=0;
  if(ht>0){const l=surfAt(x+sa*ht,y-ca*ht,h+0.6),r=surfAt(x-sa*ht,y+ca*ht,h+0.6);roll=Math.atan2(l-r,d.tr)}return [clamp(pitch,-0.7,0.7),clamp(roll,-0.6,0.6)]}
// the height and vertical speed of a land vehicle: it sticks to the road through small dips (the suspension), and flies when the ground falls away faster than gravity can follow
{const _st=settle;settle=function(m,moved){if(!landVeh(m)||!P.veh){_st(m,moved);return}const dt=VP29.dt,g=surfAt(P.x,P.y,P.h+0.4);const vy=P.vy||0;
  if(VP29.air){P.vy=vy-9.8*dt;P.h+=P.vy*dt;VP29.airT+=dt;if(P.h<=g){const hit=-P.vy;P.h=g;VP29.air=false;P.vy=0;if(hit>7.5){crash();P.spd*=0.6;toast(tr('Pang!','Bang!'),tr('Hård landning. Det small i hela bilen.','A hard landing. The whole thing banged.'),'#ffb040')}else if(hit>3)shake=Math.max(shake||0,0.15);
      if(g<-0.35&&!onBridge(P.x,P.y,P.h)&&!ferryDeckAt(P.x,P.y))splashVeh29()}return}
  const ball=P.h+vy*dt-4.9*dt*dt;
  if(g<ball-0.06&&Math.abs(P.spd)>4){VP29.air=true;VP29.airT=0;P.h=ball;P.vy=vy-9.8*dt;return}
  P.vy=clamp((g-P.h)/Math.max(dt,1e-3),-25,25)*0.6+vy*0.4;if(Math.abs(g-P.h)>1.2)P.vy=0;P.h=g}}
// in the air the wheels grip nothing: no steering, no throttle, no brakes
{const _s=step;step=function(dt){VP29.dt=Math.min(dt,0.05);const m=P.mode;if(!(landVeh(m)&&P.veh&&VP29.air)||S.ride){if(!landVeh(m)){VP29.air=false}_s(dt);return}
  const k={u:keys.up,d:keys.down,l:keys.left,r:keys.right};keys.up=keys.down=keys.left=keys.right=false;const a0=P.a,sp0=P.spd;P.steer=0;
  try{_s(dt)}finally{keys.up=k.u;keys.down=k.d;keys.left=k.l;keys.right=k.r}P.a=a0;if(m!=='car')airTrick(dt,k);if(VP29.air)P.spd=sp0*(1-0.02*dt)}}
// high above water (off a cliff or a jetty) the car may go over the edge; on the ground it still stops at the water
{const _c=canMove;canMove=function(x,y,r,m,d){const w=_c(x,y,r,m,d);if(w==='water'&&landVeh(m)&&P.veh&&(VP29.air||P.h-groundAt(x,y)>1.6&&Math.abs(P.spd)>5))return null;if(w==='step'&&VP29.air&&surfAt(x,y,P.h)<P.h+0.3)return null;return w}}
// landing in the water: the vehicle sinks and you swim
function splashVeh29(){const v=P.veh;if(!v)return;if(AC){const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=700;const g=AC.createGain();g.gain.setValueAtTime(0.5,t);g.gain.exponentialRampToValueAtTime(0.001,t+1.4);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+1.5)}
  const x=P.x,y=P.y;leaveVehicle(true);P.mode='swim';P.x=x+Math.cos(P.a+Math.PI/2)*1.5;P.y=y+Math.sin(P.a+Math.PI/2)*1.5;P.h=0;P.vy=0;karl.visible=true;setRadioText();
  v.sunk=true;v.sinkT=0;toast(tr('Plask','Splash'),tr('Rakt ner i sjön. Den sjunker som en sten. Du simmar.','Straight into the water. It sinks like a stone. You swim.'),'#3fa8ff')}
{const _u=updateLife;updateLife=function(dt){_u(dt);for(const v of VEH)if(v.sunk&&v.mesh&&v.sinkT<12){v.sinkT+=dt;v.mesh.position.y=-v.sinkT*0.5;v.mesh.rotation.z=Math.min(0.5,v.sinkT*0.06);if(v.sinkT>=12){scene.remove(v.mesh);v.x=v.y=1e6}}}}
{const _p=placeVeh;placeVeh=function(v){_p(v);if(!v.mesh||v.type==='boat'||v.type==='skate'||v.sunk)return;const d=vehDims(v);const [pi,ro]=groundTilt(v.x,v.y,v.a,v.h,d);v.mesh.rotation.order='YZX';v.mesh.rotation.set(d.two?0:ro,-v.a,pi)}}
// the body tilts with the ground: pitch over front and rear wheels, roll across the axle; in the air the nose slowly drops
function vehTilt29(dt){const v=P.veh;if(!v||!v.mesh||!landVeh(P.mode)||S.ride||v.type==='skate')return;const d=vehDims(v);let tp,tr2;
  if(VP29.air){tp=clamp(Math.atan2(P.vy,Math.max(4,Math.abs(P.spd)))*0.8,-0.8,0.5);tr2=VP29.roll*0.98}else{[tp,tr2]=groundTilt(P.x,P.y,P.a,P.h,d)}
  const k=Math.min(1,dt*(VP29.air?2.5:12));VP29.pitch+=(tp-VP29.pitch)*k;VP29.roll+=(tr2-VP29.roll)*k;
  const lean=v.mesh.rotation.x;v.mesh.rotation.order='YZX';v.mesh.rotation.set(d.two?lean:VP29.roll,-P.a,VP29.pitch);
  if(d.two&&P.mode!=='car'&&karl&&karl.visible){/* riders keep their own pose */}}

// ---------- tennis: a real grip, forehand on the right and backhand on the left, with the racket taken back as the ball comes ----------
// arm poses solved against the rig: the racket handle runs across the palm and the head points the way each stroke needs
const TEN29={rdy:[0.809,0.328,0.03,-0.15,0.154,-0.194,-0.604,0,0],fb:[-0.23,0.33,1.851,0.137,0.54,-0.474,1.213,0,0],fc:[0.808,-0.214,0,-0.07,0.39,-0.427,0.942,0,0],ff:[1.603,0.491,1.285,0.147,0.355,-0.612,-1.6,0,0],
  bb:[0.353,1.133,0,-0.203,-0.698,0.128,-1.364,0,0],bc:[0.878,0.778,0,-0.333,-0.402,-0.203,-0.913,0,0],bf:[0.858,-0.174,1.585,0.358,0.301,-0.983,0.386,0,0],
  lr:[0.934,-0.452,0.158,0.136,-0.407,-0.179,1.098,0,0],lb:[-0.24,-0.014,1.71,-0.102,0.002,-0.446,0.067,0,0],lo:[0.436,0.715,1.08,0.148,-0.423,-0.177,0.596,0,0]};
const _t29=new Array(9).fill(0);
function ten29Mix(a,b,s){for(let q=0;q<9;q++)_t29[q]=a[q]+(b[q]-a[q])*s;return _t29}
function ten29Side(){const T=TENNIS,b=T.b;if(!b)return T.prepSide||1;return b.t>T.pt?-1:1}// +1 forehand (ball on his right), -1 backhand
tennisSwing=function(){const T=TENNIS;if(T.sw>=0&&T.sw<0.38)return;T.sw=0;T.hitThis=false;T.swSide=ten29Side();woosh()};
tennisRig=function(k){const T=TENNIS,u=k.userData,A=u.arms;const dt=Math.min(0.05,CLOCK.dt||1/60);
  // take the racket back early when a ball from the machine is on its way
  const b=T.b;const coming=b&&b.from==='m'&&b.bn<2&&b.s>-4&&b.s<T.ps+0.6;if(coming)T.prepSide=ten29Side();T.prep=(T.prep||0)+((coming?1:0)-(T.prep||0))*Math.min(1,dt*5);
  for(const i of [0,1]){A[i].sh.rotation.set(0,0,0);A[i].el.rotation.set(0,0,0);if(A[i].wr)A[i].wr.rotation.set(0,0,0)}
  const fh=(T.sw>=0?T.swSide:T.prepSide||1)>0;let tw;
  if(T.sw>=0){const t=clamp(T.sw/0.5,0,1);
    armTrack(k,1,fh?[[0,'fb'],[0.34,'fc'],[0.7,'ff'],[1,'rdy']]:[[0,'bb'],[0.34,'bc'],[0.7,'bf'],[1,'rdy']],TEN29,t);
    armTrack(k,0,fh?[[0,'lr'],[0.3,'lo'],[1,'lr']]:[[0,'lb'],[0.25,'lb'],[0.6,'lo'],[1,'lr']],TEN29,t);
    const K=fh?[-0.85,-0.1,0.6,0.2]:[0.9,0.2,-0.45,0.2];const tt=[0,0.34,0.7,1];let j=0;while(j<2&&t>tt[j+1])j++;tw=K[j]+(K[j+1]-K[j])*sstep(0,1,(t-tt[j])/(tt[j+1]-tt[j]))}
  else{const p=T.prep||0;armTo(k,1,ten29Mix(TEN29.rdy,fh?TEN29.fb:TEN29.bb,p),1);armTo(k,0,ten29Mix(TEN29.lr,fh?TEN29.lo:TEN29.lb,p),1);tw=0.2+((fh?-0.85:0.9)-0.2)*p}
  k.rotation.y+=tw};
const _tqx=new THREE.Vector3(),_tqy=new THREE.Vector3(),_tqz=new THREE.Vector3(),_tqh=new THREE.Vector3(),_tqm=new THREE.Vector3(),_tqi=new THREE.Vector3(),_tqp=new THREE.Vector3(),_tqM=new THREE.Matrix4();
tennisRacket=function(){const T=TENNIS;if(!T.racket||!karl)return;findBones();if(!HANDB||!HANDM1||!HANDI1||!HANDP1)return;karl.updateMatrixWorld(true);
  HANDB.getWorldPosition(_tqh);HANDM1.getWorldPosition(_tqm);HANDI1.getWorldPosition(_tqi);HANDP1.getWorldPosition(_tqp);
  _tqx.copy(_tqm).sub(_tqh).normalize();_tqy.copy(_tqi).sub(_tqp);_tqy.addScaledVector(_tqx,-_tqy.dot(_tqx)).normalize();_tqz.crossVectors(_tqy,_tqx);if(HANDSIDE==='L')_tqz.negate();_tqz.normalize();
  // the handle along the palm's width, the strings facing the way the palm faces
  const c=_tqm.clone().addScaledVector(_tqz,0.03).addScaledVector(_tqx,-0.01);const X=new THREE.Vector3().crossVectors(_tqy,_tqz).normalize();_tqM.makeBasis(X,_tqy,_tqz);
  T.racket.quaternion.setFromRotationMatrix(_tqM);T.racket.position.copy(c).addScaledVector(_tqy,-0.06)};
{const _ts=tennisStop;tennisStop=function(){const n=TENNIS.balls;_ts();if(n>0)setTimeout(()=>toast('Coach Berry',tr('Coach Berry skulle vara stolt.','Coach Berry would be proud.'),'#dcf23a'),600)}}

// ---------- whole outfits and shoes: suit, swim shorts, dress, ski suit, shell suit, denim; sneakers, leather shoes, rubber boots ----------
// garments are made from his own skinned body: the skin is copied, pushed out a little along its normals, cut to the garment's shape and painted,
// so they bend with every joint exactly like he does. Model space is in centimetres: y up, z forward, hands at x ±60, ankles at y 21.
const OUT29={suit:{sv:'kostym',en:'suit'},swim:{sv:'badbyxor',en:'swim shorts'},dress:{sv:'sommarklänning',en:'summer dress'},ski:{sv:'skidoverall',en:'ski suit'},shell:{sv:'mjukisdress i glansnylon',en:'shell suit'},denim:{sv:'jeansjacka och jeans',en:'denim jacket and jeans'},disco:{sv:'blå skjorta, uppknäppt, och jeans',en:'blue dress shirt, open at the chest, and jeans'}};
const SHOE29={slippers:{sv:'tofflorna',en:'the slippers'},sneakers:{sv:'vita sneakers med tennisstrumpor',en:'white sneakers with tennis socks'},leather:{sv:'svarta lackskor',en:'black leather shoes'},boots:{sv:'gröna gummistövlar',en:'green rubber boots'}};
S.look.outfit='robe';S.look.shoes='slippers';
const GAR={src:null,cache:{},mats:{}};
function garSrc(){if(GAR.src)return GAR.src;const s={};karl.traverse(o=>{if(!o.isSkinnedMesh)return;const n=o.material.name;if(n==='Std_Skin_Body')s.body=o;else if(n==='Std_Skin_Arm')s.arm=o;else if(n==='Std_Skin_Leg')s.leg=o;else if(n==='Slippers_Socks')s.feet=o;else if(n==='Std_Skin_Head')s.head=o});
  if(s.body){s.pelvis=s.body.skeleton.bones.findIndex(b=>/Pelvis/.test(b.name))}GAR.src=s;return s}
// the cloth is painted per pixel from the body's rest position (in cm), so collars, ties, dots and stripes stay sharp
const GAR_KIND={suit:1,swim:2,dress:3,ski:4,shell:5,denim:6,disco:7,sneakers:11,leather:12,boots:13};
const GAR_GLSL=`
float gaa(float d){float w=max(fwidth(d),1e-3);return smoothstep(-w,w,d);}
vec3 gl2(vec3 c){return pow(c,vec3(2.2));}
vec3 garCol(float k,vec3 r,float part){float x=r.x,y=r.y,z=r.z,ax=abs(x);float front=step(0.5,z);
 if(part>4.5){float edge=gaa(abs(y-155.)-0.35);vec3 c=k<1.5?gl2(vec3(0.95,0.94,0.91)):k<4.5?gl2(vec3(0.12,0.66,0.69)):k<5.5?gl2(vec3(0.1,0.16,0.48)):gl2(vec3(0.42,0.54,0.7));return c*(0.85+0.15*edge);}
 if(k<1.5){vec3 cloth=gl2(vec3(0.17,0.185,0.225));cloth*=0.94+0.06*gaa(0.06-abs(fract(x*0.55)-0.5));
   if(part<0.5&&y>94.){float vw=(y-114.)*0.34;float shirt=front*gaa(vw-ax)*step(114.,y);float lap=front*gaa(vw+3.4-ax)*step(108.,y)*(1.-shirt);
     float tie=shirt*gaa(1.35+(y-114.)*0.04-ax)*step(y,147.);vec3 tc=mix(gl2(vec3(0.48,0.08,0.14)),gl2(vec3(0.62,0.17,0.2)),gaa(fract((y+x)*0.42)-0.5));
     float btn=front*(1.-shirt)*gaa(0.7-length(vec2(x,mod(y-100.,7.)-3.5)))*step(y,114.)*step(98.,y);
     vec3 c=mix(cloth,cloth*0.78,lap);c=mix(c,gl2(vec3(0.95,0.94,0.91)),shirt);c=mix(c,tc,tie);c=mix(c,vec3(0.01),btn);return c;}
   if(part>0.5&&part<1.5)return mix(cloth,cloth*0.7,gaa(ax-54.5));
   return cloth*(1.-0.18*front*gaa(0.5-abs(x-sign(x)*11.5))*step(part,2.5)*step(1.5,part));}
 if(k<2.5){vec3 b=gl2(vec3(0.1,0.35,0.72)),yl=gl2(vec3(0.97,0.82,0.12)),w=gl2(vec3(0.94));float side=part<0.5?gaa(ax-15.5):gaa(ax-11.5);vec3 c=mix(b,yl,side);c=mix(c,w,part<0.5?gaa(y-100.8):gaa(70.5-y));return c;}
 if(k<3.5){float u=part>2.5?atan(x,z+3.2)*22.:x;vec2 q=vec2(u,y);q=mod(q,5.)-2.5;float d=gaa(1.2-length(q));vec3 red=gl2(vec3(0.77,0.12,0.17));vec3 c=mix(red,gl2(vec3(0.97,0.95,0.91)),d);if(part>2.5)c=mix(c,gl2(vec3(0.97,0.95,0.91)),gaa(57.-y));return c;}
 if(k<4.5){if(part>1.5){vec3 c=gl2(vec3(0.09,0.09,0.11));return c*(1.+0.4*gaa(1.-abs(z+5.))*step(y,60.));}
   vec3 teal=gl2(vec3(0.12,0.66,0.69)),mag=gl2(vec3(0.88,0.13,0.48)),pur=gl2(vec3(0.29,0.16,0.54));float t=part>0.5?ax:y;vec3 c=part>0.5?mix(mix(pur,mag,gaa(ax-28.)),teal,gaa(ax-40.)):mix(mix(pur,mag,gaa(y-124.)),teal,gaa(y-138.));
   if(part>0.5)c=mix(c,gl2(vec3(0.08)),gaa(ax-53.5));c*=0.86+0.14*gaa(abs(fract((part>0.5?ax:y)/6.)-0.5)-0.08);c=mix(c,gl2(vec3(0.55)),front*gaa(0.45-ax)*step(part,0.5)*step(100.,y));return c;}
 if(k<5.5){if(part>1.5){vec3 c=gl2(vec3(0.1,0.16,0.48));return mix(c,gl2(vec3(0.13,0.75,0.69)),gaa(1.-abs(ax-11.5))*step(40.,y));}
   float b=y+ax*0.55;vec3 c=gl2(vec3(0.1,0.16,0.48));c=mix(c,gl2(vec3(0.13,0.75,0.69)),gaa(b-128.));c=mix(c,gl2(vec3(0.94,0.29,0.6)),gaa(b-136.));c=mix(c,gl2(vec3(0.35,0.16,0.63)),gaa(b-142.));c=mix(c,gl2(vec3(0.1,0.16,0.48)),gaa(b-150.));
   if(part>0.5)c=mix(c,gl2(vec3(0.1,0.16,0.48)),gaa(ax-54.));return c;}
 if(k<6.5){float tw=0.9+0.1*gaa(fract((x+y)*1.6)-0.5);vec3 st=gl2(vec3(0.85,0.62,0.25));
   if(part>1.5||(part<0.5&&y<98.)){vec3 c=gl2(vec3(0.2,0.33,0.52))*tw;return mix(c,st,gaa(0.25-abs(ax-12.))*step(1.5,part));}
   vec3 c=gl2(vec3(0.42,0.54,0.7))*tw;if(part<0.5){c=mix(c,gl2(vec3(0.95,0.94,0.91)),front*gaa(5.5-ax)*step(100.,y));c=mix(c,st,gaa(0.22-abs(y-136.))+front*gaa(0.22-abs(ax-9.))*step(122.,y)*step(y,136.));c*=1.-0.15*gaa(0.6-abs(y-96.));}
   else c=mix(c,c*0.8,gaa(ax-53.));return c;}
 if(k<7.5){float tw=0.9+0.1*gaa(fract((x+y)*1.6)-0.5);if(part>1.5||(part<0.5&&y<98.)){vec3 c=gl2(vec3(0.2,0.33,0.52))*tw;return mix(c,gl2(vec3(0.85,0.62,0.25)),gaa(0.25-abs(ax-12.))*step(1.5,part));}
   vec3 c=gl2(vec3(0.24,0.42,0.78))*(0.95+0.05*gaa(fract(y*2.2)-0.5));if(part<0.5){c=mix(c,c*0.82,front*gaa(1.1-abs(ax-1.6))*step(y,124.));float b=front*gaa(0.55-length(vec2(ax-0.4,mod(y-100.,6.5)-3.25)))*step(y,123.)*step(96.,y);c=mix(c,gl2(vec3(0.92,0.92,0.95)),b);}else c=mix(c,c*0.82,gaa(ax-54.));return c;}
 if(k<11.5){vec3 w=gl2(vec3(0.96,0.95,0.93));if(y>20.5)return mix(w,mix(gl2(vec3(0.1,0.29,0.69)),gl2(vec3(0.82,0.13,0.19)),step(26.,y)),gaa(0.8-abs(y-25.))+gaa(0.8-abs(y-27.2)));
   vec3 c=mix(gl2(vec3(0.85,0.83,0.8)),w,gaa(y-15.2));return mix(c,gl2(vec3(0.1,0.29,0.69)),gaa(1.3-abs(mod(z*0.9+y,5.)-2.5))*gaa(ax-9.5)*step(16.,y)*step(y,19.5));}
 if(k<12.5){return y>20.5?gl2(vec3(0.1,0.1,0.13)):y<14.8?gl2(vec3(0.16,0.1,0.06)):vec3(0.004);}
 return y<14.8?gl2(vec3(0.1,0.1,0.08)):mix(gl2(vec3(0.22,0.35,0.16)),gl2(vec3(0.15,0.22,0.1)),gaa(y-35.5));}
`;
// soft folds pressed into the cloth (a bump in the shading only): creases behind the knees and inside the elbows, gathers at the waist,
// breaks where the trouser legs meet the shoes and a slow, uneven drape everywhere else. Units are the model's centimetres.
const GAR_FOLD=`
float garFold(float k,vec3 r,float part){if(k>10.5)return 0.;float x=r.x,y=r.y,z=r.z,ax=abs(x);
 float h=sin(x*0.31+sin(y*0.23)*2.)*sin(y*0.27+z*0.2)*0.9+sin(y*0.11-x*0.17)*0.6;
 if(part>1.5&&part<2.5){h*=0.4;float th=atan(ax-9.,z+6.);h+=sin(th*5.+y*0.04)*1.1*smoothstep(85.,40.,y);float kn=exp(-pow((y-50.)/6.,2.));h+=kn*sin(y*0.9+th*2.)*1.1;float br=exp(-pow((y-25.)/4.,2.));h+=br*sin(th*3.+y*0.7)*0.9;h+=exp(-pow((y-88.)/6.,2.))*sin(ax*0.8+z*0.4)*1.0;}
 if(part>0.5&&part<1.5){float el=exp(-pow((ax-38.)/6.,2.));h+=el*sin(ax*1.2+y*0.5)*2.2;h+=exp(-pow((ax-21.)/5.,2.))*sin(ax*0.9+z*0.6)*1.2;}
 if(part<0.5){h+=exp(-pow((y-99.)/4.,2.))*sin(x*0.9)*1.6;h+=exp(-pow((y-132.)/14.,2.))*sin(x*0.22+y*0.3)*sin(z*0.3)*1.2;}
 if(part>2.5)h+=sin(atan(x,z+3.2)*8.)*2.5*smoothstep(99.,60.,y);
 return h;}
`;
function garMat(kind,r,mt){const key=kind+':'+r;if(GAR.mats[key])return GAR.mats[key];const m=new THREE.MeshStandardMaterial({roughness:r,metalness:mt||0,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  m.onBeforeCompile=sh=>{sh.uniforms.uKind={value:GAR_KIND[kind]||1};sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aRest;attribute float aPart;attribute float aCut;varying vec3 vR;varying float vPart;varying float vCut;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aRest;vPart=aPart;vCut=aCut;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uKind;varying vec3 vR;varying float vPart;varying float vCut;'+GAR_GLSL+GAR_FOLD).replace('#include <color_fragment>','#include <color_fragment>\nif(vCut<0.)discard;diffuseColor.rgb=garCol(uKind,vR,vPart)*mix(0.72,1.,smoothstep(0.15,0.9,vCut));')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 R1=cross(sy,normal),R2=cross(normal,sx);float det=dot(sx,R1)*faceDirection;float h=garFold(uKind,vR,vPart)*0.4;vec2 dH=vec2(dFdx(h),dFdy(h));normal=normalize(abs(det)*normal-sign(det)*(dH.x*R1+dH.y*R2)*0.01);}')};
  m.customProgramCacheKey=()=>'gar29';ENV_MATS.push(m);GAR.mats[key]=m;return m}
// keep(x,y,z) returns a distance in cm inside the garment's edge (or a boolean); the edge is cut per pixel from it, so hems are clean lines.
// The copied skin is then relaxed: a few rounds of smoothing take out the muscles, navel and crotch, the cloth may only move outwards,
// and edges shared with the other body pieces stay put so seams at the shoulders and hips stay closed.
const GAR_WELD=new Map();
function garWeld(src){if(GAR_WELD.has(src))return GAR_WELD.get(src);const g=src.geometry,P=g.attributes.position,n=P.count,id=new Int32Array(n),map=new Map();let m=0;
  for(let i=0;i<n;i++){const k=Math.round(P.getX(i)*50)+','+Math.round(P.getY(i)*50)+','+Math.round(P.getZ(i)*50);let v=map.get(k);if(v===undefined){v=m++;map.set(k,v)}id[i]=v}
  const I=g.index?g.index.array:null,cnt=I?I.length:n,ec=new Map();const ek=(a,b)=>a<b?a*1e6+b:b*1e6+a;
  for(let k=0;k<cnt;k+=3){const t=[id[I?I[k]:k],id[I?I[k+1]:k+1],id[I?I[k+2]:k+2]];for(let e=0;e<3;e++){const q=ek(t[e],t[(e+1)%3]);ec.set(q,(ec.get(q)||0)+1)}}
  const bnd=new Uint8Array(m);for(const [q,c] of ec)if(c===1){bnd[Math.floor(q/1e6)]=1;bnd[q%1e6]=1}
  const r={id,m,bnd};GAR_WELD.set(src,r);return r}
const GAR_SEAMO=new Map();let GAR_SN=null;
function garSharedN(){if(GAR_SN)return GAR_SN;GAR_SN=new Map();const s=garSrc();for(const k of ['body','arm','leg','head']){const o=s[k];if(!o)continue;const P=o.geometry.attributes.position,N=o.geometry.attributes.normal;
    for(let i=0;i<P.count;i++){const key=Math.round(P.getX(i)*50)+','+Math.round(P.getY(i)*50)+','+Math.round(P.getZ(i)*50);let q=GAR_SN.get(key);if(!q){q=[0,0,0];GAR_SN.set(key,q)}q[0]+=N.getX(i);q[1]+=N.getY(i);q[2]+=N.getZ(i)}}
  for(const q of GAR_SN.values()){const l=Math.hypot(q[0],q[1],q[2])||1;q[0]/=l;q[1]/=l;q[2]/=l}return GAR_SN}
function garPart(src,keep,off,part,kind,o){o=o||{};const g=src.geometry,P=g.attributes.position,N=g.attributes.normal,n=P.count;const W=garWeld(src),id=W.id,m=W.m;
  const pos=new Float32Array(n*3),rest=new Float32Array(n*3),pa=new Float32Array(n).fill(part),cut=new Float32Array(n);
  const wp=new Float64Array(m*3),wr=new Float64Array(m*3),wn=new Float64Array(m*3),wo=new Float64Array(m),wc=new Float32Array(m);
  for(let i=0;i<n;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);let c=keep(x,y,z);c=typeof c==='number'?c:(c?1:-1);cut[i]=c;rest[3*i]=x;rest[3*i+1]=y;rest[3*i+2]=z;
    const w=id[i];wr[3*w]=x;wr[3*w+1]=y;wr[3*w+2]=z;wn[3*w]+=N.getX(i);wn[3*w+1]+=N.getY(i);wn[3*w+2]+=N.getZ(i);wo[w]=typeof off==='function'?off(x,y,z):off;wc[w]=c}
  // seams between the skin pieces (shoulder, neck, hips): every garment piece moves a seam vertex along the same normal and by the same
  // amount as the piece that got there first, so the jacket body and its sleeve meet without a step, a gap or a ridge (v40)
  {const SN=garSharedN();for(let w=0;w<m;w++){if(!W.bnd[w])continue;const key=Math.round(wr[3*w]*50)+','+Math.round(wr[3*w+1]*50)+','+Math.round(wr[3*w+2]*50);const q=SN.get(key);if(q){wn[3*w]=q[0];wn[3*w+1]=q[1];wn[3*w+2]=q[2]}
    if(wc[w]>0){const so=GAR_SEAMO.get(key);if(so!=null)wo[w]=so;else GAR_SEAMO.set(key,wo[w])}}}
  for(let w=0;w<m;w++){const l=Math.hypot(wn[3*w],wn[3*w+1],wn[3*w+2])||1;for(let a=0;a<3;a++){wn[3*w+a]/=l;wp[3*w+a]=wr[3*w+a]+wn[3*w+a]*wo[w]}}
  const I=g.index?g.index.array:null,tri=[];const cnt=I?I.length:n;
  for(let k=0;k<cnt;k+=3){const a=I?I[k]:k,b=I?I[k+1]:k+1,c=I?I[k+2]:k+2;if(Math.max(cut[a],cut[b],cut[c])>0)tri.push(a,b,c)}
  // relax: Laplacian rounds over the kept triangles, never inside the offset skin, never more than o.slide cm sideways
  const it=o.smooth==null?18:o.smooth;if(it>0){const nb=Array.from({length:m},()=>[]);const use=new Uint8Array(m);
    for(let k=0;k<tri.length;k+=3){const t=[id[tri[k]],id[tri[k+1]],id[tri[k+2]]];for(let e=0;e<3;e++){const a=t[e],b=t[(e+1)%3];use[a]=1;if(a!==b&&nb[a].indexOf(b)<0){nb[a].push(b);nb[b].push(a)}}}
    const slide=o.slide||4.5,tmp=new Float64Array(m*3);
    for(let r=0;r<it;r++){tmp.set(wp);for(let w=0;w<m;w++){if(!use[w]||W.bnd[w]||nb[w].length<3)continue;let sx=0,sy=0,sz=0;for(const q of nb[w]){sx+=tmp[3*q];sy+=tmp[3*q+1];sz+=tmp[3*q+2]}const L=nb[w].length;
        let px=tmp[3*w]+(sx/L-tmp[3*w])*0.55,py=tmp[3*w+1]+(sy/L-tmp[3*w+1])*0.55,pz=tmp[3*w+2]+(sz/L-tmp[3*w+2])*0.55;
        const dx=px-wr[3*w],dy=py-wr[3*w+1],dz=pz-wr[3*w+2],nx=wn[3*w],ny=wn[3*w+1],nz=wn[3*w+2];let d=dx*nx+dy*ny+dz*nz;
        let tx=dx-nx*d,ty=dy-ny*d,tz=dz-nz*d;const tl=Math.hypot(tx,ty,tz);if(tl>slide){tx*=slide/tl;ty*=slide/tl;tz*=slide/tl}d=Math.min(Math.max(d,wo[w]),wo[w]+slide);
        wp[3*w]=wr[3*w]+tx+nx*d;wp[3*w+1]=wr[3*w+1]+ty+ny*d;wp[3*w+2]=wr[3*w+2]+tz+nz*d}}}
  // smooth normals from the relaxed cloth, shared across the UV splits
  const fn=new Float64Array(m*3);for(let k=0;k<tri.length;k+=3){const a=id[tri[k]],b=id[tri[k+1]],c=id[tri[k+2]];const ux=wp[3*b]-wp[3*a],uy=wp[3*b+1]-wp[3*a+1],uz=wp[3*b+2]-wp[3*a+2],vx=wp[3*c]-wp[3*a],vy=wp[3*c+1]-wp[3*a+1],vz=wp[3*c+2]-wp[3*a+2];
    const cx=uy*vz-uz*vy,cy=uz*vx-ux*vz,cz=ux*vy-uy*vx;for(const q of [a,b,c]){fn[3*q]+=cx;fn[3*q+1]+=cy;fn[3*q+2]+=cz}}
  const nrm=new Float32Array(n*3);for(let i=0;i<n;i++){const w=id[i];let x=fn[3*w],y=fn[3*w+1],z=fn[3*w+2],l=Math.hypot(x,y,z);if(l<1e-9){x=wn[3*w];y=wn[3*w+1];z=wn[3*w+2];l=1}
    nrm[3*i]=x/l;nrm[3*i+1]=y/l;nrm[3*i+2]=z/l;pos[3*i]=wp[3*w];pos[3*i+1]=wp[3*w+1];pos[3*i+2]=wp[3*w+2]}
  const ng=new THREE.BufferGeometry();ng.setAttribute('position',new THREE.BufferAttribute(pos,3));ng.setAttribute('normal',new THREE.BufferAttribute(nrm,3));ng.setAttribute('aRest',new THREE.BufferAttribute(rest,3));ng.setAttribute('aPart',new THREE.BufferAttribute(pa,1));ng.setAttribute('aCut',new THREE.BufferAttribute(cut,1));
  ng.setAttribute('skinIndex',g.attributes.skinIndex.clone());ng.setAttribute('skinWeight',g.attributes.skinWeight.clone());ng.setIndex(tri);
  const mt=garMat(kind,o.rough==null?0.85:o.rough,o.metal);const sm=new THREE.SkinnedMesh(ng,mt);sm.bind(src.skeleton,src.bindMatrix);sm.castShadow=true;sm.receiveShadow=true;sm.frustumCulled=false;return sm}
// a flared skirt hanging from the hips, carried by the pelvis
function garSkirt(src,kind){const segA=48,segY=14,pos=[],si=[],sw=[],idx=[];const pi=Math.max(0,src.pelvis);
  for(let j=0;j<=segY;j++){const t=j/segY,y=99-t*44,rx=17.8+t*12.5,rz=13.2+t*10.5,zc=-3.2;for(let i=0;i<=segA;i++){const a=i/segA*TAU,x=Math.sin(a)*rx,z=zc+Math.cos(a)*rz+Math.sin(a*8)*0.5*t;pos.push(x,y,z);si.push(pi,0,0,0);sw.push(1,0,0,0)}}
  for(let j=0;j<segY;j++)for(let i=0;i<segA;i++){const a=j*(segA+1)+i,b=a+segA+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('aRest',new THREE.Float32BufferAttribute(pos.slice(),3));g.setAttribute('aPart',new THREE.Float32BufferAttribute(new Array(pos.length/3).fill(3),1));g.setAttribute('aCut',new THREE.Float32BufferAttribute(new Array(pos.length/3).fill(5),1));
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));g.setIndex(idx);g.computeVertexNormals();
  const mt=garMat(kind,0.8).clone();mt.onBeforeCompile=garMat(kind,0.8).onBeforeCompile;mt.customProgramCacheKey=()=>'gar29d';mt.side=THREE.DoubleSide;const m=new THREE.SkinnedMesh(g,mt);m.bind(src.body.skeleton,src.body.bindMatrix);m.castShadow=true;m.frustumCulled=false;return m}
const SLEEVE=lim=>(x,y,z)=>lim-Math.abs(x),LEGS=lo=>(x,y,z)=>y-lo;
// loose fits: jackets stand off the body, trouser legs hang straight down to the shoe
const LOOSE=(a,b)=>(x,y,z)=>a+Math.max(0,62-y)*b;
function buildOutfit(k){const s=garSrc();if(!s.body||!s.arm||!s.leg)return null;GAR_SEAMO.clear();const g=new THREE.Group();const add=m=>{if(m)g.add(m)};
  if(k==='suit'){add(garPart(s.body,(x,y,z)=>y-80,(x,y,z)=>2.2+(y<100?(100-y)*0.12:0),0,k));add(garPart(s.leg,(x,y,z)=>y-80.5,(x,y,z)=>3.0+(90-y)*0.12,0,k,{smooth:6}));add(garPart(s.arm,SLEEVE(56.5),(x,y,z)=>1.5+Math.abs(x)*0.012,1,k));add(garPart(s.leg,LEGS(21.5),LOOSE(1.4,0.045),2,k));add(garPart(s.body,(x,y,z)=>95-y,1.4,2,k))}
  else if(k==='swim'){add(garPart(s.body,(x,y,z)=>104-y,1.1,0,k,{rough:0.55}));add(garPart(s.leg,LEGS(66),(x,y,z)=>1.1+Math.max(0,80-y)*0.06,2,k,{rough:0.55}))}
  else if(k==='dress'){add(garPart(s.body,(x,y,z)=>Math.min(y-93,Math.max(145-y,Math.min(2.6-Math.abs(Math.abs(x)-8.5),153-y))),1.0,0,k,{smooth:6}));add(garSkirt(s,k))}
  else if(k==='ski'){add(garPart(s.body,(x,y,z)=>Math.min(y-88,153.5-y),(x,y,z)=>3.0+0.6*Math.max(0,Math.sin(y*0.52)),0,k,{rough:0.5}));add(garPart(s.arm,SLEEVE(57),(x,y,z)=>2.4+0.5*Math.max(0,Math.sin(Math.abs(x)*0.52)),1,k,{rough:0.5}));
    add(garPart(s.leg,LEGS(21),LOOSE(2.2,0.05),2,k,{rough:0.55}));add(garPart(s.body,(x,y,z)=>96-y,2.2,2,k,{rough:0.55}))}
  else if(k==='shell'){add(garPart(s.body,(x,y,z)=>Math.min(y-90,152.5-y),2.0,0,k,{rough:0.3}));add(garPart(s.arm,SLEEVE(56),1.8,1,k,{rough:0.3}));add(garPart(s.leg,LEGS(21),LOOSE(1.8,0.03),2,k,{rough:0.3}));add(garPart(s.body,(x,y,z)=>94-y,1.8,2,k,{rough:0.3}))}
  else if(k==='denim'){add(garPart(s.body,(x,y,z)=>Math.min(y-94,152.5-y),2.0,0,k,{rough:0.9}));add(garPart(s.arm,SLEEVE(56),1.6,1,k,{rough:0.9}));add(garPart(s.leg,LEGS(21.5),LOOSE(1.2,0.035),2,k,{rough:0.9}));add(garPart(s.body,(x,y,z)=>100-y,1.2,2,k,{rough:0.9}))}
  else if(k==='disco'){add(garPart(s.body,(x,y,z)=>Math.min(y-90,152-y,z<-7?99:Math.abs(x)-(y-121)*0.29),1.6,0,k,{rough:0.7}));add(garPart(s.arm,SLEEVE(55.5),1.4,1,k,{rough:0.7}));add(garPart(s.leg,LEGS(21.5),LOOSE(1.2,0.035),2,k,{rough:0.9}));add(garPart(s.body,(x,y,z)=>100-y,1.2,2,k,{rough:0.9}))}
  if(s.head&&/suit|ski|shell|denim/.test(k))add(garPart(s.head,(x,y,z)=>(z<-6?157:155)-y,(x,y,z)=>0.8+Math.max(0,y-150)*0.05,5,k,{smooth:4,slide:1}));
  for(const m of g.children)m.userData.outfit=k;return g}
function buildShoes(k){const s=garSrc();if(!s.feet||k==='slippers')return null;const f=s.feet;
  if(k==='sneakers')return garPart(f,()=>9,0.5,4,k,{rough:0.6,smooth:5,slide:1.5});if(k==='leather')return garPart(f,()=>9,0.4,4,k,{rough:0.22,metal:0.1,smooth:5,slide:1.5});if(k==='boots')return garPart(f,()=>9,(x,y,z)=>y>21?1.6:0.6,4,k,{rough:0.4,smooth:5,slide:1.5});return null}
function applyOutfit(){const s=garSrc();if(!s.body)return;const k=S.look.outfit||'robe',h=karl.userData.hair;
  for(const id in GAR.cache){const g=GAR.cache[id];if(g)g.visible=id===k}
  if(k!=='robe'&&!(k in GAR.cache)){GAR.cache[k]=buildOutfit(k);if(GAR.cache[k])s.body.parent.add(GAR.cache[k])}
  if(h&&h.robe)for(const o of h.robe)o.visible=k==='robe'||!GAR.cache[k];
  const sk=S.look.shoes||'slippers';GAR.shoes=GAR.shoes||{};for(const id in GAR.shoes)if(GAR.shoes[id])GAR.shoes[id].visible=id===sk;
  if(sk!=='slippers'&&!(sk in GAR.shoes)){GAR.shoes[sk]=buildShoes(sk);if(GAR.shoes[sk])s.feet.parent.add(GAR.shoes[sk])}
  if(s.feet)s.feet.visible=sk==='slippers'||!GAR.shoes[sk]}
{const _al=applyLook;applyLook=function(){_al();try{applyOutfit()}catch(e){console.warn('outfit',e)}}}
function putOn(t,k){if(t==='out'){S.look.outfit=k}else if(t==='shoe'){S.look.shoes=k}applyLook()}
for(const k in OUT29)ROBE_NAME['out:'+k]=[OUT29[k].sv,OUT29[k].en];
const OUT_L={suit:['Kostymen sitter som gjuten. Du ser ut som en bankdirektör 1989.','The suit fits like a glove. You look like a bank director in 1989.'],swim:['Badbyxor. Nu är det bara att hoppa i.','Swim shorts. Now just jump in.'],dress:['Röd med vita prickar. Det fläktar skönt om benen.','Red with white polka dots. It is nice and breezy round the legs.'],
  ski:['Skidoverall i juni. Du svettas redan.','A ski suit in June. You are already sweating.'],shell:['Det prasslar när du går. Turkos, lila och rosa. Precis som det ska vara.','It rustles when you walk. Turquoise, purple and pink. Just as it should be.'],denim:['Jeans på jeans. En kanadensisk smoking.','Denim on denim. A Canadian tuxedo.'],disco:['Skjortan öppen ner till bröstet. Du luktar redan rakvatten.','Shirt open down to the chest. You already smell of aftershave.']};

// ---------- cheat 6769: a quad bike on land, a jet ski on the water ----------
function cheatSpawn2(){const onWater=P.mode==='boat'||P.mode==='swim'||groundAt(P.x,P.y)<0;const rx=mulberry32((Math.random()*1e9)|0);let v=null;
  if(!onWater){for(const r of [3,5,7,10])for(let k=0;k<16&&!v;k++){const a=P.a+((k+1)>>1)*(k&1?1:-1)*TAU/16,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(groundAt(x,y)>0.3&&!buildingAt(x,y,1.2)){v=makeVeh('mc',x,y,P.a,rx);v.model='Yamaha Banshee 350';v.kind2='quad';v.col=[0x1d4fb0,0xd81e1e,0xf0c020,0x1a1a1a][Math.floor(Math.random()*4)];v.spec=SPEC2.quad;v.fuel=10;v.max=10}}
    if(!v)return toast('6769',tr('Ingen plats för en fyrhjuling här.','No room for a quad bike here.'),'#aaaaaa')}
  else{for(const r of [4,6,9,13])for(let k=0;k<16&&!v;k++){const a=P.a+((k+1)>>1)*(k&1?1:-1)*TAU/16,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;let ok=true;for(const [dx,dy] of [[0,0],[2.5,0],[-2.5,0],[0,1.2],[0,-1.2]])if(groundAt(x+dx,y+dy)>-0.6)ok=false;if(ok)v=boatKind(makeVeh('boat',x,y,P.a,rx),'jetski',rx)}
    if(!v)return toast('6769',tr('För grunt för en vattenskoter här.','Too shallow for a jet ski here.'),'#aaaaaa')}
  v.own=true;v.cheat=true;VEH.push(v);vAdd(v);blip(880,0.1);
  toast('6769',v.type==='boat'?tr('En vattenskoter guppar bredvid dig. Nyckeln i tändningen.','A jet ski bobs next to you. The key is in the ignition.'):tr('En fyrhjuling står plötsligt bredvid dig. Full tank.','A quad bike is suddenly standing next to you. Full tank.'),'#ffe81a')}
const CHEAT30={typed:''};
addEventListener('keydown',e=>{if(!S.playing||menuOpen||!e.key||e.key.length!==1)return;CHEAT30.typed=(CHEAT30.typed+e.key).slice(-8);if(/6769$/.test(CHEAT30.typed)){CHEAT30.typed='';cheatSpawn2()}if(/4371$/.test(CHEAT30.typed)){CHEAT30.typed='';cheatHeli()}});

// ---------- Q switches between the things you carry: picking something new puts the old thing in your pocket instead of losing it ----------
S.pocket=[];const POCK={swap:false};
function itemName(k){const I=ITEMS[k];return I?tr(I.sv,I.en):k}
{const _g=give;give=function(k){if(!POCK.swap&&HELD.kind&&HELD.kind!==k&&!TENNIS.on){const I=ITEMS[HELD.kind]||{};const used=(I.drink||I.eat||I.smoke)&&!(HELD.left>0);
    if(!used&&HELD.kind!=='cig'&&HELD.kind!=='fish'){S.pocket.push({k:HELD.kind,left:HELD.left});if(S.pocket.length>8)S.pocket.shift()}}
  _g(k)}}
function pocketToast(){const now=HELD.kind?itemName(HELD.kind):tr('ingenting','nothing');const rest=S.pocket.filter(e=>e.k).map(e=>itemName(e.k));if(S.meat>0)rest.push(tr(`${S.meat} bitar kött`,`${S.meat} pieces of meat`));
  toast(tr('Q: byt','Q: switch'),tr(`I handen: ${now}.`,`In your hand: ${now}.`)+(rest.length?tr(` I fickorna: ${rest.join(', ')}.`,` In your pockets: ${rest.join(', ')}.`):tr(' Fickorna är tomma.',' Your pockets are empty.')),'#ffd84a')}
{const _mo=meatOut;meatOut=function(){if(P.mode!=='foot'||TENNIS.on)return;
  // bare hands are one stop in the round: whenever something is in the hand, an empty slot waits in the pocket queue
  S.pocket=S.pocket.filter((e,i,a)=>e.k||a.findIndex(q=>!q.k)===i);if(HELD.kind&&!S.pocket.some(e=>!e.k))S.pocket.push({k:null});if(!HELD.kind)S.pocket=S.pocket.filter(e=>e.k);
  const meatTurn=S.meat>0&&HELD.kind!=='meat'&&!S.pocket.some(e=>e.k==='meat')&&(POCK.n|0)>=S.pocket.length;
  if(S.pocket.length&&!meatTurn){POCK.n=(POCK.n|0)+1;const e=S.pocket.shift();if(HELD.kind){const I=ITEMS[HELD.kind]||{};const used=(I.drink||I.eat||I.smoke)&&!(HELD.left>0);if(!used&&HELD.kind!=='cig')S.pocket.push({k:HELD.kind,left:HELD.left})}
    if(!e.k){POCK.swap=true;try{dropHeld()}finally{POCK.swap=false}blip(500,0.04);pocketToast();return}
    POCK.swap=true;try{give(e.k)}finally{POCK.swap=false}if(e.left!=null)HELD.left=e.left;blip(700,0.04);pocketToast();return}
  if(S.meat>0&&HELD.kind!=='meat'){POCK.n=0;if(HELD.kind){S.pocket.push({k:HELD.kind,left:HELD.left});POCK.swap=true;try{dropHeld()}finally{POCK.swap=false}}_mo();return}
  if(HELD.kind){S.pocket.push({k:HELD.kind,left:HELD.left});dropHeld();blip(500,0.04);pocketToast();return}
  _mo()}}

// ---------- a shot into the water: a spout of spray and rings spreading out ----------
const SPRAY={g:null,m:null,p:[]};
function waterHit(x,z){if(typeof ripple==='function'){ripple(x,z,0.45);setTimeout(()=>ripple(x,z,0.7),140);setTimeout(()=>ripple(x,z,1.0),380)}
  if(!SPRAY.g){SPRAY.g=new THREE.SphereGeometry(0.035,6,4);SPRAY.m=new THREE.MeshStandardMaterial({color:0xe8f0f4,roughness:0.1,transparent:true,opacity:0.8})}
  for(let i=0;i<16;i++){let d=SPRAY.p.find(q=>!q.on);if(!d){if(SPRAY.p.length>64)break;d={m:new THREE.Mesh(SPRAY.g,SPRAY.m),on:false};scene.add(d.m);SPRAY.p.push(d)}
    const a=Math.random()*TAU,h=Math.random()*1.3;Object.assign(d,{on:true,x,y:0.02,z,vx:Math.cos(a)*h,vz:Math.sin(a)*h,vy:2.2+Math.random()*3.2});d.m.visible=true;d.m.scale.setScalar(0.6+Math.random()*0.9)}}
{const _f=fireRifle;fireRifle=function(){const tw=traceShot;let hit=null;traceShot=function(o,d,m){const h=tw(o,d,m);if(h&&m>=400)hit=h;return h};try{_f()}finally{traceShot=tw}if(hit&&hit.kind==='water')waterHit(hit.x,hit.z)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);for(const d of SPRAY.p){if(!d.on)continue;d.vy-=9.8*dt;d.x+=d.vx*dt;d.z+=d.vz*dt;d.y+=d.vy*dt;if(d.y<0){d.on=false;d.m.visible=false;continue}d.m.position.set(d.x,d.y,d.z)}}}

// ---------- driving into an animal kills it ----------
const ROADKILL_N={deer:['rådjuret','the deer'],fox:['räven','the fox'],badger:['grävlingen','the badger'],moose:['älgen','the moose'],hare:['haren','the hare']};
{const _u=updateLife;updateLife=function(dt){_u(dt);const v=P.veh;if(!v||S.ride||P.mode==='boat'||P.mode==='foot'||P.mode==='swim'||Math.abs(P.spd)<3.5)return;
  const vr=v.big?3.2:v.type==='car'?1.7:0.9,ca=Math.cos(P.a),sa=Math.sin(P.a);
  for(const A of ANIMALS){if(A.dead||!A.mesh)continue;const sp=A.sp||{},sc=sp.scale||1;const ar=Math.max(0.25,(sp.len||1)*0.42*sc);
    let dx=A.x-P.x,dy=A.y-P.y;if(dx*dx+dy*dy>64)continue;const along=dx*ca+dy*sa,side=-dx*sa+dy*ca;const halfL=v.big?6:v.type==='car'?2.2:1.0;
    if(Math.abs(along)<halfL+ar&&Math.abs(side)<vr*0.7+ar){A.dead=true;A.deadT=0;A.st='dead';A.spd=0;S.shot=(S.shot||0)+1;A.x+=ca*Math.min(3,Math.abs(P.spd)*0.12);A.y+=sa*Math.min(3,Math.abs(P.spd)*0.12);
      if(typeof thud==='function')thud(A.x,A.y);const big=A.kind==='moose'||A.kind==='deer';shake=Math.max(shake||0,big?0.45:0.15);if(A.kind==='moose'){crash();P.spd*=0.25}else P.spd*=big?0.7:0.95;
      const n=ROADKILL_N[A.kind]||['djuret','the animal'];toast(tr('Smack','Thud'),A.kind==='moose'?tr(`Du körde rakt in i ${n[0]}. Motorhuven är intryckt. Älgen ligger kvar på vägen.`,`You drove straight into ${n[1]}. The bonnet is dented. The moose lies there on the road.`):tr(`Du körde på ${n[0]}. Den rör sig inte mer.`,`You hit ${n[1]}. It does not move any more.`),'#c84040')}}}}

// dancing with the rifle in hand: the rifle's aiming pose used to win over the dance
{const _ip=itemPose;itemPose=function(k,dt){_ip(k,dt);if(typeof DANCE!=='undefined'&&DANCE.on&&k===karl&&HELD.kind)danceRig(k)}}

// ---------- the rock causeway: blasted granite blocks piled along both sides ----------
function addCausewayRocks(){const rds=ROADS.filter(r=>r.causeway);if(!rds.length)return;const geo=new THREE.DodecahedronGeometry(1,1);const P0=geo.attributes.position;const rr=mulberry32(5150);
  for(let i=0;i<P0.count;i++){const f=0.75+rr()*0.5;P0.setXYZ(i,P0.getX(i)*f,P0.getY(i)*f*0.8,P0.getZ(i)*f)}geo.computeVertexNormals();
  const mt=new THREE.MeshStandardMaterial({color:0x8a8580,roughness:0.95,flatShading:true});ENV_MATS.push(mt);const list=[];
  for(const rd of rds){const p=rd.pts;for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],bx=p[k+2],by=p[k+3],L=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/L,uy=(by-ay)/L;
    for(let s=0;s<L;s+=0.9)for(const sd of [-1,1]){if(rr()<0.25)continue;const off=6.2+rr()*4.6,x=ax+ux*s-uy*off*sd,y=ay+uy*s+ux*off*sd;const g=groundAt(x,y);if(g<-1.6)continue;list.push([x,Math.max(g,-0.9),y,0.35+rr()*0.75,rr()*TAU,rr()])}}}
  const im=new THREE.InstancedMesh(geo,mt,list.length);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3();const col=new THREE.Color();
  list.forEach((r,i)=>{e.set(r[5]*0.6,r[4],r[5]*0.4);q.setFromEuler(e);sc.set(r[3]*(1+r[5]*0.4),r[3]*0.8,r[3]);v.set(r[0],r[1]-r[3]*0.15,r[2]);m4.compose(v,q,sc);im.setMatrixAt(i,m4);col.setHSL(0.07,0.06+r[5]*0.05,0.42+r[5]*0.18);im.setColorAt(i,col)});
  im.castShadow=true;im.receiveShadow=true;scene.add(im)}
{const _acp=addCustomPlaces;addCustomPlaces=function(){_acp();try{addCausewayRocks()}catch(e){console.warn('causeway',e)}}}

// ---------- v30: the cholera cemetery plays Jonas's long cough recording instead of the synthesised cough ----------
{const _c=cough;cough=function(){if(!AC)return;const b=VOX.buf.coughing_01_long;
  if(b&&b!=='loading'){vox('coughing_01_long',{cd:'cholera',cdT:b.duration+1.5});return}
  if(b===undefined)voxLoad('coughing_01_long');if(b!=='loading')_c()}}

// ---------- v30: Systembolaget opens Monday to Friday 9.30–18.00 and Saturday 10.00–15.00, and sells beer, wine and vodka ----------
const SYSB_HRS=[null,[570,1080],[570,1080],[570,1080],[570,1080],[570,1080],[600,900]];// by getUTCDay(), minutes of the day
const SYSB_NOTE=()=>tr('Mån–fre 9.30–18.00, lör 10.00–15.00','Mon–Fri 9.30–18.00, Sat 10.00–15.00');
function sysbOpen(){const h=SYSB_HRS[gameDate().getUTCDay()],m=S.time%1440;return !!h&&m>=h[0]&&m<h[1]}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='systemet')return _ip(p);
  if(!sysbOpen()){openMenu({page:'LAZY-TEXT 216',title:'SYSTEMBOLAGET',lines:[{t:tr(`Stängt. Lappen på dörren: "${SYSB_NOTE()}". Bakom glaset står flaskorna i rader, utom räckhåll.`,`Closed. The note on the door: "${SYSB_NOTE()}". Behind the glass the bottles stand in rows, out of reach.`),sub:1}],opts:[]});return}
  const buy=(k,kr,sv,en)=>({t:tr(`${sv} (${kr} kr)`,`${en} (${kr} kr)`),dis:S.money<kr,f:()=>{S.money-=kr;closeMenu();give(k);blip(660,0.08);
    toast('Systembolaget',tr('Kassörskan slår in den utan att titta upp. Flaskan åker ner i en grön påse.','The cashier rings it up without looking up. It goes into a green bag.'),'#0b6b3a')}});
  openMenu({page:'LAZY-TEXT 216',title:'SYSTEMBOLAGET',lines:[{t:tr('Det är tyst och ljust. Du tar en nummerlapp, fast ingen annan står i kö. Varorna står bakom disken.','It is quiet and bright. You take a queue ticket, though nobody else is waiting. The goods are behind the counter.'),sub:1},SYSB_NOTE()],opts:[
    buy('beer',12,'En starköl','A strong beer'),buy('wine',59,'En flaska rött','A bottle of red wine'),buy('vodka',179,'En flaska vodka','A bottle of vodka')]})}}

// ---------- v32: a Soviet flag and CCCP on the submarine; dynamite sinks boats and the submarine ----------
function sovietFlagTex(){const c=document.createElement('canvas');c.width=192;c.height=128;const q=c.getContext('2d');q.fillStyle='#c8161e';q.fillRect(0,0,192,128);q.fillStyle=q.strokeStyle='#f2c23a';
  // star outline, then the hammer and sickle in the upper corner by the staff
  q.lineWidth=2;q.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?3.2:8;q.lineTo(34+Math.cos(a)*r,16+Math.sin(a)*r)}q.closePath();q.stroke();
  q.lineWidth=5;q.beginPath();q.arc(34,46,14,Math.PI*1.15,Math.PI*0.45,false);q.stroke();q.lineWidth=4;q.beginPath();q.moveTo(26,60);q.lineTo(18,68);q.stroke();
  q.save();q.translate(34,46);q.rotate(-0.78);q.fillRect(-2.5,-4,5,26);q.fillRect(-9,-8,18,7);q.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function addSubFlag(){if(!SUB.g||SUB.flag)return;const fg=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.045,3.4,8),mat(0xd8d6ce,{roughness:0.6}));pole.position.set(-6,3.1,0);fg.add(pole);
  const geo=new THREE.PlaneGeometry(2.1,1.4,12,4);geo.translate(-1.05,0,0);const fl=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:sovietFlagTex(),side:THREE.DoubleSide,roughness:0.85}));fl.position.set(-6.03,4.05,0);fl.castShadow=true;fg.add(fl);
  // CCCP in white on both sides of the sail, above the number
  const c=document.createElement('canvas');c.width=256;c.height=96;const q=c.getContext('2d');q.fillStyle='#e6e4dc';q.font='bold 80px Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('CCCP',128,52);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const nm=new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:0.4,roughness:0.7,polygonOffset:true,polygonOffsetFactor:-2});
  for(const z of [-1,1]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(3.0,1.1),nm);pl.position.set(6.2,5.05,z*1.075);pl.rotation.y=z>0?0:Math.PI;fg.add(pl)}
  SUB.g.add(fg);SUB.flag=fl;SUB.flagP=Float32Array.from(geo.attributes.position.array)}
{const _ac=addCustomPlaces;addCustomPlaces=function(){_ac.apply(this,arguments);try{addSubFlag()}catch(e){console.warn('subflag',e)}}}
// the flag waves; the submarine settles to the bottom once it has been blown open
function updateSub32(dt){if(SUB.flag&&SUB.g&&SUB.g.visible&&Math.hypot(P.x-SUB.x,P.y-SUB.y)<400){const p=SUB.flag.geometry.attributes.position,b=SUB.flagP,t=CLOCK.t;
    for(let i=0;i<p.count;i++){const x=b[3*i],y=b[3*i+1];p.setZ(i,Math.sin(x*3.1-t*5.5+y*0.6)*0.12*(-x/2.1));}p.needsUpdate=true;SUB.flag.geometry.computeVertexNormals()}
  if(SUB.sinking!=null&&SUB.sinking<26){SUB.sinking+=dt;const f=Math.min(1,SUB.sinking/26),e=f*f*(3-2*f);SUB.g.position.y=0.15-7.6*e;SUB.g.rotation.x=0.07+0.42*e;SUB.g.rotation.z=SUB.pitch-0.1*e;
    if(Math.random()<dt*8)puff(SUB.x+(Math.random()-0.5)*40*Math.cos(SUB.a),0.3,SUB.y+(Math.random()-0.5)*40*Math.sin(SUB.a),0xf2f4f4,2,0.4,0.8);
    if(SUB.sinking>=26){SUB.g.visible=false}}}
{const _u=updateLife;updateLife=function(dt){_u(dt);try{updateSub32(dt)}catch(e){}}}
{const _sd=subDeckAt;subDeckAt=function(x,y){return SUB.sinking!=null?null:_sd(x,y)}}
function sinkSub32(){if(SUB.sinking!=null||!SUB.g)return;SUB.sinking=0;const i=SHIP_OBST.findIndex(o=>Math.abs(o.x-SUB.x)<0.1&&Math.abs(o.y-SUB.y)<0.1);if(i>=0)SHIP_OBST.splice(i,1);
  const k=POIS.findIndex(p=>p.kind==='sub');if(k>=0)POIS.splice(k,1);if(menuOpen)closeMenu();
  toast(tr('Ubåten sjunker','The submarine sinks'),tr('Skrovet spricker längs svetsfogen. Det bubblar och gurglar, och sakta glider hon ner mot botten med flaggan sist.','The hull splits along a weld. It bubbles and gurgles, and slowly she slides down to the bottom, the flag going last.'),'#c8161e')}
function sinkBoat32(v){if(v.sunk)return;if(P.veh===v){splashVeh29();return}v.sunk=true;v.sinkT=0;v.ridden=false}
{const _p=placeVeh;placeVeh=function(v){_p(v);if(v.sunk&&v.mesh){v.mesh.position.y=-v.sinkT*0.5;v.mesh.rotation.z=Math.min(0.5,v.sinkT*0.06)}}}
{const _ex=explode;explode=function(x,y,z,pow){_ex(x,y,z,pow);const R=5+4*pow;let n=0;
  for(const v of VEH){if(v.type!=='boat'||v.sunk||v.x>1e5)continue;if(Math.hypot(v.x-x,v.y-z)<R+(v.kind2==='cb90'?4:1.5)){sinkBoat32(v);n++}}
  if(SUB.g&&SUB.sinking==null){const dx=x-SUB.x,dy=z-SUB.y,c=Math.cos(SUB.a),s=Math.sin(SUB.a);const u=dx*c+dy*s,w=-dx*s+dy*c;if(Math.abs(u)<33+R*0.5&&Math.abs(w)<subR(Math.max(-30.9,Math.min(30.9,u)))+R)sinkSub32()}
  if(n&&!(P.veh&&P.veh.sunk))toast(tr('Sänkt','Sunk'),tr(n>1?`${n} båtar går till botten.`:'Båten får ett hål i botten och går långsamt ner.',n>1?`${n} boats go to the bottom.`:'The boat gets a hole in the bottom and slowly goes down.'),'#3fa8ff')}}

// ================= v33: interiors for the vehicles that had solid bodies =================
// clear cabin glass, and a hollow box cabin: walls with a band of panes and pillars, glazed or blank ends, a light ceiling
function cabGlass(){return vmat('cabGlass',()=>{const m=new THREE.MeshStandardMaterial({color:0x3a4a52,roughness:0.03,metalness:0.25,transparent:true,opacity:0.3,depthWrite:false,side:THREE.DoubleSide});m.userData.envK=1.4;return m})}
function cabCeil(){return vmat('cabCeil',()=>new THREE.MeshStandardMaterial({color:0xe4e0d6,roughness:0.85,side:THREE.DoubleSide}))}
function cabLight(){return vmat('cabLight',()=>new THREE.MeshStandardMaterial({color:0xfffbea,emissive:0xfff2d0,emissiveIntensity:0.9,roughness:0.4}))}
function hollowCab(st,o){const {x0,x1,y0,y1,z,w0,w1,m}=o;const zc=o.zc||0,t=o.t||0.06,L=x1-x0,cx=(x0+x1)/2,pm=o.pillar||m,gl=o.glass||cabGlass(),pw=o.pw||0.09;
  const band=(xa,xb,zz,ry,n)=>{// one wall run along x at zz: solid fillers outside [xa,xb], pillars and panes inside
    if(xa>x0+0.01)st.add(rbox(xa-x0,w1-w0,t,0.01,m,(x0+xa)/2,(w0+w1)/2,zz));if(xb<x1-0.01)st.add(rbox(x1-xb,w1-w0,t,0.01,m,(xb+x1)/2,(w0+w1)/2,zz));
    const s=(xb-xa)/n;for(let i=0;i<=n;i++)st.add(rbox(pw,w1-w0,t+0.01,0.01,pm,xa+i*s,(w0+w1)/2,zz));for(let i=0;i<n;i++)st.add(vplane(s-pw,w1-w0,gl,xa+(i+0.5)*s,(w0+w1)/2,zz,ry))};
  for(const sd of [1,-1]){const zz=zc+sd*(z-t/2);st.add(rbox(L,w0-y0,t,0.01,m,cx,(y0+w0)/2,zz));st.add(rbox(L,y1-w1,t,0.01,m,cx,(w1+y1)/2,zz));
    const r=(o.side&&o.side[sd>0?0:1])||[o.wx0==null?x0+0.25:o.wx0,o.wx1==null?x1-0.25:o.wx1,o.nx||4];if(r[2]>0)band(r[0],r[1],zz,sd>0?0:Math.PI,r[2]);else st.add(rbox(L,w1-w0,t,0.01,m,cx,(w0+w1)/2,zz))}
  if(o.doors){const zz=zc+(z-t/2);for(const [dx,dw,dt] of o.doors){const da=dx-dw/2,db=dx+dw/2,top=dt||w1;for(const c of st.children.slice()){if(!c.isMesh||Math.abs(c.position.z-zz)>0.05)continue;c.geometry.computeBoundingBox();const bb=c.geometry.boundingBox;
      const ax=c.position.x+bb.min.x,bx=c.position.x+bb.max.x,ay=c.position.y+bb.min.y,by=c.position.y+bb.max.y,dz=bb.max.z-bb.min.z;if(bx<=da||ax>=db||ay>=top)continue;st.remove(c);
      if(c.material===gl||c.material.transparent)continue;const add=(xa,xb,ya,yb)=>{if(xb-xa>0.02&&yb-ya>0.02)st.add(rbox(xb-xa,yb-ya,dz,0.005,c.material,(xa+xb)/2,(ya+yb)/2,c.position.z))};
      add(ax,Math.min(bx,da),ay,by);add(Math.max(ax,db),bx,ay,by);add(Math.max(ax,da),Math.min(bx,db),Math.max(ay,top),by)}}}
  for(const [xe,n] of [[x1-t/2,o.front||0],[x0+t/2,o.back||0]]){const W=2*z-2*t;st.add(rbox(t,w0-y0,W,0.01,m,xe,(y0+w0)/2,zc));st.add(rbox(t,y1-w1,W,0.01,m,xe,(w1+y1)/2,zc));
    if(n>0){const za=zc-z+t+0.12,zb=zc+z-t-0.12,s=(zb-za)/n;st.add(rbox(t,w1-w0,za-(zc-z+t),0.01,m,xe,(w0+w1)/2,(zc-z+t+za)/2));st.add(rbox(t,w1-w0,za-(zc-z+t),0.01,m,xe,(w0+w1)/2,(zb+zc+z-t)/2));
      for(let i=0;i<=n;i++)st.add(rbox(t+0.01,w1-w0,pw,0.01,pm,xe,(w0+w1)/2,za+i*s));for(let i=0;i<n;i++){const p=vplane(s-pw,w1-w0,gl,xe,(w0+w1)/2,za+(i+0.5)*s,Math.PI/2);st.add(p)}}
    else if(n===0)st.add(rbox(t,w1-w0,W,0.01,m,xe,(w0+w1)/2,zc))}
  const c=vplane(L-2*t,2*z-2*t,cabCeil(),cx,y1-0.02,zc,0);c.rotation.x=Math.PI/2;st.add(c);if(o.roof!==false)st.add(rbox(L+0.04,o.roofT||0.07,2*z+0.04,0.03,o.roofM||m,cx,y1+(o.roofT||0.07)/2,zc));
  if(o.floor)st.add(rbox(L-2*t,0.03,2*z-2*t,0.01,o.floor,cx,y0+0.015,zc))}
function wheelAt(st,x,y,z,r,m,tilt){const g=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(r,r*0.11,6,22),m);g.add(t);for(let i=0;i<3;i++){const s=rbox(r*1.9,r*0.12,r*0.08,0.005,m,0,0,0);s.rotation.z=i*Math.PI/3;g.add(s)}
  g.rotation.order='ZYX';g.rotation.set(0,Math.PI/2,tilt||0);g.position.set(x,y,z);st.add(g);return g}
function chairAt(st,x,y,z,m,face,w){w=w||0.46;st.add(rbox(0.46,0.09,w,0.04,m,x,y,z));const b=rbox(0.09,0.52,w,0.04,m,x-face*0.21,y+0.3,z);b.rotation.z=face*0.12;st.add(b)}
function screenM(c){return vmat('scr'+c,()=>new THREE.MeshStandardMaterial({color:0x101214,emissive:c,emissiveIntensity:0.7,roughness:0.3}))}

// ---- the SL bus: a low floor, rows of patterned seats facing forward, yellow poles and rails, light strips, the driver's cab ----
function busInterior(st){const fab=vmat('busFab',()=>new THREE.MeshStandardMaterial({roughness:0.95,map:vtex('busFab',64,64,(x,w,h)=>{x.fillStyle='#22366a';x.fillRect(0,0,w,h);for(let i=0;i<110;i++){x.fillStyle=['#c83a2a','#e8b818','#3a8ac8','#f2f0ea'][i%4];x.fillRect((i*23)%w,(i*41+(i>>2))%h,3,2)}},{rep:true})}));
  const yel=vmat('busPole',()=>new THREE.MeshStandardMaterial({color:0xe8b818,roughness:0.35,metalness:0.3})),blk=VM.blackP(),grey=vmat('busInGrey',()=>new THREE.MeshStandardMaterial({color:0x8a8a86,roughness:0.8})),floor=vmat('busFloor',()=>new THREE.MeshStandardMaterial({color:0x4e4b46,roughness:0.95}));
  st.add(rbox(11.6,0.06,2.36,0.02,floor,0,0.78,0));for(const [px,pz] of [[3.9,0.86],[3.9,-0.86],[-2.3,0.86],[-2.3,-0.86]])st.add(rbox(1.25,0.32,0.56,0.1,grey,px,0.96,pz));
  const seat=(x,z)=>{chairAt(st,x,1.24,z,fab,1,0.42);st.add(rbox(0.05,0.44,0.05,0.02,blk,x,1.0,z))};
  for(let x=-4.9;x<=3.3;x+=0.82)for(const z of [-0.95,-0.5,0.5,0.95]){if(z>0&&x>-0.5&&x<1.3)continue;seat(x,z)}
  for(const z of [-0.95,-0.5,0,0.5,0.95])chairAt(st,-5.55,1.34,z,fab,1,0.42);st.add(rbox(0.5,0.4,2.36,0.04,grey,-5.55,1.0,0));
  for(const x of [-3.4,-0.5,1.35,3.7])for(const z of [-0.26,0.26])st.add(vcyl(0.02,0.02,1.98,yel,6).translateX(x).translateY(1.79).translateZ(z));
  for(const z of [-0.26,0.26])st.add(vtube([[-5.3,2.55,z],[4.55,2.55,z]],0.018,yel,4,6));
  for(const z of [-0.72,0.72])st.add(rbox(9.6,0.03,0.16,0.01,cabLight(),-0.4,2.765,z));
  // the driver's cab on the left, behind the windscreen
  chairAt(st,5.0,1.25,-0.68,vmat('busDrv',()=>new THREE.MeshStandardMaterial({color:0x202224,roughness:0.7})),1,0.5);st.add(rbox(0.55,0.5,2.3,0.06,blk,5.62,1.12,0));
  wheelAt(st,5.32,1.62,-0.68,0.24,blk,-0.55);st.add(rbox(0.04,1.05,0.7,0.01,grey,4.66,1.32,-0.82));st.add(rbox(0.28,0.3,0.3,0.03,grey,5.25,1.45,-0.1));
  st.add(vplane(0.22,0.12,screenM(0x40ff60),5.36,1.62,-0.1,Math.PI/2))}
// ---- the Waxholm boat's saloon: carpet, tables by the windows with green velvet benches, a café counter aft, lamps; the wheelhouse above ----
function waxInterior(st,dY,sw){const vel=vmat('waxVel',()=>new THREE.MeshStandardMaterial({color:0x2c5a40,roughness:0.92})),teak=BM.teak(),carpet=vmat('waxCarpet',()=>new THREE.MeshStandardMaterial({roughness:0.98,map:vtex('waxCarpet',64,64,(x,w,h)=>{x.fillStyle='#6a2a2a';x.fillRect(0,0,w,h);x.fillStyle='#8a3c30';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)x.fillRect(i*8+2,j*8+2,4,4)},{rep:true})}));
  st.add(rbox(18.8,0.03,2*sw-0.14,0.01,carpet,-1.6,dY+0.03,0));
  for(let x=-9.6;x<=6.4;x+=2.1)for(const sd of [1,-1]){const z=sd*(sw-0.6);st.add(rbox(0.72,0.05,0.9,0.02,teak,x,dY+0.74,z));st.add(vcyl(0.04,0.06,0.7,VM.alu(),8).translateX(x).translateY(dY+0.37).translateZ(z));
    for(const f of [1,-1]){st.add(rbox(0.44,0.12,1.0,0.04,vel,x-f*0.66,dY+0.46,z));const b=rbox(0.1,0.6,1.0,0.04,vel,x-f*0.88,dY+0.82,z);st.add(b)}}
  st.add(rbox(0.6,1.0,3.0,0.04,teak,-10.35,dY+0.52,0));st.add(vcyl(0.16,0.16,0.42,VM.chrome(),12).translateX(-10.35).translateY(dY+1.23).translateZ(0.7));
  for(let x=-9.6;x<=6.4;x+=2.1)E2(st,0.14,0.05,0.14,cabLight(),x,dY+2.03,0,10);
  // wheelhouse: a dark wooden console under the front windows, the spoked wheel, the skipper's chair, a chart table
  const wood=vmat('waxDkWood',()=>new THREE.MeshStandardMaterial({color:0x4a2e1c,roughness:0.6})),y0=dY+2.2;st.add(rbox(4.0,0.03,4.2,0.01,BM.planks(),4.4,y0+0.02,0));
  st.add(rbox(0.55,0.95,3.9,0.04,wood,6.65,y0+0.5,0));for(const z of [-0.9,0.9])st.add(vplane(0.3,0.2,screenM(z<0?0x30ff60:0xffb030),6.37,y0+0.85,z,-Math.PI/2));
  wheelAt(st,6.15,y0+1.1,0,0.42,wood,-0.25);chairAt(st,5.45,y0+0.62,0,vmat('waxLeather',()=>new THREE.MeshStandardMaterial({color:0x3a2418,roughness:0.6})),1,0.55);
  st.add(rbox(0.8,0.06,1.0,0.02,wood,2.8,y0+0.95,1.4));st.add(rbox(0.7,0.01,0.9,0.005,vmat('chart',()=>new THREE.MeshStandardMaterial({color:0xd8e4d0,roughness:0.9})),2.8,y0+0.99,1.4))}
// ---- the road ferry's wheelhouse: a console at each end (she runs both ways), a chair in the middle ----
function ferryInterior(st,zc){const grey=vmat('fyCon',()=>new THREE.MeshStandardMaterial({color:0x4a4e52,roughness:0.6})),y0=5.9;st.add(rbox(6.8,0.03,3.6,0.01,vmat('fyFloorIn',()=>new THREE.MeshStandardMaterial({color:0x5a6066,roughness:0.9})),0,y0+0.02,zc));
  for(const s of [1,-1]){st.add(rbox(0.6,0.95,3.0,0.04,grey,s*3.05,y0+0.5,zc));for(const dz of [-0.7,0,0.7])st.add(vplane(0.32,0.2,screenM(dz?0x30ff60:0x40a0ff),s*2.74,y0+0.82,zc+dz,s>0?-Math.PI/2:Math.PI/2));
    for(const dz of [-0.25,0.25]){const l=vcyl(0.02,0.02,0.3,VM.chrome(),6);l.position.set(s*2.85,y0+1.1,zc+dz);l.rotation.z=s*0.4;st.add(l)}}
  chairAt(st,0,y0+0.6,zc,vmat('fyChair',()=>new THREE.MeshStandardMaterial({color:0x1e2a3a,roughness:0.7})),1,0.5)}
// ---- the Stridsbåt 90: seen through the glass band, the crew seats and the consoles with their screens ----
function cb90Interior(st){const dk=vmat('cbIn',()=>new THREE.MeshStandardMaterial({color:0x2a3034,roughness:0.6})),seatM=vmat('cbSeat',()=>new THREE.MeshStandardMaterial({color:0x1a1c1e,roughness:0.8}));
  st.add(rbox(0.5,0.22,2.4,0.04,dk,0.05,2.26,0));for(const z of [-0.8,-0.25,0.3,0.85])st.add(vplane(0.3,0.16,screenM(z<0?0x30ff60:0xffa020),-0.21,2.38,z,-Math.PI/2));
  wheelAt(st,-0.35,2.42,-0.55,0.17,dk,-0.6);for(const x of [-0.85,-2.0])for(const z of [-0.6,0,0.6]){st.add(rbox(0.12,0.5,0.46,0.04,seatM,x,2.4,z));E2(st,0.08,0.1,0.18,seatM,x,2.72,z,8)}
  for(const z of [-1.1,1.1])st.add(rbox(1.6,0.2,0.3,0.03,dk,-2.7,2.25,z))}

// window glass you look into: the ray from the eye is followed into the cabin box behind it, and the floor,
// the bunks or sofas along the sides, the panelled walls and the ceiling are drawn where it lands
function roomGlass(key,min,max,pal){return vmat('room:'+key,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.06,metalness:0.35});m.userData.envK=1.2;
  m.onBeforeCompile=sh=>{sh.uniforms.rMin={value:new THREE.Vector3(...min)};sh.uniforms.rMax={value:new THREE.Vector3(...max)};
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;varying vec3 vOC;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vOC=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform vec3 rMin;uniform vec3 rMax;varying vec3 vOP;varying vec3 vOC;
vec3 roomCol(){vec3 d=normalize(vOP-vOC);vec3 p=clamp(vOP,rMin+0.001,rMax-0.001);vec3 tb=(mix(rMin,rMax,step(0.,d))-p)/d;float t=min(tb.x,min(tb.y,tb.z));vec3 h=p+d*t;vec3 sz=rMax-rMin;vec3 q=(h-rMin)/sz;
 vec3 wood=vec3(${pal.wood});vec3 cush=vec3(${pal.cush});vec3 ceil=vec3(0.75,0.72,0.66);vec3 c;
 if(t==tb.y&&d.y<0.){c=wood*(0.75+0.25*step(0.5,fract(h.z*6.)));}
 else if(t==tb.y){vec2 lc=h.xz-vec2(mix(rMin.x,rMax.x,0.5),mix(rMin.z,rMax.z,0.5));c=ceil+vec3(1.,0.9,0.7)*exp(-dot(lc,lc)*6.)*1.5;}
 else{float bunk=step(q.y,0.42)*step(0.12,q.y);c=mix(wood*(0.85+0.15*step(0.5,fract(h.x*3.))),cush,bunk);c=mix(c,cush*0.7,step(q.y,0.44)*step(0.4,q.y));if(t==tb.x)c=mix(c,wood*0.6,step(0.3,abs(q.z-0.5))*0.5);
  if(t==tb.z){float wb=step(${pal.win||'vec2(0.7,0.9)'}.x,q.y)*step(q.y,${pal.win||'vec2(0.7,0.9)'}.y)*step(0.12,q.x)*step(q.x,0.88)*step(0.06,abs(fract(h.x*0.8)-0.5));c=mix(c,vec3(0.62,0.72,0.82)*1.5,wb);}}
 return c*(0.55+0.45*q.y);}`).replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=roomCol()*0.9;')};
  m.customProgramCacheKey=()=>'room:'+key;return m})}

// ---------- v33: T speeds up time anywhere (on a ride or by a ferry it still runs the whole trip faster) ----------
{const _up=update;update=function(dt){_up(dt);if(keys.ff&&!(S.ride||nearFerry())){S.time+=dt*11/6;normDay();S.ff=true}}}

// ---------- v33: cats leap clear when you shoot at them, and now and then a cat goes for you ----------
// every cat (the roaming one and the ten at the mint house) can be in a leap or an attack; while it is, this code moves it
const CATX={g:14};
function catHiss(big){if(!AC)return;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=big?3800:5200;f.Q.value=0.8;const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(big?0.35:0.22,t+0.05);g.gain.exponentialRampToValueAtTime(0.0001,t+(big?0.9:0.5));s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*0.5);s.stop(t+1);
  if(big){const o=AC.createOscillator(),og=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(520,t+0.1);o.frequency.exponentialRampToValueAtTime(310,t+0.7);og.gain.setValueAtTime(0.0001,t+0.1);og.gain.exponentialRampToValueAtTime(0.09,t+0.2);og.gain.exponentialRampToValueAtTime(0.0001,t+0.8);const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;o.connect(lp);lp.connect(og);og.connect(master);o.start(t+0.1);o.stop(t+0.85)}}
function catLeap(c,dir){// c: {x,y,a,m}; dir: the way the shot came, the cat goes off to one side
  const side=Math.random()<0.5?1:-1,a=Math.atan2(dir[1],dir[0])+side*(1.1+Math.random()*0.5);c.fx={k:'leap',vx:Math.cos(a)*6.5,vy:Math.sin(a)*6.5,h:0,vh:4.2+Math.random()*1.2,t:0};c.a=a;catHiss(false)}
function catPounce(c){const dx=P.x-c.x,dy=P.y-c.y,d=Math.hypot(dx,dy)||1;c.fx={k:'pounce',vx:dx/d*Math.max(3,d*2),vy:dy/d*Math.max(3,d*2),h:0,vh:3.4,t:0};c.a=Math.atan2(dy,dx);catHiss(true)}
// one step of a leaping or attacking cat; returns true while it is still busy
function catFx(c,dt){const f=c.fx;if(!f)return false;f.t+=dt;
  if(f.k==='leap'||f.k==='pounce'){f.vh-=CATX.g*dt;f.h=Math.max(0,f.h+f.vh*dt);const nx=c.x+f.vx*dt,ny=c.y+f.vy*dt;if(!buildingAt(nx,ny,0.3)&&groundAt(nx,ny)>0.1){c.x=nx;c.y=ny}
    if(f.k==='pounce'&&Math.hypot(P.x-c.x,P.y-c.y)<0.7&&P.mode==='foot'){c.fx={k:'cling',t:0,h:0.25,off:Math.random()*TAU};catScratch();return true}
    if(f.h<=0&&f.vh<0){c.fx=null;return false}return true}
  if(f.k==='cling'){if(P.mode!=='foot'||f.t>2.2){c.fx={k:'leap',vx:Math.cos(c.a+Math.PI)*5,vy:Math.sin(c.a+Math.PI)*5,h:0.3,vh:3,t:0};c.a+=Math.PI;c.fled=true;return true}
    const a=P.a+f.off;c.x=P.x+Math.cos(a)*0.32;c.y=P.y+Math.sin(a)*0.32;c.a=Math.atan2(P.y-c.y,P.x-c.x);f.h=0.25+Math.sin(f.t*22)*0.04;P.spd*=Math.max(0,1-dt*6);shake=Math.max(shake,0.12);
    if(Math.random()<dt*4)catHiss(false);return true}
  return false}
function catScratch(){catHiss(true);shake=Math.max(shake,0.5);if(karl)karl.userData.cough=0.6;
  const L=[['Katten flyger på dig och hugger klorna i benet. Det svider som fan.','The cat flies at you and sinks its claws into your leg. It stings like hell.'],['Fräsande päls runt anklarna. Den biter dig i vaden!','Hissing fur round your ankles. It bites your calf!'],['En katt i ansiktet hade varit värre. Men inte mycket.','A cat in the face would have been worse. But not by much.']];
  const l=L[Math.floor(Math.random()*L.length)];toast(tr('Kattattack','Cat attack'),tr(l[0],l[1]),'#ff8040');setTimeout(()=>vox('go_to_hell_you_cat_bastard',{cd:'catatk',cdT:20}),1200)}
function catFxPose(c,m){const f=c.fx;if(!f||!m)return;m.position.y+=f.h||0;const U=m.userData;if(U&&U.body){const air=f.k!=='cling'&&f.h>0.02;U.body.rotation.z=air?(f.vh>0?0.35:-0.3):f.k==='cling'?0.9:U.body.rotation.z;if(U.legs)for(let i=0;i<U.legs.length;i++)U.legs[i].rotation.z=air?(i<2?-0.9:0.9):f.k==='cling'?(i<2?-1.2:0.4):U.legs[i].rotation.z}}
// the roaming cat: an attack now and then once it has sat down in front of you
{const _uc=updateCat;updateCat=function(dt){if(CAT.m&&CAT.fx){if(catFx(CAT,dt)){const h=surfAt(CAT.x,CAT.y,P.h+2);CAT.m.position.set(CAT.x,h,CAT.y);CAT.m.rotation.y=-CAT.a;catFxPose(CAT,CAT.m);return}CAT.st='run';CAT.t=0}
  const was=CAT.st;_uc(dt);if(!CAT.m)return;if(CAT.st==='sit'&&was!=='sit')CAT.mean=Math.random()<0.45;
  if(CAT.st==='sit'&&CAT.mean&&CAT.t>2.4&&P.mode==='foot'&&!menuOpen){CAT.mean=false;catPounce(CAT)}}}
// the mint house cats: one in six that looks at you up close decides you are the enemy
{const _um=updateMintCats;updateMintCats=function(dt){const keep=MINT.cats.filter(c=>c.fx).map(c=>[c,c.x,c.y,c.a]);const looked=new Set(MINT.cats.filter(c=>c.st==='look'));_um(dt);
  for(const [c,x,y,a] of keep){c.x=x;c.y=y;c.a=a;if(!catFx(c,dt)){c.run=1;c.t=3;c.st='walk'}c.m.position.set(c.x,groundAt(c.x,c.y),c.y);c.m.rotation.y=-c.a;catFxPose(c,c.m)}
  for(const c of MINT.cats)if(c.st==='look'&&!looked.has(c)&&!c.fx&&Math.random()<0.17&&P.mode==='foot')catPounce(c)}}
// a shot at (or near) a cat: it is gone sideways before the bullet gets there
function catsDodge(){if(typeof muzzle0!=='function')return;const o=muzzle0(),d=aimDir();const L=Math.hypot(d[0],d[2])||1,dir=[d[0]/L,d[2]/L];
  const test=(c,m)=>{if(!m||!m.visible||c.fx&&c.fx.k!=='cling')return;const vx=c.x-o[0],vz=c.y-o[2],t=vx*dir[0]+vz*dir[1];if(t<0||t>120)return;const off=Math.abs(vx*dir[1]-vz*dir[0]);if(off<1.4+t*0.05){if(c.fx&&c.fx.k==='cling')c.fx=null;catLeap(c,dir);if(c===CAT)CAT.st='run'}};
  if(CAT.m)test(CAT,CAT.m);for(const c of MINT.cats)test(c,c.m)}
{const _fr=fireRifle;fireRifle=function(){const ok=RIFLE.cool<=0&&S.ammo>0;if(ok)try{catsDodge()}catch(e){}return _fr.apply(this,arguments)}}

// ---------- v33b: cars get their inside skin: the body shell seen from within is upholstered (door cards, a light headliner above the
// window line), the underbody becomes carpet, and a carpeted floor runs from the footwells to the boot ----------
function carInside(g,model,v){const body=g.children.find(o=>o.isMesh&&Array.isArray(o.material)&&o.material.length===4);if(!body)return;const sh=carShape(model),P=sh.P;
  const cols=[0x2a2c30,0x4a3e2e,0x26304a,0x4a3028,0x3a3a3c];const icol=cols[(Math.abs(Math.floor((v?v.x*3.1+v.y*1.7:0)))|0)%cols.length];
  const key=model+':'+icol;const trim=vmat('ctrim:'+key,()=>{const m=new THREE.MeshStandardMaterial({color:icol,roughness:0.92,side:THREE.BackSide});
    m.onBeforeCompile=s=>{s.uniforms.uBelt={value:P.belt};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vYo;').replace('#include <begin_vertex>','#include <begin_vertex>\nvYo=position.y;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uBelt;varying float vYo;').replace('#include <color_fragment>','#include <color_fragment>\nfloat hl=smoothstep(uBelt+0.02,uBelt+0.06,vYo);diffuseColor.rgb=mix(diffuseColor.rgb*(0.8+0.2*step(0.5,fract(vYo*14.))),vec3(0.42,0.4,0.36),hl);')};
    m.customProgramCacheKey=()=>'ctrim:'+P.belt;return m});
  const carpet=vmat('ccarpet',()=>new THREE.MeshStandardMaterial({color:0x1e1d1c,roughness:1,side:THREE.DoubleSide})),hide=vmat('chide',()=>new THREE.MeshBasicMaterial({visible:false}));
  const inner=new THREE.Mesh(body.geometry,[trim,hide,trim,carpet]);inner.position.copy(body.position);inner.rotation.copy(body.rotation);inner.scale.copy(body.scale);inner.receiveShadow=true;g.add(inner);
  const x0=-sh.hl+0.25,x1=P.ws-0.15;const fl=rbox(x1-x0,0.04,P.W-0.24,0.02,carpet,(x0+x1)/2,0.34,0);fl.receiveShadow=true;g.add(fl);
  // the transmission tunnel and a parcel of door pulls, so the floor is not a bare plate
  g.add(rbox(Math.max(0.4,x1-sh.bp+0.2),0.12,0.24,0.04,carpet,(x1+sh.bp-0.2)/2,0.4,0))}
{const _mc=makeCarMesh;makeCarMesh=function(model,col,v){const g=_mc(model,col,v);try{carInside(g,model,v)}catch(e){console.warn('car inside',e)}return g}}

// ================= v36: crashes with real momentum, and flying over houses =================
// roofs carry you once you are above them (a car flying off a crest can land on a flat roof, the helicopter can set down on one)
// the height of the roof itself at a point: ridge, slopes, hips, flat roofs and their parapets, as e_build lays them out
function roofAt(b,x,y){const top=b.top!=null?b.top:bldTop(b);let rf=b._rf;if(rf===undefined){rf=b._rf=null;try{const s=styleOf(b);const o=obbOf(b.pts,b.n);const rectish=o&&b.area/o.a>0.88;let R=null;if(s.pitch>0&&o)R=rectish?[{u0:o.u0,u1:o.u1,v0:o.v0,v1:o.v1}]:rectsOf(b,o);
    if(R){rf=b._rf={o,s,rects:R.filter(q=>Math.min(q.u1-q.u0,q.v1-q.v0)>=1.6)}}else rf=b._rf={flat:true,par:s.kind==='big'||s.kind==='apt'?0.5:0.25}}catch(e){rf=b._rf=null}}
  if(!rf)return top;if(rf.flat)return top;const o=rf.o,u=x*o.ux+y*o.uy,v=-x*o.uy+y*o.ux;let best=top-0.05;
  for(const q of rf.rects){if(u<q.u0-0.3||u>q.u1+0.3||v<q.v0-0.3||v>q.v1+0.3)continue;const alongU=(q.u1-q.u0)>=(q.v1-q.v0);const a=alongU?u:v,c=alongU?v:u,a0=alongU?q.u0:q.v0,a1=alongU?q.u1:q.v1,c0=alongU?q.v0:q.u0,c1=alongU?q.v1:q.u1;
    const half=(c1-c0)/2,cm=(c0+c1)/2;let pitch=rf.s.pitch;if(half*Math.tan(pitch*Math.PI/180)>6)pitch=Math.atan(6/half)*180/Math.PI;const tp=Math.tan(pitch*Math.PI/180);let d=half-Math.abs(c-cm);
    if(rf.s.roof==='hip'&&(a1-a0)>(c1-c0)*0.8)d=Math.min(d,a-a0,a1-a);let h=top+Math.max(0,d)*tp;if(rf.s.roof==='gambrel'){const ki=half*0.3,kY=top+ki*Math.tan(62*Math.PI/180),uT=Math.tan(Math.min(rf.s.pitch,32)*Math.PI/180);h=d<ki?top+Math.max(0,d)*Math.tan(62*Math.PI/180):kY+(d-ki)*uT}best=Math.max(best,h)}
  return best}
// roofs carry you once you are above them: land a helicopter on one, walk about on it, or drop onto it from above
{const _sa=surfAt;surfAt=function(x,y,curH){const h=_sa(x,y,curH);if(curH==null||curH<h+1.6)return h;const b=buildingAt(x,y,0);if(b){const t=roofAt(b,x,y);if(curH>=t-0.5)return Math.max(h,t)}return h}}
// masses in kg (with the rider), used for momentum in collisions
function vehMass(v){if(!v)return 80;if(v.big)return 11000;if(v.kind2==='heli')return 1400;if(v.kind2==='quad')return 330;if(v.type==='car')return v.model==='Porsche Boxster'?1350:1300;if(v.type==='mc')return 290;if(v.type==='moped')return 170;if(v.type==='bike')return 95;if(v.type==='skate')return 82;if(v.type==='boat')return v.kind2==='cb90'?20000:900;return 1000}
const VP33={slip:0,w:0,dt:1/60,moving:new Set()};
{const _s=step;step=function(dt){VP33.dt=dt;if(!P.veh){VP33.slip=0;VP33.w=0}_s(dt);updateKnocked(dt)}}
// nearest point on a building outline, for the wall's normal
function wallNormal(b,x,y){let bd=1e9,qx=x,qy=y;for(let i=0;i<b.n;i++){const j=(i+1)%b.n;const ax=b.pts[2*i],ay=b.pts[2*i+1],bx=b.pts[2*j],by=b.pts[2*j+1];const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/L));const px=ax+dx*t,py=ay+dy*t,d=Math.hypot(x-px,y-py);if(d<bd){bd=d;qx=px;qy=py}}
  let nx=x-qx,ny=y-qy,l=Math.hypot(nx,ny);if(l<1e-4){nx=-Math.cos(P.a);ny=-Math.sin(P.a);l=1}return [nx/l,ny/l,qx,qy]}
function metalCrunch(sev){if(!AC)return;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=380+sev*20;f.Q.value=1.4;const g=AC.createGain();const a=Math.min(0.7,0.12+sev*0.035);g.gain.setValueAtTime(a,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.35+sev*0.04);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+1.2);
  if(sev>9){const s2=AC.createBufferSource();s2.buffer=noiseBuf;const f2=AC.createBiquadFilter();f2.type='highpass';f2.frequency.value=5200;const g2=AC.createGain();g2.gain.setValueAtTime(0.18,t+0.05);g2.gain.exponentialRampToValueAtTime(0.001,t+0.9);s2.connect(f2);f2.connect(g2);g2.connect(master);s2.start(t+0.05,Math.random());s2.stop(t+1)}}
// an impact: the contact normal n points from the obstacle to us. Impulse along n with a little restitution (cars crumple),
// Coulomb friction along the wall, and the off-centre hit sets the car spinning (I = m(L²+W²)/12)
function impact33(why,nx,ny,r,m){const v=P.veh,ca=Math.cos(P.a),sa=Math.sin(P.a),rx=-sa,ry=ca;const V=[ca*P.spd+rx*VP33.slip,sa*P.spd+ry*VP33.slip];const m1=vehMass(v);let n,m2=Infinity,o=null;
  const big=v&&v.big,car=v&&v.type==='car',HL=big?5.9:car?2.2:0.95,HW=big?1.25:car?0.87:0.35,sg=Math.sign(P.spd)||1;
  if(why==='bld'){const b=buildingAt(nx+ca*HL*sg,ny+sa*HL*sg,0.9)||buildingAt(nx,ny,r+0.3)||buildingAt(P.x+ca*HL*sg,P.y+sa*HL*sg,1.2);if(!b){P.spd*=-0.2;return}const w=wallNormal(b,P.x,P.y);n=[w[0],w[1]]}
  else{let bd=1e9;for(const q of vNear(nx,ny,6)){if(q===v)continue;const d=Math.hypot(q.x-nx,q.y-ny);if(d<bd){bd=d;o=q}}if(!o){P.spd*=-0.2;return}let dx=P.x-o.x,dy=P.y-o.y,l=Math.hypot(dx,dy)||1;n=[dx/l,dy/l];m2=vehMass(o)}
  // the contact is the corner of the car that reaches furthest into the obstacle (the middle of the bumper when it hits square on)
  const fx=ca*HL*sg,fy=sa*HL*sg;const dl=(-rx*n[0]-ry*n[1])*HW;const k=Math.abs(dl)<0.25*HW?0:Math.sign(dl);const cr=[fx-rx*HW*k*-1,fy-ry*HW*k*-1];
  const I=m1*((2*HL)**2+(2*HW)**2)/12;const w0=VP33.w;const vc=[V[0]-w0*cr[1],V[1]+w0*cr[0]];
  const vn=vc[0]*n[0]+vc[1]*n[1];if(vn>=-0.2){P.spd*=0.5;return}
  const t=[-n[1],n[0]],vt=vc[0]*t[0]+vc[1]*t[1];const rn=cr[0]*n[1]-cr[1]*n[0],rt=cr[0]*t[1]-cr[1]*t[0];const im2=isFinite(m2)?1/m2:0;
  const e=0.15,mu=0.4;const J=-(1+e)*vn/(1/m1+im2+rn*rn/I);const Jt=clamp(-vt/(1/m1+im2+rt*rt/I),-mu*J,mu*J);
  const dv=[(J*n[0]+Jt*t[0])/m1,(J*n[1]+Jt*t[1])/m1];const V1=[V[0]+dv[0],V[1]+dv[1]];
  VP33.w=clamp(w0+(rn*J+rt*Jt)/I,-3,3);
  const sev=Math.hypot(dv[0],dv[1]);const pre=Math.hypot(V[0],V[1]);
  P.spd=V1[0]*ca+V1[1]*sa;VP33.slip=V1[0]*rx+V1[1]*ry;
  if(o){const dv2=[-(J*n[0]+Jt*t[0])/m2,-(J*n[1]+Jt*t[1])/m2];knock(o,dv2,(Math.random()-0.5)*Math.hypot(dv2[0],dv2[1])*0.35)}
  // what it does to car and driver
  shake=Math.max(shake,Math.min(1.3,0.15+sev/11));metalCrunch(sev);S.crashCd=0.4;
  const hx=P.x+cr[0],hy=P.y+cr[1],hh=P.h+0.6;if(sev>3)debris(hx,hh,hy,v&&v.col!=null?v.col:0x888888,Math.round(4+sev*1.5),Math.min(6,1+sev*0.3),2+sev*0.2);if(sev>9)debris(hx,hh+0.3,hy,0xd8e8f0,Math.round(sev*1.5),3,3);
  if(v){v.dmg=(v.dmg||0)+Math.max(0,sev-4)**2*0.6;if(v.dmg>300&&!v.wreck&&v.type!=='bike'&&v.type!=='skate'){v.wreck=true;v.fuel=0;toast(tr('Kvaddad','Written off'),tr('Kylaren ångar, motorn tystnar. Den här kommer ingenstans mer.','The radiator steams and the engine dies. This one is going nowhere any more.'),'#ff4a3a')}}
  const two=m==='mc'||m==='moped'||m==='bike'||m==='skate'||(v&&v.kind2==='quad');
  if(two&&sev>4.5){throwRider(v,pre,V);return}
  if(sev>13&&m==='car')toast(tr('Krock','Crash'),tr(sev>20?'Ratten lämnar ett märke i pannan. Bältet? Det är 1994.':'Det smäller. Huvudet slår i nackstödet och allt i bilen hamnar på golvet.',sev>20?'The steering wheel leaves a mark on your forehead. Seatbelt? It is 1994.':'Bang. Your head hits the headrest and everything in the car ends up on the floor.'),'#ff8040')
  else if(sev>6)toast(tr('Pang','Crunch'),tr('Plåt mot '+(o?'plåt':'vägg')+'.','Metal against '+(o?'metal':'wall')+'.'),'#ffb060')}
// the rider keeps going when the machine stops: off over the bars, a flight, a roll on the ground
function throwRider(v,pre,V){const dir=Math.atan2(V[1],V[0]);leaveVehicle(true);knock(v,[V[0]*0.15,V[1]*0.15],(Math.random()-0.5)*3);v.fallen=true;
  P.mode='foot';P.a=dir;P.spd=pre*0.55;P.vy=2.2+pre*0.12;P.h+=0.6;S.flung=2.4;S.flungV=null;S.flungRot=0;S.flungWall=0;shake=Math.max(shake,0.9);setRadioText();
  toast(tr('Över styret','Over the handlebars'),tr('Maskinen stannar. Du gör det inte.','The machine stops. You do not.'),'#ff8040')}
// a vehicle that has been hit slides and spins until the tyres (about 0.8 g) stop it; it stops dead against a wall
function knock(o,dv,w){if(o===P.veh)return;o.cv=o.cv||{vx:0,vy:0,w:0};o.cv.vx+=dv[0];o.cv.vy+=dv[1];o.cv.w+=w;VP33.moving.add(o)}
function updateKnocked(dt){for(const o of VP33.moving){const c=o.cv;const sp=Math.hypot(c.vx,c.vy);if((sp<0.05&&Math.abs(c.w)<0.05)||o===P.veh){VP33.moving.delete(o);o.cv=null;continue}
    const g=o.type==='boat'?1.2:o.fallH!=null?0.3:7.5,dec=Math.min(sp,g*dt);if(sp>0){c.vx-=c.vx/sp*dec;c.vy-=c.vy/sp*dec}c.w*=Math.exp(-3*dt);
    const nx=o.x+c.vx*dt,ny=o.y+c.vy*dt;const b=buildingAt(nx,ny,o.type==='car'?1.0:0.4);if(b||(o.type!=='boat'&&groundAt(nx,ny)<-0.6)){c.vx*=-0.15;c.vy*=-0.15}else{vRemove(o);o.x=nx;o.y=ny;vAdd(o)}o.a+=c.w*dt;if(o.mesh)placeVeh(o)}}
// a bike or motorbike that threw its rider lies on its side until someone picks it up
{const _p=placeVeh;placeVeh=function(v){_p(v);if(v.fallen&&v.mesh&&!v.ridden){v.mesh.rotation.order='YXZ';v.mesh.rotation.set(1.35,-v.a,0);v.mesh.position.y=v.h+0.15}if(v.ridden)v.fallen=false}}
// slides and spin after an impact, and the land-vehicle move that catches the hit before the old bump-and-reverse does
{const _mt=moveTry;moveTry=function(d,r,m){if(!P.veh||m==='foot'||m==='swim'||m==='boat'||m==='heli')return _mt(d,r,m);const dt=VP33.dt;
  if(VP33.w){P.a+=VP33.w*dt;VP33.w*=Math.exp(-3.5*dt);if(Math.abs(VP33.w)<0.04)VP33.w=0}
  if(VP33.slip){const sx=-Math.sin(P.a)*VP33.slip*dt,sy=Math.cos(P.a)*VP33.slip*dt;const why=canMove(P.x+sx,P.y+sy,r,m,0.01);if(!why){P.x+=sx;P.y+=sy}else if(why==='bld'||why==='veh'){if(Math.abs(VP33.slip)>2.5){const keep=P.spd;P.spd=0;impact33(why,P.x+sx,P.y+sy,r,m);if(!P.veh)return;P.spd+=keep}else VP33.slip=0}
    const dec=(VP33.hb?2.2:6.5)*dt;VP33.slip=Math.abs(VP33.slip)<dec?0:VP33.slip-Math.sign(VP33.slip)*dec}
  if(d!==0){const nx=P.x+Math.cos(P.a)*d,ny=P.y+Math.sin(P.a)*d;const why=canMove(nx,ny,r,m,d);if((why==='bld'||why==='veh')&&Math.abs(P.spd)>1.5){impact33(why,nx,ny,r,m);if(P.veh)settle(m,0);return}}
  return _mt(d,r,m)}}
// a written-off car smokes from under the bonnet
{const _u=updateLife;updateLife=function(dt){_u(dt);for(const v of [P.veh,...VP33.moving])if(v&&v.wreck&&v.mesh&&Math.random()<dt*5){const a=v.a;puff(v.x+Math.cos(a)*1.6,(v.h||0)+1.0,v.y+Math.sin(a)*1.6,0xcfcac2,1,0.3,0.9)}}}
// thrown off a two-wheeler: no control while flying, a slide and a roll on landing (about 0.7 g), lie still a moment, then get up
{const _s=step;step=function(dt){if(!(S.flung>0)||P.mode!=='foot'||P.veh){S.flung=0;return _s(dt)}
  S.flung-=dt;const air=P.h>surfAt(P.x,P.y,P.h)+0.12;if(!air)S.flungV=Math.max(0,(S.flungV??P.spd)-7*dt);else S.flungV=S.flungV??P.spd;S.flungAir=air;
  const k={up:keys.up,down:keys.down,left:keys.left,right:keys.right,shift:keys.shift};keys.up=keys.down=keys.left=keys.right=keys.shift=false;try{_s(dt)}finally{Object.assign(keys,k)}
  if(S.flung<=0){S.flung=0;S.flungV=null;P.spd=0}}}
{const _mt=moveTry;moveTry=function(d,r,m){if(S.flung>0&&m==='foot'&&S.flungV!=null){P.spd=S.flungV;d=P.spd*VP33.dt;const x0=P.x,y0=P.y;const res=_mt(d,r,m);if(Math.hypot(P.x-x0,P.y-y0)<Math.abs(d)*0.3){S.flungV=0;if(!S.flungWall){S.flungWall=1;shake=Math.max(shake,0.6);crash()}}return res}return _mt(d,r,m)}}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);if(!karl)return;if(false&&S.flung>0&&P.mode==='foot'){S.flungRot=(S.flungRot||0)+(S.flungAir?-7*dt:-Math.min(S.flungV||0,6)*dt*1.6);
    const lying=S.flung<0.9&&!S.flungAir;karl.rotation.order='YZX';karl.rotation.y=-P.a;if(lying){const tg=S.flungRot-(((S.flungRot+Math.PI/2)%TAU)+TAU)%TAU;const tg2=tg-S.flungRot<-Math.PI?tg+TAU:tg;S.flungRot+=(tg2-S.flungRot)*Math.min(1,dt*10)}karl.rotation.z=S.flungRot;karl.position.y+=lying?0.12:0.5}
  else if(S.flungRot){S.flungRot=0;karl.rotation.z=0}}}

// ================= v36: a helicopter parked at x 4790, y 487 =================
// a Bell 206 JetRanger in a white, navy and red civil livery. Space climbs, Shift descends, ↑↓ pitch for speed, ←→ yaw.
// The rotor needs about seven seconds to come up to speed; get out only once the skids are down.
VNAME.heli=['Helikopter','Helicopter'];VNAME2.heli=['Helikopter','Helicopter'];
const HELI={vx:0,vy:0,yawV:0,pitch:0,roll:0,snd:null,told:false,floor:0,landed:true,alt:0};
function heliProf(x){const xn=2.12,s=sstep(-0.55,-1.45,x);let w=0.7;if(x>0.35){const u=Math.min(1,(x-0.35)/(xn-0.35));w=0.7*Math.sqrt(Math.max(0,1-Math.pow(u,2.4)))}
  let yb=0.62;if(x>1.0)yb+=Math.pow((x-1.0)/(xn-1.0),2)*0.42;let yt=1.98;if(x>0.55)yt-=Math.pow((x-0.55)/(xn-0.55),1.5)*0.92;
  return {w:lerp(w,0.3,s),yb:lerp(yb,1.31,s),yt:lerp(yt,1.93,s),n:lerp(2.9,2.0,s)}}
function heliBody(){const X=[-1.45,-1.32,-1.18,-1.02,-0.95,-0.8,-0.6,-0.4,-0.25,-0.15,0,0.2,0.4,0.52,0.62,0.8,1.0,1.2,1.4,1.55,1.7,1.82,1.92,1.98,2.04,2.08,2.11,2.12],R=36;
  const pos=[],colA=[],B=[[],[]];const cW=new THREE.Color(0xf2f1ec),cN=new THREE.Color(0x1d2f5a),cR=new THREE.Color(0xc8201e),cD=new THREE.Color(0x2c2e32),tc=new THREE.Color();
  for(const x of X){const p=heliProf(x),mid=(p.yb+p.yt)/2,hh=(p.yt-p.yb)/2,e=2/p.n;for(let j=0;j<=R;j++){const t=j/R*TAU,c=Math.cos(t),s=Math.sin(t);const z=p.w*Math.sign(c)*Math.pow(Math.abs(c),e),y=mid+hh*Math.sign(s)*Math.pow(Math.abs(s),e);pos.push(x,y,z);
    tc.copy(y<0.8?cD:y>1.12&&y<1.24?cN:y>=1.24&&y<1.3?cR:cW);colA.push(tc.r,tc.g,tc.b)}}
  const glass=(x,s,c)=>(x>0.62&&x<1.98&&s>-0.62)||((x>-0.95&&x<-0.25||x>-0.15&&x<0.52)&&s>0.08&&s<0.83&&Math.abs(c)>0.3);
  for(let i=0;i<X.length-1;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;const tm=(j+0.5)/R*TAU;B[glass((X[i]+X[i+1])/2,Math.sin(tm),Math.cos(tm))?1:0].push(a,b,b+1,a,b+1,a+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colA,3));
  g.setIndex([...B[0],...B[1]]);g.addGroup(0,B[0].length,0);g.addGroup(B[0].length,B[1].length,1);g.computeVertexNormals();return g}
function heliRegTex(){return vmat('heliReg',()=>{const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#1d2f5a';x.font='bold 92px Helvetica, Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('SE-HMK',256,68);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:0.3,roughness:0.4,polygonOffset:true,polygonOffsetFactor:-2})})}
function tubeAlong(pts,r,m){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])),false,'catmullrom',0.2);const o=new THREE.Mesh(new THREE.TubeGeometry(c,Math.max(8,pts.length*8),r,8,false),m);o.castShadow=true;return o}
function makeHeliMesh(v){const g=new THREE.Group(),st=new THREE.Group();g.add(st);
  const paint=vmat('heliPaint',()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:0.32,metalness:0.05,side:THREE.DoubleSide});m.userData.envK=1.1;return m});
  const white=mat(0xf2f1ec,{roughness:0.32}),navy=mat(0x1d2f5a,{roughness:0.4}),dark=mat(0x2c2e32,{roughness:0.6}),alu=mat(0xa9adb2,{roughness:0.35,metalness:0.8}),blade=mat(0x26282b,{roughness:0.55}),yel=mat(0xf0c020,{roughness:0.5}),
    inner=mat(0x34363a,{roughness:0.9}),seatM=mat(0x4a4038,{roughness:0.8}),blk=mat(0x111214,{roughness:0.5});
  const body=new THREE.Mesh(heliBody(),[paint,cabGlass()]);body.castShadow=true;body.receiveShadow=true;st.add(body);
  // window frames: windscreen centre post, door pillars
  const post=(x0,y0,x1,y1,z,r)=>st.add(tubeAlong([[x0,y0,z],[(x0+x1)/2,(y0+y1)/2+0.02,z],[x1,y1,z]],r||0.025,white));
  post(1.98,1.08,0.62,1.97,0,0.03);for(const sd of [-1,1]){const zz=(x)=>heliProf(x).w*sd*0.985;post(0.57,heliProf(0.57).yb+0.68,0.57,1.97,zz(0.57),0.04);post(-0.2,1.33,-0.2,1.97,zz(-0.2),0.035)}
  // tail boom, fin, stabiliser
  {const L=4.7,bm=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.3,L,18),white);bm.rotation.z=Math.PI/2+0.035;bm.position.set(-1.45-L/2+0.05,1.67,0);bm.castShadow=true;st.add(bm);
    const sp=new THREE.Mesh(new THREE.CylinderGeometry(0.115,0.305,0.12,18),navy);sp.rotation.z=bm.rotation.z;sp.position.set(-1.55,1.63,0);st.add(sp);
    const sh=new THREE.Shape();sh.moveTo(-5.55,1.72);sh.lineTo(-6.2,2.72);sh.lineTo(-6.48,2.74);sh.lineTo(-6.3,1.8);sh.lineTo(-6.2,1.22);sh.lineTo(-6.0,1.2);sh.lineTo(-5.9,1.7);
    const fin=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.07,bevelEnabled:true,bevelThickness:0.015,bevelSize:0.015,bevelSegments:1}),white);fin.position.z=-0.035;fin.castShadow=true;st.add(fin);
    st.add(rbox(0.26,0.1,0.09,0.02,navy,-6.36,2.68,0));
    st.add(rbox(0.6,0.05,2.0,0.02,white,-4.55,1.74,0));for(const sd of [-1,1]){const ep=rbox(0.42,0.36,0.04,0.015,white,-4.62,1.8,sd*1.0);st.add(ep)}
    // registration on the boom
    for(const sd of [-1,1]){const r=new THREE.Mesh(new THREE.PlaneGeometry(1.25,0.31),heliRegTex());r.position.set(-3.0,1.71,sd*0.235);r.rotation.y=sd>0?0:Math.PI;st.add(r)}}
  // engine and gearbox cowling, exhaust, intake grilles
  st.add(rbox(1.75,0.42,0.9,0.16,white,-0.55,2.15,0));st.add(rbox(1.0,0.28,0.7,0.12,white,-0.9,2.42,0));
  {const ex=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.13,0.3,12),dark);ex.rotation.z=Math.PI/2;ex.position.set(-1.48,2.42,0);st.add(ex)}
  for(const sd of [-1,1])st.add(rbox(0.5,0.18,0.02,0.02,blk,-0.25,2.17,sd*0.45));
  // mast, hub and two blades; a faint disc shows the rotor at speed
  const rotor=new THREE.Group();rotor.position.set(-0.15,2.82,0);st.add(rotor);
  {const ms=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,0.5,10),alu);ms.position.set(-0.15,2.55,0);st.add(ms);rotor.add(rbox(0.5,0.14,0.26,0.04,alu,0,0,0));
    for(const sd of [-1,1]){const b=rbox(5.1,0.05,0.33,0.02,blade,sd*2.75,0.01,0);b.rotation.x=sd*0.05;b.castShadow=true;rotor.add(b);rotor.add(rbox(0.3,0.052,0.335,0.02,yel,sd*5.15,0.012,0))}
    const disc=new THREE.Mesh(new THREE.CircleGeometry(5.3,48),new THREE.MeshBasicMaterial({color:0x2a2b2e,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));disc.rotation.x=-Math.PI/2;disc.position.set(-0.15,2.83,0);st.add(disc);g.userData.disc=disc}
  const tr=new THREE.Group();tr.position.set(-6.12,1.9,-0.2);st.add(tr);tr.add(rbox(0.12,0.12,0.06,0.02,alu,0,0,0));for(const sd of [-1,1])tr.add(rbox(0.11,0.78,0.02,0.01,blade,0,sd*0.42,0));
  // skids and cross tubes
  for(const sd of [-1,1])st.add(tubeAlong([[-1.45,0.05,sd*1.08],[0.4,0.05,sd*1.08],[1.35,0.05,sd*1.08],[1.62,0.15,sd*1.08],[1.74,0.34,sd*1.08]],0.045,alu));
  for(const x of [0.85,-0.75])st.add(tubeAlong([[x,0.05,-1.08],[x,0.38,-0.98],[x,0.62,-0.55],[x,0.64,0],[x,0.62,0.55],[x,0.38,0.98],[x,0.05,1.08]],0.05,alu));
  // pop-out floats for a landing on water (hidden until used)
  const floats=new THREE.Group();floats.visible=!!(v&&v.floats);st.add(floats);for(const sd of [-1,1]){const f=new THREE.Mesh(new THREE.CapsuleGeometry(0.3,2.6,6,12),yel);f.rotation.z=Math.PI/2;f.position.set(0.1,0.25,sd*1.08);floats.add(f)}
  // cabin: floor, seats, panel, cyclic, collective, pedals
  st.add(rbox(2.3,0.05,1.0,0.02,inner,0.0,0.77,0));st.add(rbox(0.5,0.05,0.6,0.02,inner,1.38,0.85,0));
  for(const sd of [-1,1])chairAt(st,0.38,0.92,sd*0.36,seatM,1,0.5);chairAt(st,-0.78,0.92,0,seatM,1,1.2);
  st.add(rbox(0.3,0.26,1.1,0.05,blk,1.32,1.2,0));for(const sd of [-1,1])for(let k=0;k<3;k++){const gg=new THREE.Mesh(new THREE.CircleGeometry(0.045,14),screenM(k===1?0xf0f0e0:0xb8e8c8));gg.position.set(1.17,1.24+(k%2)*0.0,sd*0.36+(k-1)*0.12);gg.rotation.y=-Math.PI/2;st.add(gg)}
  st.add(tubeAlong([[0.72,0.78,0.36],[0.71,0.98,0.36],[0.66,1.15,0.37]],0.018,blk));st.add(rbox(0.06,0.11,0.05,0.02,blk,0.66,1.18,0.37));
  st.add(tubeAlong([[0.02,0.84,0.07],[0.25,0.9,0.075],[0.46,0.98,0.08]],0.02,blk));st.add(rbox(0.1,0.05,0.05,0.02,blk,0.47,0.985,0.08));
  for(const sd of [-1,1])st.add(rbox(0.12,0.05,0.1,0.02,blk,1.28,0.88,0.36+sd*0.1));
  // lights: red beacon on the cowling, red/green navigation lights on the stabiliser tips
  const bea=new THREE.Mesh(new THREE.SphereGeometry(0.06,10,8),new THREE.MeshBasicMaterial({color:0xff2a1a}));bea.position.set(-0.2,2.4,0);st.add(bea);
  for(const sd of [-1,1]){const n=new THREE.Mesh(new THREE.SphereGeometry(0.045,8,6),new THREE.MeshBasicMaterial({color:sd<0?0xff2a1a:0x2aff6a}));n.position.set(-4.55,1.76,sd*1.03);st.add(n)}
  st.traverse(o=>{if(o.isMesh&&o!==g.userData.disc){o.castShadow=true}});
  g.userData.rotor=rotor;g.userData.trotor=tr;g.userData.beacon=bea;g.userData.floats=floats;g.userData.seat=[0.38,0.97,0.36];return g}
{const _vm=vehMesh;vehMesh=function(v){if(v.type==='heli')return makeHeliMesh(v);return _vm(v)}}
// parked on the open ground at x 4790, y 487
{const _po=populate;populate=function(){_po();const x=4790,y=487,rx=mulberry32(206);const v=makeVeh('heli',x,y,0,rx);v.kind2='heli';v.model='Bell 206 JetRanger';v.col=0xf2f1ec;v.fuel=260;v.max=340;v.rpm=0;
  // face it along the slope so it sits level, and away from any wall
  let best=0,bs=1e9;for(let k=0;k<16;k++){const a=k/16*TAU;const f=groundAt(x+Math.cos(a)*3,y+Math.sin(a)*3)-groundAt(x-Math.cos(a)*3,y-Math.sin(a)*3);const sd=groundAt(x-Math.sin(a)*1.1,y+Math.cos(a)*1.1)-groundAt(x+Math.sin(a)*1.1,y-Math.cos(a)*1.1);const sc=Math.abs(f)+Math.abs(sd)*2+(buildingAt(x+Math.cos(a)*6,y+Math.sin(a)*6,1.5)?5:0);if(sc<bs){bs=sc;best=a}}
  v.a=best;v.h=groundAt(x,y);v.own=true;VEH.push(v);vAdd(v)}}
// --- flying it ---
// Space (collective up) climbs, Shift (collective down) descends; ↑↓ tilt the disc for speed, ←→ are the pedals.
// The rotor takes about seven seconds to spin up. At speed the machine banks into turns; let go and it slows to a hover.
addEventListener('keydown',e=>{if(P.mode!=='heli'||menuOpen||!S.playing)return;if(e.code==='Space'){keys.climb=true;e.preventDefault();e.stopImmediatePropagation()}},true);
addEventListener('keyup',e=>{if(e.code==='Space')keys.climb=false},true);
function heliFloor(x,y,h){const g=surfAt(x,y,h);const w=groundAt(x,y)<-0.35&&!onBridge(x,y,h)&&!onPier(x,y)&&!ferryDeckAt(x,y)&&g<0.2;return {g:w?0.12:g,water:w}}
function heliStep(dt){const v=P.veh,H=HELI;if(!v.mesh){v.mesh=vehMesh(v);scene.add(v.mesh)}updateFerries(dt);updateWax(dt);updateKnocked(dt);
  const run=!v.wreck&&v.fuel>0;v.rpm=clamp((v.rpm||0)+(run?dt/7:-dt/14),0,1);if(run)v.fuel=Math.max(0,v.fuel-dt*(0.012+0.02*v.rpm));
  if(v.fuel<=0&&!v.toldDry){v.toldDry=true;toast(tr('Motorn stannar','Engine out'),tr('Tanken är tom. Sänk kollektivet och autorotera ner.','The tank is empty. Lower the collective and autorotate down.'),'#ff4a3a')}
  const F=heliFloor(P.x,P.y,P.h);H.floor=F.g;const landed=P.h<=F.g+0.06;H.landed=landed;
  const col=(keys.climb?1:0)-(keys.shift?1:0);const lift=v.rpm>0.92&&!v.wreck;
  if(col>0&&!lift&&landed&&!v.toldSpin&&!v.wreck){v.toldSpin=true;toast(tr('Rotorn varvar upp','Rotor spinning up'),tr('Vänta tills rotorn är uppe i varv, sedan lyfter den.','Wait for the rotor to come up to speed, then it lifts.'),'#ffe81a')}
  // vertical: the collective sets a climb rate; without rotor speed there is only a falling autorotation
  let vt=lift?(col>0?7.5:col<0?-7:-1.4):(v.rpm>0.4&&!v.wreck?-7:-30);if(lift&&!landed&&col<0&&P.h<F.g+4)vt=-2.5;if(lift&&!landed&&col===0&&P.h<F.g+1.5)vt=-0.8;
  P.vy+=clamp(vt-P.vy,-(lift?6:9.8)*dt,(lift?5:0)*dt);P.h+=P.vy*dt;
  if(P.h<=F.g){const hit=-P.vy;P.h=F.g;P.vy=Math.max(0,P.vy);if(hit>4){const sev=hit*1.6;v.dmg=(v.dmg||0)+Math.max(0,sev-6)**2*0.6;metalCrunch(sev);shake=Math.max(shake,Math.min(1.3,hit/10));if(v.dmg>300&&!v.wreck){heliWreck(v)}else if(hit>6)toast(tr('Hård landning','Hard landing'),tr('Medarna tar emot. Det knakar i hela kabinen.','The skids take it. The whole cabin creaks.'),'#ffb060')}
    if(F.water&&!v.floats){v.floats=true;if(v.mesh&&v.mesh.userData.floats)v.mesh.userData.floats.visible=true;toast(tr('Nödflottörer','Emergency floats'),tr('Flottörerna blåses upp med en smäll. Du flyter.','The floats inflate with a bang. You are floating.'),'#3fa8ff')}}
  // horizontal
  const ca=Math.cos(P.a),sa=Math.sin(P.a);const fwd=(keys.up?1:0)-(keys.down?1:0);const air=!landed;
  if(air&&lift){const th=fwd>0?6.2:fwd<0?-3.2:0;H.vx+=ca*th*dt;H.vy+=sa*th*dt}
  const sp=Math.hypot(H.vx,H.vy);
  if(!air){const dec=Math.min(sp,7*dt);if(sp>0){H.vx-=H.vx/sp*dec;H.vy-=H.vy/sp*dec}}
  else{const c=fwd===0?0.25:0.1;H.vx*=Math.exp(-c*dt);H.vy*=Math.exp(-c*dt);
    // backwards and sideways are slow: the fuselage and the tail fin drag hard
    const fv=H.vx*ca+H.vy*sa,sv=-H.vx*sa+H.vy*ca;const f2=fv<-9?-9:fv,s2=sv*Math.exp(-0.6*dt);H.vx=ca*f2-sa*s2;H.vy=sa*f2+ca*s2}
  // yaw: the pedals at a hover, a banked turn at speed (the velocity follows the nose)
  const st=(keys.right?1:0)-(keys.left?1:0);const yt=st*(air?Math.min(1.1,9.8*Math.tan(0.75)/Math.max(sp,1)):(v.rpm>0.5?0.45:0));H.yawV+=(yt-H.yawV)*Math.min(1,dt*3);
  const da=H.yawV*dt;P.a+=da;if(air){const k=clamp(sp/18,0,1)*0.9,ra=da*k,cr=Math.cos(ra),sr=Math.sin(ra);const x=H.vx*cr-H.vy*sr;H.vy=H.vx*sr+H.vy*cr;H.vx=x}
  // move, with walls, hills and the edge of the world in the way
  const nx=P.x+H.vx*dt,ny=P.y+H.vy*dt;let why=null;if(!inReg(nx,ny,40))why='edge';
  else{const b=buildingAt(nx,ny,1.0);if(b&&P.h<roofAt(b,nx,ny)-0.3)why='bld';else{const s2=surfAt(nx,ny,P.h);if(s2>P.h+0.35){if(s2<P.h+1.2&&lift){P.h=s2+0.02;P.vy=Math.max(P.vy,0)}else why='hill'}}}
  if(!why){P.x=nx;P.y=ny}else{const s3=Math.hypot(H.vx,H.vy);if(why!=='edge'&&s3>2){const sev=s3;v.dmg=(v.dmg||0)+Math.max(0,sev-4)**2*0.4;metalCrunch(sev);shake=Math.max(shake,Math.min(1.3,sev/12));if(v.dmg>300&&!v.wreck)heliWreck(v);else if(sev>6)toast(tr('Pang','Crunch'),tr('Rotorbladen ryker nästan. Backa undan.','The blades nearly go. Back away.'),'#ffb060')}
    H.vx*=-0.25;H.vy*=-0.25}
  P.spd=H.vx*ca+H.vy*sa;
  // body attitude: nose down to accelerate, up to slow; banked in turns
  const tp=air?clamp(-fwd*0.1-P.spd*0.0025,-0.25,0.12):0,tr2=air?clamp(Math.atan(H.yawV*sp*clamp(sp/18,0,1)/9.8),-0.8,0.8):0;H.pitch+=(tp-H.pitch)*Math.min(1,dt*2);H.roll+=(tr2-H.roll)*Math.min(1,dt*2);
  v.x=P.x;v.y=P.y;v.a=P.a;v.h=P.h;H.alt=P.h-F.g}
function heliWreck(v){v.wreck=true;v.fuel=0;debris(P.x,P.h+2,P.y,0xf2f1ec,24,5,3);debris(P.x,P.h+2.8,P.y,0x26282b,14,8,4);shake=1.3;
  toast(tr('Haveri','Crashed'),tr('Rotorn slår i, turbinen tystnar. Den här flyger aldrig mer.','The rotor strikes, the turbine dies. This one will never fly again.'),'#ff4a3a')}
{const _s=step;step=function(dt){if(P.mode==='heli'&&P.veh&&!S.ride){heliStep(dt);return}_s(dt)}}
// getting in and out: a wider reach around the fuselage; out only with the skids down
{const _fn=findNear;findNear=function(){const b=_fn();if(b&&b.kind==='veh'&&b.v.type==='heli')b.label=b.v.wreck?tr('Vraket efter helikoptern','The wrecked helicopter'):tr(`Sätt dig i helikoptern (${b.v.model})`,`Get in the helicopter (${b.v.model})`);if(P.mode==='heli'){const H=HELI;if(!H.landed)return null;return {kind:'exit',label:tr('Kliv ur helikoptern','Climb out of the helicopter')}}
  if(P.mode!=='foot'||(b&&b.kind!=='poi'))return b;for(const v of vNear(P.x,P.y,8)){if(v.type!=='heli'||v.ridden)continue;const d=Math.hypot(v.x-P.x,v.y-P.y);if(d<4.2&&Math.abs(P.h-(v.h||0))<1.6)return {kind:'veh',v,label:v.wreck?tr('Vraket efter helikoptern','The wrecked helicopter'):tr(`Sätt dig i helikoptern (${v.model})`,`Get in the helicopter (${v.model})`)}}return b}}
{const _di=doInteract;doInteract=function(){if(P.mode==='heli'&&!HELI.landed){toast(tr('Inte nu','Not now'),tr('Landa först. Håll Shift för att sjunka.','Land first. Hold Shift to descend.'),'#ffb060');return}
  const n=P.mode==='foot'?findNear():null;if(n&&n.kind==='veh'&&n.v.type==='heli'&&n.v.wreck){toast(tr('Vrak','Wreck'),tr('Den här lyfter aldrig mer.','This one will never lift again.'),'#aaaaaa');return}
  _di();if(P.mode==='heli'){const v=P.veh;HELI.vx=HELI.vy=0;HELI.yawV=0;HELI.pitch=HELI.roll=0;P.vy=0;P.h=v.h||P.h;karl.visible=true;
    if(!HELI.told){HELI.told=true;toast(tr('Bell 206 JetRanger','Bell 206 JetRanger'),tr('Turbinen tänds och rotorn börjar snurra. Mellanslag stiger, Shift sjunker, ↑↓ fart, ←→ sväng.','The turbine lights and the rotor starts to turn. Space climbs, Shift descends, ↑↓ speed, ←→ turn.'),'#ffe81a')}}}}
{const _lv=leaveVehicle;leaveVehicle=function(silent){const v=P.veh;const heli=v&&v.type==='heli';_lv(silent);if(!heli)return;
  // out of the right-hand door, clear of the skid
  const a=v.a+Math.PI/2;for(const d of [1.9,2.6,-1.9,-2.6]){const x=v.x+Math.cos(a)*d,y=v.y+Math.sin(a)*d;if(!buildingAt(x,y,0.3)||(v.h>=0&&Math.abs(surfAt(x,y,v.h+0.5)-v.h)<0.6)){P.x=x;P.y=y;break}}P.h=surfAt(P.x,P.y,v.h+0.5);P.mode='foot'}}
// pilot in the right-hand seat: thighs on the seat, right hand on the cyclic between the knees, left on the collective
const HELIP=[[0.547,0.091,0.217,-0.746,0.07,-0.503,0.127],[0.874,0.482,0.115,-0.178,-0.19,0.328,-0.162]];
const _hv=new THREE.Vector3();
{const _k=updateKarl;updateKarl=function(dt){_k(dt);const v=P.veh;if(P.mode!=='heli'||!v||!v.mesh||!karl)return;const H=HELI;
  v.mesh.position.set(P.x,P.h,P.y);v.mesh.rotation.order='YZX';v.mesh.rotation.set(H.roll,-P.a,H.pitch);
  karl.visible=true;poseKarl(karl,'ride',0,0);const A=karl.userData.arms,L=karl.userData.legs;
  for(let i=0;i<2;i++){L[i].hip.rotation.z=1.62;L[i].knee.rotation.z=-1.0;L[i].hip.rotation.x=(i?1:-1)*0.08;const p=HELIP[i];A[i].sh.rotation.set(p[1],p[6],p[0]);A[i].el.rotation.z=p[2];A[i].wr.rotation.set(p[3],p[4],p[5])}
  karl.userData.torso.rotation.z=0;karl.userData.head.rotation.z=0.05;applyArchie(karl);
  const st=v.mesh.userData.seat;v.mesh.updateMatrixWorld(true);_hv.set(st[0]-0.14+HELI_OFF[0],st[1]+HELI_OFF[1],st[2]).applyMatrix4(v.mesh.matrixWorld);karl.position.copy(_hv);karl.quaternion.copy(v.mesh.quaternion)}}
const HELI_OFF=[0,-0.9];
// rotor, tail rotor, beacon and the sound, for every helicopter in view
function heliSound(){if(!AC||HELI.snd)return HELI.snd;const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=320;const thump=AC.createGain();thump.gain.value=0;
  const lfo=AC.createOscillator();lfo.type='triangle';lfo.frequency.value=0.1;const dep=AC.createGain();dep.gain.value=0;lfo.connect(dep);dep.connect(thump.gain);
  const tur=AC.createOscillator();tur.type='sawtooth';tur.frequency.value=180;const tf=AC.createBiquadFilter();tf.type='bandpass';tf.frequency.value=2400;tf.Q.value=6;const tg=AC.createGain();tg.gain.value=0;
  const out=AC.createGain();out.gain.value=0;n.connect(lp);lp.connect(thump);thump.connect(out);tur.connect(tf);tf.connect(tg);tg.connect(out);out.connect(master);n.start();lfo.start();tur.start();HELI.snd={out,thump,dep,lfo,tur,tg};return HELI.snd}
{const _u=updateLife;updateLife=function(dt){_u(dt);let loud=0,rpm=0;
  for(const v of VEH){if(v.type!=='heli')continue;if(!v.ridden)v.rpm=Math.max(0,(v.rpm||0)-dt/14);if(!v.mesh)continue;const u=v.mesh.userData;
    if(u.rotor){u.rotor.rotation.y-=(v.rpm||0)*41*dt;u.trotor.rotation.z+=(v.rpm||0)*190*dt;u.disc.material.opacity=Math.max(0,(v.rpm-0.35))*0.28;u.beacon.visible=(v.rpm>0.05)&&(CLOCK.t*1.4%1<0.12)}
    const d=Math.hypot(v.x-P.x,v.y-P.y,(v.h||0)-P.h);const l=(v.rpm||0)/(1+d*d/400);if(l>loud){loud=l;rpm=v.rpm||0}}
  if(loud>0.002||HELI.snd){const s=heliSound();if(s){const t=AC.currentTime;s.out.gain.setTargetAtTime(Math.min(0.5,loud*0.55),t,0.1);s.thump.gain.setTargetAtTime(0.55,t,0.2);s.dep.gain.setTargetAtTime(0.5,t,0.2);s.lfo.frequency.setTargetAtTime(Math.max(0.1,rpm*13.1),t,0.2);s.tur.frequency.setTargetAtTime(90+rpm*240,t,0.2);s.tg.gain.setTargetAtTime(rpm*0.08,t,0.2)}}}}
// the dashboard shows height above what is underneath
{const _h=updateHUD;updateHUD=function(){_h();if(P.mode==='heli'){const e=$('#s-spd');if(e)e.textContent=`${Math.round(Math.abs(P.spd)*3.6)} km/h · ${Math.round(HELI.alt)} m`}}}
// from up high you see further: a wider part of the map is discovered while flying
{const _r=reveal;reveal=function(x,y,r){_r(x,y,P.mode==='heli'?Math.max(r,170+Math.min(500,HELI.alt*3)):r)}}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli')return w;for(const v of vNear(x,y,8))if(v.type==='heli'&&!v.ridden&&Math.hypot(v.x-x,v.y-y)<1.5+r*0.6&&P.h<(v.h||0)+2)return 'veh';return null}}

// ================= v36: tricks in the air, a bunny hop and the handbrake =================
// On a bike, motorbike, moped, quad or skateboard the arrows no longer steer in the air: ←→ spin, ↑ front flip, ↓ back flip.
// Land with the wheels down and pointing the way you are going (a skateboard may also land backwards) or you come off.
const TRK={spin:0,flip:0,ws:0,wf:0,on:false,done:[],air:false};
function airTrick(dt,k){// a key held since before take-off does nothing: let go and press it again in the air
  if(!TRK.inAir){TRK.inAir=true;TRK.arm={u:!k.u,d:!k.d,l:!k.l,r:!k.r}}const A=TRK.arm;for(const q of ['u','d','l','r'])if(!k[q])A[q]=true;k={u:k.u&&A.u,d:k.d&&A.d,l:k.l&&A.l,r:k.r&&A.r};
  const st=(k.r?1:0)-(k.l?1:0),fl=(k.d?1:0)-(k.u?1:0);const quad=P.veh&&P.veh.kind2==='quad';const rs=quad?4.2:P.mode==='skate'?6.5:5.5,rf=quad?3.6:P.mode==='skate'?5:4.6;
  TRK.ws+=(st*rs-TRK.ws)*Math.min(1,dt*(st?7:9));TRK.wf+=(fl*rf-TRK.wf)*Math.min(1,dt*(fl?7:9));TRK.spin+=TRK.ws*dt;TRK.flip+=TRK.wf*dt;if(Math.abs(TRK.spin)>0.05||Math.abs(TRK.flip)>0.05)TRK.on=true}
function trickName(){const sp=Math.round(Math.abs(TRK.spin)/Math.PI)*180,fl=Math.round(TRK.flip/TAU);const p=[];if(fl>0)p.push(tr(fl>1?fl+' x backflip':'Backflip',fl>1?fl+'x backflip':'Backflip'));if(fl<0)p.push(tr(-fl>1?(-fl)+' x frontflip':'Frontflip',-fl>1?(-fl)+'x front flip':'Front flip'));if(sp>=180)p.push(String(sp));return p.join(' + ')}
function landTrick(){TRK.inAir=false;if(!TRK.on){TRK.spin=TRK.flip=TRK.ws=TRK.wf=0;return}const v=P.veh;const wrap=x=>{x=((x%TAU)+TAU)%TAU;return x>Math.PI?x-TAU:x};
  const ef=Math.abs(wrap(TRK.flip)),es0=wrap(TRK.spin),skate=P.mode==='skate';const back=skate&&Math.abs(Math.abs(es0)-Math.PI)<0.7;const es=back?Math.abs(Math.abs(es0)-Math.PI):Math.abs(es0);const name=trickName();
  TRK.on=false;TRK.inAir=false;const two=P.mode==='bike'||P.mode==='skate';const slow=two&&Math.abs(P.spd)<9.75;const ok=slow||ef<(two?0.9:1.15)&&es<(two?0.75:1.15);if(slow&&!back&&es>0.3){P.a+=es0;P.spd*=Math.max(0.35,Math.cos(es0)*0.85);shake=Math.max(shake,0.2)}else if(slow&&!(ef<0.9&&es<0.75)){P.spd*=0.5;shake=Math.max(shake,0.25)}TRK.spin=TRK.flip=TRK.ws=TRK.wf=0;
  if(ok){if(back){P.a+=Math.PI;P.spd=-P.spd}if(name){S.tricks=(S.tricks||0)+1;toast(name+'!',tr(['Ren landning.','Ingen såg det. Ingen alls.','Mamma hade blundat.','Det där borde ha filmats.'][S.tricks%4],['Clean landing.','Nobody saw it. Nobody at all.','Mum would have looked away.','Somebody should have filmed that.'][S.tricks%4]),'#ffd84a');blip(880,0.08)}}
  else{const V=[Math.cos(P.a)*P.spd,Math.sin(P.a)*P.spd];if(v){v.dmg=(v.dmg||0)+30;metalCrunch(6)}toast(tr('Vurpa','Bail'),tr('Fel ände ner.','Wrong end down.'),'#ff8040');throwRider(v,Math.max(4,Math.abs(P.spd)),V)}}
{const _s=step;step=function(dt){const was=VP29.air&&landVeh(P.mode)&&P.mode!=='car';_s(dt);if(was&&!VP29.air&&P.veh)landTrick();if(!VP29.air&&TRK.on&&!P.veh){TRK.on=false;TRK.spin=TRK.flip=0}if(!VP29.air)TRK.inAir=false}}
// the machine and its rider turn together about a point at the rider's hips
const _tkq=new THREE.Quaternion(),_tkq2=new THREE.Quaternion(),_tkv=new THREE.Vector3(),_tkp=new THREE.Vector3(),_tke=new THREE.Euler();
{const _k=updateKarl;updateKarl=function(dt){_k(dt);const v=P.veh;if(!TRK.on||!v||!v.mesh||!karl)return;const two=vehDims(v).two;
  _tkp.set(P.x,P.h+(P.mode==='skate'?0.9:0.75),P.y);_tke.set(0,-P.a,0,'YZX');_tkq2.setFromEuler(_tke).invert();_tke.set(0,-P.a-TRK.spin,TRK.flip,'YZX');_tkq.setFromEuler(_tke);
  for(const o of [v.mesh,karl]){_tkv.copy(o.position).sub(_tkp).applyQuaternion(_tkq2).applyQuaternion(_tkq);o.position.copy(_tkp).add(_tkv);const keep=new THREE.Quaternion().copy(_tkq2).multiply(o.quaternion);o.quaternion.copy(_tkq).multiply(keep)}}}
// Space: a hop on the bicycle, the handbrake in anything with an engine (cars, motorbikes, mopeds, quads, the bus)
const HB={on:false,snd:null};
addEventListener('keydown',e=>{if(e.code!=='Space'||menuOpen||!S.playing||S.ride||!P.veh)return;const m=P.mode;
  if(m==='bike'){if(!e.repeat){const g=surfAt(P.x,P.y,P.h);if(P.h<=g+0.12&&!VP29.air){P.vy=4.4;P.h=g+0.1;VP29.air=true;VP29.airT=0;blip(240,0.05)}}e.preventDefault();e.stopImmediatePropagation();return}
  if(m==='car'||m==='mc'||m==='moped'){HB.on=true;e.preventDefault();e.stopImmediatePropagation()}},true);
addEventListener('keyup',e=>{if(e.code==='Space')HB.on=false},true);
function screech(l){if(!AC)return;if(!HB.snd){const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1900;f.Q.value=5;const g=AC.createGain();g.gain.value=0;n.connect(f);f.connect(g);g.connect(master);n.start();HB.snd=g}HB.snd.gain.setTargetAtTime(l,AC.currentTime,0.06)}
// locked rear wheels: the car keeps going where it was going while the steering swings the tail out
{const _s=step;step=function(dt){const m=P.mode;const hb=HB.on&&P.veh&&!S.ride&&(m==='car'||m==='mc'||m==='moped')&&!VP29.air;
  if(hb&&Math.abs(P.spd)>1.5){const st=(keys.right?1:0)-(keys.left?1:0);const big=P.veh.big;const yaw=st*Math.sign(P.spd)*clamp(Math.abs(P.spd)/7,0,1)*(big?0.5:m==='car'?1.5:1.9)*dt;const c=Math.cos(yaw),sn=Math.sin(yaw);
    const sp=P.spd,sl=VP33.slip;P.a+=yaw;P.spd=sp*c+sl*sn;VP33.slip=-sp*sn+sl*c;const dec=Math.min(Math.abs(P.spd),(m==='car'?4.5:5.5)*dt);P.spd-=Math.sign(P.spd)*dec;VP33.hb=true}else VP33.hb=false;
  _s(dt);const sl=Math.abs(VP33.slip);screech(P.veh&&!S.ride&&(m==='car'||m==='mc'||m==='moped')?Math.min(0.12,Math.max(0,sl-1)*0.02+(VP33.hb&&Math.abs(P.spd)>2?0.03:0)):0)}}

// ---------- cheat 4371: a helicopter next to you ----------
function cheatHeli(){let x=null,y=null;for(const r of [8,10,13,17,22,30])for(let k=0;k<16&&x==null;k++){const a=P.a+((k+1)>>1)*(k&1?1:-1)*TAU/16,px=P.x+Math.cos(a)*r,py=P.y+Math.sin(a)*r;let ok=true;for(const [dx,dy] of [[0,0],[5,0],[-5,0],[0,5],[0,-5],[3.5,3.5],[-3.5,-3.5],[3.5,-3.5],[-3.5,3.5]]){const g=groundAt(px+dx,py+dy);if(g<0.2||buildingAt(px+dx,py+dy,0.5))ok=false}if(ok){x=px;y=py}}
  if(x==null){const b=P.mode==='foot'?buildingAt(P.x,P.y,0.3):null;if(b&&P.h>=roofAt(b,P.x,P.y)-0.5){x=P.x+Math.cos(P.a)*6;y=P.y+Math.sin(P.a)*6;if(buildingAt(x,y,0)!==b){x=null}}}
  if(x==null)return toast('4371',tr('Ingen plats för en helikopter här. Ställ dig på en öppen plats.','No room for a helicopter here. Find an open spot.'),'#aaaaaa');
  const rx=mulberry32((Math.random()*1e9)|0);const v=makeVeh('heli',x,y,P.a,rx);v.kind2='heli';v.model='Bell 206 JetRanger';v.col=0xf2f1ec;v.fuel=300;v.max=340;v.rpm=0;v.h=surfAt(x,y,P.h+1);v.own=true;v.cheat=true;VEH.push(v);vAdd(v);blip(880,0.1);
  toast('4371',tr('En Bell 206 står plötsligt bredvid dig. Rotorn står still, tanken är full.','A Bell 206 is suddenly standing next to you. Rotor still, tank full.'),'#ffe81a')}

// ===== v37: Söderhamnen quay continues west along the shore to x-33 y182, flush with the land and walkable =====
const QSEG=[];let QGRID=null;
function quayTrace(X0,X1,Y0,Y1,G,ISO){const nx=Math.round((X1-X0)/G),ny=Math.round((Y1-Y0)/G);const V=(i,j)=>groundAt(X0+i*G,Y0+j*G);const ip=(ax,ay,av,bx,by,bv)=>{const t=(ISO-av)/(bv-av);return [ax+(bx-ax)*t,ay+(by-ay)*t]};const segs=[];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=X0+i*G,y=Y0+j*G;const a=V(i,j),b=V(i+1,j),c=V(i+1,j+1),d=V(i,j+1);const P=[];
    if((a>ISO)!==(b>ISO))P.push(ip(x,y,a,x+G,y,b));if((b>ISO)!==(c>ISO))P.push(ip(x+G,y,b,x+G,y+G,c));if((c>ISO)!==(d>ISO))P.push(ip(x+G,y+G,c,x,y+G,d));if((d>ISO)!==(a>ISO))P.push(ip(x,y+G,d,x,y,a));
    if(P.length>=2)segs.push([P[0],P[1]]);if(P.length===4)segs.push([P[2],P[3]])}return segs}
function quayChain(segs){const key=p=>p[0].toFixed(3)+','+p[1].toFixed(3);const adj=new Map();segs.forEach((s,i)=>{for(const p of s){const k=key(p);if(!adj.has(k))adj.set(k,[]);adj.get(k).push(i)}});
  const used=new Set();let best=[];for(let i=0;i<segs.length;i++){if(used.has(i))continue;used.add(i);const ch=[segs[i][0],segs[i][1]];
    for(const dir of [1,0]){let end=dir?ch[ch.length-1]:ch[0];for(;;){const n=(adj.get(key(end))||[]).find(q=>!used.has(q));if(n==null)break;used.add(n);const s=segs[n];const nxt=key(s[0])===key(end)?s[1]:s[0];if(dir)ch.push(nxt);else ch.unshift(nxt);end=nxt}}
    if(ch.length>best.length)best=ch}return best}
function quayAddSeg(ax,ay,bx,by,nx,ny,top,o,w){QSEG.push({ax,ay,bx,by,nx,ny,top,o,w})}
function quayIndex(){QGRID=new Map();QSEG.forEach((s,i)=>{const r=Math.max(s.w,-s.o)+0.5;const x0=Math.floor((Math.min(s.ax,s.bx)-r)/8),x1=Math.floor((Math.max(s.ax,s.bx)+r)/8),y0=Math.floor((Math.min(s.ay,s.by)-r)/8),y1=Math.floor((Math.max(s.ay,s.by)+r)/8);
  for(let j=y0;j<=y1;j++)for(let k=x0;k<=x1;k++){const key=k+','+j;if(!QGRID.has(key))QGRID.set(key,[]);QGRID.get(key).push(i)}})}
// the quay deck height at x,y (null when not on a quay); slack widens the band outward (boats keep clear of the face)
function quayTopAt(x,y,slack){if(!QGRID||x<-50||x>315||y<-20||y>215)return null;const L=QGRID.get(Math.floor(x/8)+','+Math.floor(y/8));if(!L)return null;let best=null;
  for(const i of L){const s=QSEG[i];const dx=s.bx-s.ax,dy=s.by-s.ay,l2=dx*dx+dy*dy||1;const t=((x-s.ax)*dx+(y-s.ay)*dy)/l2;if(t<-0.15||t>1.15)continue;const d=(x-s.ax)*s.nx+(y-s.ay)*s.ny;if(d<s.o-0.05-(slack||0)||d>s.w)continue;if(best===null||s.top>best)best=s.top}return best}
function makeQuay2(){const BOT=-2.2,W=3.6;const grp=new THREE.Group();
  // the old Söderhamnen quay: its cap runs 0.9 out over the water and 1.5 in
  for(const [A,B] of quayTrace(118,305,-8,142,2.5,-0.25)){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);if(L<0.05)continue;let nx=-dy/L,ny=dx/L;const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;if(groundAt(mx+nx*2,my+ny*2)<groundAt(mx-nx*2,my-ny*2)){nx=-nx;ny=-ny}quayAddSeg(A[0],A[1],B[0],B[1],nx,ny,1.45,-0.9,1.5)}
  // the new stretch: follow the shoreline from the old quay's end west to the bay at x-33 y182
  const ch=quayChain(quayTrace(-45,135,125,205,1,-0.6));const near=(x,y)=>{let b=0,bd=1e9;ch.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;b=i}});return b};
  let i0=near(126,142),i1=near(-33,182);if(i0>i1)[i0,i1]=[i1,i0];const raw=ch.slice(i0,i1+1);
  // resample every 1.5 m, then smooth out the stair steps of the 5 m terrain grid
  const rs=[raw[0]];let carry=0;for(let i=1;i<raw.length;i++){const a=raw[i-1],b=raw[i];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);let s=1.5-carry;while(s<=L){rs.push([a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L]);s+=1.5}carry=L-(s-1.5)}rs.push(raw[raw.length-1]);
  let pts=rs;for(let it=0;it<4;it++)pts=pts.map((p,i)=>{if(i<2||i>pts.length-3)return p;let x=0,y=0;for(let o=-2;o<=2;o++){x+=pts[i+o][0];y+=pts[i+o][1]}return [x/5,y/5]});
  if(Math.hypot(pts[0][0]-126,pts[0][1]-142)>Math.hypot(pts[pts.length-1][0]-126,pts[pts.length-1][1]-142))pts.reverse();
  const n=pts.length,N=[],H=[];for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;let nx=-dy/L,ny=dx/L;const p=pts[i];if(groundAt(p[0]+nx*4,p[1]+ny*4)<groundAt(p[0]-nx*4,p[1]-ny*4)){nx=-nx;ny=-ny}N.push([nx,ny]);
    H.push(clamp(Math.max(groundAt(p[0]+nx*(W+1),p[1]+ny*(W+1)),groundAt(p[0]+nx*2,p[1]+ny*2))+0.04,0.75,1.45))}
  // keep the normals consistent and the deck height smooth along the wall, easing in from the old quay's 1.45
  for(let i=1;i<n;i++)if(N[i][0]*N[i-1][0]+N[i][1]*N[i-1][1]<0)N[i]=[-N[i][0],-N[i][1]];
  let Hs=H.slice();for(let it=0;it<6;it++)Hs=Hs.map((h,i)=>(Hs[Math.max(0,i-2)]+Hs[Math.max(0,i-1)]+h+Hs[Math.min(n-1,i+1)]+Hs[Math.min(n-1,i+2)])/5);
  let run=0;const T=Hs.map((h,i)=>{if(i)run+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return lerp(1.45,h,sstep(0,18,run))});
  const F=pts.map((p,i)=>[p[0]-N[i][0]*0.4,p[1]-N[i][1]*0.4]),I=pts.map((p,i)=>[p[0]+N[i][0]*W,p[1]+N[i][1]*W]);
  const pos=[],uv=[];const quad=(p0,p1,p2,p3,u0,u1,v0,v1)=>{pos.push(...p0,...p1,...p2,...p0,...p2,...p3);uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)};
  let acc=0;const bol=[];for(let i=0;i+1<n;i++){const L=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);const u0=acc/2,u1=(acc+L)/2;acc+=L;const a=F[i],b=F[i+1],c=I[i],d=I[i+1],ta=T[i],tb=T[i+1];
    quad([a[0],BOT,a[1]],[b[0],BOT,b[1]],[b[0],tb,b[1]],[a[0],ta,a[1]],u0,u1,0,1.8);// face to the water
    quad([a[0],ta,a[1]],[b[0],tb,b[1]],[d[0],tb,d[1]],[c[0],ta,c[1]],u0,u1,1.8,3.2);// the deck
    const ga=Math.min(ta-0.02,groundAt(c[0],c[1])-0.35),gb=Math.min(tb-0.02,groundAt(d[0],d[1])-0.35);quad([d[0],gb,d[1]],[c[0],ga,c[1]],[c[0],ta,c[1]],[d[0],tb,d[1]],u1,u0,0,0.5);// back edge down into the ground
    const dx=pts[i+1][0]-pts[i][0],dy=pts[i+1][1]-pts[i][1],Ll=Math.hypot(dx,dy)||1;let sx=-dy/Ll,sy=dx/Ll;if(sx*N[i][0]+sy*N[i][1]<0){sx=-sx;sy=-sy}
    quayAddSeg(F[i][0],F[i][1],F[i+1][0],F[i+1][1],sx,sy,Math.max(ta,tb),0,W+0.4);
    if(acc%14<L&&i>3)bol.push([a[0]+N[i][0]*0.5,a[1]+N[i][1]*0.5,ta])}
  // the caps of the two ends
  for(const k of [0,n-1]){const a=F[k],c=I[k],t=T[k];quad([a[0],BOT,a[1]],[c[0],BOT,c[1]],[c[0],t,c[1]],[a[0],t,a[1]],0,1.5,0,1.8)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  const tex=graniteTex();const m=new THREE.MeshStandardMaterial({map:tex,color:0xe6e2da,roughness:0.92,side:THREE.DoubleSide});const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;mesh.castShadow=true;grp.add(mesh);
  const iron=new THREE.MeshStandardMaterial({color:0x1e1f21,roughness:0.6,metalness:0.4});for(const [x,y,t] of bol){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,0.55,10),iron);c.position.set(x,t+0.27,y);grp.add(c);const h=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,6),iron);h.position.set(x,t+0.55,y);grp.add(h)}
  quayIndex();window.QUAY2_PTS=pts;return grp}
{const _mq=makeQuay;makeQuay=function(){const g=_mq();try{g.add(makeQuay2())}catch(e){console.error('quay2',e)}return g}}
{const _sa=surfAt;surfAt=function(x,y,curH){const h=_sa(x,y,curH);const q=quayTopAt(x,y);return q!==null&&q>h?q:h}}
{const _cm=canMove;canMove=function(x,y,r,m,d){if(m==='boat'&&quayTopAt(x,y,1.2)!==null)return 'land';return _cm(x,y,r,m,d)}}
// no reeds or loose town edge blocks in front of the new quay wall
try{updateReeds=(0,eval)('('+updateReeds.toString().replace('if(sheltered(x,y)<4)continue;','if(quayTopAt(x,y,6)!==null)continue;if(sheltered(x,y)<4)continue;')+')')}catch(e){console.error('reeds37',e)}
try{buildTownEdge=(0,eval)('('+buildTownEdge.toString().replace('if(onPier(mx,my))continue;','if(onPier(mx,my))continue;if(mx>-40&&mx<135&&my>125&&my<205)continue;')+')')}catch(e){console.error('edge37',e)}

// ===== v37: jump up on parked cars and buses and walk around on them =====
const VT={on:0};
function vehTopInfo(v){if(v._vt!==undefined)return v._vt;if(!v.mesh)return null;v._vt=null;if(!(v.type==='car'||v.big)||v.type==='boat'||v.kind2==='heli')return null;
  const m=v.mesh,p=m.position.clone(),r=m.rotation.y;m.position.set(0,0,0);m.rotation.y=0;m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m);m.position.copy(p);m.rotation.y=r;m.updateMatrixWorld(true);
  if(!isFinite(bb.max.y)||bb.max.y<0.8)return null;v._vt={x0:bb.min.x+0.05,x1:bb.max.x-0.05,z0:bb.min.z+0.08,z1:bb.max.z-0.08,top:bb.max.y,big:!!v.big};return v._vt}
// the height of the vehicle's upper surface at x,y above its own ground (null when outside it): cars have a roof in the middle and lower bonnet and boot
function vehTopAt(v,x,y,pad){const t=vehTopInfo(v);if(!t)return null;const dx=x-v.x,dy=y-v.y,c=Math.cos(v.a),s=Math.sin(v.a);const lx=dx*c+dy*s,lz=-dx*s+dy*c;pad=pad||0;
  if(lx<t.x0-pad||lx>t.x1+pad||lz<t.z0-pad||lz>t.z1+pad)return null;if(t.big)return t.top;const L=t.x1-t.x0,u=(lx-t.x0)/L;return u>0.3&&u<0.78?t.top*0.97:t.top*0.66}
function vehSurfAt(x,y,curH){let best=null;for(const v of vNear(x,y,8)){if(v===P.veh||v.wreckFly)continue;const t=vehTopAt(v,x,y);if(t===null)continue;const h=(v.h||0)+t;if(curH>=h-0.6&&(best===null||h>best))best=h}return best}
{const _sa=surfAt;surfAt=function(x,y,curH){const h=_sa(x,y,curH);if(!VT.on||curH==null)return h;const q=vehSurfAt(x,y,curH);return q!==null&&q>h?q:h}}
{const _st=settle;settle=function(m,moved){if(m!=='foot')return _st(m,moved);VT.on=1;try{return _st(m,moved)}finally{VT.on=0}}}
{const _j=jump;jump=function(){VT.on=1;try{return _j()}finally{VT.on=0}}}
{const _cm=canMove;canMove=function(x,y,r,m,d){if(m!=='foot')return _cm(x,y,r,m,d);VT.on=1;try{return _cm(x,y,r,m,d)}finally{VT.on=0}}}
// on foot a car blocks by its real outline, and not at all once you are up on it
{const _ba=blockedAt;blockedAt=function(x,y,r,mode){const res=_ba(x,y,r,mode);if(res!=='veh'||mode!=='foot')return res;
  for(const v of vNear(x,y,8)){if(v===P.veh)continue;const info=vehTopInfo(v);if(!info){const rr=(v.big?2.6:v.type==='car'?1.3:v.type==='boat'?1.6:0.35)+r*0.6;const dn=Math.hypot(v.x-x,v.y-y);if(dn<rr&&!(Math.hypot(v.x-P.x,v.y-P.y)<dn))return 'veh';continue}
    const t=vehTopAt(v,x,y,r*0.6);if(t===null)continue;if(P.h<(v.h||0)+t-0.6&&vehTopAt(v,P.x,P.y,r*0.6)===null)return 'veh'}return null}}
{const _vm=vehMesh;vehMesh=function(v){const m=_vm.apply(this,arguments);if(v)v._vt=undefined;return m}}

// ===== v37: a jump that falls just short ends with LazyBoy grabbing the edge and pulling himself up =====
const CLB={t:-1};
function ledgeAhead(){const ca=Math.cos(P.a),sa=Math.sin(P.a);VT.on=1;try{const ax=P.x+ca*0.7,ay=P.y+sa*0.7;const s=surfAt(ax,ay,P.h+2.05);if(!(s>P.h+1.1&&s<=P.h+2.05))return null;
  const s2=surfAt(P.x+ca*1.3,P.y+sa*1.3,P.h+2.05);if(s2<s-0.35)return null;return {x1:P.x+ca*1.15,y1:P.y+sa*1.15,h1:s}}finally{VT.on=0}}
{const _s=step;step=function(dt){if(CLB.t>=0&&P.mode==='foot'&&!P.veh){const C=CLB;C.t+=dt;P.spd=0;P.vy=0;
    const t=C.t;if(t<0.3){const k=t/0.3;P.h=lerp(C.h0,C.h1-1.95,k*(2-k))}else if(t<1.0){const k=sstep(0.3,1.0,t);P.h=lerp(C.h1-1.95,C.h1+0.05,k);const f=sstep(0.6,1.0,t);P.x=lerp(C.x0,C.x1,f);P.y=lerp(C.y0,C.y1,f)}
    else{P.x=C.x1;P.y=C.y1;P.h=C.h1;CLB.t=-1}return}
  _s(dt);if(P.mode!=='foot'||P.veh||S.flung>0||!keys.up)return;const g=surfAt(P.x,P.y,P.h);if(P.h<g+0.25||P.vy>2.2)return;const L=ledgeAhead();if(!L)return;
  Object.assign(CLB,{t:0,x0:P.x,y0:P.y,h0:P.h},L);if(AC){const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g2=AC.createGain();g2.gain.setValueAtTime(0.12,t);g2.gain.exponentialRampToValueAtTime(0.0005,t+0.18);s.connect(f);f.connect(g2);g2.connect(master);s.start(t);s.stop(t+0.2)}}}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);if(CLB.t<0||!karl||P.mode!=='foot')return;const u=karl.userData,A=u.arms,L=u.legs,t=CLB.t;
  const k=sstep(0.3,0.85,t),kl=sstep(0.55,1.0,t);
  for(let i=0;i<2;i++){A[i].sh.rotation.set(0,0,lerp(2.95,0.55,k));A[i].el.rotation.z=lerp(0.12,1.9,Math.sin(Math.min(1,k*1.15)*Math.PI/2));if(A[i].wr)A[i].wr.rotation.set(0,0,lerp(-0.4,0.3,k));
    L[i].hip.rotation.z=i?lerp(0.15,1.5,kl):lerp(0.05,0.9,kl*1.2);L[i].knee.rotation.z=i?lerp(-0.3,-2.0,kl):lerp(-0.2,-1.4,kl);L[i].hip.rotation.x=0}
  u.torso.rotation.z=lerp(-0.05,0.35,k);u.head.rotation.z=lerp(0.25,0.05,k);applyArchie(karl);karl.position.y=P.h}}

// ================= v37 weapons: burning, shot-up vehicles, streetlights, soot, shop windows, dead fish =================
// ---- fire: additive flame sprites with a smoke column; two shared lights follow the nearest fires ----
let FIRE_TEX=null,SMK_TEX=null;
function fireTex(){if(FIRE_TEX)return FIRE_TEX;const c=document.createElement('canvas');c.width=64;c.height=128;const q=c.getContext('2d');
  const g=q.createRadialGradient(32,88,2,32,80,40);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(0.25,'rgba(255,200,90,0.95)');g.addColorStop(0.6,'rgba(240,90,20,0.55)');g.addColorStop(1,'rgba(120,20,0,0)');
  q.fillStyle=g;q.beginPath();q.moveTo(32,2);q.bezierCurveTo(52,40,62,70,58,96);q.bezierCurveTo(54,120,10,120,6,96);q.bezierCurveTo(2,70,12,40,32,2);q.fill();FIRE_TEX=new THREE.CanvasTexture(c);FIRE_TEX.colorSpace=THREE.SRGBColorSpace;return FIRE_TEX}
function smkTex(){if(SMK_TEX)return SMK_TEX;const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');const r=mulberry32(12);
  for(let i=0;i<14;i++){const x=20+r()*24,y=20+r()*24,R=10+r()*14;const g=q.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,'rgba(255,255,255,0.35)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,64,64)}
  SMK_TEX=new THREE.CanvasTexture(c);return SMK_TEX}
const FIRES=[],SMK2=[];const FIRE_LIGHTS=[];
for(let i=0;i<2;i++){const l=new THREE.PointLight(0xff8a30,0,26,1.6);l.position.set(0,-200,0);scene.add(l);FIRE_LIGHTS.push(l)}
function addFire(x,y,z,size,life,v,off){const g=new THREE.Group();const fl=[];for(let i=0;i<Math.round(5+size*4);i++){const m=new THREE.SpriteMaterial({map:fireTex(),color:0xffffff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false});
    const s=new THREE.Sprite(m);g.add(s);fl.push({s,ph:Math.random(),ox:(Math.random()-0.5)*size*0.9,oz:(Math.random()-0.5)*size*0.9,sp:0.9+Math.random()*0.6})}
  g.position.set(x,y,z);scene.add(g);const F={g,fl,size,life,t:0,v:v||null,off:off||[0,0,0],smk:0,x,y,z};FIRES.push(F);if(FIRES.length>24)killFire(FIRES[0]);return F}
function killFire(F){const i=FIRES.indexOf(F);if(i>=0)FIRES.splice(i,1);scene.remove(F.g);F.fl.forEach(f=>f.s.material.dispose())}
function smokePuff(x,y,z,sz,col,up){let s=SMK2.find(q=>!q.on);if(!s){if(SMK2.length>160)return;const m=new THREE.SpriteMaterial({map:smkTex(),color:col,transparent:true,depthWrite:false,opacity:0});s={o:new THREE.Sprite(m),on:false};scene.add(s.o);SMK2.push(s)}
  Object.assign(s,{on:true,t:0,life:4+Math.random()*3,x,y,z,vx:(Math.random()-0.5)*0.6+0.5,vy:up,vz:(Math.random()-0.5)*0.6+0.25,s0:sz,a0:0.75});s.o.material.color.set(col);s.o.visible=true}
function updateFires(dt){const t=CLOCK.t;const near=[];
  for(let i=FIRES.length-1;i>=0;i--){const F=FIRES[i];F.t+=dt;if(F.t>F.life){killFire(F);continue}
    if(F.v){const v=F.v;if(v.sunk){killFire(F);continue}const c=Math.cos(v.a),s=Math.sin(v.a);F.x=v.x+F.off[0]*c-F.off[2]*s;F.z=v.y+F.off[0]*s+F.off[2]*c;F.y=(v.h||0)+F.off[1];F.g.position.set(F.x,F.y,F.z)}
    const d=Math.hypot(F.x-P.x,F.z-P.y);F.g.visible=d<500;if(d>500)continue;const fade=Math.min(1,F.t/0.6)*Math.min(1,(F.life-F.t)/6);const k=F.size*(0.35+0.65*fade);
    for(const f of F.fl){const u=(t*f.sp*1.3+f.ph)%1;f.s.position.set(f.ox*(1-u*0.6),u*k*1.5,f.oz*(1-u*0.6));const w=k*(0.9-u*0.55)*(0.85+Math.sin(t*13+f.ph*20)*0.15);f.s.scale.set(w,w*1.7,1);f.s.material.opacity=Math.min(1,(1-u)*1.6)*fade}
    F.smk-=dt;if(F.smk<=0&&d<400){F.smk=0.22/Math.max(0.5,F.size);smokePuff(F.x+(Math.random()-0.5)*F.size*0.5,F.y+k*1.4,F.z+(Math.random()-0.5)*F.size*0.5,F.size*1.1,F.t>F.life-8?0x555250:0x1c1a18,1.2+F.size*0.5)}
    near.push([d,F,fade])}
  near.sort((a,b)=>a[0]-b[0]);FIRE_LIGHTS.forEach((l,i)=>{const e=near[i];if(e&&e[0]<160){l.position.set(e[1].x,e[1].y+e[1].size*0.8,e[1].z);l.intensity=(25+e[1].size*20)*e[2]*(0.8+Math.sin(t*17+i)*0.12+Math.sin(t*7.3)*0.08)}else{l.intensity=0;l.position.set(0,-200,0)}});
  for(const s of SMK2){if(!s.on)continue;s.t+=dt;if(s.t>s.life){s.on=false;s.o.visible=false;continue}const u=s.t/s.life;s.x+=s.vx*dt;s.z+=s.vz*dt;s.y+=s.vy*dt*(1-u*0.5);s.o.position.set(s.x,s.y,s.z);const w=s.s0*(1+u*3.5);s.o.scale.set(w,w,1);s.o.material.opacity=s.a0*Math.min(1,s.t*3)*(1-u)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);try{updateFires(dt);updateVehDamage(dt);updateDeadFish(dt)}catch(e){console.error('v37fx',e)}}}

// ---- vehicles: a bounding box from the mesh, a ray test against it and then against the real surfaces ----
function vehBox(v){if(v._vb&&v._vbm===v.mesh)return v._vb;if(!v.mesh)return null;const m=v.mesh,p=m.position.clone(),r=m.rotation.clone();m.position.set(0,0,0);m.rotation.set(0,0,0);m.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(m);m.position.copy(p);m.rotation.copy(r);m.updateMatrixWorld(true);if(!isFinite(bb.max.y))return null;v._vb={x0:bb.min.x,x1:bb.max.x,y0:bb.min.y,y1:bb.max.y,z0:bb.min.z,z1:bb.max.z};v._vbm=m;return v._vb}
const _vrc=new THREE.Raycaster(),_vro=new THREE.Vector3(),_vrd=new THREE.Vector3();
function vehRay(o,d,maxT){let best=null;
  for(const v of VEH){if(!v.mesh||!v.mesh.visible||v===P.veh||v.x>1e5)continue;const cx=v.x-o[0],cz=v.y-o[2];const tc=cx*d[0]+cz*d[2];if(tc<-8||tc>maxT+8)continue;if(Math.abs(cx*d[2]-cz*d[0])>14)continue;
    const B=vehBox(v);if(!B)continue;const c=Math.cos(v.a),s=Math.sin(v.a);const dx=o[0]-v.x,dz=o[2]-v.y,dy=o[1]-(v.mesh.position.y);
    const O=[dx*c+dz*s,dy,-dx*s+dz*c],D=[d[0]*c+d[2]*s,d[1],-d[0]*s+d[2]*c];let t0=0,t1=maxT;const lo=[B.x0,B.y0,B.z0],hi=[B.x1,B.y1,B.z1];let ok=true;
    for(let k=0;k<3;k++){if(Math.abs(D[k])<1e-6){if(O[k]<lo[k]||O[k]>hi[k]){ok=false;break}continue}let a=(lo[k]-O[k])/D[k],b=(hi[k]-O[k])/D[k];if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1){ok=false;break}}
    if(!ok||(best&&t0>best.t))continue;
    _vrc.set(_vro.set(o[0],o[1],o[2]),_vrd.set(d[0],d[1],d[2]));_vrc.far=maxT;v.mesh.updateMatrixWorld(true);const hits=_vrc.intersectObject(v.mesh,true);
    for(const h of hits){let vis=true;for(let q=h.object;q;q=q.parent)if(q.visible===false){vis=false;break}if(!vis||h.object.isSprite||(VHOLE_MAT&&h.object.material===VHOLE_MAT))continue;if(!best||h.distance<best.t){const n=h.face?h.face.normal.clone().transformDirection(h.object.matrixWorld):new THREE.Vector3(-d[0],-d[1],-d[2]);best={t:h.distance,kind:'veh',v,x:h.point.x,y:h.point.y,z:h.point.z,n,obj:h.object}}break}}
  return best}
const VHP={car:160,bus:340,mc:80,moped:60,bike:40,skate:25,boat:180,heli:150,quad:100,cb90:600};
function vehHP0(v){return v.kind2==='cb90'?VHP.cb90:v.kind2==='quad'?VHP.quad:v.type==='heli'||v.kind2==='heli'?VHP.heli:v.big?VHP.bus:VHP[v.type]||80}
let VHOLE_MAT=null;
function vehHole(v,p,n){if(!v.mesh)return;if(!VHOLE_MAT)VHOLE_MAT=new THREE.MeshBasicMaterial({map:holeTex(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
  const h=new THREE.Mesh(new THREE.PlaneGeometry(0.16,0.16),VHOLE_MAT);const m=v.mesh;m.updateMatrixWorld(true);const lp=m.worldToLocal(new THREE.Vector3(p.x+n.x*0.01,p.y+n.y*0.01,p.z+n.z*0.01));h.position.copy(lp);
  const qW=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),n),qM=new THREE.Quaternion();m.getWorldQuaternion(qM);h.quaternion.copy(qM.invert().multiply(qW));h.rotation.z+=Math.random()*TAU;m.add(h);(v.holes=v.holes||[]).push(h);if(v.holes.length>40)m.remove(v.holes.shift())}
function metalHit(x,z){if(!AC)return;const t=AC.currentTime+0.01;const vv=1/(1+Math.hypot(x-P.x,z-P.y)/40);for(const f of [1850,2710,4120]){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*(0.95+Math.random()*0.1);g.gain.setValueAtTime(0.05*vv,t);g.gain.exponentialRampToValueAtTime(0.0003,t+0.35);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.36)}}
function damageVeh(v,dmg,why){if(v.burnt||v.sunk)return;if(v.hp==null)v.hp=vehHP0(v);v.hp-=dmg;const B=vehBox(v);
  if(v.hp<=0&&v.fuse==null){if(v.type==='boat'&&v.kind2!=='cb90'){if(typeof sinkBoat32==='function')sinkBoat32(v);return}v.fuse=why==='blast'?0.3+Math.random()*1.2:2.4;
    const fx=B?B.x1*0.6:1,fy=B?B.y1*0.6:0.8;addFire(0,0,0,v.big?1.4:0.7,v.fuse+0.5,v,[fx,fy,0])}}
function updateVehDamage(dt){for(const v of VEH){if(v.fuse!=null&&!v.burnt){v.fuse-=dt;if(v.fuse<=0)explodeVeh(v)}
    if(v.hp!=null&&!v.burnt&&v.hp<vehHP0(v)*0.5&&v.mesh&&v.mesh.visible){v._smk=(v._smk||0)-dt;if(v._smk<=0&&Math.hypot(v.x-P.x,v.y-P.y)<250){v._smk=0.35;const B=vehBox(v);const fx=B?B.x1*0.6:1;const c=Math.cos(v.a),s=Math.sin(v.a);const dark=v.hp<vehHP0(v)*0.25;smokePuff(v.x+c*fx,(v.h||0)+(B?B.y1*0.8:1),v.y+s*fx,dark?0.7:0.5,dark?0x222020:0x8a8680,1.4)}}}}
let CHAR_MAT=null;
function charVeh(m){if(!CHAR_MAT){const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');const r=mulberry32(5);q.fillStyle='#1a1816';q.fillRect(0,0,64,64);for(let i=0;i<220;i++){const k=r();q.fillStyle=k<0.6?`rgba(10,9,8,${0.5+r()*0.5})`:k<0.85?`rgba(90,52,30,${0.4+r()*0.4})`:`rgba(150,140,128,${0.3+r()*0.3})`;q.fillRect(r()*64,r()*64,1+r()*4,1+r()*4)}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;CHAR_MAT=new THREE.MeshStandardMaterial({map:t,color:0xffffff,roughness:1,metalness:0.15})}
  m.traverse(o=>{if(o.isSprite||o===m)return;if(o.isPointLight||o.isSpotLight){o.intensity=0;return}if(!o.isMesh)return;if(VHOLE_MAT&&o.material===VHOLE_MAT)return;const ms=Array.isArray(o.material)?o.material:[o.material];
    if(ms.some(q=>q&&(q.transparent&&q.opacity<0.85||q.blending===THREE.AdditiveBlending))){o.visible=false;return}o.material=Array.isArray(o.material)?o.material.map(()=>CHAR_MAT):CHAR_MAT})}
function explodeVeh(v){if(v.burnt)return;v.burnt=true;v.fuse=null;v.wreck=true;const B=vehBox(v);const h=(v.h||0)+(B?B.y1*0.45:0.6);
  explode(v.x,h,v.y,v.big||v.kind2==='cb90'?2:1.4);if(v.mesh)charVeh(v.mesh);
  if(typeof knock==='function'&&v.type!=='boat')knock(v,[(Math.random()-0.5)*2,(Math.random()-0.5)*2],(Math.random()-0.5)*1.5);
  if(v.type==='boat'){if(typeof sinkBoat32==='function')setTimeout(()=>sinkBoat32(v),2500);return}
  addFire(0,0,0,v.big?2.4:v.type==='car'||v.kind2==='heli'||v.type==='heli'?1.6:0.8,60,v,[0,B?B.y1*0.35:0.4,0]);
  toast(tr('Pang','Boom'),tr('Tanken tar eld och fordonet exploderar. Det brinner länge efteråt.','The tank catches fire and the vehicle blows up. It burns for a long while.'),'#ff7a30')}
{const _vm=vehMesh;vehMesh=function(v){const m=_vm.apply(this,arguments);if(v&&v.burnt&&m)charVeh(m);return m}}
{const _fn=findNear;findNear=function(){const b=_fn();if(b&&b.kind==='veh'&&b.v.burnt)b.label=tr('Utbränt vrak','Burnt-out wreck');return b}}
{const _di=doInteract;doInteract=function(){if(S.playing&&!S.paused&&!P.veh){const n=findNear();if(n&&n.kind==='veh'&&n.v.burnt){toast(tr('Utbränt','Burnt out'),tr('Det enda som är kvar är svart plåt och lukten av gummi.','All that is left is black metal and the smell of rubber.'),'#ff7a30');return}}_di()}}

// ---- streetlights: a shot at the lamp head puts it out and the glass falls ----
let LAMP_IM=null;
function lampMeshes(){if(LAMP_IM)return LAMP_IM;LAMP_IM={};scene.traverse(o=>{if(!o.isInstancedMesh)return;if(o.material===M_LAMP)LAMP_IM.head=o;else if(o.material===M_POOL)LAMP_IM.pool=o;else if(o.material===M_HALO)LAMP_IM.halo=o});return LAMP_IM}
function lampRay(o,d,maxT){let best=null;for(let i=0;i<LAMPS.length;i++){const l=LAMPS[i];if(l.hx==null||l.broken)continue;const cx=l.hx-o[0],cy=l.hy-0.1-o[1],cz=l.hz-o[2];const tc=cx*d[0]+cy*d[1]+cz*d[2];if(tc<0||tc>maxT)continue;const d2=cx*cx+cy*cy+cz*cz-tc*tc;if(d2>0.36*0.36)continue;const t=tc-Math.sqrt(0.36*0.36-d2);if(!best||t<best.t)best={t,kind:'lamp',i,l,x:o[0]+d[0]*t,y:o[1]+d[1]*t,z:o[2]+d[2]*t}}return best}
const _lm4=new THREE.Matrix4(),_lzero=new THREE.Matrix4().makeScale(0,0,0);
function breakLamp(i){const l=LAMPS[i];if(!l||l.broken)return;l.broken=true;const M=lampMeshes();
  if(M.head){M.head.getMatrixAt(i,_lm4);const g=new THREE.BoxGeometry(0.55,0.1,0.28);g.translate(1.05,6.3,0);const dk=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x26282a,roughness:0.7,metalness:0.3}));dk.matrixAutoUpdate=false;dk.matrix.copy(_lm4);scene.add(dk);M.head.setMatrixAt(i,_lzero);M.head.instanceMatrix.needsUpdate=true}
  for(const k of ['pool','halo'])if(M[k]){M[k].setMatrixAt(i,_lzero);M[k].instanceMatrix.needsUpdate=true}
  const gm=new THREE.MeshBasicMaterial({color:0xf4ead0,transparent:true,opacity:0.8,side:THREE.DoubleSide});
  for(let k=0;k<14;k++){const s=new THREE.Mesh(new THREE.PlaneGeometry(0.04+Math.random()*0.08,0.05+Math.random()*0.09),gm);s.position.set(l.hx+(Math.random()-0.5)*0.4,l.hy-0.12,l.hz+(Math.random()-0.5)*0.4);scene.add(s);
    RIFLE.shards.push({o:s,vx:(Math.random()-0.5)*1.4,vy:Math.random()*0.8,vz:(Math.random()-0.5)*1.4,sx:Math.random()*8,sz:Math.random()*8,life:3.4})}
  shatterSound(l.hx,l.hz);puff(l.hx,l.hy-0.1,l.hz,0xfff2d0,2,0.06,0.2)}
updateLampLights=function(){const n=TOD.night||0;GLOW_UNI.uNight.value=n;const near=[];for(const l of LAMPS){if(l.hx==null||l.broken)continue;const d=(l.hx-P.x)**2+(l.hz-P.y)**2;if(d<200*200)near.push([d,l])}near.sort((a,b)=>a[0]-b[0]);
  LAMP_LIGHTS.forEach((pl,i)=>{const e=near[i];if(e&&n>0.02){pl.position.set(e[1].hx,e[1].hy-0.3,e[1].hz);pl.intensity=n*70}else{pl.intensity=0;pl.position.set(0,-100,0)}})};

// ---- the rifle shot now also stops at vehicles and lamp heads ----
{const _f=fireRifle;fireRifle=function(){const tw=traceShot;let mine=null,dir=null;
  traceShot=function(o,d,m){const h=tw(o,d,m);if(m<400)return h;const lim=h?h.t:m;const vh=vehRay(o,d,lim),lh=lampRay(o,d,lim);const x=vh&&(!lh||vh.t<lh.t)?vh:lh;if(x&&x.t<lim){mine=x;dir=d;return null}return h};
  try{_f()}finally{traceShot=tw}if(!mine)return;
  if(mine.kind==='lamp'){breakLamp(mine.i);return}
  const v=mine.v;vehHole(v,mine,mine.n);puff(mine.x,mine.y,mine.z,0xffd890,2,0.03,0.6);metalHit(mine.x,mine.z);
  const glass=mine.obj&&mine.obj.material&&mine.obj.material.transparent;if(glass)shatterSound(mine.x,mine.z);damageVeh(v,glass?8:20,'shot')}}

// ---- dynamite: hurts vehicles, sets fire to and blackens walls, smashes shop windows, kills fish ----
let SOOT_TEX=null;const SOOT=[];
function sootTex(){if(SOOT_TEX)return SOOT_TEX;const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');const r=mulberry32(19);
  for(let i=0;i<60;i++){const x=64+(r()-0.5)*60,y=40+r()*80,R=10+r()*30;const g=q.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(12,10,8,${0.25+r()*0.25})`);g.addColorStop(1,'rgba(12,10,8,0)');q.fillStyle=g;q.fillRect(0,0,128,128)}
  // the plume climbs the wall from the seat of the fire
  const g=q.createLinearGradient(0,128,0,0);g.addColorStop(0,'rgba(8,6,4,0.75)');g.addColorStop(1,'rgba(8,6,4,0)');q.fillStyle=g;q.beginPath();q.moveTo(34,128);q.bezierCurveTo(20,70,40,20,64,0);q.bezierCurveTo(88,20,108,70,94,128);q.fill();
  SOOT_TEX=new THREE.CanvasTexture(c);SOOT_TEX.colorSpace=THREE.SRGBColorSpace;return SOOT_TEX}
function nearWall(x,z,R){let best=null;const cand=bldIn(x-R-1,z-R-1,x+R+1,z+R+1);for(const b of cand){const st=styleOf(b);if(st.kind==='skip')continue;const P2=b.pts,n=b.n;
    for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<0.5)continue;const ux=(bx-ax)/L,uy=(by-ay)/L;const u=clamp((x-ax)*ux+(z-ay)*uy,0.3,L-0.3);const px=ax+ux*u,py=ay+uy*u;const d=Math.hypot(px-x,py-z);
      if(d<R&&(!best||d<best.d)){let nx=uy,ny=-ux;if(pip(P2,n,px+nx*0.3,py+ny*0.3)){nx=-nx;ny=-ny}best={d,b,x:px,z:py,nx,ny}}}}return best}
function sootWall(W,y0,pow){const w=3+pow*1.5,h=Math.min(bldTop(W.b)-y0+0.2,4.5+pow*2);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:sootTex(),transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));
  m.position.set(W.x+W.nx*0.04,y0+h/2-0.1,W.z+W.ny*0.04);m.rotation.y=Math.atan2(W.nx,W.ny);scene.add(m);SOOT.push(m);if(SOOT.length>40)scene.remove(SOOT.shift())}
function breakShopGlassNear(x,z,R){let n=0;for(const o of SHOPF_G){if(!o.glass||Math.hypot(o.x-x,o.y-z)>R+12)continue;const ry=o.g.rotation.y,c=Math.cos(ry),s=Math.sin(ry);
    o.glass.forEach((q,k)=>{const wx=o.x+q[0]*c,wz=o.y-q[0]*s;if(Math.hypot(wx-x,wz-z)>R)return;if(breakGlass({key:`shop:${o.x.toFixed(1)}:${k}`,x:wx+s*0.1,z:wz+c*0.1,y:o.g.position.y+q[1],w:q[2],h:q[3],ry}))n++})}return n}
{const _ex=explode;explode=function(x,y,z,pow){_ex(x,y,z,pow);try{const g=groundAt(x,z);const wet=g<-0.3&&y<0.6&&!onPier(x,z);
  const R=6+3*pow;for(const v of VEH){if(v.burnt||v.x>1e5||v===P.veh)continue;const d=Math.hypot(v.x-x,v.y-z);if(d<R)damageVeh(v,(1-d/R)*170*pow+20,'blast')}
  breakShopGlassNear(x,z,9*pow);
  if(wet){if(Math.random()<0.7)deadFish(x,z,pow);return}
  const W=nearWall(x,z,2.2+pow);if(W&&y<bldTop(W.b)){const y0=Math.max(groundAt(W.x+W.nx*0.6,W.z+W.ny*0.6),y-0.3);sootWall(W,y0,pow);addFire(W.x+W.nx*0.45,y0,W.z+W.ny*0.45,0.9+pow*0.4,60)}}catch(e){console.error('explode37',e)}}}

// ---- dead fish float up after a blast in the water; pick them up with E ----
const DEADFISH=[];
function deadFish(x,z,pow){const tot=FISH_SP.reduce((a,s)=>a+s.p,0);const n=1+Math.floor(Math.random()*(3+pow*2));
  for(let i=0;i<n;i++){let r=Math.random()*tot,sp=FISH_SP[0];for(const s of FISH_SP){r-=s.p;if(r<=0){sp=s;break}}const k=0.3+Math.random()*0.5;const f={sp:sp.id,L:+(sp.L[0]+(sp.L[1]-sp.L[0])*k).toFixed(2),w:+(sp.w[0]+(sp.w[1]-sp.w[0])*k*k).toFixed(2)};
    const a=Math.random()*TAU,d=1+Math.random()*4*pow;const fx=x+Math.cos(a)*d,fz=z+Math.sin(a)*d;if(groundAt(fx,fz)>-0.3)continue;const m=makeFishMesh(f);m.rotation.set(Math.PI,Math.random()*TAU,0);m.position.set(fx,-1.2,fz);scene.add(m);
    DEADFISH.push({m,f,x:fx,z:fz,t:-(1+Math.random()*2.5),life:240})}}
function updateDeadFish(dt){for(let i=DEADFISH.length-1;i>=0;i--){const D=DEADFISH[i];D.t+=dt;if(D.t>D.life){scene.remove(D.m);DEADFISH.splice(i,1);continue}if(D.t<0)continue;
  D.x+=Math.sin(CLOCK.t*0.1+i)*0.05*dt;D.m.position.set(D.x,Math.min(0.03,-1.2+D.t*0.9)+Math.sin(CLOCK.t*1.6+i)*0.02,D.z);D.m.rotation.z=Math.sin(CLOCK.t*1.1+i)*0.08}}
function deadFishNear(){if(!(P.mode==='foot'||P.mode==='swim'))return null;for(const D of DEADFISH){if(D.t<1.3)continue;if(Math.hypot(D.x-P.x,D.z-P.y)<2.2){const sp=FISH_SP.find(s=>s.id===D.f.sp)||FISH_SP[0];return {kind:'deadfish',D,label:tr(`Plocka upp den döda fisken (${sp.sv})`,`Pick up the dead fish (${sp.en})`)}}}return null}
{const _fn=findNear;findNear=function(){const b=_fn();if(b&&(b.prio||b.kind==='pickfish'))return b;const df=deadFishNear();return df||b}}
{const _di=doInteract;doInteract=function(){if(S.playing&&!S.paused){const n=findNear();if(n&&n.kind==='deadfish'){const i=DEADFISH.indexOf(n.D);if(i>=0){DEADFISH.splice(i,1);scene.remove(n.D.m);giveFish(n.D.f);blip(500,0.05);
    toast(tr('Död fisk','Dead fish'),tr('Den flyter med magen upp. Fortfarande färsk, typ.','It floats belly up. Still fresh, sort of.'),'#7ac0ff')}return}}_di()}}

// ---- eat a fish raw: E while holding it, when there is nothing else to do ----
Object.defineProperty(ITEMS.fish,'eat',{get(){return HELD.rawEat?4:undefined},configurable:true});
{const _g=give;give=function(k){HELD.rawEat=false;return _g.apply(this,arguments)}}
{const _fn=findNear;findNear=function(){const b=_fn();if(P.mode==='foot'&&HELD.kind==='fish'&&!HELD.rawEat&&!S.ride&&(!b||(b.kind==='fish'&&!b.prio)))return {kind:'eatfish',label:tr('Ät fisken rå','Eat the fish raw')};return b}}
{const _di=doInteract;doInteract=function(){if(S.playing&&!S.paused&&P.mode==='foot'&&HELD.kind==='fish'&&!HELD.rawEat){const n=findNear();if(n&&n.kind==='eatfish'){HELD.rawEat=true;HELD.left=4;HELD.sipT=0.3;
    toast(tr('Rå fisk','Raw fish'),tr('Du biter rakt i den, fjäll och allt. Det smakar hav och lera.','You bite straight into it, scales and all. It tastes of sea and mud.'),'#7ac0ff');return}}_di()}}

// ---- Systembolaget with a smashed window: help yourself, any time ----
function sysbBroken(){for(const k of RIFLE.broken)if(String(k).startsWith('shop:84.9:'))return true;return false}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='systemet'||!sysbBroken())return _ip(p);
  const take=(k,sv,en)=>({t:tr(sv,en),f:()=>{closeMenu();give(k);blip(440,0.08);toast('Systembolaget',tr('Du kliver in över glaset och tar en flaska från hyllan. Larmet är för länge sedan dött.','You step in over the glass and take a bottle off the shelf. The alarm died long ago.'),'#0b6b3a')}});
  openMenu({page:'LAZY-TEXT 216',title:'SYSTEMBOLAGET',lines:[{t:tr('Skyltfönstret är krossat. Glassplitter knastrar under fötterna och hyllorna står fulla. Ingen kommer att fråga efter legitimation.','The display window is smashed. Glass crunches underfoot and the shelves are full. Nobody is going to ask for ID.'),sub:1}],opts:[
    take('beer','Ta en starköl','Take a strong beer'),take('wine','Ta en flaska rött','Take a bottle of red wine'),take('vodka','Ta en flaska vodka','Take a bottle of vodka')]})}}

// ===== v37: bailing out of a moving or flying vehicle: it rolls on by itself and LazyBoy tumbles out =====
let BAIL37=false;
{const _lv=leaveVehicle;leaveVehicle=function(silent){const v=P.veh;if(BAIL37||!v||S.ride||v.type==='boat'||v.type==='heli'||P.mode==='heli')return _lv(silent);
  const sp=P.spd,air=!!(VP29.air&&landVeh(P.mode)),as=Math.abs(sp);if(as<4.5&&!air)return _lv(silent);
  const fa=P.a+(sp<0?Math.PI:0),V=[Math.cos(P.a)*sp,Math.sin(P.a)*sp],vy=P.vy||0,h0=P.h;BAIL37=true;try{_lv(true)}finally{BAIL37=false}
  if(air){const gV=groundAt(v.x,v.y);if(h0>gV+0.3){v.fallH=h0;v.fallVy=vy;if(v.mesh)v.mesh.position.y=h0}P.x=v.x+Math.cos(P.a+Math.PI/2)*1.4;P.y=v.y+Math.sin(P.a+Math.PI/2)*1.4;P.h=Math.max(surfAt(P.x,P.y,h0),h0)}
  if(typeof knock==='function')knock(v,[V[0]*0.92,V[1]*0.92],(Math.random()-0.5)*0.6);
  // he rolls out sideways, carrying most of the speed
  const side=v.big?3.4:v.type==='car'?1.6:0.5;P.mode='foot';P.a=fa;P.spd=as*0.6;P.vy=air?vy*0.8+0.6:Math.max(1.2,vy*0.5)+0.8;P.h+=air?0:0.4;
  S.flung=2.2+Math.min(1.2,as*0.03);S.flungV=null;S.flungRot=0;S.flungWall=0;shake=Math.max(shake,0.6);setRadioText();blip(200,0.1);
  toast(tr('Ut i farten','Bailing out'),tr(air?'Du hoppar ut mitt i luften. Marken kommer fort.':'Du kastar dig ut. Fordonet rullar vidare utan dig.',air?'You jump out in mid-air. The ground comes fast.':'You throw yourself out. The vehicle rolls on without you.'),'#ff8040')}}
{const _t=throwRider;throwRider=function(){BAIL37=true;try{return _t.apply(this,arguments)}finally{BAIL37=false}}}

// ===== v37: realistic bark: a generated atlas (pine plates, spruce scales, birch, furrowed broadleaf) with a normal map, and UVs on every trunk and branch =====
function barkAtlas(){const W=256,H=1024,NS=4;const AW=W*NS;const col=new Uint8ClampedArray(AW*H*4),hgt=new Float32Array(AW*H);
  const hsh=(x,y,s)=>{let h=(x*374761393+y*668265263+s*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
  // tileable value noise and fbm with periods px,py (in lattice cells)
  const vn=(x,y,px,py,s)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;const u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);const m=(a,p)=>((a%p)+p)%p;
    const a=hsh(m(xi,px),m(yi,py),s),b=hsh(m(xi+1,px),m(yi,py),s),c=hsh(m(xi,px),m(yi+1,py),s),d=hsh(m(xi+1,px),m(yi+1,py),s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
  const fbm=(x,y,px,py,s,o)=>{let t=0,a=0.5,f=1,n=0;for(let i=0;i<o;i++){t+=vn(x*f,y*f,px*f,py*f,s+i*17)*a;n+=a;a*=0.5;f*=2}return t/n};
  // tileable voronoi: F1, F2 and the id of the nearest cell
  const vor=(x,y,px,py,s,jit)=>{const xi=Math.floor(x),yi=Math.floor(y);let f1=9,f2=9,id=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=xi+i,cy=yi+j;const mx=((cx%px)+px)%px,my=((cy%py)+py)%py;
      const ox=cx+0.5+(hsh(mx,my,s)-0.5)*jit,oy=cy+0.5+(hsh(mx,my,s+5)-0.5)*jit;const d=Math.hypot(x-ox,y-oy);if(d<f1){f2=f1;f1=d;id=hsh(mx,my,s+9)}else if(d<f2)f2=d}return [f1,f2,id]};
  const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};const mix=(a,b,t)=>a+(b-a)*t;
  const put=(s,x,y,r,g,b,h)=>{const X=s*W+x,k=(y*AW+X);col[k*4]=r;col[k*4+1]=g;col[k*4+2]=b;col[k*4+3]=255;hgt[k]=h};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x/W,v=y/H;
    // 0: Scots pine, long grey-brown plates layered in flakes, split by deep irregular furrows with rust-coloured inner bark
    {const wx=fbm(u*5,v*3,5,3,5,3)-0.5,wy=fbm(u*5+3.1,v*3,5,3,9,3)-0.5;const [f1,f2,id]=vor(u*19+wx*2.2,v*7+wy*1.2,19,7,3,0.95);const e=f2-f1;const n1=fbm(u*24,v*24,24,24,7,4);const fw=0.14+0.26*n1;
      const plate=ss(fw*0.3,fw,e);const flake=fbm(u*48,v*160,48,160,11,3);const rough=fbm(u*96,v*256,96,256,15,3);const hcr=ss(0.6,0.75,vn(u*40,v*70,40,70,13))*ss(0.5,0.8,fbm(u*12,v*24,12,24,14,2));const layer=ss(0.3,0.75,fbm(u*20+id*7,v*14,20,14,17,3));
      const h=plate*(0.45+0.25*layer+0.2*flake+0.2*rough)-hcr*0.3*plate;const tone=0.7+0.3*id+0.45*(flake-0.5)+0.4*(rough-0.5);const warm=ss(0.55,0.85,fbm(u*4,v*6,4,6,21,3))*0.6+id*0.25;
      const pr=mix(110,132,warm)*tone,pg=mix(99,96,warm)*tone,pb=mix(90,74,warm)*tone;const inner=ss(0.5,0.0,e/fw)*ss(0.45,0.7,fbm(u*8,v*20,8,20,25,3));const fr=mix(46,132,inner),fg=mix(32,66,inner),fb=mix(26,40,inner);
      const lit=(1-hcr*0.5)*(0.86+0.28*layer);put(0,x,y,mix(fr,pr*lit,plate),mix(fg,pg*lit,plate),mix(fb,pb*lit,plate),h)}
    // 1: spruce, fine round scales, cool grey-brown
    {const [f1,f2,id]=vor(u*22,v*40,22,40,13,0.9);const e=f2-f1;const n=fbm(u*32,v*64,32,64,19,3);const sc=ss(0.0,0.22,e)*(1-f1*0.6);const h=sc*(0.6+0.4*n);const k=0.75+0.35*id+0.25*n;
      put(1,x,y,mix(48,104*k,sc),mix(40,90*k,sc),mix(36,82*k,sc),h)}
    // 2: birch, chalk white with grey bands, dark horizontal lenticels and black fissured patches
    {const n=fbm(u*8,v*20,8,20,23,4);const len=vn(u*24,v*180,24,180,29);const lent=ss(0.78,0.86,len)*ss(0.25,0.6,vn(u*10,v*180,10,180,31));const blk=ss(0.66,0.74,fbm(u*4,v*10,4,10,37,4));const crack=ss(0.55,0.9,fbm(u*30,v*12,30,12,41,3))*blk;
      let r=mix(236,214,n),g=mix(232,210,n),b=mix(222,200,n);const band=ss(0.45,0.8,vn(u*2,v*60,2,60,43))*0.12;r*=1-band;g*=1-band;b*=1-band*1.2;const dk=Math.max(lent*0.85,blk*0.9);
      put(2,x,y,mix(r,mix(42,22,crack),dk),mix(g,mix(40,20,crack),dk),mix(b,mix(36,18,crack),dk),0.7-lent*0.4-blk*0.3-crack*0.3+n*0.2)}
    // 3: broadleaf (oak, alder, ash): interlaced vertical ridges with fine cracks, grey with patches of green lichen
    {const w=fbm(u*6,v*4,6,4,47,3);const rr=fbm(u*14+w*1.5,v*2.5,14,2.5,53,4);const ridge=1-Math.abs(rr*2-1);const h0=Math.pow(ridge,1.4);const n=fbm(u*48,v*140,48,140,59,3);const cr=ss(0.74,0.82,vn(u*24,v*60,24,60,63))*h0;
      const h=h0*(0.85+0.15*n)-cr*0.3;const lich=ss(0.62,0.7,fbm(u*7,v*14,7,14,61,4))*ss(0.3,0.7,h0);const k=0.8+0.4*n;
      put(3,x,y,mix(mix(46,118,h)*k,122,lich*0.55),mix(mix(42,112,h)*k,132,lich*0.55),mix(mix(38,102,h)*k,96,lich*0.55),h)}}
  // normal map from the heights (wraps across each strip and vertically)
  const nrm=new Uint8ClampedArray(AW*H*4);const at=(s,x,y)=>hgt[(((y%H)+H)%H)*AW+s*W+(((x%W)+W)%W)];const ST=[3.2,2.4,1.2,2.8];
  for(let s=0;s<NS;s++)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(at(s,x+1,y)-at(s,x-1,y))*ST[s],dy=(at(s,x,y+1)-at(s,x,y-1))*ST[s];const l=Math.hypot(dx,dy,1);const k=(y*AW+s*W+x)*4;nrm[k]=(-dx/l*0.5+0.5)*255;nrm[k+1]=(dy/l*0.5+0.5)*255;nrm[k+2]=(1/l*0.5+0.5)*255;nrm[k+3]=255}
  const mk=(data,srgb)=>{const c=document.createElement('canvas');c.width=AW;c.height=H;c.getContext('2d').putImageData(new ImageData(data,AW,H),0,0);const t=new THREE.CanvasTexture(c);t.wrapS=THREE.ClampToEdgeWrapping;t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=true;return t};
  return {map:mk(col,true),normal:mk(nrm,false)}}
const BARK=barkAtlas();
const M_BARK=new THREE.MeshStandardMaterial({vertexColors:true,map:BARK.map,normalMap:BARK.normal,normalScale:new THREE.Vector2(1.4,1.4),roughness:0.95,metalness:0});ENV_MATS.push(M_BARK);M_BARK.userData.envK=0.8;M_BARK.onBeforeCompile=M_TREE.onBeforeCompile;
let BARK_STRIP=-1;
// trunks and branches get UVs: once round the stem across the species' strip of the atlas, and along it in proportion to the girth
try{treeGeoBuilder=(0,eval)('('+treeGeoBuilder.toString()
  .replace('const P=[],N=[],C=[];','const P=[],N=[],C=[],UV=[];')
  .replace('cyl(x0,y0,z0,x1,y1,z1,r0,r1,col,seg,col2){const g=new THREE.CylinderGeometry(r1,r0,1,seg||6,1,true).toNonIndexed();','cyl(x0,y0,z0,x1,y1,z1,r0,r1,col,seg,col2){if(BARK_STRIP>=0&&r0>=0.02)seg=Math.max(seg||6,10);const g=new THREE.CylinderGeometry(r1,r0,1,seg||6,1,true).toNonIndexed();const guv=g.attributes.uv;const _circ=Math.PI*(r0+r1);')
  .replace('const c=col2&&hash2(i,Math.round(p.getY(i)*9),3)<0.35?col2:col;const k=0.7+0.3*(p.getY(i)+0.5);C.push(c[0]*k,c[1]*k,c[2]*k)','if(BARK_STRIP>=0){const k=0.78+0.22*(p.getY(i)+0.5);C.push(k,k,k);UV.push((BARK_STRIP+0.02+guv.getX(i)*0.96)/4,(p.getY(i)+0.5)*L/_circ*0.5)}else{const c=col2&&hash2(i,Math.round(p.getY(i)*9),3)<0.35?col2:col;const k=0.7+0.3*(p.getY(i)+0.5);C.push(c[0]*k,c[1]*k,c[2]*k)}')
  .replace("g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeBoundingSphere();return g}","g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));if(UV.length*3===P.length*2)g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.computeBoundingSphere();return g}")+')');
  // the pine also had a second, thicker stub round the foot of the trunk (from the first trees): one stem only now
  makePine=(0,eval)('('+makePine.toString().replace('b.cyl(0,0,0,0,0.25,0,0.03,0.026,TC.barkL,6);','')+')');
  makePine=(0,eval)('('+makePine.toString().replace('b.cyl(0,0,0,0.006,0.68,0.012,0.028,0.014,TC.bark,6);','b.cyl(0,0,0,0.004,0.3,0.006,0.031,0.022,TC.bark,6);b.cyl(0.004,0.3,0.006,0.008,0.68,0.012,0.022,0.012,TC.bark,6);')+')');
  const sp=[[0,()=>makePine(11)],[0,()=>makePine(29)],[1,()=>makeSpruce(5)],[2,()=>makeBirch(7)],[3,()=>makeBroad(3)],[3,()=>makeBush(9)]];
  sp.forEach(([s,f],i)=>{BARK_STRIP=s;const g=f();BARK_STRIP=-1;if(g.attributes.uv){TREE_GEOS[i]=g;g.userData.bark=true}})}catch(e){BARK_STRIP=-1;console.error('bark37',e)}
{const _a=addTreeMeshes;addTreeMeshes=function(res){const n0=res.grp.children.length;_a(res);for(let i=n0;i<res.grp.children.length;i++){const m=res.grp.children[i];if(m.isInstancedMesh&&m.material===M_TREE&&m.geometry.userData.bark)m.material=M_BARK}}}

// ===== v37 Badholmen: no bush in the middle of the party, white plastic café tables and chairs, and two angry swans on the far side =====
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);if(BADH.px==null)return out;const mx=(BADH.px+(BADH.bld?BADH.bld.cx:BADH.cx))/2,my=(BADH.py+(BADH.bld?BADH.bld.cy:BADH.cy))/2;
  return out.filter(t=>t.sp===6||Math.hypot(t.x-BADH.px,t.y-BADH.py)>13&&Math.hypot(t.x-mx,t.y-my)>11)}}
function plasticChair(m){const g=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.035,0.42),m);seat.position.y=0.44;g.add(seat);
  const back=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.26,0.4,14,1,true,-Math.PI*0.42,Math.PI*0.84),m);back.rotation.y=Math.PI/2;back.position.set(-0.08,0.68,0);back.rotation.z=0.12;g.add(back);
  for(const sx of [-1,1])for(const sz of [-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.45,0.035),m);l.position.set(sx*0.19+(sx<0?-0.02:0.02),0.22,sz*0.18+sz*0.02);l.rotation.set(sz*0.08,0,-sx*0.08);g.add(l)}
  for(const sz of [-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.03,0.05),m);a.position.set(0.02,0.62,sz*0.22);g.add(a)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
function cafeTable(m,um){const g=new THREE.Group();const top=new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.45,0.03,24),m);top.position.y=0.72;g.add(top);const rim=new THREE.Mesh(new THREE.TorusGeometry(0.45,0.015,6,24),m);rim.rotation.x=Math.PI/2;rim.position.y=0.715;g.add(rim);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+0.78;const l=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.72,0.04),m);l.position.set(Math.cos(a)*0.33,0.36,Math.sin(a)*0.33);l.rotation.set(-Math.sin(a)*0.1,0,Math.cos(a)*0.1);g.add(l)}
  if(um){const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,2.3,6),m);pole.position.y=1.15;g.add(pole);const can=new THREE.Mesh(new THREE.ConeGeometry(1.15,0.42,8,1,true),um);can.position.y=2.2;g.add(can)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
function badholmenFurniture(){if(BADH.px==null||BADH.furn)return;BADH.furn=true;const white=new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:0.45,metalness:0});const um=[0xd22a2a,0x1f5aa0,0xf2c400].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:0.8,side:THREE.DoubleSide}));
  const hx=BADH.bld?BADH.bld.cx:BADH.cx,hy=BADH.bld?BADH.bld.cy:BADH.cy;const fa=Math.atan2(BADH.py-hy,BADH.px-hx);const g=new THREE.Group();let n=0;BADH.tables=[];
  for(let k=0;k<24&&n<4;k++){const a=fa+(k%2?1:-1)*(0.25+0.16*Math.floor(k/2)),d=3+(k%3)*2.2;const x=BADH.px+Math.cos(a)*d,y=BADH.py+Math.sin(a)*d;
    if(buildingAt(x,y,1.6)||groundAt(x,y)<0.4||BADH.tables.some(t=>Math.hypot(t[0]-x,t[1]-y)<3.2))continue;const gy=groundAt(x,y);const t=cafeTable(white,n%2===0?um[n%3]:null);t.position.set(x,gy,y);g.add(t);BADH.tables.push([x,y]);
    const nc=2+(n%3);for(let c=0;c<nc;c++){const ca=c*TAU/nc+n*0.7;const cx=x+Math.cos(ca)*0.85,cy=y+Math.sin(ca)*0.85;if(buildingAt(cx,cy,0.3))continue;const ch=plasticChair(white);ch.position.set(cx,groundAt(cx,cy),cy);ch.rotation.y=-ca+Math.PI+(Math.random()-0.5)*0.5;g.add(ch)}n++}
  scene.add(g);BADH.furnG=g}
// ---- the swans: a pair nesting on the far shore; come close and they charge with wings up, hissing ----
function makeSwan(){const g=new THREE.Group();const w=new THREE.MeshStandardMaterial({color:0xf4f2ec,roughness:0.75}),bk=new THREE.MeshStandardMaterial({color:0x111111,roughness:0.5}),or=new THREE.MeshStandardMaterial({color:0xe0601a,roughness:0.5});
  const body=new THREE.Mesh(new THREE.SphereGeometry(0.5,18,12),w);body.scale.set(1,0.52,0.6);body.position.y=0.28;g.add(body);const tail=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.32,10),w);tail.rotation.z=Math.PI/2+0.5;tail.position.set(-0.5,0.4,0);g.add(tail);
  const neck=new THREE.Group();neck.position.set(0.34,0.36,0);g.add(neck);const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0.12,0.28,0),new THREE.Vector3(0.02,0.56,0),new THREE.Vector3(0.1,0.74,0)]);
  const nm=new THREE.Mesh(new THREE.TubeGeometry(curve,16,0.055,8),w);neck.add(nm);const head=new THREE.Group();head.position.set(0.1,0.76,0);neck.add(head);const hm=new THREE.Mesh(new THREE.SphereGeometry(0.075,12,8),w);hm.scale.set(1.3,0.9,0.9);head.add(hm);
  const beak=new THREE.Mesh(new THREE.ConeGeometry(0.04,0.16,8),or);beak.rotation.z=-Math.PI/2-0.25;beak.position.set(0.14,-0.02,0);head.add(beak);const knob=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),bk);knob.position.set(0.075,0.0,0);head.add(knob);
  for(const z of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.012,6,4),bk);e.position.set(0.05,0.02,z*0.055);head.add(e)}
  const wings=[];for(const z of [-1,1]){const wg=new THREE.Group();wg.position.set(0.05,0.42,z*0.2);const wm=new THREE.Mesh(new THREE.SphereGeometry(0.42,14,8),w);wm.scale.set(1.05,0.22,0.5);wm.position.set(-0.1,0,z*0.12);wg.add(wm);g.add(wg);wings.push(wg)}
  const legs=[];for(const z of [-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.22,5),bk);l.position.set(0,0.06,z*0.1);g.add(l);legs.push(l)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.userData={neck,head,wings,legs,body};return g}
const SWANS=[];
function swanHiss(x,z){if(!AC)return;const t=AC.currentTime;const v=1/(1+Math.hypot(x-P.x,z-P.y)/12);const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=3200;f.Q.value=0.8;const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.32*v,t+0.08);g.gain.exponentialRampToValueAtTime(0.0005,t+0.9);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.95);
  const o=AC.createOscillator(),og=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(520,t+0.05);o.frequency.exponentialRampToValueAtTime(380,t+0.45);og.gain.setValueAtTime(0.03*v,t+0.05);og.gain.exponentialRampToValueAtTime(0.0003,t+0.5);o.connect(og);og.connect(master);o.start(t+0.05);o.stop(t+0.52)}
function initSwans(){if(SWANS.length||BADH.px==null)return;const cx=BADH.cx,cy=BADH.cy;const a=Math.atan2(cy-BADH.py,cx-BADH.px);let d=0;while(d<120&&groundAt(cx+Math.cos(a)*d,cy+Math.sin(a)*d)>-0.2)d+=1;
  const sx=cx+Math.cos(a)*(d-2),sy=cy+Math.sin(a)*(d-2);BADH.swanHome=[sx,sy];
  for(let i=0;i<2;i++){const m=makeSwan();scene.add(m);const hx=sx+Math.cos(a+Math.PI/2)*(i?2.5:-2.5)+Math.cos(a)*2,hy=sy+Math.sin(a+Math.PI/2)*(i?2.5:-2.5)+Math.sin(a)*2;SWANS.push({m,x:hx,y:hy,hx,hy,a:a+Math.PI,st:'idle',t:Math.random()*4,cd:0,tx:hx,ty:hy,h:0})}}
function updateSwans(dt){if(!SWANS.length){if(BADH.px!=null&&Math.hypot(P.x-BADH.cx,P.y-BADH.cy)<400)initSwans();return}const far=Math.hypot(P.x-BADH.cx,P.y-BADH.cy)>500;
  for(const s of SWANS){s.m.visible=!far;if(far)continue;const u=s.m.userData;const dP=Math.hypot(P.x-s.x,P.y-s.y);s.cd=Math.max(0,s.cd-dt);const onFoot=P.mode==='foot'||P.mode==='swim'||P.mode==='boat';
    if(s.st!=='angry'&&s.cd<=0&&onFoot&&dP<9&&Math.hypot(P.x-s.hx,P.y-s.hy)<16){s.st='angry';s.t=0;swanHiss(s.x,s.y);toast(tr('Svanar!','Swans!'),tr('Två svanar sträcker fram halsarna och fräser. Här är det de som bestämmer.','Two swans stretch out their necks and hiss. They are the ones in charge here.'),'#ffffff');for(const o of SWANS)if(o!==s&&o.st!=='angry'&&o.cd<=0){o.st='angry';o.t=0.3}}
    let sp=0,ta=s.a;s.t+=dt;
    if(s.st==='angry'){ta=Math.atan2(P.y-s.y,P.x-s.x);sp=dP>1.1?4.6:0;if(Math.floor(s.t*1.3)!==Math.floor((s.t-dt)*1.3))swanHiss(s.x,s.y);
      if(dP<1.2&&s.t>0.5){s.st='back';s.cd=6;swanHiss(s.x,s.y);shake=Math.max(shake,0.4);if(P.mode==='foot'&&!P.veh){const ka=Math.atan2(P.y-s.y,P.x-s.x);P.a=ka;P.spd=4;P.vy=2;P.h+=0.2;S.flung=1.4;S.flungV=null;S.flungRot=0;S.flungWall=0}
        if(typeof vox==='function')try{vox('being_weird',{cd:'swan',cdT:20})}catch(e){}toast(tr('Aj!','Ouch!'),tr('Svanen hugger dig i låret och slår med vingarna. Du ramlar baklänges.','The swan bites your thigh and beats its wings. You fall over backwards.'),'#ffffff')}
      if(s.t>9||Math.hypot(s.x-s.hx,s.y-s.hy)>28){s.st='back';s.cd=3}}
    else if(s.st==='back'){ta=Math.atan2(s.hy-s.y,s.hx-s.x);const dh=Math.hypot(s.hx-s.x,s.hy-s.y);sp=dh>0.8?1.6:0;if(dh<=0.8)s.st='idle'}
    else{if(s.t>5){s.t=0;s.tx=s.hx+(Math.random()-0.5)*6;s.ty=s.hy+(Math.random()-0.5)*6}const dt2=Math.hypot(s.tx-s.x,s.ty-s.y);if(dt2>0.4){ta=Math.atan2(s.ty-s.y,s.tx-s.x);sp=0.45}}
    let da=((ta-s.a+Math.PI*3)%TAU)-Math.PI;s.a+=clamp(da,-4*dt,4*dt);s.x+=Math.cos(s.a)*sp*dt;s.y+=Math.sin(s.a)*sp*dt;
    const g=groundAt(s.x,s.y);const wet=g<-0.15;const gy=wet?-0.12:g;s.h+=(gy-s.h)*Math.min(1,dt*6);s.m.position.set(s.x,s.h,s.y);s.m.rotation.y=-s.a;
    const ang=s.st==='angry';const fl=ang?Math.sin(CLOCK.t*14)*0.35:0;u.wings.forEach((w,i)=>{const sg=i?1:-1;w.rotation.x=sg*(ang?-1.0+fl:0);w.rotation.z=ang?0.3:0});
    u.neck.rotation.z=ang?-0.9:Math.sin(CLOCK.t*0.7+s.hx)*0.06;u.head.rotation.z=ang?0.7:0;u.legs.forEach(l=>l.visible=!wet);if(!wet&&sp>0.2)s.m.position.y+=Math.abs(Math.sin(CLOCK.t*sp*3))*0.03}}
{const _u=updateLife;updateLife=function(dt){_u(dt);try{if(BADH.px!=null&&!BADH.furn&&Math.hypot(P.x-BADH.cx,P.y-BADH.cy)<600)badholmenFurniture();updateSwans(dt)}catch(e){console.error('badh37',e)}}}

// ===== v37: grass and flowers no longer poke up through the floors of cars and buses (the vertex shader folds tufts inside a vehicle's outline away) =====
const GRASS_CARS={uC:{value:Array.from({length:6},()=>new THREE.Vector4(1e6,1e6,1,0))},uH:{value:Array.from({length:6},()=>new THREE.Vector4(0,0,0,0))}};
{const _ig=initGrass;initGrass=function(){_ig();const m=GRASS.material,_ob=m.onBeforeCompile;m.onBeforeCompile=sh=>{_ob(sh);sh.uniforms.uC=GRASS_CARS.uC;sh.uniforms.uH=GRASS_CARS.uH;
  sh.vertexShader='uniform vec4 uC[6];uniform vec4 uH[6];\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    {vec4 o0=instanceMatrix*vec4(0.,0.,0.,1.);for(int i=0;i<6;i++){vec2 d=o0.xz-uC[i].xy;vec2 l=vec2(d.x*uC[i].z+d.y*uC[i].w,-d.x*uC[i].w+d.y*uC[i].z)-uH[i].zw;if(abs(l.x)<uH[i].x&&abs(l.y)<uH[i].y)transformed*=0.;}}`)};m.customProgramCacheKey=()=>'grass37';m.needsUpdate=true}}
function updateGrassCars(){const L=[];for(const v of vNear(P.x,P.y,45)){if(!(v.type==='car'||v.big||v.kind2==='quad'||v.kind2==='heli'||v.type==='heli')||!v.mesh)continue;L.push([Math.hypot(v.x-P.x,v.y-P.y),v])}
  if(P.veh&&P.veh.mesh&&!L.some(e=>e[1]===P.veh))L.push([0,P.veh]);L.sort((a,b)=>a[0]-b[0]);
  for(let i=0;i<6;i++){const C=GRASS_CARS.uC.value[i],H=GRASS_CARS.uH.value[i];const e=L[i];if(!e){C.set(1e6,1e6,1,0);continue}const v=e[1],B=vehBox(v);if(!B){C.set(1e6,1e6,1,0);continue}
    const x=v===P.veh?P.x:v.x,y=v===P.veh?P.y:v.y,a=v===P.veh?P.a:v.a;C.set(x,y,Math.cos(a),Math.sin(a));H.set((B.x1-B.x0)/2-0.05,(B.z1-B.z0)/2-0.05,(B.x0+B.x1)/2,(B.z0+B.z1)/2)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);try{updateGrassCars()}catch(e){}}}

// ===== v37: low roofs (the Volvo 740): LazyBoy slides down in the seat until his head clears the headliner =====
const _hw37=new THREE.Vector3();
{const _k=updateKarl;updateKarl=function(dt){_k(dt);const v=P.veh;if(P.mode!=='car'||!v||v.big||!v.mesh||!karl||!karl.visible)return;const B=vehBox(v);if(!B)return;
  karl.updateMatrixWorld(true);headWorld(_hw37);if(!v._roofY||v._roofT<=0){v._roofT=0.5;_vrc.set(_vro.set(_hw37.x,_hw37.y+3,_hw37.z),_vrd.set(0,-1,0));_vrc.far=4;v.mesh.updateMatrixWorld(true);const h=_vrc.intersectObject(v.mesh,true).find(q=>{for(let o=q.object;o;o=o.parent)if(o.visible===false)return false;return !(q.object.material&&q.object.material.transparent)});
    v._roofY=h?h.point.y-v.mesh.position.y:null}v._roofT-=dt||0.016;if(v._roofY==null)return;const roof=v.mesh.position.y+v._roofY-0.09,top=_hw37.y+0.22;if(top>roof){karl.position.y-=Math.min(0.22,top-roof);karl.updateMatrixWorld(true)}}}

// ===== v37: estates and hatchbacks get a glazed tailgate (it was painted body colour), number plates sit proud of the bumper strip =====
try{carShape=(0,eval)('('+carShape.toString().replace('else if(k>=10)m=gh>0.5&&roofGlass(xm)?1:0;','else if(k>=10)m=gh>0.5&&roofGlass(xm)?1:0;if((est||hat)&&xm<P.rr-0.005&&xm>P.rg-0.03&&k>=9&&k<=11)m=1;')+')')}catch(e){console.error('carShape37',e)}
{const _mc=makeCarMesh;makeCarMesh=function(model,col,v){const g=_mc(model,col,v);try{const sh=carShape(model),hl=sh.hl,S=sh.S;const st=g.children.find(o=>o.isGroup)||g;
    // number plates: out in front of the rubber strip on black and body-coloured bumpers
    if(S.bump!=='chrome')g.traverse(o=>{if(o.isMesh&&o.material&&o.material.map&&o.material.map.image&&o.material.map.image.width===256&&o.material.map.image.height===56){const sx=Math.sign(o.position.x);if(Math.abs(o.position.x)>hl)o.position.x=sx*(hl+0.128)}})}catch(e){console.warn('rear37',e)}return g}}

// ================= v38 =================
// standing on a car no longer counts as being in the air (the pose check now sees vehicle tops)
{const _uk=updateKarl;updateKarl=function(dt){if(P.mode!=='foot'||P.veh)return _uk(dt);VT.on=1;try{return _uk(dt)}finally{VT.on=0}}}

// ---- every solid static model has a walkable top: a downward ray against the real meshes, cached per 0.5 m cell ----
const SOLID38={grid:new Map(),cache:new Map(),seen:new WeakSet(),t:-99,n:0,rc:new THREE.Raycaster(),o:new THREE.Vector3(),d:new THREE.Vector3(0,-1,0),box:new THREE.Box3()};
function solidSkipRoots(){const s=new Set();for(const v of VEH)if(v.mesh)s.add(v.mesh);for(const F of FERRIES)if(F.mesh)s.add(F.mesh);for(const B of WAX)if(B.mesh)s.add(B.mesh);for(const A of ANIMALS)if(A.mesh)s.add(A.mesh);
  if(typeof karl!=='undefined'&&karl)s.add(karl);if(CAT&&CAT.m)s.add(CAT.m);if(typeof SWANS!=='undefined')for(const w of SWANS)if(w.m)s.add(w.m);return s}
function solidIndex(){const now=CLOCK.t;if(now-SOLID38.t<3&&SOLID38.n===scene.children.length)return;SOLID38.t=now;SOLID38.n=scene.children.length;const skip=solidSkipRoots();
  const add=(o)=>{if(SOLID38.seen.has(o))return;SOLID38.seen.add(o);if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isSprite||!o.visible)return;const g=o.geometry;if(!g||!g.attributes.position||g.attributes.position.count<6)return;
    const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.every(m=>!m||m.transparent||m.blending===THREE.AdditiveBlending||m.isShaderMaterial||m.isPointsMaterial||m.isLineBasicMaterial))return;
    for(let q=o;q;q=q.parent)if(skip.has(q))return;o.updateMatrixWorld(true);const B=SOLID38.box.setFromObject(o);if(!isFinite(B.max.x))return;const w=B.max.x-B.min.x,dz=B.max.z-B.min.z;
    if(w>420||dz>420||(w<1.2&&dz<1.2)||B.max.y-B.min.y>2000)return;const e={o,x0:B.min.x,x1:B.max.x,z0:B.min.z,z1:B.max.z,y0:B.min.y,y1:B.max.y};
    for(let i=Math.floor(B.min.x/40);i<=Math.floor(B.max.x/40);i++)for(let j=Math.floor(B.min.z/40);j<=Math.floor(B.max.z/40);j++){const k=i*100003+j;let a=SOLID38.grid.get(k);if(!a)SOLID38.grid.set(k,a=[]);a.push(e)}};
  for(const c of scene.children){if(skip.has(c))continue;c.traverse(add)}}
// all upward-facing surface heights at x,y, highest first
function solidHits(x,y){const ix=Math.round(x*2),iy=Math.round(y*2),key=ix*200003+iy;let r=SOLID38.cache.get(key);if(r)return r;
  solidIndex();const L=SOLID38.grid.get(Math.floor(x/40)*100003+Math.floor(y/40));r=[];
  if(L){const cx=ix/2,cy=iy/2;SOLID38.rc.set(SOLID38.o.set(cx,900,cy),SOLID38.d);SOLID38.rc.far=2000;
    for(const e of L){if(cx<e.x0||cx>e.x1||cy<e.z0||cy>e.z1||!e.o.parent)continue;let vis=true;for(let q=e.o;q;q=q.parent)if(q.visible===false){vis=false;break}if(!vis)continue;
      for(const h of SOLID38.rc.intersectObject(e.o,false)){r.push(h.point.y)}}}
  r.sort((a,b)=>b-a);if(SOLID38.cache.size>40000)SOLID38.cache.clear();SOLID38.cache.set(key,r);return r}
// the highest solid top you could be standing on at height curH (a little step allowed)
function solidTopAt(x,y,curH,step){step=step==null?0.45:step;const r=solidHits(x,y);for(const h of r)if(h<=curH+step)return h;return null}
{const _sa=surfAt;surfAt=function(x,y,curH){const h=_sa(x,y,curH);if(curH==null||curH<h+0.9||P.mode==='boat'&&!P.veh)return h;const q=solidTopAt(x,y,curH);return q!==null&&q>h?q:h}}
// when a new building cell or chunk is added the cache may be stale near it
{const _ub=updateBCells;updateBCells=function(){const n=_ub.apply(this,arguments);if(n!==updateBCells._n){updateBCells._n=n;if(SOLID38.n!==scene.children.length)SOLID38.cache.clear()}return n}}

// ---- the eka is a rowing boat: no motor, two oars in oarlocks, the rower faces the stern; no water inside ----
const EKA={ph:0,spec:{max:2.5,acc:0.75,brk:0.9,turn:0.9,r:1.2}};
makeEka=function(){const L=4.1,B=1.45,D=0.62;const g=makeHollowHull(L,B,D,0x2a5a9a,0xf2f0ea,0.75);const wood=mat(0xb08a5a,{roughness:0.85}),white=mat(0xf2f0ea,{roughness:0.7});
  {const th=mat(0x9a7448,{roughness:0.8});for(const x of [-1.2,0.05,1.0])g.add(bx(0.24,0.045,1.3*(x>0.8?0.75:1),th,x,0.12,0))}
  // the hull opening at the gunwale writes depth only, so the sea is not drawn inside the boat
  {const k=0.95,Lh=L/2*k,Bh=B/2*k,s=new THREE.Shape();s.moveTo(Lh,0);s.bezierCurveTo(Lh*0.7,Bh*0.75,Lh*0.15,Bh,0,Bh);s.lineTo(-Lh*0.92,Bh*0.92);s.quadraticCurveTo(-Lh,Bh*0.88,-Lh,Bh*0.6);s.lineTo(-Lh,-Bh*0.6);s.quadraticCurveTo(-Lh,-Bh*0.88,-Lh*0.92,-Bh*0.92);s.lineTo(0,-Bh);s.bezierCurveTo(Lh*0.15,-Bh,Lh*0.7,-Bh*0.75,Lh,0);
    const mg=new THREE.ShapeGeometry(s,20);mg.rotateX(-Math.PI/2);const mk=new THREE.Mesh(mg,waterMaskMat());mk.position.y=D*0.55-0.04;mk.renderOrder=4.5;mk.castShadow=false;mk.userData.mask=true;g.add(mk)}
  // oarlocks and oars: each oar turns about its lock, the blade dips on the pull
  const oars=[];for(const sd of [1,-1]){const pv=new THREE.Group();pv.position.set(-0.32,D*0.55+0.04,sd*0.64);const tilt=new THREE.Group();pv.add(tilt);
    const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.026,2.45,8),wood);sh.rotation.x=Math.PI/2;sh.position.z=sd*0.55;tilt.add(sh);
    const grip=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.22,8),mat(0x6a4a2a,{roughness:0.8}));grip.rotation.x=Math.PI/2;grip.position.z=-sd*0.58;tilt.add(grip);
    const bl=bx(0.15,0.018,0.55,wood,0,0,sd*1.52);tilt.add(bl);
    pv.add(bx(0.05,0.08,0.05,mat(0x3a3a3c,{roughness:0.5,metalness:0.6}),0,-0.03,0));pv.userData={sd,tilt};g.add(pv);oars.push(pv)}
  eka38Oars({userData:{oars}},0,false);g.traverse(o=>{if(o.isMesh&&!o.userData.mask)o.castShadow=true});const root=new THREE.Group();g.position.y=-0.06;root.add(g);root.userData.oars=oars;return root};
function eka38Oars(g,ph,rowing){const s=Math.cos(ph),dip=Math.sin(ph);for(const o of g.userData.oars||[]){const sd=o.userData.sd;o.rotation.y=rowing?sd*0.5*s:sd*0.15;
  o.userData.tilt.rotation.x=sd*(rowing?0.34+0.1*Math.max(0,dip)-0.08*Math.max(0,-dip):0.2)}}
{const _vm=vehMesh;vehMesh=function(v){if(v&&v.model==='Eka'){v.spec=EKA.spec;v.wb=2.0;v.fuel=v.max=10}return _vm.apply(this,arguments)}}
function ekaRowing(){return P.mode==='boat'&&P.veh&&P.veh.model==='Eka'}
{const _s=step;step=function(dt){_s(dt);if(!ekaRowing())return;const v=P.veh;v.fuel=v.max;const pull=keys.up||keys.down||((keys.left||keys.right)&&Math.abs(P.spd)<1.2);if(pull)EKA.ph+=dt*(keys.down&&!keys.up?-4.2:4.2);else{const k=EKA.ph%TAU;EKA.ph+=Math.sin(k)*-dt*0}
  if(v.mesh)eka38Oars(v.mesh,EKA.ph,pull||Math.abs(P.spd)>0.4);
  // a soft splash at each catch
  const c=Math.floor(EKA.ph/TAU);if(pull&&c!==EKA.c){EKA.c=c;if(AC&&noiseBuf){const t=AC.currentTime;const s2=AC.createBufferSource();s2.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900;const g2=AC.createGain();g2.gain.setValueAtTime(0.06,t);g2.gain.exponentialRampToValueAtTime(0.001,t+0.4);s2.connect(f);f.connect(g2);g2.connect(master);s2.start(t,Math.random());s2.stop(t+0.45)}}}}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);if(!ekaRowing()||!karl)return;const u=karl.userData,A=u.arms,L=u.legs;const s=Math.cos(EKA.ph);const rowing=Math.abs(P.spd)>0.4||keys.up||keys.down;const k=rowing?s:0.4;
  karl.rotation.y=-P.a+Math.PI;karl.position.set(P.x+Math.cos(P.a)*0.12,P.h+EKA.y0,P.y+Math.sin(P.a)*0.12);
  for(let i=0;i<2;i++){A[i].sh.rotation.set((i?1:-1)*0.12,0,0.62+0.4*k);A[i].el.rotation.z=0.7+0.8*(1-k)/2;L[i].hip.rotation.z=1.25;L[i].knee.rotation.z=-1.0-0.3*(1-k)/2;L[i].hip.rotation.x=(i?-1:1)*0.18}
  u.torso.rotation.z=0.28*k;u.head.rotation.z=-0.2*k;applyArchie(karl)}}
EKA.y0=-0.42;
// a vehicle left in mid-air keeps falling until it hits the ground
{const _p=placeVeh;placeVeh=function(v){_p(v);if(v.fallH!=null&&v.mesh)v.mesh.position.y=v.fallH}}
{const _u=updateLife;updateLife=function(dt){_u(dt);for(const v of VEH){if(v.fallH==null)continue;v.fallVy-=9.8*dt;v.fallH+=v.fallVy*dt;const g=surfAt(v.x,v.y,v.fallH);
    if(v.fallH<=g){const hit=-v.fallVy;v.fallH=null;v.fallVy=0;v.h=g;if(hit>3){metalCrunch(Math.min(20,hit*1.5));if(Math.hypot(v.x-P.x,v.y-P.y)<40)shake=Math.max(shake,Math.min(0.8,hit/20));v.dmg=(v.dmg||0)+Math.max(0,hit*1.5-6)**2*0.6}}
    if(v.mesh)placeVeh(v)}}}
// a kickflip is a real jump now: no steering in the air, ←→ spins the board and a landing off the line throws you
{const _kf=kickflip;kickflip=function(){const t0=FLIP.t;_kf();if(FLIP.t===0&&t0<0&&P.mode==='skate'&&P.veh){VP29.air=true;VP29.airT=0;TRK.inAir=false}}}
// ---- the old Söderhamnen quay: fill the dip behind its cap so the stone deck meets the shore with no ditch ----
function quayFill38(){const old=QSEG.filter(s=>s.top===1.45&&s.w===1.5&&s.o===-0.9);if(!old.length)return null;
  for(const s of old){const mx=(s.ax+s.bx)/2,my=(s.ay+s.by)/2;let W=1.5;for(let d=1.5;d<=10;d+=0.5){W=d;if(groundAt(mx+s.nx*d,my+s.ny*d)>=1.36)break}s._W=W+0.3;s._mx=mx;s._my=my}
  for(let it=0;it<2;it++)for(const s of old){let sum=0,n=0;for(const q of old)if(Math.abs(q._mx-s._mx)<4.5&&Math.abs(q._my-s._my)<4.5){sum+=q._W;n++}s._W2=sum/n}
  const pos=[],uv=[];const tri=(p,q,r)=>{for(const v of [p,q,r]){pos.push(v[0],v[1],v[2]);uv.push(v[0]/2.2,v[2]/2.2)}};
  for(const s of old){const W=Math.max(s._W2||s._W,1.5);if(W<=1.7)continue;const T=1.446;const a0=[s.ax+s.nx*1.4,T,s.ay+s.ny*1.4],b0=[s.bx+s.nx*1.4,T,s.by+s.ny*1.4],a1=[s.ax+s.nx*W,T,s.ay+s.ny*W],b1=[s.bx+s.nx*W,T,s.by+s.ny*W];
    tri(a0,b0,b1);tri(a0,b1,a1);const ga=[a1[0],Math.min(T-0.02,groundAt(a1[0],a1[2])-0.35),a1[2]],gb=[b1[0],Math.min(T-0.02,groundAt(b1[0],b1[2])-0.35),b1[2]];tri(a1,b1,gb);tri(a1,gb,ga);s.w=W}
  quayIndex();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  const m=new THREE.MeshStandardMaterial({map:graniteTex(),color:0xc9c5bd,roughness:0.95,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;return mesh}
{const _mq=makeQuay;makeQuay=function(){const g=_mq();try{const f=quayFill38();if(f)g.add(f)}catch(e){console.error('quay38',e)}return g}}
// what he wears and holds is placed again after every late change to his body (tumbling, climbing, rowing, air tricks), so it stays on him
{const _k=updateKarl;updateKarl=function(dt){_k(dt);if(!karl||typeof itemAttach!=='function')return;if(S.flung>0||CLB.t>=0||TRK.on||ekaRowing()||S.flungRot){karl.updateMatrixWorld(true);try{itemAttach()}catch(e){}}}}

// ===== v39: one continuous harbour wall along the OpenStreetMap coastline (straight runs, mitred corners, no holes) =====
const QUAY39_OSM=[[281.6,-8],[284.4,1.8],[288.7,16.4],[291.2,24.6],[293.6,32.8],[293.6,39.8],[293.5,49.4],[293.5,58.2],[293.5,61.8],[291.3,74.9],[290.4,79.9],[288.6,81.9],[287.9,86.9],[287,93],[286,99.5],[285.6,102.1],[276.8,107.9],[207.8,95.2],[156.8,85.7],[140.8,136.5],[121.2,143],[90.3,144.2],[84.4,143.8],[26.1,128.2],[13.4,126.3],[5.2,126.3],[-0.7,128.2],[-4.6,131.1],[-24,164],[-28.6,170.8],[-35.3,181.9]];
function quay39Line(){const O=QUAY39_OSM,n=O.length;const segs=[];
  for(let i=0;i+1<n;i++){const [ax,ay]=O[i],[bx,by]=O[i+1];const L=Math.hypot(bx-ax,by-ay);let nx=-(by-ay)/L,ny=(bx-ax)/L;const mx=(ax+bx)/2,my=(ay+by)/2;if(groundAt(mx+nx*6,my+ny*6)<groundAt(mx-nx*6,my-ny*6)){nx=-nx;ny=-ny}// n points to land
    // where the terrain's own shoreline is along this run: the wall face goes just outside it
    const ds=[];const K=Math.max(2,Math.ceil(L/2));for(let k=0;k<=K;k++){const t=k/K,x=ax+(bx-ax)*t,y=ay+(by-ay)*t;let off=null;for(let d=-6;d<=8;d+=0.25){if(groundAt(x-nx*d,y-ny*d)<-0.25){off=d;break}}if(off!==null)ds.push(off)}
    ds.sort((a,b)=>a-b);let off=ds.length?ds[Math.floor(ds.length*0.75)]:0;off=clamp(off+0.4,-4,6);segs.push({ax:ax-nx*off,ay:ay-ny*off,bx:bx-nx*off,by:by-ny*off,nx,ny})}
  // mitred corners: intersect neighbouring runs
  const F=[[segs[0].ax,segs[0].ay]];for(let i=0;i+1<segs.length;i++){const s=segs[i],t=segs[i+1];const d1=[s.bx-s.ax,s.by-s.ay],d2=[t.bx-t.ax,t.by-t.ay];const den=d1[0]*d2[1]-d1[1]*d2[0];let p;
    if(Math.abs(den)<1e-3*Math.hypot(...d1)*Math.hypot(...d2)||Math.abs(den)/(Math.hypot(...d1)*Math.hypot(...d2))<0.17)p=[(s.bx+t.ax)/2,(s.by+t.ay)/2];else{const u=((t.ax-s.ax)*d2[1]-(t.ay-s.ay)*d2[0])/den;p=[s.ax+d1[0]*u,s.ay+d1[1]*u];if(Math.hypot(p[0]-s.bx,p[1]-s.by)>8)p=[(s.bx+t.ax)/2,(s.by+t.ay)/2]}F.push(p)}
  const l=segs[segs.length-1];F.push([l.bx,l.by]);
  // vertex normals toward land
  const N=F.map((p,i)=>{const a=segs[Math.max(0,i-1)],b=segs[Math.min(segs.length-1,i)];let x=a.nx+b.nx,y=a.ny+b.ny;const L=Math.hypot(x,y)||1;return [x/L,y/L]});return {F,N,segs}}
function makeQuay39(){const BOT=-2.2;const grp=new THREE.Group();const {F,N}=quay39Line();const n=F.length;
  const iC=QUAY39_OSM.findIndex(p=>p[0]===121.2);// west of this corner the deck eases down to the ground
  const run=[0];for(let i=1;i<n;i++)run.push(run[i-1]+Math.hypot(F[i][0]-F[i-1][0],F[i][1]-F[i-1][1]));
  let T=F.map((p,i)=>{if(i<=iC)return 1.45;const g=Math.max(groundAt(p[0]+N[i][0]*4.5,p[1]+N[i][1]*4.5),groundAt(p[0]+N[i][0]*2.5,p[1]+N[i][1]*2.5))+0.04;return lerp(1.45,clamp(g,0.75,1.45),sstep(0,18,run[i]-run[iC]))});
  for(let it=0;it<3;it++)T=T.map((t,i)=>i<=iC?t:(T[Math.max(0,i-1)]+t*2+T[Math.min(n-1,i+1)])/4);
  // the deck runs inland until it meets ground at its own height
  let W=F.map((p,i)=>{let w=3.2;for(let d=3.2;d<=12;d+=0.4){w=d;if(groundAt(p[0]+N[i][0]*d,p[1]+N[i][1]*d)>=T[i]-0.06)break}return w+0.4});
  for(let it=0;it<2;it++)W=W.map((w,i)=>Math.max(w,(W[Math.max(0,i-1)]+W[Math.min(n-1,i+1)])/2*0.9));
  const I=F.map((p,i)=>{const k=1/Math.max(0.55,1);return [p[0]+N[i][0]*W[i]*k,p[1]+N[i][1]*W[i]*k]});
  // a mitre: the face corner pushed along the bisector so the wall keeps its thickness
  const pos=[],uv=[];const quad=(p0,p1,p2,p3,u0,u1,v0,v1)=>{pos.push(...p0,...p1,...p2,...p0,...p2,...p3);uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)};
  const bol=[],rails=[];for(let i=0;i+1<n;i++){const a=F[i],b=F[i+1],c=I[i],d=I[i+1],ta=T[i],tb=T[i+1];const u0=run[i]/2,u1=run[i+1]/2;
    quad([a[0],BOT,a[1]],[b[0],BOT,b[1]],[b[0],tb,b[1]],[a[0],ta,a[1]],u0,u1,0,1.8);
    pos.push(a[0],ta,a[1],b[0],tb,b[1],d[0],tb,d[1],a[0],ta,a[1],d[0],tb,d[1],c[0],ta,c[1]);for(const q of [a,b,d,a,d,c])uv.push(q[0]/2.2,q[1]/2.2);
    const ga=Math.min(ta-0.02,groundAt(c[0],c[1])-0.35),gb=Math.min(tb-0.02,groundAt(d[0],d[1])-0.35);quad([d[0],gb,d[1]],[c[0],ga,c[1]],[c[0],ta,c[1]],[d[0],tb,d[1]],u1,u0,0,0.5);
    const L=run[i+1]-run[i];const sx=N[i][0]+N[i+1][0],sy=N[i][1]+N[i+1][1],sl=Math.hypot(sx,sy)||1;quayAddSeg(a[0],a[1],b[0],b[1],sx/sl,sy/sl,Math.max(ta,tb),-0.05,Math.max(W[i],W[i+1])+0.2);
    for(let s=Math.ceil(run[i]/14)*14;s<run[i+1];s+=14){const t=(s-run[i])/L;if(s<6||s>run[n-1]-6)continue;bol.push([a[0]+(b[0]-a[0])*t+N[i][0]*0.5,a[1]+(b[1]-a[1])*t+N[i][1]*0.5,ta+(tb-ta)*t])}
    const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(mx<162&&mx>118&&my>60)rails.push([a[0]+N[i][0]*0.35,a[1]+N[i][1]*0.35,ta,b[0]+N[i+1][0]*0.35,b[1]+N[i+1][1]*0.35,tb])}
  for(const k of [0,n-1]){const a=F[k],c=I[k],t=T[k];quad([a[0],BOT,a[1]],[c[0],BOT,c[1]],[c[0],t,c[1]],[a[0],t,a[1]],0,1.5,0,1.8)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  const m=new THREE.MeshStandardMaterial({map:graniteTex(),color:0xe0dcd4,roughness:0.93,side:THREE.DoubleSide});const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;mesh.castShadow=true;grp.add(mesh);
  const iron=new THREE.MeshStandardMaterial({color:0x1e1f21,roughness:0.6,metalness:0.4});for(const [x,y,t] of bol){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,0.55,10),iron);c.position.set(x,t+0.27,y);grp.add(c);const h=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,6),iron);h.position.set(x,t+0.55,y);grp.add(h)}
  for(const [ax,ay,ta,bx,by,tb] of rails){const L=Math.hypot(bx-ax,by-ay);if(L<0.2)continue;const r=new THREE.Mesh(new THREE.BoxGeometry(L,0.05,0.05),iron);r.position.set((ax+bx)/2,(ta+tb)/2+1.0,(ay+by)/2);r.rotation.y=-Math.atan2(by-ay,bx-ax);grp.add(r);
    const k=Math.max(1,Math.round(L/2));for(let j=0;j<=k;j++){const t=j/k;const p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.0,6),iron);p.position.set(ax+(bx-ax)*t,ta+(tb-ta)*t+0.5,ay+(by-ay)*t);grp.add(p)}}
  quayIndex();window.QUAY39=F;return grp}
makeQuay=function(){QSEG.length=0;return makeQuay39()};

// ---- E always gets you out of a vehicle, even next to a petrol pump or a bus stop; Enter still uses what is nearby ----
const EXIT39={e:false};
addEventListener('keydown',e=>{EXIT39.e=e.code==='KeyE'},true);
{const _fn=findNear;findNear=function(){const b=_fn();if(EXIT39.e&&P.veh&&!S.ride&&b&&b.kind!=='exit'){const keep=b;
    // ask again without the nearby things: the exit entry is the fallback when nothing else is near
    const P0=POIS.slice();POIS.length=0;let r;try{r=_fn()}finally{POIS.push(...P0)}if(r&&r.kind==='exit')return r;return keep}return b}}

// ===== v39: Kabyssen, the bar under the red awnings of Waxholms Hotell: dance music, drinks and dancing =====
const KAB={u:-12.8,v:10.6,x:0,y:0,on:false};
function kabLevel(){if(!KAB.on)return 0;const d=Math.hypot(P.x-KAB.x,P.y-KAB.y);return d>110?0:0.95*(1-sstep(14,110,d))}
function addKabyssen(){if(!HOTEL.g||KAB.on)return;KAB.on=true;[KAB.x,KAB.y]=hotelW(KAB.u,KAB.v);const g=HOTEL.g;let f0=1.2;g.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===30.6&&o.geometry.parameters.height===0.3)f0=o.position.y+0.12});KAB.f0=f0;
  // the name on the wall under the awnings, white on navy, lit at night
  const sg=textPlane('KABYSSEN',6.4,0.9,'bold % Georgia,serif','#f4f0e4','#14284a');sg.position.set(-12.8,f0+3.55,7.56);g.add(sg);KAB.sign=sg.material;
  // a little bar counter at the west end and a dance floor between the tables
  const wood=mat(0x5a3a22,{roughness:0.6}),top=mat(0x2a2a2c,{roughness:0.3,metalness:0.3});const bar=new THREE.Group();bar.add(bx(3.2,1.05,0.6,wood,0,0.52,0));bar.add(bx(3.4,0.06,0.75,top,0,1.08,0));
  for(let k=0;k<6;k++){const b=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.28,8),mat([0x2a6a2a,0x7a3a10,0xd8d8d0][k%3],{roughness:0.15}));b.position.set(-1.2+k*0.45,1.25,0.1);bar.add(b)}bar.position.set(-26.4,f0,8.5);bar.rotation.y=Math.PI/2;g.add(bar);
  const df=new THREE.Mesh(new THREE.PlaneGeometry(4.2,3.2),new THREE.MeshStandardMaterial({color:0x222226,roughness:0.25,metalness:0.2}));df.rotation.x=-Math.PI/2;df.position.set(-12.8,f0+0.035,10.4);g.add(df);
  // coloured party bulbs along the awnings' front edge
  const cols=[0xff3030,0x30ff60,0x3080ff,0xffd020,0xff40e0];KAB.bulbs=[];for(let k=0;k<26;k++){const m=new THREE.MeshBasicMaterial({color:cols[k%5]});const b=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),m);b.position.set(-27.8+k*1.18,f0+2.15+Math.sin(k*0.9)*0.06,11.35);g.add(b);KAB.bulbs.push(m)}
  const L=new THREE.PointLight(0xff40c0,0,14,1.6);L.position.set(-12.8,f0+2.4,10.4);g.add(L);KAB.light=L;
  POIS.push({kind:'kabyssen',name:'Kabyssen',x:KAB.x,y:KAB.y,r:5})}
{const _ah=addHotel;addHotel=function(){const r=_ah.apply(this,arguments);try{addKabyssen()}catch(e){console.error('kab',e)}return r}}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='kabyssen')return tr('Kabyssen: köp en drink eller dansa','Kabyssen: buy a drink or dance');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='kabyssen')return _ip(p);
  const dr=(k,pr,sv,en)=>({t:tr(`${sv} (${pr} kr)`,`${en} (${pr} kr)`),dis:S.money<pr,f:()=>{pay(pr);closeMenu();give(k);toast('Kabyssen',tr('Du tappar upp själv och lägger pengarna i glasburken. Basen dunkar i bröstet.','You pour it yourself and drop the money in the glass jar. The bass thumps in your chest.'),'#ff60e0')}});
  openMenu({page:'LAZY-TEXT 272 · KABYSSEN',title:'KABYSSEN',lines:[{t:tr('Under de röda markiserna blinkar färgade lampor och dansmusiken pumpar ut över hamnen. Dansgolvet är tomt, men baren är öppen: "Blanda själv. Pengarna i burken."','Coloured bulbs blink under the red awnings and the dance music pumps out over the harbour. The dance floor is empty, but the bar is open: "Mix it yourself. Money in the jar."'),sub:1}],opts:[
    dr('beer',45,'En stor stark','A large strong beer'),dr('cock_gt',59,'Gin och tonic','Gin and tonic'),dr('cock_blue',62,'Blue Lagoon','Blue Lagoon'),dr('cock_sunrise',65,'Tequila Sunrise','Tequila Sunrise'),
    {t:tr('Dansa','Dance'),f:()=>{closeMenu();startDance()}}]})}}
// the radio gives way to Kabyssen's dance music near the terrace
{const _rh=radioHere;radioHere=function(){const k=kabLevel();if(k>0.03){const b=typeof partyLevel==='function'?partyLevel():0;if(k>=b)return {l:k,w:'Kabyssen',party:true}}return _rh()}}
{const _u=updateLife;updateLife=function(dt){_u(dt);if(!KAB.on)return;const d=Math.hypot(P.x-KAB.x,P.y-KAB.y);if(d>300)return;const t=CLOCK.t,n=TOD.night||0;
  KAB.bulbs.forEach((m,i)=>{const on=Math.sin(t*4+i*1.7)>-0.2;m.color.setHex(on?[0xff3030,0x30ff60,0x3080ff,0xffd020,0xff40e0][(i+Math.floor(t*2))%5]:0x222222)});
  KAB.light.intensity=(0.6+n*5)*(0.6+0.4*Math.sin(t*6.3));KAB.light.color.setHSL((t*0.15)%1,0.9,0.55);if(KAB.sign){KAB.sign.emissive=KAB.sign.emissive||new THREE.Color();KAB.sign.emissive.setHex(0xffffff);KAB.sign.emissiveMap=KAB.sign.map;KAB.sign.emissiveIntensity=n*0.5}}}
// ---- E anywhere on the tennis courts starts a game on the nearest court ----
{const _fn=findNear;findNear=function(){const b=_fn();if(P.mode!=='foot'||P.veh||(b&&b.kind!=='poi'&&b.kind!=='berry'))return b;if(typeof TCF==='undefined'||typeof TENNIS==='undefined'||TENNIS.on)return b;
  const dx=P.x-TCF.x,dy=P.y-TCF.y,ca=Math.cos(TCF.a),sa=Math.sin(TCF.a);const s=dx*ca+dy*sa,v=-dx*sa+dy*ca;if(Math.abs(s)>TCF.L/2+1||Math.abs(v)>TCF.W/2+1)return b;
  if(b&&b.kind==='poi'&&b.p.kind==='tennis')return b;let best=null,bd=1e9;for(const p of POIS)if(p.kind==='tennis'){const d=Math.hypot(p.x-P.x,p.y-P.y);if(d<bd){bd=d;best=p}}
  if(!best||(b&&b.kind==='poi'&&Math.hypot(b.p.x-P.x,b.p.y-P.y)<2))return b;return {kind:'poi',p:best,label:poiLabel(best)}}}

// ===== v39: a more natural fall: the body pitches over rather than spinning like a log, arms and legs flail in the air,
// he slides and rolls a little on the ground, lies still, then pushes himself up onto his knees and stands =====
const FALL39={on:false,rot:0,roll:0,t:0,v0:0,tumble:false};
{const _k=updateKarl;updateKarl=function(dt){_k(dt);if(!karl)return;const F=FALL39;
  if(!(S.flung>0&&P.mode==='foot'&&!P.veh)){if(F.on){F.on=false;karl.rotation.set(0,-P.a,0);karl.rotation.order='XYZ'}return}
  if(!F.on){F.on=true;F.rot=0;F.roll=0;F.t=0;F.v0=Math.abs(S.flungV??P.spd??0);F.tumble=F.v0>13;F.dur=S.flung}
  F.t+=dt;const air=!!S.flungAir,v=Math.abs(S.flungV||0),u=karl.userData,A=u.arms,L=u.legs;const up=0.5;
  // pitch: towards face down; a fast fall gets one full roll head over heels first
  const target=F.tumble?-Math.PI/2-TAU:-Math.PI/2;
  if(air){const rate=F.tumble?6.5:2.6+F.v0*0.08;F.rot=Math.max(target,F.rot-rate*dt)}
  else if(S.flung>0.45){const k=Math.min(1,dt*7);const near=F.rot<=-Math.PI/2-Math.PI?target:-Math.PI/2;F.rot+=(near-F.rot)*k;if(near===-Math.PI/2)F.tumble=false}
  const lift=S.flung<0.45?sstep(0.45,0.0,S.flung):0;// getting up
  const rot=lerp(F.rot,0,lift);
  // a sideways roll while sliding, dying away
  F.roll=air?F.roll*Math.exp(-2*dt):F.roll+(v*0.9*dt)*(S.flung>0.9?1:0);const rl=(S.flung>0.9&&!air?Math.sin(F.roll)*0.45*Math.min(1,v/5):0)*(1-lift);
  karl.rotation.order='YZX';karl.rotation.set(rl,-P.a,rot);
  const flat=Math.min(1,Math.abs(Math.sin(rot)));karl.position.y=P.h+(air?up*(0.4+0.6*flat):0.13*flat);
  const t=F.t,ph=i=>i?Math.PI:0;
  for(let i=0;i<2;i++){const sg=i?-1:1;
    if(air){A[i].sh.rotation.set(sg*0.75,0,1.9+0.6*Math.sin(t*9+ph(i)));A[i].el.rotation.z=0.5+0.4*Math.sin(t*8+ph(i)+1);
      L[i].hip.rotation.z=0.35+0.45*Math.sin(t*7+ph(i));L[i].knee.rotation.z=-0.5-0.5*Math.max(0,Math.sin(t*7+ph(i)+0.8));L[i].hip.rotation.x=sg*0.22;u.head.rotation.z=-0.35}
    else if(lift>0){const kk=Math.sin(lift*Math.PI);A[i].sh.rotation.set(sg*0.25,0,lerp(1.1,0.1,lift));A[i].el.rotation.z=lerp(0.9,0.15,lift);
      L[i].hip.rotation.z=1.35*kk*(i?0.6:1);L[i].knee.rotation.z=-2.0*kk*(i?0.6:1);L[i].hip.rotation.x=0;u.head.rotation.z=0.2*(1-lift)}
    else if(S.flung>0.9){A[i].sh.rotation.set(sg*0.9,0,2.5);A[i].el.rotation.z=0.3;L[i].hip.rotation.z=0.08;L[i].knee.rotation.z=-0.15;L[i].hip.rotation.x=sg*0.15;u.head.rotation.z=-0.25}
    else{A[i].sh.rotation.set(sg*0.5,0,i?2.2:1.0);A[i].el.rotation.z=i?0.4:1.3;L[i].hip.rotation.z=i?0.05:0.55;L[i].knee.rotation.z=i?-0.1:-1.0;L[i].hip.rotation.x=sg*0.12;u.head.rotation.z=0.15}}
  u.torso.rotation.z=air?-0.15+0.1*Math.sin(t*5):0;applyArchie(karl);karl.updateMatrixWorld(true);try{itemAttach()}catch(e){}}}

// ================= v40 =================
// ---- Kabyssen: walk on the terrace deck, E anywhere on it, the sign above the awnings, music only close by, its own dance floor ----
function kabUV(x,y){const c=Math.cos(HOTEL.a),s=Math.sin(HOTEL.a),dx=x-HOTEL.x,dy=y-HOTEL.y;return [dx*c+dy*s,-dx*s+dy*c]}
function onKabDeck(x,y){if(!KAB.on)return false;const [u,v]=kabUV(x,y);return u>-28.1&&u<2.5&&v>7.5&&v<13.6}
kabLevel=function(){if(!KAB.on)return 0;const d=Math.hypot(P.x-KAB.x,P.y-KAB.y);return d>55?0:0.95*(1-sstep(7,55,d))};
{const _s=surfAt;surfAt=function(x,y,curH){const h=_s(x,y,curH);if(KAB.on&&onKabDeck(x,y)){const t=KAB.f0+0.03;if(curH==null||curH>t-1.2)return Math.max(h,t)}return h}}
{const _fn=findNear;findNear=function(){const b=_fn();if(P.mode!=='foot'||P.veh||!KAB.on||!onKabDeck(P.x,P.y))return b;if(b&&b.kind==='poi'&&b.p.kind==='kabyssen')return b;
  if(b&&b.kind==='poi'&&Math.hypot(b.p.x-P.x,b.p.y-P.y)<2)return b;const p=POIS.find(q=>q.kind==='kabyssen');return p?{kind:'poi',p,label:poiLabel(p)}:b}}
function cafeChair40(seatM,ironM){const c=new THREE.Group();c.add(bx(0.42,0.04,0.42,seatM,0,0.45,0));for(let k=0;k<5;k++)c.add(bx(0.06,0.34,0.025,seatM,-0.16+k*0.08,0.68,-0.2));c.add(bx(0.44,0.04,0.03,seatM,0,0.86,-0.2));
  for(const x of [-0.18,0.18])for(const z of [-0.18,0.18])c.add(bx(0.03,0.45,0.03,ironM,x,0.225,z));for(const x of [-0.19,0.19])c.add(bx(0.03,0.46,0.03,ironM,x,0.66,-0.2));return c}
{const _ak=addKabyssen;addKabyssen=function(){const was=KAB.on;_ak();if(was||!KAB.on||!KAB.sign)return;const g=HOTEL.g;const sg=g.children.find(o=>o.material===KAB.sign);if(sg)sg.position.y=KAB.f0+4.55;
  // the table that stood where the dance floor is goes; the white cubes round the others become proper café chairs
  const seat=mat(0xf2f0ea,{roughness:0.5}),iron=mat(0x26282a,{roughness:0.45,metalness:0.5});
  for(const t of g.children.slice()){if(!t.isGroup||t.children.length!==4||Math.abs(t.position.z-10.6)>0.01)continue;if(Math.abs(t.position.x+11.2)<0.2){g.remove(t);continue}
    for(const q of t.children.slice(2)){const c=cafeChair40(seat,iron);c.position.set(q.position.x*1.05,0,0);c.rotation.y=q.position.x>0?-Math.PI/2:Math.PI/2;t.remove(q);t.add(c)}}
  const df=g.children.find(o=>o.isMesh&&o.geometry.parameters&&o.geometry.parameters.width===4.2&&o.geometry.parameters.height===3.2);if(df)df.position.x=-11.2;if(KAB.light)KAB.light.position.x=-11.2}}
// dancing at Kabyssen happens on Kabyssen's own floor under the awnings, with the bulbs and the camera circling there
{const _sd=startDance;startDance=function(){if(P.mode!=='foot')return;if(KAB.on&&Math.hypot(P.x-KAB.x,P.y-KAB.y)<40){DANCE.on=true;DANCE.t=0;DANCE.kab=true;P.spd=0;
    const [x,y]=hotelW(-11.2,10.4);P.x=x;P.y=y;P.h=KAB.f0+0.03;P.a=Math.PI/2+HOTEL.a;DANCE.cam=P.a;
    toast('Kabyssen',tr('Basen dunkar under markiserna och de färgade lamporna blinkar i takt. Du har hela dansgolvet för dig själv. (Pilarna eller E slutar.)','The bass thumps under the awnings and the coloured bulbs blink in time. You have the whole dance floor to yourself. (Arrows or E stop.)'),'#ff60e0');return}
  DANCE.kab=false;return _sd()}}
{const _c=updateCamera;updateCamera=function(dt){if(DANCE.on&&DANCE.kab){const a=DANCE.cam+Math.sin(DANCE.t*0.25)*1.1;const r=4.2;camera.up.set(0,1,0);camera.position.set(P.x+Math.cos(a)*r,P.h+1.8,P.y+Math.sin(a)*r);camera.lookAt(P.x,P.h+1.0,P.y);return}_c(dt)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);if(!(DANCE.on&&DANCE.kab&&KAB.light))return;const t=DANCE.t;KAB.light.intensity=3.5+2.5*Math.max(0,Math.sin(t*TAU*2.1));KAB.light.color.setHSL((t*0.4)%1,0.95,0.55)}}
// ---- Jonas's recorded cat: a "hello" when a cat comes up and sits, the attack sound when one flies at you ----
{const _h=catHiss;catHiss=function(strong){if(strong&&vox('cat_attack',{over:true,cd:'catatkS',cdT:9,vol:0.85}))return;if(!strong&&VOX.cd.catatkS>CLOCK.t)return;return _h.apply(this,arguments)}}
{const _u=updateCat;updateCat=function(dt){const st=CAT.m?CAT.st:null;_u(dt);if(CAT.m&&st==='come'&&CAT.st==='sit')vox('cat_hello',{over:true,cd:'cathello',cdT:12,vol:0.9})}}
{const _u=updateMintCats;updateMintCats=function(dt){const was=MINT.cats.map(c=>c.st);_u(dt);MINT.cats.forEach((c,i)=>{if(was[i]!=='look'&&c.st==='look')vox('cat_hello',{over:true,cd:'cathello',cdT:12,vol:0.8})})}}
// ---- the parked cars along the harbour edge stand about seven metres further inland ----
{const _p=populate;populate=function(){const r=_p.apply(this,arguments);try{const nx=-0.959,ny=-0.284;
  for(const v of VEH){if(v.type!=='car'||v.ridden||v.own)continue;const s=(v.x-147)*0.284+(v.y-118)*-0.959;const d=(v.x-147)*0.959+(v.y-118)*0.284;if(s<-2||s>30||d<-3||d>6)continue;
    vRemove(v);v.x+=nx*7;v.y+=ny*7;vAdd(v);if(v.mesh)placeVeh(v)}}catch(e){console.error('harbour cars',e)}return r}}
// ---- Söderhamnen bus stop by the harbour ----
{const _a=addExtraPOIs;addExtraPOIs=function(){_a.apply(this,arguments);if(!BUSSTOPS.some(b=>b.name==='Söderhamnen')){let x=137,y=84;const nr=nearRoad(x,y,20,null);if(nr){let dx=x-nr.x,dy=y-nr.y,L=Math.hypot(dx,dy);if(L<0.3){dx=-Math.sin(nr.a);dy=Math.cos(nr.a);L=1}x=nr.x+dx/L*(nr.rd.hw+1.0);y=nr.y+dy/L*(nr.rd.hw+1.0)}BUSSTOPS.push({name:'Söderhamnen',x,y})}}}
// ---- bus shelters (busskurar) at the stops on Vaxön: steel frame, glass back and sides, an advert box, a bench and a flat roof ----
let VAXON=null;function onVaxon(x,y){if(!VAXON){VAXON=new Uint8Array(CW*CHH);const i0=Math.floor((HOTEL.x-REG.x0)/CS),j0=Math.floor((HOTEL.y-REG.y0)/CS);const Q=[j0*CW+i0];VAXON[Q[0]]=1;
    while(Q.length){const k=Q.pop();const i=k%CW,j=(k/CW)|0;for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){const ii=i+di,jj=j+dj;if(ii<0||jj<0||ii>=CW||jj>=CHH)continue;const kk=jj*CW+ii;if(VAXON[kk]||COV[kk]===0)continue;VAXON[kk]=1;Q.push(kk)}}}
  const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++){const k=(j+dj)*CW+i+di;if(VAXON[k])return true}return false}
let SHELTER_PARTS=null;
function makeBusShelter(){const g=new THREE.Group();const fr=mat(0x2e4a3e,{roughness:0.45,metalness:0.55}),roof=mat(0x3a3d40,{roughness:0.6,metalness:0.3});
  const glass=new THREE.MeshStandardMaterial({color:0xcfe2ea,roughness:0.05,metalness:0.1,transparent:true,opacity:0.28,depthWrite:false,side:THREE.DoubleSide});
  const L=3.4,D=1.4,H=2.25;
  for(const x of [-L/2,L/2])for(const z of [-D/2,D/2])g.add(bx(0.07,H,0.07,fr,x,H/2,z));
  g.add(bx(L+0.07,0.07,0.07,fr,0,H-0.03,-D/2));g.add(bx(L+0.07,0.07,0.07,fr,0,H-0.03,D/2));g.add(bx(L,0.05,0.05,fr,0,0.12,-D/2));
  // the back wall: three glass panes with a rail across
  for(let k=0;k<3;k++){const p=new THREE.Mesh(new THREE.PlaneGeometry(L/3-0.06,H-0.3),glass);p.position.set(-L/3+k*L/3,0.15+(H-0.3)/2,-D/2);g.add(p)}for(const x of [-L/6,L/6])g.add(bx(0.04,H-0.1,0.04,fr,x,H/2,-D/2));
  g.add(bx(L,0.035,0.035,fr,0,1.05,-D/2+0.02));
  // one glass side, and at the other end an advert box lit from inside
  {const p=new THREE.Mesh(new THREE.PlaneGeometry(D-0.08,H-0.3),glass);p.rotation.y=Math.PI/2;p.position.set(L/2,0.15+(H-0.3)/2,0);g.add(p)}
  {const cv=document.createElement('canvas');cv.width=256;cv.height=384;const c=cv.getContext('2d');const gr=c.createLinearGradient(0,0,0,384);gr.addColorStop(0,'#1d5fa8');gr.addColorStop(1,'#0c2c5a');c.fillStyle=gr;c.fillRect(0,0,256,384);
    c.fillStyle='#f4d020';c.beginPath();c.arc(128,150,70,0,TAU);c.fill();c.fillStyle='#ffffff';c.font='bold 46px Arial';c.textAlign='center';c.fillText('SOMMAR',128,290);c.font='bold 30px Arial';c.fillText('i skärgården',128,330);c.font='22px Arial';c.fillText('Waxholmsbolaget',128,366);
    const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const am=new THREE.MeshStandardMaterial({map:t,roughness:0.3,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0.15});
    const box=bx(0.16,1.7,D-0.1,fr,-L/2,1.1,0);g.add(box);for(const s of [-1,1]){const ad=new THREE.Mesh(new THREE.PlaneGeometry(D-0.25,1.5),am);ad.rotation.y=s*Math.PI/2;ad.position.set(-L/2+s*0.085,1.1,0);g.add(ad)}g.userData.ad=am}
  // the roof, sloping a little to the back, with a fascia
  {const r=bx(L+0.35,0.08,D+0.4,roof,0,H+0.06,0.05);r.rotation.x=-0.04;g.add(r);g.add(bx(L+0.36,0.16,0.04,fr,0,H+0.02,D/2+0.25))}
  // the bench
  {const w=mat(0x8a5a32,{roughness:0.8});g.add(bx(L-0.8,0.05,0.36,w,0.25,0.47,-D/2+0.28));g.add(bx(L-0.8,0.18,0.03,w,0.25,0.7,-D/2+0.08));for(const x of [-0.9,1.4])g.add(bx(0.05,0.45,0.32,fr,x,0.23,-D/2+0.28))}
  g.traverse(o=>{if(o.isMesh&&o.material!==glass)o.castShadow=true});return g}
const SHELTERS=[];
{const _b=buildPOIMeshes;buildPOIMeshes=function(){_b.apply(this,arguments);try{for(const p of POIS){if(p.kind!=='bus'||!onVaxon(p.x,p.y))continue;const nr=nearRoad(p.x,p.y,25,null);if(!nr)continue;
    let dx=p.x-nr.x,dy=p.y-nr.y,L=Math.hypot(dx,dy);if(L<0.3){dx=-Math.sin(nr.a);dy=Math.cos(nr.a);L=1}dx/=L;dy/=L;
    let ok=null;for(const sd of [1,-1])for(const along of [2.6,-2.6,4.5,-4.5]){const off=nr.rd.hw+1.6;const x=nr.x+dx*sd*off+Math.cos(nr.a)*along,y=nr.y+dy*sd*off+Math.sin(nr.a)*along;
      const q=nearRoad(x,y,3,null);if(!ok&&!buildingAt(x,y,1.9)&&groundAt(x,y)>0.3&&(!q||q.d>0.5))ok={x,y,sd}}
    if(!ok)continue;const m=makeBusShelter();const fa=Math.atan2(-dy*ok.sd,-dx*ok.sd);// local +z faces the road
    m.position.set(ok.x,groundAt(ok.x,ok.y),ok.y);m.rotation.y=Math.atan2(-dx*ok.sd,-dy*ok.sd);scene.add(m);SHELTERS.push({x:ok.x,y:ok.y,a:fa,m})}}catch(e){console.error('shelters',e)}}}
// a shelter is solid at its frame: you walk in from the front
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli')return w;for(const s of SHELTERS){const dx=x-s.x,dy=y-s.y;if(Math.abs(dx)>4||Math.abs(dy)>4)continue;
    const ca=Math.cos(s.a),sa=Math.sin(s.a);const f=dx*ca+dy*sa,l=-dx*sa+dy*ca;// f: towards the road, l: along it
    if(Math.abs(l)<1.75+r*0.5&&f>-0.75-r*0.5&&f<-0.55+r*0.5)return 'bld';if(Math.abs(f+0.05)<0.7&&Math.abs(Math.abs(l)-1.7)<0.12+r*0.5)return 'bld'}return null}}
// ---- Winbergs by the harbour: café tables and chairs out towards the water; Skarpö toast, ice cream and beer ----
ITEMS.toast={sv:'Skarpötoast',en:'Skarpö toast',eat:5};if(ARMP.sandwich)ARMP.toast=ARMP.sandwich;GRIP.toast=GRIP.sandwich||{g:0,r:0.03};
SIP_L.toast=['Varmt bröd, smält ost och skinka. Smöret rinner ner för handleden.','Hot bread, melted cheese and ham. The butter runs down your wrist.'];
THROW_L.toast=[['Toasten landar med osten nedåt. Måsarna har fest.','The toast lands cheese side down. The gulls throw a party.']];
{const _m=makeItemMesh;makeItemMesh=function(k){if(k!=='toast')return _m.apply(this,arguments);const g=new THREE.Group();const crust=mat(0xb07a3a,{roughness:0.85}),crumb=mat(0xe2c48a,{roughness:0.9}),ch=mat(0xf2c23a,{roughness:0.5}),ham=mat(0xd88a86,{roughness:0.7});
  for(const y of [0.0,0.03]){const s=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.014,0.1),[crust,crust,crust,crumb,crust,crust]);s.position.y=y;g.add(s)}
  const c=new THREE.Mesh(new THREE.BoxGeometry(0.115,0.006,0.104),ch);c.position.y=0.012;g.add(c);const h=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.006,0.09),ham);h.position.y=0.019;g.add(h);
  const d=new THREE.Mesh(new THREE.BoxGeometry(0.01,0.02,0.1),crumb);d.position.set(0.0,0.015,0);g.add(d);g.rotation.y=0.3;return g}}
const WINB={on:false};
function addWinbergs(){const b=BLD.find(q=>q.name==='Winbergs');if(!b||WINB.on)return;WINB.on=true;const p=b.pts;
  // the side facing the water: the edge whose outward normal points most towards lower ground further out
  let best=null;for(let k=0;k<b.n;k++){const x0=p[k*2],y0=p[k*2+1],x1=p[((k+1)%b.n)*2],y1=p[((k+1)%b.n)*2+1];const L=Math.hypot(x1-x0,y1-y0);if(L<5)continue;const tx=(x1-x0)/L,ty=(y1-y0)/L;let nx=ty,ny=-tx;const mx=(x0+x1)/2,my=(y0+y1)/2;if((mx+nx-b.cx)*nx+(my+ny-b.cy)*ny<0){nx=-nx;ny=-ny}
    let w=0;for(const r of [15,25,35,45])if(groundAt(mx+nx*r,my+ny*r)<-0.4)w+=1;w+=ny*0.5;if(!best||w>best.w)best={w,x0,y0,tx,ty,nx,ny,L}}
  const E=best;WINB.E=E;const at=(t,n)=>[E.x0+E.tx*t+E.nx*n,E.y0+E.ty*t+E.ny*n];const ang=Math.atan2(E.ty,E.tx);
  const g=new THREE.Group();scene.add(g);const tab=mat(0xf4f2ec,{roughness:0.45}),iron=mat(0x1f3a2c,{roughness:0.5,metalness:0.5}),seat=mat(0x2e5a3c,{roughness:0.6});
  const chair=()=>{const c=new THREE.Group();c.add(bx(0.42,0.04,0.42,seat,0,0.45,0));c.add(bx(0.42,0.36,0.035,seat,0,0.7,-0.2));for(const x of [-0.18,0.18])for(const z of [-0.18,0.18])c.add(bx(0.03,0.45,0.03,iron,x,0.225,z));for(const x of [-0.18,0.18])c.add(bx(0.03,0.5,0.03,iron,x,0.7,-0.2));return c};
  const spots=[];for(const t of [2.2,5.8,9.4])for(const n of [2.8,6.0]){const t2=t+(n>4?1.6:0);if(t2>E.L-1)continue;const [x,y]=at(t2,n);if(buildingAt(x,y,1.0)||surfAt(x,y,3)<0.3)continue;spots.push([x,y])}
  for(const [x,y] of spots){const h=surfAt(x,y,3);const t=new THREE.Group();t.add(vcyl(0.42,0.42,0.04,tab,20).translateY(0.74));t.add(vcyl(0.035,0.05,0.72,iron,8).translateY(0.36));t.add(vcyl(0.22,0.25,0.03,iron,12).translateY(0.015));
    for(let k=0;k<4;k++){const a=k*Math.PI/2+0.4,c=chair();c.position.set(Math.cos(a)*0.72,0,Math.sin(a)*0.72);c.rotation.y=-a-Math.PI/2;t.add(c)}
    // a parasol on every other table
    if(spots.indexOf(spots.find(s=>s[0]===x&&s[1]===y))%2===0){t.add(vcyl(0.02,0.02,2.3,iron,6).translateY(1.15));const pm=new THREE.Mesh(new THREE.ConeGeometry(1.35,0.5,8,1,true),mat(0xf2ece0,{roughness:0.8,side:THREE.DoubleSide}));pm.position.y=2.2;t.add(pm)}
    t.position.set(x,h,y);t.rotation.y=-ang;g.add(t)}
  // the name over the door side
  {const sg=textPlane('WINBERGS',3.6,0.6,'bold % Georgia,serif','#f4f0e4','#5a1a14');const [x,y]=at(E.L/2,0.08);sg.position.set(x,surfAt(x,y,3)+2.9,y);sg.rotation.y=-Math.atan2(E.ny,E.nx)+Math.PI/2;scene.add(sg)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const [px,py]=at(E.L/2,4.2);WINB.x=px;WINB.y=py;WINB.spots=spots;POIS.push({kind:'winbergs',name:'Winbergs',x:px,y:py,r:7.5})}
{const _a=addCustomPlaces;addCustomPlaces=function(){_a.apply(this,arguments);try{addWinbergs()}catch(e){console.error('winbergs',e)}}}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='winbergs')return tr('Winbergs: toast, glass och öl','Winbergs: toast, ice cream and beer');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='winbergs')return _ip(p);
  const buy=(k,pr,sv,en,ts,te)=>({t:tr(`${sv} (${pr} kr)`,`${en} (${pr} kr)`),dis:S.money<pr,f:()=>{pay(pr);closeMenu();give(k);toast('Winbergs',tr(ts,te),'#f4d27a')}});
  openMenu({page:'LAZY-TEXT 274 · WINBERGS',title:'WINBERGS',lines:[{t:tr('Det gamla huset vid hamnen. Bord och stolar står framdukade ut mot vattnet och det luktar rostat bröd från luckan. Ingen bakom disken, bara en skylt: "Ta själv. Betala i burken."','The old house by the harbour. Tables and chairs are set out towards the water and there is a smell of toast from the hatch. Nobody behind the counter, just a sign: "Help yourself. Pay in the jar."'),sub:1}],opts:[
    buy('toast',49,'Skarpötoast','Skarpö toast','Den är varm och knaprig. Osten har runnit ut över kanterna.','It is hot and crisp. The cheese has run out over the edges.'),
    buy('icecream',15,'En glass','An ice cream','Du tar en ur frysboxen. Papperet är frostigt.','You take one from the chest freezer. The wrapper is frosty.'),
    buy('beer',39,'En stor stark','A large strong beer','Kall ur kylen. Du sätter dig vid ett bord och tittar ut över hamnen.','Cold from the fridge. You sit at a table and look out over the harbour.')]})}}
// ---- bark and leaf textures for the apple trees and the big oak ----
// bark: plates split by fissures that run up the stem, grey-brown with lichen; a bump map from the same drawing
function barkTex40(seed,base,fiss,lich,plateW){const W=256,H=512,r=mulberry32(seed);const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  const bv=document.createElement('canvas');bv.width=W;bv.height=H;const b=bv.getContext('2d');c.fillStyle=base;c.fillRect(0,0,W,H);b.fillStyle='#909090';b.fillRect(0,0,W,H);
  // plates
  for(let i=0;i<260;i++){const x=r()*W,y=r()*H,w=plateW*(0.6+r()*0.8),h=w*(1.4+r()*2.2);const l=Math.round((r()-0.5)*34);c.fillStyle=`rgba(${128+l},${120+l},${108+l},0.16)`;c.fillRect(x,y,w,h);b.fillStyle=`rgba(255,255,255,${0.12+r()*0.15})`;b.fillRect(x,y,w,h)}
  // fissures: wandering dark lines up the trunk, wrapping round
  for(let i=0;i<Math.round(W/plateW*1.6);i++){let x=r()*W;const wd=1.5+r()*2.5;c.strokeStyle=fiss;b.strokeStyle='#101010';c.lineWidth=b.lineWidth=wd;c.beginPath();b.beginPath();let y=-10;c.moveTo(x,y);b.moveTo(x,y);
    while(y<H+10){y+=8+r()*18;x+=(r()-0.5)*plateW*0.5;c.lineTo(x,y);b.lineTo(x,y)}c.stroke();b.stroke()}
  // cross cracks
  for(let i=0;i<120;i++){const x=r()*W,y=r()*H,L=plateW*(0.3+r()*0.6);c.strokeStyle=fiss;b.strokeStyle='#202020';c.lineWidth=b.lineWidth=1+r();c.beginPath();c.moveTo(x,y);c.lineTo(x+L,y+(r()-0.5)*4);c.stroke();b.beginPath();b.moveTo(x,y);b.lineTo(x+L,y+(r()-0.5)*4);b.stroke()}
  // lichen and moss
  for(let i=0;i<70;i++){const x=r()*W,y=r()*H,R=2+r()*7;c.fillStyle=r()<0.6?lich:'rgba(92,110,52,0.55)';c.beginPath();c.ellipse(x,y,R,R*(0.6+r()*0.6),r()*3,0,TAU);c.fill()}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;const bt=new THREE.CanvasTexture(bv);bt.wrapS=bt.wrapT=THREE.RepeatWrapping;return {map:t,bump:bt}}
// leaf cards: a cluster of many small leaves with light and shade, twigs between them
function leafTex40(seed,N,nLeaves,leafL,shape,cols,fruit){const r=mulberry32(seed);const cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d');
  c.strokeStyle='rgba(70,52,36,0.9)';for(let i=0;i<9;i++){const a=r()*TAU;c.lineWidth=1+r()*2;c.beginPath();c.moveTo(N/2,N/2);c.quadraticCurveTo(N/2+Math.cos(a+0.4)*N*0.2,N/2+Math.sin(a+0.4)*N*0.2,N/2+Math.cos(a)*N*0.42,N/2+Math.sin(a)*N*0.42);c.stroke()}
  for(let i=0;i<nLeaves;i++){const a=r()*TAU,d=Math.pow(r(),0.55)*N*0.45;const x=N/2+Math.cos(a)*d,y=N/2+Math.sin(a)*d*0.92;const L=leafL*(0.75+r()*0.5),W=L*0.5;
    // leaves further in are darker: the inside of the crown is in shade
    const sh=0.55+0.45*(d/(N*0.45))*r()+0.1*(y<N/2?1:0);const col=cols[Math.floor(r()*cols.length)];const k=Math.min(1.15,sh);
    c.save();c.translate(x,y);c.rotate(r()*TAU);const gr=c.createLinearGradient(-L/2,0,L/2,0);gr.addColorStop(0,`rgb(${Math.round(col[0]*k*0.8)},${Math.round(col[1]*k*0.8)},${Math.round(col[2]*k*0.8)})`);gr.addColorStop(1,`rgb(${Math.round(col[0]*k)},${Math.round(col[1]*k)},${Math.round(col[2]*k)})`);c.fillStyle=gr;
    c.beginPath();shape(c,L,W,r);c.fill();c.strokeStyle='rgba(30,50,15,0.4)';c.lineWidth=0.7;c.beginPath();c.moveTo(-L/2,0);c.lineTo(L/2,0);c.stroke();
    c.strokeStyle='rgba(220,240,170,0.18)';c.beginPath();c.moveTo(-L/2,-0.5);c.lineTo(L*0.3,-W*0.25);c.stroke();c.restore()}
  if(fruit)for(let i=0;i<fruit.n;i++){const a=r()*TAU,d=r()*N*0.36;const x=N/2+Math.cos(a)*d,y=N/2+Math.sin(a)*d;const R=fruit.r*(0.8+r()*0.4);const gr=c.createRadialGradient(x-R*0.35,y-R*0.35,R*0.1,x,y,R);gr.addColorStop(0,fruit.hi);gr.addColorStop(1,fruit.col);c.fillStyle=gr;c.beginPath();c.arc(x,y,R,0,TAU);c.fill()}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const LEAF_APPLE=(c,L,W)=>{c.moveTo(-L/2,0);c.bezierCurveTo(-L*0.2,-W*1.05,L*0.3,-W*0.8,L/2,0);c.bezierCurveTo(L*0.3,W*0.8,-L*0.2,W*1.05,-L/2,0)};
const LEAF_OAK=(c,L,W,r)=>{c.moveTo(-L/2,0);const n=4;for(let i=0;i<=n;i++){const u=-L/2+L*(i+0.5)/(n+1);const w=W*(0.55+0.45*Math.sin(Math.PI*(i+1)/(n+2)));c.quadraticCurveTo(u-L*0.08,-w*1.25,u+L*0.06,-w*0.55)}c.lineTo(L/2,0);
  for(let i=n;i>=0;i--){const u=-L/2+L*(i+0.5)/(n+1);const w=W*(0.55+0.45*Math.sin(Math.PI*(i+1)/(n+2)));c.quadraticCurveTo(u+L*0.08,w*1.25,u-L*0.06,w*0.55)}c.closePath()};
appleLeafMat=function(){if(APPLE_LEAF)return APPLE_LEAF;const t=leafTex40(4711,512,620,26,LEAF_APPLE,[[70,118,40],[84,132,46],[58,100,34],[96,140,58]],{n:16,r:6.5,col:'#7e9a2c',hi:'#d8e070'});
  APPLE_LEAF=new THREE.MeshStandardMaterial({map:t,alphaTest:0.4,side:THREE.DoubleSide,roughness:0.8});return APPLE_LEAF};
appleBarkMat=function(){if(APPLE_BARK)return APPLE_BARK;const b=barkTex40(77,'#5e5246','rgba(28,22,18,0.85)','rgba(150,160,130,0.55)',18);b.map.repeat.set(1,1.5);b.bump.repeat.set(1,1.5);
  APPLE_BARK=new THREE.MeshStandardMaterial({map:b.map,bumpMap:b.bump,bumpScale:2.2,roughness:0.98});return APPLE_BARK};
// ---- the big oak in the middle of the roundabout by the harbour ----
const OAK40={x:152,y:52,r:0.75};
function makeBigOak(seed){const r=mulberry32(seed);const g=new THREE.Group();const bk=barkTex40(404,'#4a443c','rgba(18,14,12,0.9)','rgba(140,150,120,0.5)',14);bk.map.repeat.set(2,3);bk.bump.repeat.set(2,3);
  const bark=new THREE.MeshStandardMaterial({map:bk.map,bumpMap:bk.bump,bumpScale:3.5,roughness:1});
  const leaf=new THREE.MeshStandardMaterial({map:leafTex40(505,512,560,30,LEAF_OAK,[[62,96,36],[74,108,40],[52,84,30],[88,118,50]]),alphaTest:0.42,side:THREE.DoubleSide,roughness:0.82});
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);const wood=[],cards=[];
  const limb=(a,b,r0,r1)=>{const d=V().subVectors(b,a);const L=d.length();const geo=new THREE.CylinderGeometry(r1,r0,L,r0>0.2?12:r0>0.08?8:5,1,false);const m=new THREE.Mesh(geo,bark);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());g.add(m)};
  const card=(p,s)=>{for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s*0.95),leaf);m.position.copy(p);m.rotation.set((r()-0.5)*1.3,k*Math.PI/3+r()*0.6,(r()-0.5)*0.9);g.add(m)}cards.push(p.clone())};
  // the trunk flares at the foot and leans a little
  const top=V(0.25,3.4,-0.15);limb(V(0,-0.3,0),V(0.05,0.6,0),0.95,0.66);limb(V(0.05,0.6,0),top,0.66,0.5);
  const grow=(p,dir,len,rad,depth)=>{const e=p.clone().addScaledVector(dir,len);e.y+=len*0.06*(depth<2?-1:1);limb(p,e,rad,rad*0.72);
    if(depth===0){card(e.clone().add(V(0,0.35,0)),2.6+r()*0.8);card(p.clone().lerp(e,0.55).add(V(0,0.6,0)),2.2+r()*0.6);return}
    const n=depth>=2?3:2+Math.floor(r()*2);for(let k=0;k<n;k++){const az=Math.atan2(dir.z,dir.x)+(k-(n-1)/2)*0.9+(r()-0.5)*0.5;const el=Math.asin(Math.max(-0.2,Math.min(0.9,dir.y)))+(r()-0.3)*0.5;
      const d2=V(Math.cos(az)*Math.cos(el),Math.sin(el),Math.sin(az)*Math.cos(el));grow(e,d2,len*(0.62+r()*0.15),rad*0.68,depth-1)}
    if(depth===1)card(e.clone().add(V(0,0.5,0)),2.8)};
  const n=5;for(let k=0;k<n;k++){const az=k/n*TAU+(r()-0.5)*0.6,el=0.35+r()*0.35;grow(top,V(Math.cos(az)*Math.cos(el),Math.sin(el),Math.sin(az)*Math.cos(el)),3.6+r()*1.0,0.36,3)}
  grow(top,V(0.1,1,0.05).normalize(),3.2,0.34,3);
  // fill the crown so it reads as one mass from far away
  for(let i=0;i<26;i++){const a=r()*TAU,d=2+r()*5.5;card(V(Math.cos(a)*d,8+r()*4.5-d*0.3,Math.sin(a)*d),3.2)}
  const m=mergeStatic(g);const cy=9;m.traverse(o=>{if(!o.isMesh||o.material!==leaf)return;const P=o.geometry.attributes.position,Nn=o.geometry.attributes.normal;for(let j=0;j<P.count;j++){const x=P.getX(j),y=P.getY(j)-cy,z=P.getZ(j);const l=Math.hypot(x,y*1.4,z)||1;Nn.setXYZ(j,x/l*0.7,y*1.4/l*0.7+0.35,z/l*0.7)}Nn.needsUpdate=true});
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return m}
{const _a=addCustomPlaces;addCustomPlaces=function(){_a.apply(this,arguments);try{const t=makeBigOak(1994);t.position.set(OAK40.x,groundAt(OAK40.x,OAK40.y)-0.05,OAK40.y);t.rotation.y=0.7;scene.add(t);OAK40.m=t}catch(e){console.error('oak',e)}}}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli')return w;if(Math.hypot(x-OAK40.x,y-OAK40.y)<OAK40.r+r*0.6&&P.h<groundAt(OAK40.x,OAK40.y)+3)return 'bld';return null}}
// ---- the eka: Shift pulls harder and faster ----
{const _s=step;step=function(dt){if(ekaRowing()){const hard=!!keys.shift;EKA.spec.max=hard?4.0:2.5;EKA.spec.acc=hard?1.3:0.75;if(hard&&(keys.up||keys.down))EKA.ph+=dt*(keys.down&&!keys.up?-2.6:2.6)}_s(dt)}}
// ---- Microfun: a small, light and fast runabout at the sauna jetty on Skarpö ----
SPEC2.microfun={max:24,top:22.2,acc:17,brk:5,turn:1.35,r:1.4};
{const _vm=vehMesh;vehMesh=function(v){if(v&&v.model==='Microfun'){const g=new THREE.Group();const m=makeSpeedboatMesh(v.col);m.scale.set(0.6,0.9,0.82);m.position.x=-0.46;g.add(m);g.userData=m.userData;
    const nm=textPlane('MICROFUN',1.1,0.18,'bold italic % Arial,sans-serif','#1a1a1c',null);for(const sd of [1,-1]){const q=nm.clone();q.position.set(0.55,0.52,sd*0.93);q.rotation.y=sd>0?0:Math.PI;g.add(q)}return g}return _vm.apply(this,arguments)}}
{const _a=addExtraPOIs;addExtraPOIs=function(){_a.apply(this,arguments);try{let x=1249,y=-651;if(groundAt(x,y)>-0.6){let best=null;for(let r=2;r<30&&!best;r+=1.5)for(let k=0;k<24;k++){const a=k/24*TAU,xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r;if(groundAt(xx,yy)<-0.8&&!onPier(xx,yy)){best=[xx,yy];break}}if(best)[x,y]=best}
  const v=makeVeh('boat',x,y,-0.6,mulberry32(1249));boatKind(v,'speed',mulberry32(1249));v.model='Microfun';v.kind2='speed';v.spec=SPEC2.microfun;v.col=0xd8441c;v.own=true;v.fuel=v.max=30;vAdd(v);VEH.push(v)}catch(e){console.error('microfun',e)}}}
// ================= v40: ground materials. Each near terrain chunk gets a weight map (rock, asphalt, gravel/dirt, the rest grass and
// forest floor) and the shader lays tiled close-up textures over the painted colours: grass blades, granite with lichen, asphalt
// aggregate, gravel on soil. Each also has a height channel that bumps the surface. They fade out with distance so nothing tiles far off. =================
function tnoise40(N,P,seed){const r=mulberry32(seed);const g=new Float32Array(P*P);for(let i=0;i<P*P;i++)g[i]=r();const out=new Float32Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const fx=x/N*P,fy=y/N*P;const i=Math.floor(fx),j=Math.floor(fy);let u=fx-i,v=fy-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
    const a=g[(j%P)*P+i%P],b=g[(j%P)*P+(i+1)%P],c=g[((j+1)%P)*P+i%P],d=g[((j+1)%P)*P+(i+1)%P];out[y*N+x]=a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}return out}
function fbm40(N,seed,oct){const o=new Float32Array(N*N);let amp=0.5,tot=0;for(let k=0;k<oct;k++){const n=tnoise40(N,4<<k,seed+k*17);for(let i=0;i<N*N;i++)o[i]+=n[i]*amp;tot+=amp;amp*=0.55}for(let i=0;i<N*N;i++)o[i]/=tot;return o}
// a tileable canvas: fn(c,x,y) is drawn nine times round the tile so the edges wrap
function tileCanvas40(N,base,draw){const cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d');c.fillStyle=base;c.fillRect(0,0,N,N);
  const hv=document.createElement('canvas');hv.width=hv.height=N;const h=hv.getContext('2d');h.fillStyle='#808080';h.fillRect(0,0,N,N);
  draw((fn)=>{for(const dx of [-N,0,N])for(const dy of [-N,0,N]){c.save();h.save();c.translate(dx,dy);h.translate(dx,dy);fn(c,h);c.restore();h.restore()}},c,h);return {cv,hv,c,h}}
function finishTex40(T,N,noise,nAmp,hNoise){const im=T.c.getImageData(0,0,N,N),hm=T.h.getImageData(0,0,N,N);const D=im.data,HD=hm.data;let mr=0,mg=0,mb=0;
  for(let i=0;i<N*N;i++){const k=noise?(1+(noise[i]-0.5)*nAmp):1;D[4*i]=Math.min(255,D[4*i]*k);D[4*i+1]=Math.min(255,D[4*i+1]*k);D[4*i+2]=Math.min(255,D[4*i+2]*k);
    D[4*i+3]=Math.max(1,Math.min(255,HD[4*i]*(hNoise?0.7+hNoise[i]*0.6:1)));mr+=D[4*i];mg+=D[4*i+1];mb+=D[4*i+2]}
  // straight to a DataTexture: a canvas would premultiply the height kept in alpha
  const t=new THREE.DataTexture(new Uint8Array(D.buffer.slice(0)),N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=ANISO;t.colorSpace=THREE.NoColorSpace;t.needsUpdate=true;
  return {t,mean:new THREE.Vector3(mr/N/N/255,mg/N/N/255,mb/N/N/255)}}
const GROUND40=(()=>{const N=512,O={};
  // grass: thousands of blades, light and dark, a little straw and clover, dark soil between
  {const r=mulberry32(11);const T=tileCanvas40(N,'#5a7436',(rep)=>{for(let i=0;i<16000;i++){const x=r()*N,y=r()*N,L=3+r()*9,a=r()*TAU,cu=(r()-0.5)*0.6;const t=r();
      const col=t<0.05?[150,146,92]:t<0.45?[74+r()*22,106+r()*26,44+r()*12]:[96+r()*30,132+r()*30,58+r()*16];const w=0.7+r()*1.1;const hl=Math.round(110+r()*140);
      rep((c,h)=>{c.strokeStyle=`rgb(${col[0]|0},${col[1]|0},${col[2]|0})`;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a+cu)*L*0.5,y+Math.sin(a+cu)*L*0.5,x+Math.cos(a+cu*2)*L,y+Math.sin(a+cu*2)*L);c.stroke();
        h.strokeStyle=`rgb(${hl},${hl},${hl})`;h.lineWidth=w;h.beginPath();h.moveTo(x,y);h.quadraticCurveTo(x+Math.cos(a+cu)*L*0.5,y+Math.sin(a+cu)*L*0.5,x+Math.cos(a+cu*2)*L,y+Math.sin(a+cu*2)*L);h.stroke()})}
    for(let i=0;i<120;i++){const x=r()*N,y=r()*N;rep((c,h)=>{for(let k=0;k<3;k++){const a=k*TAU/3+r();c.fillStyle='#5c8a3a';c.beginPath();c.ellipse(x+Math.cos(a)*3,y+Math.sin(a)*3,3.4,2.6,a,0,TAU);c.fill();h.fillStyle='#d0d0d0';h.beginPath();h.ellipse(x+Math.cos(a)*3,y+Math.sin(a)*3,3.4,2.6,a,0,TAU);h.fill()}})}});
    O.grass=finishTex40(T,N,fbm40(N,21,4),0.35,null);O.grass.scale=2.6}
  // granite: pink feldspar, white quartz and black mica grains, cracks, grey and black crust lichen
  {const r=mulberry32(12);const T=tileCanvas40(N,'#8c867e',(rep)=>{
    // broad tonal drift: pinkish feldspar-rich zones and darker weathered patches
    for(let i=0;i<70;i++){const x=r()*N,y=r()*N,R=30+r()*110;const t=r();const col=t<0.4?'rgba(158,140,128,0.22)':t<0.75?'rgba(112,108,102,0.22)':'rgba(176,172,164,0.18)';
      rep((c,h)=>{const gr=c.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.beginPath();c.arc(x,y,R,0,TAU);c.fill()})}
    // fine mineral grains, low contrast
    for(let i=0;i<9000;i++){const x=r()*N,y=r()*N,R=0.5+r()*1.4;const t=r();const col=t<0.3?'rgba(176,146,130,0.4)':t<0.55?'rgba(214,210,202,0.4)':t<0.72?'rgba(52,48,44,0.4)':'rgba(120,114,106,0.35)';const hl=Math.round(118+r()*24);
      rep((c,h)=>{c.fillStyle=col;c.fillRect(x,y,R,R*(0.6+r()*0.8));h.fillStyle=`rgb(${hl},${hl},${hl})`;h.fillRect(x,y,R,R)})}
    for(let i=0;i<3;i++){let x=r()*N,y=r()*N,a=r()*TAU;const pts=[[x,y]];for(let k=0;k<10;k++){a+=(r()-0.5)*0.9;x+=Math.cos(a)*9;y+=Math.sin(a)*9;pts.push([x,y])}const w=0.5+r()*0.4;
      rep((c,h)=>{c.strokeStyle='rgba(56,52,48,0.32)';h.strokeStyle='#6a6a6a';c.lineWidth=w;h.lineWidth=w*1.4;for(const g of [c,h]){g.beginPath();pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}})}
    // crust lichens: flat, ragged-edged patches built from many specks; pale grey-green, black, now and then orange
    for(let cl=0;cl<16;cl++){const cx=r()*N,cy=r()*N;for(let i=0;i<7;i++){const x=cx+(r()-0.5)*110,y=cy+(r()-0.5)*110,R=4+r()*16;const t=r();
      const col=t<0.55?[166,172,154]:t<0.88?[50,48,44]:[192,140,64];const n=14+(r()*18|0);const sp=[];for(let k=0;k<n;k++){const a=r()*TAU,d=Math.sqrt(r())*R;sp.push([x+Math.cos(a)*d,y+Math.sin(a)*d,R*(0.12+r()*0.22)])}
      rep((c)=>{c.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},0.2)`;for(const q of sp){c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.fill()}})}}
    for(let i=0;i<10;i++){const x=r()*N,y=r()*N,R=6+r()*14;rep((c,h)=>{c.fillStyle='rgba(84,98,48,0.35)';for(let k=0;k<5;k++){c.beginPath();c.arc(x+(r()-0.5)*R,y+(r()-0.5)*R,R*(0.3+r()*0.4),0,TAU);c.fill()}})}});
    O.rock=finishTex40(T,N,fbm40(N,31,5),0.32,fbm40(N,32,4));O.rock.scale=4.2}
  // asphalt: fine aggregate, darker tar patches, hairline cracks
  {const r=mulberry32(13);const T=tileCanvas40(N,'#4c4c4a',(rep)=>{for(let i=0;i<22000;i++){const x=r()*N,y=r()*N,R=0.7+r()*1.8;const l=Math.round(58+r()*42);const hl=Math.round(120+r()*60);rep((c,h)=>{c.fillStyle=`rgb(${l},${l},${l-3})`;c.fillRect(x,y,R,R);h.fillStyle=`rgb(${hl},${hl},${hl})`;h.fillRect(x,y,R,R)})}
    for(let i=0;i<10;i++){const x=r()*N,y=r()*N,R=20+r()*50;rep((c)=>{c.fillStyle='rgba(30,30,32,0.22)';c.beginPath();c.ellipse(x,y,R,R*(0.4+r()*0.6),r()*3,0,TAU);c.fill()})}
    for(let i=0;i<4;i++){let x=r()*N,y=r()*N,a=r()*TAU;const pts=[[x,y]];for(let k=0;k<10;k++){a+=(r()-0.5)*1.2;x+=Math.cos(a)*10;y+=Math.sin(a)*10;pts.push([x,y])}rep((c,h)=>{c.strokeStyle='rgba(20,20,20,0.7)';h.strokeStyle='#303030';c.lineWidth=1;h.lineWidth=2;for(const g of [c,h]){g.beginPath();pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}})}});
    O.asph=finishTex40(T,N,fbm40(N,41,4),0.3,null);O.asph.scale=2.4}
  // gravel on soil: rounded stones with light tops and shadows, in greys and browns
  {const r=mulberry32(14);const T=tileCanvas40(N,'#6e5e48',(rep)=>{for(let i=0;i<2600;i++){const x=r()*N,y=r()*N,R=2.5+r()*7,e=0.6+r()*0.4,a=r()*TAU;const t=r();const base=t<0.4?[130,124,116]:t<0.7?[150,136,112]:t<0.85?[104,98,92]:[176,166,148];const l=0.8+r()*0.4;
      rep((c,h)=>{c.fillStyle='rgba(30,26,20,0.5)';c.beginPath();c.ellipse(x+1.5,y+1.8,R,R*e,a,0,TAU);c.fill();const gr=c.createRadialGradient(x-R*0.35,y-R*0.35,R*0.1,x,y,R);gr.addColorStop(0,`rgb(${Math.min(255,base[0]*l*1.25)|0},${Math.min(255,base[1]*l*1.25)|0},${Math.min(255,base[2]*l*1.25)|0})`);gr.addColorStop(1,`rgb(${base[0]*l*0.75|0},${base[1]*l*0.75|0},${base[2]*l*0.75|0})`);c.fillStyle=gr;c.beginPath();c.ellipse(x,y,R,R*e,a,0,TAU);c.fill();
        const hg=h.createRadialGradient(x,y,0,x,y,R);hg.addColorStop(0,'#f0f0f0');hg.addColorStop(1,'#707070');h.fillStyle=hg;h.beginPath();h.ellipse(x,y,R,R*e,a,0,TAU);h.fill()})}});
    O.grav=finishTex40(T,N,fbm40(N,51,4),0.35,null);O.grav.scale=1.7}
  return O})();
let WMAP40=null;
{const _pc=paintChunk;paintChunk=function(x0,y0,trees){const t=_pc(x0,y0,trees);try{WMAP40=weightChunk40(x0,y0)}catch(e){WMAP40=null;console.error('wmap',e)}return t}}
function weightChunk40(x0,y0){const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d');const img=g.createImageData(N,N),D=img.data,inv=TS/N,sc=N/TS;
  for(let py=0;py<N;py++){const y=y0+(py+0.5)*inv;for(let px=0;px<N;px++){const x=x0+(px+0.5)*inv;const jx=x+(nt(x*0.33,y*0.33)-0.5)*7,jy=y+(nt(x*0.33+50,y*0.33+50)-0.5)*7;const cl=covAt(jx,jy);const h=groundAt(x,y);
    const hx=groundAt(x+1.5,y)-groundAt(x-1.5,y),hy=groundAt(x,y+1.5)-groundAt(x,y-1.5);const slope=Math.hypot(hx,hy)/3;groundColor(x,y,cl,h,slope);const k=4*(py*N+px);
    let R=0,G=0,B=0;if(cl===C_WATER){B=h>-2.5?200:0}else{R=GCR;if(cl===C_PAVED)G=1-R;else if(cl===C_SAND)B=0.75*(1-R);else if(cl===C_FARM)B=0.25*(1-R);R*=255;G*=255;B*=255}
    D[k]=R;D[k+1]=G;D[k+2]=B;D[k+3]=255}}
  g.putImageData(img,0,0);g.lineCap='round';g.lineJoin='round';
  for(const rd of roadsIn(x0-10,y0-10,x0+TS+10,y0+TS+10)){if(rd.tunnel||rd.bridge)continue;g.strokeStyle=rd.paved?'rgb(0,255,0)':'rgb(0,0,255)';g.lineWidth=Math.max(1,(rd.w+(rd.paved?0.3:0.6))*sc);strokePoly(g,rd.pts,x0,y0,sc)}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
function groundMat40(mat,wt){const G=GROUND40;mat.normalMap=null;
  mat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{tW40:{value:wt},tG40:{value:G.grass.t},tR40:{value:G.rock.t},tA40:{value:G.asph.t},tV40:{value:G.grav.t},
      uM40:{value:[G.grass.mean,G.rock.mean,G.asph.mean,G.grav.mean]},uSc40:{value:new THREE.Vector4(1/G.grass.scale,1/G.rock.scale,1/G.asph.scale,1/G.grav.scale)},uBump40:{value:GROUND40.bump}});
    sh.vertexShader='varying vec3 vW40;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvW40=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader='varying vec3 vW40;uniform sampler2D tW40,tG40,tR40,tA40,tV40;uniform vec3 uM40[4];uniform vec4 uSc40;uniform float uBump40;\n'+sh.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
  vec4 w40=texture2D(tW40,vMapUv);float wr=w40.r,wa=w40.g,wv=w40.b;float wg=max(0.,1.-wr-wa-wv);vec2 p40=vW40.xz;
  vec4 dG=texture2D(tG40,p40*uSc40.x),dR=texture2D(tR40,p40*uSc40.y),dA=texture2D(tA40,p40*uSc40.z),dV=texture2D(tV40,p40*uSc40.w);
  vec4 dG2=texture2D(tG40,p40*uSc40.x*0.31+0.37);dG=mix(dG,dG2,0.35);
  float fd40=1.-smoothstep(35.,150.,length(vW40-cameraPosition));
  vec3 det40=wg*mix(vec3(1.),dG.rgb/uM40[0],0.5)+wr*mix(vec3(1.),dR.rgb/uM40[1],0.75)+wa*mix(vec3(1.),dA.rgb/uM40[2],0.4)+wv*mix(vec3(1.),dV.rgb/uM40[3],0.8);
  diffuseColor.rgb*=mix(vec3(1.),clamp(det40,0.,2.2),fd40*0.85);
  float h40=(wg*dG.a*0.12+wr*dR.a*0.55+wa*dA.a*0.08+wv*dV.a*0.9)*fd40;`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  {vec2 dH=vec2(dFdx(h40),dFdy(h40))*uBump40;vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);vec3 R1=cross(sY,normal),R2=cross(normal,sX);float fDet=dot(sX,R1)*faceDirection;vec3 gr=sign(fDet)*(dH.x*R1+dH.y*R2);normal=normalize(abs(fDet)*normal-gr);}`)};
  mat.customProgramCacheKey=()=>'ground40';mat.needsUpdate=true}
GROUND40.bump=0.5;
{const _bc=buildChunk;buildChunk=function(ci,cj){WMAP40=null;const res=_bc(ci,cj);if(res.mat&&WMAP40){groundMat40(res.mat,WMAP40);res.disp.push(WMAP40)}WMAP40=null;return res}}
// ---- v40: a more faithful Vespa: one pressed-steel body with bulging side cowls that hide the engine and the rear wheel, a tall
// curved legshield with a chrome edge and the horn grille, a deep front mudguard on the single-sided fork, the handlebar casing with
// the headlamp and speedo, a long dual seat, floorboard runners and the silencer under the right cowl ----
makeVespaMesh=function(col,seed){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const fm=mat(col,{roughness:0.22,metalness:0.12,side:THREE.DoubleSide});fm.userData.envK=1.3;const blk=VM.blackP(),chr=VM.chrome();
  const R=0.21,xf=0.52,xr=-0.48;const se=(c,p)=>Math.sign(c)*Math.pow(Math.abs(c),p);
  // the rear body: superellipse sections lofted from the tunnel back to the rounded tail
  {const rows=[];const NX=22,NA=28;for(let j=0;j<=NX;j++){const t=j/NX;const x=-0.1-0.74*t;let w=0.13+0.18*Math.pow(Math.sin(Math.PI*Math.min(1,0.12+t*0.95)),0.6);let yb=0.2+0.05*Math.cos(t*Math.PI)+0.06*t*t,yt=0.7+0.04*Math.sin(t*Math.PI*0.9);
      const cl=t>0.84?Math.sqrt(Math.max(0.0004,1-Math.pow((t-0.84)/0.16,2))):1;w*=cl;const yc=(yb+yt)/2+(1-cl)*0.08,hh=(yt-yb)/2*Math.max(0.05,cl*0.92+0.08);
      const pts=[];for(let k=0;k<=NA;k++){const a=k/NA*TAU;const z=w*se(Math.cos(a),0.55)*(Math.sin(a)<0?1+0.12*Math.abs(Math.sin(a)):1);const y=yc+hh*se(Math.sin(a),0.7);pts.push([z,y,x])}rows.push({x,pts})}
    const o=new THREE.Mesh(loftGeo(rows,{out:p=>[0,p.y-0.45,p.z]}),fm);o.castShadow=true;st.add(o);
    {const r0=rows[0];const sh=new THREE.Shape(r0.pts.map(q=>new THREE.Vector2(q[0],q[1])));const cg=new THREE.ShapeGeometry(sh,1);cg.rotateY(Math.PI/2);cg.translate(r0.pts[0][2],0,0);const cap=new THREE.Mesh(cg,fm);st.add(cap)}
    // the cowl seams and the little chrome strips on the cowl sides
    for(const z of [-1,1]){const pts=[];for(let j=2;j<=17;j+=3){const t=j/NX,x=-0.1-0.74*t;const w=0.13+0.18*Math.pow(Math.sin(Math.PI*Math.min(1,0.12+t*0.95)),0.6);pts.push([x,0.44,z*(w*1.02)])}T2(st,pts,0.006,chr,24)}}
  // the tunnel and floorboard with rubber runners
  B2(st,0.52,0.05,0.4,0.02,fm,0.12,0.3,0);for(let i=0;i<6;i++)B2(st,0.44,0.012,0.016,0.004,blk,0.12,0.33,(i-2.5)*0.055);E2(st,0.26,0.07,0.08,fm,0.02,0.36,0,16);
  // the legshield: rows up its height, each one curved back at the edges; a chrome beading along its rim, the horn grille in front
  {const rows=[];const NY=10,NZ=14;for(let j=0;j<=NY;j++){const u=j/NY;const y=0.29+0.73*u;const x0=0.36+0.13*u+0.03*Math.sin(u*Math.PI);const w=0.27-0.07*u+0.02*Math.sin(u*Math.PI);
      const pts=[];for(let k=0;k<=NZ;k++){const s=-1+2*k/NZ;pts.push([s*w,y,x0-0.13*s*s])}rows.push({x:x0,pts})}
    const o=new THREE.Mesh(loftGeo(rows,{}),fm);o.castShadow=true;st.add(o);const rim=[];for(let j=0;j<=10;j++){const u=j/10,y=0.29+0.73*u,x0=0.36+0.13*u+0.03*Math.sin(u*Math.PI),w=0.27-0.07*u+0.02*Math.sin(u*Math.PI);rim.push([x0-0.13,y,w])}
    for(const z of [-1,1])T2(st,rim.map(p=>[p[0],p[1],p[2]*z]),0.008,chr,30);
    const hg=E2(st,0.02,0.1,0.05,chr,0.475,0.74,0,12);const hb=B2(st,0.02,0.08,0.05,0.008,blk,0.488,0.74,0)}
  // front mudguard: a deep U section bent round the wheel, fixed to the fork
  {const rows=[];const rr=R+0.035;for(let j=0;j<=14;j++){const f=-0.45+2.45*j/14;const cx=xf+Math.cos(f)*0,cy=R;const pts=[];for(let k=0;k<=10;k++){const p=-Math.PI/2+Math.PI*k/10;const rad=rr+0.045*Math.cos(p);pts.push([0.105*Math.sin(p),cy+Math.sin(f)*rad,xf+Math.cos(f)*rad])}rows.push({x:0,pts})}
    const o=new THREE.Mesh(loftGeo(rows,{}),fm);o.castShadow=true;st.add(o)}
  // single-sided fork arm and the steering column inside the legshield
  T2(st,[[xf,R,-0.08],[xf-0.06,R+0.22,-0.08],[0.45,0.72,-0.02]],0.025,blk,6);C2(st,0.03,0.03,0.42,fm,0.47,0.92,0,0,0,-0.25);
  // handlebar casing with the headlamp in its nose and the speedo on top, grips and levers
  {const hc=E2(st,0.17,0.075,0.3,fm,0.5,1.1,0,22);const nose=E2(st,0.1,0.075,0.1,fm,0.6,1.1,0,16);lamp2(st,0.06,0.66,1.1,0,chr);E2(st,0.05,0.012,0.05,blk,0.46,1.17,0,14);
    for(const z of [-1,1]){C2(st,0.019,0.019,0.13,blk,0.5,1.1,z*0.37,Math.PI/2);T2(st,[[0.52,1.12,z*0.26],[0.56,1.12,z*0.38]],0.005,chr,2);E2(st,0.04,0.02,0.03,chr,0.56,1.13,z*0.31,10)}}
  // the long dual seat, its strap and the grab rail
  {const s=B2(st,0.64,0.11,0.27,0.05,mat(0x2a2420,{roughness:0.6}),-0.38,0.79,0);B2(st,0.02,0.02,0.28,0.008,mat(0x1a1614,{roughness:0.6}),-0.3,0.85,0);T2(st,[[-0.68,0.82,-0.12],[-0.76,0.8,0],[-0.68,0.82,0.12]],0.01,chr,10)}
  // the tail: lamp, number plate; the silencer under the right cowl and the kick start
  B2(st,0.05,0.07,0.14,0.02,M_TAIL,-0.83,0.62,0);plate2(st,-0.84,0.47,seed,0.16);T2(st,[[-0.25,0.2,0.15],[-0.45,0.17,0.19],[-0.68,0.2,0.17]],0.045,blk,6);T2(st,[[-0.2,0.32,0.31],[-0.32,0.24,0.33]],0.01,chr,2);
  const wm=mat(0xb8bcc0,{metalness:0.6,roughness:0.35});const wf=makeWheel2(R,0.08,'cast',4,wm),wr=makeWheel2(R,0.08,'cast',4,wm);wf.position.set(xf,R,0);wr.position.set(xr,R,0);g.add(wf,wr);g.userData.wheels=[wf,wr];
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);return g};

// he sits on the middle thwart (it was half a metre below him), and the boat floats with a proper freeboard
EKA.y0=-0.79;
// jackets and shirts bridge the hollows of the chest instead of hugging every muscle
{const _gp=garPart;garPart=function(src,keep,off,part,kind,o){o=Object.assign({},o||{});const s=garSrc();if(part===0&&src===s.body&&!/swim|dress/.test(kind)&&o.smooth==null){o.smooth=34;o.slide=6}return _gp(src,keep,off,part,kind,o)}}
// ---- v40: mudguards that hug the tyre: a U-section blade bent round the wheel a couple of centimetres off the tread, rolled edges,
// wire stays down to the axle and a rubber flap at the low end on bicycles ----
function mudguard40(st,x,y,r,a0,a1,w,dep,m,o){o=o||{};const N=Math.max(8,Math.ceil((a1-a0)/0.06)),K=8,rows=[];
  for(let j=0;j<=N;j++){const t=a0+(a1-a0)*j/N;const pts=[];for(let k=0;k<=K;k++){const p=-Math.PI/2+Math.PI*k/K;const rad=r-dep*(1-Math.cos(p));pts.push([w/2*Math.sin(p),y+Math.sin(t)*rad,x+Math.cos(t)*rad])}rows.push({x:0,pts})}
  const ms=new THREE.Mesh(loftGeo(rows,{out:p=>[p.x-x,p.y-y,0]}),m);ms.castShadow=true;st.add(ms);const re=r-dep;
  if(o.bead)for(const s of [-1,1]){const pts=[];for(let j=0;j<=N;j++){const t=a0+(a1-a0)*j/N;pts.push([x+Math.cos(t)*re,y+Math.sin(t)*re,s*w/2])}T2(st,pts,o.bead,m,N*2)}
  if(o.stays){const chr=VM.chrome();for(const t of o.stays)for(const s of [-1,1])T2(st,[[x+Math.cos(t)*re,y+Math.sin(t)*re,s*w/2],[x,y,s*(o.sz||w/2+0.01)]],0.0026,chr,2)}
  if(o.flap){const fl=new THREE.Mesh(new THREE.BoxGeometry(0.005,0.085,w*0.86),vmat('flap40',()=>new THREE.MeshStandardMaterial({color:0x141414,roughness:0.85})));fl.position.set(x+Math.cos(a1)*(r-0.003),y+Math.sin(a1)*(r-0.003)-0.04,0);fl.rotation.z=(Math.cos(a1)>0?-1:1)*0.12;fl.castShadow=true;st.add(fl)}
  return ms}
// ---- v40: a jump the arms take part in: they drive up and forward off the ground, open out at the top, spread for balance on the
// way down and come forward on landing, where the knees give a little; on a running jump arms and legs keep the stride ----
const JP40={prev:null,t:0,air:false,land:-9,lv:0,vy:0};
{const _pk=poseKarl;poseKarl=function(k,mode,ph,spd){let bob=_pk(k,mode,ph,spd);if(k!==karl||P.mode!=='foot'||P.veh)return bob;
  const dt=clamp(JP40.dt||1/60,0.001,0.1);JP40.t+=dt;const now=JP40.t;const u=k.userData,A=u.arms,L=u.legs;if(!A||!L||!u.torso)return bob;
  const air=mode==='jump';if(JP40.air&&!air){JP40.land=now;JP40.lv=-JP40.vy}JP40.air=air;if(air)JP40.vy=P.vy;
  const run=clamp(Math.abs(P.spd)/6,0,1);
  if(air){const s=clamp(1-P.vy/4.6,0,2.4);const pw=(K)=>{if(s<=K[0][0])return K[0][1];for(let k=1;k<K.length;k++)if(s<=K[k][0]){const a=K[k-1],b=K[k];return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])}return K[K.length-1][1]};
    // s: 0 take-off, 1 top of the jump, 2 coming down
    const shz=pw([[0,1.6],[0.45,2.3],[1,1.55],[2,0.6]]),shx=pw([[0,0.12],[0.5,0.18],[1,0.7],[2,1.1]]),el=pw([[0,0.25],[0.5,0.3],[1,0.55],[2,0.35]]);
    const hF=pw([[0,0.5],[0.5,0.95],[1,0.9],[2,0.4]]),kF=pw([[0,-0.8],[0.5,-1.45],[1,-1.25],[2,-0.45]]),hB=pw([[0,0.12],[0.5,0.6],[1,0.55],[2,0.3]]),kB=pw([[0,-0.3],[0.5,-1.2],[1,-1.1],[2,-0.4]]);
    for(let i=0;i<2;i++){const side=i?-1:1,lead=i?-1:1;A[i].sh.rotation.z=shz+run*(lead>0?0.45:-0.75)*Math.min(1,s+0.3);A[i].sh.rotation.x=side*shx*(1-0.4*run);A[i].sh.rotation.y=0;A[i].el.rotation.z=el+0.3*run;
      if(i===1){L[i].hip.rotation.z=hF+0.25*run;L[i].knee.rotation.z=kF}else{L[i].hip.rotation.z=hB-0.45*run*Math.max(0,1-s);L[i].knee.rotation.z=kB-0.3*run}}
    u.torso.rotation.z=-pw([[0,0.05],[1,0.14],[2,0.1]])-0.12*run;u.head.rotation.z=0.08+0.08*Math.max(0,s-1)}
  const tl=now-JP40.land;if(!air&&tl<0.32&&JP40.lv>2.5){const e=Math.min(1,(JP40.lv-2.5)/4)*Math.sin(Math.PI*Math.min(1,tl/0.32))*(tl<0.06?tl/0.06:1);
    for(let i=0;i<2;i++){L[i].hip.rotation.z+=0.5*e;L[i].knee.rotation.z-=0.85*e;A[i].sh.rotation.z+=0.5*e;A[i].sh.rotation.x+=(i?-1:1)*0.25*e;A[i].el.rotation.z+=0.3*e}
    u.torso.rotation.z-=0.25*e;bob-=0.12*e}
  // ease between the ground poses and the air poses instead of snapping
  const q=[A[0].sh.rotation,A[1].sh.rotation,A[0].el.rotation,A[1].el.rotation,L[0].hip.rotation,L[1].hip.rotation,L[0].knee.rotation,L[1].knee.rotation,u.torso.rotation,u.head.rotation];
  const cur=[];for(const r of q)cur.push(r.x,r.y,r.z);const blend=air||tl<0.35;
  if(blend&&JP40.prev&&JP40.prev.length===cur.length){const a=1-Math.exp(-dt*(air?13:16));for(let j=0;j<cur.length;j++)cur[j]=JP40.prev[j]+(cur[j]-JP40.prev[j])*a;q.forEach((r,j)=>r.set(cur[j*3],cur[j*3+1],cur[j*3+2]))}
  JP40.prev=cur;return bob}}
{const _uk=updateKarl;updateKarl=function(dt){JP40.dt=dt;return _uk(dt)}}
// ---- v40: the sauna rebuilt: ochre board-and-batten walls with white corner boards and trim, a felt roof with battens and white
// barge boards, a three-pane window and a braced plank door; inside, pine panelling, slatted benches with a backrest, duckboards,
// a wood stove with a glass door and a basket of stones behind a guard rail. It stands on a plank jetty on timber piles with a
// bathing ladder, and E works from any side ----
const SAU40={};
function sbx40(w,h,d,m,x,y,z,ts,uo){const g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv;const tu=Array.isArray(ts)?ts[0]:ts,tv=Array.isArray(ts)?ts[1]:ts;uo=uo||0;
  const dims=[[d,h,z,y],[d,h,z,y],[w,d,x,z],[w,d,x,z],[w,h,x,y],[w,h,x,y]];
  for(let f=0;f<6;f++){const q=dims[f];for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,(uv.getX(i)*q[0]+q[2]-q[0]/2)/tu+uo,(uv.getY(i)*q[1]+q[3]-q[1]/2)/tv)}}
  const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o}
function sauTex40(){if(SAU40.T)return SAU40.T;const r=mulberry32(4041),T={};
  const mk=(w,h,draw,srgb)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');draw(c,w,h);const t=new THREE.CanvasTexture(cv);if(srgb!==false)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;return t};
  const grain=(c,x,y,w,h,n,col,a,vert)=>{for(let i=0;i<n;i++){c.strokeStyle=`rgba(${col},${a*(0.4+r()*0.6)})`;c.lineWidth=0.6+r()*1.3;c.beginPath();
    if(vert){let xx=x+r()*w;c.moveTo(xx,y);for(let k=1;k<=10;k++){xx+=(r()-0.5)*2.2;c.lineTo(Math.max(x,Math.min(x+w,xx)),y+h*k/10)}}else{let yy=y+r()*h;c.moveTo(x,yy);for(let k=1;k<=10;k++){yy+=(r()-0.5)*1.6;c.lineTo(x+w*k/10,Math.max(y,Math.min(y+h,yy)))}}c.stroke()}};
  // painted boards, 12 cm wide, ochre with the grain showing through and a groove at every joint
  T.clad=mk(512,512,(c,w,h)=>{const bw=w/10;for(let i=0;i<10;i++){const l=Math.round((r()-0.5)*16);c.fillStyle=`rgb(${206+l},${160+l},${74+Math.round(l*0.6)})`;c.fillRect(i*bw,0,bw,h);grain(c,i*bw+3,0,bw-6,h,16,'125,86,28',0.13,true);
      c.fillStyle='rgba(66,42,10,0.6)';c.fillRect(i*bw,0,2.5,h);c.fillStyle='rgba(255,236,190,0.28)';c.fillRect(i*bw+2.5,0,1.5,h)}
    for(let i=0;i<120;i++){c.fillStyle=`rgba(${r()<0.5?'244,228,190':'105,76,36'},${0.05+r()*0.1})`;c.beginPath();c.ellipse(r()*w,r()*h,1+r()*3,2+r()*12,0,0,TAU);c.fill()}});
  T.cladB=mk(512,512,(c,w,h)=>{c.fillStyle='#909090';c.fillRect(0,0,w,h);const bw=w/10;for(let i=0;i<10;i++){c.fillStyle='#202020';c.fillRect(i*bw,0,3,h);grain(c,i*bw+3,0,bw-6,h,10,'60,60,60',0.25,true)}},false);
  // narrow pine panelling with knots for the inside
  T.pine=mk(512,512,(c,w,h)=>{const bw=w/8;for(let i=0;i<8;i++){const l=Math.round((r()-0.5)*20);c.fillStyle=`rgb(${224+l},${182+l},${122+l})`;c.fillRect(i*bw,0,bw,h);grain(c,i*bw+2,0,bw-4,h,24,'168,108,48',0.22,true);
      for(let k=0;k<2;k++)if(r()<0.5){const kx=i*bw+bw*(0.25+r()*0.5),ky=r()*h;const gr=c.createRadialGradient(kx,ky,0,kx,ky,7);gr.addColorStop(0,'rgba(105,55,18,0.95)');gr.addColorStop(1,'rgba(150,90,40,0)');c.fillStyle=gr;c.beginPath();c.ellipse(kx,ky,5,8,0,0,TAU);c.fill()}
      c.fillStyle='rgba(118,72,28,0.65)';c.fillRect(i*bw,0,2,h);c.fillStyle='rgba(255,242,214,0.35)';c.fillRect(i*bw+2,0,1,h)}});
  // weathered jetty boards: grey-brown, grain along the board, a few cracks and knots
  T.deck=mk(512,128,(c,w,h)=>{c.fillStyle='#8c7f6c';c.fillRect(0,0,w,h);grain(c,0,0,w,h,80,'58,50,40',0.32,false);grain(c,0,0,w,h,50,'196,186,166',0.2,false);
    for(let i=0;i<16;i++){c.fillStyle=`rgba(38,32,26,${0.3+r()*0.3})`;c.fillRect(r()*w,r()*h,20+r()*90,0.9)}
    for(let i=0;i<7;i++){const kx=r()*w,ky=r()*h;c.fillStyle='rgba(58,46,34,0.65)';c.beginPath();c.ellipse(kx,ky,6,2.5,0,0,TAU);c.fill()}});
  // roofing felt with mineral grit
  T.felt=mk(256,256,(c,w,h)=>{c.fillStyle='#2c2d2f';c.fillRect(0,0,w,h);for(let i=0;i<6000;i++){c.fillStyle=r()<0.5?`rgba(0,0,0,${0.2+r()*0.3})`:`rgba(125,125,120,${0.1+r()*0.25})`;c.fillRect(r()*w,r()*h,1+r()*1.5,1+r()*1.5)}c.fillStyle='rgba(0,0,0,0.4)';c.fillRect(0,0,w,3)});
  T.towel=mk(64,128,(c,w,h)=>{c.fillStyle='#f2efe8';c.fillRect(0,0,w,h);for(const y of [14,22,100,108]){c.fillStyle='#b8303a';c.fillRect(0,y,w,5)}for(let i=0;i<500;i++){c.fillStyle='rgba(0,0,0,0.05)';c.fillRect(r()*w,r()*h,1,2)}});
  T.buoy=mk(256,16,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#f4f2ec':'#d8342c';c.fillRect(i*w/8,0,w/8,h)}});
  return SAU40.T=T}
makeSauna=function(x,y){const g=new THREE.Group(),st=new THREE.Group();const T=sauTex40();
  const W=4.2,D=3.0,H=2.3,F=0.9,TW=0.14,rp=0.36,tn=Math.tan(rp),rise=(D/2)*tn;
  const clad=new THREE.MeshStandardMaterial({color:0xffffff,map:T.clad,bumpMap:T.cladB,bumpScale:0.7,roughness:0.82});
  const pine=new THREE.MeshStandardMaterial({color:0xffffff,map:T.pine,roughness:0.72}),pineB=new THREE.MeshStandardMaterial({color:0xead2b0,map:T.pine,roughness:0.75}),pineD=new THREE.MeshStandardMaterial({color:0xc49a6c,map:T.pine,roughness:0.8});
  const doorM=new THREE.MeshStandardMaterial({color:0x8e6640,map:T.pine,roughness:0.75}),felt=new THREE.MeshStandardMaterial({color:0xffffff,map:T.felt,roughness:0.95});
  const wht=mat(0xf0eee6,{roughness:0.55}),blk=mat(0x1c1d1f,{roughness:0.6}),steel=mat(0x2a2b2e,{metalness:0.55,roughness:0.5}),sk=mat(0x4b4540,{roughness:0.9});
  const glass=new THREE.MeshStandardMaterial({color:0x9fb8c8,transparent:true,opacity:0.14,roughness:0.04,metalness:0.3,depthWrite:false,side:THREE.DoubleSide});
  const deckM=[0xffffff,0xe6ded2,0xd2cabd].map(c=>new THREE.MeshStandardMaterial({color:c,map:T.deck,roughness:0.88}));
  // ---------- the jetty: in the sauna's own frame it runs from x -2.75 to 2.75 and z -4.3 (the land side) to 2.5 (open water) ----------
  {const top=PIER_H,jx=2.75,z0=-4.3,z1=2.5,rr=mulberry32(909);const n=Math.floor((z1-z0)/0.153);const off=z0+(z1-z0-n*0.153)/2+0.0765;
    for(let i=0;i<n;i++)st.add(sbx40(2*jx,0.028,0.145,deckM[Math.floor(rr()*3)],0,top-0.014,off+i*0.153,[2.0,0.5],rr()*4));
    for(const xx of [-2.62,-1.31,0,1.31,2.62])st.add(sbx40(0.07,0.17,z1-z0,deckM[2],xx,top-0.028-0.085,(z0+z1)/2,[2.0,0.5]));
    for(const zz of [z0+0.12,-0.9,z1-0.12])st.add(sbx40(2*jx,0.2,0.15,deckM[1],0,top-0.028-0.17-0.1,zz,[2.0,0.5]));
    for(const s of [-1,1]){st.add(sbx40(2*jx+0.06,0.2,0.03,deckM[0],0,top-0.1,s>0?z1+0.015:z0-0.015,[2.0,0.5],0.3));st.add(sbx40(0.03,0.2,z1-z0,deckM[0],s*(jx+0.015),top-0.1,(z0+z1)/2,[2.0,0.5],0.7))}
    const pw=mat(0x6a5e4e,{roughness:0.9}),pa=mat(0x3c4a2a,{roughness:0.8}),pd=mat(0x2a2a24,{roughness:0.9});
    for(const xx of [-2.62,0,2.62])for(const zz of [z0+0.12,-0.9,z1-0.12]){const wp=saunaPt(xx,zz);const bot=Math.min(groundAt(wp[0],wp[1])-0.4,-0.8);const y1=top-0.4;
      st.add(cyl(0.11,0.11,y1-0.05,pw,xx,(y1+0.05)/2,zz,10));st.add(cyl(0.115,0.115,0.35,pa,xx,-0.125,zz,10));if(bot<-0.3)st.add(cyl(0.115,0.12,-0.3-bot,pd,xx,(bot-0.3)/2,zz,10))}
    // bathing ladder off the water end, a cleat at each corner, a lifebuoy on its post
    const chr=VM.chrome();for(const s of [-1,1]){const lx=1.6+s*0.22;T2(st,[[lx,top,2.05],[lx,top+0.55,2.15],[lx,top+0.62,2.4],[lx,top+0.3,2.6],[lx,top-0.2,2.64],[lx,-1.1,2.64]],0.02,chr,24)}
    for(const yy of [0.45,0.12,-0.2,-0.52])st.add(sbx40(0.44,0.03,0.09,mat(0x9a8a70,{roughness:0.7}),1.6,yy,2.64,0.5));
    for(const [cx,cz] of [[-2.55,z1-0.08],[2.55,z1-0.08],[2.68,-2.0]]){st.add(sbx40(0.2,0.04,0.05,blk,cx,top+0.05,cz,1));st.add(sbx40(0.05,0.05,0.05,blk,cx,top+0.025,cz,1))}
    st.add(sbx40(0.09,1.3,0.09,deckM[0],-2.6,top+0.65,z1-0.2,[2.0,0.5]));{const bm=new THREE.MeshStandardMaterial({color:0xffffff,map:T.buoy,roughness:0.6});const tor=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.065,10,32),bm);tor.rotation.y=Math.PI/2;tor.position.set(-2.53,top+0.85,z1-0.2);tor.castShadow=true;st.add(tor)}}
  // ---------- plinth, walls with their battens, corner boards and the frieze under the eaves ----------
  for(const s of [-1,1]){st.add(sbx40(W+0.06,0.13,0.04,sk,0,0.915,s*(D/2+0.02),1));st.add(sbx40(0.04,0.13,D+0.1,sk,s*(W/2+0.02),0.915,0,1))}
  const seg=(side,u0,u1,y0,y1)=>{const w=u1-u0,h=y1-y0,um=(u0+u1)/2,ym=(y0+y1)/2,yi=Math.min(y1,F+H-0.04);
    if(side==='f'||side==='b'){const s=side==='f'?1:-1;st.add(sbx40(w,h,0.03,clad,um,ym,s*(D/2-0.015),1.2));const i0=Math.max(u0,-W/2+TW),i1=Math.min(u1,W/2-TW);
      if(i1>i0+0.01&&yi>y0+0.01)st.add(sbx40(i1-i0,yi-y0,0.02,pine,(i0+i1)/2,(y0+yi)/2,s*(D/2-TW+0.01),0.8));
      for(let k=Math.ceil((u0+0.05)/0.24);k*0.24<u1-0.05;k++)st.add(sbx40(0.05,h,0.022,clad,k*0.24,ym,s*(D/2+0.011),1.2))}
    else{const s=side==='r'?1:-1;st.add(sbx40(0.03,h,w,clad,s*(W/2-0.015),ym,um,1.2));const i0=Math.max(u0,-D/2+TW),i1=Math.min(u1,D/2-TW);
      if(i1>i0+0.01&&yi>y0+0.01)st.add(sbx40(0.02,yi-y0,i1-i0,pine,s*(W/2-TW+0.01),(y0+yi)/2,(i0+i1)/2,0.8));
      for(let k=Math.ceil((u0+0.05)/0.24);k*0.24<u1-0.05;k++)st.add(sbx40(0.022,h,0.05,clad,s*(W/2+0.011),ym,k*0.24,1.2))}};
  const wy0=F+0.8,wy1=F+H-0.32,wx=1.45,dx0=0.52,dx1=1.28,dh=F+1.88,cw=0.09;
  seg('f',-W/2,W/2,F,wy0);seg('f',-W/2,W/2,wy1,F+H);seg('f',-W/2,-wx,wy0,wy1);seg('f',wx,W/2,wy0,wy1);
  seg('b',-W/2,dx0,F,F+H);seg('b',dx1,W/2,F,F+H);seg('b',dx0,dx1,dh,F+H);seg('l',-D/2+0.03,D/2-0.03,F,F+H);seg('r',-D/2+0.03,D/2-0.03,F,F+H);
  for(const sx of [-1,1])for(const sz of [-1,1]){st.add(sbx40(0.13,H,0.025,wht,sx*(W/2-0.05),F+H/2,sz*(D/2+0.035),1));st.add(sbx40(0.025,H,0.13,wht,sx*(W/2+0.035),F+H/2,sz*(D/2-0.05),1))}
  for(const s of [-1,1])st.add(sbx40(W+0.1,0.24,0.03,wht,0,F+H,s*(D/2+0.038),1));
  // gables: board-and-batten up under the roof
  {const ge=0.115,gs=new THREE.Shape();gs.moveTo(-D/2,0);gs.lineTo(D/2,0);gs.lineTo(D/2,ge);gs.lineTo(0,ge+rise);gs.lineTo(-D/2,ge);gs.closePath();
    for(const s of [-1,1]){const gg=new THREE.ExtrudeGeometry(gs,{depth:0.03,bevelEnabled:false});const uv=gg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/1.2,uv.getY(i)/1.2);gg.translate(0,0,-0.03);gg.rotateY(s*Math.PI/2);
      const m=new THREE.Mesh(gg,clad);m.position.set(s*W/2,F+H,0);st.add(m);
      for(let k=Math.ceil((-D/2+0.1)/0.24);k*0.24<D/2-0.1;k++){const z=k*0.24;const hb=ge+rise*(1-Math.abs(z)/(D/2))-0.03;st.add(sbx40(0.022,hb,0.05,clad,s*(W/2+0.011),F+H+hb/2,z,1.2))}}}
  // ---------- roof: felt on boards, battens down the slope, white barge boards and eave boards, a ridge cap ----------
  {const ov=0.38,Ls=(D/2+ov)/Math.cos(rp),yE=F+H+0.12;
    for(const s of [-1,1]){const rg=new THREE.Group();const zc=s*(D/2+ov)/2;rg.position.set(0,yE+(D/2-Math.abs(zc))*tn+0.02,zc);rg.rotation.x=s*rp;
      rg.add(sbx40(W+0.6,0.05,Ls,felt,0,0,0,1.0));for(let k=-4;k<=4;k++)rg.add(sbx40(0.04,0.035,Ls,felt,k*0.55,0.04,0,1.0));
      for(const e of [-1,1])rg.add(sbx40(0.03,0.17,Ls+0.02,wht,e*(W/2+0.315),-0.04,0,1));rg.add(sbx40(W+0.66,0.15,0.03,wht,0,-0.05,s*(Ls/2+0.015),1));st.add(rg)}
    st.add(sbx40(W+0.64,0.05,0.2,felt,0,yE+(D/2)*tn+0.065,0,1))}
  // ---------- the window: casing, sill, frame with two mullions, glass, pine reveals ----------
  st.add(sbx40(2*wx+2*cw,cw,0.025,wht,0,wy1+cw/2,D/2+0.035,1));for(const s of [-1,1])st.add(sbx40(cw,wy1-wy0,0.025,wht,s*(wx+cw/2),(wy0+wy1)/2,D/2+0.035,1));
  {const sill=sbx40(2*wx+0.24,0.035,0.13,wht,0,wy0-0.02,D/2+0.06,1);sill.rotation.x=0.12;st.add(sill)}
  {const fz=D/2-0.06;for(const s of [-1,1])st.add(sbx40(0.07,wy1-wy0,0.07,wht,s*(wx-0.035),(wy0+wy1)/2,fz,1));st.add(sbx40(2*wx,0.07,0.07,wht,0,wy1-0.035,fz,1));st.add(sbx40(2*wx,0.08,0.07,wht,0,wy0+0.04,fz,1));
    for(const s of [-1,1])st.add(sbx40(0.06,wy1-wy0,0.07,wht,s*wx/3,(wy0+wy1)/2,fz,1));const gl=new THREE.Mesh(new THREE.PlaneGeometry(2*wx,wy1-wy0),glass);gl.position.set(0,(wy0+wy1)/2,fz);g.add(gl)}
  for(const s of [-1,1])st.add(sbx40(0.02,wy1-wy0,TW-0.04,pine,s*(wx+0.01),(wy0+wy1)/2,D/2-TW/2-0.02,0.8));st.add(sbx40(2*wx+0.04,0.02,TW-0.04,pine,0,wy1+0.01,D/2-TW/2-0.02,0.8));st.add(sbx40(2*wx+0.1,0.03,TW+0.02,pine,0,wy0-0.015,D/2-TW/2,0.8));
  // ---------- the door: vertical boards with ledges and a brace, iron handle, casing and pine reveals ----------
  {const dcx=(dx0+dx1)/2,dw=dx1-dx0-0.02;st.add(sbx40(dw,dh-F-0.02,0.045,doorM,dcx,(F+dh)/2,-D/2+0.03,0.8));for(const yy of [F+0.3,dh-0.3])st.add(sbx40(dw-0.08,0.1,0.025,doorM,dcx,yy,-D/2-0.005,0.8));
    {const vh=dh-F-0.6,L=Math.hypot(dw-0.16,vh);const br=sbx40(0.1,L,0.025,doorM,dcx,(F+dh)/2,-D/2-0.005,0.8);br.rotation.z=Math.atan2(dw-0.16,vh);st.add(br)}
    st.add(sbx40(dx1-dx0+2*cw,cw,0.025,wht,dcx,dh+cw/2,-D/2-0.035,1));for(const s of [-1,1])st.add(sbx40(cw,dh-F,0.025,wht,s>0?dx1+cw/2:dx0-cw/2,(F+dh)/2,-D/2-0.035,1));
    st.add(sbx40(0.025,0.22,0.03,blk,dx0+0.09,F+1.0,-D/2-0.035,1));st.add(sbx40(0.1,0.02,0.02,blk,dx0+0.13,F+1.07,-D/2-0.045,1));st.add(sbx40(0.025,0.18,0.03,blk,dx0+0.09,F+1.0,-D/2+0.07,1));
    for(const s of [-1,1])st.add(sbx40(0.02,dh-F,TW-0.05,pine,s>0?dx1-0.01:dx0+0.01,(F+dh)/2,-D/2+TW/2+0.02,0.8));st.add(sbx40(dx1-dx0,0.02,TW-0.05,pine,dcx,dh-0.01,-D/2+TW/2+0.02,0.8))}
  // ---------- inside: ceiling, floor and duckboards, two slatted benches with a riser and a backrest ----------
  const iw=W-2*TW,id=D-2*TW,zb=-D/2+TW;st.add(sbx40(iw,0.02,id,pine,0,F+H-0.05,0,0.8));st.add(sbx40(iw,0.03,id,pineD,0,F+0.015,0,0.8));
  for(let z=zb+1.18;z<D/2-TW-0.05;z+=0.095)st.add(sbx40(iw-0.1,0.022,0.07,pineB,0,F+0.056,z,0.8));
  {const bx0=-W/2+TW,bx1=0.42,bl=bx1-bx0,bc=(bx0+bx1)/2;const slats=(y,z0,dep)=>{const n=Math.round(dep/0.105);for(let i=0;i<n;i++)st.add(sbx40(bl,0.026,0.088,pineB,bc,y-0.013,z0+0.05+i*(dep-0.1)/(n-1),0.8,i*0.37))};
    slats(F+0.95,zb,0.62);slats(F+0.5,zb+0.62,0.5);
    for(const xx of [bx0+0.08,bc,bx1-0.06]){st.add(sbx40(0.045,0.07,0.62,pineD,xx,F+0.89,zb+0.31,0.8));st.add(sbx40(0.045,0.07,0.5,pineD,xx,F+0.44,zb+0.87,0.8));
      st.add(sbx40(0.045,0.41,0.045,pineD,xx,F+0.205,zb+1.08,0.8));st.add(sbx40(0.045,0.86,0.045,pineD,xx,F+0.43,zb+0.6,0.8))}
    for(let i=0;i<3;i++)st.add(sbx40(bl,0.09,0.02,pineB,bc,F+0.58+i*0.115,zb+0.63,0.8,i*0.5));
    for(const yy of [F+1.22,F+1.4,F+1.58])st.add(sbx40(bl,0.075,0.025,pineB,bc,yy,zb+0.045,0.8,yy));for(const xx of [bx0+0.1,bc,bx1-0.08])st.add(sbx40(0.03,0.45,0.03,pineD,xx,F+1.4,zb+0.015,0.8));
    st.add(sbx40(0.035,0.98,1.12,pineD,bx1+0.02,F+0.49,zb+0.56,0.8))}
  // ---------- the stove: steel body on short legs, glass door with the fire behind it, a cage of stones, guard rail, flue ----------
  const fireM=new THREE.MeshBasicMaterial({color:0xff8a2a});const sx=0.95,sz=0.78,sa=0.5;
  {const sv=new THREE.Group();sv.position.set(sx,F,sz);sv.rotation.y=sa;st.add(sv);sv.add(rbox(0.46,0.6,0.42,0.025,steel,0,0.43,0));for(const a of [-1,1])for(const b of [-1,1])sv.add(sbx40(0.04,0.13,0.04,steel,a*0.19,0.065,b*0.17,1));
    const fire=new THREE.Mesh(new THREE.PlaneGeometry(0.22,0.16),fireM);fire.position.set(0,0.48,-0.214);fire.rotation.y=Math.PI;sv.add(fire);
    sv.add(sbx40(0.3,0.03,0.02,blk,0,0.575,-0.22,1));sv.add(sbx40(0.3,0.03,0.02,blk,0,0.385,-0.22,1));for(const a of [-1,1])sv.add(sbx40(0.03,0.22,0.02,blk,a*0.135,0.48,-0.22,1));
    {const dg=new THREE.Mesh(new THREE.PlaneGeometry(0.24,0.17),new THREE.MeshBasicMaterial({color:0x1a0c04,transparent:true,opacity:0.22,depthWrite:false}));dg.position.set(0,0.48,-0.226);dg.rotation.y=Math.PI;sv.add(dg)}
    sv.add(cyl(0.018,0.018,0.04,pineD,0.11,0.48,-0.245,8));sv.add(sbx40(0.26,0.03,0.015,blk,0,0.24,-0.215,1));sv.add(sbx40(0.5,0.02,0.46,steel,0,0.735,0,1));
    for(let i=0;i<=9;i++)for(const b of [-1,1])sv.add(sbx40(0.012,0.3,0.012,steel,-0.21+i*0.0467,0.89,b*0.205,1));for(let i=0;i<=8;i++)for(const a of [-1,1])sv.add(sbx40(0.012,0.3,0.012,steel,a*0.225,0.89,-0.19+i*0.0475,1));
    for(const yy of [0.75,1.03])for(const b of [-1,1]){sv.add(sbx40(0.46,0.02,0.015,steel,0,yy,b*0.205,1));sv.add(sbx40(0.015,0.02,0.42,steel,b*0.225,yy,0,1))}
    const rs=mulberry32(77),stM=[mat(0x4e4b47,{roughness:0.95}),mat(0x66615a,{roughness:0.95}),mat(0x393735,{roughness:0.95})];
    for(let i=0;i<90;i++){const r0=0.028+rs()*0.03,px=(rs()-0.5)*0.38,pz=(rs()-0.5)*0.34;const hh=0.78+rs()*0.24*(1-0.5*Math.hypot(px/0.2,pz/0.18));const s=new THREE.Mesh(new THREE.DodecahedronGeometry(r0,0),stM[i%3]);s.scale.set(0.8+rs()*0.5,0.55+rs()*0.35,0.7+rs()*0.5);s.position.set(px,hh,pz);s.rotation.set(rs()*3,rs()*3,rs()*3);sv.add(s)}
    // guard rail: low enough at the top that the fire still shows from the bench
    for(const yy of [0.2,0.95]){sv.add(sbx40(0.8,0.06,0.025,pineB,0,yy,-0.37,0.8));for(const a of [-1,1])sv.add(sbx40(0.025,0.06,0.56,pineB,a*0.39,yy,-0.1,0.8))}
    for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])sv.add(sbx40(0.04,0.98,0.04,pineD,a*0.39,0.49,b>0?0.17:-0.37,0.8))}
  {const px=sx+Math.sin(sa)*0.26,pz=sz+Math.cos(sa)*0.26,yT=F+H+1.15;st.add(cyl(0.065,0.065,yT-F-0.62,steel,px,(yT+F+0.62)/2,pz,16));st.add(sbx40(0.32,0.012,0.32,steel,px,F+H-0.065,pz,1));
    st.add(cyl(0.15,0.15,0.04,blk,px,F+H+0.38,pz,16));{const cap=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.1,16),steel);cap.position.set(px,yT+0.12,pz);st.add(cap)}for(let k=0;k<3;k++){const a=k*TAU/3;st.add(sbx40(0.01,0.1,0.01,steel,px+Math.cos(a)*0.06,yT+0.04,pz+Math.sin(a)*0.06,1))}}
  // ---------- bucket and ladle, thermometer, corner lamp, log basket ----------
  {const bz=zb+0.87,bxx=0.22;st.add(cyl(0.13,0.11,0.2,pineD,bxx,F+0.6,bz,18));for(const yy of [0.04,0.15]){const t=new THREE.Mesh(new THREE.TorusGeometry(0.114+yy*0.1,0.006,4,24),steel);t.rotation.x=Math.PI/2;t.position.set(bxx,F+0.5+yy,bz);st.add(t)}
    st.add(cyl(0.12,0.12,0.005,mat(0x3a5258,{roughness:0.1,metalness:0.2}),bxx,F+0.68,bz,18));const lh=sbx40(0.42,0.022,0.014,pineD,bxx+0.2,F+0.79,bz,0.8);lh.rotation.z=0.75;st.add(lh);st.add(cyl(0.04,0.034,0.05,pineD,bxx+0.04,F+0.67,bz,10))}
  {const tz=D/2-TW-0.012;const d=cyl(0.09,0.09,0.02,pineD,-1.72,F+1.72,tz,20);d.rotation.x=Math.PI/2;st.add(d);const face=new THREE.Mesh(new THREE.CircleGeometry(0.066,24),mat(0xf4f0e4,{roughness:0.5}));face.position.set(-1.72,F+1.72,tz-0.012);face.rotation.y=Math.PI;st.add(face);
    const nd=sbx40(0.004,0.055,0.003,blk,-1.72,F+1.735,tz-0.016,1);nd.rotation.z=-0.6;st.add(nd)}
  {const lx=-W/2+TW,lz=0.45,ly=F+1.85;st.add(sbx40(0.02,0.3,0.24,pineD,lx+0.01,ly,lz,0.8));for(let k=0;k<5;k++){const a=-Math.PI/2+k*Math.PI/4;st.add(sbx40(0.02,0.26,0.025,pineB,lx+0.02+Math.cos(a)*0.09+0.09*0,ly,lz+Math.sin(a)*0.09,0.8))}
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.04,12,8),new THREE.MeshStandardMaterial({color:0xffe6c0,emissive:0xffb060,emissiveIntensity:1.6}));bulb.position.set(lx+0.08,ly,lz);g.add(bulb)}
  {st.add(sbx40(0.42,0.28,0.32,doorM,1.62,F+0.16,0.42,0.8));for(let i=0;i<6;i++){const l=cyl(0.045,0.045,0.36,mat(0xc8a878,{roughness:1}),1.62,F+0.31+(i%2)*0.05,0.32+i*0.04,7);l.rotation.z=Math.PI/2;st.add(l)}}
  // ---------- outside: lantern by the door, towel on its hooks, a bench, the zinc bucket with the beers ----------
  {st.add(sbx40(0.13,0.22,0.13,blk,0.32,F+1.95,-D/2-0.1,1));const lg=new THREE.Mesh(new THREE.BoxGeometry(0.095,0.16,0.095),M_LAMP);lg.position.set(0.32,F+1.95,-D/2-0.1);g.add(lg);st.add(sbx40(0.17,0.03,0.17,blk,0.32,F+2.07,-D/2-0.1,1))}
  {const tw=new THREE.MeshStandardMaterial({color:0xffffff,map:T.towel,roughness:1});for(const xx of [1.55,1.95])st.add(sbx40(0.02,0.02,0.06,blk,xx,F+1.62,-D/2-0.06,1));const t=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.7,0.012),tw);t.position.set(1.62,F+1.27,-D/2-0.07);t.rotation.z=0.04;st.add(t)}
  {const by=PIER_H+0.45;for(let i=0;i<3;i++)st.add(sbx40(1.7,0.03,0.11,deckM[i],-1.0,by,-D/2-0.12-i*0.125,[2.0,0.5],i));for(const xx of [-1.75,-0.25])for(const zz of [-D/2-0.12,-D/2-0.37])st.add(sbx40(0.05,0.44,0.05,deckM[1],xx,PIER_H+0.22,zz,[2.0,0.5]))}
  {const zinc=new THREE.MeshStandardMaterial({color:0x9aa0a4,metalness:0.7,roughness:0.4,side:THREE.DoubleSide});const bz=-D/2-0.45,bxp=1.75,F0=PIER_H;const bk=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.13,0.28,16,1,true),zinc);bk.position.set(bxp,F0+0.14,bz);st.add(bk);st.add(cyl(0.13,0.13,0.01,zinc,bxp,F0+0.01,bz,16));
    st.add(cyl(0.162,0.162,0.01,new THREE.MeshStandardMaterial({color:0x3a5a62,roughness:0.1,metalness:0.2}),bxp,F0+0.21,bz,16));const br=mat(0x5a2e0c,{roughness:0.15});
    for(const [dx,dz,t] of [[0.05,0.04,0.12],[-0.06,0.03,-0.16],[0.0,-0.07,0.22]]){const b=cyl(0.03,0.03,0.22,br,bxp+dx,F0+0.27,bz+dz,10);b.rotation.z=t;st.add(b);const cp=cyl(0.014,0.014,0.03,mat(0xc9b23a,{metalness:0.6,roughness:0.4}),bxp+dx-Math.sin(t)*0.12,F0+0.27+Math.cos(t)*0.12,bz+dz,8);cp.rotation.z=t;st.add(cp)}}
  const ms=mergeStatic(st);g.add(ms);
  const light=new THREE.PointLight(0xff9a40,0,5.5,1.6);light.position.set(sx-Math.sin(sa)*0.45,F+0.5,sz-Math.cos(sa)*0.45);g.add(light);
  g.position.set(x,0,y);g.rotation.y=JP.sauna.a;
  const sp=saunaPt(-0.35,-D/2+0.42),lk=saunaPt(0.3,D/2+1.0);SAUNA={g,fireM,light,F,seat:new THREE.Vector3(sp[0],F+0.98+0.78,sp[1]),look:new THREE.Vector3(lk[0],F+0.72,lk[1])};return g};
// the generic deck under the sauna gives way to the jetty above; E from any side; the walls are solid
{const _bp=buildPiers;buildPiers=function(){const all=PIERS;PIERS=all.filter(p=>!(p.own&&p.closed&&Math.hypot((p.x0+p.x1)/2-JP.sauna.x,(p.y0+p.y1)/2-JP.sauna.y)<3));try{_bp()}finally{PIERS=all}}}
{const _aj=addJonasPlace;addJonasPlace=function(){_aj();const p=POIS.find(q=>q.kind==='sauna');if(p){p.x=JP.sauna.x;p.y=JP.sauna.y;p.r=3.7}}}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli'||S.sauna)return w;const dx=x-JP.sauna.x,dy=y-JP.sauna.y;if(Math.abs(dx)>5||Math.abs(dy)>5)return null;
  const c=Math.cos(JP.sauna.a),s=Math.sin(JP.sauna.a),lx=dx*c-dy*s,lz=dx*s+dy*c;if(Math.abs(lx)<2.12+r*0.5&&Math.abs(lz)<1.52+r*0.5&&P.h<3.6)return 'bld';return null}}
// ===== v40 water: splashes, boat wakes, currents in the sounds, more reeds =====
// foam decals on the surface (wake streaks, propeller wash, splash rings) and spray droplets
function foamTex40(){const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d');const r=mulberry32(5150);c.fillStyle='#000';c.fillRect(0,0,N,N);
  for(let i=0;i<2600;i++){const x=r()*N,y=r()*N,rr=0.8+r()*r()*6;c.fillStyle=`rgba(255,255,255,${0.25+r()*0.6})`;for(const dx of [-N,0,N])for(const dy of [-N,0,N]){c.beginPath();c.arc(x+dx,y+dy,rr,0,TAU);c.fill()}}
  for(let i=0;i<420;i++){const x=r()*N,y=r()*N,rr=2+r()*9;c.fillStyle=`rgba(0,0,0,${0.5+r()*0.4})`;for(const dx of [-N,0,N])for(const dy of [-N,0,N]){c.beginPath();c.arc(x+dx,y+dy,rr,0,TAU);c.fill()}}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const WK40={N:1800,P:[],mesh:null,emit:new WeakMap(),m4:new THREE.Matrix4(),q:new THREE.Quaternion(),p:new THREE.Vector3(),s:new THREE.Vector3(),yA:new THREE.Vector3(0,1,0)};
const SP40={N:1600,P:[],pts:null};
function wkInit40(){if(WK40.mesh)return;const N=WK40.N;const geo=new THREE.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);
  for(const k of ['iA','iK','iR']){const a=new THREE.InstancedBufferAttribute(new Float32Array(N),1);a.setUsage(THREE.DynamicDrawUsage);geo.setAttribute(k,a)}
  const m=new THREE.ShaderMaterial({uniforms:Object.assign({},THREE.UniformsLib.fog,{tFoam:{value:foamTex40()},uLight:{value:1}}),transparent:true,depthWrite:false,fog:true,
    vertexShader:`attribute float iA;attribute float iK;attribute float iR;varying vec2 vUv;varying float vA;varying float vK;varying float vR;
    #include <fog_pars_vertex>
    void main(){vUv=uv;vA=iA;vK=iK;vR=iR;vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
    }`,
    fragmentShader:`uniform sampler2D tFoam;uniform float uLight;varying vec2 vUv;varying float vA;varying float vK;varying float vR;
    #include <fog_pars_fragment>
    void main(){vec2 c=vUv-0.5;float edge;vec2 tuv;
      if(vK>1.5){float r=length(c)*2.;edge=smoothstep(0.55,0.8,r)*(1.-smoothstep(0.85,1.,r));tuv=vUv*1.5;}
      else if(vK>0.5){edge=(1.-smoothstep(0.1,0.5,abs(c.y)))*(1.-smoothstep(0.32,0.5,abs(c.x)));tuv=vUv*vec2(2.2,0.5);}
      else{float r=length(c*vec2(1.,1.))*2.;edge=1.-smoothstep(0.35,1.,r);tuv=vUv*1.2;}
      float f=texture2D(tFoam,tuv+vec2(vR,fract(vR*7.31))).r;float a=clamp(f*1.7,0.,1.)*edge*vA;if(a<0.01)discard;
      gl_FragColor=vec4(vec3(0.84,0.9,0.93)*uLight,a);
    #include <fog_fragment>
    }`});
  const mesh=new THREE.InstancedMesh(geo,m,N);mesh.count=0;mesh.frustumCulled=false;mesh.renderOrder=6;mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(mesh);WK40.mesh=mesh;
  const pg=new THREE.BufferGeometry();const M=SP40.N;pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(M*3),3).setUsage(THREE.DynamicDrawUsage));pg.setAttribute('aS',new THREE.BufferAttribute(new Float32Array(M),1).setUsage(THREE.DynamicDrawUsage));pg.setAttribute('aA',new THREE.BufferAttribute(new Float32Array(M),1).setUsage(THREE.DynamicDrawUsage));
  const pm=new THREE.ShaderMaterial({uniforms:Object.assign({},THREE.UniformsLib.fog,{uScale:{value:600},uLight:{value:1}}),transparent:true,depthWrite:false,fog:true,
    vertexShader:`attribute float aS;attribute float aA;uniform float uScale;varying float vA;
    #include <fog_pars_vertex>
    void main(){vA=aA;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_PointSize=max(1.,aS*uScale/max(0.3,-mvPosition.z));gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
    }`,
    fragmentShader:`uniform float uLight;varying float vA;
    #include <fog_pars_fragment>
    void main(){float d=length(gl_PointCoord-0.5)*2.;float a=(1.-smoothstep(0.35,1.,d))*vA;if(a<0.01)discard;gl_FragColor=vec4(vec3(0.88,0.93,0.96)*uLight,a);
    #include <fog_fragment>
    }`});
  const pts=new THREE.Points(pg,pm);pts.frustumCulled=false;pts.renderOrder=7;scene.add(pts);SP40.pts=pts}
// k: 0 foam blob, 1 crest streak, 2 ring
function foam40(x,y,k,o){if(WK40.P.length>=WK40.N)WK40.P.shift();WK40.P.push(Object.assign({x,y,k,vx:0,vy:0,ang:0,s0:1,gs:0.3,ar:1,t:0,life:6,a0:0.6,r:Math.random()},o))}
function drop40(x,h,y,vx,vh,vy,s,a,life,mist){if(SP40.P.length>=SP40.N)SP40.P.shift();SP40.P.push({x,h,y,vx,vh,vy,s,a,life,t:0,mist:!!mist})}
function splash40(x,y,str){if(typeof scene==='undefined')return;wkInit40();str=clamp(str,0.1,3.5);const q=Math.sqrt(str);const n=Math.round(24+95*str);
  for(let i=0;i<n;i++){const a=Math.random()*TAU,col=i<n*0.38;const hs=col?Math.random()*0.7*q:(1.0+Math.random()*2.2)*q,vs=col?(3.2+Math.random()*3.4)*q:(1.4+Math.random()*2.6)*q;
    const r0=col?Math.random()*0.15*q:0.25*q+Math.random()*0.2*q;drop40(x+Math.cos(a)*r0,0.05,y+Math.sin(a)*r0,Math.cos(a)*hs,vs,Math.sin(a)*hs,(0.05+Math.random()*0.1)*(0.75+0.25*q),0.8,3,false)}
  for(let i=0;i<Math.round(9*str+3);i++){const a=Math.random()*TAU,d=Math.random()*0.5*q;drop40(x+Math.cos(a)*d,0.2+Math.random()*0.9*q,y+Math.sin(a)*d,Math.cos(a)*0.8,0.5+Math.random()*1.4*q,Math.sin(a)*0.8,(0.6+Math.random()*0.9)*q,0.26,1.0+Math.random()*0.8,true)}
  foam40(x,y,0,{s0:0.8*q,gs:0.55*q,life:5+2*q,a0:0.85});foam40(x,y,2,{s0:0.6*q,gs:1.6*q,life:2.6,a0:0.7});
  for(let i=0;i<Math.round(3+3*str);i++){const a=Math.random()*TAU,d=(0.4+Math.random()*0.8)*q;foam40(x+Math.cos(a)*d,y+Math.sin(a)*d,0,{s0:(0.25+Math.random()*0.35)*q,gs:0.25,life:3+Math.random()*3,a0:0.55,vx:Math.cos(a)*0.35,vy:Math.sin(a)*0.35})}
  if(typeof ripple==='function'){ripple(x,y,0.9*q);ripple(x,y,1.6*q)}}
// boats leave a wake: churned water behind the stern, two arms of crests spreading at the Kelvin angle, spray at the bow when fast
function wakeFor40(obj,x,y,a,spd,L,B,dt){const E=WK40.emit;let e=E.get(obj);if(!e){e={x,y,acc:0};E.set(obj,e)}const moved=Math.hypot(x-e.x,y-e.y);e.x=x;e.y=y;if(moved>20)return;const s=Math.abs(spd);if(s<0.5)return;
  const ca=Math.cos(a),sa=Math.sin(a),dir=Math.sign(spd)||1;const fx=ca*dir,fy=sa*dir;e.acc+=moved;const step=clamp(0.5+s*0.06,0.5,1.6);const k=clamp((s-0.4)/7,0,1);
  while(e.acc>step){e.acc-=step;const back=e.acc;const sx=x-fx*(L*0.5+back),sy=y-fy*(L*0.5+back);
    foam40(sx+(Math.random()-0.5)*B*0.2,sy+(Math.random()-0.5)*B*0.2,0,{s0:B*(0.55+0.2*Math.random()),gs:0.25+s*0.03,ar:1.4,ang:a,life:(4+7*k)*(B>4?1.6:1),a0:0.25+0.6*k});
    const out=s*0.34;for(const sd of [-1,1]){const nx=-fy*sd,ny=fx*sd;const ang=Math.atan2(fy,fx)+Math.PI+sd*-0.34;
      foam40(sx+nx*B*0.45,sy+ny*B*0.45,1,{s0:Math.max(0.9,B*0.6),gs:0.12+s*0.02,ar:3.2,ang,life:(3+6*k)*(B>4?1.5:1),a0:0.18+0.45*k,vx:nx*out,vy:ny*out})}}
  if(s>5.5&&Math.random()<dt*s*1.6){const bx=x+fx*L*0.32,by=y+fy*L*0.32;for(const sd of [-1,1]){const nx=-fy*sd,ny=fx*sd;drop40(bx+nx*B*0.45,0.1,by+ny*B*0.45,nx*(1+Math.random())+fx*s*0.5,1+Math.random()*1.6,ny*(1+Math.random())+fy*s*0.5,0.05+Math.random()*0.05,0.7,1.5,false);
      if(Math.random()<0.5)foam40(bx+nx*B*0.55,by+ny*B*0.55,0,{s0:0.5,gs:0.4,life:2.5,a0:0.45*k,vx:nx*1.2,vy:ny*1.2})}}}
function boatLB40(v){if(!v)return [5,2];const k=v.kind2,m=v.model||'';if(k==='jetski')return [3,1.2];if(/Microfun/.test(m))return [3.2,1.4];if(m==='Eka')return [4.1,1.45];if(/Flamingo/.test(m))return [6,2.3];if(k==='cb90')return [15.9,3.8];if(k==='speed')return [5.2,2];return [5,2]}
function updateWater40(dt){wkInit40();const lt=1-0.82*(TOD&&TOD.night||0);WK40.mesh.material.uniforms.uLight.value=lt;SP40.pts.material.uniforms.uLight.value=lt;
  SP40.pts.material.uniforms.uScale.value=renderer.domElement.height/(2*Math.tan(camera.fov*Math.PI/360));
  // who is making a wake
  if(P.mode==='boat'&&P.veh&&!P.veh.sunk){const [L,B]=boatLB40(P.veh);wakeFor40(P.veh,P.x,P.y,P.a,P.spd,L,B,dt)}
  for(const F of FERRIES){if(Math.abs(F.x-P.x)>500||Math.abs(F.y-P.y)>500)continue;const e=WK40.emit.get(F);const px=e?e.x:F.x,py=e?e.y:F.y;const mv=Math.hypot(F.x-px,F.y-py);const a=mv>0.001?Math.atan2(F.y-py,F.x-px):F.a;wakeFor40(F,F.x,F.y,a,mv/Math.max(dt,1e-3),F.len||30,(F.len||30)*0.2,dt)}
  // decals
  const W=WK40,P2=W.P;let n=0;const iA=W.mesh.geometry.attributes.iA,iK=W.mesh.geometry.attributes.iK,iR=W.mesh.geometry.attributes.iR;
  for(let i=P2.length-1;i>=0;i--){const p=P2[i];p.t+=dt;if(p.t>=p.life){P2.splice(i,1);continue}}
  for(const p of P2){if(n>=W.N)break;const c=curAt40(p.x,p.y);p.x+=(p.vx+c[0])*dt;p.y+=(p.vy+c[1])*dt;const dmp=Math.exp(-dt*0.6);p.vx*=dmp;p.vy*=dmp;const sz=p.s0+p.gs*p.t;const u=p.t/p.life;
    const a=p.a0*Math.min(1,p.t/0.18)*Math.pow(1-u,1.4);W.q.setFromAxisAngle(W.yA,-p.ang);W.p.set(p.x,0.03+(n%7)*0.002,p.y);W.s.set(sz*p.ar,1,sz);W.m4.compose(W.p,W.q,W.s);W.mesh.setMatrixAt(n,W.m4);iA.array[n]=a;iK.array[n]=p.k;iR.array[n]=p.r;n++}
  W.mesh.count=n;W.mesh.instanceMatrix.needsUpdate=true;iA.needsUpdate=iK.needsUpdate=iR.needsUpdate=true;
  // droplets
  const S2=SP40.P,g=SP40.pts.geometry,pa=g.attributes.position.array,sa=g.attributes.aS.array,aa=g.attributes.aA.array;let m=0;
  for(let i=S2.length-1;i>=0;i--){const p=S2[i];p.t+=dt;if(p.mist){p.vh-=0.3*dt;const d=Math.exp(-dt*1.2);p.vx*=d;p.vy*=d}else p.vh-=9.8*dt;p.x+=p.vx*dt;p.h+=p.vh*dt;p.y+=p.vy*dt;
    if(p.t>=p.life||(!p.mist&&p.h<0&&p.vh<0)){S2.splice(i,1);continue}}
  for(const p of S2){if(m>=SP40.N)break;pa[m*3]=p.x;pa[m*3+1]=p.h;pa[m*3+2]=p.y;sa[m]=p.mist?p.s*(1+p.t*0.8):p.s;aa[m]=p.a*(p.mist?Math.max(0,1-p.t/p.life):Math.min(1,(p.life-p.t)*3));m++}
  g.setDrawRange(0,m);g.attributes.position.needsUpdate=g.attributes.aS.needsUpdate=g.attributes.aA.needsUpdate=true;
  water40Hooks(dt)}
// ---- currents: water runs along the narrow sounds, strongest mid-channel and fading at the banks; open bays barely move ----
const CUR40={w:0,h:0,c:20,vx:null,vy:null};
function buildCurrents40(){const c=CUR40.c,w=Math.ceil(CW*CS/c),h=Math.ceil(CHH*CS/c);CUR40.w=w;CUR40.h=h;const vx=new Float32Array(w*h),vy=new Float32Array(w*h);const SEA=[0.95,0.31];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=REG.x0+(i+0.5)*c,y=REG.y0+(j+0.5)*c;const sd=shoreD(x,y);if(sd>-2.5)continue;const d=-sd;const gx=shoreD(x+6,y)-shoreD(x-6,y),gy=shoreD(x,y+6)-shoreD(x,y-6),gl=Math.hypot(gx,gy);if(gl<1e-3)continue;const nx=gx/gl,ny=gy/gl;
    let t=0,hit=false;for(let k=0;k<60;k++){const s=shoreD(x-nx*t,y-ny*t);if(s>-1){hit=true;break}t+=Math.max(3,-s*0.9);if(t>700)break}
    const W=hit?d+t:1e4;let sp=W>700?0.07:0.07+0.78*clamp((320-W)/240,0,1);sp*=sstep(5,22,W);sp*=0.3+0.7*Math.sin(Math.PI*clamp(d/W,0,1));sp*=sstep(1.5,9,d);
    let tx=-ny,ty=nx;const dt2=tx*SEA[0]+ty*SEA[1];if(dt2<0){tx=-tx;ty=-ty}sp*=0.25+0.75*Math.abs(dt2);vx[j*w+i]=tx*sp;vy[j*w+i]=ty*sp}
  // smooth twice so the mid-channel seam (where the nearest bank flips sides) disappears
  for(let it=0;it<2;it++){const ax=new Float32Array(vx),ay=new Float32Array(vy);for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const k=j*w+i;if(ax[k]===0&&ay[k]===0)continue;let sx=0,sy=0,n=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const q=k+b*w+a;sx+=ax[q];sy+=ay[q];n++}vx[k]=sx/n;vy[k]=sy/n}}
  CUR40.vx=vx;CUR40.vy=vy;const D=new Uint8Array(w*h*4);for(let k=0;k<w*h;k++){D[4*k]=clamp(Math.round((vx[k]/1.5+0.5)*255),0,255);D[4*k+1]=clamp(Math.round((vy[k]/1.5+0.5)*255),0,255);D[4*k+3]=255}
  const tex=new THREE.DataTexture(D,w,h,THREE.RGBAFormat);tex.magFilter=tex.minFilter=THREE.LinearFilter;tex.needsUpdate=true;waterUni.tCur.value=tex;
  // the water shader samples this texture over the same area as its depth map
  waterUni.uCurReg.value.set(REG.x0,REG.y0,w*c,h*c)}
const _cur40=[0,0];
function curAt40(x,y){const V=CUR40;if(!V.vx){_cur40[0]=_cur40[1]=0;return _cur40}const fx=clamp((x-REG.x0)/V.c-0.5,0,V.w-1.001),fy=clamp((y-REG.y0)/V.c-0.5,0,V.h-1.001);const i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*V.w+i;
  _cur40[0]=lerp(lerp(V.vx[k],V.vx[k+1],u),lerp(V.vx[k+V.w],V.vx[k+V.w+1],u),v);_cur40[1]=lerp(lerp(V.vy[k],V.vy[k+1],u),lerp(V.vy[k+V.w],V.vy[k+V.w+1],u),v);return _cur40}
waterUni.tCur={value:null};waterUni.uCurReg={value:new THREE.Vector4(0,0,1,1)};
{let fs=waterMat.fragmentShader;const a0='uniform sampler2D tRefl,tNorm,tDepth;',b0='vec3 n1=texture2D(tNorm,p*0.045+vec2(t*0.011,t*0.006)).xyz*2.-1.;',c0='vec3 n3=texture2D(tNorm,p*0.17+vec2(-t*0.02,t*0.03)).xyz*2.-1.;';
  if(fs.includes(a0)&&fs.includes(b0)&&fs.includes(c0)){fs=fs.replace(a0,'uniform sampler2D tRefl,tNorm,tDepth,tCur;uniform vec4 uCurReg;')
    .replace(b0,'vec2 cur=(texture2D(tCur,(p-uCurReg.xy)/uCurReg.zw).rg-0.5)*3.;float cl=min(1.,length(cur)*4.);float ph0=fract(t*0.2),ph1=fract(t*0.2+0.5),fw=abs(ph0*2.-1.);vec2 o0=cur*ph0*5.,o1=cur*ph1*5.;'+
      'vec3 n1=mix(texture2D(tNorm,(p-o0)*0.045+vec2(t*0.011,t*0.006)).xyz,texture2D(tNorm,(p-o1)*0.045+vec2(t*0.011,t*0.006)+0.37*cl).xyz,fw)*2.-1.;')
    .replace(c0,'vec3 n3=mix(texture2D(tNorm,(p-o0*1.3)*0.17+vec2(-t*0.02,t*0.03)).xyz,texture2D(tNorm,(p-o1*1.3)*0.17+vec2(-t*0.02,t*0.03)+0.53*cl).xyz,fw)*2.-1.;');
    waterMat.fragmentShader=fs;waterMat.needsUpdate=true}}
{const _iw=initWater;initWater=function(){_iw();try{buildCurrents40()}catch(e){console.error('currents',e)}}}
// the current carries a swimmer and a boat with it; splashes when you go in, when a vehicle goes in, when something is thrown in
const WH40={mode:null,vy:0,warned:false,bt:0,lx:0,ly:0};
function water40Hooks(dt){const H=WH40;
  if(H.mode&&H.mode!=='swim'&&P.mode==='swim'&&H.mode!=='boat'){const s=clamp(0.35+Math.abs(H.vy)/5,0.35,2.4);splash40(P.x,P.y,s)}
  H.mode=P.mode;H.vy=P.vy||0;
  if(!S.ride&&(P.mode==='swim'||(P.mode==='boat'&&P.veh&&!P.veh.sunk))){const c=curAt40(P.x,P.y),cs=Math.hypot(c[0],c[1]);if(cs>0.02){const nx=P.x+c[0]*dt,ny=P.y+c[1]*dt;
      if(!canMove(nx,ny,P.mode==='boat'?1.2:0.3,P.mode,0.1)){P.x=nx;P.y=ny;if(P.veh&&P.mode==='boat'){P.veh.x=P.x;P.veh.y=P.y}}}
    if(cs>0.45&&!H.warned){H.warned=true;toast(tr('Strömt','A current'),tr('Vattnet drar åt sidan här i sundet. Strömmen går mot havet.','The water pulls sideways here in the sound. The current runs out towards the sea.'),'#3fa8ff')}}
  // a boat run into the shore at speed throws spray off the bow
  if(P.mode==='boat'&&P.veh){H.bt=Math.max(0,H.bt-dt);const mv=Math.hypot(P.x-H.lx,P.y-H.ly);if(Math.abs(P.spd)>5&&mv<Math.abs(P.spd)*dt*0.2&&H.bt<=0){H.bt=1.2;const [L]=boatLB40(P.veh);splash40(P.x+Math.cos(P.a)*L*0.5,P.y+Math.sin(P.a)*L*0.5,1.3)}}
  H.lx=P.x;H.ly=P.y}
{const _ul=updateLife;updateLife=function(dt){_ul(dt);try{updateWater40(dt)}catch(e){if(!WK40.err){WK40.err=1;console.error('water40',e)}}}}
{const _sv=splashVeh29;splashVeh29=function(){const v=P.veh;if(v)splash40(P.x,P.y,v.big?3.5:v.type==='car'?2.8:1.6);return _sv.apply(this,arguments)}}
{const _sb=sinkBoat32;sinkBoat32=function(v){if(v&&!v.sunk&&P.veh!==v)splash40(v.x,v.y,1.4);return _sb.apply(this,arguments)}}
{const _sp=splat;splat=function(x,y,col,n,wet){_sp(x,y,col,n,wet);if(wet&&groundAt(x,y)<-0.1&&!onPier(x,y))splash40(x,y,0.45)}}
{const _sh=splash;splash=function(x,y,v){_sh(x,y,v);splash40(x,y,Math.min(0.6,(v||0.5)*0.45))}}
// more reeds in the sheltered shallows: denser stands, a little deeper and a little further along the shore
updateReeds=function(){const CAP=5200;if(!REEDS){REEDS=new THREE.InstancedMesh(reedGeo(),M_TREE,CAP);REEDS.count=0;REEDS.castShadow=true;REEDS.receiveShadow=true;REEDS.frustumCulled=false;REEDS.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(CAP*3),3);scene.add(REEDS)}
  if(Math.hypot(P.x-reedsAt.x,P.y-reedsAt.y)<25)return;reedsAt={x:P.x,y:P.y};
  const G=1.9,R=170,cx=Math.round(P.x/G),cy=Math.round(P.y/G),n=Math.ceil(R/G);let c=0;const q4=new THREE.Quaternion(),s3=new THREE.Vector3(),p3=new THREE.Vector3(),m4=new THREE.Matrix4(),col=new THREE.Color(),yA=new THREE.Vector3(0,1,0);
  // nearest first, so the cap trims the far edge rather than a random side
  const cells=[];for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d2=i*i+j*j;if(d2<=n*n)cells.push(d2*65536+(j+n)*256+(i+n))}cells.sort((a,b)=>a-b);
  for(const code of cells){if(c>=CAP)break;const i=(code&255)-n,j=((code>>8)&255)-n;const gx=cx+i,gy=cy+j;const r1=hash2(gx,gy,31),r2=hash2(gx,gy,32),r3=hash2(gx,gy,33);
    const x=(gx+r1)*G,y=(gy+r2)*G;const sd=shoreD(x,y);if(sd>1.0||sd<-16)continue;const gh=groundAt(x,y);if(gh>0.3||gh<-1.6)continue;
    const patch=nt(x*0.016+71,y*0.016+13);if(patch<0.34)continue;let dens=sstep(0.34,0.5,patch)*(1-sstep(-11,-16,sd));
    if(x>120&&x<330&&y>-30&&y<140)continue;const sh=sheltered(x,y);if(sh<2)continue;if(sh<3)dens*=0.5;
    const [inx,iny]=shoreN(x,y);const lc=covAt(x+inx*(Math.max(0,-sd)+5),y+iny*(Math.max(0,-sd)+5));if(lc===C_PAVED||lc===C_WATER)continue;if(lc===C_ROCK)dens*=0.3;if(r3>dens)continue;
    if(onPier(x,y)||onPier(x+2.5,y)||onPier(x-2.5,y)||onPier(x,y+2.5)||onPier(x,y-2.5))continue;
    const s=0.75+r1*0.55;q4.setFromAxisAngle(yA,r2*TAU);s3.set(s*(1+r3*0.6),s*(0.85+r2*0.3),s*(1+r1*0.6));p3.set(x,Math.max(gh,-0.45),y);m4.compose(p3,q4,s3);REEDS.setMatrixAt(c,m4);
    const k=0.85+r3*0.3;col.setRGB(k,k*(0.95+r1*0.1),k*0.9);REEDS.setColorAt(c,col);c++}
  REEDS.count=c;REEDS.instanceMatrix.needsUpdate=true;REEDS.instanceColor.needsUpdate=true};
