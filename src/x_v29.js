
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
  const sw=v.mesh.userData.swheel;const ox=sw?sw[0]-0.45:st[0]+0.12,oy=sw?sw[1]-1.335:st[1]-0.95;v.mesh.updateMatrixWorld(true);_seatV.set(ox,oy,st[2]).applyMatrix4(v.mesh.matrixWorld);karl.position.copy(_seatV);karl.quaternion.copy(v.mesh.quaternion)}}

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
    const dec=(VP33.hb?(VP33.gh||2.2):(VP33.gd||6.5))*dt;VP33.slip=Math.abs(VP33.slip)<dec?0:VP33.slip-Math.sign(VP33.slip)*dec}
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
  const ef=Math.abs(wrap(TRK.flip)),es0=wrap(TRK.spin),skate=P.mode==='skate';const back=Math.abs(Math.abs(es0)-Math.PI)<0.8;const es=back?Math.abs(Math.abs(es0)-Math.PI):Math.abs(es0);const name=trickName();
  TRK.on=false;TRK.inAir=false;const two=P.mode==='bike'||P.mode==='skate';const slow=two&&Math.abs(P.spd)<9.75;const ok=slow||ef<(two?0.9:1.15)&&es<(two?0.75:1.15);if(slow&&!back&&es>0.3){P.a+=es0;P.spd*=Math.max(0.35,Math.cos(es0)*0.85);shake=Math.max(shake,0.2)}else if(slow&&!(ef<0.9&&es<0.75)){P.spd*=0.5;shake=Math.max(shake,0.25)}TRK.spin=TRK.flip=TRK.ws=TRK.wf=0;
  if(ok){if(back){P.a+=Math.PI;P.spd=-P.spd;if(P.veh)P.veh.a=P.a}if(name){S.tricks=(S.tricks||0)+1;toast(name+'!',tr(['Ren landning.','Ingen såg det. Ingen alls.','Mamma hade blundat.','Det där borde ha filmats.'][S.tricks%4],['Clean landing.','Nobody saw it. Nobody at all.','Mum would have looked away.','Somebody should have filmed that.'][S.tricks%4]),'#ffd84a');blip(880,0.08)}}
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
  HB.st=(HB.st||0)+(((keys.right?1:0)-(keys.left?1:0))-(HB.st||0))*Math.min(1,dt*5);VP33.hy=0;
  if(hb&&Math.abs(P.spd)>1.5){const st=HB.st;const big=P.veh.big;const yaw=st*Math.sign(P.spd)*clamp(Math.abs(P.spd)/7,0,1)*(big?0.5:m==='car'?1.15:1.9)*dt;VP33.hy=yaw;const c=Math.cos(yaw),sn=Math.sin(yaw);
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
{const _k=updateKarl;updateKarl=function(dt){_k(dt);if(karl)karl.userData.sl37=0;const v=P.veh;if(P.mode!=='car'||!v||v.big||!v.mesh||!karl||!karl.visible)return;const B=vehBox(v);if(!B)return;
  if(v.model==='Porsche Boxster'){karl.position.y-=0.11;karl.userData.sl37=0.11;karl.updateMatrixWorld(true);return}// v46: open car, he sits low in it by the same amount every time
  karl.updateMatrixWorld(true);headWorld(_hw37);if(!v._roofY||v._roofT<=0){v._roofT=0.5;_vrc.set(_vro.set(_hw37.x,_hw37.y+3,_hw37.z),_vrd.set(0,-1,0));_vrc.far=4;v.mesh.updateMatrixWorld(true);const h=_vrc.intersectObject(v.mesh,true).find(q=>{for(let o=q.object;o;o=o.parent)if(o.visible===false)return false;return !(q.object.material&&q.object.material.transparent)});
    v._roofY=h?h.point.y-v.mesh.position.y:null}v._roofT-=dt||0.016;if(v._roofY==null)return;const roof=v.mesh.position.y+v._roofY-0.09,top=_hw37.y+0.22;if(top>roof){const sl=Math.min(0.22,top-roof);karl.position.y-=sl;karl.userData.sl37=sl;karl.updateMatrixWorld(true)}}}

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
  // v41 (Jonas): the back swings well forward at the catch, where the oar handles reach towards the stern, and back at the finish
  const lean=-0.12-0.33*k;for(let i=0;i<2;i++){A[i].sh.rotation.set((i?1:-1)*(0.1+0.08*(1-k)/2),0,0.45+0.55*k);A[i].el.rotation.z=0.35+1.45*(1-k)/2;L[i].hip.rotation.z=1.25+0.12*k;L[i].knee.rotation.z=-1.0-0.3*(1-k)/2;L[i].hip.rotation.x=(i?-1:1)*0.18}
  u.torso.rotation.z=lean;u.head.rotation.z=-lean*0.7;applyArchie(karl)}}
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
let WPX40=256;
function weightChunk40(x0,y0){const N=WPX40,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d');const img=g.createImageData(N,N);weightRows40(img.data,N,x0,y0,0,N);return weightDeco40(cv,g,img,x0,y0)}
function weightRows40(D,N,x0,y0,r0,r1){const inv=TS/N;
  for(let py=r0;py<r1;py++){const y=y0+(py+0.5)*inv;for(let px=0;px<N;px++){const x=x0+(px+0.5)*inv;const jx=x+(nt(x*0.33,y*0.33)-0.5)*7,jy=y+(nt(x*0.33+50,y*0.33+50)-0.5)*7;const cl=covAt(jx,jy);const h=groundAt(x,y);
    const hx=groundAt(x+1.5,y)-groundAt(x-1.5,y),hy=groundAt(x,y+1.5)-groundAt(x,y-1.5);const slope=Math.hypot(hx,hy)/3;groundColor(x,y,cl,h,slope);const k=4*(py*N+px);
    let R=0,G=0,B=0;if(cl===C_WATER){B=h>-2.5?200:0}else{R=GCR;if(cl===C_PAVED)G=1-R;else if(cl===C_SAND)B=0.75*(1-R);else if(cl===C_FARM)B=0.25*(1-R);R*=255;G*=255;B*=255}
    D[k]=R;D[k+1]=G;D[k+2]=B;D[k+3]=255}}}
function weightDeco40(cv,g,img,x0,y0){const sc=cv.width/TS;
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

// ================= v41 =================
// ---- Jonas's jetty: E opens the sauna anywhere on the stem and the sauna deck; fishing only off the pontoon ----
function jpZone41(x,y){const dx=x-JPIER.S1[0],dy=y-JPIER.S1[1];const a=dx*JPIER.f[0]+dy*JPIER.f[1],b=dx*JPIER.r[0]+dy*JPIER.r[1];if(a<-37||a>8||Math.abs(b)>9)return null;if(!onPier(x,y))return null;return a>=-0.2&&b>=-0.9?'pontoon':'jetty'}
{const _fs=fishSpot;fishSpot=function(){if(jpZone41(P.x,P.y)==='jetty')return null;return _fs()}}
{const _fn=findNear;findNear=function(){const b=_fn();if(P.mode!=='foot'||P.veh||S.ride||S.sauna||jpZone41(P.x,P.y)!=='jetty')return b;if(b&&(b.prio||b.kind==='veh'||b.kind==='pickfish'||b.kind==='deadfish'))return b;
  const p=POIS.find(q=>q.kind==='sauna');return p?{kind:'poi',p,label:poiLabel(p)}:b}}
// ---- a glancing blow off a building: the car scrapes along the wall, turns with it and drives on (Jonas: not above 120 km/h, not head-on) ----
const GL41={cd:0};
{const _im=impact33;impact33=function(why,nx,ny,r,m){const v=P.veh;
  if(why==='bld'&&v&&!v.big&&Math.abs(P.spd)>1.5){const ca=Math.cos(P.a),sa=Math.sin(P.a),sg=Math.sign(P.spd)||1;const V=[ca*P.spd-sa*VP33.slip,sa*P.spd+ca*VP33.slip];const sp=Math.hypot(V[0],V[1]);
    const HL=v.type==='car'?2.2:0.95;const b=buildingAt(nx+ca*HL*sg,ny+sa*HL*sg,0.9)||buildingAt(nx,ny,r+0.3)||buildingAt(P.x+ca*HL*sg,P.y+sa*HL*sg,1.2);
    if(b&&sp<120/3.6){const w=wallNormal(b,P.x,P.y),n=[w[0],w[1]];const vn=V[0]*n[0]+V[1]*n[1],inc=-vn/sp;
      if(vn<0&&inc<0.82){let t=[-n[1],n[0]],vt=V[0]*t[0]+V[1]*t[1];if(vt<0){t=[-t[0],-t[1]];vt=-vt}
        const nt=vt*(1-0.1-0.45*inc*inc),out=Math.min(0.3*-vn+0.8,3.5);const NV=[t[0]*nt+n[0]*out,t[1]*nt+n[1]*out];
        P.a=Math.atan2(NV[1],NV[0])+(sg<0?Math.PI:0);P.spd=sg*Math.hypot(NV[0],NV[1]);VP33.slip=0;VP33.w=(Math.random()-0.5)*0.3;P.x+=n[0]*0.15;P.y+=n[1]*0.15;
        const sev=-vn*1.3;if(GL41.cd<=0){GL41.cd=0.35;shake=Math.max(shake,Math.min(1,0.12+sev/12));metalCrunch(sev);const hx=w[2],hy=w[3];
          if(sev>2)debris(hx,P.h+0.6,hy,v.col!=null?v.col:0x888888,Math.round(3+sev),Math.min(4,1+sev*0.25),1.5+sev*0.15);if(sev>1.5)debris(hx,P.h+0.45,hy,0xffc050,Math.round(5+sev*1.5),2.5,1.2)}
        v.dmg=(v.dmg||0)+Math.max(0,sev-4)**2*0.6;if(v.dmg>300&&!v.wreck&&v.type!=='bike'&&v.type!=='skate'){v.wreck=true;v.fuel=0;toast(tr('Kvaddad','Written off'),tr('Kylaren ångar, motorn tystnar. Den här kommer ingenstans mer.','The radiator steams and the engine dies. This one is going nowhere any more.'),'#ff4a3a')}
        const two=m==='mc'||m==='moped'||m==='bike'||m==='skate'||v.kind2==='quad';if(two&&sev>7.5){throwRider(v,sp,V);return}
        S.crashCd=0.3;return}}}
  return _im(why,nx,ny,r,m)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);if(GL41.cd>0)GL41.cd-=dt}}
// ---- Microfun is a small open boat (Jonas): a 3.4 m glassfibre runabout with a tiller outboard, a thwart, a stern bench and a short foredeck ----
function makeMicrofun41(col){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const hc=hexc(col);
  const hullM=vmat('hullMF:'+col,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.26,map:bandTex('mf'+col,-0.34,0.62,'#f2f0ea',[[-0.34,-0.035,'#6e2a22'],[-0.035,-0.005,'#1b1c1e'],[0.12,0.36,hc],[0.385,0.405,hc]])});m.userData.envK=1.1;return m});
  const B=0.68,H={key:'hullMF',open:true,x0:-1.6,x1:1.8,B,y0:-0.34,y1:0.62,floorY:-0.02,xfd:0.95,cap:0.06,crown:0.04,hullM,floorM:BM.deck(),N:26,
    sec:t=>{const gw=B*(t<0.42?0.9+0.1*Math.sin(t/0.42*Math.PI/2):Math.sqrt(Math.max(0,1-Math.pow((t-0.42)/0.58,2.2))));const gy=0.42+0.15*Math.pow(Math.max(0,t-0.5)/0.5,2);const k=-0.24+0.74*Math.pow(Math.max(0,t-0.55)/0.45,2.2);const cw=gw*0.82;const d=0.22+0.42*Math.max(0,t-0.4)/0.6;return {k,cw,cy:Math.min(k+cw*d,k+(gy-k)*0.6),gw,gy,fl:0.035*gw/B}}};
  const hb=buildHull(st,H);const S=hb.S;const gel=BM.gel();const cush=BM.vinyl(0x1d3260);
  // thwart across the middle, stern bench with the fuel tank under it, a little cushion where the driver sits
  {const w=hullZ(S(0.15),0.3)-0.03;st.add(rbox(0.26,0.03,2*w,0.01,BM.teak(),0.15,0.3,0))}
  {const w=hullZ(S(-1.2),0.28)-0.03;st.add(rbox(0.5,0.3,2*w,0.03,gel,-1.25,0.13,0));st.add(rbox(0.46,0.05,0.62,0.02,cush,-1.22,0.305,0.12));
    st.add(rbox(0.26,0.18,0.3,0.03,vmat('tankR',()=>new THREE.MeshStandardMaterial({color:0xb81c14,roughness:0.4})),-0.85,0.07,-0.2));st.add(vtube([[-0.98,0.16,-0.2],[-1.2,0.05,-0.3],[-1.52,0.2,-0.05]],0.008,VM.blackP(),8))}
  // bow eye, cleats, a small bow light and grab handles on the transom
  for(const z of [-1,1]){const s1=S(-1.45),s2=S(0.7);cleat(st,-1.45,s1.gy+0.022,z*(s1.gw-0.03),0);cleat(st,0.7,s2.gy+0.022,z*(s2.gw-0.03),0)}
  {const s=S(1.6);navLight(st,1.6,s.gy+0.04,0);const t=new THREE.Mesh(new THREE.TorusGeometry(0.022,0.006,6,12),VM.chrome());t.position.set(1.72,0.05,0);t.rotation.y=Math.PI/2;st.add(t)}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);
  // name on both sides of the bow
  {const nm=textPlane('MICROFUN',0.62,0.11,'bold italic % Arial,sans-serif','#f4f2ec',null);const s=S(0.95);for(const sd of [1,-1]){const q=nm.clone();q.position.set(0.95,s.gy-0.13,sd*(hullZ(s,s.gy-0.13)+0.012));q.rotation.y=sd>0?0:Math.PI;q.rotation.x=sd*-0.12;g.add(q)}}
  // a 25 hp tiller outboard: the tiller swings with the steering
  const ob=makeOutboard(0.68,0x1a1b1d,0.5);ob.pv.position.set(-1.62,S(-1.6).gy+0.02,0);g.add(ob.pv);
  {const tl=new THREE.Group();tl.position.set(-0.08,0.2,0);tl.add(vtube([[0,0,0],[0.3,0.05,0],[0.52,0.08,0]],0.018,VM.blackP(),8));const gr=vcyl(0.026,0.024,0.16,vmat('gripR',()=>new THREE.MeshStandardMaterial({color:0x2a2b2d,roughness:0.85})),10);gr.rotation.z=Math.PI/2-0.08;gr.position.set(0.6,0.085,0);tl.add(gr);ob.pv.add(tl)}
  g.userData.steer=[ob.pv];g.userData.prop=[ob.prop];return g}
{const _vm=vehMesh;vehMesh=function(v){if(v&&v.model==='Microfun'){v.helm={back:1.22,y:-0.12,side:0.12};return makeMicrofun41(v.col)}return _vm.apply(this,arguments)}}
// ================= v41: Jonas's corner of Skarpö, from his marked-up screenshot =================
// the property stands on a low rise: the side road climbs to it from Skarpövägen; granite knolls between the main road and the house
// and under the gazebo; north of the main road the ground drops to a wet hollow with a pond and reeds
const TERR41={
  PC:[1176,-753,1214,-758,1227,-731,1240,-702,1252,-668,1204,-660,1198,-698,1178,-727],
  RKU:[1146,-760,1152,-771,1165,-773,1177,-765,1183,-751,1178,-742,1168,-738,1155,-743],
  RKG:[1180,-731,1186,-729,1190,-722,1196,-716,1202,-710,1205,-703,1199,-700,1193,-703,1189,-711,1183,-720],
  LG:{x:1131,y:-818,ux:-0.6,uy:-0.8,a:30,b:16},POND:{x:1123,y:-829,a:12,b:8}};
function inDist41(P,x,y){return pipF(P,x,y)?polyDistF(P,x,y):-polyDistF(P,x,y)}
function plat41(x,y){const d=inDist41(TERR41.PC,x,y);const sd=shdAt41(x,y);return 2.4*(1-sstep(0,45,Math.max(0,-d)))*sstep(2,26,sd)}
function shdAt41(x,y){const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);if(i<0||j<0||i>=CW||j>=CHH)return 0;return SHD[j*CW+i]}
function bldDist41(x,y){let d=1e9;const a=bGrid.get(gk(Math.floor(x/BG),Math.floor(y/BG)));for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){const a2=bGrid.get(gk(Math.floor(x/BG)+di,Math.floor(y/BG)+dj));if(a2)for(const bi of a2){const b=BLD[bi];if(x<b.x0-30||x>b.x1+30||y<b.y0-30||y>b.y1+30)continue;d=Math.min(d,polyDist(b.pts,b.n,x,y))}}return d}
function terr41(){const T=TERR41,i0=Math.floor((1060-REG.x0)/CS),i1=Math.floor((1290-REG.x0)/CS),j0=Math.floor((-890-REG.y0)/CS),j1=Math.floor((-640-REG.y0)/CS);const D=[];
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]===C_WATER)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;
    const pl=plat41(x,y);let rock=0,low=0,cov=-1;
    const du=inDist41(T.RKU,x,y),dg=inDist41(T.RKG,x,y);
    if(du>-3){const n=nt(x*0.16+11,y*0.16+5);rock=Math.max(rock,3.4*sstep(-2,7,du)*(0.7+0.6*n));if(du>1.5)cov=C_ROCK}
    if(dg>-3){const n=nt(x*0.2+3,y*0.2+17);rock=Math.max(rock,1.9*sstep(-2,4.5,dg)*(0.75+0.5*n));if(dg>1)cov=C_ROCK}
    {const L=T.LG,dx=x-L.x,dy=y-L.y,u=(dx*L.ux+dy*L.uy)/L.a,v=(-dx*L.uy+dy*L.ux)/L.b,e=Math.hypot(u,v)+(nt(x*0.1,y*0.1)-0.5)*0.35;if(e<1.15){low=0.75*(1-sstep(0.55,1.15,e));if(e<0.85)cov=C_WET}
      const Pd=T.POND,px=x-Pd.x,py=y-Pd.y,pu=(px*L.ux+py*L.uy)/Pd.a,pv=(-px*L.uy+py*L.ux)/Pd.b,pe=Math.hypot(pu,pv)+(nt(x*0.13+40,y*0.13)-0.5)*0.45;if(pe<1.25)low+=1.2*(1-sstep(0.45,1.25,pe))}
    const bd=(rock||low)?bldDist41(x,y):1e9;const bw=sstep(2,7,bd);rock*=bw;low*=bw;
    let dz=pl+rock-low;const nr=nearRoad(x,y,14,DRIVEF);if(nr){const hw=nr.rd.hw,wr=1-sstep(hw+1.2,hw+6.5,nr.dc);if(wr>0)dz=lerp(dz,plat41(nr.x,nr.y),wr);if(wr>0.5)cov=-1}
    D.push([k,dz,cov])}
  for(const [k,dz,cov] of D){HG[k]+=dz;if(cov>=0&&COV[k]!==C_PAVED)COV[k]=cov}
  // the pond: cells that now lie below the water line become water; signed shore distance redone around it
  let any=false;for(const [k] of D)if(HG[k]<-0.15&&COV[k]!==C_WATER){COV[k]=C_WATER;HG[k]=Math.min(HG[k],-0.35);any=true}
  if(any)for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i,w=COV[k]===C_WATER;let d=1e9;for(let b=-8;b<=8;b++)for(let a=-8;a<=8;a++){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=CW||jj>=CHH)continue;if((COV[jj*CW+ii]===C_WATER)!==w)d=Math.min(d,Math.hypot(a,b))}
    if(d<1e9){const v=d*CS-CS/2;SHD[k]=w?-v:v}}}
{const _dw=decodeWorld;decodeWorld=function(d,pr){_dw(d,pr);try{terr41()}catch(e){console.error('terr41',e)}}}
// the two hedges along Jonas's property, from the drive down to the water (all the yellow houses inside them)
const HEDGE41=[[1181,-733,1185,-722,1189.5,-712,1194,-705,1198,-701.5,1201,-688,1204,-672,1206,-660,1207,-650],[1211,-753,1215.5,-744,1219.5,-735,1226,-722,1232,-712,1238,-702,1244,-688,1249,-670,1252,-656,1254,-646]];
function hedgeLine41(P){const out=[];for(let k=0;k+3<P.length;k+=2){const ax=P[k],ay=P[k+1],bx=P[k+2],by=P[k+3],L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(L/0.5));for(let i=(k?1:0);i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;if(groundAt(x,y)<0.45)return out;out.push([x,y])}}return out}
let HEDGE41P=null;
function hedgePts41(){if(!HEDGE41P)HEDGE41P=HEDGE41.map(hedgeLine41);return HEDGE41P}
function hedgeTex41(){return vtex('hedge41',256,256,(x,w,h)=>{x.fillStyle='#24391b';x.fillRect(0,0,w,h);const r=mulberry32(41);for(let i=0;i<5200;i++){const v=r(),px=r()*w,py=r()*h,s=1.6+r()*2.8;x.fillStyle=`rgb(${28+v*58|0},${52+v*78|0},${20+v*30|0})`;x.beginPath();x.ellipse(px,py,s,s*0.55,r()*TAU,0,TAU);x.fill();if(r()<0.18){x.fillStyle='rgba(10,18,8,0.55)';x.beginPath();x.arc(r()*w,r()*h,1.5+r()*3,0,TAU);x.fill()}}},{rep:true})}
function makeHedge41(pts){const prof=[[-0.45,0],[-0.52,0.35],[-0.55,0.9],[-0.52,1.35],[-0.4,1.62],[-0.18,1.74],[0,1.76],[0.18,1.74],[0.4,1.62],[0.52,1.35],[0.55,0.9],[0.52,0.35],[0.45,0]];const NP=prof.length;
  const pos=[],uv=[],idx=[];let s=0;for(let i=0;i<pts.length;i++){const [x,y]=pts[i];const p0=pts[Math.max(0,i-1)],p1=pts[Math.min(pts.length-1,i+1)];let tx=p1[0]-p0[0],ty=p1[1]-p0[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const nx=-ty,ny=tx;if(i)s+=Math.hypot(x-pts[i-1][0],y-pts[i-1][1]);
    const g=groundAt(x,y)-0.05;const bulge=1+(nt(s*0.35+3,7)-0.5)*0.35,hb=1+(nt(s*0.22,19)-0.5)*0.22;let pl=0;
    for(let k=0;k<NP;k++){const [w,h]=prof[k];const j=(nt(s*1.7+k*1.3,k*2.1+s*0.4)-0.5)*0.09;const ww=w*bulge+Math.sign(w)*j,hh=h*hb+(h>1?j:0);pos.push(x+nx*ww,g+hh,y+ny*ww);if(k)pl+=Math.hypot(prof[k][0]-prof[k-1][0],prof[k][1]-prof[k-1][1]);uv.push(s/0.9,pl/0.9)}}
  for(let i=0;i+1<pts.length;i++)for(let k=0;k+1<NP;k++){const a=i*NP+k,b=a+NP;idx.push(a,b,a+1,a+1,b,b+1)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const m=new THREE.MeshStandardMaterial({map:hedgeTex41(),roughness:0.95,side:THREE.DoubleSide});ENV_MATS.push(m);const o=new THREE.Mesh(geo,m);o.castShadow=true;o.receiveShadow=true;return o}
function hedgeHit41(x,y,r){for(const L of hedgePts41()){for(let i=0;i+1<L.length;i++){const a=L[i],b=L[i+1];if(Math.abs(x-a[0])>4||Math.abs(y-a[1])>4)continue;if(segDist(x,y,a[0],a[1],b[0],b[1])[0]<0.5+r*0.8)return true}}return false}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli')return w;if(x>1170&&x<1265&&y>-760&&y<-640&&hedgeHit41(x,y,r||0.3)&&P.h<groundAt(x,y)+1.6)return 'bld';return null}}
// a children's playhouse on the knoll: falu red with white corners, a white window and door, a little felt roof
function makePlayhouse41(){const g=new THREE.Group();const W=1.7,D=1.4,H=1.3,rise=0.75;const red=new THREE.MeshStandardMaterial({map:panelTex('#8e2a1e'),roughness:0.9}),wh=mat(0xf4f2ea,{roughness:0.6}),felt=mat(0x2a2a2c,{roughness:0.95}),stone=mat(0x77736c,{roughness:0.95});
  for(const [x,z] of [[-0.7,-0.55],[0.7,-0.55],[-0.7,0.55],[0.7,0.55]])g.add(bx(0.28,0.5,0.28,stone,x,-0.15,z));g.add(bx(W+0.1,0.1,D+0.1,mat(0x6a5038,{roughness:0.9}),0,0.12,0));
  g.add(texBox(W,H,D,red,0,0.17+H/2,0,1,1));for(const sx of [-1,1])for(const sz of [-1,1])g.add(bx(0.1,H,0.1,wh,sx*W/2,0.17+H/2,sz*D/2));
  for(const sz of [-1,1]){const t=gableTri(D+0.02,rise,red);t.position.set(0,0,0);const gg=new THREE.Group();gg.add(t);gg.rotation.y=Math.PI/2;gg.position.set(sz*(W/2+0.003),0.17+H,0);if(sz<0)gg.rotation.y=-Math.PI/2;g.add(gg)}
  for(const sz of [-1,1]){const s=Math.hypot(D/2,rise)+0.18,ang=Math.atan2(rise,D/2);const p=bx(W+0.36,0.05,s,felt,0,0.17+H+rise/2,sz*(D/4+0.07));p.rotation.x=sz*ang;g.add(p);const bb=bx(W+0.38,0.1,0.03,wh,0,0.17+H+rise/2-0.05,sz*(D/4+0.07+s/2*Math.cos(ang)));g.add(bb)}
  g.add(bx(W+0.4,0.06,0.08,felt,0,0.17+H+rise+0.02,0));
  // door on the front (+z), window on the side (+x)
  g.add(bx(0.55,0.95,0.04,mat(0x8e2a1e,{roughness:0.8}),-0.35,0.17+0.5,D/2+0.02));for(const [w,h,x,y] of [[0.65,0.06,-0.35,1.15],[0.06,1.0,-0.65,0.67],[0.06,1.0,-0.05,0.67]])g.add(bx(w,h,0.05,wh,x,y,D/2+0.03));
  g.add(sph(0.025,mat(0xd8c060,{metalness:0.6,roughness:0.3}),-0.13,0.7,D/2+0.06));
  addWin(g,W/2,0.17+0.8,0,0.5,0.5,'x',wh);addWin(g,0.45,0.17+0.85,D/2,0.4,0.4,'z',wh);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
// five mailboxes on tall posts across Skarpövägen from the side road, the neighbourhood notice board behind them
function makeMailboxes41(){const g=new THREE.Group();const wood=mat(0x6e5a44,{roughness:0.9}),cols=[0x2f5a3a,0x7d8288,0x22262a,0x2c4a7a,0xe8e4da];const r=mulberry32(77);
  g.add(bx(2.6,0.09,0.12,wood,0,0.98,0));for(const x of [-1.1,1.1]){g.add(bx(0.1,1.35,0.1,wood,x,0.5,0));g.add(bx(0.06,0.5,0.06,wood,x,0.55,0.18).rotateX(0.6))}
  for(let i=0;i<5;i++){const x=-1.0+i*0.5,c=cols[i];const m=mat(c,{roughness:0.45,metalness:0.35});const bg=new THREE.Group();bg.position.set(x,1.03,0);
    bg.add(bx(0.32,0.34,0.4,m,0,0.17,0));const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.4,14,1,false,0,Math.PI),m);lid.rotation.x=Math.PI/2;lid.rotation.z=Math.PI/2;lid.position.set(0,0.34,0);bg.add(lid);
    bg.add(bx(0.33,0.025,0.02,mat(0x18181a,{roughness:0.5}),0,0.3,0.205));const nm=bx(0.14,0.05,0.005,mat(0xf4f2ea,{roughness:0.6}),0,0.14,0.203);bg.add(nm);
    if(i===2||i===4){const fl=bx(0.03,0.12,0.03,mat(0xd02818,{roughness:0.5}),0.18,0.42,-0.05);fl.rotation.z=-0.2;bg.add(fl)}g.add(bg)}
  // the notice board
  const nb=new THREE.Group();nb.position.set(0,0,-1.25);for(const x of [-0.8,0.8])nb.add(bx(0.1,2.25,0.1,wood,x,1.1,0));
  nb.add(bx(1.5,1.0,0.06,wood,0,1.5,0));const pm=new THREE.MeshStandardMaterial({map:boardTex41(),roughness:0.85});const face=new THREE.Mesh(new THREE.PlaneGeometry(1.38,0.88),pm);face.position.set(0,1.5,0.035);nb.add(face);
  for(const sz of [-1,1]){const rf=bx(1.8,0.04,0.34,mat(0x3a3430,{roughness:0.9}),0,2.15,sz*0.13);rf.rotation.x=sz*0.5;nb.add(rf)}g.add(nb);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
function boardTex41(){return vtex('board41',512,320,(x,w,h)=>{x.fillStyle='#4a5a3a';x.fillRect(0,0,w,h);const r=mulberry32(12);for(let i=0;i<900;i++){x.fillStyle=r()<0.5?'rgba(0,0,0,0.08)':'rgba(255,255,255,0.05)';x.fillRect(r()*w,r()*h,2,2)}
  const notes=[[18,16,150,120,'#f6f2e2','LOPPIS','lör 10-14'],[184,24,130,160,'#f4e27a','MIDSOMMAR','på ängen 24/6'],[330,14,162,110,'#ffffff','BORTSPRUNGEN','katt, svart-vit'],[24,160,140,140,'#dce8f4','GRANN-','SAMVERKAN'],[188,200,150,104,'#f6d8d0','BÅTPLATS','uthyres'],[352,140,140,160,'#f2f0e6','SOPTUNNAN','töms tisdagar']];
  for(const [px,py,pw,ph,c,a,b] of notes){x.save();x.translate(px+pw/2,py+ph/2);x.rotate((r()-0.5)*0.12);x.fillStyle='rgba(0,0,0,0.25)';x.fillRect(-pw/2+3,-ph/2+3,pw,ph);x.fillStyle=c;x.fillRect(-pw/2,-ph/2,pw,ph);x.fillStyle='#222';x.textAlign='center';x.font='bold 22px Arial';x.fillText(a,0,-ph/2+36);x.font='18px Arial';x.fillText(b,0,-ph/2+64);
    for(let k=0;k<3;k++){x.fillStyle='rgba(40,40,40,0.5)';x.fillRect(-pw/2+14,-ph/2+80+k*14,pw-28,2)}x.fillStyle='#c02018';x.beginPath();x.arc(0,-ph/2+8,5,0,TAU);x.fill();x.restore()}})}
// granite slabs breaking through the knolls
let ROCKM41=null;
function rockMat41(){if(ROCKM41)return ROCKM41;const m=new THREE.MeshStandardMaterial({color:0xcfcac2,roughness:0.92});ENV_MATS.push(m);new THREE.TextureLoader().load('nature/rock.jpg',t=>{t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;m.map=t;m.needsUpdate=true},undefined,()=>{});ROCKM41=m;return m}
function slabGeo41(seed){const geo=new THREE.IcosahedronGeometry(1,3);const p=geo.attributes.position,uv=[];const v=new THREE.Vector3();const o=seed*7.3;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=nt(v.x*1.1+o,v.z*1.1+v.y*0.6)*0.38+nt(v.x*2.9+o,v.y*2.9+v.z)*0.14;v.multiplyScalar(0.8+n);if(v.y>0.25)v.y=0.25+(v.y-0.25)*0.35;p.setXYZ(i,v.x,v.y,v.z);uv.push(v.x*0.9+0.5,v.z*0.9+v.y*0.5+0.5)}
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();return geo}
function makeSlabs41(){const g=new THREE.Group();const m=rockMat41();const r=mulberry32(4141);const T=TERR41;let n=0;
  for(const [P,cnt,big] of [[T.RKU,12,1],[T.RKG,6,0.65]]){let tries=0,placed=0;while(placed<cnt&&tries++<400){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let k=0;k<P.length;k+=2){x0=Math.min(x0,P[k]);x1=Math.max(x1,P[k]);y0=Math.min(y0,P[k+1]);y1=Math.max(y1,P[k+1])}
      const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0);if(inDist41(P,x,y)<1.2)continue;const nr=nearRoad(x,y,6,DRIVEF);if(nr&&nr.d<1.6)continue;if(Math.hypot(x-JP.gazebo.x,y-JP.gazebo.y)<3.4)continue;if(hedgeHit41(x,y,1.2))continue;if(Math.hypot(x-PLAY41.x,y-PLAY41.y)<2.6)continue;if(buildingAt(x,y,1.5))continue;
      const sx=(1.4+r()*2.6)*big,sz=(1.1+r()*1.9)*big,sy=0.45+r()*0.6;const o=new THREE.Mesh(slabGeo41(n++),m);o.scale.set(sx,sy,sz);o.rotation.set((r()-0.5)*0.25,r()*TAU,(r()-0.5)*0.25);o.position.set(x,groundAt(x,y)-sy*0.42,y);o.castShadow=true;o.receiveShadow=true;g.add(o);placed++}}
  return g}
const PLAY41={x:1177.6,y:-752.6,a:2.45};
const MAIL41=(()=>{const jx=1154,jy=-789,ux=0.742,uy=-0.671,nx=-0.671,ny=-0.742,o=4.7;return {x:jx+nx*o+ux*1.5,y:jy+ny*o+uy*1.5,a:Math.atan2(-ny,-nx)}})();
function addCorner41(){const g=new THREE.Group();
  {const p=makePlayhouse41();let gmin=1e9;for(const [u,v] of [[-0.9,-0.75],[0.9,-0.75],[-0.9,0.75],[0.9,0.75]])gmin=Math.min(gmin,groundAt(PLAY41.x+u,PLAY41.y+v));p.position.set(PLAY41.x,gmin+0.05,PLAY41.y);p.rotation.y=PLAY41.a;g.add(p)}
  {const mb=makeMailboxes41();mb.position.set(MAIL41.x,groundAt(MAIL41.x,MAIL41.y),MAIL41.y);mb.rotation.y=Math.PI/2-MAIL41.a;g.add(mb)}
  for(const L of hedgePts41())if(L.length>2)g.add(makeHedge41(L));
  g.add(makeSlabs41());
  scene.add(g);
  POIS.push({kind:'board41',name:tx(['Anslagstavlan','The notice board']),x:MAIL41.x-Math.cos(MAIL41.a)*1.25,y:MAIL41.y-Math.sin(MAIL41.a)*1.25,r:2.2})}
{const _a=addJonasHouses;addJonasHouses=function(){_a.apply(this,arguments);try{addCorner41()}catch(e){console.error('corner41',e)}}}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli')return w;if(Math.abs(x-PLAY41.x)<2.5&&Math.abs(y-PLAY41.y)<2.5){const c=Math.cos(PLAY41.a),s=Math.sin(PLAY41.a),dx=x-PLAY41.x,dy=y-PLAY41.y;const u=dx*c-dy*s,v=dx*s+dy*c;if(Math.abs(u)<0.95+(r||0.3)*0.7&&Math.abs(v)<0.8+(r||0.3)*0.7&&P.h<groundAt(PLAY41.x,PLAY41.y)+2.2)return 'bld'}return null}}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='board41')return tr('Läs anslagstavlan','Read the notice board');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='board41')return _ip(p);
  openMenu({page:'LAZY-TEXT 681 · SKARPÖ',title:tr('ANSLAGSTAVLAN VID BREVLÅDORNA','THE NOTICE BOARD BY THE MAILBOXES'),lines:[
    {t:tr('LOPPIS lördag 10–14 i garaget på Skarpövägen. Barnkläder, kassettband, en nästan hel kanot.','JUMBLE SALE Saturday 10–2 in the garage on Skarpövägen. Children\'s clothes, cassette tapes, an almost whole canoe.')},
    {t:tr('MIDSOMMAR på ängen fredag 24/6. Vi klär stången kl 11. Ta med blommor och sill.','MIDSUMMER on the meadow, Friday 24 June. We dress the pole at 11. Bring flowers and herring.')},
    {t:tr('BORTSPRUNGEN KATT: Misse, svart och vit, svarar på "Misse" ibland.','LOST CAT: Misse, black and white, sometimes answers to "Misse".')},
    {t:tr('GRANNSAMVERKAN. Vi ser efter varandras hus i sommar. Lås båten.','NEIGHBOURHOOD WATCH. We keep an eye on each other\'s houses this summer. Lock your boat.')},
    {t:tr('BÅTPLATS UTHYRES vid bryggan, 2,5 m bred. Ring efter sex.','MOORING TO LET at the jetty, 2.5 m wide. Phone after six.')},
    {t:tr('SOPTUNNAN töms tisdagar. Ställ ut den kvällen innan, annars tar grävlingen den.','THE BIN is emptied on Tuesdays. Put it out the night before, or the badger gets it.'),sub:1}],opts:[{t:tr('Gå därifrån','Walk away'),f:()=>closeMenu()}]})}}
// the west end of the big house is square, not round (Jonas): a two-storey bay with a glazed veranda below, windows above, its own small gable
{const _h=makeHouse10;makeHouse10=function(){const g=_h();const kill=[];g.children.forEach(o=>{const t=o.geometry&&o.geometry.type;if((t==='CylinderGeometry'||t==='ConeGeometry')&&Math.abs(o.position.x+8.6)<0.05)kill.push(o);else if(o.isGroup&&o.position.x<-8.65&&o.position.x>-11)kill.push(o)});kill.forEach(o=>g.remove(o));
  const P0=1.0,x0=-10.7,x1=-8.6,z0=-2.1,z1=2.2,cz=(z0+z1)/2,D=z1-z0,len=x1-x0,h1b=2.7,h2b=2.2,rise=1.6;const WALL='#dba35e',TILE='#a64a32';
  const wallM=new THREE.MeshStandardMaterial({map:panelTex(WALL),roughness:0.85}),tile=new THREE.MeshStandardMaterial({map:tileTexC(TILE,7),roughness:0.85}),ver=new THREE.MeshStandardMaterial({map:verandaTex(),roughness:0.5}),wh=mat(0xf6f4ee,{roughness:0.6}),fr=mat(0xf2f0ea,{roughness:0.5}),plinth=mat(0x6c6862,{roughness:0.95});
  g.add(bx(len+0.1,P0+1.6,D+0.1,plinth,(x0+x1)/2-0.05,P0/2-0.8,cz));g.add(texBox(len,h1b,D,ver,(x0+x1)/2,P0+h1b/2,cz,1,1));g.add(texBox(len,h2b,D,wallM,(x0+x1)/2,P0+h1b+h2b/2,cz,1,1));
  g.add(bx(len+0.2,0.16,D+0.24,wh,(x0+x1)/2-0.05,P0+h1b,cz));for(const z of [z0,z1])g.add(bx(0.16,h1b+h2b,0.16,wh,x0,P0+(h1b+h2b)/2,z));
  for(const sz of [-1,1]){const s=Math.hypot(D/2,rise)+0.4,ang=Math.atan2(rise,D/2);const geo=new THREE.BoxGeometry(len+0.5,0.09,s);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(len+0.5)/0.6,uv.getY(i)*s/0.6);const p=new THREE.Mesh(geo,tile);p.rotation.x=sz*ang;p.position.set((x0+x1)/2-0.22,P0+h1b+h2b+rise/2-0.1,cz+sz*(D/4+0.16));g.add(p)}
  const tri=gableTri(D,rise,wallM);tri.position.set(x0-0.005,P0+h1b+h2b,cz);tri.rotation.y=-Math.PI/2;g.add(tri);
  addWin(g,x0,P0+h1b+1.05,cz-0.75,0.8,1.2,'nx',fr);addWin(g,x0,P0+h1b+1.05,cz+0.75,0.8,1.2,'nx',fr);addWin(g,(x0+x1)/2,P0+h1b+1.05,z1,0.8,1.2,'z',fr);addWin(g,(x0+x1)/2,P0+h1b+1.05,z0,0.8,1.2,'nz',fr);addWin(g,x0,P0+h1b+h2b+0.55,cz,0.55,0.5,'nx',fr);
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return g}}
// the Skarpö bridge sits higher, on raised rock banks at both ends (Jonas)
function bridge41(){const br=BRIDGES.find(b=>b.rd.name==='Skarpövägen'&&b.rd.bridge!==false&&Math.hypot(b.rd.pts[0]-1040,b.rd.pts[1]+539)<15);if(!br)return;const p=br.rd.pts,n=p.length>>1;const E=[[p[0],p[1]],[p[2*n-2],p[2*n-1]]];const TOP=3.4;
  const R=(x,y)=>{let d=1e9;for(const [ex,ey] of E)d=Math.min(d,Math.hypot(x-ex,y-ey));return TOP*(1-sstep(10,52,d))};
  const i0=Math.floor((980-REG.x0)/CS),i1=Math.floor((1130-REG.x0)/CS),j0=Math.floor((-680-REG.y0)/CS),j1=Math.floor((-450-REG.y0)/CS);const D=[];
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]===C_WATER)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;let t=R(x,y);if(t<=0.01)continue;
    const nr=nearRoad(x,y,12,o=>o.drive&&!o.tunnel&&!o.bridge);if(nr){const wr=1-sstep(nr.rd.hw+1.2,nr.rd.hw+6.5,nr.dc);t=lerp(t,R(nr.x,nr.y),wr)}
    const sd=SHD[k];D.push([k,t,sd<9&&t>1.5])}
  for(const [k,t,rock] of D){if(t>HG[k]){HG[k]=t+(rock?(hash2(k,7,3)-0.5)*0.5:0);if(rock&&COV[k]!==C_PAVED)COV[k]=C_ROCK}}
  br.h0=br.h1=TOP;br.arch=0.75;br.flat=false;br.level=null;br.guard=true}
{const _dw=decodeWorld;decodeWorld=function(d,pr){_dw(d,pr);try{bridge41()}catch(e){console.error('bridge41',e)}}}
// ---- Vaxholm harbour (Jonas): the quay's walkable band followed corner normals, so at the corners it reached out over the water
// (walking on air) and kept boats metres off the wall. The deck is now exactly the quads the wall is built from ----
try{makeQuay39=(0,eval)('('+makeQuay39.toString().replace('quayAddSeg(a[0],a[1],b[0],b[1],sx/sl,sy/sl,Math.max(ta,tb),-0.05,Math.max(W[i],W[i+1])+0.2);','quayAddSeg(a[0],a[1],b[0],b[1],sx/sl,sy/sl,Math.max(ta,tb),-0.05,Math.max(W[i],W[i+1])+0.2);QSEG[QSEG.length-1].poly=[a[0],a[1],b[0],b[1],d[0],d[1],c[0],c[1]];QSEG[QSEG.length-1].ta=ta;QSEG[QSEG.length-1].tb=tb;')+')');makeQuay=function(){QSEG.length=0;return makeQuay39()}}catch(e){console.error('quay41',e)}
quayTopAt=function(x,y,slack){if(!QGRID||x<-50||x>315||y<-20||y>215)return null;const L=QGRID.get(Math.floor(x/8)+','+Math.floor(y/8));if(!L)return null;let best=null;
  for(const i of L){const s=QSEG[i];if(!s.poly){const dx=s.bx-s.ax,dy=s.by-s.ay,l2=dx*dx+dy*dy||1;const t=((x-s.ax)*dx+(y-s.ay)*dy)/l2;if(t<-0.15||t>1.15)continue;const d=(x-s.ax)*s.nx+(y-s.ay)*s.ny;if(d<s.o-0.05-(slack||0)||d>s.w)continue;if(best===null||s.top>best)best=s.top;continue}
    let top=null;if(pipF(s.poly,x,y)){const dx=s.bx-s.ax,dy=s.by-s.ay,l2=dx*dx+dy*dy||1;const t=clamp(((x-s.ax)*dx+(y-s.ay)*dy)/l2,0,1);top=lerp(s.ta,s.tb,t)}
    else if(slack){const r=segDist(x,y,s.ax,s.ay,s.bx,s.by);if(r[0]<slack)top=Math.max(s.ta,s.tb)}
    if(top!==null&&(best===null||top>best))best=top}return best};
// ================= v41: 3D water (Jonas: waves should be 3d) =================
// Six wind waves (Gerstner, travelling north-east) lift a camera-centred polar grid. They are full size out on open water and
// small in sheltered coves, ponds and right at the shore. Around the player a 128 m wave sim carries boat wakes, swimmers
// and splashes as real waves that spread, reflect off the shore and fade.
const W41={amp:1,dir:-0.8,err:0,waves:[[14,0.16,0],[9,0.11,0.45],[5.8,0.075,-0.5],[3.6,0.045,0.9],[2.2,0.025,-0.25],[1.4,0.014,0.6]]};
W41.w=W41.waves.map(([L,A,d])=>{const k=TAU/L,a=W41.dir+d;return {L,A,k,om:Math.sqrt(9.81*k),dx:Math.cos(a),dy:Math.sin(a)}});
const WU41={uWv:{value:W41.w.map(w=>new THREE.Vector4(w.dx,w.dy,w.k,w.A))},uWoff:{value:new Float32Array(6)},uWO:{value:new THREE.Vector2()},uWAmp:{value:1},
  tSim:{value:null},uSim:{value:new THREE.Vector4(0,0,128,128)},uSimOn:{value:0},tOpen41:{value:null}};
Object.assign(waterUni,WU41);
const W41_GLSL=`uniform vec4 uWv[6];uniform float uWoff[6];uniform vec2 uWO;uniform float uWAmp;uniform sampler2D tSim;uniform vec4 uSim;uniform float uSimOn;uniform sampler2D tOpen41;
float wDep41(vec2 p){vec2 u=(p-uReg.xy)/uReg.zw;float d=texture2D(tDepth,u).r*6.375;float o=texture2D(tOpen41,u).r*127.5;return uWAmp*mix(0.1,1.,smoothstep(4.,70.,o))*(0.45+0.55*smoothstep(0.2,2.5,d));}
float simE41(vec2 u){float e=min(min(u.x,1.-u.x),min(u.y,1.-u.y));return uSimOn*smoothstep(0.,0.08,e);}
float simH41(vec2 p){vec2 u=(p-uSim.xy)/uSim.zw;float e=simE41(u);if(e<=0.)return 0.;return texture2D(tSim,u).r*e;}
vec3 gerst41(vec2 p,float r,float ak){vec3 o=vec3(0.);for(int i=0;i<6;i++){vec4 w=uWv[i];float L=6.2832/w.z;float f=ak*(1.-smoothstep(5.*L,8.*L,r));float th=w.z*dot(w.xy,p-uWO)+uWoff[i];o.xz+=w.xy*(0.12/w.z)*f*cos(th);o.y+=w.w*f*sin(th);}return o;}
vec2 gslope41(vec2 p,float fw,float ak){vec2 s=vec2(0.);for(int i=0;i<6;i++){vec4 w=uWv[i];float L=6.2832/w.z;float f=ak*(1.-smoothstep(0.12*L,0.35*L,fw));float th=w.z*dot(w.xy,p-uWO)+uWoff[i];s+=w.xy*(w.z*w.w*f*cos(th));}return s;}
vec2 simS41(vec2 p){vec2 u=(p-uSim.xy)/uSim.zw;float e=simE41(u);if(e<=0.)return vec2(0.);float t=1./256.;
  return vec2(texture2D(tSim,u+vec2(t,0.)).r-texture2D(tSim,u-vec2(t,0.)).r,texture2D(tSim,u+vec2(0.,t)).r-texture2D(tSim,u-vec2(0.,t)).r)*e/(2.*uSim.z/256.);}
`;
// polar grid: fine under the camera, coarser with distance, one last ring out to the horizon
function polarGeo41(){const SEG=256,R=[];let r=0.35;while(r<600){R.push(r);r*=1.035}R.push(600,900,1500,3000,6000,16000);
  const pos=new Float32Array((1+R.length*SEG)*3);let k=3;for(const rr of R)for(let i=0;i<SEG;i++){const a=i/SEG*TAU;pos[k++]=Math.cos(a)*rr;pos[k++]=0;pos[k++]=Math.sin(a)*rr}
  const idx=[];for(let i=0;i<SEG;i++)idx.push(0,1+(i+1)%SEG,1+i);
  for(let j=0;j<R.length-1;j++)for(let i=0;i<SEG;i++){const a=1+j*SEG+i,b=1+j*SEG+(i+1)%SEG,c=1+(j+1)*SEG+i,d=1+(j+1)*SEG+(i+1)%SEG;idx.push(a,b,c,b,d,c)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(idx);g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),16000);return g}
try{const og=water.geometry;water.geometry=polarGeo41();og.dispose();
  waterMat.vertexShader=`varying vec3 vW;varying vec4 vR;varying vec2 vP0;varying float vH41;uniform mat4 uReflMat;uniform sampler2D tDepth;uniform vec4 uReg;
${W41_GLSL}
  #include <fog_pars_vertex>
  void main(){vec4 w=modelMatrix*vec4(position,1.);vec2 p=w.xz;float r=length(position.xz);float ak=wDep41(p)*(1.-smoothstep(150.,420.,r));
    vec3 g=gerst41(p,r,ak);w.xz+=g.xz;float sh41=simH41(p);w.y+=g.y+sh41;vH41=g.y+sh41;vP0=p;vW=w.xyz;vR=uReflMat*w;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
  }`;
  let fs=waterMat.fragmentShader;const f0='varying vec3 vW;varying vec4 vR;',f1='vec3 N=normalize(vec3(nn.x*0.5,nn.z,nn.y*0.5));',f2='gl_FragColor=vec4(col,a);';
  if(!fs.includes(f0)||!fs.includes(f1)||!fs.includes(f2))throw new Error('water shader changed');
  fs=fs.replace(f0,'varying vec3 vW;varying vec4 vR;varying vec2 vP0;varying float vH41;\n'+W41_GLSL)
    .replace(f1,'float fw41=length(fwidth(vP0));vec2 gs41=gslope41(vP0,fw41,wDep41(vP0));vec2 ss41=simS41(vP0);float nz41=max(nn.z,0.3);'+
      'vec3 N=normalize(vec3(nn.x*0.5/nz41*0.75-gs41.x*1.25-ss41.x,1.,nn.y*0.5/nz41*0.75-gs41.y*1.25-ss41.y));')
    .replace(f2,'float sf41=smoothstep(0.22,0.65,length(ss41))*smoothstep(0.3,0.7,texture2D(tNorm,p*0.31-t*0.03).g);'+
      'float lt41=min(1.,0.25+0.75*length(uSunCol)/2.5);col+=vec3(0.025,0.07,0.062)*smoothstep(-0.04,0.22,vH41)*lt41;col*=0.88+0.12*smoothstep(-0.22,0.08,vH41);col=mix(col,vec3(0.78,0.84,0.86)*min(1.,0.3+0.7*length(uSunCol)/2.5),sf41*0.65);a=max(a,sf41*0.85);gl_FragColor=vec4(col,a);');
  waterMat.fragmentShader=fs;waterMat.needsUpdate=true}catch(e){console.error('water41',e)}
// how open the water is (distance from shore), same 10 m grid as the depth map
{const _iw=initWater;initWater=function(){_iw();try{const w=Math.floor(CW/2),h=Math.floor(CHH/2);const a=new Uint8Array(w*h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=REG.x0+(i+0.5)*10,y=REG.y0+(j+0.5)*10;a[j*w+i]=clamp(Math.round(-shoreD(x,y)*2),0,255)}
  const t=new THREE.DataTexture(a,w,h,THREE.RedFormat,THREE.UnsignedByteType);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;WU41.tOpen41.value=t}catch(e){console.error('open41',e)}}}
// the same waves on the CPU, for boats, swimmers, swans and ripples
function wave41(x,y){const dep=clamp(-groundAt(x,y),0,6.375),op=clamp(-shoreD(x,y),0,127.5);
  const r=Math.hypot(x-camera.position.x,y-camera.position.z);const ak=W41.amp*lerp(0.1,1,sstep(4,70,op))*(0.45+0.55*sstep(0.2,2.5,dep))*(1-sstep(150,420,r));if(ak<=0)return 0;
  const t=CLOCK.t;let h=0;for(const w of W41.w){const f=ak*(1-sstep(5*w.L,8*w.L,r));if(f>0)h+=w.A*f*Math.sin(w.k*(w.dx*x+w.dy*y)-w.om*t)}return h}
function w41Uni(){const O=water.position,t=CLOCK.t;W41.amp=0.82+0.18*Math.sin(t*0.031)*Math.sin(t*0.0123+1);WU41.uWAmp.value=W41.amp;WU41.uWO.value.set(O.x,O.z);
  const off=WU41.uWoff.value;for(let i=0;i<W41.w.length;i++){const w=W41.w[i];off[i]=(w.k*(w.dx*O.x+w.dy*O.z)-w.om*t)%TAU}}
// ---- wake sim: 256x256 cells of 0.5 m, height in r and the previous height in g ----
const SIM41={N:256,S:128,ok:false,err:0,rt:null,i:0,cx:0,cy:0,clear:true,scene:null,cam:null,mat:null,last:0,prev:new WeakMap(),imp:[],sw:{},maxE:12,maxI:8};
function simInit41(){if(SIM41.ok||SIM41.err)return;try{
  if(!renderer.capabilities.isWebGL2)throw new Error('needs WebGL2');
  const o={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false};
  SIM41.rt=[new THREE.WebGLRenderTarget(256,256,o),new THREE.WebGLRenderTarget(256,256,o)];
  const V=n=>Array.from({length:n},()=>new THREE.Vector4());
  SIM41.mat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,
    uniforms:{tPrev:{value:null},uShift:{value:new THREE.Vector2()},uC2:{value:Math.pow(2.5/60/0.5,2)},uDamp:{value:0.998},uClear:{value:1},tDepth:waterUni.tDepth,uReg:waterUni.uReg,
      uSim:{value:new THREE.Vector4()},uE0:{value:V(12)},uE1:{value:V(12)},uE2:{value:V(12)},uNE:{value:0},uI:{value:V(8)},uNI:{value:0}},
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D tPrev,tDepth;uniform vec2 uShift;uniform float uC2,uDamp,uClear;uniform vec4 uReg,uSim;uniform vec4 uE0[12];uniform vec4 uE1[12];uniform vec4 uE2[12];uniform int uNE;uniform vec4 uI[8];uniform int uNI;varying vec2 vUv;
      float shp(vec2 w,vec2 c,vec4 e){vec2 d=w-c;vec2 l=vec2(dot(d,e.xy),dot(d,vec2(-e.y,e.x)));return 1.-smoothstep(0.35,1.,length(l/e.zw));}
      bool outs(vec2 u){return u.x<0.||u.x>1.||u.y<0.||u.y>1.;}
      float hAt(vec2 u){return outs(u)?0.:texture2D(tPrev,u).r;}
      void main(){if(uClear>0.5){gl_FragColor=vec4(0.);return;}
        vec2 px=vec2(1./256.);vec2 u=vUv+uShift*px;vec2 c=outs(u)?vec2(0.):texture2D(tPrev,u).rg;
        float lap=hAt(u-vec2(px.x,0.))+hAt(u+vec2(px.x,0.))+hAt(u-vec2(0.,px.y))+hAt(u+vec2(0.,px.y))-4.*c.r;
        float h=c.r+(c.r-c.g)*uDamp+uC2*lap;float hp=c.r;
        vec2 w=uSim.xy+vUv*uSim.zw;
        for(int i=0;i<12;i++){if(i>=uNE)break;vec4 e0=uE0[i];vec4 e1=uE1[i];h+=uE2[i].x*(shp(w,e0.xy,e1)-shp(w,e0.zw,e1));}
        for(int i=0;i<8;i++){if(i>=uNI)break;vec4 q=uI[i];vec2 d=w-q.xy;h+=q.w*exp(-dot(d,d)/(q.z*q.z));}
        float dep=texture2D(tDepth,(w-uReg.xy)/uReg.zw).r*6.375;float m=smoothstep(0.05,0.45,dep);
        float e=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y));float sp=mix(0.93,1.,smoothstep(0.,0.1,e));
        h*=m*sp*0.9999;hp*=m*sp;gl_FragColor=vec4(clamp(h,-0.8,0.8),clamp(hp,-0.8,0.8),0.,1.);}`});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),SIM41.mat);q.frustumCulled=false;SIM41.scene=new THREE.Scene();SIM41.scene.add(q);SIM41.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  SIM41.ok=true;SIM41.clear=true;SIM41.last=performance.now()}catch(e){SIM41.err=1;console.error('sim41 init',e)}}
function boatSize41(v){const k2=v.kind2,m=v.model;if(k2==='jetski')return [1.3,0.5];if(m==='Eka')return [1.9,0.65];if(m==='Microfun')return [1.7,0.6];if(k2==='speed')return [2.6,0.95];if(k2==='cb90')return [7.5,1.9];return [2.4,0.9]}
function simSrc41(){const E=[],S2=SIM41;
  const add=(obj,x,y,L,B,k)=>{const pv=S2.prev.get(obj);S2.prev.set(obj,[x,y]);if(!pv)return;const m=Math.hypot(x-pv[0],y-pv[1]);if(m<0.003||m>6)return;
    if(Math.abs(x-S2.cx)>60+L||Math.abs(y-S2.cy)>60+L)return;const a=Math.atan2(y-pv[1],x-pv[0]);E.push([x,y,pv[0],pv[1],Math.cos(a),Math.sin(a),L,B,k])};
  if(P.mode==='boat'&&P.veh&&!S.ride){const v=P.veh,sz=boatSize41(v);add(v,P.x,P.y,sz[0],sz[1],Math.min(1.6,0.1*sz[0]+0.06))}
  if(P.mode==='swim')add(S2.sw,P.x,P.y,0.7,0.35,0.06);
  for(const F of FERRIES)if(Math.abs(F.x-P.x)<200&&Math.abs(F.y-P.y)<200)add(F,F.x,F.y,22,6,1.6);
  for(const B of WAX)if(Math.abs(B.x-P.x)<200&&Math.abs(B.y-P.y)<200)add(B,B.x,B.y,15,3.5,1.5);
  for(const s of SWANS)if(s.m&&s.m.visible&&groundAt(s.x,s.y)<-0.15)add(s,s.x,s.y,0.45,0.2,0.03);
  E.sort((a,b)=>Math.hypot(a[0]-P.x,a[1]-P.y)-Math.hypot(b[0]-P.x,b[1]-P.y));return E.slice(0,12)}
function simRun41(){const S2=SIM41;if(!S2.ok){if(!S2.err&&typeof worldReady!=='undefined'&&worldReady&&waterUni.tDepth.value)simInit41();if(!S2.ok)return}
  const now=performance.now();let dt=(now-S2.last)/1000;S2.last=now;if(!(dt>0)||dt>0.25)dt=1/60;
  if(!S.playing||S.paused||menuOpen||S.map)return;
  const U=S2.mat.uniforms,dx=0.5;let sx=0,sy=0;const tx=Math.round(P.x/dx)*dx,ty=Math.round(P.y/dx)*dx;
  if(S2.clear||Math.abs(tx-S2.cx)>12||Math.abs(ty-S2.cy)>12){if(Math.abs(tx-S2.cx)>60||Math.abs(ty-S2.cy)>60)S2.clear=true;else{sx=Math.round((tx-S2.cx)/dx);sy=Math.round((ty-S2.cy)/dx)}S2.cx=tx;S2.cy=ty}
  U.uSim.value.set(S2.cx-S2.S/2,S2.cy-S2.S/2,S2.S,S2.S);
  const E=simSrc41();for(let i=0;i<E.length;i++){const e=E[i];U.uE0.value[i].set(e[0],e[1],e[2],e[3]);U.uE1.value[i].set(e[4],e[5],e[6],e[7]);U.uE2.value[i].set(e[8],0,0,0)}
  const I=S2.imp.splice(0,8);for(let i=0;i<I.length;i++)U.uI.value[i].set(I[i][0],I[i][1],I[i][2],I[i][3]);if(S2.imp.length>16)S2.imp.length=0;
  const n=clamp(Math.round(dt*60),1,4);const old=renderer.getRenderTarget();
  for(let s=0;s<n;s++){U.tPrev.value=S2.rt[S2.i].texture;U.uShift.value.set(s?0:sx,s?0:sy);U.uNE.value=s?0:E.length;U.uNI.value=s?0:I.length;U.uClear.value=(!s&&S2.clear)?1:0;
    renderer.setRenderTarget(S2.rt[1-S2.i]);renderer.render(S2.scene,S2.cam);S2.i=1-S2.i}
  renderer.setRenderTarget(old);S2.clear=false;
  WU41.tSim.value=S2.rt[S2.i].texture;WU41.uSim.value.copy(U.uSim.value);WU41.uSimOn.value=1}
{const _rs=renderScene;renderScene=function(){try{w41Uni()}catch(e){}_rs();try{simRun41()}catch(e){if(!SIM41.err){SIM41.err=1;console.error('sim41',e)}WU41.uSimOn.value=0}}}
// splashes and ripples push the water down; the ring spreads out
{const _sp=splash40;splash40=function(x,y,str){_sp(x,y,str);const q=Math.sqrt(clamp(str,0.1,3.5));SIM41.imp.push([x,y,0.45+0.35*q,-0.09*q])}}
{const _rp=ripple;ripple=function(x,y,s){_rp(x,y,s);if(SIM41.imp.length<12)SIM41.imp.push([x,y,0.3+0.2*(s||1),-0.012*(s||1)])}}
// foam decals ride on the waves
{const _wi=wkInit40;wkInit40=function(){const had=!!WK40.mesh;_wi();if(had||!WK40.mesh)return;try{const m=WK40.mesh.material;Object.assign(m.uniforms,WU41,{tDepth:waterUni.tDepth,uReg:waterUni.uReg});
  const a='varying vec2 vUv;',b='vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);';if(!m.vertexShader.includes(b))throw new Error('wake shader changed');
  m.vertexShader=m.vertexShader.replace(a,a+'uniform sampler2D tDepth;uniform vec4 uReg;\n'+W41_GLSL+'\n').replace(b,'vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec2 p=w.xz;float r=length(p-cameraPosition.xz);float ak=wDep41(p)*(1.-smoothstep(150.,420.,r));w.y+=gerst41(p,r,ak).y+simH41(p)+0.02;vec4 mvPosition=viewMatrix*w;');
  m.needsUpdate=true}catch(e){console.error('wk41',e)}}}
// boats rise, pitch and roll with the waves under bow, stern and both sides; swimmers and swans bob
function boatWave41(x,y,a,L,B){const c=Math.cos(a),s=Math.sin(a);const hb=wave41(x+c*L*0.8,y+s*L*0.8),hs=wave41(x-c*L*0.8,y-s*L*0.8),hp=wave41(x-s*B,y+c*B),hq=wave41(x+s*B,y-c*B);
  return [(hb+hs+hp+hq)/4,Math.atan2(hb-hs,1.6*L),-Math.atan2(hp-hq,2*B)]}
function smooth41(o,w,dt){const k=1-Math.exp(-dt*7);if(!o._w41)o._w41=w.slice();const s=o._w41;for(let i=0;i<3;i++)s[i]+=(w[i]-s[i])*k;return s}
{const _uk=updateKarl;updateKarl=function(dt){_uk(dt);try{const v=P.veh;
  if(P.mode==='boat'&&v&&v.mesh&&v.type==='boat'&&!v.sunk&&!S.ride){const sz=boatSize41(v);const w=smooth41(v,boatWave41(P.x,P.y,P.a,sz[0],sz[1]),dt||0.016);
    v.mesh.position.y+=w[0]-Math.sin(CLOCK.t*1.6)*0.05;v.mesh.rotation.order='YZX';v.mesh.rotation.z+=w[1];v.mesh.rotation.x=w[2];karl.position.y+=w[0]}
  else if(P.mode==='swim')karl.position.y+=wave41(P.x,P.y)}catch(e){if(!W41.err){W41.err=1;console.error('bob41',e)}}}}
{const _ul=updateLife;updateLife=function(dt){_ul(dt);try{
  for(const v of vNear(P.x,P.y,150)){if(v.type!=='boat'||!v.mesh||v===P.veh||v.sunk||v.fallH!=null||v.ridden)continue;if(groundAt(v.x,v.y)>-0.3)continue;
    const sz=boatSize41(v);const w=smooth41(v,boatWave41(v.x,v.y,v.a,sz[0],sz[1]),dt);v.mesh.position.y=0.05+w[0];v.mesh.rotation.order='YZX';v.mesh.rotation.set(w[2],-v.a,w[1])}
  for(const s of SWANS)if(s.m&&s.m.visible&&groundAt(s.x,s.y)<-0.15)s.m.position.y+=wave41(s.x,s.y);
  if(typeof RIPPLES!=='undefined')for(const R of RIPPLES)if(R.on)R.m.position.y=0.04+wave41(R.m.position.x,R.m.position.z)}catch(e){if(!W41.err){W41.err=1;console.error('bob41b',e)}}}}
// ---- v41 (Jonas): flips and spins on foot. In the air ←→ spin, ↑ front flip, ↓ back flip (let go and press again after take-off).
// You keep your run-up speed through the air. Any spin lands fine; land a flip more than about 60° off and you go down. ----
const FTRK={spin:0,flip:0,ws:0,wf:0,on:false,air:false,arm:null};
function footAir41(){if(P.mode!=='foot'||P.veh||S.ride||S.flung>0||S.sauna||CLB.t>=0||S.flungRot)return false;const g=surfAt(P.x,P.y,P.h);return P.h>g+0.25||(P.vy>0.5&&P.h>g+0.05)}
function footTrick41(dt,k){const F=FTRK;if(!F.arm)F.arm={u:!k.u,d:!k.d,l:!k.l,r:!k.r};const A=F.arm;for(const q of ['u','d','l','r'])if(!k[q])A[q]=true;
  const st=((k.r&&A.r)?1:0)-((k.l&&A.l)?1:0),fl=((k.d&&A.d)?1:0)-((k.u&&A.u)?1:0);
  F.ws+=(st*10-F.ws)*Math.min(1,dt*(st?10:12));F.wf+=(fl*9-F.wf)*Math.min(1,dt*(fl?10:12));F.spin+=F.ws*dt;F.flip+=F.wf*dt;if(Math.abs(F.spin)>0.05||Math.abs(F.flip)>0.05)F.on=true}
function footReset41(){Object.assign(FTRK,{spin:0,flip:0,ws:0,wf:0,on:false,air:false,arm:null})}
function footLand41(){const F=FTRK;if(!F.on){footReset41();return}const wrap=x=>{x=((x%TAU)+TAU)%TAU;return x>Math.PI?x-TAU:x};const es=wrap(F.spin),ef=Math.abs(wrap(F.flip));
  const s0=TRK.spin,f0=TRK.flip;TRK.spin=F.spin;TRK.flip=F.flip;const name=trickName();TRK.spin=s0;TRK.flip=f0;footReset41();
  P.a+=es;P.spd*=Math.cos(es);
  if(ef<1.05){if(name){S.tricks=(S.tricks||0)+1;toast(name+'!',tr(['Landade på fötterna.','Gymnastiklärarn hade gett en femma.','Knäna klagar. Lite.','Ingen såg det. Typiskt.'][S.tricks%4],['Landed on your feet.','The PE teacher would have given top marks.','The knees complain. A bit.','Nobody saw it. Typical.'][S.tricks%4]),'#ffd84a');blip(880,0.08)}}
  else{P.spd*=0.4;P.vy=1.2;P.h+=0.1;S.flung=1.5;S.flungV=null;S.flungRot=0;S.flungWall=0;shake=Math.max(shake,0.6);setRadioText();crash();
    toast(tr('Vurpa','Bail'),ef>2.2?tr('Rakt på huvudet. Det var inte planen.','Straight on your head. That was not the plan.'):tr('Rakt på ryggen. Luften går ur dig.','Flat on your back. The wind goes out of you.'),'#ff8040')}}
{const _s=step;step=function(dt){if(!footAir41()){const was=FTRK.air;_s(dt);if(was){if(P.mode==='foot'&&!S.flung&&!S.ride)footLand41();else footReset41()}return}
  FTRK.air=true;const k={u:keys.up,d:keys.down,l:keys.left,r:keys.right};keys.up=keys.down=keys.left=keys.right=false;const a0=P.a,sp0=P.spd;
  try{_s(dt)}finally{keys.up=k.u;keys.down=k.d;keys.left=k.l;keys.right=k.r}
  if(P.mode!=='foot'||S.flung>0||S.ride){footReset41();return}P.a=a0;P.spd=sp0;footTrick41(dt,k);
  if(!footAir41()){const g=surfAt(P.x,P.y,P.h);if(P.h<=g+0.02){FTRK.air=false;footLand41()}}}}
// the body turns about the hips; a flip tucks the knees in, a spin pulls the arms in
const _ftq=new THREE.Quaternion(),_ftq2=new THREE.Quaternion(),_ftv=new THREE.Vector3(),_ftp=new THREE.Vector3(),_fte=new THREE.Euler();
{const _k=updateKarl;updateKarl=function(dt){_k(dt);const F=FTRK;if(!F.on||!karl||P.mode!=='foot')return;try{
  const u=karl.userData,A=u.arms,L=u.legs;const tk=clamp(Math.abs(F.wf)/6,0,1),sk=clamp(Math.abs(F.ws)/7,0,1);
  if(tk>0.02)for(let i=0;i<2;i++){L[i].hip.rotation.z=lerp(L[i].hip.rotation.z,1.75,tk);L[i].knee.rotation.z=lerp(L[i].knee.rotation.z,-2.1,tk);A[i].sh.rotation.z=lerp(A[i].sh.rotation.z,0.9,tk);A[i].el.rotation.z=lerp(A[i].el.rotation.z,1.5,tk)}
  if(sk>0.02)for(let i=0;i<2;i++){A[i].sh.rotation.x=lerp(A[i].sh.rotation.x,(i?1:-1)*-0.15,sk);A[i].el.rotation.z=lerp(A[i].el.rotation.z,1.9,sk)}
  if(tk>0.02)u.torso.rotation.z=lerp(u.torso.rotation.z,-0.45,tk);
  if(typeof applyArchie==='function')applyArchie(karl);
  _ftp.set(P.x,P.h+0.95,P.y);_fte.set(0,-P.a,0,'YZX');_ftq2.setFromEuler(_fte).invert();_fte.set(0,-P.a-F.spin,F.flip,'YZX');_ftq.setFromEuler(_fte);
  _ftv.copy(karl.position).sub(_ftp).applyQuaternion(_ftq2).applyQuaternion(_ftq);karl.position.copy(_ftp).add(_ftv);const keep=new THREE.Quaternion().copy(_ftq2).multiply(karl.quaternion);karl.quaternion.copy(_ftq).multiply(keep);
  karl.updateMatrixWorld(true);if(typeof itemAttach==='function')itemAttach()}catch(e){if(!FTRK.err){FTRK.err=1;console.error('ftrick41',e)}}}}
// ================= v41: Parkgrillen, the mini golf beside it, Vaxholms Biograf (Jonas, with his reference photos) =================
// ---- shared: snacks you can carry ----
Object.assign(ITEMS,{burger:{sv:'hamburgare',en:'hamburger',eat:5},jolt:{sv:'Jolt Cola',en:'Jolt Cola',drink:6},candy:{sv:'godispåse',en:'bag of sweets',eat:6},popcorn:{sv:'popcorn',en:'popcorn',eat:8}});
for(const [k,f] of [['burger','sandwich'],['jolt','beer'],['candy','truffles'],['popcorn','icecream']]){if(!ARMP[k]&&ARMP[f])ARMP[k]=ARMP[f];if(!GRIP[k]&&GRIP[f])GRIP[k]=Object.assign({},GRIP[f])}
if(GRIP.jolt)GRIP.jolt.r=0.033;
function snackTex41(draw,w,h){const c=document.createElement('canvas');c.width=w||128;c.height=h||64;draw(c.getContext('2d'),c.width,c.height);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
{const _mi=makeItemMesh;makeItemMesh=function(k){if(k==='burger'){const g=new THREE.Group();const bun=mat(0xc8843c,{roughness:0.7});
    const top=new THREE.Mesh(new THREE.SphereGeometry(0.052,16,8,0,TAU,0,Math.PI/2),bun);top.scale.y=0.62;top.position.y=0.04;g.add(top);
    g.add(cyl(0.05,0.05,0.014,bun,0,0.008,0,16));g.add(cyl(0.052,0.052,0.014,mat(0x4a2a18,{roughness:0.8}),0,0.022,0,16));
    const ch=new THREE.Mesh(new THREE.BoxGeometry(0.085,0.004,0.085),mat(0xf0b020,{roughness:0.5}));ch.position.y=0.031;ch.rotation.y=0.6;g.add(ch);g.add(cyl(0.054,0.054,0.005,mat(0x3c8a2a,{roughness:0.7}),0,0.035,0,14));
    const pap=new THREE.Mesh(new THREE.CylinderGeometry(0.056,0.05,0.03,16,1,true),new THREE.MeshStandardMaterial({color:0xf4f0e4,roughness:0.9,side:THREE.DoubleSide}));pap.position.y=0.012;g.add(pap);return g}
  if(k==='jolt'){const g=new THREE.Group();const t=snackTex41((x,w,h)=>{x.fillStyle='#d41c1c';x.fillRect(0,0,w,h);x.fillStyle='#111';x.fillRect(0,h*0.12,w,h*0.1);x.fillRect(0,h*0.78,w,h*0.1);x.fillStyle='#fff';x.font=`bold italic ${h*0.38}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('JOLT',w*0.3,h*0.5);x.fillText('JOLT',w*0.8,h*0.5);x.fillStyle='#ffd400';x.beginPath();x.moveTo(w*0.52,h*0.2);x.lineTo(w*0.47,h*0.52);x.lineTo(w*0.53,h*0.5);x.lineTo(w*0.48,h*0.82);x.lineTo(w*0.58,h*0.42);x.lineTo(w*0.52,h*0.44);x.closePath();x.fill()});
    const body=new THREE.Mesh(new THREE.CylinderGeometry(0.033,0.033,0.11,20,1,true),new THREE.MeshStandardMaterial({map:t,roughness:0.3,metalness:0.5}));body.position.y=0.058;g.add(body);
    const al=mat(0xc8ccd0,{roughness:0.3,metalness:0.8});g.add(cyl(0.029,0.033,0.008,al,0,0.117,0,20));g.add(cyl(0.031,0.031,0.004,al,0,0.002,0,20));return g}
  if(k==='candy'){const g=new THREE.Group();const bag=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.036,0.13,12,1,true),new THREE.MeshStandardMaterial({color:0xf2f2ee,roughness:0.6,transparent:true,opacity:0.55,side:THREE.DoubleSide}));bag.position.y=0.065;g.add(bag);
    const cols=[0xe8262a,0xf2c010,0x2aa040,0xf06aa8,0x6a2ab0,0x1a1a1a,0xff8020];const r=mulberry32(77);for(let i=0;i<22;i++){const a=r()*TAU,d=r()*0.032,y=0.012+r()*0.1;const s=new THREE.Mesh(new THREE.SphereGeometry(0.009+r()*0.006,6,5),mat(cols[i%cols.length],{roughness:0.35}));s.position.set(Math.cos(a)*d,y,Math.sin(a)*d);s.scale.set(1,0.7+r()*0.6,1);g.add(s)}return g}
  if(k==='popcorn'){const g=new THREE.Group();const t=snackTex41((x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#f6f2e8':'#d42a22';x.fillRect(i*w/8,0,w/8+1,h)}x.fillStyle='#f6f2e8';x.fillRect(w*0.3,h*0.36,w*0.4,h*0.3);x.fillStyle='#d42a22';x.font=`bold ${h*0.2}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('POPCORN',w/2,h*0.51)},256,64);
    const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.048,0.17,18,1,true),new THREE.MeshStandardMaterial({map:t,roughness:0.7,side:THREE.DoubleSide}));cup.position.y=0.085;g.add(cup);g.add(cyl(0.048,0.048,0.004,mat(0xf6f2e8),0,0.002,0,18));
    const pm=mat(0xfff0c8,{roughness:0.9});const r=mulberry32(91);for(let i=0;i<40;i++){const a=r()*TAU,d=Math.sqrt(r())*0.062;const s=new THREE.Mesh(new THREE.IcosahedronGeometry(0.011+r()*0.006,0),pm);s.position.set(Math.cos(a)*d,0.17+r()*0.035*(1-d/0.07),Math.sin(a)*d);s.rotation.set(r()*3,r()*3,0);g.add(s)}return g}
  return _mi(k)}}
// ---- the two buildings are drawn by hand: the generic house builder skips them, the footprints stay solid ----
HOUSE_OV.push({x:-248.1,y:-197.4,skip:true,wallH:3.3,pitch:0},{x:-217.5,y:-174,skip:true,wallH:6.6,pitch:38});
// local frames: u along the front, v back into the building
const PG41={O:[-248.6,-203.9],U:[0.961,0.276],V:[-0.276,0.961],g:null,floor:0};
const CIN41={O:[-214.6,-190.8],U:[0.876,0.482],V:[-0.482,0.876],g:null,floor:0};
function fW41(F,u,v){return [F.O[0]+u*F.U[0]+v*F.V[0],F.O[1]+u*F.U[1]+v*F.V[1]]}
function fL41(F,x,y){const dx=x-F.O[0],dy=y-F.O[1];return [dx*F.U[0]+dy*F.U[1],dx*F.V[0]+dy*F.V[1]]}
function fPoly41(F,L){const o=[];for(const [u,v] of L){const p=fW41(F,u,v);o.push(p[0],p[1])}return o}
// the gravel yard between Parkgrillen, the mini golf and the cycle path (painted into the ground like a gravel road)
const YARD41=[fPoly41(PG41,[[-21,-11.6],[13.8,-11.2],[13.6,-0.1],[0,-0.1],[0,6.1],[-4.6,6.1],[-6.3,4.8],[-6.4,-6.4],[-21,-6.6]])];
{const _pr=paintRoads;paintRoads=function(g,ox,oy,sc,list){try{const st=RSTY.footway||RSTY.path||{};for(const P2 of YARD41){g.beginPath();for(let i=0;i<P2.length;i+=2){const X=(P2[i]-ox)*sc,Y=(P2[i+1]-oy)*sc;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath();g.fillStyle=st.g||st.c||'#9a9282';g.fill()}}catch(e){}return _pr(g,ox,oy,sc,list)}}
{const _wc=weightChunk40;weightChunk40=function(x0,y0){const t=_wc(x0,y0);try{const sc=256/TS;const g=t.image.getContext('2d');let hit=false;for(const P2 of YARD41){let x1=1e9,x2=-1e9,y1=1e9,y2=-1e9;for(let i=0;i<P2.length;i+=2){x1=Math.min(x1,P2[i]);x2=Math.max(x2,P2[i]);y1=Math.min(y1,P2[i+1]);y2=Math.max(y2,P2[i+1])}
  if(x2<x0||x1>x0+TS||y2<y0||y1>y0+TS)continue;hit=true;g.beginPath();for(let i=0;i<P2.length;i+=2){const X=(P2[i]-x0)*sc,Y=(P2[i+1]-y0)*sc;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath();g.fillStyle='rgb(0,0,255)';g.fill()}if(hit)t.needsUpdate=true}catch(e){}return t}}
// level ground: the kiosk and its yard sit on one level, the slope up to the mini golf is eased
function flatPoly41(poly,target,full,blend){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;for(let i=0;i<poly.length;i+=2){x1=Math.min(x1,poly[i]);x2=Math.max(x2,poly[i]);y1=Math.min(y1,poly[i+1]);y2=Math.max(y2,poly[i+1])}const R=full+blend+CS;
  const i0=Math.max(0,Math.floor((x1-R-REG.x0)/CS)),i1=Math.min(CW-1,Math.ceil((x2+R-REG.x0)/CS)),j0=Math.max(0,Math.floor((y1-R-REG.y0)/CS)),j1=Math.min(CHH-1,Math.ceil((y2+R-REG.y0)/CS));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const d=pipF(poly,x,y)?0:polyDistF(poly,x,y);const w=1-sstep(full,full+blend,d);if(w<=0)continue;const k=j*CW+i;
    const t=typeof target==='function'?target(x,y):target;HG[k]=lerp(HG[k],t,w)}}
{const _dw=decodeWorld;decodeWorld=function(d,progress){const r=_dw.apply(this,arguments);try{site41()}catch(e){console.error('site41',e)}return r}}
function site41(){
  // Parkgrillen: the whole building and its yard on one level (it was a 1.5 m tilt in the height data)
  flatPoly41(fPoly41(PG41,[[-5,-11],[12.5,-11],[12.5,12.8],[-5,12.8]]),7.45,1.5,5);
  // the mini golf rises gently towards the west, as in the photos
  flatPoly41(fPoly41(PG41,[[-20.6,-6.4],[-6.6,-6.4],[-6.6,4.8],[-20.6,4.8]]),(x,y)=>{const l=fL41(PG41,x,y);return 8.0+clamp((-7-l[0])/14,0,1)*0.9},0.5,4);
  // the cinema: level ground round the house, the street side stays where it is
  flatPoly41(fPoly41(CIN41,[[-0.5,-0.5],[11.9,-0.5],[11.9,24],[-0.5,24]]),(x,y)=>{const l=fL41(CIN41,x,y);return 5.35+clamp(l[1]/24,0,1)*0.9},1.0,5)}
// ---- shared mesh helpers ----
function hipRoof41(w,d,h,m){const hw=w/2,hd=d/2;let r1,r2;if(d>=w){r1=[0,h,-(hd-hw)];r2=[0,h,hd-hw]}else{r1=[-(hw-hd),h,0];r2=[hw-hd,h,0]}
  const A=[-hw,0,-hd],B=[hw,0,-hd],C=[hw,0,hd],D=[-hw,0,hd];const pos=[];const cc=[0,h*0.2,0];
  const tri=(a,b,c)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const mx=(a[0]+b[0]+c[0])/3-cc[0],my=(a[1]+b[1]+c[1])/3-cc[1],mz=(a[2]+b[2]+c[2])/3-cc[2];
    if(nx*mx+ny*my+nz*mz<0)pos.push(...a,...c,...b);else pos.push(...a,...b,...c)};
  if(d>=w){tri(A,B,r1);tri(C,D,r2);tri(B,C,r2);tri(B,r2,r1);tri(D,A,r1);tri(D,r1,r2)}else{tri(B,C,r2);tri(D,A,r1);tri(A,B,r2);tri(A,r2,r1);tri(C,D,r1);tri(C,r1,r2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();
  const uv=[];for(let i=0;i<pos.length;i+=3)uv.push(pos[i]/1.2,(pos[i+2]+pos[i+1]*0.7)/1.2);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  const o=new THREE.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;return o}
function boardTexLines41(lines,bg,fg,w,h,opt){const o=opt||{};const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.textBaseline='middle';
  const lh=h/(lines.length+0.6);lines.forEach((l,i)=>{const big=i===0&&o.head;x.font=`${big?'bold ':''}${Math.round(lh*(big?0.72:0.56))}px ${o.font||'Arial'}`;
    if(Array.isArray(l)){x.textAlign='left';x.fillText(l[0],w*0.07,lh*(i+0.8));x.textAlign='right';x.fillText(l[1],w*0.93,lh*(i+0.8))}else{x.textAlign='center';x.fillText(l,w/2,lh*(i+0.8))}});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function edgeWalls41(g,L,H,m,thick,closed){const n=L.length;for(let i=0;i<(closed===false?n-1:n);i++){const a=L[i],b=L[(i+1)%n];const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);const nx=-dz/len,nz=dx/len;
  const w=texBox(len+thick,H,thick,m,(a[0]+b[0])/2+nx*thick/2,H/2,(a[1]+b[1])/2+nz*thick/2,0.8,3);w.rotation.y=-Math.atan2(dz,dx);g.add(w)}}
// ---- Parkgrillen: a pale yellow one-storey kiosk with a flat roof behind a wide white fascia, a hip-roofed glazed corner,
// a serving hatch, and a deck with a pergola, white railings and red chairs in the corner of the L ----
function makeParkgrillen41(){const F=PG41;const g=new THREE.Group();
  const L=[[0,0],[11.25,0],[11.25,12.35],[-4.45,12.35],[-4.45,6.05],[0,6.05]];let gmax=-1e9,gmin=1e9;for(const [u,v] of L){const p=fW41(F,u,v),h=groundAt(p[0],p[1]);gmax=Math.max(gmax,h);gmin=Math.min(gmin,h)}
  const fl=gmax+0.18;F.floor=fl;const o=fW41(F,0,0);g.position.set(o[0],fl,o[1]);g.rotation.y=-Math.atan2(F.U[1],F.U[0]);
  const H=3.0;const wallM=new THREE.MeshStandardMaterial({map:panelTex('#efd99a'),roughness:0.82});const white=mat(0xf2f0ea,{roughness:0.6}),fascia=mat(0xe6e4de,{roughness:0.75}),felt=mat(0x323438,{roughness:0.92}),
    conc=mat(0x9a9894,{roughness:0.95}),black=mat(0x1c1d20,{roughness:0.5}),frame=mat(0xf4f2ec,{roughness:0.5});
  edgeWalls41(g,L,H,wallM,0.14);
  // plinth
  for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);const nx=-dz/len,nz=dx/len;const ph=fl-gmin+0.3;
    const p=bx(len+0.06,ph,0.2,conc,(a[0]+b[0])/2+nx*0.07,-ph/2+0.04,(a[1]+b[1])/2+nz*0.07);p.rotation.y=-Math.atan2(dz,dx);g.add(p)}
  for(const [u,v] of L)g.add(bx(0.15,H,0.15,white,u+(u>5?-0.05:0.05)*0,H/2,v));
  // the glazed corner under a dark hip roof
  {const r=hipRoof41(5.9,6.75,1.7,felt);r.position.set(2.6,H+0.02,3.02);g.add(r);g.add(bx(5.95,0.22,6.8,fascia,2.6,H-0.06,3.02))}
  // flat roofs: wide pale fascia boards on the sides, felt on top
  const slab=(x1,x2,z1,z2)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,0.52,z2-z1),[fascia,fascia,felt,fascia,fascia,fascia]);m.position.set((x1+x2)/2,H+0.1,(z1+z2)/2);m.castShadow=m.receiveShadow=true;g.add(m)};
  slab(5.2,11.55,-0.3,12.65);slab(-4.75,5.2,5.75,12.65);
  // windows (white frames), the door, the hatch
  for(const x of [0.85,2.25,3.65])addWin(g,x,1.75,0,1.2,1.3,'nz',frame);for(const z of [1.2,3.0,4.8])addWin(g,0,1.75,z,1.2,1.3,'nx',frame);
  addWin(g,8.7,1.65,0,1.1,1.15,'nz',frame);addWin(g,-3.1,1.65,6.05,1.1,1.15,'nz',frame);addWin(g,-4.45,1.65,9.2,1.1,1.15,'nx',frame);addWin(g,11.25,1.65,10.6,0.9,0.9,'x',frame);addWin(g,2.0,1.65,12.35,0.9,0.9,'z',frame);addWin(g,8.0,1.65,12.35,0.9,0.9,'z',frame);
  const door=(x,z,rot,glass)=>{const d=new THREE.Group();d.add(bx(1.05,2.2,0.1,frame,0,1.1,0));d.add(bx(0.75,glass?1.5:1.0,0.04,M_GLASS,0,glass?1.25:1.4,-0.05));d.add(bx(0.12,0.03,0.05,mat(0xb0b4b8,{metalness:0.7,roughness:0.3}),0.36,1.05,-0.09));d.position.set(x,0,z);d.rotation.y=rot;g.add(d);return d};
  door(10.2,-0.02,0,true);door(-1.0,6.03,0,true);
  {const tt=textPlane('TOALETT',0.7,0.2,'bold % Arial','#ffffff','#1f4fa0');tt.position.set(10.95,2.0,-0.06);tt.rotation.y=Math.PI;g.add(tt)}
  // the hatch: a window with a counter, a striped awning and the menu
  {const x=6.6;addWin(g,x,1.6,0,1.7,1.0,'nz',frame);g.add(bx(1.9,0.05,0.38,mat(0xb8b4aa,{roughness:0.5,metalness:0.3}),x,1.07,-0.2));
    const st=snackTex41((c,w,h)=>{for(let i=0;i<10;i++){c.fillStyle=i%2?'#f4f2ec':'#c8261e';c.fillRect(i*w/10,0,w/10+1,h)}},128,16);const aw=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.03,0.85),[white,white,new THREE.MeshStandardMaterial({map:st,roughness:0.8}),new THREE.MeshStandardMaterial({map:st,roughness:0.8}),white,white]);
    aw.position.set(x,2.35,-0.38);aw.rotation.x=-0.42;g.add(aw);const fr2=new THREE.Mesh(new THREE.PlaneGeometry(2.1,0.18),new THREE.MeshStandardMaterial({map:st,roughness:0.8,side:THREE.DoubleSide}));fr2.position.set(x,2.1,-0.78);fr2.rotation.y=Math.PI;g.add(fr2);
    const mt=boardTexLines41([tr('MENY','MENU'),[tr('Hamburgare','Hamburger'),'35:-'],['Jolt Cola','15:-'],[tr('Godispåse','Bag of sweets'),'10:-'],[tr('Minigolf, 9 hål','Mini golf, 9 holes'),'20:-']],'#1d2a22','#f4f0d8',256,256,{head:1});
    const mb=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.0),new THREE.MeshStandardMaterial({map:mt,roughness:0.7}));mb.position.set(5.0,1.75,-0.03);mb.rotation.y=Math.PI;g.add(mb);g.add(bx(1.08,1.08,0.03,mat(0x6a4a2a),5.0,1.75,0.0))}
  // the name on the fascia, front and side
  {const s1=textPlane('PARKGRILLEN',4.4,0.4,'bold % Arial','#b8281e','#efeee8');s1.position.set(8.35,H+0.1,-0.315);s1.rotation.y=Math.PI;g.add(s1);
    const s2=textPlane('PARKGRILLEN',4.4,0.4,'bold % Arial','#b8281e','#efeee8');s2.position.set(11.565,H+0.1,6.2);s2.rotation.y=Math.PI/2;g.add(s2)}
  // downpipes, an air conditioner, an A-board on the gravel
  for(const [x,z] of [[11.3,-0.05],[-0.05,-0.05],[-4.5,12.4],[11.3,12.4]])g.add(cyl(0.045,0.045,H+0.2,black,x,(H+0.2)/2-0.1,z,8));
  g.add(bx(0.75,0.5,0.38,white,9.25,2.35,-0.2));
  {const ab=new THREE.Group();const at=boardTexLines41([tr('DAGENS','TODAY'),tr('Burgare + Jolt','Burger + Jolt'),'45:-'],'#f6f4ee','#c8261e',128,192,{head:1,font:'Comic Sans MS, Arial'});
    for(const s of [-1,1]){const b=new THREE.Group();b.add(bx(0.62,0.95,0.03,mat(0xc8261e),0,0,0));const p=new THREE.Mesh(new THREE.PlaneGeometry(0.52,0.82),new THREE.MeshStandardMaterial({map:at,roughness:0.8}));p.position.z=0.017;b.add(p);b.position.set(0,0.46,s*0.17);b.rotation.x=s*0.2;if(s<0)b.rotation.y=Math.PI;ab.add(b)}
    ab.position.set(9.6,-0.18,-1.7);ab.rotation.y=0.3;g.add(ab)}
  // the deck in the corner of the L, with a pergola, white railings and red chairs round white tables
  {const x1=-4.3,x2=-0.15,z1=-1.6,z2=5.9,top=-0.06;const wood=new THREE.MeshStandardMaterial({map:panelTex('#8a7459'),roughness:0.85});
    const dk=texBox(x2-x1,0.34,z2-z1,wood,(x1+x2)/2,top-0.17,(z1+z2)/2,0.6,0.6);g.add(dk);g.add(bx(1.0,0.16,0.5,wood,-2.1,top-0.25,z1-0.3));
    const rw=mat(0xf4f2ec,{roughness:0.55});const bal=[];const rail=(ax,az,bx2,bz)=>{const len=Math.hypot(bx2-ax,bz-az),a=-Math.atan2(bz-az,bx2-ax);const r=bx(len,0.06,0.07,rw,(ax+bx2)/2,top+0.92,(az+bz)/2);r.rotation.y=a;g.add(r);const r2=bx(len,0.05,0.05,rw,(ax+bx2)/2,top+0.12,(az+bz)/2);r2.rotation.y=a;g.add(r2);
      const n=Math.floor(len/0.13);for(let i=0;i<=n;i++){const t=i/n;bal.push([ax+(bx2-ax)*t,az+(bz-az)*t])}};
    rail(x1,z2,x1,z1);rail(x1,z1,-2.65,z1);rail(-1.55,z1,x2,z1);
    const bi=new THREE.InstancedMesh(new THREE.BoxGeometry(0.035,0.8,0.035),rw,bal.length);const m4=new THREE.Matrix4();bal.forEach((p,i)=>{m4.makeTranslation(p[0],top+0.52,p[1]);bi.setMatrixAt(i,m4)});bi.castShadow=true;g.add(bi);
    const gm=mat(0x8c9094,{metalness:0.6,roughness:0.4});const PH=2.55;for(const [x,z] of [[x1+0.1,z1+0.1],[x2-0.1,z1+0.1],[x1+0.1,z2-0.1]])g.add(bx(0.08,PH,0.08,gm,x,top+PH/2,z));
    g.add(bx(x2-x1,0.1,0.08,gm,(x1+x2)/2,top+PH,z1+0.1));g.add(bx(0.08,0.1,z2-z1,gm,x1+0.1,top+PH,(z1+z2)/2));g.add(bx(0.08,0.1,z2-z1,gm,x2-0.1,top+PH,(z1+z2)/2));
    for(let z=z1+0.5;z<z2-0.2;z+=0.45)g.add(bx(x2-x1,0.05,0.06,gm,(x1+x2)/2,top+PH+0.07,z));
    const pl=[0xd8261e,0xe8541a,0xd8261e,0xf07a20].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:0.45}));
    for(const [tx,tz] of [[-2.25,0.4],[-2.25,3.5]]){const t=cafeTable(rw,null);t.position.set(tx,top,tz);g.add(t);let i=0;for(const [dx,dz] of [[0.72,0],[-0.72,0],[0,0.72],[0,-0.72]]){const c=plasticChair(pl[i++%4]);c.position.set(tx+dx,top,tz+dz);c.rotation.y=-Math.atan2(-dz,-dx)+(Math.random()-0.5)*0.4;g.add(c)}}
    F.deck={x1,x2,z1,z2,top}}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
function addParkgrillen41(){if(PG41.g)return;const g=makeParkgrillen41();scene.add(g);PG41.g=g;const p=fW41(PG41,6.6,-1.25);POIS.push({kind:'pgrill',name:'Parkgrillen',x:p[0],y:p[1],r:2.4})}
// the deck is walkable
{const _sa=surfAt;surfAt=function(x,y,curH){const h=_sa(x,y,curH);const D=PG41.deck;if(!D||Math.abs(x-PG41.O[0])>30||Math.abs(y-PG41.O[1])>30)return h;const l=fL41(PG41,x,y);
  if(l[0]>D.x1&&l[0]<D.x2&&l[1]>D.z1&&l[1]<D.z2)return Math.max(h,PG41.floor+D.top);return h}}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='pgrill')return tr('Parkgrillen: hamburgare, Jolt och godis','Parkgrillen: burgers, Jolt and sweets');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='pgrill')return _ip(p);
  const buy=(k,pr,sv,en,ts,te)=>({t:tr(`${sv} (${pr} kr)`,`${en} (${pr} kr)`),dis:S.money<pr,f:()=>{pay(pr);closeMenu();give(k);toast('Parkgrillen',tr(ts,te),'#ffb040')}});
  openMenu({page:'LAZY-TEXT 341 · PARKGRILLEN',title:'PARKGRILLEN',lines:[{t:tr('Luckan står öppen och det luktar stekos och pommes. Ingen syns till, men grillen är varm och kassaskrinet står på disken: "Ta själv. Lägg pengarna i skrinet."','The hatch is open and it smells of frying and chips. Nobody is about, but the grill is hot and the cash box sits on the counter: "Help yourself. Money in the box."'),sub:1}],opts:[
    buy('burger',35,'Hamburgare','Hamburger','Du steker den själv. Ost, sallad, dressing. Den droppar på skorna.','You fry it yourself. Cheese, lettuce, dressing. It drips on your shoes.'),
    buy('jolt',15,'Jolt Cola','Jolt Cola','Dubbelt så mycket koffein. Burken är iskall.','Twice the caffeine. The can is ice cold.'),
    buy('candy',10,'Godispåse, lösgodis','Bag of pick-and-mix sweets','Sura colaflaskor, skumbananer och en lakritsbåt. Mest sura colaflaskor.','Sour cola bottles, foam bananas and a liquorice boat. Mostly sour cola bottles.'),
    {t:tr('Ät en hamburgare med pommes på terrassen (55 kr)','Have a burger and chips on the terrace (55 kr)'),dis:S.money<55,f:()=>{pay(55);advance(25);closeMenu();toast('Parkgrillen',tr('Du sitter under pergolan på en röd plaststol. Måsarna väntar på pommesen. Du ger dem ingen.','You sit under the pergola on a red plastic chair. The gulls wait for your chips. You give them none.'),'#ffb040')}},
    {t:tr('Hyr klubba och boll till minigolfen (20 kr)','Hire a putter and ball for the mini golf (20 kr)'),dis:S.money<20,f:()=>{pay(20);closeMenu();startGolf41()}}]});return true}}
// mopeds and skateboards parked outside
{const _p=populate;populate=function(){const r=_p.apply(this,arguments);try{const rx=mulberry32(4141);const a0=Math.atan2(PG41.U[1],PG41.U[0]);
  for(const [u,v,t,a] of [[12.5,2.0,'moped',0],[12.5,3.3,'moped',0.12],[12.6,4.6,'moped',-0.08],[13.6,-1.6,'moped',2.2],[3.4,-0.75,'skate',0.1],[4.1,-1.05,'skate',-0.3],[-0.6,-2.4,'skate',1.2]]){const p=fW41(PG41,u,v);const v2=makeVeh(t,p[0],p[1],a0+a+(t==='moped'?0:Math.PI/2),rx);VEH.push(v2);vAdd(v2)}}catch(e){console.error('pg vehicles',e)}return r}}
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{addParkgrillen41()}catch(e){console.error('parkgrillen',e)}try{addGolf41()}catch(e){console.error('golf41',e)}try{addCinema41()}catch(e){console.error('cinema41',e)}return r}}
// keep the trees off the yard, the mini golf and round the cinema steps
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);const x0=ci*TS,y0=cj*TS;if(x0>-160||x0+TS<-330||y0>-140||y0+TS<-260)return out;
  return out.filter(t=>{if(t.sp===6)return true;const l=fL41(PG41,t.x,t.y);if(l[0]>-22&&l[0]<15&&l[1]>-12.5&&l[1]<14)return false;const c=fL41(CIN41,t.x,t.y);if(c[0]>-4&&c[0]<15.5&&c[1]>-6&&c[1]<25)return false;return true})}}
// ---- the mini golf: nine holes on green felt with red borders, each lane level on its own concrete base, a green rail fence round it.
// Play it: ←→ aim (Shift for fine aim), hold Space or ↑ and let go to putt, E or Esc stops. ----
const MG41={F:null,g:null,holes:null,fence:null,gate:[7.0,1.45]};
MG41.F={O:fW41(PG41,-13.5,-0.8),U:PG41.U,V:PG41.V};
const MGH41=[
  {pts:[[-5.9,-3.4],[-2.6,-3.4]],w:0.85,par:2,obs:[{t:'hump',s0:1.25,s1:2.15,h:0.09}]},
  {pts:[[-1.6,-4.6],[1.3,-4.6],[1.3,-2.0]],w:0.85,par:2,obs:[]},
  {pts:[[2.6,-3.4],[5.9,-3.4]],w:0.85,par:2,obs:[{t:'post',x:3.7,z:-3.22,r:0.07},{t:'post',x:4.75,z:-3.6,r:0.07}]},
  {pts:[[5.9,0],[2.6,0]],w:0.85,par:2,obs:[{t:'gate',x:4.25,z:0,gap:0.2,d:0.24}]},
  {pts:[[1.5,0],[-1.5,0]],w:0.9,par:3,obs:[{t:'tunnel',x:0,z:0,gap:0.17,d:0.56}]},
  {pts:[[-2.5,-0.9],[-4.2,-0.9],[-4.2,0.9],[-5.9,0.9]],w:0.8,par:3,obs:[]},
  {pts:[[-5.9,3.4],[-2.6,3.4]],w:0.85,par:3,obs:[{t:'ramp',s0:1.35,s1:2.05,h:0.15}]},
  {pts:[[-1.45,3.4],[1.45,3.4]],w:0.9,par:3,obs:[{t:'mill',x:0,z:3.4,len:0.4,om:1.5}]},
  {pts:[[2.6,4.6],[5.6,4.6],[5.6,2.1]],w:0.85,par:3,obs:[{t:'post',x:5.48,z:3.55,r:0.1}]}];
const RB41=0.024;
function mgW41(x,z){return fW41(MG41.F,x,z)}
function laneGeo41(H){// segments, lengths, tee, cup, height of the felt
  const P2=H.pts;H.seg=[];let cum=0;for(let i=0;i<P2.length-1;i++){const a=P2[i],b=P2[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);H.seg.push({a,b,dx:dx/L,dz:dz/L,L,s0:cum});cum+=L}H.L=cum;
  H.tee=laneAt41(H,0.38);H.cup=laneAt41(H,cum-0.36);let gm=-1e9,gn=1e9;
  for(let s=0;s<=cum;s+=0.4)for(const o of [-1,0,1]){const q=laneAt41(H,s),sg=H.seg[q[2]];const p=mgW41(q[0]-sg.dz*o*H.w*0.6,q[1]+sg.dx*o*H.w*0.6);const h=groundAt(p[0],p[1]);gm=Math.max(gm,h);gn=Math.min(gn,h)}
  for(const e of [P2[0],P2[P2.length-1]]){const p=mgW41(e[0],e[1]);const h=groundAt(p[0],p[1]);gm=Math.max(gm,h);gn=Math.min(gn,h)}
  H.y=gm+0.1;H.gmin=gn}
function laneAt41(H,s){for(let i=0;i<H.seg.length;i++){const g=H.seg[i];if(s<=g.s0+g.L||i===H.seg.length-1){const t=clamp(s-g.s0,0,g.L);return [g.a[0]+g.dx*t,g.a[1]+g.dz*t,i]}}}
function laneNear41(H,x,z){let best=null;for(let i=0;i<H.seg.length;i++){const g=H.seg[i];const t=clamp((x-g.a[0])*g.dx+(z-g.a[1])*g.dz,0,g.L);const qx=g.a[0]+g.dx*t,qz=g.a[1]+g.dz*t;const d=Math.hypot(x-qx,z-qz);if(!best||d<best.d)best={d,qx,qz,i,s:g.s0+t}}return best}
function laneH41(H,s){let h=0,dh=0;for(const o of H.obs){if(o.t==='hump'&&s>o.s0&&s<o.s1){const k=(s-o.s0)/(o.s1-o.s0);h+=o.h*Math.sin(Math.PI*k);dh+=o.h*Math.PI/(o.s1-o.s0)*Math.cos(Math.PI*k)}
  else if(o.t==='ramp'){if(s>=o.s1)h+=o.h;else if(s>o.s0){const k=(s-o.s0)/(o.s1-o.s0);h+=o.h*k*k*(3-2*k);dh+=o.h*6*k*(1-k)/(o.s1-o.s0)}}}return [h,dh]}
function makeGolf41(){const F=MG41.F;const g=new THREE.Group();g.position.set(F.O[0],0,F.O[1]);g.rotation.y=-Math.atan2(F.U[1],F.U[0]);
  const felt=new THREE.MeshStandardMaterial({color:0x2f7d3c,roughness:1}),red=mat(0xb82a22,{roughness:0.55}),conc=mat(0x9c988e,{roughness:0.95}),blk=mat(0x111214,{roughness:0.9}),wh=mat(0xf4f2ec,{roughness:0.5});
  const flat=(geo,m,x,y,z,ry)=>{const o=new THREE.Mesh(geo,m);o.rotation.set(-Math.PI/2,0,ry||0);o.position.set(x,y,z);o.receiveShadow=true;g.add(o);return o};
  const railBox=(ax,az,bx2,bz,y,hh)=>{const L=Math.hypot(bx2-ax,bz-az);if(L<0.005)return;const r=bx(L+0.02,hh,0.05,red,(ax+bx2)/2,y+hh/2,(az+bz)/2);r.rotation.y=-Math.atan2(bz-az,bx2-ax);g.add(r)};
  const arc=(cx,cz,r,a0,a1,y,hh)=>{const n=Math.max(3,Math.ceil(Math.abs(a1-a0)/0.3));for(let i=0;i<n;i++){const t0=a0+(a1-a0)*i/n,t1=a0+(a1-a0)*(i+1)/n;railBox(cx+Math.cos(t0)*r,cz+Math.sin(t0)*r,cx+Math.cos(t1)*r,cz+Math.sin(t1)*r,y,hh)}};
  MGH41.forEach((H,hi)=>{laneGeo41(H);const y=H.y,hw=H.w/2;const rh=0.09+Math.max(0,...H.obs.map(o=>o.t==='ramp'?o.h:0));const bh=y-H.gmin+0.12;
    for(const s of H.seg){const mx=(s.a[0]+s.b[0])/2,mz=(s.a[1]+s.b[1])/2,ry=Math.atan2(-s.dz,s.dx);flat(new THREE.PlaneGeometry(s.L,H.w),felt,mx,y,mz,ry);
      const b=bx(s.L,bh,H.w+0.16,conc,mx,y-bh/2-0.004,mz);b.rotation.y=ry;g.add(b)}
    for(const e of H.pts){flat(new THREE.CircleGeometry(hw,24),felt,e[0],y,e[1]);g.add(cyl(hw+0.08,hw+0.08,bh,conc,e[0],y-bh/2-0.004,e[1],24))}
    // rails: straight runs trimmed at the inside of each bend, arcs round the outside and round both ends
    const S2=H.seg;const ang=(s)=>Math.atan2(s.dz,s.dx);
    for(let i=0;i<S2.length;i++){const s=S2[i];const nx=-s.dz,nz=s.dx;for(const sd of [1,-1]){let t0=0,t1=s.L;
      if(i>0){const p=S2[i-1];const cr=p.dx*s.dz-p.dz*s.dx;const th=Math.acos(clamp(p.dx*s.dx+p.dz*s.dz,-1,1));if(Math.sign(cr)===sd)t0=hw*Math.tan(th/2)}
      if(i<S2.length-1){const q=S2[i+1];const cr=s.dx*q.dz-s.dz*q.dx;const th=Math.acos(clamp(s.dx*q.dx+s.dz*q.dz,-1,1));if(Math.sign(cr)===sd)t1=s.L-hw*Math.tan(th/2)}
      railBox(s.a[0]+s.dx*t0+nx*hw*sd,s.a[1]+s.dz*t0+nz*hw*sd,s.a[0]+s.dx*t1+nx*hw*sd,s.a[1]+s.dz*t1+nz*hw*sd,y,rh)}}
    for(let i=1;i<S2.length;i++){const p=S2[i-1],s=S2[i];const cr=p.dx*s.dz-p.dz*s.dx;const out=-Math.sign(cr);const a0=Math.atan2(p.dx*out,-p.dz*out),a1=Math.atan2(s.dx*out,-s.dz*out);
      let d=a1-a0;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;arc(H.pts[i][0],H.pts[i][1],hw,a0,a0+d,y,rh)}
    {const s=S2[0],a=ang(s);arc(H.pts[0][0],H.pts[0][1],hw,a+Math.PI/2,a+Math.PI*1.5,y,rh);const e=S2[S2.length-1],b=ang(e),P2=H.pts[H.pts.length-1];arc(P2[0],P2[1],hw,b-Math.PI/2,b+Math.PI/2,y,rh)}
    // tee mat, cup, number post
    {const t=H.tee;const m=bx(0.26,0.006,0.26,blk,t[0],y+0.003,t[1]);m.rotation.y=-Math.atan2(S2[0].dz,S2[0].dx);g.add(m);const c=H.cup,ch=laneH41(H,H.L-0.36)[0];
      flat(new THREE.CircleGeometry(0.054,20),blk,c[0],y+ch+0.002,c[1]);const ring=new THREE.Mesh(new THREE.TorusGeometry(0.056,0.006,6,24),wh);ring.rotation.x=-Math.PI/2;ring.position.set(c[0],y+ch+0.003,c[1]);g.add(ring);
      const s0=S2[0];const px=H.pts[0][0]-s0.dx*0.2-s0.dz*(hw+0.25),pz=H.pts[0][1]-s0.dz*0.2+s0.dx*(hw+0.25);const pp=mgW41(px,pz);const gy=groundAt(pp[0],pp[1]);g.add(bx(0.06,0.6,0.06,wh,px,gy+0.3,pz));
      const np=textPlane(String(hi+1),0.22,0.22,'bold % Arial','#ffffff','#b82a22');np.position.set(px,gy+0.68,pz);np.rotation.y=-Math.atan2(s0.dz,s0.dx)+Math.PI/2;g.add(np);const np2=np.clone();np2.rotation.y+=Math.PI;g.add(np2)}
    // obstacles
    for(const o of H.obs){const sg=S2[0],ry=-Math.atan2(sg.dz,sg.dx);
      if(o.t==='post'){const p=cyl(o.r,o.r,0.26,wh,o.x,y+0.13,o.z,14);g.add(p);g.add(cyl(o.r+0.005,o.r+0.005,0.06,red,o.x,y+0.2,o.z,14))}
      else if(o.t==='hump'||o.t==='ramp'){const len=(o.t==='hump'?o.s1:H.L+hw)-o.s0,n=24;const geo=new THREE.PlaneGeometry(len,H.w,n,1);geo.rotateX(-Math.PI/2);const pa=geo.attributes.position;
        for(let i=0;i<pa.count;i++){const s=o.s0+pa.getX(i)+len/2;pa.setY(i,laneH41(H,Math.min(s,H.L-0.001))[0]+0.003)}geo.computeVertexNormals();const q=laneAt41(H,o.s0+len/2);const m=new THREE.Mesh(geo,felt);m.position.set(q[0],y,q[1]);m.rotation.y=ry;m.receiveShadow=true;g.add(m);
        if(o.t==='ramp'){const q2=laneAt41(H,(o.s1+H.L)/2);const L2=H.L-o.s1+hw;const blk2=bx(L2,o.h,H.w,conc,q2[0],y+o.h/2-0.002,q2[1]);blk2.rotation.y=ry;g.add(blk2)}}
      else if(o.t==='gate'||o.t==='tunnel'){const bw=hw-o.gap/2;for(const sd of [1,-1]){const off=o.gap/2+bw/2;const b=bx(o.d,o.t==='gate'?0.16:0.3,bw,o.t==='gate'?red:wh,o.x-sg.dz*off*sd,y+(o.t==='gate'?0.08:0.15),o.z+sg.dx*off*sd);b.rotation.y=ry;g.add(b)}
        if(o.t==='tunnel'){const lt=bx(o.d,0.16,o.gap+0.02,wh,o.x,y+0.22,o.z);lt.rotation.y=ry;g.add(lt);const dk=bx(0.02,0.14,o.gap,blk,o.x+sg.dx*o.d/2,y+0.07,o.z);dk.rotation.y=ry;dk.scale.y=1;
          // the lighthouse on top: white with red bands, a black lantern and a red cap
          const lh=new THREE.Group();const T=snackTex41((c,w,h)=>{c.fillStyle='#f4f2ec';c.fillRect(0,0,w,h);c.fillStyle='#c42a20';c.fillRect(0,h*0.12,w,h*0.16);c.fillRect(0,h*0.52,w,h*0.16)},32,128);
          const tw=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.36,1.1,20),new THREE.MeshStandardMaterial({map:T,roughness:0.6}));tw.position.y=0.55;lh.add(tw);lh.add(cyl(0.3,0.3,0.05,blk,0,1.12,0,16));
          const ln=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.24,12),new THREE.MeshStandardMaterial({color:0xfff0b0,emissive:0xffd060,emissiveIntensity:0.4,roughness:0.2}));ln.position.y=1.26;lh.add(ln);
          const cap=new THREE.Mesh(new THREE.ConeGeometry(0.27,0.36,16),red);cap.position.y=1.56;lh.add(cap);lh.position.set(o.x,y+0.3,o.z);g.add(lh)}}
      else if(o.t==='mill'){const hub=new THREE.Group();hub.add(cyl(0.05,0.05,0.12,red,0,0.06,0,12));const bar=bx(o.len*2,0.04,0.04,wh,0,0.045,0);hub.add(bar);hub.position.set(o.x,y,o.z);g.add(hub);o.mesh=hub;
        const ho=new THREE.Group();ho.add(bx(0.5,0.5,0.5,mat(0xc8a060,{roughness:0.8}),0,0.25,0));const rf=hipRoof41(0.62,0.62,0.35,red);rf.position.y=0.5;ho.add(rf);ho.position.set(o.x,y-0.02,o.z+0.95);g.add(ho)}}});
  // the fence: green posts and rails, an opening on the side facing Parkgrillen
  const fg=mat(0x2f5a34,{roughness:0.75});const X=6.75,Z=5.45,gate=[1.0,1.95];const runs=[[[-X,-Z],[X,-Z]],[[X,-Z],[X,gate[0]]],[[X,gate[1]],[X,Z]],[[X,Z],[-X,Z]],[[-X,Z],[-X,-Z]]];MG41.fence=runs;
  for(const [a,b] of runs){const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.max(1,Math.round(L/1.7));let prev=null;for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n;const p=mgW41(x,z);const h=groundAt(p[0],p[1]);g.add(bx(0.09,0.82,0.09,fg,x,h+0.37,z));
    if(prev)for(const yy of [0.33,0.66]){const L2=Math.hypot(x-prev[0],z-prev[1]),dy=(h-prev[2]);const r=bx(Math.hypot(L2,dy)+0.04,0.1,0.045,fg,(x+prev[0])/2,(h+prev[2])/2+yy,(z+prev[1])/2);r.rotation.order='YZX';r.rotation.y=-Math.atan2(z-prev[1],x-prev[0]);r.rotation.z=Math.atan2(dy,L2);g.add(r)}prev=[x,z,h]}}
  // a sign by the opening
  {const p=mgW41(X+0.35,gate[0]-0.35);const h=groundAt(p[0],p[1]);g.add(bx(0.07,1.6,0.07,wh,X+0.35,h+0.8,gate[0]-0.35));const st=boardTexLines41(['MINIGOLF',tr('9 hål','9 holes'),tr('Klubba och boll 20:-','Putter and ball 20:-'),tr('Betala i Parkgrillen','Pay at Parkgrillen')],'#f4f2ec','#1d4a26',256,192,{head:1});
    const sp=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.68),new THREE.MeshStandardMaterial({map:st,roughness:0.7,side:THREE.DoubleSide}));sp.position.set(X+0.35,h+1.4,gate[0]-0.35);sp.rotation.y=Math.PI/2;g.add(sp)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;if(o.receiveShadow!==true)o.receiveShadow=true}});return g}
function addGolf41(){if(MG41.g)return;MG41.g=makeGolf41();scene.add(MG41.g);const p=mgW41(MG41.gate[0],MG41.gate[1]);POIS.push({kind:'golf41',name:'Minigolf',x:p[0],y:p[1],r:2.0})}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='golf41')return tr('Spela minigolf, 9 hål (20 kr)','Play mini golf, 9 holes (20 kr)');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='golf41')return _ip(p);if(!pay(20)){toast('Minigolf',tr('Det kostar 20 kr. Du har inte så mycket.','It costs 20 kr. You do not have that much.'),'#ff8040');return true}startGolf41();return true}}
// walking: the lanes are low steps you can stand on; the fence stops you except at the opening
{const _sa=surfAt;surfAt=function(x,y,curH){const h=_sa(x,y,curH);if(!MG41.g||Math.abs(x-MG41.F.O[0])>12||Math.abs(y-MG41.F.O[1])>12)return h;const l=fL41(MG41.F,x,y);let best=h;
  for(const H of MGH41){if(H.y==null)continue;const q=laneNear41(H,l[0],l[1]);if(q.d<H.w/2+0.1)best=Math.max(best,H.y+laneH41(H,q.s)[0])}return best}}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const b=_b(x,y,r,mode);if(b||!MG41.fence||Math.abs(x-MG41.F.O[0])>14||Math.abs(y-MG41.F.O[1])>14)return b;const l=fL41(MG41.F,x,y);
  for(const [a,c] of MG41.fence)if(segDist(l[0],l[1],a[0],a[1],c[0],c[1])[0]<(r||0.3)+0.06)return 'bld';return b}}
// ---- playing it ----
const G41={on:false,hole:0,strokes:0,scores:[],aim:0,pw:0,charging:false,state:'aim',ball:null,v:[0,0],p:[0,0],t:0,ui:null,mesh:null,putter:null,aimM:null,upWas:false,camP:new THREE.Vector3(),camL:new THREE.Vector3(),camI:false,swing:0};
function golfMeshes41(){if(G41.mesh)return;const b=new THREE.Mesh(new THREE.SphereGeometry(RB41,16,12),mat(0xffd21f,{roughness:0.35}));b.castShadow=true;scene.add(b);G41.mesh=b;
  const pt=new THREE.Group();const sh=cyl(0.008,0.008,1,mat(0x2a2c30,{metalness:0.7,roughness:0.3}),0,0.5,0,8);pt.add(sh);const gr=cyl(0.014,0.014,0.24,mat(0x111111,{roughness:0.8}),0,0.86,0,8);pt.add(gr);pt.userData.shaft=pt;
  const hd=bx(0.11,0.028,0.035,mat(0xb8bcc0,{metalness:0.8,roughness:0.25}),0,0,0);scene.add(pt);scene.add(hd);G41.putter=pt;G41.head=hd;
  const am=new THREE.Mesh(new THREE.PlaneGeometry(1,0.018),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.55,depthWrite:false}));am.rotation.x=-Math.PI/2;am.geometry.translate(0.5,0,0);const ag=new THREE.Group();ag.add(am);scene.add(ag);G41.aimM=ag}
function golfUI41(){if(G41.ui)return G41.ui;const d=document.createElement('div');d.id='golf41';d.style.cssText='position:fixed;left:50%;top:9%;transform:translateX(-50%);z-index:40;background:rgba(10,14,12,0.72);color:#f4f0d8;font:600 15px/1.35 "Courier New",monospace;padding:8px 14px;border:2px solid #2f7d3c;border-radius:4px;text-align:center;pointer-events:none;min-width:300px';
  d.innerHTML='<div id="g41t"></div><div style="height:9px;background:#24302a;margin:6px 0 4px;border:1px solid #556"><div id="g41p" style="height:100%;width:0;background:linear-gradient(90deg,#3fbf4f,#f2c400,#e8261e)"></div></div><div id="g41h" style="font-size:12px;opacity:0.8"></div>';document.body.appendChild(d);G41.ui=d;return d}
function golfText41(){if(!G41.ui)return;const H=MGH41[G41.hole];const tot=G41.scores.reduce((a,b)=>a+b,0);
  document.getElementById('g41t').textContent=tr(`MINIGOLF · HÅL ${G41.hole+1}/9 · PAR ${H.par} · SLAG ${G41.strokes} · TOTALT ${tot}`,`MINI GOLF · HOLE ${G41.hole+1}/9 · PAR ${H.par} · STROKE ${G41.strokes} · TOTAL ${tot}`);
  document.getElementById('g41h').textContent=isTouch?tr('← → sikta · E laddar, E igen puttar','← → aim · E charges, E again putts'):tr('← → sikta (Shift = fint) · håll Space eller ↑ och släpp för att putta · E slutar','← → aim (Shift = fine) · hold Space or ↑, let go to putt · E stops')}
function golfHole41(i){const H=MGH41[i];G41.hole=i;G41.strokes=0;G41.p=[H.tee[0],H.tee[1]];G41.v=[0,0];G41.state='aim';G41.pw=0;G41.charging=false;G41.swing=0;
  const s=H.seg[0];G41.aim=Math.atan2(s.dz,s.dx);if(H.seg.length===1){G41.aim=Math.atan2(H.cup[1]-H.tee[1],H.cup[0]-H.tee[0])}G41.camI=false;golfText41();golfStand41()}
function startGolf41(){if(G41.on)return;if(P.veh)leaveVehicle&&leaveVehicle(true);golfMeshes41();golfUI41();G41.ui.style.display='block';G41.on=true;S.golf=true;G41.scores=[];G41.mesh.visible=G41.putter.visible=G41.head.visible=G41.aimM.visible=true;
  golfHole41(0);toast(tr('Minigolf','Mini golf'),tr('Nio hål. Ingen kö. Banan är din.','Nine holes. No queue. The course is yours.'),'#3fbf4f')}
function stopGolf41(early){if(!G41.on)return;G41.on=false;S.golf=false;if(G41.ui)G41.ui.style.display='none';for(const m of [G41.mesh,G41.putter,G41.head,G41.aimM])if(m)m.visible=false;
  const p=mgW41(MG41.gate[0]+0.6,MG41.gate[1]);P.x=p[0];P.y=p[1];P.h=surfAt(P.x,P.y,P.h+1);P.a=Math.atan2(MG41.F.U[1],MG41.F.U[0]);P.spd=0;
  const tot=G41.scores.reduce((a,b)=>a+b,0),par=MGH41.slice(0,G41.scores.length).reduce((a,h)=>a+h.par,0);
  if(!early&&G41.scores.length===9){const best=S.golfBest;if(!best||tot<best)S.golfBest=tot;const d=tot-par;
    toast(tr('Minigolf: '+tot+' slag','Mini golf: '+tot+' strokes'),tr(`Par är ${par}. ${d<0?'Under par. Det borde stå i Vaxholms Tidning.':d===0?'Exakt par. Respekt.':d<6?'Inte illa alls.':'Banan vann idag.'}${best&&tot>=best?' Bästa: '+best+'.':''}`,`Par is ${par}. ${d<0?'Under par. That should be in the local paper.':d===0?'Exactly par. Respect.':d<6?'Not bad at all.':'The course won today.'}${best&&tot>=best?' Best: '+best+'.':''}`),'#3fbf4f')}
  else if(G41.scores.length)toast(tr('Minigolf','Mini golf'),tr(`Du lämnar klubban vid luckan efter ${G41.scores.length} hål.`,`You leave the putter at the hatch after ${G41.scores.length} holes.`),'#3fbf4f')}
// stand side-on to the ball, the hole to your left
function golfStand41(){const H=MGH41[G41.hole];const fa=G41.aim+Math.PI/2;const sx=G41.p[0]-Math.cos(fa)*0.55,sz=G41.p[1]-Math.sin(fa)*0.55;const w=mgW41(sx,sz);P.x=w[0];P.y=w[1];
  const wa=Math.atan2(MG41.F.U[1],MG41.F.U[0]);P.a=fa+wa;P.spd=0;P.vy=0;P.h=surfAt(P.x,P.y,H.y+1)}
function golfPutt41(){const sp=0.3+4.3*G41.pw*G41.pw;G41.v=[Math.cos(G41.aim)*sp,Math.sin(G41.aim)*sp];G41.strokes++;G41.state='roll';G41.pw=0;G41.swing=-0.12;golfText41();
  if(AC){const t=AC.currentTime;const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=1800;g.gain.setValueAtTime(0.08*Math.min(1,sp/2)+0.02,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.07);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.08)}}
function golfClack41(s){if(!AC||s<0.15)return;const t=AC.currentTime;const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=520+Math.random()*80;g.gain.setValueAtTime(Math.min(0.06,s*0.025),t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.05);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.06)}
function golfPhys41(dt){const H=MGH41[G41.hole];const p=G41.p,v=G41.v;const hw=H.w/2-RB41-0.025,e=0.72;let hit=0;
  const q=laneNear41(H,p[0],p[1]);const sg=H.seg[q.i];const sl=laneH41(H,q.s)[1];const ax=-7.0*sl*sg.dx/Math.sqrt(1+sl*sl),az=-7.0*sl*sg.dz/Math.sqrt(1+sl*sl);v[0]+=ax*dt;v[1]+=az*dt;
  const sp=Math.hypot(v[0],v[1]);if(sp>0){const dec=Math.min(sp,(0.78+0.12*sp)*dt);v[0]-=v[0]/sp*dec;v[1]-=v[1]/sp*dec}
  p[0]+=v[0]*dt;p[1]+=v[1]*dt;
  // walls
  {const q2=laneNear41(H,p[0],p[1]);if(q2.d>hw){const nx=(p[0]-q2.qx)/q2.d,nz=(p[1]-q2.qz)/q2.d;p[0]=q2.qx+nx*hw;p[1]=q2.qz+nz*hw;const vn=v[0]*nx+v[1]*nz;if(vn>0){v[0]-=(1+e)*vn*nx;v[1]-=(1+e)*vn*nz;hit=Math.max(hit,vn)}}}
  const push=(nx,nz,vbx,vbz)=>{const rx=v[0]-vbx,rz=v[1]-vbz,vn=rx*nx+rz*nz;if(vn<0){v[0]-=(1+e)*vn*nx;v[1]-=(1+e)*vn*nz;hit=Math.max(hit,-vn)}};
  for(const o of H.obs){
    if(o.t==='post'){const dx=p[0]-o.x,dz=p[1]-o.z,d=Math.hypot(dx,dz);if(d<o.r+RB41&&d>1e-6){const nx=dx/d,nz=dz/d;p[0]=o.x+nx*(o.r+RB41);p[1]=o.z+nz*(o.r+RB41);push(nx,nz,0,0)}}
    else if(o.t==='gate'||o.t==='tunnel'){const s0=H.seg[0];const bw=H.w/2-o.gap/2;for(const sd of [1,-1]){const off=o.gap/2+bw/2;const cx=o.x-s0.dz*off*sd,cz=o.z+s0.dx*off*sd;
        const a=(p[0]-cx)*s0.dx+(p[1]-cz)*s0.dz,b=(p[0]-cx)*-s0.dz+(p[1]-cz)*s0.dx;const ha=o.d/2,hb=bw/2;const qa=clamp(a,-ha,ha),qb=clamp(b,-hb,hb);let da=a-qa,db=b-qb,d=Math.hypot(da,db);
        if(d<RB41){if(d<1e-6){const pa=ha-Math.abs(a),pb=hb-Math.abs(b);if(pa<pb){da=Math.sign(a)||1;db=0}else{da=0;db=Math.sign(b)||1}d=1}const na=da/d,nb=db/d;const nx=na*s0.dx-nb*s0.dz,nz=na*s0.dz+nb*s0.dx;
          const pen=RB41-Math.hypot(a-qa,b-qb);p[0]+=nx*pen;p[1]+=nz*pen;push(nx,nz,0,0)}}}
    else if(o.t==='mill'){const ph=CLOCK.t*o.om;const ex=Math.cos(ph),ez=Math.sin(ph);const r=segDist(p[0],p[1],o.x-ex*o.len,o.z-ez*o.len,o.x+ex*o.len,o.z+ez*o.len);const d=r[0];const R=RB41+0.022;
      if(d<R){const t=clamp(((p[0]-o.x)*ex+(p[1]-o.z)*ez),-o.len,o.len);const qx=o.x+ex*t,qz=o.z+ez*t;let nx=p[0]-qx,nz=p[1]-qz;const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;p[0]=qx+nx*R;p[1]=qz+nz*R;
        const vbx=-o.om*(qz-o.z),vbz=o.om*(qx-o.x);push(nx,nz,vbx,vbz)}}}
  if(hit>0.1)golfClack41(hit);
  // the cup
  const c=H.cup,dx=c[0]-p[0],dz=c[1]-p[1],dc=Math.hypot(dx,dz),s2=Math.hypot(v[0],v[1]);
  if(dc<0.054){if(s2<1.25){G41.state='holed';G41.t=0;G41.v=[0,0];return}if(s2<1.9&&dc<0.045){const a=Math.atan2(v[1],v[0])+(Math.random()-0.5)*1.1;const k=s2*0.55;v[0]=Math.cos(a)*k;v[1]=Math.sin(a)*k}}
  else if(dc<0.085&&s2<0.6){v[0]+=dx/dc*0.9*dt;v[1]+=dz/dc*0.9*dt}
  if(Math.hypot(v[0],v[1])<0.035&&Math.abs(sl)<0.06){v[0]=v[1]=0;G41.state='rest';G41.t=0}}
function golfStep41(dt){const H=MGH41[G41.hole];const shift=keys.shift;
  if(G41.state==='aim'){const r=(shift?0.22:0.95)*dt;if(keys.left)G41.aim-=r;if(keys.right)G41.aim+=r;if(keys.left||keys.right)golfStand41();
    const up=!!keys.up;if(up&&!G41.upWas)G41.charging=true;if(!up&&G41.upWas&&G41.charging)G41.release=true;G41.upWas=up;
    if(G41.charging){G41.pw=Math.min(1,G41.pw+dt/1.15);G41.swing=G41.pw*0.32}
    if(G41.release){G41.release=false;G41.charging=false;if(G41.pw>0.02)golfPutt41()}}
  else if(G41.state==='roll'){const n=Math.ceil(dt/0.004);for(let i=0;i<n&&G41.state==='roll';i++)golfPhys41(dt/n);G41.swing=Math.max(-0.12,G41.swing-dt*0.5)}
  else if(G41.state==='rest'){G41.t+=dt;if(G41.t>0.5){if(G41.strokes>=7){G41.scores.push(7);toast(tr('Max 7 slag','Max 7 strokes'),tr('Du plockar upp bollen och går vidare.','You pick up the ball and move on.'),'#f2c400');golfNext41()}else{G41.state='aim';const c=H.cup;const q=laneNear41(H,G41.p[0],G41.p[1]);
      const sg=H.seg[q.i];const toC=Math.atan2(H.cup[1]-G41.p[1],H.cup[0]-G41.p[0]);G41.aim=q.i===H.seg.length-1?toC:Math.atan2(sg.dz,sg.dx);golfStand41();golfText41()}}}
  else if(G41.state==='holed'){G41.t+=dt;if(G41.t>0.05&&!G41.said){G41.said=true;const d=G41.strokes-H.par;blip(1046,0.12);
      toast(tr(`Hål ${G41.hole+1}: ${G41.strokes} slag`,`Hole ${G41.hole+1}: ${G41.strokes} strokes`),G41.strokes===1?tr('Hole in one!','Hole in one!'):tr(d<0?'Under par.':d===0?'Par.':'Över par.',d<0?'Under par.':d===0?'Par.':'Over par.'),G41.strokes===1?'#ffd84a':'#3fbf4f')}
    if(G41.t>1.5){G41.said=false;G41.scores.push(G41.strokes);golfNext41()}}}
function golfNext41(){if(G41.hole>=8){golfText41();stopGolf41(false);return}golfHole41(G41.hole+1)}
function golfPose41(){const H=MGH41[G41.hole];const F=MG41.F;const sh=laneH41(H,laneNear41(H,G41.p[0],G41.p[1]).s)[0];let by=H.y+sh+RB41;if(G41.state==='holed')by-=Math.min(0.06,G41.t*0.4);
  const bw=mgW41(G41.p[0],G41.p[1]);G41.mesh.position.set(bw[0],by,bw[1]);G41.mesh.visible=!(G41.state==='holed'&&G41.t>0.2);
  const wa=Math.atan2(F.U[1],F.U[0]),A=G41.aim+wa;const ax=Math.cos(A),az=Math.sin(A);
  G41.aimM.visible=G41.state==='aim';G41.aimM.position.set(bw[0],H.y+sh+0.004,bw[1]);G41.aimM.rotation.y=-A;G41.aimM.scale.x=0.45+0.9*G41.pw;
  // the putter: from the hands down to a head behind the ball, swung back by the charge
  const fa=P.a,fx=Math.cos(fa),fz=Math.sin(fa);const hx=P.x+fx*0.3,hy=P.h+0.78,hz=P.y+fz*0.3;const sw=G41.state==='aim'?G41.swing:G41.state==='roll'?Math.max(-0.12,G41.swing):0;
  const kx=G41.state==='roll'?hx+fx*0.25-ax*0.05:bw[0]-ax*(0.06+sw),kz=G41.state==='roll'?hz+fz*0.25-az*0.05:bw[1]-az*(0.06+sw),ky=H.y+sh+0.016+Math.max(0,sw)*0.25;
  G41.head.position.set(kx,ky,kz);G41.head.rotation.y=-A+Math.PI/2;const dx=hx-kx,dy=hy-ky,dz=hz-kz,L=Math.hypot(dx,dy,dz);G41.putter.position.set(kx,ky,kz);G41.putter.scale.set(1,L,1);
  G41.putter.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/L,dy/L,dz/L))}
{const _s=step;step=function(dt){if(!G41.on)return _s(dt);const k={u:keys.up,d:keys.down,l:keys.left,r:keys.right};keys.up=keys.down=keys.left=keys.right=false;try{_s(dt)}finally{keys.up=k.u;keys.down=k.d;keys.left=k.l;keys.right=k.r}
  try{golfStep41(dt);if(G41.on){golfStand41Keep41()}}catch(e){console.error('golf',e);stopGolf41(true)}}}
function golfStand41Keep41(){if(G41.state==='aim'||G41.state==='rest')return;/* stay where you putted */}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);if(!G41.on||!karl)return;try{const u=karl.userData,A=u.arms,L=u.legs;
  for(let i=0;i<2;i++){A[i].sh.rotation.set((i?1:-1)*-0.32,0,0.55);A[i].el.rotation.z=0.22;L[i].hip.rotation.z=0.22;L[i].knee.rotation.z=-0.3;L[i].hip.rotation.x=(i?-1:1)*0.1}u.torso.rotation.z=-0.42;u.head.rotation.z=0.35;
  if(typeof applyArchie==='function')applyArchie(karl);golfPose41()}catch(e){console.error('golfpose',e)}}}
{const _uc=updateCamera;updateCamera=function(dt){if(!G41.on)return _uc(dt);const H=MGH41[G41.hole];const wa=Math.atan2(MG41.F.U[1],MG41.F.U[0]),A=G41.aim+wa;const bw=mgW41(G41.p[0],G41.p[1]);const y=H.y;
  const tp=new THREE.Vector3(bw[0]-Math.cos(A)*2.3,y+1.55,bw[1]-Math.sin(A)*2.3),tl=new THREE.Vector3(bw[0]+Math.cos(A)*1.6,y,bw[1]+Math.sin(A)*1.6);
  if(!G41.camI){G41.camP.copy(tp);G41.camL.copy(tl);G41.camI=true}const k=1-Math.exp(-(dt||0.016)*4);G41.camP.lerp(tp,k);G41.camL.lerp(tl,k);camera.position.copy(G41.camP);camera.lookAt(G41.camL)}}
addEventListener('keydown',e=>{if(!G41.on)return;if(e.code==='Space'){if(!e.repeat&&G41.state==='aim')G41.charging=true;e.preventDefault();e.stopImmediatePropagation()}
  else if(e.code==='KeyE'||e.code==='Escape'||e.code==='Enter'){if(!e.repeat)stopGolf41(true);e.preventDefault();e.stopImmediatePropagation()}},true);
addEventListener('keyup',e=>{if(!G41.on)return;if(e.code==='Space'){if(G41.charging)G41.release=true;e.preventDefault();e.stopImmediatePropagation()}},true);
{const _di=doInteract;doInteract=function(){if(!G41.on)return _di.apply(this,arguments);if(G41.state!=='aim')return;if(!G41.charging)G41.charging=true;else G41.release=true}}
// ---- Vaxholms Biograf: pale yellow render on a grey plinth, a red tiled mansard roof with dormers, a curved baroque gable with a round window
// over the entrance, steps with black railings, a black canopy with the BIO sign, film posters and two green benches ----
function plasterTex41(col){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,128,128);const r=mulberry32(5);
  for(let i=0;i<900;i++){const v=r();x.fillStyle=v<0.5?`rgba(0,0,0,${0.02+v*0.04})`:`rgba(255,255,240,${(v-0.5)*0.06})`;x.fillRect(r()*128,r()*128,1+r()*3,1+r()*3)}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
const FILMS41=[
  {sv:'Sommaren på Skarpö',en:'Summer on Skarpö',kind:0,col:'#e8a040',lines:[['Det var sommaren 1994.','It was the summer of 1994.'],['Alla hade åkt till landet. Utom jag.','Everyone had gone to the country. Except me.'],['Hon sa att hon skulle komma med båten klockan sju.','She said she would come on the seven o\'clock boat.'],['Båten kom. Hon var inte på den.','The boat came. She was not on it.'],['Men nästa båt...','But the next boat...']],rev:['Långsam men vacker. Du gråter lite vid färjeläget.','Slow but beautiful. You cry a little at the ferry landing.']},
  {sv:'Hajen från Rindö',en:'The Shark from Rindö',kind:1,col:'#3a8ac8',lines:[['Badplatsen är stängd.','The beach is closed.'],['Det finns inga hajar i Östersjön, Gunnar.','There are no sharks in the Baltic, Gunnar.'],['Då kanske du kan förklara det där.','Then perhaps you can explain that.'],['Vi behöver en större eka.','We are going to need a bigger rowing boat.'],['...','...']],rev:['Hajen är en uppblåsbar badleksak. Det gör den inte mindre läskig.','The shark is an inflatable pool toy. That does not make it any less scary.']},
  {sv:'Kommissarie Gran och den försvunna mopeden',en:'Inspector Gran and the Missing Moped',kind:2,col:'#c84a3a',lines:[['Vaxholm, en regnig tisdag.','Vaxholm, a rainy Tuesday.'],['Någon har stulit en röd moped från Parkgrillen.','Someone has stolen a red moped from Parkgrillen.'],['Alla är misstänkta. Till och med du, Lasse.','Everyone is a suspect. Even you, Lasse.'],['Mopeden stod på bryggan hela tiden.','The moped was on the jetty all along.'],['Fallet är löst.','Case closed.']],rev:['Spännande ända till slutet, fast man gissar vem det är efter tio minuter.','Gripping to the end, though you guess who did it after ten minutes.']}];
function posterTex41(f){const c=document.createElement('canvas');c.width=128;c.height=186;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,186);g.addColorStop(0,'#101418');g.addColorStop(1,f.col);x.fillStyle=g;x.fillRect(0,0,128,186);
  x.fillStyle='rgba(255,255,255,0.15)';x.beginPath();x.arc(64,80,34,0,TAU);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='bold 15px Arial';const w=tr(f.sv,f.en).toUpperCase().split(' ');let line='',y=140;const L=[];for(const s of w){if((line+' '+s).length>13){L.push(line);line=s}else line=(line?line+' ':'')+s}L.push(line);L.slice(0,3).forEach((l,i)=>x.fillText(l,64,132+i*17));
  x.font='9px Arial';x.fillText(tr('PREMIÄR','NOW SHOWING'),64,22);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function makeCinema41(){const F=CIN41;const g=new THREE.Group();const W=11.4,D=20.5;let gmin=1e9,gfr=1e9;for(const [u,v] of [[0,0],[W,0],[W,D],[0,D],[5.7,0],[1.8,23.6],[9.3,23.6]]){const p=fW41(F,u,v),h=groundAt(p[0],p[1]);gmin=Math.min(gmin,h);if(v===0)gfr=Math.min(gfr,h)}
  const o=fW41(F,0,0);g.position.set(o[0],gfr,o[1]);g.rotation.y=-Math.atan2(F.U[1],F.U[0]);F.floor=gfr;const E=6.5,Fy=1.0,b0=gmin-gfr-0.3;
  const plas=new THREE.MeshStandardMaterial({map:plasterTex41('#ecdfb2'),roughness:0.92}),plas2=new THREE.MeshStandardMaterial({map:plasterTex41('#f2e8c4'),roughness:0.9}),stone=mat(0x8c8880,{roughness:0.95}),blk=mat(0x1a1b1d,{roughness:0.45,metalness:0.3}),
    tile=new THREE.MeshStandardMaterial({map:tileTexC('#9c4a30',7),roughness:0.85}),frame=mat(0x55634f,{roughness:0.55}),wood=mat(0x9a6a36,{roughness:0.6}),cream=mat(0xf4ecd0,{roughness:0.7});
  // walls, plinth, cornice and pilasters
  edgeWalls41(g,[[0,0],[W,0],[W,D],[0,D]],E,plas,0.3);edgeWalls41(g,[[9.3,D],[9.3,23.6],[1.8,23.6],[1.8,D]],3.6,plas,0.25,false);
  const ph=Fy+0.05-b0;for(const [x,z,w,d] of [[W/2,-0.05,W+0.12,0.12],[W/2,D+0.05,W+0.12,0.12],[-0.05,D/2,0.12,D],[W+0.05,D/2,0.12,D]])g.add(bx(w,ph,d,stone,x,b0+ph/2,z));
  for(const [x,z,w,d] of [[W/2,-0.12,W+0.3,0.25],[W/2,D+0.12,W+0.3,0.25],[-0.12,D/2,0.25,D+0.3],[W+0.12,D/2,0.25,D+0.3]]){g.add(bx(w,0.32,d,plas2,x,E-0.16,z));g.add(bx(w+0.06,0.1,d+0.06,blk,x,E+0.02,z))}
  for(const x of [0,W])for(let z=0.25;z<=D-0.2;z+=4.0)g.add(bx(0.1,E-Fy-0.3,0.5,plas2,x+(x?0.04:-0.04),Fy+(E-Fy-0.3)/2,Math.min(z,D-0.3)));
  for(const x of [0.25,W-0.25])g.add(bx(0.5,E-Fy-0.3,0.1,plas2,x,Fy+(E-Fy-0.3)/2,-0.04));
  // the mansard roof: a steep lower tier of tiles, then a low hip
  {const x1=-0.3,x2=W+0.3,z1=-0.3,z2=D+0.3,ins=1.45,hh=2.2;const a=[[x1,E,z1],[x2,E,z1],[x2,E,z2],[x1,E,z2]],b=[[x1+ins,E+hh,z1+ins],[x2-ins,E+hh,z1+ins],[x2-ins,E+hh,z2-ins],[x1+ins,E+hh,z2-ins]];const pos=[],uv=[];
    const q=(p0,p1,p2,p3,ax)=>{for(const t of [[p0,p1,p2],[p0,p2,p3]])for(const p of t){pos.push(...p);uv.push((ax?p[2]:p[0])/1.1,p[1]/0.7)}};
    q(a[1],a[0],b[0],b[1],0);q(a[2],a[1],b[1],b[2],1);q(a[3],a[2],b[2],b[3],0);q(a[0],a[3],b[3],b[0],1);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tile.map,roughness:0.85,side:THREE.DoubleSide}));g.add(m);
    const up=hipRoof41(x2-x1-2*ins+0.2,z2-z1-2*ins+0.2,1.5,tile);up.position.set((x1+x2)/2,E+hh-0.02,(z1+z2)/2);g.add(up);
    // dormers with black metal roofs on the long sides, and one on the front corner
    for(const sd of [1,-1])for(const z of [6.5,13.5]){const dm=new THREE.Group();dm.add(bx(1.2,1.35,1.3,blk,0,0.55,0));addWin(dm,0.62,0.55,0,0.9,1.0,'x',cream);const rf=hipRoof41(1.5,1.6,0.45,blk);rf.position.y=1.22;dm.add(rf);
      dm.position.set(sd>0?W-0.25:0.25,E+0.75,z);if(sd<0)dm.rotation.y=Math.PI;g.add(dm)}
    const an=hipRoof41(7.9,3.5,1.1,tile);an.position.set(5.55,3.6,22.05);g.add(an);g.add(bx(7.6,0.25,3.2,plas2,5.55,3.5,22.05))}
  // the front bay and its curved gable with the round window
  {const bx1=3.85,bx2=7.55;g.add(bx(bx2-bx1,E-Fy+0.2,0.32,plas,(bx1+bx2)/2,Fy+(E-Fy+0.2)/2,-0.16));for(const x of [bx1,bx2])g.add(bx(0.34,E-Fy+0.1,0.42,plas2,x,Fy+(E-Fy)/2,-0.2));
    const s=new THREE.Shape();s.moveTo(-1.95,0);s.lineTo(1.95,0);s.lineTo(1.95,0.35);s.bezierCurveTo(1.95,1.25,1.05,1.3,1.05,2.1);s.bezierCurveTo(1.05,2.6,1.4,2.75,1.22,3.05);s.bezierCurveTo(1.0,3.55,0.5,3.75,0,3.75);
    s.bezierCurveTo(-0.5,3.75,-1.0,3.55,-1.22,3.05);s.bezierCurveTo(-1.4,2.75,-1.05,2.6,-1.05,2.1);s.bezierCurveTo(-1.05,1.3,-1.95,1.25,-1.95,0.35);s.lineTo(-1.95,0);
    const h=new THREE.Path();h.absarc(0,2.55,0.33,0,TAU,true);s.holes.push(h);const geo=new THREE.ExtrudeGeometry(s,{depth:0.45,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:2,curveSegments:24});
    const gb=new THREE.Mesh(geo,plas2);gb.position.set((bx1+bx2)/2,E-0.35,-0.5);g.add(gb);const back=bx(2.5,2.2,0.1,tile,(bx1+bx2)/2,E+1.2,0.2);g.add(back);
    const ow=new THREE.Mesh(new THREE.CircleGeometry(0.34,24),M_GLASS);ow.position.set((bx1+bx2)/2,E-0.35+2.55,-0.2);ow.rotation.y=Math.PI;g.add(ow);const or=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.04,8,24),cream);or.position.set((bx1+bx2)/2,E+2.2,-0.53);g.add(or);
    for(const [t,y] of [['BIOGRAF',E+0.55],['TEATER',E+0.12]]){const tp=textPlane(t,1.5,0.34,'bold % Georgia,serif','#bfae7e',null);tp.position.set((bx1+bx2)/2,y,-0.555);tp.rotation.y=Math.PI;g.add(tp)}
    // doors, the window above, the canopy and the BIO sign
    const dr=new THREE.Group();dr.add(bx(1.6,2.45,0.1,wood,0,1.225,0));for(const sx of [-0.38,0.38]){dr.add(bx(0.5,1.0,0.03,M_GLASS,sx,1.65,-0.06));dr.add(bx(0.6,0.03,0.04,mat(0x7a5226),sx,0.7,-0.06))}dr.add(bx(0.04,2.45,0.05,mat(0x5a3a1a),0,1.225,-0.06));
    dr.position.set((bx1+bx2)/2,Fy,-0.33);g.add(dr);addWin(g,(bx1+bx2)/2,Fy+4.0,-0.32,1.25,1.7,'nz',frame,true);
    const cn=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.25,2.9,16,1,true,Math.PI*0.5,Math.PI*0.5),new THREE.MeshStandardMaterial({color:0x1c1d1f,metalness:0.5,roughness:0.4,side:THREE.DoubleSide}));
    cn.rotation.z=Math.PI/2;cn.scale.set(0.42,1,1);cn.position.set((bx1+bx2)/2,Fy+2.65,-0.35);g.add(cn);g.add(bx(2.95,0.16,0.06,blk,(bx1+bx2)/2,Fy+2.62,-1.58));
    const sb=bx(0.95,0.52,0.3,blk,bx2-0.25,Fy+2.95,-1.2);g.add(sb);const bt=textPlane('BIO',0.82,0.42,'% Arial','#ffffff','#111111');bt.material.emissive=new THREE.Color(0xffffff);bt.material.emissiveMap=bt.material.map;bt.material.emissiveIntensity=0.6;bt.position.set(bx2-0.25,Fy+2.95,-1.356);bt.rotation.y=Math.PI;g.add(bt);SIGN_MATS.push(bt.material);
    // steps and railings
    const st=Math.max(1,Math.round(Fy/0.2));for(let i=0;i<st;i++){const w=3.9-i*0.25,dd=0.36*(st-i);g.add(bx(w,Fy/st,dd,stone,(bx1+bx2)/2,Fy/st*(i+0.5),-0.33-dd/2))}
    for(const sx of [-0.95,0.95]){const x=(bx1+bx2)/2+sx;const L=Math.hypot(0.36*st,Fy);const r=cyl(0.02,0.02,L,blk,x,Fy/2+0.85,-0.33-0.36*st/2,6);r.rotation.x=Math.atan2(0.36*st,Fy)*-1+Math.PI/2;r.rotation.x=-(Math.PI/2-Math.atan2(Fy,0.36*st));g.add(r);
      for(const t of [0.2,0.85])g.add(cyl(0.017,0.017,0.88,blk,x,(1-t)*0+Fy*t+0.44,-0.33-0.36*st*(1-t),6))}
    F.steps={x1:bx1-0.2,x2:bx2+0.2,z1:-0.33-0.36*st,z2:-0.2,Fy}}
  // windows: big ones either side of the entrance, two rows down the long sides
  for(const x of [1.95,9.45])addWin(g,x,Fy+1.75,0,1.45,2.3,'nz',frame,true);
  for(const z of [2.2,6.2,10.2,14.2,18.2]){addWin(g,W,Fy+1.6,z,1.1,1.5,'x',frame,true);addWin(g,W,Fy+3.95,z,1.1,1.4,'x',frame,true);addWin(g,0,Fy+1.6,z,1.1,1.5,'nx',frame,true);addWin(g,0,Fy+3.95,z,1.1,1.4,'nx',frame,true)}
  // posters in frames on the plinth, a drainpipe, benches
  FILMS41.forEach((f,i)=>{for(const sx of [-1,1]){const x=sx<0?3.3-i*0.68:8.1+i*0.68;const fr=bx(0.6,0.84,0.05,mat(0xd8d4c8,{metalness:0.4,roughness:0.4}),x,Fy-0.05+0.42+0.18,-0.09);g.add(fr);
    const pp=new THREE.Mesh(new THREE.PlaneGeometry(0.52,0.76),new THREE.MeshStandardMaterial({map:posterTex41(f),roughness:0.5}));pp.position.set(x,Fy+0.55,-0.12);pp.rotation.y=Math.PI;g.add(pp)}});
  for(const [x,z] of [[W+0.12,-0.12],[-0.12,-0.12]])g.add(cyl(0.05,0.05,E-b0,blk,x,b0+(E-b0)/2,z,8));
  const bench=(x,z,a)=>{const b=new THREE.Group();const gm=mat(0x2e4a36,{roughness:0.6});for(let i=0;i<4;i++)b.add(bx(1.7,0.035,0.08,gm,0,0.45,-0.16+i*0.1));for(let i=0;i<3;i++)b.add(bx(1.7,0.08,0.03,gm,0,0.62+i*0.11,0.2+i*0.012));
    for(const sx of [-0.75,0.75]){b.add(bx(0.05,0.45,0.05,blk,sx,0.22,-0.15));b.add(bx(0.05,0.45,0.05,blk,sx,0.22,0.17));b.add(bx(0.05,0.05,0.42,blk,sx,0.66,0.0))}const p=fW41(F,x,z);b.position.set(x,groundAt(p[0],p[1])-gfr,z);b.rotation.y=a;g.add(b)};
  bench(2.2,-1.1,Math.PI);bench(9.3,-1.1,Math.PI);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
function addCinema41(){if(CIN41.g)return;CIN41.g=makeCinema41();scene.add(CIN41.g);const p=fW41(CIN41,5.7,-2.3);POIS.push({kind:'cinema41',name:'Vaxholms Biograf',x:p[0],y:p[1],r:2.6})}
{const _sa=surfAt;surfAt=function(x,y,curH){const h=_sa(x,y,curH);const T=CIN41.steps;if(!T||Math.abs(x-CIN41.O[0])>20||Math.abs(y-CIN41.O[1])>20)return h;const l=fL41(CIN41,x,y);
  if(l[0]>T.x1&&l[0]<T.x2&&l[1]>T.z1&&l[1]<0.05){const k=clamp((l[1]-T.z1)/(T.z2-T.z1),0,1);return Math.max(h,CIN41.floor+T.Fy*Math.min(1,Math.ceil(k*5)/5))}return h}}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='cinema41')return tr('Bion: köp popcorn eller se en film','The cinema: buy popcorn or see a film');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='cinema41')return _ip(p);
  const opts=[{t:tr('Köp popcorn (25 kr)','Buy popcorn (25 kr)'),dis:S.money<25,f:()=>{pay(25);closeMenu();give('popcorn');toast('Biografen',tr('Maskinen står och poppar i foajén. Du tar en stor och saltar själv.','The machine is popping away in the foyer. You take a large one and salt it yourself.'),'#ffd84a')}}];
  FILMS41.forEach(f=>opts.push({t:tr(`Se "${f.sv}" (60 kr)`,`See "${f.en}" (60 kr)`),dis:S.money<60,f:()=>{pay(60);closeMenu();playFilm41(f)}}));
  openMenu({page:'LAZY-TEXT 158 · BIO',title:tr('VAXHOLMS BIOGRAF','VAXHOLM CINEMA'),lines:[{t:tr('Dörrarna står öppna. Salongen är tom, projektorn surrar redan och det luktar popcorn. På en lapp i luckan: "Självbetjäning i kväll."','The doors are open. The auditorium is empty, the projector is already humming and it smells of popcorn. A note in the ticket window: "Self-service tonight."'),sub:1}],opts});return true}}
// the film: a dark salon, the beam from the projector, a flickering picture with subtitles, then THE END
function playFilm41(f){if(S.film)return;S.film=true;const wasP=S.paused;S.paused=true;const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:60;background:#000;cursor:pointer';const c=document.createElement('canvas');c.width=960;c.height=540;c.style.cssText='width:100%;height:100%;object-fit:contain;display:block';d.appendChild(c);document.body.appendChild(d);
  const x=c.getContext('2d');const t0=performance.now();const DUR=26;let done=false;let hum=null;
  if(AC&&noiseBuf){try{const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;const fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=180;const gg=AC.createGain();gg.gain.value=0.03;s.connect(fl);fl.connect(gg);gg.connect(master);s.start();hum=s}catch(e){}}
  const end=()=>{if(done)return;done=true;d.remove();removeEventListener('keydown',kd,true);if(hum)try{hum.stop()}catch(e){}S.film=false;S.paused=wasP;advance(105);toast(tr(f.sv,f.en),tr(f.rev[0],f.rev[1]),'#ffd84a')};
  const kd=e=>{if(['KeyE','Escape','Space','Enter'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();end()}};addEventListener('keydown',kd,true);d.addEventListener('pointerdown',end);
  const draw=()=>{if(done)return;const t=(performance.now()-t0)/1000;if(t>DUR){end();return}const W=960,Hh=540;x.fillStyle='#050403';x.fillRect(0,0,W,Hh);
    // the screen
    const sx=150,sy=40,sw=660,sh=330;const fl=0.88+0.12*Math.random();x.save();x.beginPath();x.rect(sx,sy,sw,sh);x.clip();
    if(t<3){x.fillStyle='#111';x.fillRect(sx,sy,sw,sh);x.fillStyle=`rgba(240,230,200,${fl})`;x.textAlign='center';x.font='bold 40px Georgia,serif';const n=3-Math.floor(t);x.beginPath();x.arc(sx+sw/2,sy+sh/2,90,0,TAU);x.strokeStyle='rgba(240,230,200,0.6)';x.lineWidth=3;x.stroke();x.fillText(String(n),sx+sw/2,sy+sh/2+14)}
    else if(t<DUR-4){const k=t-3;
      if(f.kind===0){const g2=x.createLinearGradient(0,sy,0,sy+sh);g2.addColorStop(0,'#f6b060');g2.addColorStop(0.55,'#f8d8a0');g2.addColorStop(0.56,'#3a5a78');g2.addColorStop(1,'#1a2a3a');x.fillStyle=g2;x.fillRect(sx,sy,sw,sh);x.fillStyle='#ffe0a0';x.beginPath();x.arc(sx+sw*0.62,sy+sh*0.52,34,Math.PI,TAU);x.fill();
        const bxp=sx+((k*28)%(sw+120))-60;x.fillStyle='#14181c';x.beginPath();x.moveTo(bxp,sy+sh*0.6);x.lineTo(bxp+60,sy+sh*0.6);x.lineTo(bxp+50,sy+sh*0.64);x.lineTo(bxp+8,sy+sh*0.64);x.fill();x.fillRect(bxp+28,sy+sh*0.6-26,2,26);x.beginPath();x.moveTo(bxp+30,sy+sh*0.6-26);x.lineTo(bxp+52,sy+sh*0.6-4);x.lineTo(bxp+30,sy+sh*0.6-4);x.fill();
        x.fillStyle='#0e141a';x.fillRect(sx,sy+sh*0.5,sw*0.25,sh*0.06)}
      else if(f.kind===1){x.fillStyle='#7ab0d8';x.fillRect(sx,sy,sw,sh*0.45);x.fillStyle='#2a5a80';x.fillRect(sx,sy+sh*0.45,sw,sh*0.55);for(let i=0;i<14;i++){x.strokeStyle='rgba(255,255,255,0.25)';x.beginPath();const yy=sy+sh*0.5+i*12;x.moveTo(sx,yy+Math.sin(k*2+i)*3);x.lineTo(sx+sw,yy+Math.sin(k*2+i+2)*3);x.stroke()}
        const fx=sx+sw/2+Math.cos(k*0.7)*200,fy=sy+sh*0.68+Math.sin(k*0.7)*40;x.fillStyle='#38424c';x.beginPath();x.moveTo(fx-22,fy);x.quadraticCurveTo(fx-4,fy-50,fx+18,fy-56);x.quadraticCurveTo(fx+8,fy-24,fx+16,fy);x.fill();x.fillStyle='#6a4a2a';x.fillRect(sx+sw*0.7,sy+sh*0.42,sw*0.3,10)}
      else{x.fillStyle='#0c1018';x.fillRect(sx,sy,sw,sh);const lx=sx+sw*0.35;const gr=x.createRadialGradient(lx,sy+70,4,lx,sy+70,200);gr.addColorStop(0,'rgba(255,220,150,0.55)');gr.addColorStop(1,'rgba(255,220,150,0)');x.fillStyle=gr;x.fillRect(sx,sy,sw,sh);x.fillStyle='#22262c';x.fillRect(lx-3,sy+70,6,sh);
        for(let i=0;i<60;i++){x.strokeStyle='rgba(180,200,230,0.35)';const rx=sx+((i*97+k*300)%sw),ry=sy+((i*53+k*520)%sh);x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-3,ry+12);x.stroke()}
        const mx=sx+sw*0.62;x.fillStyle='#b8261e';x.beginPath();x.arc(mx,sy+sh*0.82,14,0,TAU);x.arc(mx+70,sy+sh*0.82,14,0,TAU);x.fill();x.fillRect(mx,sy+sh*0.7,70,20);x.fillRect(mx+50,sy+sh*0.6,8,28)}
      const li=Math.min(f.lines.length-1,Math.floor(k/((DUR-7)/f.lines.length)));x.fillStyle='rgba(255,255,255,0.95)';x.font='22px Arial';x.textAlign='center';x.shadowColor='#000';x.shadowBlur=4;x.fillText(tr(f.lines[li][0],f.lines[li][1]),sx+sw/2,sy+sh-22);x.shadowBlur=0}
    else{x.fillStyle='#0a0a0a';x.fillRect(sx,sy,sw,sh);x.fillStyle='rgba(240,230,200,0.9)';x.textAlign='center';x.font='bold 54px Georgia,serif';x.fillText(tr('SLUT','THE END'),sx+sw/2,sy+sh/2+18)}
    // grain, scratches, flicker
    for(let i=0;i<220;i++){x.fillStyle=`rgba(${Math.random()<0.5?'0,0,0':'255,255,255'},${Math.random()*0.18})`;x.fillRect(sx+Math.random()*sw,sy+Math.random()*sh,2,2)}if(Math.random()<0.3){x.fillStyle='rgba(255,255,255,0.12)';x.fillRect(sx+Math.random()*sw,sy,1,sh)}
    x.fillStyle=`rgba(0,0,0,${0.12-fl*0.12+0.05})`;x.fillRect(sx,sy,sw,sh);const vg=x.createRadialGradient(sx+sw/2,sy+sh/2,sh*0.3,sx+sw/2,sy+sh/2,sw*0.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.55)');x.fillStyle=vg;x.fillRect(sx,sy,sw,sh);x.restore();
    // the beam and the rows of empty red seats
    const bm=x.createLinearGradient(W/2,Hh,W/2,sy+sh/2);bm.addColorStop(0,'rgba(255,250,230,0.10)');bm.addColorStop(1,'rgba(255,250,230,0)');x.fillStyle=bm;x.beginPath();x.moveTo(W/2-8,Hh);x.lineTo(sx,sy);x.lineTo(sx+sw,sy);x.lineTo(W/2+8,Hh);x.fill();
    for(let r=0;r<3;r++){const y=Hh-110+r*45,n=14+r*2,ww=(W+r*120)/n;for(let i=0;i<n;i++){const cx=(W-(n*ww))/2+i*ww+ww/2;x.fillStyle=`rgb(${60+r*10},${10+r*3},${12+r*3})`;x.beginPath();x.ellipse(cx,y,ww*0.42,22,0,Math.PI,TAU);x.fill();x.fillRect(cx-ww*0.42,y,ww*0.84,30)}}
    x.fillStyle='rgba(255,255,255,0.35)';x.font='12px Arial';x.textAlign='right';x.fillText(tr('E: lämna salongen','E: leave the cinema'),W-14,Hh-12);requestAnimationFrame(draw)};requestAnimationFrame(draw)}
// buildings far away are hidden
{const _ul=updateLife;updateLife=function(dt){_ul(dt);for(const o of [PG41,CIN41,MG41]){if(!o.g)continue;const F=o.F||o;const d=Math.hypot(P.x-F.O[0],P.y-F.O[1]);o.g.visible=d<900}}}

// ================= v41: Bandit 106,3 plays skate punk and heavy metal =================
// Two kinds of songs: fast skate punk (188-210 bpm, open power chords, the oompah beat) and heavy metal (118-146 bpm, palm-muted
// gallops on a low pedal note, double kick in the chorus, a lead guitar solo). Guitars run through a distortion and a speaker-cabinet filter.
STATIONS[4].genre=['Punk och metal','Punk & metal'];
ARTISTS[4]=['Rostiga Fälgar','Svarta Saaben','Järnridån','Kanonerna','Halfpipe','Rindö Riot','Mörka Sundet','Blyförgiftning','Krossade Kassetter','Granitgänget'];
STATION_SONGS[4]=[{seed:158001,t:['Skejtarberget','Skate Mountain'],a:'Halfpipe'},{seed:158002,t:['Kanonen på berget','The gun on the hill'],a:'Järnridån'}];
BANDIT_T.push(['Bunkern','The bunker'],['Kickflip i regnet','Kickflip in the rain'],['Granit','Granite'],['Mörkt vatten','Dark water'],['Sprayburk','Spray can'],['Ingen kvar att väcka','Nobody left to wake'],['Järn och salt','Iron and salt'],['Indianpasset','Indianpasset']);
BANDIT_DJ.push(['Bandit 106,3. Distat, snabbt och alldeles för högt.','Bandit 106.3. Distorted, fast and far too loud.'],['Den här är till alla som skejtar på tomma gator.','This one goes out to everyone skating on empty streets.']);
const BD41={L:null};
function bdBus41(pan,gain,drive,cut){const inp=AC.createGain();const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=85;
  const ws=AC.createWaveShaper();const n=4096,c=new Float32Array(n),o=Math.tanh(0.1);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=Math.tanh(x*drive+0.1)-o}ws.curve=c;ws.oversample='4x';
  const mid=AC.createBiquadFilter();mid.type='peaking';mid.frequency.value=720;mid.Q.value=0.9;mid.gain.value=-5;
  const pres=AC.createBiquadFilter();pres.type='peaking';pres.frequency.value=2300;pres.Q.value=1.1;pres.gain.value=3.5;
  const cab=AC.createBiquadFilter();cab.type='lowpass';cab.frequency.value=cut;cab.Q.value=0.8;const cab2=AC.createBiquadFilter();cab2.type='lowpass';cab2.frequency.value=cut*1.35;
  const out=AC.createGain();out.gain.value=gain;inp.connect(hp);hp.connect(ws);ws.connect(mid);mid.connect(pres);pres.connect(cab);cab.connect(cab2);cab2.connect(out);
  if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=pan;out.connect(p);p.connect(radioBus)}else out.connect(radioBus);return inp}
function bdInit41(){if(BD41.L||!AC)return;BD41.L=bdBus41(-0.55,0.07,14,4600);BD41.R=bdBus41(0.55,0.07,14,4300);BD41.ld=bdBus41(0.08,0.05,20,5200);BD41.bs=bdBus41(0,0.2,2.2,1500)}
// a power chord: two slightly detuned saws per string, palm-muted ones through a low filter before the distortion so they chug
function bdGtr41(bus,t,notes,dur,mute,v,det){for(const n of notes)for(const dd of [-7,7]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=mtof(n);o.detune.value=dd+(det||0);
    const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=mute?500:3300;f.Q.value=mute?2.2:0.7;const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.004);
    if(mute)g.gain.exponentialRampToValueAtTime(v*0.22,t+dur*0.6);else g.gain.setValueAtTime(v,t+dur*0.85);g.gain.exponentialRampToValueAtTime(0.0001,t+dur+0.04);
    o.connect(f);f.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+0.06)}}
function bdLead41(t,n,dur,v,bend){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=mtof(n);if(bend){o.detune.setValueAtTime(-200,t);o.detune.linearRampToValueAtTime(0,t+0.09)}
  const lfo=AC.createOscillator();lfo.frequency.value=5.4+Math.random()*0.6;const lg=AC.createGain();lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(dur>0.3?24:6,t+Math.min(dur,0.3));lfo.connect(lg);lg.connect(o.detune);
  const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=2700;const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.01);g.gain.setValueAtTime(v,t+dur*0.9);g.gain.exponentialRampToValueAtTime(0.0001,t+dur+0.12);
  o.connect(f);f.connect(g);g.connect(BD41.ld);[o,lfo].forEach(x=>{x.start(t);x.stop(t+dur+0.15)})}
function bdBass41(t,n,dur,v){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=mtof(n);const s=AC.createOscillator();s.type='sine';s.frequency.value=mtof(n);const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=950;
  const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.005);g.gain.exponentialRampToValueAtTime(v*0.5,t+dur*0.7);g.gain.exponentialRampToValueAtTime(0.0001,t+dur+0.03);
  o.connect(f);s.connect(f);f.connect(g);g.connect(BD41.bs);[o,s].forEach(x=>{x.start(t);x.stop(t+dur+0.05)})}
function bdKick41(t,v){kick(t,v);noiseHit(t,'highpass',3500,v*0.12,0.012)}
function bdSnare41(t,v){noiseHit(t,'bandpass',1900,v,0.17);noiseHit(t,'highpass',4500,v*0.4,0.12);const o=AC.createOscillator();o.type='triangle';o.frequency.setValueAtTime(215,t);o.frequency.exponentialRampToValueAtTime(160,t+0.06);const g=AC.createGain();env(g,t,v*0.55,0.002,0.09);o.connect(g);g.connect(radioBus);o.start(t);o.stop(t+0.15)}
function bdTom41(t,v,f0){const o=AC.createOscillator();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*0.62,t+0.18);const g=AC.createGain();env(g,t,v,0.002,0.22);o.connect(g);g.connect(radioBus);o.start(t);o.stop(t+0.26);noiseHit(t,'bandpass',f0*6,v*0.15,0.05)}
function bdCrash41(t,v){noiseHit(t,'highpass',5200,v,1.6);noiseHit(t,'bandpass',8500,v*0.6,1.1)}
function bdRide41(t,v){noiseHit(t,'bandpass',6800,v,0.3);const o=AC.createOscillator();o.type='sine';o.frequency.value=3150;const g=AC.createGain();env(g,t,v*0.14,0.001,0.38);o.connect(g);g.connect(radioBus);o.start(t);o.stop(t+0.42)}
{const _ns=newSong;newSong=function(){_ns();if(station!==4||!song)return;
  const sig=STATION_SONGS[4].find(q=>q.t===song.title[0]);const r=mulberry32(sig?sig.seed*7+3:(Math.random()*1e9)|0);
  const punk=sig?sig.seed%2===1:r()<0.55;const B={punk,bpm:punk?188+Math.floor(r()*22):118+Math.floor(r()*28)};
  B.root=punk?[40,42,45,47][Math.floor(r()*4)]:[38,40,40,42][Math.floor(r()*4)];
  B.prog=punk?pick([[0,7,9,5],[0,5,7,5],[0,9,5,7],[9,5,0,7],[0,5,0,7],[0,3,5,3]],r):pick([[0,0,3,1],[0,5,3,1],[0,0,8,7],[0,3,5,6],[0,1,0,3]],r);
  const sc=punk?[0,2,4,5,7,9]:[0,1,3,5,6,7,10];
  // the verse riff, 16 steps: 0 rest, 1 a muted chug on the pedal note, 2 an open power chord on a riff note
  B.riff=[];for(let i=0;i<16;i++){let k;if(punk)k=i%2===0?1:0;else{k=[1,0,1,1][i%4];if(i%4===0&&r()<0.35)k=2;else if(r()<0.1)k=0}B.riff.push({k,n:k===2?pick(sc,r):0})}
  if(!punk)B.riff[0]={k:2,n:0};
  // the lead line: two bars, minor pentatonic, repeated
  const pen=[0,3,5,7,10,12,15,17];B.lead=[];let d=2+Math.floor(r()*3);for(let i=0;i<32;i++){if(i%2===0&&r()<(punk?0.55:0.72)){d=clamp(d+Math.floor(r()*5)-2,0,pen.length-1);B.lead.push(pen[d])}else B.lead.push(null)}
  song.bd=B;STATIONS[4].bpm=B.bpm}}
function bdStep41(t,spb){bdInit41();const B=song.bd,s=stepN%16,b=songBars;const sec=b<4?0:b<12?1:b<20?2:3;
  const ch=B.punk?B.prog[b%4]:B.prog[(b>>1)%4];const R=B.root+ch,pc=[R,R+7,R+12];const dr=b>=2;const fill=(b===3||b===11||b===19)&&s>=8;
  if(b>=23){if(s===0){bdCrash41(t,0.3);bdKick41(t,0.9);bdSnare41(t,0.4);bdGtr41(BD41.L,t,pc,spb*15,false,0.28,0);bdGtr41(BD41.R,t+0.006,pc,spb*15,false,0.28,4);bdBass41(t,R-12,spb*15,0.6)}
    if(s===15){songBars++;newSong()}return}
  // drums
  if(dr){if(fill){if(s%2===0||s>=12){const k=(s-8)/8;if(s<12)bdSnare41(t,0.22+0.2*k);else bdTom41(t,0.5,[190,150,120,95][s-12])}if(s===8)bdKick41(t,0.8)}
    else if(B.punk){if(sec>=2){if(s%4===0)bdKick41(t,0.85);if(s%4===2)bdSnare41(t,0.36);if(s%4===0)bdRide41(t,0.08);if(s===0&&b%2===0)bdCrash41(t,0.22)}
      else{if(s===0||s===8||s===10)bdKick41(t,0.85);if(s===4||s===12)bdSnare41(t,0.4);if(s%2===0)bdHat41(t,s%4===0?0.09:0.05)}
      if(s===0&&(b===2||b===4||b===12))bdCrash41(t,0.28)}
    else{if(sec===2){bdKick41(t,s%4===0?0.85:0.6);if(s===4||s===12)bdSnare41(t,0.42);if(s===0)bdCrash41(t,0.24);else if(s%4===0)bdRide41(t,0.07)}
      else{if(B.riff[s].k&&s%2===0||B.riff[s].k===2)bdKick41(t,0.8);else if(B.riff[s].k)bdKick41(t,0.55);if(s===4||s===12)bdSnare41(t,0.42);if(s%4===0)bdHat41(t,0.08);if(s===0&&(b===2||b===4||b===20))bdCrash41(t,0.28)}}}
  // rhythm guitars and bass
  const both=b>=2;
  if(B.punk){if(s%2===0){const open=sec!==1;const nt=open?pc:[R,R+7];const v=open?0.24:0.3;bdGtr41(BD41.L,t,nt,spb*(open?1.9:1.3),!open,v,0);if(both)bdGtr41(BD41.R,t+0.007,nt,spb*(open?1.9:1.3),!open,v,5);
      if(dr)bdBass41(t,R-12,spb*1.8,0.55)}}
  else if(sec===2){if(s===0||s===8){bdGtr41(BD41.L,t,pc,spb*7.6,false,0.26,0);bdGtr41(BD41.R,t+0.007,pc,spb*7.6,false,0.26,5)}
    else if(s===12||s===14){bdGtr41(BD41.L,t,[R,R+7],spb*0.9,true,0.3,0);bdGtr41(BD41.R,t+0.007,[R,R+7],spb*0.9,true,0.3,5)}
    if(s%2===0)bdBass41(t,R-12,spb*1.8,0.55)}
  else{const q=B.riff[s];if(q.k){const n=R+q.n,nt=q.k===2?[n,n+7,n+12]:[R,R+7];const dur=q.k===2?spb*1.8:spb*0.85;bdGtr41(BD41.L,t,nt,dur,q.k===1,0.3,0);if(both)bdGtr41(BD41.R,t+0.007,nt,dur,q.k===1,0.3,5);if(dr)bdBass41(t,n-12,dur,0.55)}}
  // the lead guitar: in the second half of the chorus, and the solo at the end
  const lead=sec===3||(sec===2&&b>=16);if(lead){const i=stepN%32,m=B.lead[i];if(m!=null){let L=1;while(L<6&&B.lead[(i+L)%32]==null)L++;bdLead41(t,B.root+24+m,spb*L*(sec===3?0.9:1),0.32,Math.random()<0.25)}}
  if(s===15){songBars++;if(songBars>=24)newSong()}}
function bdHat41(t,v){noiseHit(t,'highpass',8200,v,0.035)}
{const _ps=playStep;playStep=function(t,spb){if(station===4&&song&&song.bd)return bdStep41(t,spb);return _ps(t,spb)}}

// ================= v41: squirrels drive the buses, the road ferries and the Waxholm boats =================
// (Jonas: that is why they go by themselves.) A red squirrel stands at each wheel or console with its paws on the controls,
// the tail twitching and the head turning now and then. The Waxholm boat's squirrel wears a skipper's cap.
const SQ41=[];
function makeSquirrel41(S,cap){const g=new THREE.Group();const fur=vmat('sqFur',()=>new THREE.MeshStandardMaterial({name:'sqFur',color:0x9c4a1e,roughness:0.95})),furD=vmat('sqFurD',()=>new THREE.MeshStandardMaterial({name:'sqFurD',color:0x7a3414,roughness:0.95})),
    belly=vmat('sqBelly',()=>new THREE.MeshStandardMaterial({name:'sqBelly',color:0xe8d8b8,roughness:0.95})),blk=vmat('sqEye',()=>new THREE.MeshStandardMaterial({color:0x0a0a0a,roughness:0.2}));
  const sp=(r,m,x,y,z,sx,sy,sz,p)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),m);o.position.set(x,y,z);o.scale.set(sx||1,sy||1,sz||1);o.castShadow=true;(p||g).add(o);return o};
  sp(0.068,fur,0,0.11,0,0.95,1.5,0.9);sp(0.052,belly,0.03,0.115,0,0.7,1.35,0.85);
  for(const z of [-1,1]){sp(0.045,fur,-0.005,0.045,z*0.04,1.3,0.9,0.8);sp(0.022,furD,0.045,0.012,z*0.042,1.7,0.5,0.8)}
  const head=new THREE.Group();head.position.set(0.012,0.215,0);g.add(head);sp(0.047,fur,0.008,0.015,0,1.2,1.0,0.95,head);sp(0.03,belly,0.04,-0.008,0,1.0,0.75,0.9,head);
  sp(0.009,blk,0.067,0.008,0,1,1,1,head);for(const z of [-1,1]){sp(0.008,blk,0.04,0.026,z*0.03,1,1.1,1,head);const e=new THREE.Mesh(new THREE.ConeGeometry(0.014,0.045,6),fur);e.position.set(-0.005,0.06,z*0.022);e.rotation.x=z*0.25;head.add(e);
    const t=new THREE.Mesh(new THREE.ConeGeometry(0.008,0.03,5),furD);t.position.set(-0.008,0.09,z*0.026);t.rotation.x=z*0.35;head.add(t)}
  if(cap){const cw=vmat('sqCap',()=>new THREE.MeshStandardMaterial({color:0xf4f2ec,roughness:0.6})),cb=vmat('sqCapB',()=>new THREE.MeshStandardMaterial({color:0x14161c,roughness:0.5}));
    const c=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.044,0.03,14),cw);c.position.set(-0.004,0.058,0);head.add(c);const band=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.012,14),cb);band.position.set(-0.004,0.042,0);head.add(band);
    const br=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.005,10,1,false,-Math.PI/2,Math.PI),cb);br.position.set(0.03,0.038,0);br.rotation.z=-0.2;head.add(br)}
  // arms reach forward to the wheel
  const arms=[];for(const z of [-1,1]){const a=new THREE.Group();a.position.set(0.035,0.165,z*0.042);g.add(a);const u=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.01,0.1,6),fur);u.position.y=-0.05;a.add(u);
    sp(0.012,furD,0,-0.1,0,1.2,0.8,1,a);a.rotation.z=1.9;a.rotation.x=-z*0.12;arms.push(a)}
  // the bushy tail: a chain of fluffy balls curling up behind the back
  const tail=new THREE.Group();tail.position.set(-0.06,0.04,0);g.add(tail);const N=10;for(let i=0;i<N;i++){const t=i/(N-1);const a=t*3.3;const x=-0.05-0.09*Math.sin(a*0.95),y=0.02+0.15*t+0.06*(1-Math.cos(a*0.8));sp(0.03+0.02*Math.sin(t*Math.PI*0.9),i%2?fur:furD,x,y,0,1,1,0.8,tail)}
  g.scale.setScalar(S);g.userData.sq={head,tail,arms,ph:Math.random()*10};return g}
function addSquirrel41(veh,S,x,y,z,cap){const s=makeSquirrel41(S,cap);s.position.set(x,y,z);veh.add(s);SQ41.push({g:s,root:veh});return s}
{const _mb=makeBusMesh;makeBusMesh=function(){const g=_mb.apply(this,arguments);g.userData.sq41=addSquirrel41(g,1.5,5.05,1.3,-0.68,false);return g}}
{const _pb=makeParkedBus;makeParkedBus=function(){const g=_pb.apply(this,arguments);if(g.userData.sq41){g.remove(g.userData.sq41);g.userData.sq41=null}return g}}
{const _mw=makeWaxBoatMesh;makeWaxBoatMesh=function(){const g=_mw.apply(this,arguments);const y0=1.62+2.2;
  const crate=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.48,0.42),vmat('sqCrate',()=>new THREE.MeshStandardMaterial({color:0x8a6a40,roughness:0.85})));crate.position.set(5.85,y0+0.26,0);g.add(crate);
  g.userData.sq41=addSquirrel41(g,2.0,5.85,y0+0.5,0,true);return g}}
{const _mf=makeFerryMesh;makeFerryMesh=function(name){const g=_mf.apply(this,arguments);const zc=g.userData.W/2-1.6;g.userData.sq41=addSquirrel41(g,1.6,2.9,5.9+0.975,zc,false);return g}}
// the ferry's squirrel goes to the console at the end she is heading for
{const _pf=poseFerry;poseFerry=function(F){_pf(F);const s=F.mesh&&F.mesh.userData.sq41;if(s){const d=F.dir>=0?1:-1;s.position.x=2.9*d;s.rotation.y=d>0?0:Math.PI}}}
{const _ul=updateLife;updateLife=function(dt){_ul(dt);const t=CLOCK.t;for(let i=SQ41.length-1;i>=0;i--){const q=SQ41[i];if(!q.root.parent){SQ41.splice(i,1);continue}
    const p=q.root.position;if(Math.abs(p.x-P.x)>160||Math.abs(p.z-P.y)>160)continue;const u=q.g.userData.sq,ph=u.ph;
    u.tail.rotation.z=Math.sin(t*2.3+ph)*0.12+Math.max(0,Math.sin(t*0.7+ph*2))*0.25*Math.sin(t*14);u.tail.rotation.x=Math.sin(t*1.1+ph)*0.15;
    const look=Math.sin(t*0.37+ph);u.head.rotation.y=Math.abs(look)>0.8?Math.sign(look)*0.6*(Math.abs(look)-0.8)/0.2:0;u.head.rotation.z=Math.sin(t*5+ph)*0.03;
    const st=Math.sin(t*0.9+ph)*0.12;u.arms[0].rotation.x=0.12+st;u.arms[1].rotation.x=-0.12+st}}}
{const _sr=startRide;startRide=function(kind){_sr.apply(this,arguments);if(kind==='bus')setTimeout(()=>toast(tr('Föraren','The driver'),tr('Vid ratten står en ekorre på förarstolen. Den tittar inte på dig. Den kör.','A squirrel stands on the driver\'s seat at the wheel. It doesn\'t look at you. It drives.'),'#e0a060'),1200)}}
{const _bw=boardWax;boardWax=function(){_bw.apply(this,arguments);if(!S.sqWax41){S.sqWax41=1;setTimeout(()=>toast(tr('Skepparen','The skipper'),tr('Uppe i styrhytten står en ekorre i skepparmössa på en låda och håller i ratten.','Up in the wheelhouse a squirrel in a skipper\'s cap stands on a crate holding the wheel.'),'#e0a060'),1500)}}}

// ================= v41: realistic animals =================
// Fur is drawn with shells: a stack of copies of each furry mesh pushed out along the normals, each keeping only the hair
// strands that are long enough to reach it, so the coat gets depth, soft edges and real hair near the camera. Coats are painted
// with the species' real markings, hair strokes and a normal map; eyes are glossy. Birds get proper bodies, feathered wings
// with separated primaries, real bills. The cats are rebuilt with slit-pupil eyes, whiskers and tabby, ginger, grey, black or tuxedo coats.
const FUR41={list:[],t:0};
function furShellMat41(base,len,dens,comb){const m=new THREE.MeshStandardMaterial({map:base.map||null,color:base.color?base.color.clone():new THREE.Color(1,1,1),roughness:0.96});
  m.onBeforeCompile=sh=>{sh.uniforms.uLen={value:len};sh.uniforms.uDens={value:dens};sh.uniforms.uComb={value:new THREE.Vector3(comb[0],comb[1],comb[2])};
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aLayer;uniform float uLen;uniform vec3 uComb;varying float vLayer;varying vec3 vBase;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvLayer=aLayer;vBase=position;transformed+=normalize(normal)*aLayer*uLen+uComb*(aLayer*aLayer*uLen);');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uDens;varying float vLayer;varying vec3 vBase;\nfloat fh41(vec3 p){p=fract(p*vec3(0.1031,0.1030,0.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}')
      .replace('#include <map_fragment>','#include <map_fragment>\n{vec3 c=floor(vBase*uDens);float h=fh41(c),h2=fh41(c+17.31);if(h<vLayer*(0.7+0.3*h2)+0.03)discard;diffuseColor.rgb*=mix(0.66,1.1,vLayer)*(0.88+0.24*h2);}')};
  m.customProgramCacheKey=()=>'fur41';ENV_MATS.push(m);return m}
function addFur41(mesh,o){const L=o.layers||12;mesh.updateWorldMatrix(true,false);const ws=new THREE.Vector3();mesh.getWorldScale(ws);const sc=(Math.abs(ws.x)+Math.abs(ws.y)+Math.abs(ws.z))/3||1;
  const src=mesh.geometry,g=new THREE.BufferGeometry();for(const k in src.attributes)g.setAttribute(k,src.attributes[k]);if(src.index)g.setIndex(src.index);
  const la=new Float32Array(L);for(let i=0;i<L;i++)la[i]=(i+1)/L;g.setAttribute('aLayer',new THREE.InstancedBufferAttribute(la,1));
  const im=new THREE.InstancedMesh(g,furShellMat41(mesh.material,o.len/sc,o.dens*sc,o.comb||[-0.5,-0.55,0]),L);const I=new THREE.Matrix4();for(let i=0;i<L;i++)im.setMatrixAt(i,I);
  im.castShadow=false;im.receiveShadow=true;im.visible=false;im.userData.noSolid=true;mesh.add(im);FUR41.list.push({im,R:o.R||20,miss:0});return im}
function furLOD41(dt){FUR41.t-=dt;if(FUR41.t>0)return;FUR41.t=0.2;const cp=camera.position,v=new THREE.Vector3();
  for(let i=FUR41.list.length-1;i>=0;i--){const e=FUR41.list[i];let r=e.im;while(r.parent)r=r.parent;if(r!==scene){e.im.visible=false;if(++e.miss>25)FUR41.list.splice(i,1);continue}e.miss=0;e.im.getWorldPosition(v);e.im.visible=v.distanceTo(cp)<e.R}}
{const _ul=updateLife;updateLife=function(dt){_ul(dt);furLOD41(dt)}}
// a height canvas turned into a normal map
function nrmFromH41(hc,str){const w=hc.width,h=hc.height,d=hc.getContext('2d').getImageData(0,0,w,h).data;const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),o=x.createImageData(w,h);
  const H=(i,j)=>d[((((j+h)%h)*w)+((i+w)%w))*4]/255;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=(H(i+1,j)-H(i-1,j))*str,dy=(H(i,j+1)-H(i,j-1))*str,l=Math.hypot(dx,dy,1),k=(j*w+i)*4;o.data[k]=(-dx/l*0.5+0.5)*255;o.data[k+1]=(dy/l*0.5+0.5)*255;o.data[k+2]=(1/l*0.5+0.5)*255;o.data[k+3]=255}
  x.putImageData(o,0,0);const t=new THREE.CanvasTexture(c);t.anisotropy=ANISO;return t}
function radial41(x,cx,cy,rx,ry,col,a){x.save();x.translate(cx,cy);x.scale(1,ry/rx);const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,col);g.addColorStop(0.6,col);g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=a==null?1:a;x.fillStyle=g;x.beginPath();x.arc(0,0,rx,0,TAU);x.fill();x.restore();x.globalAlpha=1}
// species markings, painted in the coat's own space: x runs from the tail end (0) to the head end (W), y from the back (0) to the belly (H)
const PAT41={
  deer:(x,W,H,r)=>{radial41(x,W*0.02,H*0.42,W*0.1,H*0.2,'#f2ebdc');x.fillStyle='rgba(70,36,14,0.25)';x.fillRect(0,0,W,H*0.07)},
  deerH:(x,W,H,r)=>{x.fillStyle='rgba(96,84,72,0.28)';x.fillRect(0,0,W,H);radial41(x,W*0.99,H*0.42,W*0.08,H*0.3,'#18120e');radial41(x,W*0.86,H*0.72,W*0.06,H*0.22,'#ece6da');radial41(x,W*0.8,H*0.95,W*0.16,H*0.12,'#efe8dc')},
  moose:(x,W,H,r)=>{radial41(x,W*0.75,H*0.15,W*0.18,H*0.2,'#5a4a3a',0.35);x.fillStyle='rgba(10,8,6,0.3)';x.fillRect(0,0,W,H*0.05)},
  mooseH:(x,W,H,r)=>{radial41(x,W*0.82,H*0.62,W*0.25,H*0.35,'#6a5a48',0.65);radial41(x,W*0.99,H*0.5,W*0.05,H*0.25,'#16120e')},
  fox:(x,W,H,r)=>{radial41(x,W*0.94,H*0.8,W*0.14,H*0.32,'#f4efe6');for(let i=0;i<900;i++){const px=r()*W,py=r()*H*0.28;x.strokeStyle='rgba(30,16,8,0.25)';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px-7,py+1);x.stroke()}},
  foxH:(x,W,H,r)=>{x.fillStyle='#f3eee4';x.beginPath();x.moveTo(W*0.25,H);x.lineTo(W*0.25,H*0.62);x.quadraticCurveTo(W*0.6,H*0.5,W,H*0.56);x.lineTo(W,H);x.fill();radial41(x,W*1.0,H*0.42,W*0.07,H*0.22,'#141010');
    x.strokeStyle='rgba(60,30,14,0.45)';x.lineWidth=3;x.beginPath();x.moveTo(W*0.42,H*0.5);x.quadraticCurveTo(W*0.65,H*0.58,W*0.9,H*0.6);x.stroke()},
  foxT:(x,W,H,r)=>{x.fillStyle='#f4f0e8';x.fillRect(0,0,W*0.12,H);for(let i=0;i<1600;i++){const px=W*0.12+r()*W*0.88,py=r()*H*0.45;x.strokeStyle='rgba(24,14,8,0.28)';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px-9,py+1);x.stroke()}},
  badger:(x,W,H,r)=>{for(let i=0;i<5000;i++){const px=r()*W,py=r()*H*0.7;x.strokeStyle=r()<0.5?'rgba(15,14,12,0.35)':'rgba(235,232,224,0.35)';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px-8,py+1);x.stroke()}},
  badgerH:(x,W,H,r)=>{x.fillStyle='#f2efe8';x.fillRect(0,0,W,H);x.fillStyle='#141210';for(const y of [0.62,0.78])x.fillRect(0,H*(y-0.06),W*0.85,H*0.08);x.fillStyle='#1a1816';x.fillRect(0,H*0.86,W,H*0.14)},
  hare:(x,W,H,r)=>{for(let i=0;i<4000;i++){const px=r()*W,py=r()*H*0.72;x.fillStyle=r()<0.55?'rgba(26,18,10,0.35)':'rgba(236,220,190,0.4)';x.fillRect(px,py,2,1)}},
  hareH:(x,W,H,r)=>{x.strokeStyle='rgba(236,226,206,0.8)';x.lineWidth=5;x.beginPath();x.ellipse(W*0.42,H*0.42,W*0.08,H*0.1,0,0,TAU);x.stroke();radial41(x,W*0.85,H*0.9,W*0.18,H*0.12,'#ece4d6')}};
function coatCanvas41(key,belly,coat,back,o){o=o||{};const W=256,H=512,r=mulberry32(key.length*977+key.charCodeAt(0)*131+(key.charCodeAt(key.length-1)||0));
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const hc=document.createElement('canvas');hc.width=W;hc.height=H;const y=hc.getContext('2d');y.fillStyle='#7a7a7a';y.fillRect(0,0,W,H);
  const g=x.createLinearGradient(0,H,0,0);g.addColorStop(0,belly);g.addColorStop(o.b0||0.28,belly);g.addColorStop(o.b1||0.46,coat);g.addColorStop(0.82,coat);g.addColorStop(1,back);x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<220;i++){x.globalAlpha=0.16;x.fillStyle=r()<0.5?belly:coat;x.beginPath();x.ellipse(r()*W,H*(1-(o.b0||0.28)-r()*0.18),6+r()*14,3+r()*6,0,0,TAU);x.fill()}x.globalAlpha=1;
  for(let i=0;i<160;i++){x.fillStyle=r()<0.5?'rgba(0,0,0,0.05)':'rgba(255,245,230,0.04)';x.beginPath();x.ellipse(r()*W,r()*H,10+r()*40,6+r()*24,r()*3,0,TAU);x.fill()}
  if(PAT41[key])PAT41[key](x,W,H,r);else if(o.pat)o.pat(x,W,H,r);else if(o.patch)o.patch(x,W/2,H/2);
  const N=o.strokes||14000;for(let i=0;i<N;i++){const px=r()*W,py=r()*H,len=5+r()*10,a=(o.ang==null?0.12:o.ang)+(r()-0.5)*0.35,ex=px-Math.cos(a)*len,ey=py+Math.sin(a)*len*0.6;
    x.strokeStyle=r()<(o.dk||0.45)?`rgba(${o.tip||'22,15,10'},${0.08+r()*0.16})`:`rgba(255,246,232,${0.05+r()*0.09})`;x.lineWidth=0.8+r()*0.7;x.beginPath();x.moveTo(px,py);x.lineTo(ex,ey);x.stroke();
    const v=70+r()*185|0;y.strokeStyle=`rgb(${v},${v},${v})`;y.lineWidth=1;y.beginPath();y.moveTo(px,py);y.lineTo(ex,ey);y.stroke()}
  return {c,hc}}
function coatMat41(key,belly,coat,back,o){return vmat('fur41:'+key,()=>{const {c,hc}=coatCanvas41(key,belly,coat,back,o);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;
  const m=new THREE.MeshStandardMaterial({map:t,normalMap:nrmFromH41(hc,2.4),normalScale:new THREE.Vector2(0.6,0.6),roughness:0.93});m.userData.furKey=key;return m})}
furMat=function(key,belly,coat,back,o){return coatMat41(key,belly,coat,back,o)};
// glossy eyes with a wet cornea
vmat('aniEye',()=>new THREE.MeshPhysicalMaterial({color:0x160d07,roughness:0.06,metalness:0,clearcoat:1,clearcoatRoughness:0.02}));
const FURP41={deer:{len:0.012,dens:300,R:24},moose:{len:0.022,dens:220,R:36},fox:{len:0.02,dens:330,R:20},badger:{len:0.024,dens:240,R:20},hare:{len:0.014,dens:380,R:16}};
{const _ma=makeAnimalMesh;makeAnimalMesh=function(kind){const g=_ma.apply(this,arguments);if(!g)return g;const F=FURP41[kind];if(!F)return g;const L=[];
  g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.material&&o.material.userData&&o.material.userData.furKey)L.push(o)});
  for(const o of L){const tail=/T$/.test(o.material.userData.furKey);addFur41(o,{len:F.len*(tail?2.2:1),dens:F.dens,R:F.R,comb:tail?[-0.25,-0.1,0]:[-0.5,-0.55,0]})}return g}}
// a tube along a curve whose radius follows rf(t), normals outward
function taperTube41(pts,rf,n,rs){const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2]||0)));const fr=cv.computeFrenetFrames(n,false);const pos=[],uv=[],idx=[];
  for(let i=0;i<=n;i++){const t=i/n,P=cv.getPointAt(t),N=fr.normals[i],B=fr.binormals[i],r=rf(t);for(let j=0;j<=rs;j++){const a=j/rs*TAU,ca=Math.cos(a),sa=Math.sin(a);pos.push(P.x+r*(ca*N.x+sa*B.x),P.y+r*(ca*N.y+sa*B.y),P.z+r*(ca*N.z+sa*B.z));uv.push(t,j/rs)}}
  for(let i=0;i<n;i++)for(let j=0;j<rs;j++){const a=i*(rs+1)+j,b=a+1,c=a+rs+1,d=c+1;idx.push(a,b,c,b,d,c)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
// ---- birds ----
function featherMat41(key,draw,o){return vmat('fth41:'+key,()=>{const W=o&&o.W||256,H=o&&o.H||256;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const hc=document.createElement('canvas');hc.width=W;hc.height=H;const y=hc.getContext('2d');y.fillStyle='#808080';y.fillRect(0,0,W,H);
  draw(x,y,W,H,mulberry32(key.length*31+key.charCodeAt(0)));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;
  const m=new THREE.MeshStandardMaterial({map:t,normalMap:nrmFromH41(hc,(o&&o.ns)||2.0),normalScale:new THREE.Vector2(0.5,0.5),roughness:0.82,side:o&&o.ds?THREE.DoubleSide:THREE.FrontSide,alphaTest:o&&o.at?0.5:0});return m})}
// scalloped contour feathers: overlapping rounded tips, drawn in colour and in the height map
function scallops41(x,y,W,H,r,col,n,sz){for(let i=0;i<n;i++){const px=r()*W,py=r()*H,s=sz*(0.7+r()*0.6);x.strokeStyle=col;x.lineWidth=1;x.beginPath();x.arc(px,py,s,0.15*Math.PI,0.85*Math.PI);x.stroke();
  const gg=y.createRadialGradient(px,py-s*0.3,0,px,py-s*0.3,s);gg.addColorStop(0,'rgba(200,200,200,0.5)');gg.addColorStop(1,'rgba(90,90,90,0)');y.fillStyle=gg;y.beginPath();y.arc(px,py-s*0.3,s,0,TAU);y.fill()}}
// a wing as a grid between a leading and a trailing edge, arched, with uv (span, chord); the texture's alpha cuts the feather outline
function wingGeo41(span,LE,TE,arch,side){const ns=24,nc=6,pos=[],uv=[],idx=[];for(let i=0;i<=ns;i++){const s=i/ns,le=profAt(LE,s),te=profAt(TE,s);for(let j=0;j<=nc;j++){const c=j/nc;pos.push(le*(1-c)+te*c,arch*Math.sin(Math.PI*Math.min(1,s*1.4))*(1-0.5*c),side*s*span);uv.push(s,1-c)}}
  for(let i=0;i<ns;i++)for(let j=0;j<nc;j++){const a=i*(nc+1)+j,b=a+1,c=a+nc+1,d=c+1;idx.push(a,b,c,b,d,c)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
makeGull=function(dark){const g=new THREE.Group();const s=dark?0.55:1;
  if(!dark){// herring gull: white head and body, pale grey mantle and wings, black wingtips with white mirrors, yellow bill with a red spot
    const bodyM=featherMat41('gullB',(x,y,W,H,r)=>{x.fillStyle='#f4f3ef';x.fillRect(0,0,W,H);radial41(x,W*0.52,0,W*0.36,H*0.42,'#a8b2bb');scallops41(x,y,W,H,r,'rgba(120,130,140,0.12)',900,5)});
    const body=new THREE.Mesh(blobGeo(-0.28,0.16,[[0,0.02],[0.15,0.05],[0.45,0.085],[0.75,0.08],[0.92,0.06],[1,0.032]],[[0,0.014],[0.15,0.038],[0.45,0.075],[0.75,0.074],[0.92,0.058],[1,0.03]],[[0,0.012],[0.5,0],[1,0.02]],20,14,2.1),bodyM);g.add(body);
    const headM=featherMat41('gullH',(x,y,W,H,r)=>{x.fillStyle='#f6f5f2';x.fillRect(0,0,W,H);scallops41(x,y,W,H,r,'rgba(140,140,150,0.08)',400,4)});
    const head=new THREE.Mesh(blobGeo(0.11,0.275,[[0,0.034],[0.4,0.041],[0.8,0.031],[1,0.012]],[[0,0.04],[0.4,0.044],[0.8,0.034],[1,0.014]],[[0,0.04],[0.5,0.05],[1,0.042]],12,12,2),headM);g.add(head);
    const yel=mat(0xf0c43a,{roughness:0.35}),red=mat(0xd82a1a,{roughness:0.4});
    {const sh=new THREE.Shape();sh.moveTo(0,0.012);sh.lineTo(0.05,0.01);sh.quadraticCurveTo(0.066,0.008,0.064,-0.006);sh.lineTo(0.058,-0.002);sh.lineTo(0.044,-0.006);sh.lineTo(0.03,-0.004);sh.lineTo(0,-0.008);sh.closePath();
      const bg=new THREE.ExtrudeGeometry(sh,{depth:0.014,bevelEnabled:true,bevelThickness:0.002,bevelSize:0.002,bevelSegments:1});bg.translate(0,0,-0.007);const b=new THREE.Mesh(bg,yel);b.position.set(0.265,0.043,0);g.add(b);const sp=new THREE.Mesh(new THREE.SphereGeometry(0.005,6,4),red);sp.position.set(0.31,0.037,0);sp.scale.set(1,0.8,1.9);g.add(sp)}
    const eyeY=mat(0xe8dc9a,{roughness:0.2}),pup=vmat('aniEye',()=>null);for(const z of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.0065,8,6),eyeY);e.position.set(0.235,0.058,z*0.031);g.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(0.0032,6,4),pup);p.position.set(0.239,0.059,z*0.036);g.add(p)}
    const tailM=featherMat41('gullT',(x,y,W,H,r)=>{x.fillStyle='#f6f5f2';x.fillRect(0,0,W,H);for(let i=0;i<12;i++){x.strokeStyle='rgba(150,150,160,0.25)';x.beginPath();x.moveTo(i*W/12,0);x.lineTo(i*W/12,H);x.stroke()}},{ds:true});
    {const sh=new THREE.Shape();sh.moveTo(0,-0.03);sh.lineTo(-0.15,-0.06);sh.quadraticCurveTo(-0.17,0,-0.15,0.06);sh.lineTo(0,0.03);sh.closePath();const tg=new THREE.ShapeGeometry(sh);tg.rotateX(Math.PI/2);const t=new THREE.Mesh(tg,tailM);t.position.set(-0.22,0.01,0);g.add(t)}
    const wingM=featherMat41('gullW',(x,y,W,H,r)=>{x.clearRect(0,0,W,H);x.fillStyle='#a6b0b9';x.fillRect(0,0,W*0.62,H);x.fillStyle='#f4f4f2';x.fillRect(0,H*0.84,W*0.6,H*0.16);x.fillStyle='rgba(220,225,230,0.6)';x.fillRect(0,0,W,H*0.08);
      // the hand: ten primaries fanned out to the tip, black-ended, with white mirrors and white tips
      for(let k=0;k<10;k++){const s0=0.55+k*0.04,sx=W*s0,ex=W*Math.min(0.995,0.75+k*0.025),cy=H*(0.12+k*0.075),wdt=H*0.11;x.fillStyle='#a6b0b9';x.beginPath();x.moveTo(sx,cy-wdt);x.lineTo(ex,cy-wdt*0.4);x.quadraticCurveTo(ex+W*0.012,cy,ex,cy+wdt*0.4);x.lineTo(sx,cy+wdt);x.fill();
        if(k<6){const bx=sx+(ex-sx)*0.45;x.fillStyle='#16161a';x.beginPath();x.moveTo(bx,cy-wdt*0.7);x.lineTo(ex,cy-wdt*0.4);x.quadraticCurveTo(ex+W*0.012,cy,ex,cy+wdt*0.4);x.lineTo(bx,cy+wdt*0.7);x.fill();x.fillStyle='#f2f2f0';x.beginPath();x.arc(ex-W*0.006,cy,wdt*0.3,0,TAU);x.fill();if(k<2){x.beginPath();x.arc(bx+(ex-bx)*0.6,cy,wdt*0.42,0,TAU);x.fill()}}
        y.strokeStyle='rgba(30,30,30,0.6)';y.lineWidth=1.5;y.beginPath();y.moveTo(sx,cy+wdt);y.lineTo(ex,cy+wdt*0.4);y.stroke()}
      for(let i=0;i<14;i++){const px=i*W*0.6/14;x.strokeStyle='rgba(90,100,110,0.35)';x.beginPath();x.moveTo(px,H*0.45);x.lineTo(px+W*0.03,H);x.stroke();y.strokeStyle='rgba(40,40,40,0.5)';y.beginPath();y.moveTo(px,H*0.45);y.lineTo(px+W*0.03,H);y.stroke()}
      scallops41(x,y,W*0.55,H*0.45,r,'rgba(120,130,140,0.18)',260,6)},{W:512,H:128,ds:true,at:true});
    const wings=[];for(const z of [-1,1]){const pv=new THREE.Group();pv.position.set(0.02,0.03,z*0.05);const wm=new THREE.Mesh(wingGeo41(0.68,[[0,0.07],[0.45,0.075],[0.75,0.02],[1,-0.11]],[[0,-0.12],[0.45,-0.135],[0.75,-0.17],[1,-0.18]],0.035,z),wingM);wm.castShadow=true;pv.add(wm);g.add(pv);wings.push(pv)}
    g.userData.wings=wings;g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
  // swift: sooty brown-black, pale throat, sickle wings and a forked tail
  const swM=featherMat41('swiftB',(x,y,W,H,r)=>{x.fillStyle='#2a2522';x.fillRect(0,0,W,H);radial41(x,W*0.96,H*0.85,W*0.08,H*0.2,'#8a827a');scallops41(x,y,W,H,r,'rgba(90,80,70,0.25)',700,4)});
  const body=new THREE.Mesh(blobGeo(-0.1,0.07,[[0,0.008],[0.3,0.022],[0.7,0.024],[1,0.012]],[[0,0.007],[0.3,0.019],[0.7,0.021],[1,0.012]],[[0,0],[1,0.004]],14,10,2),swM);g.add(body);
  const pup=vmat('aniEye',()=>null);for(const z of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.004,6,4),pup);e.position.set(0.06,0.008,z*0.011);g.add(e)}
  const swW=featherMat41('swiftW',(x,y,W,H,r)=>{x.clearRect(0,0,W,H);x.fillStyle='#262120';x.beginPath();x.moveTo(0,0);x.lineTo(W,H*0.3);x.lineTo(W*0.98,H*0.5);x.lineTo(0,H);x.fill();for(let k=0;k<12;k++){x.strokeStyle='rgba(120,110,100,0.25)';x.beginPath();x.moveTo(k*W/12,H*0.4);x.lineTo(k*W/12+W*0.08,H);x.stroke();y.strokeStyle='rgba(20,20,20,0.6)';y.beginPath();y.moveTo(k*W/12,H*0.4);y.lineTo(k*W/12+W*0.08,H);y.stroke()}},{W:256,H:64,ds:true,at:true});
  const wings=[];for(const z of [-1,1]){const pv=new THREE.Group();pv.position.set(0.01,0.008,z*0.012);const wm=new THREE.Mesh(wingGeo41(0.24,[[0,0.025],[0.35,0.04],[0.7,0.0],[1,-0.12]],[[0,-0.03],[0.35,-0.03],[0.7,-0.08],[1,-0.14]],0.012,z),swW);pv.add(wm);g.add(pv);wings.push(pv)}
  {const sh=new THREE.Shape();sh.moveTo(0,-0.012);sh.lineTo(-0.075,-0.03);sh.lineTo(-0.045,0);sh.lineTo(-0.075,0.03);sh.lineTo(0,0.012);sh.closePath();const tg=new THREE.ShapeGeometry(sh);tg.rotateX(Math.PI/2);const t=new THREE.Mesh(tg,mat(0x262120,{roughness:0.8,side:THREE.DoubleSide}));t.position.set(-0.09,0.002,0);g.add(t)}
  g.userData.wings=wings;return g};
// mute swan: boat-shaped white body with the tail swept up, an S-neck that thickens to the body, orange bill with a black knob and nail
makeSwan=function(){const g=new THREE.Group();
  const wM=featherMat41('swanB',(x,y,W,H,r)=>{x.fillStyle='#f5f3ee';x.fillRect(0,0,W,H);x.fillStyle='rgba(196,184,150,0.35)';x.fillRect(0,H*0.82,W,H*0.18);scallops41(x,y,W,H,r,'rgba(150,150,140,0.16)',1500,7)},{ns:3});
  const body=new THREE.Mesh(blobGeo(-0.6,0.5,[[0,0.04],[0.12,0.19],[0.4,0.29],[0.7,0.28],[0.9,0.21],[1,0.07]],[[0,0.05],[0.12,0.12],[0.4,0.19],[0.7,0.2],[0.9,0.17],[1,0.07]],[[0,0.5],[0.15,0.42],[0.5,0.25],[0.85,0.25],[1,0.3]],24,18,2.2),wM);g.add(body);
  const neck=new THREE.Group();neck.position.set(0.34,0.36,0);g.add(neck);
  const nM=featherMat41('swanN',(x,y,W,H,r)=>{x.fillStyle='#f6f4ef';x.fillRect(0,0,W,H);scallops41(x,y,W,H,r,'rgba(150,150,140,0.12)',900,4)},{ns:2});
  neck.add(new THREE.Mesh(taperTube41([[-0.06,-0.08],[0.12,0.2],[0.03,0.48],[0.06,0.66],[0.1,0.76]],t=>0.085-0.045*Math.min(1,t*1.6),28,12),nM));
  const head=new THREE.Group();head.position.set(0.1,0.76,0);neck.add(head);
  head.add(new THREE.Mesh(blobGeo(-0.07,0.07,[[0,0.04],[0.4,0.048],[0.8,0.04],[1,0.025]],[[0,0.045],[0.4,0.05],[0.8,0.038],[1,0.025]],[[0,0],[1,-0.01]],12,12,2),nM));
  const orM=mat(0xe2621c,{roughness:0.35}),bk=mat(0x0e0e0e,{roughness:0.45});
  const bill=new THREE.Mesh(blobGeo(0.05,0.2,[[0,0.026],[0.5,0.022],[0.9,0.016],[1,0.01]],[[0,0.026],[0.5,0.016],[0.9,0.012],[1,0.006]],[[0,-0.008],[0.6,-0.02],[1,-0.03]],12,10,2.2),orM);head.add(bill);
  head.add(ell(0.015,0.008,0.013,bk,0.197,-0.028,0,8));head.add(ell(0.03,0.022,0.018,bk,0.06,0.012,0,10));for(const z of [-1,1]){head.add(ell(0.02,0.012,0.004,bk,0.035,0.002,z*0.036,8));head.add(ell(0.007,0.007,0.004,vmat('aniEye',()=>null),0.03,0.008,z*0.043,8))}
  const wings=[];const wgM=featherMat41('swanW',(x,y,W,H,r)=>{x.fillStyle='#f4f2ec';x.fillRect(0,0,W,H);for(let i=0;i<26;i++){const px=i*W/26;x.strokeStyle='rgba(150,148,140,0.3)';x.lineWidth=1;x.beginPath();x.moveTo(px,0);x.lineTo(px+W*0.02,H);x.stroke();y.strokeStyle='rgba(40,40,40,0.6)';y.beginPath();y.moveTo(px,0);y.lineTo(px+W*0.02,H);y.stroke()}scallops41(x,y,W,H*0.5,r,'rgba(150,150,140,0.18)',600,8)},{ns:3});
  for(const z of [-1,1]){const wg=new THREE.Group();wg.position.set(0.05,0.42,z*0.2);const wm=new THREE.Mesh(blobGeo(-0.58,0.3,[[0,0.02],[0.25,0.06],[0.6,0.07],[0.9,0.05],[1,0.02]],[[0,0.04],[0.25,0.14],[0.6,0.17],[0.9,0.13],[1,0.04]],[[0,0.03],[0.4,0],[1,-0.01]],18,12,2.2),wgM);wm.position.set(-0.08,-0.02,z*0.1);wm.rotation.x=z*-1.15;wg.add(wm);g.add(wg);wings.push(wg)}
  const legs=[];for(const z of [-1,1]){const l=new THREE.Group();l.position.set(0,0.12,z*0.1);const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.014,0.14,6),bk);sh.position.y=-0.07;l.add(sh);
    const ws=new THREE.Shape();ws.moveTo(0,0);ws.lineTo(0.11,-0.05);ws.quadraticCurveTo(0.13,0,0.11,0.05);ws.closePath();const wf=new THREE.Mesh(new THREE.ShapeGeometry(ws),bk);wf.rotation.x=-Math.PI/2;wf.position.y=-0.14;l.add(wf);g.add(l);legs.push(l)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});addFur41(body,{len:0.008,dens:160,R:16,comb:[-0.6,-0.2,0]});g.userData={neck,head,wings,legs,body};return g};
// ---- cats: tabby, black, ginger, grey or tuxedo; slit-pupil eyes, pink inner ears, whiskers; fur shells ----
const CATC41=[{k:'tabby',belly:'#cfc3aa',coat:'#7c6c56',back:'#5e5242',str:'#2a241c',iris:'#b8c040'},{k:'black',belly:'#262321',coat:'#1d1b1a',back:'#151413',iris:'#d8b02a'},{k:'ginger',belly:'#ecd4aa',coat:'#c87a30',back:'#a85c1c',str:'#86410f',iris:'#c89a2a'},
  {k:'grey',belly:'#b2b2b4',coat:'#87878b',back:'#6e6e72',str:'#545458',iris:'#a8c048'},{k:'tux',belly:'#f2efe8',coat:'#1d1b1a',back:'#151413',iris:'#90b83a',tux:1}];
function catStripes41(C,head){return (x,W,H,r)=>{if(C.tux&&!head){radial41(x,W*0.95,H*0.85,W*0.2,H*0.45,'#f2efe8')}if(C.tux&&head){x.fillStyle='#f2efe8';x.beginPath();x.moveTo(W*0.55,H);x.quadraticCurveTo(W*0.7,H*0.45,W,H*0.5);x.lineTo(W,H);x.fill()}
  if(!C.str)return;x.strokeStyle=C.str;if(!head){for(let i=0;i<16;i++){const px=W*(0.04+i*0.06)+r()*6;x.lineWidth=5+r()*5;x.globalAlpha=0.7;x.beginPath();x.moveTo(px,0);x.bezierCurveTo(px+8*(r()-0.5),H*0.2,px+10*(r()-0.5),H*0.4,px+6*(r()-0.5),H*0.58);x.stroke()}x.lineWidth=10;x.beginPath();x.moveTo(0,H*0.02);x.lineTo(W,H*0.02);x.stroke();x.globalAlpha=1}
  else{x.lineWidth=3;x.globalAlpha=0.75;for(const dx of [-0.07,0,0.07]){x.beginPath();x.moveTo(W*(0.35+dx),0);x.lineTo(W*(0.42+dx*0.6),H*0.3);x.stroke()}x.beginPath();x.moveTo(W*0.5,H*0.42);x.quadraticCurveTo(W*0.4,H*0.5,W*0.25,H*0.48);x.stroke();x.globalAlpha=1;radial41(x,W*0.9,H*0.75,W*0.12,H*0.25,C.belly,0.8)}}}
function catEyeMat41(C){return vmat('catEye:'+C.k,()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,C.iris);g.addColorStop(0.75,C.iris);g.addColorStop(0.95,'#3a3418');g.addColorStop(1,'#1a160a');x.fillStyle=g;x.fillRect(0,0,64,64);
  for(let i=0;i<40;i++){const a=i/40*TAU;x.strokeStyle='rgba(60,50,10,0.25)';x.beginPath();x.moveTo(32+Math.cos(a)*8,32+Math.sin(a)*8);x.lineTo(32+Math.cos(a)*28,32+Math.sin(a)*28);x.stroke()}x.fillStyle='#050505';x.beginPath();x.ellipse(32,32,4.5,22,0,0,TAU);x.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshPhysicalMaterial({map:t,roughness:0.08,clearcoat:1,clearcoatRoughness:0.02})})}
makeCatMesh=function(){const C=CATC41[Math.floor(Math.random()*CATC41.length)];const g=new THREE.Group(),body=new THREE.Group();g.add(body);
  const fm=coatMat41('cat:'+C.k,C.belly,C.coat,C.back,{pat:catStripes41(C,false),b0:C.tux?0.42:0.25}),hm=coatMat41('catH:'+C.k,C.belly,C.coat,C.back,{pat:catStripes41(C,true),b0:0.2});
  const legM=vmat('catLeg:'+C.k,()=>new THREE.MeshStandardMaterial({color:new THREE.Color(C.coat),roughness:0.95})),pawM=vmat('catPaw:'+C.k,()=>new THREE.MeshStandardMaterial({color:new THREE.Color(C.tux?'#f2efe8':C.coat),roughness:0.95}));
  const torso=new THREE.Mesh(blobGeo(-0.2,0.2,[[0,0.03],[0.12,0.062],[0.45,0.072],[0.75,0.068],[0.92,0.058],[1,0.034]],[[0,0.035],[0.12,0.068],[0.45,0.078],[0.75,0.079],[0.9,0.074],[1,0.04]],[[0,0.235],[0.5,0.215],[1,0.24]],22,16,2.2),fm);body.add(torso);
  const hd=new THREE.Group();hd.position.set(0.2,0.31,0);body.add(hd);
  const skull=new THREE.Mesh(blobGeo(-0.055,0.068,[[0,0.042],[0.35,0.054],[0.7,0.046],[0.88,0.03],[1,0.014]],[[0,0.043],[0.35,0.049],[0.7,0.04],[0.88,0.028],[1,0.012]],[[0,0.004],[0.6,-0.004],[1,-0.016]],14,14,2.1),hm);hd.add(skull);
  const pink=mat(0xd88a8a,{roughness:0.6});hd.add(ell(0.007,0.005,0.008,pink,0.068,-0.006,0,8));
  for(const z of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.0115,12,8,0,TAU,0,Math.PI*0.42),catEyeMat41(C));const p=e.geometry.attributes.position,uv=e.geometry.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/0.023+0.5,p.getZ(i)/0.023+0.5);
      e.rotation.set(0,0,-Math.PI/2);e.rotation.order='YXZ';e.rotation.y=-z*0.42;e.position.set(0.042,0.012,z*0.026);hd.add(e);
    const ear=new THREE.Group();ear.position.set(-0.006,0.04,z*0.03);ear.rotation.set(z*0.3,z*-0.35,0.12,'YXZ');hd.add(ear);const es=new THREE.Shape();es.moveTo(-0.022,0);es.quadraticCurveTo(-0.012,0.03,0.002,0.05);es.quadraticCurveTo(0.012,0.02,0.02,0);es.closePath();
    const eo=new THREE.Mesh(new THREE.ExtrudeGeometry(es,{depth:0.004,bevelEnabled:false}),legM);eo.position.z=-0.002;ear.add(eo);const ei=new THREE.Mesh(new THREE.ShapeGeometry(es),pink);ei.scale.setScalar(0.72);ei.position.set(0.001,0.004,0.0025);ear.add(ei);
    const wp=[];for(let k=0;k<4;k++){const a0=-0.25+k*0.17;wp.push(0.058,-0.01,z*0.014,0.058+0.06*Math.cos(a0)*0.4,-0.01+0.05*Math.sin(a0)*0.6,z*(0.014+0.07))}const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wp,3));
    hd.add(new THREE.LineSegments(wg,vmat('whisk',()=>new THREE.LineBasicMaterial({color:0xf2f0ea,transparent:true,opacity:0.75}))))}
  const legs=[];for(const [x,z] of [[0.13,-0.045],[0.13,0.045],[-0.13,-0.045],[-0.13,0.045]]){const p=new THREE.Group();p.position.set(x,0.2,z);const u=new THREE.Mesh(new THREE.CylinderGeometry(x<0?0.026:0.02,0.016,0.11,8),legM);u.position.y=-0.055;p.add(u);
    const l=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.013,0.09,8),C.tux?pawM:legM);l.position.y=-0.145;p.add(l);p.add(ell(0.02,0.011,0.017,pawM,0.008,-0.19,0,8));body.add(p);legs.push(p)}
  const tail=new THREE.Mesh(taperTube41([[-0.17,0.24,0],[-0.27,0.27,0],[-0.33,0.38,0.02],[-0.33,0.48,0.05],[-0.29,0.53,0.06]],t=>0.02-0.007*t,20,8),fm);body.add(tail);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  for(const m of [torso,skull,tail])addFur41(m,{len:m===tail?0.018:0.012,dens:420,R:13,comb:m===tail?[-0.2,0,0]:[-0.5,-0.5,0]});
  g.userData={body,legs,hd};return g};
// the driving squirrels get fur too
{const _ms=makeSquirrel41;makeSquirrel41=function(S,cap){const g=_ms(S,cap);const L=[];g.traverse(o=>{if(o.isMesh&&o.material&&/^sq(Fur|FurD|Belly)$/.test(o.material.name||o.material.userData.sqk||''))L.push(o)});
  for(const o of L)addFur41(o,{len:o.parent===g.userData.sq.tail?0.02:0.008,dens:500,R:11,layers:10,comb:[-0.4,-0.4,0]});return g}}

// ================= v41: Indianpasset and Skejtarberget =================
// Skarpövägen (x694 y-405) runs through a cut in the granite: a tall steep wall on the east side that is the end of
// Skejtarberget, a lower rib between the road and the water on the west, a guardrail where the road bends round the rock.
// Rocks are meshes of their own: a top surface sampled from a height function over the footprint, and craggy wall ribbons
// along the edges that face the road or the water; the soft edges blend into the terrain. Physics comes from the same function.
const ROCKS41=[];
function polyBB41(P){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let k=0;k<P.length;k+=2){x0=Math.min(x0,P[k]);x1=Math.max(x1,P[k]);y0=Math.min(y0,P[k+1]);y1=Math.max(y1,P[k+1])}return {x0,x1,y0,y1}}
function edgeDist41(P,H,x,y,want){let d=1e9;const n=P.length/2;for(let i=0;i<n;i++){if(!!H[i]!==want)continue;const j=(i+1)%n;d=Math.min(d,segDist(x,y,P[2*i],P[2*i+1],P[2*j],P[2*j+1])[0])}return d}
function nearestOnPoly41(P,x,y){let best=null,bd=1e9;const n=P.length/2;for(let i=0;i<n;i++){const j=(i+1)%n,ax=P[2*i],ay=P[2*i+1],bx2=P[2*j],by=P[2*j+1],dx=bx2-ax,dy=by-ay,L2=dx*dx+dy*dy;const t=L2?clamp(((x-ax)*dx+(y-ay)*dy)/L2,0,1):0;const qx=ax+dx*t,qy=ay+dy*t,d=Math.hypot(x-qx,y-qy);if(d<bd){bd=d;best=[qx,qy]}}return best}
function bLoc41(B,x,y){const dx=x-B.x,dy=y-B.y;return [dx*B.U[0]+dy*B.U[1],dx*B.V[0]+dy*B.V[1]]}
function bW41(B,u,v){return [B.x+u*B.U[0]+v*B.V[0],B.y+u*B.U[1]+v*B.V[1]]}
function rockRaw41(R,x,y){const g=groundAt(x,y);const ds=R.allHard?1e9:edgeDist41(R.P,R.H,x,y,false);const k=sstep(0,R.soft,ds);const p=R.plat(x,y)+R.rough*(nt(x*0.33+R.seed,y*0.33)-0.5)+R.rough*0.5*(nt(x*1.1,y*1.1+R.seed)-0.5);return g-0.15+(Math.max(p,g)-g+0.15)*k}
function rockTop41(R,x,y){let h=rockRaw41(R,x,y);for(const B of R.bunk){if(Math.abs(x-B.cx)>13||Math.abs(y-B.cy)>13)continue;const d=bunkFootD42(B,x,y);if(d<3.2)h+=(B.T-h)*(1-sstep(0.5,3.2,d))}if(R.pits)for(const Q of R.pits)h=pitH42(Q,x,y,h);return h}
// v42: distance from a bunker's concrete (the room block and the stair trench), in metres; 0 inside it
function bunkFootD42(B,x,y){const [u,v]=bLoc41(B,x,y);const r=(u0,u1,v0,v1)=>Math.hypot(Math.max(u0-u,0,u-u1),Math.max(v0-v,0,v-v1));return Math.min(r(-0.35,6.85,-2.55,2.55),r(-5.3,-0.35,-0.84,0.84))}
// the cut in the rock round a bunker (a hand's width outside its concrete), and the concrete lip that covers the cut's ragged edge
function bunkHoleL42(u,v,m){return (u>-0.45-m&&u<6.95+m&&Math.abs(v)<2.65+m)||(u>-5.4-m&&u<-0.35&&Math.abs(v)<0.94+m)}
// round gun pits: a flat grassy floor a little below the rock, a raised rim
function pitH42(Q,x,y,h){if(Q.hc==null)return h;const d=Math.hypot(x-Q.x,y-Q.y);if(d>Q.r+2.2)return h;const inner=1-sstep(Q.r-0.5,Q.r+0.3,d);return h*(1-inner)+(Q.hc-0.32)*inner+0.42*Math.exp(-(((d-Q.r-0.35)/0.6)**2))}
function makeRock41(o){const R=Object.assign({bunk:[],rough:0.5,soft:12,seed:o.seed||1},o);R.allHard=R.H.every(Boolean);R.bb=polyBB41(R.P);ROCKS41.push(R);return R}
function rockMatV41(){return vmat('rockV41',()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.9,vertexColors:true,side:THREE.DoubleSide});
  // v42: the 4 m photo tile repeated in plain sight as diagonal stripes; a second sample, larger and turned, breaks it up
  m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#ifdef USE_MAP\n vec2 uvB42=mat2(0.8,-0.6,0.6,0.8)*vMapUv*0.37+vec2(0.31,0.17);vec4 tA42=texture2D(map,vMapUv),tB42=texture2D(map,uvB42);float w42=smoothstep(0.25,0.75,texture2D(map,vMapUv*0.11+0.5).g);diffuseColor*=mix(tA42,tB42,0.35+0.3*w42);\n#endif')};m.customProgramCacheKey=()=>'rockV42';new THREE.TextureLoader().load('nature/rock.jpg',t=>{t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;m.map=t;m.needsUpdate=true},undefined,()=>{});return m})}
function buildRock41(R){const st=0.8,bb=R.bb,ox=bb.x0-st,oy=bb.y0-st,nx=Math.ceil((bb.x1-bb.x0)/st)+3,ny=Math.ceil((bb.y1-bb.y0)/st)+3;const id=new Int32Array(nx*ny).fill(-1),ins=new Uint8Array(nx*ny);const pos=[],uv=[],col=[],ix=[];
  const shade=(x,y,h,wall,f)=>{let c=0.62+0.22*nt(x*0.08+R.seed,y*0.08)+0.12*(nt(x*0.9,y*0.9)-0.5);if(!wall){const l=nt(x*0.3+7,y*0.3+R.seed);if(l>0.6)return [c*0.82,c*0.9,c*0.72]}else{const s=sstep(0.58,0.72,nt(x*0.7+y*0.7+R.seed,h*0.06));c*=1-0.38*s;if(f<0.12)return [c*0.7,c*0.78,c*0.6]}return [c,c*0.99,c*0.96]};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=ox+i*st,y=oy+j*st;const inside=pipF(R.P,x,y);let px=x,py=y;
    if(!inside){if(polyDistF(R.P,x,y)>st*1.5)continue;const q=nearestOnPoly41(R.P,x,y);px=q[0];py=q[1]}else if(polyDistF(R.P,x,y)>st){px+=(nt(x*0.9,y*0.9+5)-0.5)*0.35;py+=(nt(x*0.9+9,y*0.9)-0.5)*0.35}
    const k=j*nx+i;ins[k]=inside?1:0;id[k]=pos.length/3;const h=rockTop41(R,px,py);pos.push(px,h,py);uv.push(px/4,py/4);col.push(...shade(px,py,h,false,1))}
  const inHole=(x,y)=>R.bunk.some(B=>{const l=bLoc41(B,x,y);return bunkHoleL42(l[0],l[1],0)})||(R.trench&&trenchHole42(R.trench,x,y));
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=id[j*nx+i],b=id[j*nx+i+1],c=id[(j+1)*nx+i],d=id[(j+1)*nx+i+1];if(a<0||b<0||c<0||d<0)continue;
    if(!(ins[j*nx+i]||ins[j*nx+i+1]||ins[(j+1)*nx+i]||ins[(j+1)*nx+i+1]))continue;if(inHole(ox+(i+0.5)*st,oy+(j+0.5)*st))continue;ix.push(a,c,b,b,c,d)}
  const nTop42=ix.length;
  // the walls: ribbons along each run of hard edges, the foot pushed out and the face broken into blocky facets
  const n=R.P.length/2;const runs=[];if(R.allHard){const r=[];for(let i=0;i<=n;i++)r.push(i%n);runs.push(r)}else{let s0=R.H.findIndex(h=>!h);for(let c=1;c<=n;c++){const i=(s0+c)%n;if(R.H[i]){const r=[i,(i+1)%n];let c2=c+1;while(c2<=n&&R.H[(s0+c2)%n]){r.push((s0+c2+1)%n);c2++}runs.push(r);c=c2}}}
  for(const run of runs){const pts=[];for(let q=0;q<run.length-1;q++){const ax=R.P[2*run[q]],ay=R.P[2*run[q]+1],bx2=R.P[2*run[q+1]],by=R.P[2*run[q+1]+1];const L=Math.hypot(bx2-ax,by-ay),m=Math.max(1,Math.ceil(L/0.6));for(let k=0;k<m;k++)pts.push([ax+(bx2-ax)*k/m,ay+(by-ay)*k/m])}
    const last=run[run.length-1];pts.push([R.P[2*last],R.P[2*last+1]]);const NR=9,base=pos.length/3;let s=0;
    for(let i=0;i<pts.length;i++){const p=pts[i],pa=pts[Math.max(0,i-1)],pb=pts[Math.min(pts.length-1,i+1)];if(i)s+=Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1]);let tx=pb[0]-pa[0],ty=pb[1]-pa[1];const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;let nx2=ty,ny2=-tx;if(pipF(R.P,p[0]+nx2*0.4,p[1]+ny2*0.4)){nx2=-nx2;ny2=-ny2}
      const ht=rockTop41(R,p[0]-nx2*0.05,p[1]-ny2*0.05)+0.02;let hb=groundAt(p[0]+nx2*1.2,p[1]+ny2*1.2)-0.6;if(ht-hb<0.4)hb=ht-0.4;
      for(let k=0;k<=NR;k++){const f=k/NR,h=hb+(ht-hb)*f;const c1=nt(s*0.21+R.seed,h*0.28),c2=nt(s*0.85,h*0.75+7);const cq=Math.round(c1*4)/4;
        const big=(nt(s*0.085+R.seed*7,h*0.09+R.seed)-0.5)*2,lean=(nt(s*0.05+R.seed*3,4.5)-0.5)*2,fis=sstep(0.72,0.86,nt(s*1.3+R.seed,h*0.12+9));
        let out=(1-f)*(ht-hb)*0.06+((cq-0.5)*0.9+(c2-0.5)*0.28+0.12*((h/2.3)%1))*sstep(0,0.14,1-f)+(big*0.8-0.2+lean*0.55*(1-f)-fis*0.4)*sstep(0,0.22,1-f)*Math.min(1,(ht-hb)/2.5);out=Math.max(out,-0.75*(1-f));
        pos.push(p[0]+nx2*out,h,p[1]+ny2*out);uv.push(s/4,h/4);col.push(...shade(p[0]+s,p[1],h,true,f))}}
    for(let i=0;i<pts.length-1;i++)for(let k=0;k<NR;k++){const a=base+i*(NR+1)+k,b=a+1,c=a+NR+1,d=c+1;ix.push(a,b,c,b,d,c)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();
  // v42: the top takes shadows but does not cast them (casting onto itself striped it); the walls cast
  const gT=new THREE.BufferGeometry(),gW=new THREE.BufferGeometry();for(const k of ['position','uv','color','normal']){gT.setAttribute(k,g.getAttribute(k));gW.setAttribute(k,g.getAttribute(k))}gT.setIndex(ix.slice(0,nTop42));gW.setIndex(ix.slice(nTop42));
  const m=new THREE.Mesh(gT,rockMatV41());m.castShadow=false;m.receiveShadow=true;const w=new THREE.Mesh(gW,rockMatV41());w.castShadow=true;w.receiveShadow=true;m.add(w);R.mesh=m;return m}
// physics: the rock is solid; bunkers have their own floors
{const _sa=surfAt;surfAt=function(x,y,curH){const h=_sa(x,y,curH);for(const R of ROCKS41){const b=R.bb;if(x<b.x0||x>b.x1||y<b.y0||y>b.y1)continue;
    for(const B of R.bunk){const s=bunkSurf41(B,x,y,curH);if(s!=null)return s}if(R.trench&&R.trench.ok){const t=trenchSurf42(R.trench,x,y);if(t!=null)return t}if(pipF(R.P,x,y))return Math.max(h,rockTop41(R,x,y))}
  for(const B of BUNKS41)if(!B.R){const s=bunkSurf41(B,x,y,curH);if(s!=null)return Math.max(s,B.free?h:s)}return h}}
{const _ss=solidSkipRoots;solidSkipRoots=function(){const s=_ss();for(const R of ROCKS41)if(R.mesh)s.add(R.mesh);for(const B of BUNKS41)if(B.g)s.add(B.g);return s}}
// trees: on the rock they stand on its top, thinned out; none in the bunker yards or on the walls
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);if(!ROCKS41.length&&!BUNKS41.length)return out;const x0=ci*TS,y0=cj*TS;
  return out.filter(t=>{for(const B of BUNKS41)if(Math.abs(t.x-B.cx)<14&&Math.abs(t.y-B.cy)<14&&(B.R?bunkFootD42(B,t.x,t.y)<2.2:Math.hypot(t.x-B.cx,t.y-B.cy)<B.pad+2))return false;for(const R of ROCKS41){const b=R.bb;if(t.x<b.x0-3||t.x>b.x1+3||t.y<b.y0-3||t.y>b.y1+3)continue;
      const d=polyDistF(R.P,t.x,t.y),inside=pipF(R.P,t.x,t.y);if(!inside){if(d<(t.sp===6?4.5:2.5))return false;continue}if(t.sp===6)return false;if(edgeDist41(R.P,R.H,t.x,t.y,true)<3)return false;if(hash2(Math.floor(t.x*3),Math.floor(t.y*3),41)<(R===SKJ41?0.8:0.4))return false;t.h=rockTop41(R,t.x,t.y)-0.1}return true})}}
// ---- bunkers: a concrete block standing 0.8 m out of the rock with firing slits, the room 2.2 m down, a stair trench to its steel door ----
const BUNKS41=[];
function concMat41(){return vmat('conc41',()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#8e8b84';x.fillRect(0,0,256,256);const r=mulberry32(77);
  for(let i=0;i<3000;i++){const v=110+r()*60|0;x.fillStyle=`rgba(${v},${v-2},${v-6},0.25)`;x.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}for(let k=0;k<8;k++){x.fillStyle='rgba(60,58,54,0.18)';x.fillRect(0,k*32,256,1.5)}
  for(let i=0;i<40;i++){const px=r()*256;const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'rgba(40,38,34,0.25)');g.addColorStop(1,'rgba(40,38,34,0)');x.fillStyle=g;x.fillRect(px,0,2+r()*5,60+r()*180)}
  for(let i=0;i<40;i++){x.fillStyle=`rgba(${70+r()*30|0},${90+r()*30|0},${50},0.22)`;x.beginPath();x.arc(r()*256,200+r()*56,3+r()*10,0,TAU);x.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;return new THREE.MeshStandardMaterial({map:t,roughness:0.95})})}
function cbox41(g,w,h,d,x,y,z,m){const b=texBox(w,h,d,m||concMat41(),x,y,z,1/2.5,1/2.5);b.castShadow=true;b.receiveShadow=true;g.add(b);return b}
// graffiti tags: bubble letters with outlines and drop shadows, a few drips, a heart
const TAGW41=['LAZY','SKATE','B.P.','94','KAOS','SKEJT','PUNX','VAXÖ','N.W.','ÖSTER','R.I.P','HALFPIPE','LASSE','BANDIT'];
function tagTex41(seed,w,h){const c=document.createElement('canvas');c.width=w||512;c.height=h||256;const x=c.getContext('2d');const r=mulberry32(seed);const cols=['#e8342a','#2a7ae8','#f2d41a','#36c24a','#f27ac8','#f28a1a','#ffffff','#9a4ae8'];
  const n=1+Math.floor(r()*3);for(let k=0;k<n;k++){const word=TAGW41[Math.floor(r()*TAGW41.length)];const fs=50+r()*60;x.save();x.translate(30+r()*(c.width-260),fs+10+r()*(c.height-fs-40));x.rotate((r()-0.5)*0.35);x.font=`900 ${fs}px Impact,"Arial Black",sans-serif`;
    const fc=cols[Math.floor(r()*cols.length)],oc=r()<0.5?'#111':cols[Math.floor(r()*cols.length)];x.lineJoin='round';x.lineWidth=fs*0.16;x.strokeStyle='rgba(0,0,0,0.5)';x.strokeText(word,5,5);x.strokeStyle=oc;x.strokeText(word,0,0);x.fillStyle=fc;x.fillText(word,0,0);
    x.lineWidth=2;x.strokeStyle='rgba(255,255,255,0.6)';x.strokeText(word,-2,-2);for(let d=0;d<5;d++){const px=r()*fs*word.length*0.5;x.fillStyle=fc;x.fillRect(px,fs*0.1,2.5,10+r()*30)}x.restore()}
  if(r()<0.5){x.strokeStyle=cols[Math.floor(r()*cols.length)];x.lineWidth=6;x.beginPath();const hx=c.width*0.8,hy=c.height*0.3;x.moveTo(hx,hy+30);x.bezierCurveTo(hx-40,hy,hx-25,hy-30,hx,hy-8);x.bezierCurveTo(hx+25,hy-30,hx+40,hy,hx,hy+30);x.stroke()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
function tagPlane41(g,seed,w,h,x,y,z,ry){const m=new THREE.MeshStandardMaterial({map:tagTex41(seed),transparent:true,alphaTest:0.05,roughness:0.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.y=ry;g.add(p);return p}
function makeBunk41(o){const U=[Math.cos(o.a),Math.sin(o.a)],V=[-U[1],U[0]];const B=Object.assign({U,V,room:[0,6.5,-2.2,2.2],hole:[-6.0,7.6,-3.3,3.3],pad:7,depth:2.2,cans:true},o);
  const c=bW41(B,0.7,0);B.cx=c[0];B.cy=c[1];if(B.R)B.R.bunk.push(B);B.T=o.T||0;B.F=B.T-B.depth;B.init=()=>{B.T=B.R?rockRaw41(B.R,B.cx,B.cy):o.T;B.F=B.T-B.depth};BUNKS41.push(B);return B}
// heights inside a bunker's yard; null outside it
function bunkSurf41(B,x,y,curH){const [u,v]=bLoc41(B,x,y);if(u<B.hole[0]-0.6||u>B.hole[1]+0.6||v<B.hole[2]-0.6||v>B.hole[3]+0.6)return null;const T=B.T,F=B.F;
  if(u>-5.25&&u<-0.35&&Math.abs(v)<0.62)return F+(T-F)*clamp((-1.2-u)/4.0,0,1);           // stairs (a landing at the bottom)
  if(u>=-0.35&&u<0.05&&Math.abs(v)<0.5)return F;                                              // the doorway
  if(u>=0&&u<=6.5&&Math.abs(v)<=2.2){if(curH!=null&&curH<T+0.2)return u>5.4&&Math.abs(v)<1.8?F+0.9:F;return T+0.8}  // the room, or its roof
  if(u>-0.35&&u<6.85&&Math.abs(v)<2.55)return T+0.8;                                           // walls
  if(u>-5.3&&u<-0.35&&Math.abs(v)<0.85)return T+0.35;                                          // stair parapets
  if(bunkHoleL42(u,v,0.7))return T+0.1;                                                         // the concrete lip
  return null}
function buildBunk41(B){const g=new THREE.Group();g.position.set(B.x,0,B.y);g.rotation.y=-Math.atan2(B.U[1],B.U[0]);const T=B.T,F=B.F,top=T+0.8,H=top-F;const cm=concMat41();
  cbox41(g,7.2,0.3,5.1,3.25,F-0.15,0);
  // back wall with the door, front wall with the slit, the two sides, the roof slab
  cbox41(g,0.35,H,2.05,-0.175,F+H/2,-1.525);cbox41(g,0.35,H,2.05,-0.175,F+H/2,1.525);cbox41(g,0.35,H-2.0,1.0,-0.175,F+2.0+(H-2.0)/2,0);
  cbox41(g,0.35,2.15,4.4,6.675,F+1.075,0);cbox41(g,0.35,H-2.45,4.4,6.675,F+2.45+(H-2.45)/2,0);for(const s of [-1,1])cbox41(g,0.35,0.3,0.6,6.675,F+2.3,s*1.9);
  for(const s of [-1,1])cbox41(g,7.2,H,0.35,3.25,F+H/2,s*2.375);
  cbox41(g,7.5,0.45,5.4,3.25,top+0.05,0);cbox41(g,7.3,0.12,5.2,3.25,top+0.32,0);
  cbox41(g,1.1,0.9,3.6,5.95,F+0.45,0);
  // the stair trench: steps, parapets, a landing
  for(let k=0;k<11;k++){const u0=-1.2-k*0.3636;cbox41(g,0.3636+0.02,0.2*(k+1)+0.1,1.24,u0-0.1818,F-0.1+(0.2*(k+1)+0.1)/2,0)}cbox41(g,0.85,0.1,1.24,-0.775,F-0.05,0);
  for(const s of [-1,1])cbox41(g,4.95,T+0.35-(F-0.1),0.22,-2.825,(T+0.35+F-0.1)/2,s*0.73);
  // a narrow weathered concrete lip where the rock was cut for it (v42: was a wide flat apron)
  for(const [u0,u1,v0,v1] of [[-1.05,7.55,2.55,3.35],[-1.05,7.55,-3.35,-2.55],[6.85,7.55,-2.55,2.55],[-1.05,-0.35,0.84,2.55],[-1.05,-0.35,-2.55,-0.84],[-6.1,-1.05,0.84,1.64],[-6.1,-1.05,-1.64,-0.84],[-6.1,-5.3,-0.84,0.84]])cbox41(g,u1-u0,0.3,v1-v0,(u0+u1)/2,T-0.05,(v0+v1)/2);
  // the steel door, left ajar, rusty
  const rust=vmat('rust41',()=>new THREE.MeshStandardMaterial({color:0x6a3a22,roughness:0.8,metalness:0.4}));const dp=new THREE.Group();dp.position.set(0.02,F,-0.5);dp.rotation.y=-1.2;g.add(dp);const door=bx(0.06,2.0,1.0,rust,0,1.0,0.5);dp.add(door);
  // a caged bulb, graffiti on the walls inside and out, rubble, an old mattress, a bench
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),new THREE.MeshStandardMaterial({color:0xfff2c0,emissive:0xffd890,emissiveIntensity:1.6}));bulb.position.set(3.2,F+2.5,0);g.add(bulb);
  const sd=B.seed||1;tagPlane41(g,sd*11+1,3.6,1.8,3.0,F+1.3,-2.19,0);tagPlane41(g,sd*11+2,3.2,1.6,3.4,F+1.25,2.19,Math.PI);tagPlane41(g,sd*11+3,2.0,1.0,0.01,F+1.2,1.4,Math.PI/2);
  tagPlane41(g,sd*11+4,3.0,0.7,3.25,T+0.4,2.56,0);tagPlane41(g,sd*11+5,3.0,0.7,3.25,T+0.4,-2.56,Math.PI);tagPlane41(g,sd*11+6,1.8,1.2,-2.8,(T+F)/2+0.2,0.61,0);
  const rb=vmat('rubble41',()=>new THREE.MeshStandardMaterial({color:0x6e6a62,roughness:1}));const rx=mulberry32(sd*97);for(let i=0;i<18;i++){const s=0.08+rx()*0.18;const r2=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),rb);r2.position.set(0.6+rx()*1.6,F+s*0.6,-2.0+rx()*1.2);r2.rotation.set(rx()*3,rx()*3,rx()*3);g.add(r2)}
  g.add(bx(1.9,0.14,0.85,vmat('matt41',()=>new THREE.MeshStandardMaterial({color:0x8a7a5a,roughness:1})),2.6,F+0.07,1.55));g.add(bx(1.6,0.06,0.4,BM.planks?BM.planks():cm,4.2,F+0.45,-1.95));for(const u of [3.6,4.8])g.add(bx(0.08,0.45,0.35,cm,u,F+0.22,-1.95));
  // the spray cans: a crate full of them in the corner
  if(B.cans){const cr=bx(0.6,0.4,0.45,vmat('sqCrate',()=>new THREE.MeshStandardMaterial({color:0x8a6a40,roughness:0.85})),5.0,F+0.2,1.6);g.add(cr);const cols=[0xe8342a,0x2a7ae8,0xf2d41a,0x36c24a,0xf27ac8,0x141414,0xf4f4f0];
    for(let i=0;i<7;i++){const cn=makeSprayMesh41(cols[i]);cn.position.set(4.8+(i%4)*0.13,F+0.4,1.5+Math.floor(i/4)*0.14);g.add(cn)}const p=bW41(B,5.0,1.6);B.poi={kind:'spray41',name:'',x:p[0],y:p[1],r:1.6,B};POIS.push(B.poi)}
  g.traverse(o=>{if(o.isMesh){o.receiveShadow=true}});B.g=g;scene.add(g);return g}
// the road guardrail where Skarpövägen bends round the rock
function guardrail41(pts){const g=new THREE.Group();const st=vmat('grail41',()=>new THREE.MeshStandardMaterial({color:0xb8bcc0,roughness:0.35,metalness:0.7}));let s=0;
  for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx2,by]=pts[i+1];const L=Math.hypot(bx2-ax,by-ay),a=Math.atan2(by-ay,bx2-ax);const n=Math.ceil(L/2);for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n;const x0=ax+(bx2-ax)*t0,y0=ay+(by-ay)*t0,x1=ax+(bx2-ax)*t1,y1=ay+(by-ay)*t1;
      const h0=groundAt(x0,y0),h1=groundAt(x1,y1);const p=bx(0.1,0.85,0.06,st,x0,h0+0.32,y0);p.rotation.y=-a;g.add(p);const L2=Math.hypot(x1-x0,y1-y0,h1-h0);const rl=new THREE.Mesh(new THREE.BoxGeometry(L2+0.05,0.31,0.05),st);rl.position.set((x0+x1)/2,(h0+h1)/2+0.6,(y0+y1)/2);rl.rotation.order='YZX';rl.rotation.y=-a;rl.rotation.z=Math.atan2(h1-h0,Math.hypot(x1-x0,y1-y0));rl.castShadow=true;g.add(rl)}}
  scene.add(g);return g}
// v42 (Jonas): the top is not flat. A rounded, undulating granite whaleback whose shoulders roll off towards the cliffs,
// five round gun pits with grassy floors and raised rims, a long curved trench with graffiti on its walls, juniper bushes.
const SKJ41=makeRock41({name:'Skejtarberget',seed:3,soft:13,rough:0.55,
  P:[712.6,-348.4,711.6,-359.4,698.4,-399.5,698.6,-404,699.6,-409.3,701.2,-413,712,-419.05,724,-425.8,738,-427,758,-418,771,-396,770,-366,752,-347,728,-342],
  H:[1,1,1,1,1,1,1,0,0,0,0,0,0,0],plat:(x,y)=>{const r2=((x-733)/32)**2+((y+389)/36)**2;const und=1.5*(nt(x*0.075+3,y*0.075+9)-0.5)*2+0.7*(nt(x*0.17+11,y*0.17+2)-0.5)*2;
    const ed=edgeDist41(SKJ41.P,SKJ41.H,x,y,true),sh=(1-sstep(0,9,ed))**2;const top=12.8+3.2*Math.max(0,1-r2)+und-2.6*sh;return 3.6+(top-3.6)*sstep(-346,-371,y)}});
SKJ41.pits=[{x:719,y:-374,r:3.5},{x:728,y:-381,r:3.3},{x:715,y:-389,r:3.4},{x:735,y:-391,r:3.6},{x:731,y:-410,r:3.3}];
SKJ41.trench={ctl:[[766,-368],[762,-380],[756,-392],[747,-401],[739,-404]],hw:0.7,D:1.65};
// the lower rock on the other side of the pass (v43, Jonas): on the outside of the bend from x695 y-419 to x720 y-436, a cut face towards
// the road and granite sloping down from there to the water; the far edges slip under the water and the grass
const RIB41=makeRock41({name:'Indianpasset',seed:8,soft:6,rough:0.4,
  P:[692.2,-417.2,695.0,-421.4,702.2,-425.5,708.2,-428.8,714.2,-432.2,720.2,-435.6,724.0,-437.7,725.5,-443,719,-450.5,709,-455,699.5,-453.5,692.5,-447,687,-439,683.5,-431,682.5,-424,686,-418.5],
  H:[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0],plat:(x,y)=>{const e=edgeDist41(RIB41.P,RIB41.H,x,y,true);const road=3.7+1.3*clamp((x-695)/27,0,1);
    const t=road+2.3-0.3*e-0.006*e*e+0.5*(nt(x*0.11+2,y*0.11+11)-0.5)*2+0.25*(nt(x*0.33,y*0.33+5)-0.5)*2;return Math.max(t,groundAt(x,y)+0.32+0.2*nt(x*0.4+7,y*0.4))}});
const SKB41=[makeBunk41({R:SKJ41,x:723,y:-398,a:Math.atan2(-0.75,-0.66),seed:1}),makeBunk41({R:SKJ41,x:747,y:-381,a:Math.PI,seed:2})];
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{for(const R of ROCKS41){if(!R.mesh)scene.add(buildRock41(R))}for(const B of BUNKS41)if(!B.g)buildBunk41(B);
    guardrail41([[690.9,-397],[690.9,-404],[691.8,-410.5],[694.2,-416.2],[696.6,-419.9],[704,-424.4],[718,-432.3]]);}catch(e){console.error('rock41',e)}return r}}
{const _p=populate;populate=function(){const r=_p.apply(this,arguments);try{const rx=mulberry32(4242);for(const [B,u,v,a] of [[SKB41[0],-7.5,2.0,0.4],[SKB41[0],9.0,-3.5,2.0],[SKB41[1],-8.0,-2.5,1.1],[SKB41[0],2.4,-1.2,1.57]]){const p=bW41(B,u,v);const v2=makeVeh('skate',p[0],p[1],Math.atan2(B.U[1],B.U[0])+a,rx);VEH.push(v2);vAdd(v2)}}catch(e){console.error('skj skates',e)}return r}}
// ---- spray cans: hold F to spray; while spraying ↑↓ aim higher or lower and ←→ turn. Paint lands on walls, rock, roads, cars ----
ITEMS.spray={sv:'sprayburk',en:'spray can'};GRIP.spray={g:0.09,r:0.033};ARMP.spray=ARMP.beer;
const SPR41={col:0xe8342a,left:60,pitch:0.1,im:null,n:0,cap:24000,acc:0,hiss:null,c:new THREE.Color(),tg:[],tT:0,told:false};
const SPRC41=[[0xe8342a,'Röd','Red'],[0x2a7ae8,'Blå','Blue'],[0xf2d41a,'Gul','Yellow'],[0x36c24a,'Grön','Green'],[0xf27ac8,'Rosa','Pink'],[0x141414,'Svart','Black'],[0xf4f4f0,'Vit','White']];
function makeSprayMesh41(col){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.CylinderGeometry(0.033,0.033,0.17,16),new THREE.MeshStandardMaterial({color:col,roughness:0.3,metalness:0.3}));body.position.y=0.085;g.add(body);
  const lbl=new THREE.Mesh(new THREE.CylinderGeometry(0.0336,0.0336,0.06,16,1,true),vmat('sprLbl',()=>new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:0.5})));lbl.position.y=0.075;g.add(lbl);
  const sh=new THREE.Mesh(new THREE.SphereGeometry(0.033,14,8,0,TAU,0,Math.PI/2),vmat('sprTop',()=>new THREE.MeshStandardMaterial({color:0xc8ccd0,roughness:0.25,metalness:0.85})));sh.position.y=0.17;sh.scale.y=0.55;g.add(sh);
  const nz=new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.009,0.016,8),new THREE.MeshStandardMaterial({color:col,roughness:0.4}));nz.position.y=0.195;g.add(nz);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
{const _mi=makeItemMesh;makeItemMesh=function(k){if(k==='spray')return makeSprayMesh41(SPR41.col);return _mi.apply(this,arguments)}}
function sprayInit41(){if(SPR41.im)return;const m=new THREE.MeshStandardMaterial({roughness:0.75,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});const im=new THREE.InstancedMesh(new THREE.CircleGeometry(1,10),m,SPR41.cap);
  im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.setColorAt(0,SPR41.c.setHex(0xffffff));im.count=0;im.frustumCulled=false;im.receiveShadow=true;im.userData.noSolid=true;scene.add(im);SPR41.im=im}
const _sprR=new THREE.Raycaster(),_sq41=new THREE.Quaternion(),_sz41=new THREE.Vector3(0,0,1),_sm41=new THREE.Matrix4(),_ss41=new THREE.Vector3(),_so41=new THREE.Vector3(),_sd41=new THREE.Vector3();
function sprayDot41(p,n,r){const im=SPR41.im,i=SPR41.n%SPR41.cap;SPR41.n++;_sq41.setFromUnitVectors(_sz41,n);_ss41.set(r,r,r);_so41.copy(p).addScaledVector(n,0.005);_sm41.compose(_so41,_sq41,_ss41);im.setMatrixAt(i,_sm41);im.setColorAt(i,SPR41.c.setHex(SPR41.col));
  im.count=Math.min(SPR41.cap,SPR41.n);im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true}
function sprayTargets41(){const L=[];for(const R of ROCKS41)if(R.mesh)L.push(R.mesh);for(const B of BUNKS41)if(B.g&&Math.hypot(B.cx-P.x,B.cy-P.y)<40)L.push(B.g);
  solidIndex();const a=SOLID38.grid.get(Math.floor(P.x/40)*100003+Math.floor(P.y/40));if(a)for(const e of a){if(P.x>e.x0-5&&P.x<e.x1+5&&P.y>e.z0-5&&P.y<e.z1+5&&e.o.parent)L.push(e.o)}
  for(const v of vNear(P.x,P.y,8))if(v.mesh)L.push(v.mesh);if(typeof CH41!=='undefined'&&CH41.g)L.push(CH41.g);return L}
function sprHiss41(on){if(!AC)return;if(on&&!SPR41.hiss){const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=5200;f.Q.value=0.7;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();g.gain.setTargetAtTime(0.08,AC.currentTime,0.03);SPR41.hiss={s,g}}
  else if(!on&&SPR41.hiss){const h=SPR41.hiss;h.g.gain.setTargetAtTime(0,AC.currentTime,0.03);h.s.stop(AC.currentTime+0.25);SPR41.hiss=null}}
function updateSpray41(dt){const on=HELD.kind==='spray'&&P.mode==='foot'&&keys.use&&!menuOpen&&!!HELD.mesh&&SPR41.left>0;sprHiss41(on);if(!on){SPR41.acc=0;return}sprayInit41();
  SPR41.left-=dt;if(SPR41.left<=0){toast(tr('Tom','Empty'),tr('Sprayburken är tom. F kastar den.','The spray can is empty. F throws it.'));return}
  SPR41.acc+=dt*50;if((SPR41.tT-=dt)<0){SPR41.tg=sprayTargets41();SPR41.tT=0.3}
  const m=HELD.mesh.position,a=P.a,pc=Math.cos(SPR41.pitch),ps=Math.sin(SPR41.pitch);const o=new THREE.Vector3(m.x+Math.cos(a)*0.05,m.y+0.2,m.z+Math.sin(a)*0.05);
  while(SPR41.acc>1){SPR41.acc--;_sd41.set(Math.cos(a)*pc+(Math.random()-0.5)*0.045,ps+(Math.random()-0.5)*0.045,Math.sin(a)*pc+(Math.random()-0.5)*0.045).normalize();
    _sprR.set(o,_sd41);_sprR.far=3.2;let hp=null,hn=null,dist=3.2;const hits=SPR41.tg.length?_sprR.intersectObjects(SPR41.tg,true):[];
    for(const h of hits){const ob=h.object;if(ob.isInstancedMesh||ob.isLine||ob.isLineSegments||ob.isSprite||ob.userData.noSolid)continue;const mt=ob.material;if(mt&&mt.transparent&&!mt.alphaTest)continue;hp=h.point.clone();hn=h.face?h.face.normal.clone().transformDirection(ob.matrixWorld):new THREE.Vector3(0,1,0);dist=h.distance;break}
    for(let s=0.2;s<dist;s+=0.1){const px=o.x+_sd41.x*s,py=o.y+_sd41.y*s,pz=o.z+_sd41.z*s;const gh=surfAt(px,pz,py+0.3);if(py<=gh){hp=new THREE.Vector3(px,gh,pz);hn=new THREE.Vector3(0,1,0);dist=s;break}}
    if(!hp)continue;if(hn.dot(_sd41)>0)hn.negate();sprayDot41(hp,hn,0.022+0.018*dist+Math.random()*0.01)}}
{const _iu=itemUse;itemUse=function(){if(HELD.kind==='spray'&&P.mode==='foot'&&SPR41.left>0)return;return _iu.apply(this,arguments)}}
{const _ui=updateItems;updateItems=function(dt){_ui(dt);try{updateSpray41(dt)}catch(e){console.error('spray',e);SPR41.left=0}}}
{const _ip=itemPose;itemPose=function(k,dt){_ip(k,dt);if(k&&HELD.kind==='spray'&&P.mode==='foot'&&keys.use&&!menuOpen){const A=k.userData.arms[1];A.sh.rotation.z=1.25+SPR41.pitch*0.9;A.el.rotation.z=0.15;A.sh.rotation.x=0.08}}}
{const _st=step;step=function(dt){if(HELD.kind==='spray'&&P.mode==='foot'&&keys.use&&!menuOpen&&SPR41.left>0){const k={u:keys.up,d:keys.down,l:keys.left,r:keys.right};SPR41.pitch=clamp(SPR41.pitch+((k.u?1:0)-(k.d?1:0))*0.9*dt,-0.8,1.05);P.a+=((k.r?1:0)-(k.l?1:0))*0.9*dt;
    keys.up=keys.down=keys.left=keys.right=false;P.spd=0;try{return _st.apply(this,arguments)}finally{keys.up=k.u;keys.down=k.d;keys.left=k.l;keys.right=k.r}}return _st.apply(this,arguments)}}
function takeSpray41(c){SPR41.col=c[0];SPR41.left=60;SPR41.pitch=0.1;give('spray');closeMenu();for(let i=0;i<4;i++)setTimeout(()=>blip(2200+i*80,0.02),i*90);
  if(!SPR41.told){SPR41.told=true;setTimeout(()=>toast(tr('Sprayburk','Spray can'),tr('Skaka, skaka. Håll ner vänster musknapp och måla där pekaren är. (F sprayar rakt fram.)','Shake, shake. Hold the left mouse button and paint where the pointer is. (F sprays straight ahead.)'),'#ffd84a'),400)}
  else toast(tr('Sprayburk','Spray can'),tr(`${c[1]} sprayburk.`,`${c[2]} spray can.`),'#ffd84a')}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='spray41')return tr('Ta en sprayburk','Take a spray can');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='spray41')return _ip(p);
  openMenu({page:'LAZY-TEXT 666 · BUNKERN',title:tr('SPRAYBURKAR','SPRAY CANS'),lines:[{t:tr('En trälåda full med sprayburkar i alla färger. Någon har lämnat dem här, bredvid en madrass och en hög med skejtmagasin.','A wooden crate full of spray cans in every colour. Someone left them here, next to a mattress and a pile of skate magazines.')}],
    opts:SPRC41.map(c=>({t:tr(`Ta en ${c[1].toLowerCase()}`,`Take a ${c[2].toLowerCase()} one`),f:()=>takeSpray41(c)}))});return true}}

// ================= v41: the rock hill by the water (x167 y-294): granite, a concrete blockhouse and a coastal gun you can man; a small beach (x130 y-317) =================
const KH41={x:169,y:-297};
function hill41(){const i0=Math.floor((118-REG.x0)/CS),i1=Math.floor((216-REG.x0)/CS),j0=Math.floor((-340-REG.y0)/CS),j1=Math.floor((-262-REG.y0)/CS);const D=[];
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]===C_WATER)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;
    const dx=(x-KH41.x)/30,dy=(y-KH41.y)/(y<KH41.y?17:26);const e=Math.hypot(dx,dy)+(nt(x*0.08,y*0.08+3)-0.5)*0.25;if(e>1.05)continue;
    let add=10.5*(1-sstep(0.05,1.05,e))*(0.85+0.3*nt(x*0.12+5,y*0.12));add*=sstep(3,10,bldDist41(x,y));const eb=Math.hypot((x-130)/19,(y+317)/10);if(eb<1.3)add*=sstep(0.8,1.3,eb);D.push([k,add])}
  for(const [k,a] of D){HG[k]+=a;if(a>1.2&&COV[k]!==C_PAVED)COV[k]=C_ROCK}
  // a level top for the gun and the blockhouse
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]===C_WATER)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const r=Math.hypot(x-KH41.x,y-KH41.y);if(r>16)continue;const w=1-sstep(10,16,r);HG[k]+=(12.6+(nt(x*0.3,y*0.3)-0.5)*0.15-HG[k])*w}}
function beach41(){const i0=Math.floor((100-REG.x0)/CS),i1=Math.floor((160-REG.x0)/CS),j0=Math.floor((-335-REG.y0)/CS),j1=Math.floor((-300-REG.y0)/CS);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const e=Math.hypot((x-130)/19,(y+317)/9)+(nt(x*0.1,y*0.1)-0.5)*0.2;if(e>1)continue;
    if(COV[k]===C_WATER){HG[k]=Math.max(HG[k],-0.9-0.6*(1-e));continue}COV[k]=C_SAND;HG[k]=Math.min(HG[k],0.25+1.2*sstep(-326,-306,y))}}
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{hill41();beach41()}catch(e){console.error('hill41',e)}return r}}
// a blockhouse standing on the ground: room at ground level behind a steel door, a slit towards the water
function makeBlock41(o){const U=[Math.cos(o.a),Math.sin(o.a)],V=[-U[1],U[0]];const B=Object.assign({U,V,above:true,pad:6,hole:[-1,7,-3,3]},o);B.F=B.T=B.gmin=0;B.top=2.75;B.init=()=>{let gmax=-1e9,gmin=1e9;
  for(let u=-0.4;u<=7;u+=0.9)for(let v=-2.6;v<=2.6;v+=0.9){const p=bW41(B,u,v);const g=groundAt(p[0],p[1]);gmax=Math.max(gmax,g);gmin=Math.min(gmin,g)}B.F=gmax+0.1;B.T=B.F;B.gmin=gmin;B.top=B.F+2.75};const c=bW41(B,3.2,0);B.cx=c[0];B.cy=c[1];BUNKS41.push(B);return B}
{const _bs=bunkSurf41;bunkSurf41=function(B,x,y,curH){if(!B.above)return _bs(B,x,y,curH);const [u,v]=bLoc41(B,x,y);if(u<-1.6||u>7.4||v<-3.2||v>3.2)return null;const F=B.F,top=B.top;
  if(u>=0&&u<=6.5&&Math.abs(v)<=2.2){if(curH!=null&&curH<top-0.5)return u>5.4&&Math.abs(v)<1.8?F+0.9:F;return top+0.35}
  if(u>=-0.35&&u<0.05&&Math.abs(v)<0.5)return F;if(u>-0.36&&u<6.86&&Math.abs(v)<2.56)return top+0.35;if(u>-1.6&&u<-0.35&&Math.abs(v)<1.2)return F-0.02;return null}}
function buildBlock41(B){const g=new THREE.Group();g.position.set(B.x,0,B.y);g.rotation.y=-Math.atan2(B.U[1],B.U[0]);const F=B.F,top=B.top,b0=B.gmin-0.4,H=top-b0;
  cbox41(g,7.6,F-b0,5.5,3.25,(F+b0)/2,0);cbox41(g,1.6,F-b0,2.4,-1.0,(F+b0)/2,0);
  cbox41(g,0.35,top-F,2.05,-0.175,(top+F)/2,-1.525);cbox41(g,0.35,top-F,2.05,-0.175,(top+F)/2,1.525);cbox41(g,0.35,top-F-2.0,1.0,-0.175,F+2.0+(top-F-2.0)/2,0);
  cbox41(g,0.35,2.0,4.4,6.675,F+1.0,0);cbox41(g,0.35,top-F-2.3,4.4,6.675,F+2.3+(top-F-2.3)/2,0);for(const s of [-1,1])cbox41(g,0.35,0.3,0.6,6.675,F+2.15,s*1.9);for(const s of [-1,1])cbox41(g,7.2,top-F,0.35,3.25,(top+F)/2,s*2.375);
  cbox41(g,7.5,0.45,5.4,3.25,top+0.1,0);cbox41(g,1.1,0.9,3.6,5.95,F+0.45,0);
  // turf creeping over the roof edges, a rusty door, graffiti
  const turf=vmat('turf41',()=>new THREE.MeshStandardMaterial({color:0x5a6a3a,roughness:1}));for(const s of [-1,1])g.add(bx(7.0,0.12,1.2,turf,3.3,top+0.37,s*1.6));
  const rust=vmat('rust41',()=>new THREE.MeshStandardMaterial({color:0x6a3a22,roughness:0.8,metalness:0.4}));const dp=new THREE.Group();dp.position.set(-0.36,F,-0.5);dp.rotation.y=0.15;g.add(dp);dp.add(bx(0.06,2.0,1.0,rust,0,1.0,0.5));
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),new THREE.MeshStandardMaterial({color:0xfff2c0,emissive:0xffd890,emissiveIntensity:1.2}));bulb.position.set(3.2,top-0.25,0);g.add(bulb);
  tagPlane41(g,511,3.0,1.5,3.0,F+1.2,-2.19,0);tagPlane41(g,512,2.6,0.9,3.4,F+1.6,2.565,0);B.g=g;scene.add(g);return g}
const KHB41=makeBunk41({x:176,y:-292,a:-Math.PI/2-0.25,seed:3,T:12.6,hill:true});
// ---- the coastal gun: a pedestal gun with a curved shield in a round concrete pit ----
const GUN41={x:162,y:-300,a0:Math.atan2(-0.8,-0.6),yaw:0,el:0.1,on:false,cd:0,shells:[],recoil:0,camP:new THREE.Vector3(),camL:new THREE.Vector3(),camI:false,hud:null};
function buildGun41(){const G=GUN41;let gm=-1e9,gn=1e9;for(let a=0;a<TAU;a+=0.5)for(const r of [0,1.6,3.2]){const g=groundAt(G.x+Math.cos(a)*r,G.y+Math.sin(a)*r);gm=Math.max(gm,g);gn=Math.min(gn,g)}G.base=gm+0.25;
  const grp=new THREE.Group();grp.position.set(G.x,G.base,G.y);grp.rotation.y=-G.a0;const cm=concMat41();
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(3.3,3.5,G.base-gn+0.4,28),cm);pl.position.y=-(G.base-gn+0.4)/2;pl.receiveShadow=true;pl.castShadow=true;grp.add(pl);
  const rw=new THREE.Mesh(new THREE.CylinderGeometry(3.6,3.6,0.85,28,1,true,Math.PI/2-1.5,3.0),cm);rw.position.y=0.42;rw.material=cm;grp.add(rw);const rw2=new THREE.Mesh(new THREE.CylinderGeometry(3.3,3.3,0.85,28,1,true,Math.PI/2-1.5,3.0),cm);rw2.position.y=0.42;grp.add(rw2);
  const ring=new THREE.Mesh(new THREE.RingGeometry(3.3,3.6,28,1,-1.5,3.0),cm);ring.rotation.x=-Math.PI/2;ring.position.y=0.85;grp.add(ring);[rw,rw2].forEach(o=>{o.material=o.material.clone();o.material.side=THREE.DoubleSide});
  const steel=vmat('gun41',()=>new THREE.MeshStandardMaterial({color:0x58604e,roughness:0.55,metalness:0.45})),dk=vmat('gunDk41',()=>new THREE.MeshStandardMaterial({color:0x2a2e28,roughness:0.5,metalness:0.6}));
  grp.add(cyl(0.55,0.7,0.25,steel,0,0.12,0,20));const ped=cyl(0.38,0.48,0.9,steel,0,0.6,0,18);grp.add(ped);
  const yg=new THREE.Group();yg.position.y=1.05;grp.add(yg);yg.add(cyl(0.62,0.62,0.12,dk,0,0,0,22));
  for(const s of [-1,1]){const ch=new THREE.Shape();ch.moveTo(-0.7,0);ch.lineTo(0.5,0);ch.lineTo(0.35,0.55);ch.lineTo(-0.2,0.62);ch.lineTo(-0.7,0.3);ch.closePath();const cg=new THREE.ExtrudeGeometry(ch,{depth:0.05,bevelEnabled:false});const c=new THREE.Mesh(cg,steel);c.position.set(0,0.05,s*0.28-(s>0?0.05:0));c.castShadow=true;yg.add(c)}
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.25,1.55,24,1,true,Math.PI/2-0.85,1.7),vmat('gunSh41',()=>new THREE.MeshStandardMaterial({color:0x58604e,roughness:0.55,metalness:0.45,side:THREE.DoubleSide})));sh.position.set(-0.45,0.75,0);sh.castShadow=true;yg.add(sh);
  const shT=new THREE.Mesh(new THREE.CylinderGeometry(1.25,0.9,0.12,24,1,true,Math.PI/2-0.85,1.7),sh.material);shT.position.set(-0.45,1.58,0);yg.add(shT);
  const seat=bx(0.3,0.05,0.3,dk,-0.6,0.5,0.55);yg.add(seat);yg.add(cyl(0.025,0.025,0.45,dk,-0.6,0.25,0.55,6));
  for(const [x,z,rx2] of [[-0.25,0.42,0],[-0.45,-0.42,0]]){const hw=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.015,6,16),dk);hw.position.set(x,0.75,z);yg.add(hw);G.wheels=(G.wheels||[]).concat(hw)}
  const eg=new THREE.Group();eg.position.set(0,0.62,0);yg.add(eg);const brl=new THREE.Group();eg.add(brl);
  brl.add(lathe([[0,-0.95],[0.17,-0.95],[0.17,-0.4],[0.14,-0.35],[0.13,0.6],[0.1,1.4],[0.085,2.6],[0.095,2.75],[0.095,2.85],[0.06,2.86],[0.06,2.8],[0,2.8]].map(p=>[p[0],p[1]]),steel,24));brl.children[brl.children.length-1].rotation.z=-Math.PI/2;
  const rc=cyl(0.075,0.075,1.3,dk,0.1,-0.16,0,12);rc.rotation.z=Math.PI/2;brl.add(rc);for(const s of [-1,1]){const t=cyl(0.07,0.07,0.12,dk,0,0,s*0.25,12);t.rotation.x=Math.PI/2;eg.add(t)}
  const sight=bx(0.3,0.06,0.06,dk,0.1,0.2,0.22);brl.add(sight);
  G.grp=grp;G.yg=yg;G.eg=eg;G.brl=brl;scene.add(grp);G.poi={kind:'gun41',name:'',x:G.x-Math.cos(G.a0)*1.7,y:G.y-Math.sin(G.a0)*1.7,r:2.4};POIS.push(G.poi)}
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{if(KHB41.above)buildBlock41(KHB41);buildGun41();
    // granite boulders and slabs scattered over the hill
    const m=rockMat41(),rx=mulberry32(167);const g=new THREE.Group();for(let i=0;i<26;i++){const a=rx()*TAU,d=4+rx()*24,x=KH41.x+Math.cos(a)*d*1.1,y=KH41.y+Math.sin(a)*d*0.75;if(Math.hypot(x-GUN41.x,y-GUN41.y)<5||Math.hypot(x-KHB41.cx,y-KHB41.cy)<10||buildingAt(x,y,2)||groundAt(x,y)<1)continue;const nr=nearRoad(x,y,4,null);if(nr&&nr.d<1.5)continue;
      const s=0.6+rx()*1.6;const o=new THREE.Mesh(slabGeo41(i+40),m);o.scale.set(s*(1+rx()),s*0.7,s*(0.8+rx()*0.6));o.position.set(x,groundAt(x,y)-s*0.15,y);o.rotation.y=rx()*TAU;o.castShadow=o.receiveShadow=true;g.add(o)}scene.add(g)}catch(e){console.error('hill41 meshes',e)}return r}}
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);return out.filter(t=>!(Math.hypot(t.x-GUN41.x,t.y-GUN41.y)<6||Math.hypot(t.x-175,t.y-295.5)<7||Math.hypot((t.x-130)/20,(t.y+317)/10)<1))}}
// manning the gun: ←→ traverse, ↑↓ elevation, Space fires, E leaves
function gunHud41(){if(!GUN41.hud){const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:40;background:rgba(10,14,10,0.72);color:#d8f0c8;font:14px/1.4 monospace;padding:8px 14px;border:1px solid #6a8a5a;border-radius:4px;pointer-events:none;text-align:center';document.body.appendChild(d);GUN41.hud=d}
  const G=GUN41,rng=Math.round(GUN41V*GUN41V/9.81*Math.sin(2*Math.max(0.01,G.el))+G.base*8);GUN41.hud.style.display=G.on?'':'none';
  GUN41.hud.innerHTML=`${tr('KUSTARTILLERI','COASTAL GUN')} · ${tr('Bäring','Bearing')} ${Math.round(((G.a0+G.yaw)*180/Math.PI+450)%360)}° · ${tr('Elevation','Elevation')} ${(G.el*180/Math.PI).toFixed(1)}° · ~${rng} m${G.cd>0?' · '+tr('LADDAR','LOADING'):''}<br>←→ ${tr('sida','traverse')} · ↑↓ ${tr('höjd','elevation')} · ${tr('Mellanslag skjuter','Space fires')} · E ${tr('lämnar','leaves')}`}
const GUN41V=125;
function gunDir41(){const G=GUN41,a=G.a0+G.yaw;return [Math.cos(a)*Math.cos(G.el),Math.sin(G.el),Math.sin(a)*Math.cos(G.el)]}
function gunMuzzle41(){const G=GUN41,d=gunDir41(),a=G.a0+G.yaw;const py=G.base+1.05+0.62;return [G.x+d[0]*2.85,py+d[1]*2.85,G.y+d[2]*2.85]}
function fireGun41(){const G=GUN41;if(G.cd>0)return;G.cd=4.5;G.recoil=1;const m=gunMuzzle41(),d=gunDir41();
  G.shells.push({x:m[0],y:m[1],z:m[2],vx:d[0]*GUN41V,vy:d[1]*GUN41V,vz:d[2]*GUN41V,t:0,o:(()=>{const o=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,6),vmat('shell41',()=>new THREE.MeshStandardMaterial({color:0x2a2a26,roughness:0.5,metalness:0.5})));o.position.set(m[0],m[1],m[2]);scene.add(o);return o})()});
  boom(m[0],m[2],3);shake=Math.max(shake,0.9);const fl=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:1,toneMapped:false,depthWrite:false}));fl.position.set(m[0]+d[0]*0.6,m[1]+d[1]*0.6,m[2]+d[2]*0.6);scene.add(fl);EXPLO.fx.push({o:fl,t:0,life:0.16,s0:0.6,s1:2.2});
  puff(m[0]+d[0]*1.2,m[1],m[2]+d[2]*1.2,0xd8d4cc,9,0.9,1.2);puff(m[0],m[1],m[2],0xb8b4ac,5,0.6,0.6);if(typeof splash40==='function'&&groundAt(m[0],m[2])<-0.3)splash40(m[0],m[2],1)}
function updateGun41(dt){const G=GUN41;if(!G.grp)return;if(G.cd>0)G.cd-=dt;G.recoil=Math.max(0,G.recoil-dt*1.1);
  G.yg.rotation.y=-G.yaw;G.eg.rotation.z=G.el;G.brl.position.x=-0.38*Math.sin(Math.min(1,G.recoil)*Math.PI*0.5)*(G.recoil>0.7?1:G.recoil/0.7);if(G.wheels){G.wheels[0].rotation.z=G.yaw*6;G.wheels[1].rotation.z=G.el*12}
  for(let i=G.shells.length-1;i>=0;i--){const s=G.shells[i];s.t+=dt;const n=4;let hit=false;for(let k=0;k<n&&!hit;k++){const h=dt/n;s.vy-=9.81*h;s.x+=s.vx*h;s.y+=s.vy*h;s.z+=s.vz*h;
      const g=groundAt(s.x,s.z),b=buildingAt(s.x,s.z,0.3);if(g<-0.3&&s.y<=0.1&&!onPier(s.x,s.z)){explode(s.x,0.1,s.z,2.4);hit=true}else if(s.y<=surfAt(s.x,s.z,s.y+1)){explode(s.x,surfAt(s.x,s.z,s.y+1),s.z,2.6);hit=true}else if(b&&s.y<bldTop(b)){explode(s.x,s.y,s.z,2.6);hit=true}}
    s.o.position.set(s.x,s.y,s.z);if(Math.random()<dt*20)puff(s.x,s.y,s.z,0xc8c4bc,1,0.18,0.1);if(hit||s.t>40||!inReg(s.x,s.z,0)){scene.remove(s.o);G.shells.splice(i,1)}}
  if(G.on)gunHud41()}
{const _ul=updateLife;updateLife=function(dt){_ul(dt);try{updateGun41(dt)}catch(e){console.error('gun41',e)}}}
function manGun41(on){const G=GUN41;G.on=on;G.camI=false;if(on){if(P.veh)leaveVehicle(true);closeMenu();toast(tr('Kustartilleriet','The coastal gun'),tr('Du tar plats vid kanonen. Någon har lämnat granater i lavetten.','You take your place at the gun. Someone left shells in the mounting.'),'#d8f0c8')}gunHud41()}
{const _st=step;step=function(dt){if(!GUN41.on)return _st.apply(this,arguments);const G=GUN41,k={u:keys.up,d:keys.down,l:keys.left,r:keys.right};
  G.yaw=clamp(G.yaw+((k.r?1:0)-(k.l?1:0))*0.45*dt,-1.5,1.5);G.el=clamp(G.el+((k.u?1:0)-(k.d?1:0))*0.22*dt,-0.06,0.62);keys.up=keys.down=keys.left=keys.right=false;
  const a=G.a0+G.yaw;P.x=G.x-Math.cos(a)*1.5-Math.sin(a)*0.55;P.y=G.y-Math.sin(a)*1.5+Math.cos(a)*0.55;P.a=a;P.spd=0;P.h=G.base;try{return _st.apply(this,arguments)}finally{keys.up=k.u;keys.down=k.d;keys.left=k.l;keys.right=k.r;P.x=G.x-Math.cos(a)*1.5-Math.sin(a)*0.55;P.y=G.y-Math.sin(a)*1.5+Math.cos(a)*0.55;P.h=G.base}}}
{const _uc=updateCamera;updateCamera=function(dt){if(!GUN41.on)return _uc(dt);const G=GUN41,d=gunDir41(),a=G.a0+G.yaw;const py=G.base+1.67;
  const tp=new THREE.Vector3(G.x-Math.cos(a)*4.9,py+2.15,G.y-Math.sin(a)*4.6),tl=new THREE.Vector3(G.x+d[0]*60,py+d[1]*60,G.y+d[2]*60);if(!G.camI){G.camP.copy(tp);G.camL.copy(tl);G.camI=true}
  const k=1-Math.exp(-(dt||0.016)*6);G.camP.lerp(tp,k);G.camL.lerp(tl,k);camera.position.copy(G.camP);if(shake>0){camera.position.add(new THREE.Vector3((Math.random()-0.5)*shake*0.3,(Math.random()-0.5)*shake*0.3,0));shake=Math.max(0,shake-(dt||0.016))}camera.lookAt(G.camL)}}
addEventListener('keydown',e=>{if(!GUN41.on)return;if(e.code==='Space'){if(!e.repeat)fireGun41();e.preventDefault();e.stopImmediatePropagation()}else if(e.code==='KeyE'||e.code==='Escape'||e.code==='Enter'){manGun41(false);e.preventDefault();e.stopImmediatePropagation()}},true);
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='gun41')return tr('Bemanna kanonen','Man the gun');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='gun41')return _ip(p);manGun41(true);return true}}

// ---------- v41: Vaxholm church rebuilt from Jonas's photos: white cross plan on a dark plinth, green copper hip roofs, pediments with oculi, arched windows in sandstone, west portal with rose window, gold crosses, low sacristy, red bell tower, iron fence with stone gate pillars ----------
const CH41={o:[-172,-77],U:[0.971,-0.239],F:10.6,eave:8.3,g:null,rot:-Math.atan2(-0.239,0.971),
  P:[-189.9,-80.7,-182.9,-82.4,-183.2,-83.9,-170.2,-87.1,-169.7,-85.2,-165.5,-86.3,-166.7,-91.4,-159.1,-93.3,-153.7,-71.4,-165.9,-68.4,-165.0,-64.8,-176.8,-61.9,-177.8,-66.1,-185.8,-64.2],
  FC:null,BT:{x:-177.7,y:-100.3,half:2.0}};
HOUSE_OV.push({x:-172.3,y:-77.7,skip:true,wallH:8.3,pitch:30,roof:'hip'});
function chW41(u,v){const C=CH41;return [C.o[0]+u*C.U[0]-v*C.U[1],C.o[1]+u*C.U[1]+v*C.U[0]]}
function chL41(x,y){const C=CH41,dx=x-C.o[0],dy=y-C.o[1];return [dx*C.U[0]+dy*C.U[1],-dx*C.U[1]+dy*C.U[0]]}
function chG41(u,v){const p=chW41(u,v);return groundAt(p[0],p[1])-CH41.F}
// level the church site: the footprint sits on a terrace, the gravel forecourt in front of the west portal is flat
function chTerr41(){const C=CH41;const FCp=[];for(const [u,v] of [[-21.4,-10.2],[-16.4,-10.2],[-16.4,12.2],[-21.4,12.2]])FCp.push(...chW41(u,v));C.FC=FCp;
  const i0=Math.floor((-210-REG.x0)/CS),i1=Math.floor((-135-REG.x0)/CS),j0=Math.floor((-115-REG.y0)/CS),j1=Math.floor((-40-REG.y0)/CS);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]===C_WATER)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;
    const d1=pipF(C.P,x,y)?0:polyDistF(C.P,x,y),d2=pipF(FCp,x,y)?0:polyDistF(FCp,x,y);const w1=1-sstep(1.5,7.5,d1),w2=1-sstep(1,6,d2);if(w1<=0&&w2<=0)continue;
    let h=HG[k];if(w2>0)h+=(clamp(h,C.F-0.9,C.F-0.45)-h)*w2;if(w1>0)h+=(clamp(h,C.F-2,C.F-0.45)-h)*w1;HG[k]=h}
  for(const b of BLD)if(b.type==='church'&&Math.hypot(b.cx+172.3,b.cy+77.7)<4){b.top=C.F+C.eave;b._rf=undefined;C.b=b}}
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{chTerr41()}catch(e){console.error('church41 terrain',e)}return r}}
// ----- textures -----
function cvs41(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function ctex41(c,srgb){const t=new THREE.CanvasTexture(c);if(srgb!==false)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;return t}
function blob41(g,N,x,y,s,col){for(const ox of [-N,0,N])for(const oy of [-N,0,N]){const X=x+ox,Y=y+oy;if(X+s<0||X-s>N||Y+s<0||Y-s>N)continue;const gr=g.createRadialGradient(X,Y,0,X,Y,s);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X-s,Y-s,2*s,2*s)}}
function grain41(g,W,H,amt,r){const im=g.getImageData(0,0,W,H),D=im.data;for(let i=0;i<D.length;i+=4){if(D[i+3]===0)continue;const n=(r()-0.5)*amt;D[i]+=n;D[i+1]+=n;D[i+2]+=n}g.putImageData(im,0,0)}
function plasterTex41(){const N=512,c=cvs41(N,N),g=c.getContext('2d'),r=mulberry32(4101);g.fillStyle='#edebe3';g.fillRect(0,0,N,N);
  for(let i=0;i<240;i++){const a=0.01+r()*0.028;blob41(g,N,r()*N,r()*N,8+r()*70,r()<0.5?`rgba(160,152,132,${a})`:`rgba(255,255,252,${a*2})`)}
  for(let i=0;i<30;i++){const x=r()*N,y=r()*N;g.strokeStyle=`rgba(120,115,100,${0.05+r()*0.06})`;g.lineWidth=0.6;g.beginPath();g.moveTo(x,y);let px=x,py=y;for(let k=0;k<6;k++){px+=(r()-0.5)*14;py+=r()*10;g.lineTo(px,py)}g.stroke()}
  grain41(g,N,N,12,r);return ctex41(c)}
function copperTex41(){const N=512,c=cvs41(N,N),g=c.getContext('2d'),r=mulberry32(4102);g.fillStyle='#6f9a85';g.fillRect(0,0,N,N);
  const cols=['rgba(88,134,112,A)','rgba(134,178,154,A)','rgba(92,112,98,A)','rgba(146,192,166,A)','rgba(98,104,82,A)'];
  for(let i=0;i<260;i++)blob41(g,N,r()*N,r()*N,6+r()*55,cols[Math.floor(r()*cols.length)].replace('A',(0.08+r()*0.16).toFixed(3)));
  for(let i=0;i<90;i++){const x=r()*N,w=1+r()*6,y0=r()*N,L=40+r()*240,dark=r()<0.6;for(const oy of [0,-N]){const gr=g.createLinearGradient(0,y0+oy,0,y0+oy+L);const a=(0.05+r()*0.12).toFixed(3);gr.addColorStop(0,dark?`rgba(60,96,80,${a})`:`rgba(170,210,188,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x,y0+oy,w,L)}}
  for(let k=0;k<8;k++){const x=k*64;for(let j=0;j<4;j++){const y=((j*128+(k%2)*64)%N);g.fillStyle='rgba(40,64,52,0.28)';g.fillRect(x+3,y,61,1.5)}g.fillStyle='rgba(28,48,38,0.5)';g.fillRect(x+2,0,3,N);g.fillStyle='rgba(196,230,210,0.55)';g.fillRect(x,0,2,N)}
  grain41(g,N,N,16,r);return ctex41(c)}
function graniteTex41(light){const N=512,c=cvs41(N,N),g=c.getContext('2d'),r=mulberry32(4103);
  for(let row=0;row<4;row++){const off=(row%2)*128;for(let b=-1;b<2;b++){const x=b*256+off;const v=(light?150:86)+Math.floor(r()*26);g.fillStyle=`rgb(${v},${v},${v-3})`;g.fillRect(x,row*128,256,128)}}
  const im=g.getImageData(0,0,N,N),D=im.data;for(let i=0;i<D.length;i+=4){const q=r();const n=q<0.06?55:q<0.14?-38:(r()-0.5)*22;D[i]+=n;D[i+1]+=n;D[i+2]+=n}g.putImageData(im,0,0);
  for(let i=0;i<90;i++)blob41(g,N,r()*N,r()*N,6+r()*30,`rgba(${r()<0.5?'60,66,52':'150,146,136'},${(0.08+r()*0.12).toFixed(3)})`);
  g.fillStyle='rgba(28,28,28,0.85)';for(let row=0;row<4;row++){g.fillRect(0,row*128,N,3);const off=(row%2)*128;for(let b=0;b<3;b++)g.fillRect((b*256+off)%N,row*128,3,128)}
  return ctex41(c)}
function redBoardTex41(){const N=256,c=cvs41(N,N),g=c.getContext('2d'),r=mulberry32(4104);
  for(let x=0;x<N;x+=23){const v=r();g.fillStyle=`rgb(${128+Math.floor(v*22)},${40+Math.floor(v*10)},${30+Math.floor(v*8)})`;g.fillRect(x,0,23,N);g.fillStyle='rgba(40,12,10,0.85)';g.fillRect(x,0,2,N);g.fillStyle='rgba(255,200,180,0.08)';g.fillRect(x+2,0,2,N)}
  for(let i=0;i<120;i++)blob41(g,N,r()*N,r()*N,3+r()*20,`rgba(${r()<0.5?'60,20,14':'180,90,70'},${(0.05+r()*0.1).toFixed(3)})`);grain41(g,N,N,18,r);return ctex41(c)}
function gravelTex41(){const N=256,c=cvs41(N,N),g=c.getContext('2d'),r=mulberry32(4105);g.fillStyle='#b4aa96';g.fillRect(0,0,N,N);
  for(let i=0;i<2600;i++){const x=r()*N,y=r()*N,s=0.8+r()*2.4,v=r();g.fillStyle=v<0.3?'rgba(90,84,74,0.7)':v<0.6?'rgba(214,206,190,0.8)':v<0.8?'rgba(160,150,132,0.8)':'rgba(120,106,90,0.6)';g.beginPath();g.ellipse(x,y,s,s*(0.6+r()*0.4),r()*3,0,TAU);g.fill()}
  grain41(g,N,N,10,r);return ctex41(c)}
// arched opening: 'win' tall church window, 'door' green double door with fanlight, 'louvre' belfry opening
function archPath41(g,W,H,i,bot){const r=W/2-i;g.beginPath();g.moveTo(i,H-bot);g.lineTo(i,r+i);g.arc(W/2,r+i,r,Math.PI,0);g.lineTo(W-i,H-bot);g.closePath()}
function sandFill41(g,W,H,r){const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#dccaa6');gr.addColorStop(1,'#cbb894');g.fillStyle=gr}
function archTex41(kind){const W=256,H=512,c=cvs41(W,H),g=c.getContext('2d'),r=mulberry32(kind.length*31+7);const b=kind==='louvre'?12:24;
  archPath41(g,W,H,0,0);if(kind==='louvre')g.fillStyle='#ecebe4';else sandFill41(g,W,H,r);g.fill();
  if(kind!=='louvre'){g.fillStyle='#d9c6a0';g.beginPath();g.moveTo(W/2-16,0);g.lineTo(W/2+16,0);g.lineTo(W/2+11,b+10);g.lineTo(W/2-11,b+10);g.closePath();g.fill();g.strokeStyle='rgba(120,100,70,0.6)';g.lineWidth=1.5;g.stroke();
    g.strokeStyle='rgba(110,92,64,0.5)';g.lineWidth=1.2;for(let k=1;k<7;k++){const y=(W/2)+k*(H-W/2)/7;g.beginPath();g.moveTo(0,y);g.lineTo(b,y);g.moveTo(W-b,y);g.lineTo(W,y);g.stroke()}}
  archPath41(g,W,H,b,kind==='win'?12:0);g.fillStyle='#2e3236';g.fill();const R0=W/2-b;
  if(kind==='win'){archPath41(g,W,H,b+7,19);const gr=g.createLinearGradient(0,0,W*0.4,H);gr.addColorStop(0,'#6b7c88');gr.addColorStop(0.45,'#33414c');gr.addColorStop(1,'#222c34');g.fillStyle=gr;g.fill();
    g.save();archPath41(g,W,H,b+7,19);g.clip();g.fillStyle='rgba(220,235,245,0.12)';for(let k=0;k<3;k++){g.beginPath();const x=40+k*70;g.moveTo(x,H);g.lineTo(x+40,H);g.lineTo(x+140,0);g.lineTo(x+100,0);g.fill()}
      g.strokeStyle='#ecebe5';g.lineWidth=7;g.beginPath();g.moveTo(W/2,b);g.lineTo(W/2,H);g.stroke();g.lineWidth=4;for(const fx of [0.3,0.7]){g.beginPath();g.moveTo(W*fx,R0+b);g.lineTo(W*fx,H);g.stroke()}
      for(let k=0;k<7;k++){const y=R0+b+k*(H-R0-b)/6.4;g.lineWidth=k===0?7:4;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
      g.lineWidth=4;for(const a of [Math.PI*1.25,Math.PI*1.75]){g.beginPath();g.moveTo(W/2,R0+b);g.lineTo(W/2+Math.cos(a)*W,R0+b+Math.sin(a)*W);g.stroke()}
      g.beginPath();g.arc(W/2,R0+b,R0*0.45,Math.PI,0);g.stroke();g.restore();archPath41(g,W,H,b+7,19);g.strokeStyle='#ecebe5';g.lineWidth=9;g.stroke();
    g.fillStyle='#d2c09c';g.fillRect(0,H-14,W,14)}
  else if(kind==='door'){const sp=R0+b;g.save();archPath41(g,W,H,b+4,0);g.clip();const gr=g.createLinearGradient(0,b,0,sp);gr.addColorStop(0,'#5c6c78');gr.addColorStop(1,'#2a343c');g.fillStyle=gr;g.fillRect(0,0,W,sp);
      g.strokeStyle='#e8e6de';g.lineWidth=5;for(let k=1;k<6;k++){const a=Math.PI+k*Math.PI/6;g.beginPath();g.moveTo(W/2,sp);g.lineTo(W/2+Math.cos(a)*W,sp+Math.sin(a)*W);g.stroke()}g.beginPath();g.arc(W/2,sp,R0*0.35,Math.PI,0);g.stroke();
      g.fillStyle='#2f5c46';g.fillRect(0,sp,W,H);g.fillStyle='#e8e6de';g.fillRect(0,sp-4,W,9);g.fillStyle='rgba(10,24,16,0.85)';g.fillRect(W/2-2,sp,4,H);
      for(const x0 of [b+12,W/2+10]){const pw=W/2-b-22;for(const [y0,ph] of [[sp+16,(H-sp)*0.42],[sp+28+(H-sp)*0.42,(H-sp)*0.46]]){g.fillStyle='rgba(20,44,32,0.7)';g.fillRect(x0,y0,pw,ph);g.fillStyle='rgba(90,140,112,0.35)';g.fillRect(x0+5,y0+5,pw-10,ph-10);g.strokeStyle='rgba(140,190,160,0.35)';g.lineWidth=2;g.strokeRect(x0+1,y0+1,pw-2,ph-2)}}
      g.fillStyle='#b8943a';for(const x of [W/2-14,W/2+9]){g.fillRect(x,sp+(H-sp)*0.48,5,26);g.beginPath();g.arc(x+2.5,sp+(H-sp)*0.48+30,5,0,TAU);g.fill()}g.restore()}
  else{g.save();archPath41(g,W,H,b,0);g.clip();g.fillStyle='#1c1614';g.fillRect(0,0,W,H);for(let y=R0;y<H;y+=24){const gr=g.createLinearGradient(0,y,0,y+18);gr.addColorStop(0,'#7a3a2c');gr.addColorStop(1,'#3e1a14');g.fillStyle=gr;g.fillRect(0,y,W,18)}g.restore()}
  grain41(g,W,H,10,r);const t=ctex41(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
function roundTex41(rose){const N=256,c=cvs41(N,N),g=c.getContext('2d'),r=mulberry32(rose?4107:4108);const C=N/2;
  g.beginPath();g.arc(C,C,C,0,TAU);sandFill41(g,N,N,r);g.fill();g.strokeStyle='rgba(110,92,64,0.5)';g.lineWidth=1.2;for(let k=0;k<12;k++){const a=k*TAU/12;g.beginPath();g.moveTo(C+Math.cos(a)*(C-22),C+Math.sin(a)*(C-22));g.lineTo(C+Math.cos(a)*C,C+Math.sin(a)*C);g.stroke()}
  g.beginPath();g.arc(C,C,C-22,0,TAU);g.fillStyle='#2e3236';g.fill();g.beginPath();g.arc(C,C,C-28,0,TAU);const gr=g.createRadialGradient(C-30,C-30,10,C,C,C);gr.addColorStop(0,'#6e808c');gr.addColorStop(1,'#26303a');g.fillStyle=gr;g.fill();
  g.strokeStyle='#ecebe5';g.lineWidth=6;const n=rose?12:4;for(let k=0;k<n;k++){const a=k*TAU/n+(rose?0:Math.PI/4);g.beginPath();g.moveTo(C+Math.cos(a)*(rose?30:0),C+Math.sin(a)*(rose?30:0));g.lineTo(C+Math.cos(a)*(C-26),C+Math.sin(a)*(C-26));g.stroke()}
  g.beginPath();g.arc(C,C,C-28,0,TAU);g.lineWidth=8;g.stroke();if(rose){g.lineWidth=5;g.beginPath();g.arc(C,C,30,0,TAU);g.stroke();g.beginPath();g.arc(C,C,64,0,TAU);g.stroke();for(let k=0;k<12;k++){const a=(k+0.5)*TAU/12;g.beginPath();g.arc(C+Math.cos(a)*76,C+Math.sin(a)*76,12,0,TAU);g.stroke()}}
  grain41(g,N,N,10,r);const t=ctex41(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
function chMats41(){if(CH41.M)return CH41.M;const std=(o)=>{const m=new THREE.MeshStandardMaterial(o);ENV_MATS.push(m);return m};
  const plaster=plasterTex41(),cu=copperTex41(),gr=graniteTex41();
  CH41.M={wall:std({map:plaster,color:0xfbfaf6,roughness:0.88}),trim:std({map:plaster,color:0xe4e2da,roughness:0.85}),ped:std({map:plaster,color:0xfbfaf6,roughness:0.88,side:THREE.DoubleSide}),
    roof:std({map:cu,color:0xffffff,roughness:0.62,metalness:0.18,side:THREE.DoubleSide}),cu:std({map:cu,color:0xd8e8de,roughness:0.55,metalness:0.25}),plinth:std({map:graniteTex41(true),color:0x9a9a96,roughness:0.9}),gran:std({map:graniteTex41(true),color:0xf2f2ee,roughness:0.88}),
    gold:std({color:0xe0b44c,roughness:0.24,metalness:1}),iron:std({color:0x141516,roughness:0.55,metalness:0.6}),sand:std({color:0xd4c29e,roughness:0.85}),
    red:std({map:redBoardTex41(),roughness:0.86}),white:std({color:0xeeece4,roughness:0.7}),gravel:std({map:gravelTex41(),roughness:0.97,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
    win:std({map:archTex41('win'),roughness:0.35,metalness:0.1,transparent:false,alphaTest:0.5}),door:std({map:archTex41('door'),roughness:0.55,alphaTest:0.5}),louvre:std({map:archTex41('louvre'),roughness:0.8,alphaTest:0.5}),
    ocul:std({map:roundTex41(false),roughness:0.4,alphaTest:0.5}),rose:std({map:roundTex41(true),roughness:0.4,alphaTest:0.5})};
  return CH41.M}
// ----- geometry helpers (church frame: x = u along the nave, z = v across it, y up from the floor) -----
const n341=(x,y,z)=>{const l=Math.hypot(x,y,z)||1;return [x/l,y/l,z/l]};
function faceGeo41(F,T){const pos=[],uv=[];for(const f of F){const p=f.p,e=f.e,s=f.s,o=p[0];const pr=q=>[(q[0]-o[0])*e[0]+(q[1]-o[1])*e[1]+(q[2]-o[2])*e[2],(q[0]-o[0])*s[0]+(q[1]-o[1])*s[1]+(q[2]-o[2])*s[2]];const ou=(o[0]*e[0]+o[2]*e[2]);
    for(let i=1;i+1<p.length;i++)for(const q of [p[0],p[i],p[i+1]]){pos.push(q[0],q[1],q[2]);const t=pr(q);uv.push((t[0]+ou)/T,t[1]/T)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g}
function hip41(u0,u1,v0,v1,y0,pit,ov){const t=Math.tan(pit);u0-=ov;u1+=ov;v0-=ov;v1+=ov;const ye=y0-ov*t,W=v1-v0,H=W/2*t,vm=(v0+v1)/2,ua=u0+W/2,ub=u1-W/2,yr=ye+H;
  const F=[{p:[[u0,ye,v1],[u1,ye,v1],[ub,yr,vm],[ua,yr,vm]],e:[1,0,0],s:n341(0,H,vm-v1)},{p:[[u1,ye,v0],[u0,ye,v0],[ua,yr,vm],[ub,yr,vm]],e:[1,0,0],s:n341(0,H,vm-v0)},
    {p:[[u0,ye,v0],[u0,ye,v1],[ua,yr,vm]],e:[0,0,1],s:n341(ua-u0,H,0)},{p:[[u1,ye,v1],[u1,ye,v0],[ub,yr,vm]],e:[0,0,1],s:n341(ub-u1,H,0)}];
  return {F,ye,yr,ua,ub,vm,u0,u1,v0,v1}}
function gableV41(u0,u1,vIn,vOut,y0,pit,ov){const t=Math.tan(pit),sg=Math.sign(vOut-vIn),ve=vOut+sg*0.38,um=(u0+u1)/2,half=(u1-u0)/2+ov,ye=y0-ov*t,yr=y0+(u1-u0)/2*t;
  return {F:[{p:[[u0-ov,ye,vIn],[u0-ov,ye,ve],[um,yr,ve],[um,yr,vIn]],e:[0,0,1],s:n341(half,yr-ye,0)},{p:[[u1+ov,ye,ve],[u1+ov,ye,vIn],[um,yr,vIn],[um,yr,ve]],e:[0,0,1],s:n341(-half,yr-ye,0)}],um,yr,ve,ye}}
function rod41(a,b,r,m,seg){const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const L=d.length();const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,seg||8),m);o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());o.castShadow=true;return o}
function plane41(w,h,m,x,y,z,ry){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry||0;o.castShadow=false;o.receiveShadow=true;return o}
const FACE41={S:[0,0,1,0],N:[0,0,-1,Math.PI],E:[1,0,0,Math.PI/2],W:[-1,0,0,-Math.PI/2]};
// an arched window on a wall face: glazing plane in a sandstone surround with a projecting sill
function chWin41(g,M,face,u,v,w,h,ys){const f=FACE41[face];const x=u+f[0]*0.035,z=v+f[2]*0.035;g.add(plane41(w,h,M.win,x,ys+h/2,z,f[3]));
  const sl=bx(face==='E'||face==='W'?0.2:w+0.24,0.09,face==='E'||face==='W'?w+0.24:0.2,M.sand,u+f[0]*0.1,ys-0.02,v+f[2]*0.1);sl.receiveShadow=true;g.add(sl)}
function wallBlock41(g,M,u0,u1,v0,v1,h,quoins){const L=u1-u0,W=v1-v0,um=(u0+u1)/2,vm=(v0+v1)/2;g.add(texBox(L,h,W,M.wall,um,h/2,vm,4,4));
  const c1=bx(L+0.5,0.3,W+0.5,M.trim,um,h-0.15,vm),c2=bx(L+0.3,0.16,W+0.3,M.trim,um,h-0.38,vm),c3=bx(L+0.16,0.1,W+0.16,M.trim,um,h-0.55,vm);for(const c of [c1,c2,c3]){c.receiveShadow=true;g.add(c)}
  if(quoins)for(const [cu,cv,su,sv] of quoins){const q=texBox(0.86,h-0.9,0.86,M.trim,cu+su*0.36,(h-0.9)/2+0.3,cv+sv*0.36,4,4);g.add(q)}}
function plinth41(g,M,u0,u1,v0,v1){let mn=1e9;for(let u=u0;u<=u1+0.01;u+=(u1-u0)/6)for(let v=v0;v<=v1+0.01;v+=(v1-v0)/4)mn=Math.min(mn,chG41(u,v));const yb=Math.min(-0.3,mn-0.35),top=0.42;
  g.add(texBox(u1-u0+0.24,top-yb,v1-v0+0.24,M.plinth,(u0+u1)/2,(top+yb)/2,(v0+v1)/2,2.4,2.4));g.add(bx(u1-u0+0.3,0.08,v1-v0+0.3,M.plinth,(u0+u1)/2,top,(v0+v1)/2))}
function pediment41(g,M,G,u0,u1,vOut,y0,pit,ocul){const W=u1-u0,t=Math.tan(pit),H=W/2*t,sg=Math.sign(G.ve-vOut)||1;
  const tri=gableTri(W+0.3,H+0.15,M.ped);const uv=tri.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(W+0.3)/4,uv.getY(i)*(H+0.15)/4);tri.position.set(G.um,y0,vOut+sg*0.02);tri.rotation.y=sg>0?0:Math.PI;g.add(tri);
  const Lr=Math.hypot(W/2+0.45,(W/2+0.45)*t);for(const s of [-1,1]){const b=bx(Lr,0.3,0.5,M.trim,G.um+s*(W/4+0.11),y0+W/4*t+0.2,vOut+sg*0.18);b.rotation.z=-s*pit;b.receiveShadow=true;g.add(b)}
  const base=bx(W+0.7,0.26,0.5,M.trim,G.um,y0+0.02,vOut+sg*0.18);g.add(base);
  if(ocul){const R=Math.min(0.62,H*0.25);g.add(plane41(2*R,2*R,M.ocul,G.um,y0+H*0.4,vOut+sg*0.04,sg>0?0:Math.PI))}
  const ball=new THREE.Mesh(new THREE.SphereGeometry(0.13,12,8),M.gold);ball.position.set(G.um,y0+H+0.42,vOut+sg*0.1);g.add(ball);g.add(cyl(0.035,0.035,0.25,M.gold,G.um,y0+H+0.22,vOut+sg*0.1,6))}
function cross41(M,h){const g=new THREE.Group();g.add(cyl(0.05,0.08,0.5,M.cu,0,0.25,0,8));const b=new THREE.Mesh(new THREE.SphereGeometry(0.17,14,10),M.gold);b.position.y=0.6;g.add(b);
  g.add(bx(0.09,h,0.09,M.gold,0,0.75+h/2,0));g.add(bx(h*0.52,0.09,0.09,M.gold,0,0.75+h*0.68,0));for(const s of [-1,1]){const k=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),M.gold);k.position.set(s*h*0.26,0.75+h*0.68,0);g.add(k)}
  const k=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),M.gold);k.position.set(0,0.75+h,0);g.add(k);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
function ladder41(M,L){const g=new THREE.Group();for(const s of [-0.22,0.22])g.add(bx(0.04,0.05,L,M.iron,s,0.12,-L/2));for(let z=0.3;z<L;z+=0.32)g.add(bx(0.44,0.025,0.03,M.iron,0,0.14,-z));for(let z=0.5;z<L;z+=1.6)for(const s of [-0.22,0.22])g.add(bx(0.03,0.12,0.03,M.iron,s,0.06,-z));return g}
// ----- the church -----
function buildChurch41(){const C=CH41,M=chMats41(),g=new THREE.Group();const o=chW41(0,0);g.position.set(o[0],C.F,o[1]);g.rotation.y=C.rot;
  const E=C.eave,P30=30*Math.PI/180,P24=24*Math.PI/180;
  // plinths, walls with cornices and corner lesenes
  plinth41(g,M,-16.5,16.4,-7.9,9.8);plinth41(g,M,-8.25,3.87,9.6,13.5);plinth41(g,M,-9.25,4.17,-9.38,-7.7);plinth41(g,M,8.55,16.43,-12.75,-7.7);
  wallBlock41(g,M,-16.5,16.4,-7.9,9.8,E,[[-16.5,-7.9,1,1],[-16.5,9.8,1,-1],[16.4,-7.9,-1,1],[16.4,9.8,-1,-1]]);
  wallBlock41(g,M,-8.25,3.87,9.3,13.5,E,[[-8.25,13.5,1,-1],[3.87,13.5,-1,-1]]);wallBlock41(g,M,-9.25,4.17,-9.38,-7.5,E,[[-9.25,-9.38,1,1],[4.17,-9.38,-1,1]]);
  const SE=4.4;wallBlock41(g,M,8.55,16.43,-12.75,-7.6,SE,[[8.55,-12.75,1,1],[16.43,-12.75,-1,1]]);
  // roofs: copper hips on the nave and the sacristy, pedimented gables on the two side projections
  const R=hip41(-16.5,16.4,-7.9,9.8,E,P30,0.45),RS=hip41(8.55,16.43,-12.75,-7.6,SE,P30,0.35);const GT=gableV41(-8.25,3.87,4.0,13.5,E,P24,0.35),GN=gableV41(-9.25,4.17,-2.0,-9.38,E,P24,0.35);
  const roof=new THREE.Mesh(faceGeo41([...R.F,...RS.F,...GT.F,...GN.F],4),M.roof);roof.castShadow=true;roof.receiveShadow=true;g.add(roof);
  pediment41(g,M,GT,-8.25,3.87,13.5,E,P24,true);pediment41(g,M,GN,-9.25,4.17,-9.38,E,P24,true);
  // copper rolls on the ridge and the hips, gutters and snow guards on the long eaves
  const roll=(a,b,r)=>g.add(rod41(a,b,r||0.075,M.cu,8));roll([R.ua,R.yr+0.04,R.vm],[R.ub,R.yr+0.04,R.vm],0.09);
  for(const [cu,cv,eu] of [[R.u0,R.v0,R.ua],[R.u0,R.v1,R.ua],[R.u1,R.v0,R.ub],[R.u1,R.v1,R.ub]])roll([cu,R.ye+0.03,cv],[eu,R.yr+0.03,R.vm]);
  roll([RS.ua,RS.yr+0.03,RS.vm],[RS.ub,RS.yr+0.03,RS.vm],0.07);for(const [cu,cv,eu] of [[RS.u0,RS.v0,RS.ua],[RS.u0,RS.v1,RS.ua],[RS.u1,RS.v0,RS.ub],[RS.u1,RS.v1,RS.ub]])roll([cu,RS.ye+0.03,cv],[eu,RS.yr+0.03,RS.vm],0.06);
  roll([GT.um,GT.yr+0.03,GT.ve],[GT.um,GT.yr+0.03,5.0]);roll([GN.um,GN.yr+0.03,GN.ve],[GN.um,GN.yr+0.03,-3.0]);
  const t30=Math.tan(P30);for(const [v,sg,cuts] of [[R.v1,-1,[[R.u0,-8.6],[4.22,R.u1]]],[R.v0,1,[[R.u0,-9.6],[4.52,R.u1]]]]){g.add(rod41([R.u0+0.1,R.ye-0.06,v],[R.u1-0.1,R.ye-0.06,v],0.07,M.iron,6));
    for(const [a,b] of cuts){const d=0.62,vv=v+sg*d*Math.cos(P30),yy=R.ye+d*Math.sin(P30)+0.1;const aa=Math.max(a,R.u0+d+0.2),bb=Math.min(b,R.u1-d-0.2);if(bb-aa>1)g.add(rod41([aa,yy,vv],[bb,yy,vv],0.025,M.iron,5))}}
  // downpipes
  for(const [u,v] of [[-16.05,9.98],[-8.65,9.98],[4.27,9.98],[15.95,9.98],[-16.05,-8.08],[-9.65,-8.08],[4.57,-8.08],[16.6,-7.4]]){const y0=chG41(u,v);g.add(rod41([u,y0,v],[u,R.ye-0.25,v],0.055,M.iron,8));g.add(rod41([u,R.ye-0.25,v],[u,R.ye-0.08,v+(v>0?0.27:-0.27)],0.05,M.iron,6))}
  // roof ladders up to the ridge
  for(const [u,face] of [[6.0,1],[6.5,-1]]){const L=(R.v1-R.v0)/2/Math.cos(P30);const l=ladder41(M,L-0.3);l.position.set(u,R.ye+0.02,face>0?R.v1:R.v0);l.rotation.order='YXZ';l.rotation.y=face>0?0:Math.PI;l.rotation.x=P30;g.add(l)}
  // gold crosses at both ends of the ridge
  for(const u of [R.ua,R.ub]){const c=cross41(M,1.5);c.position.set(u,R.yr,R.vm);g.add(c)}
  // windows: tall arched ones with sandstone surrounds, small ones on the sacristy
  const ww=1.9,wh=4.0,ys=2.7;for(const u of [-12.4,7.0,12.3])chWin41(g,M,'S',u,9.8,ww,wh,ys);for(const u of [-5.3,0.9])chWin41(g,M,'S',u,13.5,ww,wh,ys);
  for(const u of [-12.9,6.4])chWin41(g,M,'N',u,-7.9,ww,wh,ys);for(const u of [-5.6,0.5])chWin41(g,M,'N',u,-9.38,ww,wh,ys);chWin41(g,M,'E',16.4,1.2,ww,wh,ys);
  for(const u of [10.6,14.4])chWin41(g,M,'N',u,-12.75,0.9,1.6,1.5);
  // sacristy door on its east end
  g.add(plane41(1.15,2.3,M.door,16.43+0.035,0.42+1.15,-10.2,Math.PI/2));
  // west portal: arched green door in a sandstone surround, hood and small pediment, granite steps, rose window above
  const vc=0.95,uw=-16.5;g.add(plane41(2.3,4.6,M.door,uw-0.035,0.42+2.3,vc,-Math.PI/2));
  for(const s of [-1,1]){g.add(bx(0.18,4.9,0.42,M.sand,uw-0.09,0.42+2.45,vc+s*1.38))}g.add(bx(0.4,0.32,3.5,M.trim,uw-0.2,5.5,vc));
  {const tri=gableTri(3.6,0.85,M.ped);tri.position.set(uw-0.05,5.66,vc);tri.rotation.y=-Math.PI/2;g.add(tri);const Lr=Math.hypot(1.9,0.45);for(const s of [-1,1]){const b=bx(0.34,0.2,Lr,M.trim,uw-0.17,5.66+0.45+0.05,vc+s*0.92);b.rotation.x=s*Math.atan2(0.85,1.8);g.add(b)}}
  g.add(plane41(1.7,1.7,M.rose,uw-0.035,7.15,vc,-Math.PI/2));
  {const gl=chG41(uw-1.2,vc);const n=Math.max(1,Math.ceil((0.42-gl)/0.17)),rise=(0.42-gl)/n;for(let k=0;k<n;k++){const top=0.42-k*rise,bot=gl-0.3,d=0.36*(k+1);g.add(texBox(d,top-bot,3.6+k*0.3,M.gran,uw-d/2,(top+bot)/2,vc,2.4,2.4))}}
  g.traverse(o=>{if(o.isMesh&&o.material!==M.win&&o.material!==M.door&&o.material!==M.rose&&o.material!==M.ocul){o.castShadow=true;o.receiveShadow=true}});
  scene.add(g);C.g=g;
  // gravel forecourt between the fence and the portal
  {const u0=-21.0,u1=-16.4,v0=-9.8,v1=11.8,nu=Math.ceil(u1-u0),nv=Math.ceil(v1-v0);const geo=new THREE.PlaneGeometry(u1-u0,v1-v0,nu,nv);geo.rotateX(-Math.PI/2);const p=geo.attributes.position,uv=geo.attributes.uv;
    for(let i=0;i<p.count;i++){const u=p.getX(i)+(u0+u1)/2,v=p.getZ(i)+(v0+v1)/2;p.setXYZ(i,u,chG41(u,v)+0.05,v);uv.setXY(i,u/2,v/2)}geo.computeVertexNormals();const gm=new THREE.Mesh(geo,M.gravel);gm.receiveShadow=true;g.add(gm)}
  buildChFence41(g,M);buildBellTower41(M)}
// stone gate pillars with copper caps
function chPillar41(g,M,u,v,h){const gl=chG41(u,v);g.add(texBox(0.78,0.34,0.78,M.gran,u,gl+0.1,v,2.4,2.4));g.add(texBox(0.6,h,0.6,M.gran,u,gl+0.27+h/2,v,2.4,2.4));const top=gl+0.27+h;
  g.add(bx(0.74,0.12,0.74,M.cu,u,top+0.06,v));const cap=new THREE.Mesh(new THREE.ConeGeometry(0.5,0.55,4),M.cu);cap.rotation.y=Math.PI/4;cap.position.set(u,top+0.12+0.275,v);cap.castShadow=true;g.add(cap);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.08,10,8),M.cu);b.position.set(u,top+0.72,v);g.add(b)}
// v42 (Jonas): the churchyard fence follows the sidewalk, the asphalt path along the south-west side, inside its edge;
// the gate stands where the gravel path to the church door leaves the sidewalk. A low granite plinth, iron railings on top.
// v43 (Jonas): the fence starts at the church wall, follows the sidewalk along Kungsgatan past the gate to the west path, runs up that
// and back east along the north path to the red house, so the whole churchyard is closed in. A small gate where the west path comes in.
const CHF42={W:[[-179.9,-65.24],[-180.2,-62.0],[-191,-62.55],[-207,-64.3],[-267,-64.7],[-296.2,-66.5],[-297.3,-90],[-297.4,-115.5],[-295.9,-126.4],[-268,-126.9],[-240,-127.3],[-215,-126.2],[-198,-124.6],[-191.3,-120.6]],
  gates:[{w:[-198.5,-61.6],gap:2.6,main:true},{w:[-296.6,-82.9],gap:1.7}],L:null};
function chFenceLine42(){const F=CHF42;if(F.L)return F;const L=F.W.map(([x,y])=>chL41(x,y)),n=L.length,N=[];
  for(let i=0;i+1<n;i++){const dx=L[i+1][0]-L[i][0],dy=L[i+1][1]-L[i][1],l=Math.hypot(dx,dy);let nx=-dy/l,ny=dx/l;const mx=(L[i][0]+L[i+1][0])/2,my=(L[i][1]+L[i+1][1])/2;if(nx*(0-mx)+ny*(0-my)<0){nx=-nx;ny=-ny}N.push([nx,ny])}
  const S=[0];for(let i=1;i<n;i++)S.push(S[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));
  const proj=(u,v)=>{let best=1e9,sg=0;for(let i=0;i+1<n;i++){const r=segDist(u,v,L[i][0],L[i][1],L[i+1][0],L[i+1][1]);if(r[0]<best){best=r[0];sg=S[i]+r[1]*(S[i+1]-S[i])}}return sg};
  F.G=F.gates.map(g=>{const [u,v]=chL41(g.w[0],g.w[1]);return {s:proj(u,v),gap:g.gap,main:!!g.main}}).sort((a,b)=>a.s-b.s);
  const mg=F.G.find(g=>g.main);F.L=L;F.N=N;F.S=S;F.sg=mg.s;F.gap=mg.gap;F.tot=S[n-1];
  F.runs=[];let a=0;for(const g of F.G){F.runs.push([a,g.s-g.gap/2]);a=g.s+g.gap/2}F.runs.push([a,F.tot]);
  // granite pillars only where the line really turns
  F.corners=[];for(let i=1;i<n-1;i++){const a1=Math.atan2(L[i][1]-L[i-1][1],L[i][0]-L[i-1][0]),a2=Math.atan2(L[i+1][1]-L[i][1],L[i+1][0]-L[i][0]);if(Math.abs(angDiff(a1,a2))>0.35)F.corners.push(S[i])}
  return F}
function chFenceAt42(s){const F=chFenceLine42(),L=F.L,S=F.S;let i=0;while(i<S.length-2&&S[i+1]<s)i++;const l=S[i+1]-S[i],t=clamp((s-S[i])/l,0,1);const du=(L[i+1][0]-L[i][0])/l,dv=(L[i+1][1]-L[i][1])/l;return {u:L[i][0]+(L[i+1][0]-L[i][0])*t,v:L[i][1]+(L[i+1][1]-L[i][1])*t,du,dv,nu:F.N[i][0],nv:F.N[i][1]}}
function buildChFence41(g,M){const F=chFenceLine42();const bars=[],posts=[];const PH=0.42;const tg=new THREE.Group();
  const piece=(a,b)=>{const A=chFenceAt42(a),B=chFenceAt42(b);const ga=chG41(A.u,A.v),gb=chG41(B.u,B.v);const L=Math.hypot(B.u-A.u,B.v-A.v);if(L<0.05)return;const top=Math.max(ga,gb)+PH,bot=Math.min(ga,gb)-0.2;
    const p=texBox(L+0.02,top-bot,0.38,M.gran,(A.u+B.u)/2,(top+bot)/2,(A.v+B.v)/2,2.4,2.4);p.rotation.y=-Math.atan2(B.v-A.v,B.u-A.u);tg.add(p);
    const cap=bx(L+0.04,0.07,0.46,M.gran,(A.u+B.u)/2,top+0.035,(A.v+B.v)/2);cap.rotation.y=p.rotation.y;tg.add(cap);
    for(const yy of [0.16,0.98])tg.add(rod41([A.u,top+yy,A.v],[B.u,top+yy,B.v],0.02,M.iron,5));
    const n=Math.max(1,Math.round(L/0.13));for(let k=0;k<n;k++){const t=(k+0.5)/n;bars.push([A.u+(B.u-A.u)*t,top,A.v+(B.v-A.v)*t])}};
  for(const [a,b] of F.runs){if(b-a<0.2)continue;const cuts=[a];for(const s of F.S)if(s>a+0.3&&s<b-0.3)cuts.push(s);cuts.push(b);
    for(let c=0;c+1<cuts.length;c++){const s0=cuts[c],s1=cuts[c+1],m=Math.max(1,Math.ceil((s1-s0)/2.4));for(let k=0;k<m;k++){piece(s0+(s1-s0)*k/m,s0+(s1-s0)*(k+1)/m);if(k)posts.push(s0+(s1-s0)*k/m)}}}
  const im=new THREE.InstancedMesh(new THREE.BoxGeometry(0.022,1.04,0.022),M.iron,bars.length),sp=new THREE.InstancedMesh(new THREE.ConeGeometry(0.03,0.12,4),M.iron,bars.length);const m4=new THREE.Matrix4();
  bars.forEach((p,i)=>{m4.makeTranslation(p[0],p[1]+0.07+0.52,p[2]);im.setMatrixAt(i,m4);m4.makeTranslation(p[0],p[1]+1.17,p[2]);sp.setMatrixAt(i,m4)});im.castShadow=true;im.computeBoundingSphere();sp.computeBoundingSphere();g.add(im,sp);
  for(const s of posts){const P2=chFenceAt42(s),gl=chG41(P2.u,P2.v);tg.add(bx(0.06,1.2,0.06,M.iron,P2.u,gl+PH+0.6,P2.v))}
  // granite pillars with copper caps at the ends, the corners and either side of each gate
  for(const s of [0,F.tot,...F.G.flatMap(q=>[q.s-q.gap/2-0.32,q.s+q.gap/2+0.32]),...F.corners]){const P2=chFenceAt42(s);chPillar41(tg,M,P2.u,P2.v,F.G.some(q=>q.main&&Math.abs(s-q.s)<q.gap)?1.9:1.3)}
  // all of that as one mesh per material (it is a long fence)
  mergeByMat43(tg,g);
  // the gate leaves stand open, swung in towards the church
  const G=chFenceAt42(F.sg);for(const side of [-1,1]){const hs=F.sg+side*(F.gap/2-0.02),H=chFenceAt42(hs),L=F.gap/2-0.06,gl=chG41(H.u,H.v);const leaf=new THREE.Group();leaf.position.set(H.u,gl+0.02,H.v);
    const du=-side*G.du,dv=-side*G.dv;let ang=-Math.atan2(dv,du);const op=1.2;const tip=a=>[Math.cos(a),-Math.sin(a)];ang+=(tip(ang+op)[0]*G.nu+tip(ang+op)[1]*G.nv>0)?op:-op;leaf.rotation.y=ang;
    for(const yy of [0.15,0.6,1.3])leaf.add(bx(L,0.04,0.03,M.iron,L/2,yy,0));leaf.add(bx(0.04,1.5,0.04,M.iron,0,0.75,0));leaf.add(bx(0.04,1.5,0.04,M.iron,L,0.75,0));
    for(let z=0.12;z<L;z+=0.12)leaf.add(bx(0.02,1.3,0.02,M.iron,z,0.75,0));const ring=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.015,5,16),M.iron);ring.position.set(L/2,0.95,0);leaf.add(ring);g.add(leaf)}}
// the red wooden bell tower north of the church: tapered boarded body, louvred belfry, ogee copper cap with gold cross
function buildBellTower41(M){const B=CH41.BT,g0=groundAt(B.x,B.y),grp=new THREE.Group();grp.position.set(B.x,g0,B.y);grp.rotation.y=CH41.rot;
  const sq=(geo)=>{geo.rotateY(Math.PI/4);const n=geo.toNonIndexed();n.computeVertexNormals();return n};const suv=(geo,su,sv)=>{const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*su,uv.getY(i)*sv);return geo};
  grp.add(texBox(4.3,0.9,4.3,M.gran,0,-0.05,0,2.4,2.4));
  const sk=new THREE.Mesh(suv(sq(new THREE.CylinderGeometry(1.86*Math.SQRT2,2.1*Math.SQRT2,0.55,4,1)),7,0.3),M.red);sk.position.y=0.4+0.275;grp.add(sk);
  const body=new THREE.Mesh(suv(sq(new THREE.CylinderGeometry(1.3*Math.SQRT2,1.86*Math.SQRT2,6.2,4,1,true)),6.4,3.1),M.red);body.position.y=0.4+3.1;grp.add(body);
  grp.add(bx(3.0,0.18,3.0,M.white,0,6.6,0));grp.add(texBox(2.7,2.9,2.7,M.red,0,6.6+1.45,0,2,2));
  for(const [x,z] of [[-1,-1],[-1,1],[1,-1],[1,1]])grp.add(bx(0.14,2.9,0.14,M.white,x*1.36,6.6+1.45,z*1.36));
  for(const f of ['S','N','E','W']){const F=FACE41[f];grp.add(plane41(1.05,1.9,M.louvre,F[0]*1.37,8.05,F[2]*1.37,F[3]))}
  grp.add(bx(3.3,0.16,3.3,M.white,0,9.56,0));grp.add(bx(3.1,0.1,3.1,M.white,0,9.42,0));
  const prof=[[0,0],[1.62,0],[1.66,0.12],[1.4,0.45],[1.05,0.9],[0.7,1.35],[0.55,1.65],[0.6,1.85],[0.62,2.0],[0.56,2.2],[0.42,2.55],[0.26,2.95],[0.14,3.35],[0.07,3.8],[0.04,4.05],[0,4.1]].map(p=>new THREE.Vector2(p[0]*Math.SQRT2,p[1]));
  const capG=new THREE.LatheGeometry(prof,4);capG.rotateY(Math.PI/4);const cn=capG.toNonIndexed();cn.computeVertexNormals();suv(cn,3,1);const cap=new THREE.Mesh(cn,M.roof);cap.position.y=9.64;grp.add(cap);
  const cr=cross41(M,1.1);cr.position.y=9.64+3.95;grp.add(cr);
  const door=plane41(1.0,2.0,vmat('btDoor41',()=>new THREE.MeshStandardMaterial({color:0x4a2a1c,roughness:0.85})),0,1.45,1.86-0.0887*1.05+0.03);door.rotation.x=-0.0885;grp.add(door);
  grp.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(grp);CH41.bt=grp}
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{buildChurch41()}catch(e){console.error('church41',e)}return r}}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli')return w;const B=CH41.BT;if(Math.abs(x-B.x)>4||Math.abs(y-B.y)>4)return null;
  const [u,v]=chL41(x,y),[bu,bv]=chL41(B.x,B.y);if(Math.abs(u-bu)<2.0+r*0.5&&Math.abs(v-bv)<2.0+r*0.5&&P.h<groundAt(B.x,B.y)+9.5)return 'bld';return null}}
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);return out.filter(t=>{if(Math.abs(t.x+172)>60||Math.abs(t.y+80)>60)return true;const [u,v]=chL41(t.x,t.y);
  if(u>-23&&u<19&&v>-15&&v<16)return false;return Math.hypot(t.x-CH41.BT.x,t.y-CH41.BT.y)>5})}}
// Jonas: the notice board outside the church says "the end is nigh"
function chSignTex41(){const W=560,H=400,c=cvs41(W,H),g=c.getContext('2d'),r=mulberry32(4109);g.fillStyle='#16191a';g.fillRect(0,0,W,H);
  for(let i=0;i<60;i++)blob41(g,W,r()*W,r()*H,10+r()*50,`rgba(${r()<0.5?'60,66,64':'0,0,0'},${(0.05+r()*0.1).toFixed(3)})`);
  g.strokeStyle='#cfc8b4';g.lineWidth=5;g.strokeRect(14,14,W-28,H-28);g.lineWidth=1.5;g.strokeRect(24,24,W-48,H-48);
  g.fillStyle='#d8b14a';g.fillRect(W/2-3,38,6,34);g.fillRect(W/2-13,47,26,6);
  g.fillStyle='#ecebe4';g.textAlign='center';g.textBaseline='middle';g.font='600 26px Georgia, "Times New Roman", serif';g.fillText(tr('VAXHOLMS KYRKA','VAXHOLM CHURCH'),W/2,96);
  g.fillStyle='rgba(207,200,180,0.7)';g.fillRect(150,120,W-300,2);g.fillStyle='#f4f2ea';g.font='bold 64px Georgia, "Times New Roman", serif';
  const L=tr(['SLUTET','ÄR NÄRA'],['THE END','IS NIGH']);g.fillText(L[0],W/2,182);g.fillText(L[1],W/2,252);
  g.fillStyle='rgba(207,200,180,0.7)';g.fillRect(150,296,W-300,2);g.fillStyle='#d8d4c6';g.font='22px Georgia, "Times New Roman", serif';g.fillText(tr('Högmässa söndag kl 11 · Alla välkomna','High Mass Sunday at 11 · All welcome'),W/2,330);
  grain41(g,W,H,8,r);const t=ctex41(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
function chSign41(g,M){const F=chFenceLine42(),A=chFenceAt42(F.sg-F.gap/2-1.9);const u=A.u+A.nu*0.75,v=A.v+A.nv*0.75,gl=chG41(u,v);const s=new THREE.Group();s.position.set(u,gl,v);s.rotation.y=Math.atan2(-A.nu,-A.nv);
  const wood=vmat('chSignWood41',()=>new THREE.MeshStandardMaterial({color:0x22201c,roughness:0.8}));
  for(const x of [-0.66,0.66])s.add(bx(0.09,2.15,0.09,wood,x,1.07,-0.02));s.add(bx(1.46,1.06,0.06,wood,0,1.45,0));
  const f=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.0),new THREE.MeshStandardMaterial({map:chSignTex41(),roughness:0.7}));f.position.set(0,1.45,0.035);s.add(f);CH41.signFace=f;
  const rf=bx(1.66,0.04,0.36,M.cu,0,2.05,0.02);rf.rotation.x=0.32;s.add(rf);s.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.add(s);
  const p=chW41(u-A.nu*1.5,v-A.nv*1.5);CH41.sign={kind:'chsign41',name:'',x:p[0],y:p[1],r:2.4};POIS.push(CH41.sign)}
{const _bc=buildChurch41;buildChurch41=function(){_bc();try{chSign41(CH41.g,CH41.M)}catch(e){console.error('church sign41',e)}}}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='chsign41')return tr('Läs anslagstavlan','Read the notice board');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='chsign41')return _ip(p);toast(tr('Anslagstavlan vid kyrkan','The church notice board'),tr('Med stora vita bokstäver: SLUTET ÄR NÄRA. Under, med mindre text: Högmässa söndag kl 11. Alla välkomna.','In big white letters: THE END IS NIGH. Underneath, in smaller letters: High Mass Sunday at 11. All welcome.'),'#d8b14a');return true}}
// stand on the concrete gun platform rather than the hill under it
{const _s=surfAt;surfAt=function(x,y,curH){const h=_s(x,y,curH);const G=GUN41;if(G.base!=null&&Math.abs(x-G.x)<3.5&&Math.abs(y-G.y)<3.5&&Math.hypot(x-G.x,y-G.y)<3.3)return Math.max(h,G.base);return h}}
// ---------- v41: road ditches (Jonas): grassy V-ditches beside country roads outside the built-up areas, cut into the terrain with a mask, wet bottoms with reeds ----------
const DITCH41={runs:[],grid:new Map(),G:8,ok:false,step:1.5,types:new Set(['secondary','tertiary','unclassified','residential'])};
const PROF41=[[0.2,-0.1],[0.9,-0.45],[1.25,-0.6],[1.55,-0.6],[1.95,-0.42],[2.6,-0.1]];
// the trough as built: flat lips tucked just under the terrain on both sides, so a low view through the cut never looks underneath the ground
const PROFX41=[[-0.6,'L'],[0.18,'L'],[0.2,-0.1],[0.9,-0.45],[1.25,-0.6],[1.55,-0.6],[1.95,-0.42],[2.6,-0.1],[2.62,'L'],[4.6,'L']];
// height of the drawn terrain mesh (3.2 m grid, split along the (i+1,j)-(i,j+1) diagonal), which differs a little from the smooth groundAt
function terrMeshH41(x,y){const fx=x/TV,fy=y/TV,i=Math.floor(fx),j=Math.floor(fy),u=fx-i,v=fy-j;const h=(a,b)=>groundAt(a*TV,b*TV);if(u+v<=1){const h00=h(i,j);return h00+u*(h(i+1,j)-h00)+v*(h(i,j+1)-h00)}const h11=h(i+1,j+1);return h11+(1-u)*(h(i,j+1)-h11)+(1-v)*(h(i+1,j)-h11)}
function prof41(s){if(s<=PROF41[0][0]||s>=PROF41[PROF41.length-1][0])return 0;for(let i=1;i<PROF41.length;i++)if(s<=PROF41[i][0]){const a=PROF41[i-1],b=PROF41[i];return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])}return 0}
function ditchZoneOff41(x,y){if(Math.hypot(x-KH41.x,y-KH41.y)<48||Math.hypot(x+172,y+80)<42)return true;for(const R of ROCKS41){if(!R.bb41){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<R.P.length;i+=2){a=Math.min(a,R.P[i]);b=Math.min(b,R.P[i+1]);c=Math.max(c,R.P[i]);d=Math.max(d,R.P[i+1])}R.bb41=[a-8,b-8,c+8,d+8]}const B=R.bb41;if(x>B[0]&&x<B[2]&&y>B[1]&&y<B[3])return true}return false}
function ditchOk41(x,y,rd){if(!inReg(x,y,30))return false;const c=covAt(x,y);if(c===C_WATER||c===C_RES||c===C_PAVED||c===C_SAND||c===C_ROCK||c===C_WET)return false;
  if(groundAt(x,y)<0.9||shoreD(x,y)<7||bldDist41(x,y)<7||onPier(x,y)||ditchZoneOff41(x,y))return false;
  for(const r of roadsIn(x-8,y-8,x+8,y+8)){if(r===rd)continue;const p=r.pts,lim=(r.w||3)/2+2.9;for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],bx2=p[k+2],by=p[k+3];if(Math.min(ax,bx2)>x+lim||Math.max(ax,bx2)<x-lim||Math.min(ay,by)>y+lim||Math.max(ay,by)<y-lim)continue;if(segDist(x,y,ax,ay,bx2,by)[0]<lim)return false}}
  return true}
function buildDitches41(){const D=DITCH41;D.ok=true;const st=D.step;let n=0;
  for(const rd of ROADS){if(!D.types.has(rd.type)||rd.bridge||rd.tunnel||rd.layer)continue;const p=rd.pts,hw=(rd.hw||rd.w/2||2.5);
    // resample the centre line every step metres with smoothed tangents
    const S=[];let acc=0;for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],dx=p[k+2]-ax,dy=p[k+3]-ay,L=Math.hypot(dx,dy);if(L<1e-3)continue;let t=k===0?0:(st-acc);while(t<=L){S.push([ax+dx*t/L,ay+dy*t/L]);t+=st}acc=L-(t-st)}
    if(S.length<8)continue;const T=S.map((q,i)=>{const a=S[Math.max(0,i-2)],b=S[Math.min(S.length-1,i+2)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [dx/l,dy/l]});
    for(const side of [-1,1]){let run=null;const flush=()=>{if(run&&run.s.length*st>=10){D.runs.push(run);n+=run.s.length}run=null};
      for(let i=0;i<S.length;i++){const nx=-T[i][1]*side,ny=T[i][0]*side,x=S[i][0],y=S[i][1];const cx=x+nx*(hw+1.4),cy=y+ny*(hw+1.4);
        const ok=ditchOk41(cx,cy,rd)&&ditchOk41(x+nx*(hw+2.7),y+ny*(hw+2.7),rd)&&Math.abs(groundAt(x+nx*(hw+2.6),y+ny*(hw+2.6))-groundAt(x+nx*(hw+0.2),y+ny*(hw+0.2)))<1.1;
        if(ok){if(!run)run={hw,s:[]};run.s.push({x,y,nx,ny,cx,cy})}else flush()}flush()}}
  // taper the ends and index the centre points
  D.runs.forEach((R,ri)=>{const N=R.s.length;R.s.forEach((q,i)=>{const e=Math.min(i,N-1-i)*D.step;q.k=sstep(0,3.5,e);q.wet=nt(q.cx*0.045+11,q.cy*0.045+5)>0.52;q.d=i*D.step;const key=gk(Math.floor(q.cx/D.G),Math.floor(q.cy/D.G));let a=D.grid.get(key);if(!a)D.grid.set(key,a=[]);a.push(ri*65536+i)})});
  console.log('ditches41',D.runs.length,'runs',n,'samples')}
// depth of the ditch below the terrain at x,y (0 outside); cutOnly: only inside the part where the terrain is cut away
function ditchDepth41(x,y,cutOnly){const D=DITCH41;if(!D.ok||!D.runs.length)return 0;const gi=Math.floor(x/D.G),gj=Math.floor(y/D.G);let best=0;
  for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){const a=D.grid.get(gk(gi+di,gj+dj));if(!a)continue;for(const code of a){const R=D.runs[code>>16],q=R.s[code&65535];
      const dx=x-q.x,dy=y-q.y,al=-dx*q.ny+dy*q.nx;if(Math.abs(al)>D.step*0.55)continue;const s=dx*q.nx+dy*q.ny-R.hw;if(cutOnly&&(s<0.55||s>2.25))continue;const d=(-0.12+(prof41(s)+0.12)*q.k)*(s>0.2&&s<2.6?1:0);if(d<best)best=d}}
  return best}
function ditchTex41(){if(DITCH41.tex)return DITCH41.tex;const W=64,H=256,c=cvs41(W,H),g=c.getContext('2d'),r=mulberry32(4110);g.fillStyle='#d8d8d0';g.fillRect(0,0,W,H);
  for(let i=0;i<900;i++){const x=r()*W,y=r()*H,l=3+r()*12,v=r();g.strokeStyle=v<0.4?'rgba(150,150,140,0.55)':v<0.75?'rgba(250,250,240,0.5)':'rgba(120,110,90,0.45)';g.lineWidth=0.8+r();g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-0.5)*4,y-l);g.stroke()}
  grain41(g,W,H,16,r);const t=ctex41(c,false);t.colorSpace=THREE.SRGBColorSpace;DITCH41.tex=t;return t}
function ditchMats41(){if(DITCH41.M)return DITCH41.M;const m=new THREE.MeshStandardMaterial({map:ditchTex41(),vertexColors:true,roughness:0.96,side:THREE.DoubleSide});ENV_MATS.push(m);
  const w=new THREE.MeshStandardMaterial({color:0x29332e,roughness:0.06,metalness:0.25,transparent:true,opacity:0.88,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});ENV_MATS.push(w);DITCH41.M={m,w};return DITCH41.M}
const s2l41=v=>Math.pow(v/255,2.2);
function ditchChunk41(res,x0,y0){const D=DITCH41,x1=x0+TS,y1=y0+TS;const M=ditchMats41();
  // pieces of runs whose centre points fall in this chunk, overlapping one sample into the neighbours
  const pieces=[];D.runs.forEach((R,ri)=>{let a=-1;for(let i=0;i<=R.s.length;i++){const q=R.s[i];const inn=q&&q.cx>=x0&&q.cx<x1&&q.cy>=y0&&q.cy<y1;if(inn&&a<0)a=i;if(!inn&&a>=0){pieces.push([R,Math.max(0,a-1),Math.min(R.s.length-1,i)]);a=-1}}});
  if(!pieces.length)return null;
  const pos=[],col=[],uv=[],idx=[],wpos=[],widx=[];const reeds=[];const PX=PROFX41,NP=PX.length;
  for(const [R,a,b] of pieces){const base=pos.length/3;for(let i=a;i<=b;i++){const q=R.s[i];
      for(let j=0;j<NP;j++){const s=PX[j][0],x=q.x+q.nx*(R.hw+s),y=q.y+q.ny*(R.hw+s),g=groundAt(x,y);const lip=PX[j][1]==='L';const d=lip?0:(j===2||j===7)?-0.1:(-0.12+(PX[j][1]+0.12)*q.k);pos.push(x,lip?terrMeshH41(x,y)-0.07:g+d,y);uv.push((s+0.6)/5.2,q.d/3);
        const gc=groundColor(x,y,covAt(x,y),g,0.1);const sh=(j===4||j===5)?0.62:(j===3||j===6)?0.85:1.0,br=(j===4||j===5)?1.08:1;col.push(s2l41(gc[0])*sh*br*1.15,s2l41(gc[1])*sh*1.15,s2l41(gc[2])*sh*0.95*1.15)}
      if(i<b)for(let j=0;j<NP-1;j++){const p0=base+(i-a)*NP+j,p1=p0+NP;idx.push(p0,p1,p0+1,p0+1,p1,p1+1)}
      if(q.wet&&q.k>0.5){const wb=wpos.length/3;for(const s of [1.12,1.68]){const x=q.x+q.nx*(R.hw+s),y=q.y+q.ny*(R.hw+s);wpos.push(x,groundAt(x,y)-0.12+(-0.53+0.12)*q.k,y)}
        const nq=R.s[i+1];if(i<b&&nq&&nq.wet&&nq.k>0.5)widx.push(wb,wb+2,wb+1,wb+1,wb+2,wb+3);
        if(hash2(Math.round(q.cx*3),Math.round(q.cy*3),77)>0.45)reeds.push([q.x+q.nx*(R.hw+1.2+hash2(i,7,78)*0.6),q.y+q.ny*(R.hw+1.2+hash2(i,7,79)*0.6),q.k])}}}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,M.m);mesh.receiveShadow=true;res.grp.add(mesh);res.disp.push(geo);
  if(widx.length){const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wpos,3));wg.setIndex(widx);wg.computeVertexNormals();const wm=new THREE.Mesh(wg,M.w);wm.receiveShadow=true;res.grp.add(wm);res.disp.push(wg)}
  if(reeds.length&&typeof reedGeo==='function'){if(!DITCH41.rg)DITCH41.rg=reedGeo();const im=new THREE.InstancedMesh(DITCH41.rg,M_TREE,reeds.length);const m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),s3=new THREE.Vector3(),p3=new THREE.Vector3(),yA=new THREE.Vector3(0,1,0);
    reeds.forEach(([x,y,k],i)=>{const sc=0.38+hash2(Math.round(x*5),Math.round(y*5),80)*0.3;q4.setFromAxisAngle(yA,hash2(Math.round(x*7),Math.round(y*7),81)*TAU);p3.set(x,groundAt(x,y)-0.12+(-0.58+0.12)*k,y);s3.set(sc,sc*(0.8+0.5*hash2(i,3,82)),sc);m4.compose(p3,q4,s3);im.setMatrixAt(i,m4)});im.castShadow=true;im.receiveShadow=true;res.grp.add(im)}
  // the mask that cuts the terrain open over the ditch
  const N=512,sc=N/TS,cv=cvs41(N,N),g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,N,N);g.strokeStyle='#fff';g.lineCap='butt';g.lineJoin='round';g.lineWidth=1.7*sc;let any=false;
  for(const R of D.runs){let inb=false;for(const q of R.s)if(q.cx>x0-6&&q.cx<x1+6&&q.cy>y0-6&&q.cy<y1+6){inb=true;break}if(!inb)continue;any=true;g.beginPath();R.s.forEach((q,i)=>{const X=(q.cx-x0)*sc,Y=(q.cy-y0)*sc;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke()}
  if(!any)return null;const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t}
{const _bc=buildChunk;buildChunk=function(ci,cj){if(!DITCH41.ok){try{buildDitches41()}catch(e){console.error('ditch41 build',e);DITCH41.ok=true}}const res=_bc(ci,cj);
  try{if(res.mat&&DITCH41.runs.length){const t=ditchChunk41(res,ci*TS,cj*TS);if(t){res.disp.push(t);const mat=res.mat,ob=mat.onBeforeCompile;
        mat.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);sh.uniforms.tD41={value:t};sh.fragmentShader='uniform sampler2D tD41;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n  if(texture2D(tD41,vMapUv).r>0.5)discard;')};
        const ok=mat.customProgramCacheKey;mat.customProgramCacheKey=()=>(ok?ok.call(mat):'')+'+d41';mat.needsUpdate=true}}}catch(e){console.error('ditch41 chunk',e)}return res}}
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);if(!DITCH41.runs.length)return out;return out.filter(t=>ditchDepth41(t.x,t.y,false)>-0.05)}}
{const _s=surfAt;surfAt=function(x,y,curH){const h=_s(x,y,curH);if(!DITCH41.runs.length)return h;const g=groundAt(x,y);if(h>g+0.05)return h;const d=ditchDepth41(x,y,true);return d<0?g+d:h}}

// bunker and blockhouse floor heights need the finished terrain (rock hill included), so they are worked out after the world is decoded
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{for(const B of BUNKS41)if(B.init)B.init()}catch(e){console.error('bunk41 init',e)}return r}}
// ---------- v41 (Jonas): the islands with no bridge, car ferry or Waxholm boat get boats, quads and off-road motorcycles, and hidden bottles of moonshine ----------
function lonelyIslands41(){const N=CW*CHH,L=new Int32Array(N).fill(-1),sz=[],edge=[],q=new Int32Array(N);let nc=0;
  for(let k=0;k<N;k++){if(L[k]>=0||COV[k]===C_WATER)continue;let h=0,t=0,c=0,e=false;q[t++]=k;L[k]=nc;while(h<t){const a=q[h++];c++;const i=a%CW,j=(a/CW)|0;if(i===0||j===0||i===CW-1||j===CHH-1)e=true;
      for(const b of [i>0?a-1:-1,i<CW-1?a+1:-1,j>0?a-CW:-1,j<CHH-1?a+CW:-1]){if(b<0||L[b]>=0||COV[b]===C_WATER)continue;L[b]=nc;q[t++]=b}}sz.push(c);edge.push(e);nc++}
  const lab=(x,y)=>{const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);return i<0||j<0||i>=CW||j>=CHH?-1:L[j*CW+i]};
  const labNear=(x,y,r)=>{let l=lab(x,y);if(l>=0)return l;for(let d=CS;d<=r;d+=CS)for(let k=0;k<12;k++){const a=k/12*TAU;l=lab(x+Math.cos(a)*d,y+Math.sin(a)*d);if(l>=0)return l}return -1};
  const par=sz.map((_,i)=>i),f=i=>{while(par[i]!==i)i=par[i]=par[par[i]];return i},un=(a,b)=>{a=f(a);b=f(b);if(a!==b)par[a]=b};
  const big=new Set();for(const rd of ROADS){const p=rd.pts;let last=-1;for(let k=0;k+3<p.length;k+=2){const L2=Math.hypot(p[k+2]-p[k],p[k+3]-p[k+1]);for(let t=0;t<=L2;t+=2){const l=lab(p[k]+(p[k+2]-p[k])*t/L2,p[k+1]+(p[k+3]-p[k+1])*t/L2);if(l>=0){if(last>=0&&last!==l)un(last,l);last=l}}}
    if(rd.type==='secondary'||rd.type==='tertiary'||rd.type==='primary'){const m=(p.length>>2)*2,l=lab(p[m],p[m+1]);if(l>=0)big.add(l)}}
  const served=new Set();const mark=(x,y)=>{const l=labNear(x,y,60);if(l>=0)served.add(f(l))};
  for(const F of FERRYL){if(!(F.car||/Oxdjup|Tynning|Vaxholmsleden|Rindö/.test(F.name)))continue;const p=F.pts;mark(p[0],p[1]);mark(p[p.length-2],p[p.length-1])}
  for(const ln of WAX_LINES)for(const st of ln.stops){if(typeof st==='string'){for(const t of TERMS)if(t.name===st)mark(t.x,t.y)}else mark(st.x,st.y)}
  for(let i=0;i<nc;i++)if(edge[i]||big.has(i))served.add(f(i));
  const out=[];const cx=new Float64Array(nc),cy=new Float64Array(nc);for(let k=0;k<N;k++){const l=L[k];if(l<0)continue;cx[l]+=k%CW;cy[l]+=(k/CW)|0}
  for(let i=0;i<nc;i++){if(served.has(f(i))||sz[i]*CS*CS<3000)continue;out.push({id:i,area:sz[i]*CS*CS,x:REG.x0+(cx[i]/sz[i]+0.5)*CS,y:REG.y0+(cy[i]/sz[i]+0.5)*CS})}
  out.sort((a,b)=>b.area-a.area);return {L,lab,out}}
// a spot on dry, flat land on island id: by a summer house when there is one
function islSpot41(I,isl,rx,tries,near){for(let n=0;n<tries;n++){let x,y;if(near&&near.length&&rx()<0.75){const b=near[Math.floor(rx()*near.length)],a=rx()*TAU,d=5+rx()*9;x=b.cx+Math.cos(a)*d;y=b.cy+Math.sin(a)*d}
    else{const a=rx()*TAU,d=Math.sqrt(rx())*Math.sqrt(isl.area/Math.PI)*0.9;x=isl.x+Math.cos(a)*d;y=isl.y+Math.sin(a)*d}
    if(I.lab(x,y)!==isl.id)continue;const g=groundAt(x,y);if(g<0.6||shoreD(x,y)<4)continue;if(Math.abs(groundAt(x+1.5,y)-groundAt(x-1.5,y))>0.6||Math.abs(groundAt(x,y+1.5)-groundAt(x,y-1.5))>0.6)continue;
    if(buildingAt(x,y,1.6)||onPier(x,y)||VEH.some(v=>Math.abs(v.x-x)<4&&Math.abs(v.y-y)<4))continue;return [x,y]}return null}
// a mooring on the island's shore: off the end of one of its jetties, or just off the beach
function islMoor41(I,isl,rx){const piers=PIERS.filter(p=>!p.closed&&p.n>=2&&(I.lab(p.pts[0],p.pts[1])===isl.id||I.lab(p.pts[p.pts.length-2],p.pts[p.pts.length-1])===isl.id));
  for(let n=0;n<10&&piers.length;n++){const p=piers[Math.floor(rx()*piers.length)],k=p.pts.length;let ex=p.pts[k-2],ey=p.pts[k-1],bx2=p.pts[k-4],by=p.pts[k-3];if(groundAt(p.pts[0],p.pts[1])<groundAt(ex,ey)){ex=p.pts[0];ey=p.pts[1];bx2=p.pts[2];by=p.pts[3]}
    const L=Math.hypot(ex-bx2,ey-by)||1,ux=(ex-bx2)/L,uy=(ey-by)/L;for(const sd of [1,-1]){const x=ex-ux*2+(-uy)*sd*(p.hw+1.6),y=ey-uy*2+ux*sd*(p.hw+1.6);if(groundAt(x,y)<-0.7&&!onPier(x,y)&&!VEH.some(v=>Math.hypot(v.x-x,v.y-y)<5))return [x,y,Math.atan2(uy,ux)]}}
  const R=Math.sqrt(isl.area/Math.PI);for(let n=0;n<60;n++){const a=rx()*TAU;let x=isl.x,y=isl.y,ok=false;for(let d=R*0.3;d<R*3+40;d+=1.5){x=isl.x+Math.cos(a)*d;y=isl.y+Math.sin(a)*d;if(I.lab(x,y)!==isl.id&&groundAt(x,y)<-0.9&&shoreD(x,y)<-3){ok=true;break}}
    if(!ok||onPier(x,y)||VEH.some(v=>Math.hypot(v.x-x,v.y-y)<6))continue;const nx=groundAt(x+2,y)-groundAt(x-2,y),ny=groundAt(x,y+2)-groundAt(x,y-2);return [x,y,Math.atan2(ny,nx)+Math.PI/2]}return null}
const ISL41={list:[],bottles:[],stats:{}};
function populateIslands41(){const I=lonelyIslands41();const rx=mulberry32(4142);let nb=0,nq=0,ne=0,nm=0;ISL41.list=I.out;
  for(const isl of I.out){const houses=BLD.filter(b=>Math.abs(b.cx-isl.x)<600&&Math.abs(b.cy-isl.y)<600&&I.lab(b.cx,b.cy)===isl.id);isl.houses=houses.length;
    // a boat or two moored at every island big enough to land on
    const boats=isl.area>120000?3:isl.area>25000?2:1;for(let k=0;k<boats;k++){const m=islMoor41(I,isl,rx);if(!m)break;const v=makeVeh('boat',m[0],m[1],m[2],rx);if(rx()<0.3)boatKind(v,'speed',rx);VEH.push(v);vAdd(v);nb++}
    // quads and off-road motorcycles on the larger ones
    if(isl.area>=20000){const nv=isl.area>250000?4:isl.area>80000?3:isl.area>40000?2:1;for(let k=0;k<nv;k++){const p=islSpot41(I,isl,rx,80,houses);if(!p)break;const quad=(k+isl.id)%2===0;
        const v=makeVeh('mc',p[0],p[1],rx()*TAU,rx);if(quad){v.kind2='quad';v.model=pick(['ATV 300','ATV 450','4x4 350'],rx);v.col=pick([0x3a4a2a,0x8a1a14,0x1d4fb0,0x2a2a2a,0xd0a020],rx);v.spec=SPEC2.quad41;v.fuel=6+Math.round(rx()*8);v.max=15;nq++}
        else{v.model=pick(['Enduro 250','Enduro 350','Enduro 510'],rx);v.col=pick([0xd8d0c0,0xc0281e,0x1a3a7a,0xe8c020],rx);v.fuel=4+Math.round(rx()*6);v.max=10;ne++}VEH.push(v);vAdd(v)}}
    // moonshine: a bottle or two tucked away by a house, a boathouse or out in the trees
    if(isl.area>=6000){const nbt=isl.area>150000?3:isl.area>40000?2:1;for(let k=0;k<nbt;k++){const p=islSpot41(I,isl,rx,60,houses);if(!p)break;ISL41.bottles.push({x:p[0],y:p[1],a:rx()*TAU,taken:false});nm++}}}
  ISL41.stats={islands:I.out.length,boats:nb,quads:nq,enduros:ne,bottles:nm};console.log('islands41',JSON.stringify(ISL41.stats))}
SPEC2.quad41={max:21,top:19.5,acc:9.5,brk:9,turn:1.35,r:1.0};
// moonshine (hembränt brännvin): a clear bottle with a cork and a handwritten paper label
ITEMS.moonshine={sv:'hembränt brännvin',en:'moonshine',drink:6,alc:4};if(ARMP.vodka)ARMP.moonshine=ARMP.vodka;GRIP.moonshine={g:0.1,r:0.037};
SIP_L.moonshine=['Det bränner hela vägen ner och luktar jäst. Någon på ön kan sin sak, nästan.','It burns all the way down and smells of yeast. Someone on this island knows what they are doing, almost.'];
if(typeof THROW_L!=='undefined')THROW_L.moonshine=[['Flaskan studsar i mossan. Korken håller.','The bottle bounces on the moss. The cork holds.']];if(typeof SPLASH_COL!=='undefined')SPLASH_COL.moonshine=0xeef2f0;
function moonLabelTex41(){if(ISL41.lt)return ISL41.lt;const W=256,H=96,c=cvs41(W,H),g=c.getContext('2d'),r=mulberry32(4143);g.fillStyle='#efe8d2';g.fillRect(0,0,W,H);for(let i=0;i<40;i++)blob41(g,W,r()*W,r()*H,6+r()*24,`rgba(150,120,70,${(0.04+r()*0.08).toFixed(3)})`);
  g.fillStyle='#24307a';g.font='italic 34px "Comic Sans MS","Segoe Print","Bradley Hand",cursive';g.textAlign='center';g.textBaseline='middle';g.save();g.translate(W/2,40);g.rotate(-0.06);g.fillText('Hembränt',0,0);g.restore();g.font='italic 22px "Comic Sans MS",cursive';g.fillText('-94  ★★★',W/2+20,76);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return ISL41.lt=t}
{const _m=makeItemMesh;makeItemMesh=function(k){if(k!=='moonshine')return _m(k);const g=new THREE.Group();
  const gl=new THREE.MeshPhysicalMaterial({color:0xe8f0ee,roughness:0.05,metalness:0,transparent:true,opacity:0.38,clearcoat:1,side:THREE.DoubleSide,depthWrite:false});
  g.add(lathe([[0,0],[0.036,0],[0.037,0.004],[0.037,0.17],[0.033,0.2],[0.022,0.225],[0.0145,0.25],[0.0145,0.3],[0.017,0.305],[0,0.305]],gl,22));
  const liq=lathe([[0,0.005],[0.033,0.005],[0.033,0.155],[0,0.155]],new THREE.MeshPhysicalMaterial({color:0xf4f8f4,roughness:0.02,transparent:true,opacity:0.25,transmission:0}),18);g.add(liq);
  const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.0375,0.0375,0.055,22,1,true,-0.9,1.8),new THREE.MeshStandardMaterial({map:moonLabelTex41(),roughness:0.85}));lb.position.y=0.09;g.add(lb);
  g.add(cyl(0.013,0.0125,0.035,mat(0xa8865a,{roughness:0.9}),0,0.312,0,10));return g}}
function buildMoon41(){for(const b of ISL41.bottles){const g=new THREE.Group();const m=makeItemMesh('moonshine');if(b.a%1<0.5){m.rotation.z=Math.PI/2;m.position.set(0.15,0.037,0)}g.add(m);
    const ring=new THREE.Mesh(new THREE.RingGeometry(0.28,0.38,32),new THREE.MeshBasicMaterial({color:0xffe070,transparent:true,opacity:0.45,depthWrite:false,blending:THREE.AdditiveBlending}));ring.rotation.x=-Math.PI/2;ring.position.y=0.07;g.add(ring);
    g.position.set(b.x,groundAt(b.x,b.y),b.y);g.rotation.y=b.a;g.traverse(o=>{if(o.isMesh&&o!==ring)o.castShadow=true});g.visible=false;scene.add(g);b.m=g;b.poi={kind:'moon41',b,name:'',x:b.x,y:b.y,r:1.6};POIS.push(b.poi)}}
function updateMoon41(dt){ISL41.t=(ISL41.t||0)-dt;if(ISL41.t>0)return;ISL41.t=0.5;for(const b of ISL41.bottles)if(b.m&&!b.got)b.m.visible=Math.abs(b.x-P.x)<180&&Math.abs(b.y-P.y)<180}
{const _p=populate;populate=function(){const r=_p.apply(this,arguments);try{populateIslands41()}catch(e){console.error('islands41',e)}return r}}
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{buildMoon41()}catch(e){console.error('moon41',e)}return r}}
{const _ul=updateLife;updateLife=function(dt){_ul(dt);try{updateMoon41(dt)}catch(e){}}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind!=='moon41')return _x(p);const b=p.b;if(b.got)return true;b.got=true;scene.remove(b.m);const i=POIS.indexOf(p);if(i>=0)POIS.splice(i,1);give('moonshine');blip(520,0.1);
  const n=ISL41.bottles.filter(q=>q.got).length;toast(tr('Hembränt brännvin','Moonshine'),tr(`En flaska hembränt, gömd så att man nästan inte hittar den. Etiketten är skriven med kulspetspenna. Det är flaska ${n} av ${ISL41.bottles.length} ute på öarna.`,`A bottle of home-distilled spirit, hidden so you almost miss it. The label is written in ballpoint pen. That is bottle ${n} of ${ISL41.bottles.length} out on the islands.`),'#d8b14a');return true}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='moon41')return tr('Ta flaskan med hembränt','Take the bottle of moonshine');return _l(p)}}

// ================= v42: the game no longer slows down the longer you play =================
// Each parked bus that streamed in built a squirrel driver with fur and threw it away again, leaving about thirty new fur
// materials behind every time; fur materials are now shared by coat, and parked buses get no squirrel at all.
const FURM42=new Map();let noSq42=0;
{const _fs=furShellMat41;furShellMat41=function(base,len,dens,comb){const k=base.uuid+'|'+len.toFixed(4)+'|'+dens.toFixed(2)+'|'+comb.join(',');let m=FURM42.get(k);if(!m){m=_fs(base,len,dens,comb);FURM42.set(k,m)}return m}}
{const _a=addSquirrel41;addSquirrel41=function(veh){if(noSq42){const g=new THREE.Group();veh.add(g);return g}return _a.apply(this,arguments)}}
{const _pb=makeParkedBus;makeParkedBus=function(){noSq42++;try{return _pb.apply(this,arguments)}finally{noSq42--}}}
// the map's fog: only the part that was just uncovered is redrawn (it used to rewrite all 1.1 million cells every 0.3 s)
let fogR42=null,fogAll42=true;
{const _rv=reveal;reveal=function(x,y,r){_rv(x,y,r);if(!DISC)return;const ci=(x-REG.x0)/10,cj=(y-REG.y0)/10,R=r/10;const i0=Math.max(0,Math.floor(ci-R)),i1=Math.min(DW-1,Math.ceil(ci+R)),j0=Math.max(0,Math.floor(cj-R)),j1=Math.min(DH-1,Math.ceil(cj+R));
  if(i1<i0||j1<j0)return;if(!fogR42)fogR42=[i0,j0,i1,j1];else{fogR42[0]=Math.min(fogR42[0],i0);fogR42[1]=Math.min(fogR42[1],j0);fogR42[2]=Math.max(fogR42[2],i1);fogR42[3]=Math.max(fogR42[3],j1)}}}
fogSync=function(){if(!fogCv){fogCv=document.createElement('canvas');fogCv.width=DW;fogCv.height=DH;fogCtx=fogCv.getContext('2d');fogImg=fogCtx.createImageData(DW,DH);fogAll42=true}
  if(!fogDirty&&!fogAll42)return;const d=fogImg.data;
  if(fogAll42||!fogR42){for(let i=0;i<DW*DH;i++){d[4*i]=8;d[4*i+1]=10;d[4*i+2]=14;d[4*i+3]=255-DISC[i]}fogCtx.putImageData(fogImg,0,0)}
  else{const [i0,j0,i1,j1]=fogR42;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*DW+i;d[4*k]=8;d[4*k+1]=10;d[4*k+2]=14;d[4*k+3]=255-DISC[k]}fogCtx.putImageData(fogImg,0,0,i0,j0,i1-i0+1,j1-j0+1)}
  fogAll42=false;fogR42=null;fogDirty=false};
// spraying uploads only the paint dots that changed, not all 24000 every frame
{const _sd=sprayDot41;sprayDot41=function(p,n,r){const i=SPR41.n%SPR41.cap;_sd(p,n,r);const im=SPR41.im;if(im&&im.instanceMatrix.addUpdateRange){im.instanceMatrix.clearUpdateRanges();im.instanceMatrix.addUpdateRange(i*16,16);if(im.instanceColor){im.instanceColor.clearUpdateRanges();im.instanceColor.addUpdateRange(i*3,3)}}}}

// ================= v42: the church notice board follows the language setting =================
{const _sl=setLang;setLang=function(l){_sl(l);try{const f=CH41.signFace;if(f){const old=f.material.map;f.material.map=chSignTex41();f.material.needsUpdate=true;if(old)old.dispose()}}catch(e){}}}
// the churchyard fence is solid
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli'||!CHF42.L)return w;if(x<-302||x>-150||y<-133||y>-40)return null;const [u,v]=chL41(x,y);const F=CHF42,L=F.L;
  for(let i=0;i+1<L.length;i++){const q=segDist(u,v,L[i][0],L[i][1],L[i+1][0],L[i+1][1]);if(q[0]>0.3+r*0.5)continue;const s=F.S[i]+q[1]*(F.S[i+1]-F.S[i]);if(F.G.some(q=>Math.abs(s-q.s)<q.gap/2))continue;
    const [wx,wy]=chW41(u,v);if(P.h<groundAt(wx,wy)+1.45)return 'bld'}return null}}
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);if(ci*TS>-150||ci*TS+TS<-302||cj*TS>-40||cj*TS+TS<-133)return out;const F=chFenceLine42(),L=F.L;
  return out.filter(t=>{const [u,v]=chL41(t.x,t.y);for(let i=0;i+1<L.length;i++)if(segDist(u,v,L[i][0],L[i][1],L[i+1][0],L[i+1][1])[0]<1.6+(t.sp===6?t.sc:0))return false;return true})}}

// ================= v42: a fixed camera inside the bunkers (Jonas: too hard to see anything in there) =================
// In the room the camera sits high in the corner across from you, looking at you; on the stair it looks down from the top.
const BCAM42={on:false,p:new THREE.Vector3(),l:new THREE.Vector3(),kp:new THREE.Vector3(),kl:new THREE.Vector3()};
function bunkCam42(){if(P.veh||S.ride||P.mode!=='foot')return null;for(const B of BUNKS41){if(Math.abs(P.x-B.cx)>12||Math.abs(P.y-B.cy)>12)continue;const [u,v]=bLoc41(B,P.x,P.y);const F=B.F,T=B.above?B.top:B.T;
    if(u>-0.4&&u<6.9&&Math.abs(v)<2.6&&P.h<T-0.3){const cu=u<3.2?6.05:0.45,cv=v>0?-1.8:1.8;const c=bW41(B,cu,cv);return [c[0],F+2.45,c[1]]}
    if(!B.above&&u>-5.4&&u<-0.3&&Math.abs(v)<0.9&&P.h<T-0.5){const c=bW41(B,-7.4,0);return [c[0],T+2.8,c[1]]}}return null}
// v43: inside a bunker the view goes first-person instead (see FPV43)

// ================= v42: Skejtarberget's trench and gun pits =================
function trenchInit42(T){const c=T.ctl,pts=[];const cr=(p0,p1,p2,p3,t)=>{const t2=t*t,t3=t2*t;return 0.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t2+(-p0+3*p1-3*p2+p3)*t3)};
  for(let i=0;i+1<c.length;i++){const p0=c[Math.max(0,i-1)],p1=c[i],p2=c[i+1],p3=c[Math.min(c.length-1,i+2)];const n=Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1]));for(let k=0;k<n;k++){const t=k/n;pts.push([cr(p0[0],p1[0],p2[0],p3[0],t),cr(p0[1],p1[1],p2[1],p3[1],t)])}}
  pts.push(c[c.length-1].slice());const S=[0];for(let i=1;i<pts.length;i++)S.push(S[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  T.N=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [-dy/l,dx/l]});
  T.pts=pts;T.S=S;T.L=S[S.length-1];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of pts){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}T.bb=[x0-2.5,x1+2.5,y0-2.5,y1+2.5]}
// nearest point on the trench's centre line: distance, distance along, fractional index, side (+1 or -1 along the normal)
function trenchNear42(T,x,y){if(!T.pts||x<T.bb[0]||x>T.bb[1]||y<T.bb[2]||y>T.bb[3])return null;const P2=T.pts;let bd=1e9,bs=0,bi=0,side=1;
  for(let i=0;i+1<P2.length;i++){const ax=P2[i][0],ay=P2[i][1],dx=P2[i+1][0]-ax,dy=P2[i+1][1]-ay,l2=dx*dx+dy*dy||1;const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2,0,1);const qx=ax+dx*t,qy=ay+dy*t,d=Math.hypot(x-qx,y-qy);
    if(d<bd){bd=d;bs=T.S[i]+t*(T.S[i+1]-T.S[i]);bi=i+t;side=((x-qx)*-dy+(y-qy)*dx)>=0?1:-1}}return {d:bd,s:bs,i:bi,side}}
function trenchVal42(a,i){const k=Math.min(a.length-2,Math.floor(i)),f=i-k;return a[k]+(a[k+1]-a[k])*f}
function trenchHole42(T,x,y){const r=trenchNear42(T,x,y);return !!r&&r.d<T.hw+0.32&&r.s>0.35&&r.s<T.L-0.35}
function trenchSurf42(T,x,y){const r=trenchNear42(T,x,y);if(!r||r.d>1.7||r.s<=0.02||r.s>=T.L-0.02)return null;if(r.d<T.hw)return trenchVal42(T.F,r.i);const hi=trenchVal42(r.side>0?T.HiA:T.HiB,r.i);if(r.d<T.hw+0.25)return hi;
  const ho=trenchVal42(r.side>0?T.HoA:T.HoB,r.i);return hi+(ho-hi)*(r.d-T.hw-0.25)/(1.7-T.hw-0.25)}
function trenchHeights42(R){const T=R.trench,P2=T.pts,n=P2.length;let tc=P2.map(p=>rockTop41(R,p[0],p[1]));for(let it=0;it<3;it++)tc=tc.map((t,i)=>(tc[Math.max(0,i-1)]+2*t+tc[Math.min(n-1,i+1)])/4);
  const side=(s,d)=>P2.map((p,i)=>rockTop41(R,p[0]+T.N[i][0]*s*d,p[1]+T.N[i][1]*s*d));const a1=side(1,1.05),b1=side(-1,1.05),a2=side(1,1.7),b2=side(-1,1.7);
  T.F=tc.map((t,i)=>t-T.D*sstep(0,4.5,T.S[i])*sstep(0,4.5,T.L-T.S[i]));T.HiA=tc.map((t,i)=>Math.max(t,a1[i])+0.1);T.HiB=tc.map((t,i)=>Math.max(t,b1[i])+0.1);T.HoA=a2.map(h=>h+0.05);T.HoB=b2.map(h=>h+0.05);T.ok=true}
function buildTrench42(R){const T=R.trench;if(!T||!T.ok)return null;const P2=T.pts,n=P2.length,hw=T.hw;const pos=[],uv=[],fpos=[],fuv=[];
  const quad=(A,B,C,D,ua,ub,va,vb,o,u)=>{o.push(...A,...B,...C,...A,...C,...D);u.push(ua,va,ub,va,ub,vb,ua,va,ub,vb,ua,vb)};
  const at=(i,s,d,h)=>[P2[i][0]+T.N[i][0]*s*d,h,P2[i][1]+T.N[i][1]*s*d];
  for(let i=0;i+1<n;i++){const j=i+1,ua=T.S[i]/2.5,ub=T.S[j]/2.5;
    quad(at(i,-1,hw,T.F[i]),at(j,-1,hw,T.F[j]),at(j,1,hw,T.F[j]),at(i,1,hw,T.F[i]),ua,ub,0,hw*2/2.5,fpos,fuv);
    for(const s of [1,-1]){const Hi=s>0?T.HiA:T.HiB,Ho=s>0?T.HoA:T.HoB;
      // inner face, wall top, the sloping lip that laps over the rock
      const A=at(i,s,hw,T.F[i]),B2=at(j,s,hw,T.F[j]),C=at(j,s,hw,Hi[j]),D=at(i,s,hw,Hi[i]);if(s>0)quad(B2,A,D,C,ub,ua,0,(Hi[i]-T.F[i])/2.5,pos,uv);else quad(A,B2,C,D,ua,ub,0,(Hi[i]-T.F[i])/2.5,pos,uv);
      const E=at(i,s,hw+0.25,Hi[i]),G=at(j,s,hw+0.25,Hi[j]);if(s>0)quad(D,C,G,E,ua,ub,0,0.1,pos,uv);else quad(C,D,E,G,ub,ua,0,0.1,pos,uv);
      const H=at(i,s,1.7,Ho[i]),I=at(j,s,1.7,Ho[j]);if(s>0)quad(E,G,I,H,ua,ub,0.1,0.4,pos,uv);else quad(G,E,H,I,ub,ua,0.1,0.4,pos,uv)}}
  const grp=new THREE.Group();const mk=(p,u,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;grp.add(o);return o};
  mk(pos,uv,vmat('trenchConc42',()=>{const m=concMat41().clone();m.side=THREE.DoubleSide;return m}));
  mk(fpos,fuv,vmat('trenchFloor42',()=>new THREE.MeshStandardMaterial({map:typeof gravelTex41==='function'?gravelTex41():null,color:0x8a8478,roughness:1,side:THREE.DoubleSide})));
  // graffiti all along the walls, both sides
  let k=0;for(let s=3.5;s<T.L-3.5;s+=3.1){const i=s/T.L*(n-1);const ii=Math.round(i);const depth=trenchVal42(T.HiA,i)-trenchVal42(T.F,i);if(depth<1.15)continue;const sd=k%2?1:-1;k++;
    const p=[P2[ii][0]+T.N[ii][0]*sd*(hw-0.03),P2[ii][1]+T.N[ii][1]*sd*(hw-0.03)];tagPlane41(grp,700+k*7,2.7,Math.min(1.15,depth-0.2),p[0],trenchVal42(T.F,i)+Math.min(1.15,depth-0.2)/2+0.12,p[1],Math.atan2(-sd*T.N[ii][0],-sd*T.N[ii][1]))}
  return grp}
// the grassy floors of the gun pits
function pitGrassMat42(){return vmat('pitGrass42',()=>{const t=GROUND40.grass.t.clone();t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return new THREE.MeshStandardMaterial({map:t,color:0xc8c49a,roughness:0.95,side:THREE.DoubleSide})})}
function buildPits42(R){const grp=new THREE.Group();for(const Q of R.pits||[]){if(Q.hc==null)continue;const pos=[],uv=[],idx=[];const NR=6,NS=30,rr=Q.r-0.15;pos.push(Q.x,rockTop41(R,Q.x,Q.y)+0.04,Q.y);uv.push(Q.x/2.6,Q.y/2.6);
    for(let k=1;k<=NR;k++)for(let s=0;s<NS;s++){const a=s/NS*TAU,rad=rr*k/NR*(1+0.04*Math.sin(a*3+Q.x));const x=Q.x+Math.cos(a)*rad,y=Q.y+Math.sin(a)*rad;pos.push(x,rockTop41(R,x,y)+0.04,y);uv.push(x/2.6,y/2.6)}
    for(let s=0;s<NS;s++)idx.push(0,1+(s+1)%NS,1+s);for(let k=1;k<NR;k++)for(let s=0;s<NS;s++){const a=1+(k-1)*NS+s,b=1+(k-1)*NS+(s+1)%NS,c=a+NS,d=b+NS;idx.push(a,b,c,b,d,c)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,pitGrassMat42());m.receiveShadow=true;grp.add(m);
    // the rim: a ring of old weathered concrete round the pit
    const rp=[],ru=[],ri=[],RD=[Q.r-0.3,Q.r+0.05,Q.r+0.35,Q.r+0.7,Q.r+1.05],RH=[0.03,0.12,0.16,0.11,0.02],NS2=40;for(let s=0;s<=NS2;s++){const a=s/NS2*TAU;for(let k=0;k<RD.length;k++){const x=Q.x+Math.cos(a)*RD[k],y=Q.y+Math.sin(a)*RD[k];rp.push(x,rockTop41(R,x,y)+RH[k],y);ru.push(s/NS2*Q.r*2.5,k*0.2)}}
    for(let s=0;s<NS2;s++)for(let k=0;k<RD.length-1;k++){const a=s*RD.length+k,b=a+RD.length;ri.push(a,a+1,b,a+1,b+1,b)}const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(rp,3));rg.setAttribute('uv',new THREE.Float32BufferAttribute(ru,2));rg.setIndex(ri);rg.computeVertexNormals();
    const rm=new THREE.Mesh(rg,vmat('pitRim42',()=>{const m=concMat41().clone();m.color=new THREE.Color(0xd6d2c8);m.side=THREE.DoubleSide;return m}));rm.receiveShadow=true;grp.add(rm)}return grp}
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{for(const R of ROCKS41){if(R.pits)for(const Q of R.pits)Q.hc=rockRaw41(R,Q.x,Q.y);if(R.trench){trenchInit42(R.trench);trenchHeights42(R)}}}catch(e){console.error('skj42 init',e)}return r}}
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{for(const R of ROCKS41){if(!R.mesh)continue;if(R.trench){const t=buildTrench42(R);if(t)R.mesh.add(t)}if(R.pits)R.mesh.add(buildPits42(R))}}catch(e){console.error('skj42 build',e)}return r}}
// junipers and other low bushes scattered over the bare rock, a few in the pits
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);const x0=ci*TS,y0=cj*TS,R=SKJ41,b=R.bb;if(b.x1<x0||b.x0>x0+TS||b.y1<y0||b.y0>y0+TS)return out;
  for(let gx=Math.max(b.x0,x0);gx<Math.min(b.x1,x0+TS);gx+=3.4)for(let gy=Math.max(b.y0,y0);gy<Math.min(b.y1,y0+TS);gy+=3.4){const i=Math.round(gx*3),j=Math.round(gy*3);const x=gx+hash2(i,j,421)*3.0,y=gy+hash2(i,j,422)*3.0;
    if(x<x0||x>=x0+TS||y<y0||y>=y0+TS||!pipF(R.P,x,y))continue;if(edgeDist41(R.P,R.H,x,y,true)<2.5)continue;if(y>-366&&hash2(i,j,426)<0.7)continue;
    let inPit=false,bad=false;for(const Q of R.pits){const d=Math.hypot(x-Q.x,y-Q.y);if(d<Q.r-0.6)inPit=true;else if(d<Q.r+1.3)bad=true}if(bad)continue;
    for(const B of R.bunk)if(bunkFootD42(B,x,y)<2.4)bad=true;if(bad)continue;if(R.trench){const t=trenchNear42(R.trench,x,y);if(t&&t.d<2.3)continue}
    if(hash2(i,j,423)>(inPit?0.1:0.2))continue;const sc=(inPit?0.8:0.9)+1.3*hash2(i,j,424);out.push({x,y,h:rockTop41(R,x,y)-0.05,sp:5,sc,rot:hash2(i,j,425)*TAU,r:sc*0.2+0.6,tint:0.8+0.25*hash2(j,i,427)})}
  return out}}

// ================= v42: Skarpöborg's waterfront (Jonas: should look like his picture) =================
// From the end of Skarpöborgsbacken a granite sea wall with a gravel path on top runs north-east along the shore towards the
// boat jetties. At the road's end a concrete platform stands out into the water, with a little six-sided pavilion on the paved
// square behind it. The slope above the path is woods and mossy granite, not lawn.
const SKQ42={T:1.45,BOT:-2.0,box:[1160,1310,-1350,-1230],start:[1196,-1263],end:[1287,-1327],road:[1187,-1256],F:null,segs:[],grid:null};
function skqLine42(){const Q=SKQ42,b=Q.box;const ch=quayChain(quayTrace(b[0],b[1],b[2],b[3],1,-0.3));if(ch.length<10)return false;
  const near=(p)=>{let k=0,bd=1e9;ch.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<bd){bd=d;k=i}});return k};
  // the platform: on the shore at the road's end, facing out over the water
  const r=near(Q.road);const sp=ch[r],sa=ch[Math.max(0,r-3)],sb=ch[Math.min(ch.length-1,r+3)];let tx=sb[0]-sa[0],ty=sb[1]-sa[1];const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;let nx=-ty,ny=tx;
  if(groundAt(sp[0]+nx*5,sp[1]+ny*5)<groundAt(sp[0]-nx*5,sp[1]-ny*5)){nx=-nx;ny=-ny}if(tx*(Q.end[0]-sp[0])+ty*(Q.end[1]-sp[1])<0){tx=-tx;ty=-ty}
  Q.pf={o:[sp[0],sp[1]],t:[tx,ty],n:[nx,ny],a0:-8,a1:7,b0:-6.8,b1:0.8,pb1:9.5};
  {const f=Q.pf;Q.start=[f.o[0]+f.t[0]*(f.a1-1.2),f.o[1]+f.t[1]*(f.a1-1.2)]}
  let i0=near(Q.start),i1=near(Q.end);let raw=i0<=i1?ch.slice(i0,i1+1):ch.slice(i1,i0+1).reverse();
  // resample every 2 m and smooth out the 1 m grid's stair steps
  const cum=[0];for(let i=1;i<raw.length;i++)cum.push(cum[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]));const L=cum[cum.length-1];const n=Math.max(2,Math.round(L/2));let pts=[];
  for(let k=0;k<=n;k++){const s=k/n*L;let i=0;while(i<cum.length-2&&cum[i+1]<s)i++;const t=(s-cum[i])/((cum[i+1]-cum[i])||1);pts.push([raw[i][0]+(raw[i+1][0]-raw[i][0])*t,raw[i][1]+(raw[i+1][1]-raw[i][1])*t])}
  for(let it=0;it<6;it++)pts=pts.map((p,i)=>i===0||i===pts.length-1?p:[(pts[i-1][0]+2*p[0]+pts[i+1][0])/4,(pts[i-1][1]+2*p[1]+pts[i+1][1])/4]);
  const N=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],c=pts[Math.min(pts.length-1,i+1)];let nx=-(c[1]-a[1]),ny=c[0]-a[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;if(groundAt(p[0]+nx*5,p[1]+ny*5)<groundAt(p[0]-nx*5,p[1]-ny*5)){nx=-nx;ny=-ny}return [nx,ny]});
  // the face stands half a metre out from the waterline
  Q.F=pts.map((p,i)=>[p[0]-N[i][0]*0.5,p[1]-N[i][1]*0.5]);Q.N=N;
return true}
function skqW42(a,b){const f=SKQ42.pf;return [f.o[0]+f.t[0]*a+f.n[0]*b,f.o[1]+f.t[1]*a+f.n[1]*b]}
function skqL42(x,y){const f=SKQ42.pf,dx=x-f.o[0],dy=y-f.o[1];return [dx*f.t[0]+dy*f.t[1],dx*f.n[0]+dy*f.n[1]]}
// signed distance inland from the face line, and whether the point is alongside it
function skqD42(x,y){const F=SKQ42.F,N=SKQ42.N;let bd=1e9,sd=0,inside=false;for(let i=0;i+1<F.length;i++){const ax=F[i][0],ay=F[i][1],dx=F[i+1][0]-ax,dy=F[i+1][1]-ay,l2=dx*dx+dy*dy||1;const t=((x-ax)*dx+(y-ay)*dy)/l2;const tc=clamp(t,0,1);const qx=ax+dx*tc,qy=ay+dy*tc,d=Math.hypot(x-qx,y-qy);
    if(d<bd){bd=d;const nx=N[i][0]+(N[i+1][0]-N[i][0])*tc,ny=N[i][1]+(N[i+1][1]-N[i][1])*tc;sd=(x-qx)*nx+(y-qy)*ny;inside=(t>-0.05||i>0)&&(t<1.05||i<F.length-2)}}return {d:sd,on:inside}}
function skqTerrain42(){const Q=SKQ42,T=Q.T,b=Q.box;const i0=Math.max(0,Math.floor((b[0]-20-REG.x0)/CS)),i1=Math.min(CW-1,Math.ceil((b[1]+20-REG.x0)/CS)),j0=Math.max(0,Math.floor((b[2]-20-REG.y0)/CS)),j1=Math.min(CHH-1,Math.ceil((b[3]+20-REG.y0)/CS));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i,x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;
    // the square behind the platform is level with it
    const [a,bb]=skqL42(x,y);if(a>Q.pf.a0-2&&a<Q.pf.a1+2&&bb>-0.5&&bb<Q.pf.pb1+5){HG[k]=Math.max(HG[k],T-0.1);if(bb<Q.pf.pb1+0.5)HG[k]=Math.min(HG[k],T-0.08);continue}
    const r=skqD42(x,y);if(!r.on)continue;
    // a terrace for the path, then the slope climbs from it
    if(r.d>=3.6&&r.d<16){const tg=T-0.05+(r.d-3.6)*0.22*sstep(3.6,9,r.d),w=1-sstep(10,16,r.d);if(tg>HG[k])HG[k]+=(tg-HG[k])*w}
    // woods and mossy granite on the slope above the path, not lawn
    if(r.d>=2&&r.d<80&&COV[k]!==C_WATER&&COV[k]!==C_PAVED&&!buildingAt(x,y,9)&&rdistAt(x,y)>4){const c=COV[k];if(c===C_NAT||c===C_GRASS||c===C_SCRUB||c===C_FARM||c===C_RES||c===C_WET)COV[k]=nt(x*0.6+31,y*0.6+7)>0.68?C_ROCK:C_FOREST}}}
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{if(skqLine42())skqTerrain42()}catch(e){console.error('skq42 init',e)}return r}}
// dressed granite blocks, laid in courses, weathered darker towards the waterline
function skqWallTex42(){const W=256,H=128,c=cvs41(W,H),x=c.getContext('2d'),r=mulberry32(4207);x.fillStyle='#5e5e5a';x.fillRect(0,0,W,H);
  for(let row=0;row<4;row++){let px=-(row%2)*22;while(px<W){const w=34+r()*30,g=128+r()*42|0;x.fillStyle=`rgb(${g},${g-2},${g-6})`;x.fillRect(px+2,row*32+2,w-4,28);for(let k=0;k<40;k++){const q=g+(r()-0.5)*46|0;x.fillStyle=`rgba(${q},${q},${q+2},0.8)`;x.fillRect(px+2+r()*(w-6),row*32+2+r()*26,2,2)}px+=w}}
  const t=ctex41(c);return t}
function skqPathTex42(){return vmat('skqPath42',()=>new THREE.MeshStandardMaterial({map:typeof gravelTex41==='function'?gravelTex41():null,color:0xd2cec4,roughness:0.97}))}
function skqBuild42(){const Q=SKQ42;if(!Q.F)return null;const T=Q.T,BOT=Q.BOT,F=Q.F,N=Q.N,n=F.length;const grp=new THREE.Group();Q.segs.length=0;
  const run=[0];for(let i=1;i<n;i++)run.push(run[i-1]+Math.hypot(F[i][0]-F[i-1][0],F[i][1]-F[i-1][1]));
  // how far in the deck runs before it meets ground at its own height (at least a 3.4 m path)
  let W=F.map((p,i)=>{let w=3.4;for(let d=3.4;d<=9;d+=0.3){w=d;if(groundAt(p[0]+N[i][0]*d,p[1]+N[i][1]*d)>=T-0.04)break}return w+0.3});for(let it=0;it<2;it++)W=W.map((w,i)=>Math.max(w,(W[Math.max(0,i-1)]+W[Math.min(n-1,i+1)])/2*0.92));
  const I=F.map((p,i)=>[p[0]+N[i][0]*W[i],p[1]+N[i][1]*W[i]]),C=F.map((p,i)=>[p[0]+N[i][0]*0.55,p[1]+N[i][1]*0.55]),PW=F.map((p,i)=>[p[0]+N[i][0]*3.4,p[1]+N[i][1]*3.4]);
  const face=[],fuv=[],cop=[],cuv=[],path=[],puv=[],grass=[],guv=[];const quad=(o,u,A,B,C2,D,ua,ub,va,vb)=>{o.push(...A,...B,...C2,...A,...C2,...D);u.push(ua,va,ub,va,ub,vb,ua,va,ub,vb,ua,vb)};
  const top=(o,u,A,B,C2,D)=>{if((B[2]-A[2])*(C2[0]-A[0])-(B[0]-A[0])*(C2[2]-A[2])<0){const t=B;B=D;D=t}o.push(...A,...B,...C2,...A,...C2,...D);for(const q of [A,B,C2,A,C2,D])u.push(q[0]/2.2,q[2]/2.2)};
  for(let i=0;i+1<n;i++){const a=F[i],b=F[i+1],u0=run[i]/2,u1=run[i+1]/2;
    quad(face,fuv,[a[0],BOT,a[1]],[b[0],BOT,b[1]],[b[0],T+0.1,b[1]],[a[0],T+0.1,a[1]],u0,u1,0,(T+0.1-BOT)/1.6);
    top(cop,cuv,[a[0],T+0.1,a[1]],[b[0],T+0.1,b[1]],[C[i+1][0],T+0.1,C[i+1][1]],[C[i][0],T+0.1,C[i][1]]);
    quad(cop,cuv,[C[i+1][0],T,C[i+1][1]],[C[i][0],T,C[i][1]],[C[i][0],T+0.1,C[i][1]],[C[i+1][0],T+0.1,C[i+1][1]],u1,u0,0,0.06);
    top(path,puv,[C[i][0],T,C[i][1]],[C[i+1][0],T,C[i+1][1]],[PW[i+1][0],T,PW[i+1][1]],[PW[i][0],T,PW[i][1]]);
    top(grass,guv,[PW[i][0],T,PW[i][1]],[PW[i+1][0],T,PW[i+1][1]],[I[i+1][0],T,I[i+1][1]],[I[i][0],T,I[i][1]]);
    const ga=Math.min(T-0.02,groundAt(I[i][0],I[i][1])-0.3),gb=Math.min(T-0.02,groundAt(I[i+1][0],I[i+1][1])-0.3);quad(grass,guv,[I[i+1][0],gb,I[i+1][1]],[I[i][0],ga,I[i][1]],[I[i][0],T,I[i][1]],[I[i+1][0],T,I[i+1][1]],u1,u0,0,0.3);
    Q.segs.push({poly:[a[0],a[1],b[0],b[1],I[i+1][0],I[i+1][1],I[i][0],I[i][1]],ax:a[0],ay:a[1],bx:b[0],by:b[1],top:T})}
  // the far end of the wall
  {const k=n-1,a=F[k],c=I[k];quad(face,fuv,[c[0],BOT,c[1]],[a[0],BOT,a[1]],[a[0],T+0.1,a[1]],[c[0],T+0.1,c[1]],0,W[k]/2,0,(T+0.1-BOT)/1.6)}
  const mk=(p,u,m,cast)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.receiveShadow=true;o.castShadow=!!cast;grp.add(o);return o};
  const gran=vmat('skqGran42',()=>new THREE.MeshStandardMaterial({map:skqWallTex42(),roughness:0.93,side:THREE.DoubleSide}));
  mk(face,fuv,gran,true);mk(cop,cuv,vmat('skqCope42',()=>new THREE.MeshStandardMaterial({color:0xc4c2bc,roughness:0.85,side:THREE.DoubleSide})),true);mk(path,puv,skqPathTex42());mk(grass,guv,vmat('skqVerge42',()=>{const m=pitGrassMat42().clone();m.side=THREE.DoubleSide;return m}));
  // the platform: a concrete slab on the water with tyres hung along its edge, and the paved square behind it
  {const f=Q.pf,pts=[[f.a0,f.b0],[f.a1,f.b0],[f.a1,f.b1],[f.a0,f.b1]].map(p=>skqW42(p[0],p[1]));const conc=vmat('skqConc42',()=>{const m=concMat41().clone();m.color=new THREE.Color(0xe4e0d8);m.side=THREE.DoubleSide;return m});
    const sl=[],su=[];top(sl,su,[pts[0][0],T,pts[0][1]],[pts[1][0],T,pts[1][1]],[pts[2][0],T,pts[2][1]],[pts[3][0],T,pts[3][1]]);
    for(let e=0;e<3;e++){const A=pts[e],B=pts[e+1];const L=Math.hypot(B[0]-A[0],B[1]-A[1]);quad(sl,su,[A[0],BOT,A[1]],[B[0],BOT,B[1]],[B[0],T,B[1]],[A[0],T,A[1]],0,L/2.5,0,(T-BOT)/2.5)}
    // a step down at the seaward edge, the way the old ones were built
    const s0=skqW42(f.a0+0.3,f.b0-0.01),s1=skqW42(f.a1-0.3,f.b0-0.01),s2=skqW42(f.a1-0.3,f.b0-0.9),s3=skqW42(f.a0+0.3,f.b0-0.9);top(sl,su,[s3[0],T-0.55,s3[1]],[s2[0],T-0.55,s2[1]],[s1[0],T-0.55,s1[1]],[s0[0],T-0.55,s0[1]]);
    quad(sl,su,[s3[0],BOT,s3[1]],[s2[0],BOT,s2[1]],[s2[0],T-0.55,s2[1]],[s3[0],T-0.55,s3[1]],0,6,0,1);for(const [A,B] of [[s0,s3],[s1,s2]])quad(sl,su,[A[0],BOT,A[1]],[B[0],BOT,B[1]],[B[0],T-0.55,B[1]],[A[0],T-0.55,A[1]],0,0.4,0,1);
    mk(sl,su,conc,true);Q.segs.push({poly:[...pts[0],...pts[1],...pts[2],...pts[3]],ax:pts[0][0],ay:pts[0][1],bx:pts[1][0],by:pts[1][1],top:T});Q.segs.push({poly:[...s0,...s1,...s2,...s3],ax:s3[0],ay:s3[1],bx:s2[0],by:s2[1],top:T-0.55});
    const rub=vmat('tyre42',()=>new THREE.MeshStandardMaterial({color:0x141414,roughness:0.9}));for(let a=f.a0+1.2;a<f.a1-0.8;a+=2.2){const p=skqW42(a,f.b0-0.95);const ty=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.13,8,14),rub);ty.position.set(p[0],T-0.95,p[1]);ty.rotation.y=-Math.atan2(f.t[1],f.t[0]);ty.castShadow=true;grp.add(ty)}
    // the paved square, level with the platform, easing into the road
    const sq=[],sqv=[];const NA=8,NB=6;const pv=(a,b)=>{const p=skqW42(a,b);const bb=b-f.b1;const g=groundAt(p[0],p[1]);return [p[0],Math.max(g+0.11,T-0.01),p[1]]};
    for(let ia=0;ia<NA;ia++)for(let ib=0;ib<NB;ib++){const a0=f.a0+(f.a1-f.a0)*ia/NA,a1=f.a0+(f.a1-f.a0)*(ia+1)/NA,b0=f.b1-0.05+(f.pb1-f.b1)*ib/NB,b1=f.b1-0.05+(f.pb1-f.b1)*(ib+1)/NB;top(sq,sqv,pv(a0,b0),pv(a1,b0),pv(a1,b1),pv(a0,b1))}
    mk(sq,sqv,vmat('skqSquare42',()=>new THREE.MeshStandardMaterial({map:typeof gravelTex41==='function'?gravelTex41():null,color:0xbab6ae,roughness:0.9})));
    const qa=skqW42(f.a0,f.b1-0.05),qb=skqW42(f.a1,f.b1-0.05),qc=skqW42(f.a1,f.pb1),qd=skqW42(f.a0,f.pb1);Q.segs.push({poly:[...qa,...qb,...qc,...qd],ax:qa[0],ay:qa[1],bx:qb[0],by:qb[1],top:T-0.01});
    grp.add(skqPavilion42(skqW42(f.a1-3.2,f.b1+5.6)));
    // two benches on the path looking out over the water, a lifebuoy on a post at the platform
    for(const fr of [0.3,0.62]){const i=Math.round(fr*(n-1));const p=[F[i][0]+N[i][0]*2.7,F[i][1]+N[i][1]*2.7];grp.add(skqBench42(p[0],T,p[1],Math.atan2(-N[i][0],-N[i][1])))}
    {const p=skqW42(f.a1-0.6,f.b0+0.5);const wood=vmat('skqPost42',()=>new THREE.MeshStandardMaterial({color:0xece8de,roughness:0.6}));grp.add(bx(0.12,1.6,0.12,wood,p[0],T+0.8,p[1]));
      const ring=new THREE.Mesh(new THREE.TorusGeometry(0.33,0.08,8,18),vmat('skqBuoy42',()=>new THREE.MeshStandardMaterial({color:0xe85020,roughness:0.6})));ring.position.set(p[0]-f.n[0]*0.13,T+1.15,p[1]-f.n[1]*0.13);ring.rotation.y=-Math.atan2(f.t[1],f.t[0]);grp.add(ring)}}
  // a physics index
  Q.grid=new Map();Q.segs.forEach((s,i)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let k=0;k<s.poly.length;k+=2){x0=Math.min(x0,s.poly[k]);x1=Math.max(x1,s.poly[k]);y0=Math.min(y0,s.poly[k+1]);y1=Math.max(y1,s.poly[k+1])}
    for(let gx=Math.floor((x0-2)/8);gx<=Math.floor((x1+2)/8);gx++)for(let gy=Math.floor((y0-2)/8);gy<=Math.floor((y1+2)/8);gy++){const key=gx+','+gy;if(!Q.grid.has(key))Q.grid.set(key,[]);Q.grid.get(key).push(i)}});
  scene.add(grp);Q.g=grp;return grp}
// the pavilion: six sides, white posts, glazed upper walls, a steep blue-grey tin roof with a finial
function skqPavilion42(p){const g=new THREE.Group(),T=SKQ42.T;g.position.set(p[0],T,p[1]);const R=2.35;SKQ42.pav={x:p[0],y:p[1],r:R};
  const white=vmat('pavWhite42',()=>new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:0.6})),roof=vmat('pavRoof42',()=>new THREE.MeshStandardMaterial({color:0x7d97a4,roughness:0.45,metalness:0.35,side:THREE.DoubleSide})),
    glass=vmat('pavGlass42',()=>new THREE.MeshStandardMaterial({color:0x3a4a52,roughness:0.08,metalness:0.3})),board=vmat('pavBoard42',()=>new THREE.MeshStandardMaterial({color:0xe8e4da,roughness:0.75}));
  const base=new THREE.Mesh(new THREE.CylinderGeometry(R+0.25,R+0.35,0.3,6),vmat('skqConc42b',()=>concMat41()));base.position.y=0.05;g.add(base);
  for(let k=0;k<6;k++){const a0=k/6*TAU,a1=(k+1)/6*TAU;const x0=Math.cos(a0)*R,z0=Math.sin(a0)*R,x1=Math.cos(a1)*R,z1=Math.sin(a1)*R;const L=Math.hypot(x1-x0,z1-z0),mx=(x0+x1)/2,mz=(z0+z1)/2,ry=-Math.atan2(z1-z0,x1-x0);
    g.add(bx(0.14,2.5,0.14,white,x0,1.45,z0));const wall=bx(L,1.0,0.1,board,mx,0.7,mz);wall.rotation.y=ry;g.add(wall);
    if(k!==2){const gl=bx(L-0.16,1.1,0.04,glass,mx*0.99,1.8,mz*0.99);gl.rotation.y=ry;g.add(gl)}else{const d=bx(1.0,2.0,0.06,vmat('pavDoor42',()=>new THREE.MeshStandardMaterial({color:0x5a6e78,roughness:0.6})),mx*1.01,1.2,mz*1.01);d.rotation.y=ry;g.add(d)}
    const rail=bx(L,0.12,0.16,white,mx,2.65,mz);rail.rotation.y=ry;g.add(rail)}
  const cone=new THREE.Mesh(new THREE.ConeGeometry(R+0.55,1.9,6,1,true),roof);cone.position.y=2.7+0.95;g.add(cone);const ceil=new THREE.Mesh(new THREE.CircleGeometry(R+0.5,6),white);ceil.rotation.x=Math.PI/2;ceil.position.y=2.71;g.add(ceil);
  const fin=new THREE.Mesh(new THREE.SphereGeometry(0.12,10,8),roof);fin.position.y=4.72;g.add(fin);const sp=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.03,0.6,6),roof);sp.position.y=4.95;g.add(sp);
  g.rotation.y=-Math.atan2(SKQ42.pf.t[1],SKQ42.pf.t[0])+Math.PI/6;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
function skqBench42(x,h,y,ry){const g=new THREE.Group();g.position.set(x,h,y);g.rotation.y=ry;const wood=vmat('benchWood42',()=>new THREE.MeshStandardMaterial({color:0x6e4a2e,roughness:0.8})),iron=vmat('benchIron42',()=>new THREE.MeshStandardMaterial({color:0x22262a,roughness:0.5,metalness:0.5}));
  for(const s of [-0.75,0.75]){g.add(bx(0.06,0.45,0.5,iron,s,0.22,0));g.add(bx(0.06,0.5,0.06,iron,s,0.65,-0.24))}for(let k=0;k<3;k++)g.add(bx(1.8,0.04,0.12,wood,0,0.46,-0.18+k*0.15));for(let k=0;k<2;k++){const b=bx(1.8,0.1,0.03,wood,0,0.7+k*0.16,-0.27);g.add(b)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
function skqTop42(x,y,slack){const Q=SKQ42;if(!Q.grid||x<Q.box[0]-15||x>Q.box[1]+15||y<Q.box[2]-15||y>Q.box[3]+15)return null;const L=Q.grid.get(Math.floor(x/8)+','+Math.floor(y/8));if(!L)return null;let best=null;
  for(const i of L){const s=Q.segs[i];let top=null;if(pipF(s.poly,x,y))top=s.top;else if(slack){const r=segDist(x,y,s.ax,s.ay,s.bx,s.by);if(r[0]<slack)top=s.top}if(top!==null&&(best===null||top>best))best=top}return best}
{const _q=quayTopAt;quayTopAt=function(x,y,slack){const r=_q(x,y,slack);if(r!==null)return r;return skqTop42(x,y,slack)}}
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{skqBuild42()}catch(e){console.error('skq42 build',e)}return r}}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli')return w;const p=SKQ42.pav;if(!p||Math.abs(x-p.x)>4||Math.abs(y-p.y)>4)return null;if(Math.hypot(x-p.x,y-p.y)<p.r+0.2+r*0.5&&P.h<SKQ42.T+3)return 'bld';return null}}
// no trees on the path, the square or the pavilion
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);const Q=SKQ42,b=Q.box;if(!Q.F||ci*TS>b[1]+20||ci*TS+TS<b[0]-20||cj*TS>b[3]+20||cj*TS+TS<b[2]-20)return out;
  return out.filter(t=>{const rr=t.sp===6?t.sc+0.5:1.4;if(skqTop42(t.x,t.y,rr)!==null)return false;const r=skqD42(t.x,t.y);if(r.on&&r.d<7.5)return false;const [a,bb]=skqL42(t.x,t.y);if(a>Q.pf.a0-2&&a<Q.pf.a1+2&&bb>Q.pf.b0-1&&bb<Q.pf.pb1+2)return false;return true})}}


// ================= v43 (Jonas 2026-12-02) =================
// ---------- a long fence of many small pieces becomes one mesh per material ----------
function mergeByMat43(src,dst){src.updateMatrixWorld(true);const by=new Map();src.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(o)});
  const inv=new THREE.Matrix4().copy(src.matrixWorld).invert(),mx=new THREE.Matrix4();
  for(const [mat,list] of by){let n=0;const parts=[];for(const o of list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();mx.multiplyMatrices(inv,o.matrixWorld);g.applyMatrix4(mx);parts.push(g);n+=g.attributes.position.count}
    const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let k=0;
    for(const g of parts){const p=g.attributes.position,nm=g.attributes.normal,u=g.attributes.uv;pos.set(p.array,k*3);if(nm)nor.set(nm.array,k*3);if(u&&u.itemSize===2)uv.set(u.array,k*2);k+=p.count;g.dispose()}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.computeBoundingSphere();
    const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;mesh.receiveShadow=true;dst.add(mesh)}
  src.traverse(o=>{if(o.isMesh&&o.geometry)o.geometry.dispose()})}

// ---------- first-person view: a fourth camera (C), and the view inside the bunkers ----------
const FPV43={k:0,pitch:0,vyaw:0,m3:false,hid:false,last:null,fov:68,near:0.06};
function inBunker43(){try{return typeof bunkCam42==='function'&&!!bunkCam42()}catch(e){return false}}
function fpvWanted43(){if(!S.playing)return false;
  if((typeof GUN41!=='undefined'&&GUN41.on)||(typeof CANNON!=='undefined'&&CANNON.on)||(typeof DANCE!=='undefined'&&DANCE.on))return false;
  // v45: in a vehicle (or on a ride) first person is there when you pick it with C, seen from his own eyes in the seat
  if(fpvInVeh45())return (CAM.mode===3||!!FPV43.m3)&&!!(karl&&karl.userData&&karl.userData.archie);
  return CAM.mode===3||inBunker43()}
function fpvInVeh45(){return !!(S.ride||P.veh)||!(P.mode==='foot'||P.mode==='swim')}
const _fq1=new THREE.Quaternion(),_fq2=new THREE.Quaternion(),_fm1=new THREE.Matrix4(),_fv1=new THREE.Vector3(),_fv2=new THREE.Vector3(),_fup=new THREE.Vector3(0,1,0),_fup2=new THREE.Vector3();
// v45: his eyes in the seat. The point between the eyes is found once in the head bone's own frame; the view turns with him and the vehicle,
// pitching fully but leaning only half as much as the vehicle rolls, and a drag looks round the cabin
const FPE45={loc:null,q:new THREE.Quaternion(),f:new THREE.Vector3(),u:new THREE.Vector3(),heads:null};
function fpvEyeLoc45(){const R=karl&&karl.userData.archie;if(!R||!R.head||!R.head.b)return null;if(FPE45.loc&&FPE45.b===R.head.b)return FPE45.loc;const hb=R.head.b;let eye=null;
  karl.traverse(o=>{if(eye||!o.isSkinnedMesh||!/Eye/.test(o.material.name||''))return;const sk=o.skeleton,i=sk.bones.indexOf(hb);if(i<0)return;const g=o.geometry;g.computeBoundingBox();const c=new THREE.Vector3();g.boundingBox.getCenter(c);
    // both eyes: the pair is symmetric about the middle, so the centre line is x=0 in the model's bind space
    c.x=0;eye=c.applyMatrix4(o.bindMatrix).applyMatrix4(sk.boneInverses[i])});
  FPE45.b=hb;FPE45.loc=eye||new THREE.Vector3(0,0.09,0.08);return FPE45.loc}
function fpvVehEye45(E,T,U,yaw,pitch){const R=karl.userData.archie,hb=R.head.b;karl.updateMatrixWorld(true);const loc=fpvEyeLoc45();E.copy(loc).applyMatrix4(hb.matrixWorld);
  karl.getWorldQuaternion(FPE45.q);const f=FPE45.f.set(Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),Math.sin(yaw)*Math.cos(pitch)).applyQuaternion(FPE45.q);
  U.set(0,1,0).applyQuaternion(FPE45.q).add(_fup).normalize();E.addScaledVector(f,0.02);T.copy(E).add(f)}
function fpvHead45(show){if(!karl)return;if(show&&FPE45.shown!==false)return;if(!show&&FPE45.shown!==false)FPE45.heads=null;if(!FPE45.heads){const L=[],R=karl.userData.archie;karl.traverse(o=>{if(!o.isMesh)return;let h=/Head|Eye|Bald|Old_Long|Lash|Teeth|Tongue|Brow|Hair/.test((o.material&&o.material.name)||'');
    if(!h&&R&&R.head&&!o.isSkinnedMesh)for(let p=o.parent;p&&p!==karl;p=p.parent)if(p===R.head.b){h=true;break}if(h)L.push(o)});FPE45.heads=L}
  // hats and glasses are put back on by their own code every frame, so while hidden this runs every frame too
  FPE45.shown=show;for(const o of FPE45.heads){if(show){if(o.userData.fp45!=null){o.visible=o.userData.fp45;o.userData.fp45=null}}else{if(o.userData.fp45==null)o.userData.fp45=o.visible;o.visible=false}}}
{const _uc=updateCamera;updateCamera=function(dt){_uc(dt);const d=dt||0.016;const want=fpvWanted43();
  FPV43.k=clamp(FPV43.k+(want?1:-1)*d*3.2,0,1);
  if(FPV43.k<=0){if(FPV43.hid){if(FPV43.hid==='body'&&karl)karl.visible=true;fpvHead45(true);FPV43.hid=false}if(camera.near!==0.3){camera.near=0.3;camera.updateProjectionMatrix()}}
  else{const k=FPV43.k*FPV43.k*(3-2*FPV43.k);const sw=P.mode==='swim';const mv=Math.abs(P.spd);
    // the head bobs a little when walking; looking up and down eases back to level when you walk on
    const bob=(!sw&&mv>0.3)?Math.sin((P.ph||0)*2)*0.022*Math.min(1,mv/3):0;if(!CAM.drag&&mv>0.6)FPV43.pitch*=Math.exp(-d*0.7);
    const armed=typeof aimArmed==='function'&&aimArmed();const pitch=armed?AIM.v:FPV43.pitch;const a=P.a;
    const inV=fpvInVeh45();if(inV){if(!CAM.drag&&Math.abs(P.spd)>1)FPV43.vyaw*=Math.exp(-d*1.2);fpvVehEye45(_fv1,_fv2,_fup2,FPV43.vyaw,pitch);_fm1.lookAt(_fv1,_fv2,_fup2)}
    else{const dn=sw?0:clamp(-pitch/1.2,0,1),fo=0.14+0.1*dn;const ex=P.x+Math.cos(a)*fo,ey=P.h+(sw?0.32:1.64-0.06*dn)+bob,ez=P.y+Math.sin(a)*fo;const fx=Math.cos(a)*Math.cos(pitch),fy=Math.sin(pitch),fz=Math.sin(a)*Math.cos(pitch);
    _fm1.lookAt(_fv1.set(ex,ey,ez),_fv2.set(ex+fx,ey+fy,ez+fz),_fup)}_fq2.setFromRotationMatrix(_fm1);_fq1.copy(camera.quaternion);
    camera.position.lerp(_fv1,k);camera.quaternion.copy(_fq1).slerp(_fq2,k);if(shake>0&&k>0.5){camera.position.x+=(Math.random()-0.5)*shake*0.2;camera.position.y+=(Math.random()-0.5)*shake*0.2}
    const fov=camera.fov*(1-k)+(inV?72:FPV43.fov)*k,near=k>0.5?(inV?0.07:FPV43.near):0.3;if(Math.abs(camera.fov-fov)>0.01||camera.near!==near){camera.fov=fov;camera.near=near;camera.updateProjectionMatrix()}
    // his own head would fill the view
    if(karl){if(k>0.55){if(FPV43.hid==='body')karl.visible=true;fpvHead45(false);FPV43.hid='head'}else if(FPV43.hid){if(FPV43.hid==='body')karl.visible=true;fpvHead45(true);FPV43.hid=false}}}
  try{updateAim43()}catch(e){console.error('aim43',e)}}}
// mouse: in first person a drag turns you and looks up and down
canvas.addEventListener('pointerdown',e=>{FPV43.last={x:e.clientX,y:e.clientY}});
canvas.addEventListener('pointermove',e=>{if(!CAM.drag||FPV43.k<0.5||SPRM43.on)return;if(typeof aimArmed==='function'&&aimArmed())return;const L=FPV43.last||{x:e.clientX,y:e.clientY};const dx=e.clientX-L.x,dy=e.clientY-L.y;FPV43.last={x:e.clientX,y:e.clientY};
  CAM.yawOff=CAM.drag.yo;CAM.pitch=CAM.drag.p;if(fpvInVeh45())FPV43.vyaw=clamp(FPV43.vyaw+dx*0.0034,-2.4,2.4);else P.a+=dx*0.0034;FPV43.pitch=clamp(FPV43.pitch-dy*0.003,fpvInVeh45()?-1.3:-1.48,1.3)});
function cycleCam43(){CAM.mode=(CAM.mode+1)%4;CAM.yawOff=0;if(CAM.mode===3){FPV43.pitch=0;FPV43.vyaw=0}
  toast([tr('Kamera: bakom','Camera: behind'),tr('Kamera: snett bakifrån','Camera: three-quarter'),tr('Kamera: från sidan','Camera: from the side'),tr('Kamera: med hans ögon (dra med musen för att titta)','Camera: through his eyes (drag the mouse to look)')][CAM.mode],'')}
addEventListener('keydown',e=>{if(e.code!=='KeyC'||!S.playing||menuOpen)return;const ae=document.activeElement;if(ae&&/INPUT|TEXTAREA/.test(ae.tagName))return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)cycleCam43()},true);
try{const tc=$('#t-c');if(tc)tc.addEventListener('pointerdown',e=>{e.preventDefault();e.stopImmediatePropagation();cycleCam43()},true)}catch(e){}
// in vehicles the fourth camera is the usual one from behind
{const _uc=updateCamera;updateCamera=function(dt){if(CAM.mode===3&&(fpvInVeh45()||!fpvWanted43())){CAM.mode=0;FPV43.m3=true;try{return _uc(dt)}finally{CAM.mode=3;FPV43.m3=false}}return _uc(dt)}}

// ---------- spray painting with the mouse: hold the left button and the paint goes where the pointer is ----------
const SPRM43={on:false,x:0,y:0,told:false,farT:0};
function sprayMouseOk43(){return HELD.kind==='spray'&&P.mode==='foot'&&!menuOpen&&!S.ride&&!P.veh&&SPR41.left>0&&S.playing&&!S.paused}
canvas.addEventListener('pointerdown',e=>{if(e.button!==0||!sprayMouseOk43())return;SPRM43.on=true;SPRM43.x=e.clientX;SPRM43.y=e.clientY;CAM.drag=null;SPR41.tT=0});
canvas.addEventListener('pointermove',e=>{SPRM43.x=e.clientX;SPRM43.y=e.clientY;if(SPRM43.on)CAM.drag=null});
addEventListener('pointerup',()=>{SPRM43.on=false});canvas.addEventListener('pointercancel',()=>{SPRM43.on=false});
const _spN43=new THREE.Vector2(),_spR43=new THREE.Raycaster();
function sprayAim43(){const r=canvas.getBoundingClientRect();_spN43.set((SPRM43.x-r.left)/r.width*2-1,-(SPRM43.y-r.top)/r.height*2+1);_spR43.setFromCamera(_spN43,camera);_spR43.far=40;
  let best=40,hit=null;const hits=SPR41.tg.length?_spR43.intersectObjects(SPR41.tg,true):[];
  for(const h of hits){const ob=h.object;if(ob.isInstancedMesh||ob.isLine||ob.isLineSegments||ob.isSprite||ob.userData.noSolid)continue;const mt=ob.material;if(mt&&mt.transparent&&!mt.alphaTest)continue;best=h.distance;hit=h.point.clone();break}
  // the ground in front of whatever was hit: coarse steps, then halve in on it
  const o=_spR43.ray.origin,d=_spR43.ray.direction;const under=s=>{const x=o.x+d.x*s,y=o.y+d.y*s,z=o.z+d.z*s;return y<=surfAt(x,z,y+0.3)};
  let a=0.2;for(let s=0.7;s<best;s+=0.5){if(under(s)){let lo=a,hi=s;for(let i=0;i<6;i++){const m=(lo+hi)/2;if(under(m))hi=m;else lo=m}const x=o.x+d.x*hi,z=o.z+d.z*hi;hit=new THREE.Vector3(x,surfAt(x,z,o.y+d.y*hi+0.3),z);break}a=s}
  return hit}
updateSpray41=function(dt){const mouse=SPRM43.on&&sprayMouseOk43();const on=HELD.kind==='spray'&&P.mode==='foot'&&(keys.use||mouse)&&!menuOpen&&!!HELD.mesh&&SPR41.left>0;sprHiss41(on);if(!on){SPR41.acc=0;return}sprayInit41();
  SPR41.left-=dt;if(SPR41.left<=0){toast(tr('Tom','Empty'),tr('Sprayburken är tom. F kastar den.','The spray can is empty. F throws it.'));return}
  SPR41.acc+=dt*50;if((SPR41.tT-=dt)<0){SPR41.tg=sprayTargets41();SPR41.tT=0.3}
  const m=HELD.mesh.position,a=P.a;const o=new THREE.Vector3(m.x+Math.cos(a)*0.05,m.y+0.2,m.z+Math.sin(a)*0.05);let dir=null,reach=3.2;
  if(mouse){const T=sprayAim43();if(!T){SPR41.acc=0;return}
    // turn to face the spot; the camera stays where it is
    if(FPV43.k<0.5&&Math.hypot(T.x-P.x,T.z-P.y)>0.35){const da=angDiff(P.a,Math.atan2(T.z-P.y,T.x-P.x)),st=clamp(da,-7*dt,7*dt);P.a+=st;CAM.yawOff-=st}
    dir=T.clone().sub(o);const L=dir.length();if(L>3.6){SPR41.acc=0;if((SPRM43.farT+=dt)>0.5&&!SPRM43.told){SPRM43.told=true;toast(tr('För långt bort','Too far'),tr('Burken når bara ett par meter. Gå närmare väggen.','The can only reaches a couple of metres. Go closer.'),'#ffd84a')}return}
    SPRM43.farT=0;dir.normalize();SPR41.pitch=clamp(Math.asin(dir.y),-0.8,1.05);reach=L+0.5}
  const pc=Math.cos(SPR41.pitch),ps=Math.sin(SPR41.pitch);
  while(SPR41.acc>1){SPR41.acc--;if(dir)_sd41.set(dir.x+(Math.random()-0.5)*0.04,dir.y+(Math.random()-0.5)*0.04,dir.z+(Math.random()-0.5)*0.04).normalize();
    else _sd41.set(Math.cos(a)*pc+(Math.random()-0.5)*0.045,ps+(Math.random()-0.5)*0.045,Math.sin(a)*pc+(Math.random()-0.5)*0.045).normalize();
    _sprR.set(o,_sd41);_sprR.far=reach;let hp=null,hn=null,dist=reach;const hits=SPR41.tg.length?_sprR.intersectObjects(SPR41.tg,true):[];
    for(const h of hits){const ob=h.object;if(ob.isInstancedMesh||ob.isLine||ob.isLineSegments||ob.isSprite||ob.userData.noSolid)continue;const mt=ob.material;if(mt&&mt.transparent&&!mt.alphaTest)continue;hp=h.point.clone();hn=h.face?h.face.normal.clone().transformDirection(ob.matrixWorld):new THREE.Vector3(0,1,0);dist=h.distance;break}
    for(let s=0.2;s<dist;s+=0.1){const px=o.x+_sd41.x*s,py=o.y+_sd41.y*s,pz=o.z+_sd41.z*s;const gh=surfAt(px,pz,py+0.3);if(py<=gh){hp=new THREE.Vector3(px,gh,pz);hn=new THREE.Vector3(0,1,0);dist=s;break}}
    if(!hp)continue;if(hn.dot(_sd41)>0)hn.negate();sprayDot41(hp,hn,0.02+0.016*dist+Math.random()*0.008)}};
// stand still and hold the can up while painting with the mouse; a crosshair pointer while you hold a can
{const _st=step;step=function(dt){if(SPRM43.on&&sprayMouseOk43()){const k={u:keys.up,d:keys.down,l:keys.left,r:keys.right};keys.up=keys.down=keys.left=keys.right=false;P.spd=0;try{return _st.apply(this,arguments)}finally{keys.up=k.u;keys.down=k.d;keys.left=k.l;keys.right=k.r}}return _st.apply(this,arguments)}}
{const _ip=itemPose;itemPose=function(k,dt){_ip(k,dt);if(k&&SPRM43.on&&sprayMouseOk43()){const A=k.userData.arms[1];A.sh.rotation.z=1.25+SPR41.pitch*0.9;A.el.rotation.z=0.15;A.sh.rotation.x=0.08}}}
{let cur='';const _ui=updateItems;updateItems=function(dt){_ui(dt);const c=HELD.kind==='spray'&&P.mode==='foot'?'crosshair':'';if(c!==cur){cur=c;canvas.style.cursor=c}}}

// ---------- the cannons: a dotted arc and a red ring where the shell will land ----------
const AIM43={line:null,ring:null,key:'',n:0};
function aimInit43(){if(AIM43.line)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3*120),3));g.setDrawRange(0,0);
  const L=new THREE.Line(g,new THREE.LineDashedMaterial({color:0xffe070,dashSize:4,gapSize:3,transparent:true,opacity:0.8,depthTest:false,depthWrite:false,toneMapped:false}));L.frustumCulled=false;L.renderOrder=998;scene.add(L);
  const rm=new THREE.MeshBasicMaterial({color:0xff4a2a,transparent:true,opacity:0.92,depthTest:false,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
  const ring=new THREE.Group();const r1=new THREE.Mesh(new THREE.RingGeometry(0.8,1,48),rm);r1.rotation.x=-Math.PI/2;ring.add(r1);const r2=new THREE.Mesh(new THREE.RingGeometry(0.28,0.36,32),rm);r2.rotation.x=-Math.PI/2;ring.add(r2);
  for(const a of [0,Math.PI/2]){const b=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.07),rm);b.rotation.x=-Math.PI/2;b.rotation.z=a;for(const s of [-1,1]){const c=b.clone();c.position.set(Math.cos(a)*0.62*s,0,-Math.sin(a)*0.62*s);ring.add(c)}}
  ring.traverse(o=>{o.renderOrder=999;o.frustumCulled=false});scene.add(ring);AIM43.line=L;AIM43.ring=ring;L.visible=ring.visible=false}
function aimTrace43(o,v){const pts=[[o[0],o[1],o[2]]];let x=o[0],y=o[1],z=o[2],vx=v[0],vy=v[1],vz=v[2];const h=0.05;let hit=null;
  for(let t=0;t<40;t+=h){vy-=9.81*h;x+=vx*h;y+=vy*h;z+=vz*h;if(!inReg(x,z,0))break;
    const g=groundAt(x,z);if(g<-0.3&&y<=0.1&&!onPier(x,z)){hit=[x,0.06,z];break}
    if(y<g+40){const s=surfAt(x,z,y+1);if(y<=s){hit=[x,s+0.05,z];break}const b=buildingAt(x,z,0.3);if(b&&y<bldTop(b)){hit=[x,y,z];break}}
    pts.push([x,y,z])}
  if(hit)pts.push(hit);return {pts,hit}}
function updateAim43(){let o=null,v=null;
  if(typeof GUN41!=='undefined'&&GUN41.on&&GUN41.grp){o=gunMuzzle41();const d=gunDir41();v=[d[0]*GUN41V,d[1]*GUN41V,d[2]*GUN41V]}
  else if(typeof CANNON!=='undefined'&&CANNON.on&&CANNON.g){const C=CANNON,a=C.yaw,ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(C.el),se=Math.sin(C.el),py=C.base+1.2+1.45;o=[C.x+ca*ce*5.5,py+se*5.5,C.y+sa*ce*5.5];v=[ca*ce*150,se*150,sa*ce*150]}
  if(!o){if(AIM43.line&&AIM43.line.visible){AIM43.line.visible=AIM43.ring.visible=false}AIM43.key='';return}
  aimInit43();const key=o.map(q=>q.toFixed(2)).join()+v.map(q=>q.toFixed(2)).join();
  if(key!==AIM43.key){AIM43.key=key;const r=aimTrace43(o,v);const A=AIM43.line.geometry.attributes.position,N=r.pts.length,M=Math.min(120,N);
    for(let i=0;i<M;i++){const p=r.pts[Math.round(i*(N-1)/Math.max(1,M-1))];A.setXYZ(i,p[0],p[1],p[2])}A.needsUpdate=true;AIM43.line.geometry.setDrawRange(0,M);AIM43.line.geometry.computeBoundingSphere();AIM43.line.computeLineDistances();
    AIM43.ring.visible=!!r.hit;if(r.hit)AIM43.ring.position.set(r.hit[0],r.hit[1],r.hit[2])}
  AIM43.line.visible=true;if(AIM43.ring.visible){const d=camera.position.distanceTo(AIM43.ring.position);AIM43.ring.scale.setScalar(Math.max(2.2,d*0.024))}}

// ---------- dancing: the arm signs were the wrong way round (arms swung into the body); overhead arms share the lift with the collarbones ----------
{const _dr=danceRig;danceRig=function(k){_dr(k);const u=k.userData,A=u.arms;const t=DANCE.t,mv=Math.floor(t/4.5)%4,b=t*TAU*2.1,up=Math.sin(b)>0;
  for(let i=0;i<2;i++){const s=A[i].sh.rotation;s.x=-s.x;if(s.z>2.3)s.z=2.3+(s.z-2.3)*0.4}
  if(mv===0&&!up){const s=A[1].sh.rotation;s.z=0.95;s.x=0.3;A[1].el.rotation.z=0.5}
  if(mv===2)for(let i=0;i<2;i++){const s=A[i].sh.rotation;s.x=(i?-1:1)*0.22}}}
const _cq43=new THREE.Quaternion(),_cq43b=new THREE.Quaternion(),_cv43=new THREE.Vector3();
function clavs43(k){const u=k.userData;if(u.clv43)return u.clv43;const R=u.archie;if(!R||!R.ua)return null;u.clv43=R.ua.map(r=>{const c=r&&r.b&&r.b.parent;return c&&/Clavicle/i.test(c.name)?{b:c,q0:c.quaternion.clone()}:null});return u.clv43}
{const _aa=applyArchie;applyArchie=function(k){const u=k.userData,L=u&&u.archie?clavs43(k):null;if(!L)return _aa(k);const sv=[],ang=[];
  for(let i=0;i<2;i++){const s=u.arms[i].sh.rotation;const e=Math.acos(clamp(Math.cos(s.z)*Math.cos(s.x),-1,1));const a=(i?-1:1)*0.3*sstep(1.15,2.4,e);ang.push(a);sv.push(s.x);s.x=s.x-a*Math.cos(s.z)}
  try{_aa(k)}finally{for(let i=0;i<2;i++)u.arms[i].sh.rotation.x=sv[i]}
  for(let i=0;i<2;i++){const C=L[i];if(!C)continue;if(Math.abs(ang[i])<1e-4){C.b.quaternion.copy(C.q0);continue}
    // the lift turns about his own forward axis, expressed in the collarbone's parent frame
    C.b.parent.updateWorldMatrix(true,false);C.b.parent.getWorldQuaternion(_cq43).invert();k.getWorldQuaternion(_cq43b);_cv43.set(1,0,0).applyQuaternion(_cq43b).applyQuaternion(_cq43).normalize();
    _cq43b.setFromAxisAngle(_cv43,ang[i]);C.b.quaternion.copy(C.q0).premultiply(_cq43b)}}}

// ---------- Kastellet: the bunker is dug into the hill. The hilltop is levelled round it and the ground is cut open over it ----------
function khDig43(){const B=KHB41;if(!B||B.above)return;let sum=0,n=0;for(let u=0;u<=6.5;u+=1)for(let v=-2;v<=2;v+=1){const p=bW41(B,u,v);sum+=groundAt(p[0],p[1]);n++}
  const T=sum/n;const x0=B.cx-30,x1=B.cx+30,y0=B.cy-30,y1=B.cy+30;const i0=Math.floor((x0-REG.x0)/CS),i1=Math.floor((x1-REG.x0)/CS),j0=Math.floor((y0-REG.y0)/CS),j1=Math.floor((y1-REG.y0)/CS);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]===C_WATER)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const d=bunkFootD42(B,x,y);const w=1-sstep(4.5,10,d);if(w>0)HG[k]+=(T-0.06-HG[k])*w}
  B.T=T;B.F=T-B.depth}
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{khDig43()}catch(e){console.error('kh43',e)}return r}}
function khMask43(x0,y0){const B=KHB41;const N=512,sc=N/TS,cv=cvs41(N,N),g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,N,N);g.fillStyle='#fff';
  const box=(u0,u1,v0,v1)=>{g.beginPath();[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].forEach(([u,v],i)=>{const p=bW41(B,u,v);const X=(p[0]-x0)*sc,Y=(p[1]-y0)*sc;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.fill()};
  const m=0.3;box(-0.45-m,6.95+m,-2.65-m,2.65+m);box(-5.4-m,-0.35,-0.94-m,0.94+m);
  const mk=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t};
  // the same shape the other way round as an alpha map, so the ground over the hole casts no shadow into it either
  const cv2=cvs41(N,N),g2=cv2.getContext('2d');g2.fillStyle='#fff';g2.fillRect(0,0,N,N);g2.globalCompositeOperation='difference';g2.drawImage(cv,0,0);return [mk(cv),mk(cv2)]}
{const _bc=buildChunk;buildChunk=function(ci,cj){const res=_bc(ci,cj);try{const B=KHB41;if(res.mat&&B&&!B.above){const x0=ci*TS,y0=cj*TS;if(B.cx>x0-14&&B.cx<x0+TS+14&&B.cy>y0-14&&B.cy<y0+TS+14){
    const [t,ta]=khMask43(x0,y0);res.disp.push(t,ta);const mat=res.mat,ob=mat.onBeforeCompile;
    mat.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);sh.uniforms.tK43={value:t};sh.fragmentShader='uniform sampler2D tK43;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n  if(texture2D(tK43,vMapUv).r>0.5)discard;')};
    const ok=mat.customProgramCacheKey;mat.customProgramCacheKey=()=>(ok?ok.call(mat):'')+'+k43';mat.needsUpdate=true;
    const tm=res.grp.children.find(o=>o.isMesh&&o.material===mat);if(tm){const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,alphaMap:ta,alphaTest:0.5});tm.customDepthMaterial=dm;res.disp.push(dm)}}}}catch(e){console.error('kh43 mask',e)}return res}}
// no granite boulders or trees in the dug area
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);const B=KHB41;if(!B||B.above)return out;return out.filter(t=>!(Math.abs(t.x-B.cx)<16&&Math.abs(t.y-B.cy)<16&&bunkFootD42(B,t.x,t.y)<4))}}

// ---------- the land between the sea and the pond north of Skarpövägen goes: the pond opens into the sea ----------
const POND43=[1088,-849,1113,-849,1118,-839,1115,-826,1101,-823,1085,-828,1086,-838];
function pondSea43(){const P=POND43;const i0=Math.floor((1060-REG.x0)/CS),i1=Math.floor((1145-REG.x0)/CS),j0=Math.floor((-875-REG.y0)/CS),j1=Math.floor((-800-REG.y0)/CS);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const ins=pipF(P,x,y),d=polyDistF(P,x,y);
    if(ins){COV[k]=C_WATER;HG[k]=Math.min(HG[k],-0.45-0.9*sstep(0,7,d))}
    else if(d<6&&COV[k]!==C_WATER&&COV[k]!==C_PAVED){HG[k]=Math.min(HG[k],0.15+0.75*sstep(0,6,d))}}
  // shore distances again round the new water
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i,w=COV[k]===C_WATER;let d=1e9;for(let b=-8;b<=8;b++)for(let a=-8;a<=8;a++){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=CW||jj>=CHH)continue;if((COV[jj*CW+ii]===C_WATER)!==w)d=Math.min(d,Math.hypot(a,b))}
    if(d<1e9){const v=d*CS-CS/2;SHD[k]=w?-v:v}}}
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{pondSea43()}catch(e){console.error('pond43',e)}return r}}

// ---------- new ground tiles: a quick rough paint first, then the full texture a few rows per frame ----------
// (painting a whole 512 px tile took 50–80 ms in one go; at helicopter speed that was a stutter several times a second)
const PP43={q:[]};
{const _gm=groundMat40;groundMat40=function(mat,wt){_gm(mat,wt);mat.userData.w40t=wt;const f=mat.onBeforeCompile;
  mat.onBeforeCompile=function(sh,r){f.call(this,sh,r);if(sh.uniforms.tW40){sh.uniforms.tW40.value=mat.userData.w40t;mat.userData.w40u=sh.uniforms.tW40}}}}
{const _bc=buildChunk;buildChunk=function(ci,cj){if(!(worldReady&&S.playing))return _bc(ci,cj);CPX=128;WPX40=64;let res;try{res=_bc(ci,cj)}finally{CPX=TPX;WPX40=256}
  if(res&&res.mat)PP43.q.push({res,k:chunkKey(ci,cj),x0:ci*TS,y0:cj*TS,ph:0,row:0});return res}}
function swapTex43(R,old,t){const i=R.disp.indexOf(old);if(i>=0)R.disp[i]=t;else R.disp.push(t);if(old&&old!==t)old.dispose()}
function ppStep43(){const Q=PP43.q;if(!Q.length)return;const t0=performance.now(),B=Q.length>5?7:4;
  while(Q.length&&performance.now()-t0<B){let bi=0,bd=1e9;for(let i=0;i<Q.length;i++){const j=Q[i];const d=Math.hypot(j.x0+TS/2-P.x,j.y0+TS/2-P.y);if(d<bd){bd=d;bi=i}}
    const J=Q[bi],R=J.res;if(chunks.get(J.k)!==R||!R.mat){Q.splice(bi,1);continue}
    if(J.ph===0){J.N=TPX;J.c=document.createElement('canvas');J.c.width=J.c.height=J.N;J.g=J.c.getContext('2d');J.img=J.g.createImageData(J.N,J.N);J.row=0;J.ph=1}
    else if(J.ph===1){const r1=Math.min(J.N,J.row+12);paintRows(J.img.data,J.N,J.x0,J.y0,J.row,r1);J.row=r1;if(r1>=J.N)J.ph=2}
    else if(J.ph===2){const t=paintDeco(J.c,J.g,J.img,J.x0,J.y0,R.trees||[]);const old=R.mat.map;R.mat.map=t;swapTex43(R,old,t);J.img=J.g=J.c=null;
      if(!R.mat.userData.w40t){Q.splice(bi,1);continue}J.N=WPX40;J.c=document.createElement('canvas');J.c.width=J.c.height=J.N;J.g=J.c.getContext('2d');J.img=J.g.createImageData(J.N,J.N);J.row=0;J.ph=3}
    else if(J.ph===3){const r1=Math.min(J.N,J.row+12);weightRows40(J.img.data,J.N,J.x0,J.y0,J.row,r1);J.row=r1;if(r1>=J.N)J.ph=4}
    else{const t=weightDeco40(J.c,J.g,J.img,J.x0,J.y0);const U=R.mat.userData,old=U.w40t;U.w40t=t;if(U.w40u)U.w40u.value=t;swapTex43(R,old,t);Q.splice(bi,1)}}}
// parked vehicles: build the nearest few each frame instead of every one in range at once
const VM43={pend:0};
updateVehMeshes=function(){const t0=performance.now(),want=[];for(const [k,a] of vGrid)for(const v of a){const d=Math.hypot(v.x-P.x,v.y-P.y);if(d<380&&!v.mesh)want.push([d,v]);else if(d>460&&v.mesh){scene.remove(v.mesh);v.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose()});v.mesh=null}}
  want.sort((a,b)=>a[0]-b[0]);let n=0;for(const [d,v] of want){if(n>0&&performance.now()-t0>4)break;v.mesh=vehMesh(v);scene.add(v.mesh);placeVeh(v);n++}VM43.pend=want.length-n};
{let skip=0;const _u=updateChunks;updateChunks=function(px,py,b,f){const t=performance.now();const r=_u(px,py,b,f);if(worldReady){if(!f&&skip<2&&performance.now()-t>6){skip++;return r}skip=0;try{ppStep43();if(VM43.pend>0)updateVehMeshes()}catch(e){console.error('pp43',e)}}return r}}

// ================= v43 driving (Jonas): grip and slides you can hold, tyre marks, exhaust, hands on a turning wheel =================
// what is under the wheels
function surfKind43(x,y,h){const g=groundAt(x,y);const br=onBridge(x,y,h);if(br||ferryDeckAt(x,y)||onPier(x,y))return 'asphalt';if(g<-0.3)return 'water';
  const nr=nearRoad(x,y,6,rd=>!rd.tunnel);if(nr&&nr.d<=0.4)return nr.rd.paved?'asphalt':'gravel';const c=covAt(x,y);
  return c===C_PAVED?'asphalt':c===C_SAND?'sand':c===C_ROCK?'rock':'grass'}
// sideways grip (m/s²) and how fast a slide is caught again (m/s²)
const GRIP43={asphalt:[13,8],rock:[10,6],gravel:[9,5.2],grass:[7,3.6],sand:[6,3],water:[5,3]};
const DRV43={surf:'asphalt',sT:0};
// The tyres can only pull the car round so hard; ask for more (a hard turn at speed) and the car keeps some of its old
// direction and slides. The slide angle has a limit, so the car does not spin, and steering into it catches it sooner.
// On grass the wheel turns as on the road; the grass simply holds less.
{const _s=step;step=function(dt){const m=P.mode,v=P.veh;if(!v||S.ride||m!=='car'||VP29.air||!(dt>0))return _s(dt);
  if((DRV43.sT-=dt)<=0){DRV43.sT=0.12;DRV43.surf=surfKind43(P.x,P.y,P.h)}
  const gp=GRIP43[DRV43.surf]||GRIP43.asphalt,mul=v.big?0.75:v.model==='Porsche Boxster'?1.15:v.kind2==='quad'?1.05:1,G=gp[0]*mul;
  const st=(keys.right?1:0)-(keys.left?1:0),sl0=VP33.slip||0;VP33.gd=gp[1]*mul*(st*sl0>0?1.6:1);VP33.gh=DRV43.surf==='asphalt'||DRV43.surf==='rock'?2.2:1.7;
  const a0=P.a;P.offroad=false;_s(dt);if(P.veh!==v||P.mode!=='car')return;
  const da=angDiff(a0,P.a)-(VP33.hy||0),sp=P.spd,sl=VP33.slip||0,V=Math.hypot(sp,sl);
  if(sp>2&&V>2){const lim=G*dt/V,e=da-clamp(da,-lim,lim);if(e){const c=Math.cos(e),s=Math.sin(e);P.spd=sp*c+sl*s;VP33.slip=-sp*s+sl*c}}
  if(P.spd>3){const cap=VP33.hb?1.2:(DRV43.surf==='asphalt'||DRV43.surf==='rock'?0.42:0.55);const b=Math.atan2(VP33.slip,P.spd);
    if(Math.abs(b)>cap){const d=(b-Math.sign(b)*cap)*Math.min(1,dt*8);P.a+=d;const c=Math.cos(d),s=Math.sin(d),sp2=P.spd,sl2=VP33.slip;P.spd=sp2*c+sl2*s;VP33.slip=-sp2*s+sl2*c}}}}

// ---------- tyre marks: black rubber on asphalt, dug-up earth on grass, grooves in gravel and sand ----------
const TM43={N:4000,i:0,mesh:null,d0:1e9,d1:-1,w:[],col:{}};
function tmInit43(){if(TM43.mesh)return;const N=TM43.N,pos=new Float32Array(N*12),col=new Float32Array(N*16),nor=new Float32Array(N*12),idx=new Uint32Array(N*6);
  for(let q=0;q<N;q++){for(let k=0;k<4;k++){nor[q*12+k*3+1]=1;pos[q*12+k*3+1]=-999}const b=q*4;idx.set([b,b+1,b+2,b+1,b+3,b+2],q*6)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('color',new THREE.BufferAttribute(col,4));g.setIndex(new THREE.BufferAttribute(idx,1));
  g.attributes.position.setUsage(THREE.DynamicDrawUsage);g.attributes.color.setUsage(THREE.DynamicDrawUsage);
  const mt=new THREE.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false,roughness:0.95,metalness:0,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});
  const me=new THREE.Mesh(g,mt);me.frustumCulled=false;me.renderOrder=2;me.receiveShadow=true;scene.add(me);TM43.mesh=me;
  const C=h=>{const c=new THREE.Color(h);return [c.r,c.g,c.b]};TM43.col={asphalt:[C(0x0b0b0b),0.6],rock:[C(0x101010),0.45],gravel:[C(0x352c22),0.7],grass:[C(0x33261a),0.85],sand:[C(0x7d6a4c),0.55]}}
function tmSeg43(ax,ay,ah,bx,by,bh,w,c,al0,al1){const q=TM43.i;TM43.i=(q+1)%TM43.N;const g=TM43.mesh.geometry,PA=g.attributes.position.array,CA=g.attributes.color.array;
  let dx=bx-ax,dy=by-ay;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const nx=-dy*w/2,ny=dx*w/2,o=q*12;
  PA[o]=ax-nx;PA[o+1]=ah;PA[o+2]=ay-ny;PA[o+3]=ax+nx;PA[o+4]=ah;PA[o+5]=ay+ny;PA[o+6]=bx-nx;PA[o+7]=bh;PA[o+8]=by-ny;PA[o+9]=bx+nx;PA[o+10]=bh;PA[o+11]=by+ny;
  const k=q*16;for(let j=0;j<4;j++){CA[k+j*4]=c[0];CA[k+j*4+1]=c[1];CA[k+j*4+2]=c[2];CA[k+j*4+3]=j<2?al0:al1}TM43.d0=Math.min(TM43.d0,q);TM43.d1=Math.max(TM43.d1,q)}
function tmFlush43(){if(!TM43.mesh||TM43.d1<0)return;const g=TM43.mesh.geometry;for(const [a,n] of [[g.attributes.position,12],[g.attributes.color,16]]){a.updateRange.offset=TM43.d0*n;a.updateRange.count=(TM43.d1-TM43.d0+1)*n;a.needsUpdate=true}TM43.d0=1e9;TM43.d1=-1}
// the wheel contact points in the car's own frame, from its wheels (or from the wheelbase when it has none)
function wheelsLocal43(v){const u=v.mesh&&v.mesh.userData;if(u&&u.wl43)return u.wl43;const out=[];
  if(u&&u.wheels&&u.wheels.length){v.mesh.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(v.mesh.matrixWorld).invert(),p=new THREE.Vector3();for(const w of u.wheels){w.getWorldPosition(p).applyMatrix4(inv);out.push([p.x,p.z])}}
  if(!out.length){const d=vehDims(v);if(d.two)out.push([d.wb/2,0],[-d.wb/2,0]);else for(const a of [1,-1])for(const b of [1,-1])out.push([a*d.wb/2,b*d.tr/2])}
  if(u)u.wl43=out;return out}
function tmEmit43(dt){const v=P.veh,m=P.mode;if(!v||S.ride||!(m==='car'||m==='mc'||m==='moped')||VP29.air||!v.mesh){for(const w of TM43.w)if(w)w.on=false;return}
  const sl=Math.abs(VP33.slip||0),spd=Math.abs(P.spd),hb=VP33.hb&&spd>1.8;const kSl=clamp((sl-0.9)/2.6,0,1);if(kSl<=0&&!hb){for(const w of TM43.w)if(w)w.on=false;return}
  tmInit43();const surf=DRV43.surf==='water'?null:(m==='car'?DRV43.surf:surfKind43(P.x,P.y,P.h));if(!surf){for(const w of TM43.w)if(w)w.on=false;return}
  const C=TM43.col[surf]||TM43.col.asphalt,ca=Math.cos(P.a),sa=Math.sin(P.a),L=wheelsLocal43(v),tw=(v.big?0.3:m==='car'?0.2:0.12)*(surf==='grass'||surf==='sand'||surf==='gravel'?1.25:1);
  for(let i=0;i<L.length;i++){const [lx,lz]=L[i];const rear=lx<0;const k=Math.max(kSl*(rear?1:0.65),hb&&rear?0.75:0);let W=TM43.w[i];if(!W)W=TM43.w[i]={on:false,x:0,y:0,h:0,k:0};
    if(k<=0.02){W.on=false;continue}const x=P.x+lx*ca-lz*sa,y=P.y+lx*sa+lz*ca;const h=surfAt(x,y,P.h+0.3)+0.025;
    if(!W.on||Math.hypot(x-W.x,y-W.y)>4){Object.assign(W,{on:true,x,y,h,k});continue}if(Math.hypot(x-W.x,y-W.y)<0.3)continue;
    tmSeg43(W.x,W.y,W.h,x,y,h,tw,C[0],C[1]*W.k,C[1]*k);Object.assign(W,{x,y,h,k})}}

// ---------- exhaust: thin, ragged wisps from the tailpipe when you put your foot down ----------
const EX43={N:260,i:0,pts:null,p:[],up0:false,boost:0,acc:0};
function exTex43(){const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');const img=g.createImageData(S,S),D=img.data;
  for(let q=0;q<4;q++){const ox=(q&1)*64,oy=(q>>1)*64,sd=q*17.3+3;
    for(let y=0;y<64;y++)for(let x=0;x<64;x++){const u=(x+0.5)/32-1,v=(y+0.5)/32-1;
      // swirled fractal noise inside a soft, uneven edge: wisps and holes rather than a round puff
      const su=u+0.4*(nt(u*1.7+sd,v*1.7-sd)-0.5),sv=v+0.4*(nt(u*1.7-sd+9,v*1.7+sd)-0.5);
      let f=0,a=0.5,fr=2.2;for(let o=0;o<4;o++){f+=a*nt(su*fr+sd*3+o*7.1,sv*fr-sd+o*3.3);a*=0.5;fr*=2.1}
      const r=Math.hypot(su*1.1,sv),fall=Math.max(0,1-r),d=Math.pow(clamp((f-0.28)*2.6,0,1),1.2)*Math.pow(fall*fall*(3-2*fall),0.8);
      const k=4*((oy+y)*S+ox+x);D[k]=D[k+1]=D[k+2]=255;D[k+3]=Math.round(255*d)}}
  g.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;return t}
function exInit43(){if(EX43.pts)return;const N=EX43.N,g=new THREE.BufferGeometry();const pos=new Float32Array(N*3);for(let i=0;i<N;i++)pos[i*3+1]=-999;
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));for(const n of ['aS','aA','aR','aQ','aC'])g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(N),1));
  for(const n of ['position','aS','aA','aR'])g.attributes[n].setUsage(THREE.DynamicDrawUsage);
  const m=new THREE.ShaderMaterial({uniforms:{uT:{value:exTex43()},uK:{value:600},uL:{value:new THREE.Color(1,1,1)}},transparent:true,depthWrite:false,
    vertexShader:'attribute float aS,aA,aR,aQ,aC;varying float vA,vR,vQ,vC;uniform float uK;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;gl_PointSize=aS*uK/max(0.2,-mv.z);vA=aA;vR=aR;vQ=aQ;vC=aC;}',
    fragmentShader:'uniform sampler2D uT;uniform vec3 uL;varying float vA,vR,vQ,vC;void main(){vec2 p=gl_PointCoord-0.5;float c=cos(vR),s=sin(vR);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);if(abs(p.x)>0.5||abs(p.y)>0.5)discard;\n'+
      'vec2 uv=(p+0.5)*0.5+vec2(mod(vQ,2.0),floor(vQ/2.0))*0.5;float a=texture2D(uT,uv).a*vA;if(a<0.003)discard;gl_FragColor=vec4(uL*vC,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.renderOrder=3;scene.add(pts);EX43.pts=pts;for(let i=0;i<N;i++)EX43.p.push({on:false})}
function exPipe43(v){const u=v.mesh.userData;if(u.ex43)return u.ex43;v.mesh.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(v.mesh.matrixWorld).invert(),b=new THREE.Box3(),q=new THREE.Vector3();
  v.mesh.traverse(o=>{if(!o.isMesh||!o.geometry)return;o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;if(!bb)return;for(let i=0;i<8;i++){q.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(o.matrixWorld).applyMatrix4(inv);b.expandByPoint(q)}});
  const two=vehDims(v).two;u.ex43=[b.min.x+(two?0.25:0.06),two?0.32:(v.big?0.35:0.26),two?0.16:(v.big?0.9:0.42),v.big?0.38:v.type==='moped'?0.9:0.84];return u.ex43}
function exEmit43(x,y,z,vx,vy,vz,shade){exInit43();const E=EX43,s=E.p[E.i];E.i=(E.i+1)%E.N;Object.assign(s,{on:true,t:0,life:1.0+Math.random()*0.9,x,y,z,vx,vy,vz,s0:0.07+Math.random()*0.04,s1:0.55+Math.random()*0.45,a0:0.26+Math.random()*0.14,r:Math.random()*6.28,w:(Math.random()-0.5)*1.6,q:Math.floor(Math.random()*4),c:shade*(0.92+Math.random()*0.12)})}
function exUpdate43(dt){const v=P.veh,m=P.mode;
  if(v&&v.mesh&&!S.ride&&!v.wreck&&(m==='car'||m==='mc'||m==='moped')&&v.fuel>0){const up=!!keys.up;if(up&&!EX43.up0&&Math.abs(P.spd)<4)EX43.boost=0.7;EX43.up0=up;EX43.boost=Math.max(0,EX43.boost-dt);
    if(up){const S0=v.big?SPEC.bus:v.spec||SPEC[m]||SPEC.car;const thr=clamp(1-Math.max(0,P.spd)/(S0.max||30),0,1);const rate=6+20*thr+40*EX43.boost;EX43.acc+=rate*dt;
      const pp=exPipe43(v),ca=Math.cos(P.a),sa=Math.sin(P.a);const px=P.x+pp[0]*ca-pp[2]*sa,pz=P.y+pp[0]*sa+pp[2]*ca,py=P.h+pp[1];const vx=ca*P.spd-sa*(VP33.slip||0),vz=sa*P.spd+ca*(VP33.slip||0);
      while(EX43.acc>=1){EX43.acc--;const j=Math.random();exEmit43(px+vx*dt*j,py,pz+vz*dt*j,vx*0.55-ca*(1.4+Math.random()*1.2)+(Math.random()-0.5)*0.5,0.15+Math.random()*0.3,vz*0.55-sa*(1.4+Math.random()*1.2)+(Math.random()-0.5)*0.5,pp[3])}}else EX43.acc=0}
  if(!EX43.pts)return;const g=EX43.pts.geometry,PA=g.attributes.position.array,SA=g.attributes.aS.array,AA=g.attributes.aA.array,RA=g.attributes.aR.array,QA=g.attributes.aQ.array,CA=g.attributes.aC.array;let any=false;
  for(let i=0;i<EX43.N;i++){const s=EX43.p[i];if(!s.on){if(AA[i]!==0){AA[i]=0;PA[i*3+1]=-999;any=true}continue}any=true;s.t+=dt;if(s.t>=s.life){s.on=false;AA[i]=0;PA[i*3+1]=-999;continue}
    const dr=Math.exp(-2.2*dt);s.vx*=dr;s.vz*=dr;s.vy=s.vy*Math.exp(-1.2*dt)+0.22*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.r+=s.w*dt;const u=s.t/s.life;
    PA[i*3]=s.x;PA[i*3+1]=s.y;PA[i*3+2]=s.z;SA[i]=s.s0+(s.s1-s.s0)*(1-Math.exp(-s.t*2.4));AA[i]=s.a0*Math.min(1,s.t*14)*Math.pow(1-u,1.6);RA[i]=s.r;QA[i]=s.q;CA[i]=s.c}
  if(any){for(const n of ['position','aS','aA','aR','aQ','aC'])g.attributes[n].needsUpdate=true}
  const U=EX43.pts.material.uniforms;U.uK.value=renderer.domElement.height/(2*Math.tan(camera.fov*Math.PI/360));const n=TOD.night||0;U.uL.value.setRGB(1-0.8*n,1-0.79*n,1-0.76*n)}
{const _u=updateLife;updateLife=function(dt){_u(dt);try{tmEmit43(dt);tmFlush43();exUpdate43(dt)}catch(e){console.error('drive43',e)}}}

// ---------- his hands stay on the rim as the wheel turns ----------
// arm poses (shoulder z,x,y, elbow, wrist x,y,z) solved against the rig for wheel angles from −1.6 to +1.6 rad
const HANDS43=[0,0.11,0.22].map((d,k)=>Object.assign({d},[{"L":[[0.958,-0.621,-1.123,0.588,0.458,-0.446,0.206],[0.949,-0.591,-1.017,0.671,0.464,-0.319,0.155],[0.953,-0.549,-0.916,0.723,0.465,-0.2,0.109],[0.97,-0.498,-0.818,0.748,0.462,-0.09,0.068],[1.002,-0.444,-0.723,0.746,0.455,0.01,0.033],[1.047,-0.39,-0.629,0.717,0.442,0.101,0.006],[1.105,-0.339,-0.538,0.662,0.424,0.184,-0.016],[1.177,-0.295,-0.454,0.584,0.397,0.258,-0.042],[1.256,-0.27,-0.395,0.51,0.367,0.328,-0.119],[1.356,-0.236,-0.306,0.329,0.325,0.378,-0.038],[1.474,-0.22,-0.233,0.111,0.272,0.425,0.021],[1.559,-0.238,-0.165,-0.026,0.199,0.482,0.033],[1.598,-0.279,-0.089,-0.063,0.141,0.556,0.005],[1.616,-0.33,-0.009,-0.069,0.101,0.636,-0.026],[1.621,-0.384,0.072,-0.07,0.073,0.718,-0.049],[1.616,-0.439,0.155,-0.069,0.054,0.803,-0.067],[1.599,-0.492,0.238,-0.066,0.039,0.892,-0.08]],"R":[[1.593,0.495,-0.568,-0.059,0.045,-0.637,-0.05],[1.609,0.442,-0.502,-0.062,0.029,-0.535,-0.035],[1.615,0.388,-0.435,-0.065,0.008,-0.439,-0.017],[1.609,0.333,-0.366,-0.065,-0.021,-0.348,0.008],[1.59,0.281,-0.296,-0.06,-0.064,-0.264,0.039],[1.55,0.233,-0.228,-0.025,-0.129,-0.188,0.066],[1.462,0.194,-0.162,0.109,-0.214,-0.131,0.052],[1.336,0.177,-0.087,0.323,-0.286,-0.085,-0.015],[1.22,0.189,0.007,0.503,-0.339,-0.035,-0.107],[1.135,0.205,0.067,0.563,-0.407,0.032,-0.024],[1.051,0.243,0.151,0.632,-0.467,0.099,0.007],[0.982,0.294,0.241,0.678,-0.517,0.172,0.033],[0.929,0.353,0.331,0.697,-0.56,0.253,0.067],[0.893,0.414,0.423,0.689,-0.596,0.341,0.11],[0.875,0.473,0.519,0.654,-0.625,0.439,0.16],[0.876,0.525,0.621,0.588,-0.647,0.547,0.215],[0.898,0.563,0.734,0.489,-0.66,0.667,0.273]],"phi":[-1.6,-1.4,-1.2,-1,-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8,1,1.2,1.4,1.6]},{"L":[[1.1,-0.795,-1.062,1.043,0.662,-0.307,0.002],[1.091,-0.736,-0.968,1.078,0.659,-0.18,-0.055],[1.099,-0.667,-0.881,1.086,0.65,-0.069,-0.111],[1.121,-0.593,-0.799,1.066,0.636,0.027,-0.162],[1.158,-0.517,-0.72,1.018,0.615,0.111,-0.205],[1.209,-0.442,-0.642,0.943,0.586,0.183,-0.237],[1.272,-0.372,-0.567,0.84,0.55,0.245,-0.256],[1.349,-0.308,-0.496,0.708,0.504,0.298,-0.263],[1.433,-0.263,-0.436,0.57,0.444,0.347,-0.281],[1.542,-0.219,-0.376,0.351,0.388,0.382,-0.225],[1.667,-0.193,-0.315,0.087,0.301,0.419,-0.14],[1.744,-0.21,-0.245,-0.051,0.2,0.481,-0.096],[1.776,-0.254,-0.166,-0.082,0.131,0.556,-0.096],[1.792,-0.305,-0.086,-0.088,0.088,0.634,-0.107],[1.798,-0.36,-0.008,-0.089,0.058,0.712,-0.116],[1.794,-0.416,0.069,-0.088,0.036,0.794,-0.123],[1.78,-0.47,0.145,-0.086,0.018,0.88,-0.13]],"R":[[1.775,0.475,-0.406,-0.081,0.073,-0.684,-0.095],[1.789,0.421,-0.356,-0.083,0.058,-0.576,-0.086],[1.792,0.367,-0.305,-0.085,0.039,-0.473,-0.077],[1.787,0.312,-0.251,-0.085,0.014,-0.376,-0.067],[1.77,0.259,-0.191,-0.08,-0.024,-0.285,-0.056],[1.735,0.211,-0.128,-0.047,-0.086,-0.203,-0.06],[1.647,0.172,-0.068,0.103,-0.184,-0.138,-0.118],[1.509,0.161,-0.007,0.367,-0.281,-0.097,-0.222],[1.387,0.178,0.058,0.578,-0.357,-0.058,-0.294],[1.287,0.212,0.123,0.711,-0.44,-0.009,-0.287],[1.193,0.269,0.2,0.836,-0.519,0.042,-0.289],[1.113,0.338,0.279,0.93,-0.59,0.099,-0.275],[1.048,0.416,0.353,0.996,-0.654,0.164,-0.243],[0.998,0.498,0.425,1.035,-0.712,0.236,-0.196],[0.966,0.58,0.497,1.045,-0.761,0.318,-0.136],[0.953,0.659,0.574,1.028,-0.802,0.411,-0.069],[0.96,0.729,0.661,0.983,-0.834,0.517,0.002]],"phi":[-1.6,-1.4,-1.2,-1,-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8,1,1.2,1.4,1.6]},{"L":[[1.296,-0.837,-1,1.224,0.906,-0.207,-0.068],[1.293,-0.763,-0.924,1.235,0.89,-0.091,-0.149],[1.308,-0.68,-0.858,1.212,0.866,0.006,-0.225],[1.338,-0.592,-0.801,1.155,0.832,0.086,-0.291],[1.382,-0.504,-0.746,1.066,0.79,0.152,-0.343],[1.437,-0.416,-0.691,0.944,0.74,0.205,-0.375],[1.506,-0.331,-0.634,0.785,0.681,0.246,-0.384],[1.591,-0.252,-0.574,0.584,0.603,0.277,-0.367],[1.675,-0.195,-0.507,0.397,0.483,0.319,-0.346],[1.813,-0.139,-0.465,0.071,0.38,0.341,-0.246],[1.886,-0.143,-0.383,-0.066,0.243,0.411,-0.177],[1.918,-0.18,-0.295,-0.093,0.155,0.487,-0.159],[1.938,-0.228,-0.208,-0.099,0.101,0.558,-0.157],[1.951,-0.281,-0.126,-0.101,0.065,0.627,-0.157],[1.956,-0.336,-0.05,-0.101,0.039,0.7,-0.159],[1.953,-0.391,0.02,-0.101,0.018,0.779,-0.16],[1.943,-0.444,0.083,-0.099,0.001,0.867,-0.164]],"R":[[1.94,0.449,-0.257,-0.096,0.077,-0.741,-0.132],[1.95,0.397,-0.224,-0.098,0.063,-0.627,-0.126],[1.953,0.343,-0.188,-0.099,0.048,-0.519,-0.122],[1.948,0.289,-0.148,-0.099,0.029,-0.417,-0.12],[1.936,0.237,-0.101,-0.099,0.003,-0.321,-0.12],[1.915,0.189,-0.043,-0.094,-0.039,-0.23,-0.125],[1.879,0.148,0.021,-0.064,-0.112,-0.141,-0.153],[1.791,0.124,0.086,0.092,-0.236,-0.064,-0.251],[1.633,0.137,0.128,0.418,-0.35,-0.034,-0.377],[1.527,0.177,0.201,0.608,-0.474,0.01,-0.43],[1.424,0.245,0.271,0.8,-0.582,0.044,-0.472],[1.338,0.328,0.337,0.949,-0.68,0.085,-0.481],[1.267,0.418,0.397,1.062,-0.771,0.134,-0.46],[1.21,0.511,0.45,1.142,-0.853,0.194,-0.414],[1.167,0.604,0.5,1.188,-0.927,0.267,-0.348],[1.142,0.692,0.552,1.2,-0.991,0.353,-0.267],[1.138,0.773,0.615,1.179,-1.044,0.453,-0.176]],"phi":[-1.6,-1.4,-1.2,-1,-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8,1,1.2,1.4,1.6]}][k]));
// v45: solved again against today's rig, for three depths he may have slid down in the seat under a low roof (0, 11 and 22 cm), blended by the actual slide
function handPose45(T,i,phi){const ph=T.phi;const tab=i?T.R:T.L;const f=clamp((phi-ph[0])/(ph[ph.length-1]-ph[0]),0,1)*(ph.length-1);const a=Math.floor(Math.min(f,ph.length-1.001)),b=a+1,t=f-a;
  return tab[a].map((x,k)=>x+(tab[b][k]-x)*t)}
function handPose43(i,phi){const H=HANDS43,sl=(karl&&karl.userData.sl37)||0,f=clamp(sl/0.11,0,1.999),a=Math.floor(f),t=f-a;const p0=handPose45(H[a],i,phi),p1=handPose45(H[a+1],i,phi);return p0.map((x,k)=>x+(p1[k]-x)*t)}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);const v=P.veh;if(P.mode!=='car'||!v||v.big||!v.mesh||!karl||!karl.userData.archie)return;const u=v.mesh.userData;
  const phi=clamp((P.steer||0)*3.4,-1.6,1.6);if(u.swm)u.swm.rotation.z=phi;if(!u.seat)return;const A=karl.userData.arms;
  for(let i=0;i<2;i++){const p=handPose43(i,i?clamp(phi,-1.4,0.7):clamp(phi,-0.7,1.4));if(!p)continue;A[i].sh.rotation.set(p[1],p[2],p[0]);A[i].el.rotation.z=p[3];A[i].wr.rotation.set(p[4],p[5],p[6])}const g0=karl.userData.grip;karl.userData.grip=[0.92,0.92];try{applyArchie(karl)}finally{karl.userData.grip=g0}}}

// ================= v44 (Jonas): a round walking tunnel under Oskar-Fredriksborgsvägen, where the path from the north meets the one going south =================
// The road climbs onto an embankment over a corrugated steel tube (2.8 m across); both ends are cut along the slope of the bank.
// Frame: origin where the path crosses the road, u along the path (north end to south end), v across it.
const TUN43={N:[3586.6,999.2],S:[3588.1,1019.4],r:1.4,t:0.08,fill:0.4,u0:-13.5,u1:13.5,F0:20.0,F1:19.4,H:2.6,W0:6.5,Wt:12.3,L:90,C:null,d:null,n:null,rd:null,grp:null};
function tunInit43(){const T=TUN43;if(T.C)return T;const dx=T.S[0]-T.N[0],dy=T.S[1]-T.N[1],l=Math.hypot(dx,dy);T.d=[dx/l,dy/l];T.n=[-dy/l,dx/l];
  // the road it passes under, and the crossing point
  let best=null;for(const rd of ROADS){if(rd.tunnel||!rd.drive)continue;const p=rd.pts;for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],bx=p[k+2],by=p[k+3];
      const ex=bx-ax,ey=by-ay,den=ex*T.d[1]-ey*T.d[0];if(Math.abs(den)<1e-6)continue;const t=((T.N[0]-ax)*T.d[1]-(T.N[1]-ay)*T.d[0])/den;if(t<0||t>1)continue;
      const x=ax+ex*t,y=ay+ey*t,u=(x-T.N[0])*T.d[0]+(y-T.N[1])*T.d[1];if(u<0||u>l)continue;if(!best||rd.rank<best.rd.rank)best={rd,x,y,a:Math.atan2(ey,ex)}}}
  if(!best){T.C=[(T.N[0]+T.S[0])/2,(T.N[1]+T.S[1])/2];T.ra=Math.atan2(T.d[0],-T.d[1])}else{T.C=[best.x,best.y];T.rd=best.rd;T.ra=best.a}return T}
function tunL43(x,y){const T=TUN43,dx=x-T.C[0],dy=y-T.C[1];return [dx*T.d[0]+dy*T.d[1],dx*T.n[0]+dy*T.n[1]]}
function tunW43(u,v){const T=TUN43;return [T.C[0]+u*T.d[0]+v*T.n[0],T.C[1]+u*T.d[1]+v*T.n[1]]}
function tunF43(u){const T=TUN43;const f=clamp((u-T.u0)/(T.u1-T.u0),0,1);return T.F0+(T.F1-T.F0)*f}
// the floor you walk on: the tube's floor line, eased up over the last metres to meet the ground at each mouth
function tunFW43(u){const T=TUN43;return tunF43(u)+(T.dN||0)*sstep(T.u0+2.5,T.u0,u)+(T.dS||0)*sstep(T.u1-2.5,T.u1,u)}
function tunYc43(u){const T=TUN43;return tunF43(u)-T.fill+T.r}
function tunTop43(u){const T=TUN43;return tunYc43(u)+T.r+T.t}
// the embankment along the road (s along the road, d across it) and the dip of the path in front of each end
function tunShape43(){const T=tunInit43();if(T.shaped)return;T.shaped=true;const ca=Math.cos(T.ra),sa=Math.sin(T.ra);
  // the floor meets the natural ground at both mouths (no steeper than 7 %), so the path walks straight in
  const gN=groundAt(...tunW43(T.u0-0.5,0)),gS=groundAt(...tunW43(T.u1+0.5,0)),span=T.u1-T.u0;T.F0=gN-0.06;T.F1=gS-0.06;
  if(Math.abs(T.F0-T.F1)>span*0.07){const m=(T.F0+T.F1)/2,h=span*0.035*Math.sign(T.F0-T.F1);T.F0=m+h;T.F1=m-h}
  // the road climbs onto a bank over the tube with half a metre of cover; the bank's sides end just short of the mouths
  const g0=groundAt(T.C[0],T.C[1]);T.H=Math.max(0.8,tunTop43(0)+0.5-g0);T.Wt=Math.min(-T.u0,T.u1)-0.5;
  const R=T.L+30,i0=Math.floor((T.C[0]-R-REG.x0)/CS),i1=Math.floor((T.C[0]+R-REG.x0)/CS),j0=Math.floor((T.C[1]-R-REG.y0)/CS),j1=Math.floor((T.C[1]+R-REG.y0)/CS);
  const todo=[];for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]===C_WATER)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;
    // distance along the road and from its centre line (the real polyline, so bends are followed); the bank rises from the road's own height there
    const dx=x-T.C[0],dy=y-T.C[1],s=dx*ca+dy*sa;if(Math.abs(s)>T.L)continue;let d=Math.abs(-dx*sa+dy*ca),base=g0;if(T.rd){const nr=nearRoad(x,y,30,rd=>rd===T.rd);if(nr){d=Math.max(0,nr.dc);base=groundAt(nr.x,nr.y)}}
    // the top widens over the tube, so it stays buried for most of its length and only the last few metres are cut along the slope
    const c=Math.cos(Math.PI/2*Math.abs(s)/T.L)**2,h=T.H*c,w0=T.W0+2.6*Math.exp(-((s/9)**2)),wt=Math.max(w0+2.5,T.W0+(T.Wt-T.W0)*Math.min(1,0.35+0.65*c)),lat=1-sstep(w0,wt,d);if(lat<=0)continue;const tgt=base+h;if(tgt>HG[k])todo.push([k,HG[k]+(tgt-HG[k])*lat])}
  for(const [k,h] of todo)HG[k]=Math.max(HG[k],h)}
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{tunShape43()}catch(e){console.error('tun43',e)}return r}}
{const _z=ditchZoneOff41;ditchZoneOff41=function(x,y){if(_z(x,y))return true;const T=TUN43;return !!T.C&&Math.hypot(x-T.C[0],y-T.C[1])<T.L*0.6}}
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);const T=TUN43;if(!T.C)return out;const x0=ci*TS,y0=cj*TS;if(T.C[0]<x0-60||T.C[0]>x0+TS+60||T.C[1]<y0-60||T.C[1]>y0+TS+60)return out;
  return out.filter(t=>{const [u,v]=tunL43(t.x,t.y);if(Math.abs(v)<4.5&&u>T.u0-12&&u<T.u1+12)return false;if(!T.rd||Math.hypot(t.x-T.C[0],t.y-T.C[1])>T.L)return true;const nr=nearRoad(t.x,t.y,20,rd=>rd===T.rd);return !(nr&&nr.dc<T.W0+3)})}}
// ---- the hole in the ground where the tube comes out of the bank (only where the bank is lower than the tube's top) ----
function tunHoleW43(u){const T=TUN43;if(u<T.u0-0.05||u>T.u1+0.05)return 0;const yc=tunYc43(u),ro=T.r+T.t;let w=0;
  for(const v of [-ro*0.9,0,ro*0.9]){const g=terrMeshH41(...tunW43(u,v));if(g<=tunF43(u)-0.6||g>=yc+ro)continue;const dh=g-yc;w=Math.max(w,dh<=0?ro:Math.sqrt(Math.max(0,ro*ro-dh*dh)))}return Math.max(0,w-0.04)}
function tunMask43(x0,y0){const T=TUN43,N=512,sc=N/TS,cv=cvs41(N,N),g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,N,N);g.fillStyle='#fff';
  const L=[],R=[];for(let u=T.u0;u<=T.u1+1e-6;u+=0.25){const w=tunHoleW43(u);L.push(tunW43(u,-w));R.push(tunW43(u,w))}
  g.beginPath();[...L,...R.reverse()].forEach(([x,y],i)=>{const X=(x-x0)*sc,Y=(y-y0)*sc;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.fill();
  const mk=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t};
  const cv2=cvs41(N,N),g2=cv2.getContext('2d');g2.fillStyle='#fff';g2.fillRect(0,0,N,N);g2.globalCompositeOperation='difference';g2.drawImage(cv,0,0);return [mk(cv),mk(cv2)]}
{const _bc=buildChunk;buildChunk=function(ci,cj){const res=_bc(ci,cj);try{const T=TUN43;if(res.mat&&T.C){const x0=ci*TS,y0=cj*TS;if(T.C[0]>x0-20&&T.C[0]<x0+TS+20&&T.C[1]>y0-20&&T.C[1]<y0+TS+20){
    const [t,ta]=tunMask43(x0,y0);res.disp.push(t,ta);const mat=res.mat,ob=mat.onBeforeCompile;
    mat.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);sh.uniforms.tT43={value:t};sh.fragmentShader='uniform sampler2D tT43;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n  if(texture2D(tT43,vMapUv).r>0.5)discard;')};
    const ok=mat.customProgramCacheKey;mat.customProgramCacheKey=()=>(ok?ok.call(mat):'')+'+t43';mat.needsUpdate=true;
    const tm=res.grp.children.find(o=>o.isMesh&&o.material===mat);if(tm){const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,alphaMap:ta,alphaTest:0.5});tm.customDepthMaterial=dm;res.disp.push(dm)}}}}catch(e){console.error('tun43 mask',e)}return res}}
// ---- the tube and its floor ----
function buildTun43(){const T=tunInit43();if(T.grp||!T.shaped)return;const g=new THREE.Group();g.position.set(T.C[0],0,T.C[1]);g.rotation.y=-Math.atan2(T.d[1],T.d[0]);
  const steel=new THREE.MeshStandardMaterial({color:0x8d9297,roughness:0.42,metalness:0.55,side:THREE.DoubleSide});ENV_MATS.push(steel);
  // corrugations every 15 cm, 2.5 cm deep
  const NU=Math.round((T.u1-T.u0)/0.0375),NA=36,pos=[],idx=[];for(let i=0;i<=NU;i++){const u=T.u0+(T.u1-T.u0)*i/NU,rr=T.r+T.t*0.5+0.0125*Math.sin(u/0.15*TAU),yc=tunYc43(u);
    for(let j=0;j<=NA;j++){const a=j/NA*TAU;pos.push(u,yc+Math.sin(a)*rr,Math.cos(a)*rr)}}
  // only the part buried in the bank is kept, so both ends are cut along the slope of the bank like a culvert's bevelled ends
  // each line along the tube is followed out from the middle to where it leaves the ground; the rest of that line is folded onto that point, so the cut edge follows the slope smoothly
  const ex=new Float32Array(pos.length/3);for(let i=0;i<ex.length;i++){const [x,y]=tunW43(pos[i*3],pos[i*3+2]);ex[i]=pos[i*3+1]-terrMeshH41(x,y)-0.03}
  const im=Math.round(NU/2),W=NA+1;for(let j=0;j<=NA;j++)for(const st of [1,-1]){let i=im;while(i+st>=0&&i+st<=NU&&ex[(i+st)*W+j]<=0)i+=st;if(i+st<0||i+st>NU||ex[i*W+j]>0)continue;
    const a=i*W+j,b=(i+st)*W+j,t=ex[a]/(ex[a]-ex[b]),px=pos[a*3]+(pos[b*3]-pos[a*3])*t,py=pos[a*3+1]+(pos[b*3+1]-pos[a*3+1])*t,pz=pos[a*3+2]+(pos[b*3+2]-pos[a*3+2])*t;
    for(let k=i+st;k>=0&&k<=NU;k+=st){const c=k*W+j;pos[c*3]=px;pos[c*3+1]=py;pos[c*3+2]=pz}}
  for(let i=0;i<NU;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+NA+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));tg.setIndex(idx);tg.computeVertexNormals();const tube=new THREE.Mesh(tg,steel);tube.castShadow=true;tube.receiveShadow=true;g.add(tube);
  // the floor: a strip of asphalt wide enough to tuck under the curve of the wall
  const fl=new THREE.MeshStandardMaterial({color:0x7a766d,roughness:0.95,metalness:0});ENV_MATS.push(fl);const fp=[],fi=[];const hw=Math.sqrt(T.r*T.r-(T.r-T.fill)**2)+0.06;
  T.dN=Math.max(0,Math.min(0.5,terrMeshH41(...tunW43(T.u0+0.2,0))-T.F0));T.dS=Math.max(0,Math.min(0.5,terrMeshH41(...tunW43(T.u1-0.2,0))-T.F1));
  for(let i=0;i<=48;i++){const u=T.u0-0.3+(T.u1-T.u0+0.6)*i/48,f=tunFW43(clamp(u,T.u0,T.u1))+0.01;fp.push(u,f,-hw,u,f,hw);if(i<48){const a=i*2;fi.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(fp,3));fg.setIndex(fi);fg.computeVertexNormals();const fm=new THREE.Mesh(fg,fl);fm.receiveShadow=true;g.add(fm);
  // a caged lamp in the roof at the middle, glowing after dark
  const lm=new THREE.MeshStandardMaterial({color:0xfff2d0,emissive:0xffe2a0,emissiveIntensity:0,roughness:0.5});T.lamp=lm;
  const lamp=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,0.18),lm);lamp.position.set(0,tunYc43(0)+T.r-0.06,0);g.add(lamp);
  scene.add(g);T.grp=g}
{const _bp=buildPOIMeshes;buildPOIMeshes=function(){_bp.apply(this,arguments);try{buildTun43()}catch(e){console.error('tun43 build',e)}}}
{const _at=applyTime;applyTime=function(){_at.apply(this,arguments);const T=TUN43;if(T.lamp)T.lamp.emissiveIntensity=0.3+1.6*(TOD.night||0)}}
// ---- walking through it ----
function inTubeAt43(x,y,h){const T=TUN43;if(!T.grp)return null;const [u,v]=tunL43(x,y);if(u<T.u0-0.1||u>T.u1+0.1||Math.abs(v)>T.r+0.5)return null;if(h!=null&&h>tunYc43(clamp(u,T.u0,T.u1))+0.3)return null;return [u,v]}
{const _sa=surfAt;surfAt=function(x,y,curH){const q=curH!=null?inTubeAt43(x,y,curH):null;if(q&&Math.abs(q[1])<TUN43.r)return tunFW43(clamp(q[0],TUN43.u0,TUN43.u1));return _sa(x,y,curH)}}
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b(x,y,r,mode);if(w||mode==='boat'||mode==='heli')return w;const T=TUN43;if(!T.grp)return null;const [u,v]=tunL43(x,y);if(u<T.u0-0.05||u>T.u1+0.05)return null;
  const top=tunTop43(clamp(u,T.u0,T.u1));if(P.h>top-0.25)return null;const av=Math.abs(v),rr=r||0.3,wi=Math.sqrt(T.r*T.r-(T.r-T.fill)**2);
  // inside: keep off the curved walls; outside: the tube's flank is a wall too
  if(P.h<tunYc43(clamp(u,T.u0,T.u1))+0.3&&av<T.r){return av+rr>wi-0.05?'bld':null}return null}}
// first person while inside it, as in the bunkers
{const _ib=inBunker43;inBunker43=function(){return _ib()||(!!TUN43.grp&&!!inTubeAt43(P.x,P.y,P.h)&&Math.abs(tunL43(P.x,P.y)[1])<TUN43.r)}}

// ================= v44 (Jonas): the robe hangs and swings instead of clinging to his legs like trousers; softer shoulders and armpits =================
// The robe's skirt was skinned to the thigh, knee and calf bones, so it split round each leg and kicked back with his calves.
// Four skirt bones now hang from the pelvis: one on each hip joint for the sides, and a front and a back panel pivoting between the hips.
// The front panel is pushed by whichever knee is forward and the back panel by whichever leg is back, the sides follow their own leg,
// so no leg comes through the cloth; they trail when he runs, settle through a spring and flare when he jumps or falls.
const RB44={on:false,R:null,sk:null,a:[[0,0],[0,0],[0,0],[0,0]],v:[[0,0],[0,0],[0,0],[0,0]],out:[1,1],k:null};
function skinGet44(si,sw,i){return {ix:[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)],w:[sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i)]}}
function skinSet44(si,sw,i,ix,w){const t=w.reduce((x,y)=>x+y,0)||1;si.setXYZW(i,ix[0],ix[1],ix[2],ix[3]);sw.setXYZW(i,w[0]/t,w[1]/t,w[2]/t,w[3]/t)}
function robeMeshes44(a){const m=[];a.traverse(o=>{if(o.isSkinnedMesh&&/belt/i.test(o.material.name||''))m.push(o)});return m}
function robeRig44(a){const R=a.userData.archie;if(!R||!R.thigh[0]||!R.thigh[1]||a.userData.rb44)return;a.userData.rb44=true;
  const meshes=robeMeshes44(a);if(!meshes.length)return;a.updateMatrixWorld(true);
  const pel=R.thigh[0].b.parent,mid=R.thigh[0].b.position.clone().add(R.thigh[1].b.position).multiplyScalar(0.5);
  const sk=[0,1,2,3].map(i=>{const b=new THREE.Bone();b.name='Skirt44_'+i;b.position.copy(i<2?R.thigh[i].b.position:mid);pel.add(b);return b});a.updateMatrixWorld(true);
  const legRx=/_[LR]_(Thigh|ThighTwist0\d|Calf|CalfTwist0\d|KneeShareBone|Foot)$/;const done=new Map();
  for(const m of meshes){const S0=m.skeleton;const ip=S0.bones.indexOf(pel);if(ip<0)continue;let S1=done.get(S0);
    if(!S1){const inv=sk.map(b=>new THREE.Matrix4().makeTranslation(-b.position.x,-b.position.y,-b.position.z).multiply(S0.boneInverses[ip]));
      // hip joints and a foot in the skin's bind space: which way is across, which way is forward
      const bp=b=>{const k=S0.bones.indexOf(b);return k<0?null:new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(S0.boneInverses[k]).invert())};
      const hx=R.thigh.map(r=>bp(r.b));const ft=S0.bones.find(b=>/_L_Foot/.test(b.name)),toe=S0.bones.find(b=>/_L_ToeBase(_|$)/.test(b.name)&&!/Share/.test(b.name));
      const lat=Math.abs(hx[0].x-hx[1].x)>=Math.abs(hx[0].z-hx[1].z)?'x':'z',dep=lat==='x'?'z':'x';let fs=1;if(ft&&toe){const a1=bp(ft),a2=bp(toe);if(a1&&a2)fs=Math.sign(a2[dep]-a1[dep])||1}
      S1={sk:new THREE.Skeleton(S0.bones.concat(sk),S0.boneInverses.concat(inv)),n0:S0.bones.length,hx,lat,dep,fs};done.set(S0,S1)}
    const {n0,hx,lat,dep,fs}=S1,c0=(hx[0][lat]+hx[1][lat])/2,hw=Math.max(1e-3,Math.abs(hx[0][lat]-hx[1][lat])),sg0=Math.sign(hx[0][lat]-c0)||1,d0=(hx[0][dep]+hx[1][dep])/2,dd=hw*0.6;
    const pa=m.geometry.attributes.position,si=m.geometry.attributes.skinIndex,sw=m.geometry.attributes.skinWeight,B=S0.bones.map(b=>b.name.replace(/_\d+$/,''));let nv=0;
    for(let i=0;i<pa.count;i++){const s=skinGet44(si,sw,i);let leg=0;const keep=[];
      for(let j=0;j<4;j++){if(s.w[j]<=0)continue;if(legRx.test(B[s.ix[j]]||''))leg+=s.w[j];else keep.push([s.ix[j],s.w[j]])}
      if(leg<0.005)continue;nv++;
      // where round the hips the vertex sits: front, back, or over one leg's side
      const p=new THREE.Vector3(pa.getX(i),pa.getY(i),pa.getZ(i)),ls=(p[lat]-c0)*sg0/hw,ds=(p[dep]-d0)*fs/dd,ph=Math.atan2(ls,ds),c=Math.cos(ph),sn=Math.sin(ph);
      const wF=Math.max(0,c)**2,wB=Math.max(0,-c)**2,w0=Math.max(0,sn)**2,w1=Math.max(0,-sn)**2;
      for(const [b,w] of [[n0,w0],[n0+1,w1],[n0+2,wF],[n0+3,wB]])if(w>0.002)keep.push([b,leg*w]);
      keep.sort((x,y)=>y[1]-x[1]);const k4=keep.slice(0,4);while(k4.length<4)k4.push([0,0]);
      skinSet44(si,sw,i,k4.map(e=>e[0]),k4.map(e=>e[1]))}
    si.needsUpdate=true;sw.needsUpdate=true;m.bind(S1.sk,m.bindMatrix);m.userData.rb44=nv}
  // which way a positive turn about each thigh's side axis swings the skirt: outward, for the flare when he jumps
  RB44.out=[0,1].map(i=>{const r=R.thigh[i];const d=new THREE.Vector3(0,-1,0).applyQuaternion(r.pqi);d.applyQuaternion(new THREE.Quaternion().setFromAxisAngle(r.ax,0.2)).applyQuaternion(r.pq);
    const hp=new THREE.Vector3();r.b.getWorldPosition(hp);a.worldToLocal(hp);return Math.sign(d.z)===Math.sign(hp.z||1)?1:-1});
  RB44.on=true;RB44.R=R;RB44.sk=sk;RB44.k=a}
// ---- shoulders and armpits: the collarbones take part of every arm swing, and the robe's weights round the shoulder are softened ----
function shoulderRig44(a){const R=a.userData.archie;if(!R||R.cl44)return;a.updateMatrixWorld(true);const qRI=new THREE.Quaternion();a.getWorldQuaternion(qRI);qRI.invert();
  R.cl44=R.ua.map(r=>{const c=r&&r.b&&r.b.parent;if(!c||!/Clavicle/i.test(c.name))return null;const pq=new THREE.Quaternion();c.parent.getWorldQuaternion(pq);pq.premultiply(qRI);const pqi=pq.clone().invert();
    const ay=new THREE.Vector3(0,1,0).applyQuaternion(pqi);
    // which way round the vertical axis brings the shoulder forward (+x in his own frame)
    const tip=new THREE.Vector3(),base=new THREE.Vector3();r.b.getWorldPosition(tip);c.getWorldPosition(base);a.worldToLocal(tip);a.worldToLocal(base);const d=tip.sub(base);
    const d2=d.clone().applyAxisAngle(new THREE.Vector3(0,1,0),0.2);return {b:c,ay,sg:d2.x>d.x?1:-1}});
  // soften the robe round the armpits: part of the upper-arm twist weight goes to the collarbone and the chest, so the cloth stretches over a wider band
  for(const m of robeMeshes44(a)){const S=m.skeleton,B=S.bones.map(b=>b.name.replace(/_\d+$/,''));const idx=n=>B.indexOf('CC_Base_'+n);const sp=idx('Spine02');if(sp<0)continue;
    const si=m.geometry.attributes.skinIndex,sw=m.geometry.attributes.skinWeight;
    for(let i=0;i<si.count;i++){const s=skinGet44(si,sw,i);const js=s.ix.indexOf(sp);if(js<0||s.w[js]<0.02)continue;let ch=false;
      for(const sd of ['L','R']){const ut=idx(sd+'_UpperarmTwist01'),cl=idx(sd+'_Clavicle');if(ut<0||cl<0)continue;const j=s.ix.indexOf(ut);if(j<0||s.w[j]<0.05||s.w[j]>0.85)continue;
        const mv=s.w[j]*0.35;s.w[j]-=mv;let jc=s.ix.indexOf(cl);if(jc<0){let jm=0;for(let q=1;q<4;q++)if(s.w[q]<s.w[jm])jm=q;if(jm!==j&&jm!==js&&s.w[jm]<mv*0.5){s.ix[jm]=cl;s.w[jm]=0;jc=jm}}
        if(jc>=0){s.w[jc]+=mv*0.6;s.w[js]+=mv*0.4}else s.w[js]+=mv;ch=true}
      if(ch)skinSet44(si,sw,i,s.ix,s.w)}
    si.needsUpdate=true;sw.needsUpdate=true}}
{const _ma=makeArchie;makeArchie=function(gl){const a=_ma.apply(this,arguments);try{robeRig44(a)}catch(e){console.error('robe44',e)}try{shoulderRig44(a)}catch(e){console.error('shoulder44',e)}return a}}
const _q44a=new THREE.Quaternion(),_q44b=new THREE.Quaternion();
// collarbones: a share of the arm's forward and back swing, laid over whatever the pose (or the dance shrug) set
{const _aa=applyArchie;applyArchie=function(k){_aa(k);const R=k.userData&&k.userData.archie;if(!R||!R.cl44)return;
  for(let i=0;i<2;i++){const c=R.cl44[i];if(!c)continue;const sw=clamp(k.userData.arms[i].sh.rotation.z,-1.6,2.6);_q44a.setFromAxisAngle(c.ay,c.sg*sw*0.13);c.b.quaternion.premultiply(_q44a)}}}
function robeStep44(dt){const k=karl;if(!RB44.on||!k||k!==RB44.k)return;const u=k.userData,R=RB44.R;dt=Math.min(0.05,Math.max(0.001,dt||0.016));
  const foot=(P.mode==='foot'||P.mode==='skate')&&!P.veh,spd=foot?Math.abs(P.spd||0):0,air=foot&&P.air,vy=air?(P.vy||0):0;
  const hz=[0,1].map(i=>u.legs[i].hip.rotation.z),hx=[0,1].map(i=>u.legs[i].hip.rotation.x),mx=Math.max(hz[0],hz[1]),mn=Math.min(hz[0],hz[1]);
  const drag=clamp((spd-1.5)*0.03,0,0.22),fl=clamp(-vy*0.04+(air?0.05:0),0,0.3);
  // targets and the limits the legs push them to (no lag where a leg presses on the cloth)
  const T=[],LIM=[];for(let i=0;i<2;i++){T.push([hz[i]>0?hz[i]*0.9:hz[i]*0.72,hx[i]*0.85+RB44.out[i]*fl]);LIM.push([hz[i]>0?hz[i]*0.88:hz[i]*0.68,0])}
  T.push([mx>0?mx*1.0:mx*0.4,0]);LIM.push([mx>0?mx*0.97:-9,0]);T.push([mn<0?mn*0.8:mn*0.85,0]);LIM.push([mn<0?mn*0.78:9,0]);
  for(let b=0;b<4;b++){const t=T[b];t[0]-=drag;if(b===2)t[0]+=fl*0.8;if(b===3)t[0]-=fl*0.8;
    for(let c=0;c<2;c++){const w=18,z=0.75,a0=RB44.a[b][c],v0=RB44.v[b][c];const v=v0+(w*w*(t[c]-a0)-2*z*w*v0)*dt;RB44.v[b][c]=v;RB44.a[b][c]=a0+v*dt}
    const l=LIM[b][0];if(b===3){if(l<0&&RB44.a[b][0]>l){RB44.a[b][0]=l;RB44.v[b][0]=Math.min(RB44.v[b][0],0)}}else if(l>0&&l!==9&&RB44.a[b][0]<l){RB44.a[b][0]=l;RB44.v[b][0]=Math.max(RB44.v[b][0],0)}else if(b<2&&l<0&&RB44.a[b][0]>l){RB44.a[b][0]=l;RB44.v[b][0]=Math.min(RB44.v[b][0],0)}
    const r=R.thigh[b<2?b:0];_q44a.setFromAxisAngle(r.az,RB44.a[b][0]);_q44b.setFromAxisAngle(r.ax,RB44.a[b][1]);RB44.sk[b].quaternion.copy(_q44a).multiply(_q44b)}}
{const _uk=updateKarl;updateKarl=function(dt){_uk.apply(this,arguments);try{robeStep44(dt)}catch(e){if(!RB44.err){RB44.err=1;console.error('robe44 step',e)}}}}
// ---- the body under the gown: skin the gown covers is drawn a little further in while the gown is worn, so a thigh or a shoulder
// never pushes through the cloth in a stride, a jump or a raised arm. Bare skin (neck, hands, shins) stays where it is, with a soft edge in between ----
function skinTuck44(a){if(a.userData.tk44)return;a.userData.tk44=1;const robe=robeMeshes44(a);if(!robe.length)return;const skin=[];
  a.traverse(o=>{if(o.isSkinnedMesh&&/^Std_Skin_(Body|Arm|Leg)$/.test(o.material.name||''))skin.push(o)});if(!skin.length)return;
  const C=6,key=(x,y,z)=>Math.floor(x/C)+','+Math.floor(y/C)+','+Math.floor(z/C),grid=new Map(),v=new THREE.Vector3();
  robe.forEach((m,mi)=>{const pa=m.geometry.attributes.position;for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m.bindMatrix);const k=key(v.x,v.y,v.z);let c=grid.get(k);if(!c)grid.set(k,c=[]);c.push(v.x,v.y,v.z,mi,i)}});
  // how deep each part tucks in (cm): thighs most, they swing furthest under the cloth
  const G={Body:2.8,Arm:2.4,Leg:3.0},P=[],S=[],N=[],own=[],near=[];
  for(const m of skin){const g=m.geometry;if(g.userData.tk44)continue;const pa=g.attributes.position,na=g.attributes.normal;if(!na)continue;const nm=new THREE.Matrix3().getNormalMatrix(m.bindMatrix),gd=G[m.material.name.slice(9)];
    for(let i=0;i<pa.count;i++){const p=new THREE.Vector3().fromBufferAttribute(pa,i).applyMatrix4(m.bindMatrix),n=new THREE.Vector3().fromBufferAttribute(na,i).applyMatrix3(nm).normalize();
      let cov=false,bd=99,bq=null;const cx=Math.floor(p.x/C),cy=Math.floor(p.y/C),cz=Math.floor(p.z/C);
      for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++){const c=grid.get((cx+dx)+','+(cy+dy)+','+(cz+dz));if(!c)continue;
        for(let j=0;j<c.length;j+=5){const qx=c[j]-p.x,qy=c[j+1]-p.y,qz=c[j+2]-p.z,d=qx*n.x+qy*n.y+qz*n.z;if(d<-0.8||d>6)continue;const lx=qx-d*n.x,ly=qy-d*n.y,lz=qz-d*n.z,l2=lx*lx+ly*ly+lz*lz;if(l2<(1.4+0.25*Math.max(0,d))**2){cov=true;const sc=Math.abs(d)+Math.sqrt(l2);if(sc<bd){bd=sc;bq=[c[j+3],c[j+4]]}}}}
      P.push(p);N.push(n);S.push(cov?gd:0);own.push([m,i]);near.push(bq)}}
  if(!P.length)return;
  // soften the edge where cloth ends: a tucked point is never deeper than the average of its neighbours
  const R=2.6,sg=new Map();P.forEach((p,i)=>{const k=key(p.x,p.y,p.z);let c=sg.get(k);if(!c)sg.set(k,c=[]);c.push(i)});
  const nb=P.map(p=>{const o=[],cx=Math.floor(p.x/C),cy=Math.floor(p.y/C),cz=Math.floor(p.z/C);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++){const c=sg.get((cx+dx)+','+(cy+dy)+','+(cz+dz));if(c)for(const j of c)if(P[j].distanceToSquared(p)<R*R)o.push(j)}return o});
  // close small uncovered islands (the armpit crease, the inside of a thigh): grow the covered area three rings, then shrink it back
  let cv=S.map(x=>x>0);for(let it=0;it<3;it++)cv=cv.map((c,i)=>c||nb[i].some(j=>cv[j]));for(let it=0;it<3;it++)cv=cv.map((c,i)=>c&&nb[i].every(j=>cv[j]));
  cv.forEach((c,i)=>{if(!c||S[i])return;S[i]=G[own[i][0].material.name.slice(9)];const p=P[i],cx=Math.floor(p.x/C),cy=Math.floor(p.y/C),cz=Math.floor(p.z/C);let bd=1e9;
    for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++){const c=grid.get((cx+dx)+','+(cy+dy)+','+(cz+dz));if(!c)continue;for(let j=0;j<c.length;j+=5){const d=(c[j]-p.x)**2+(c[j+1]-p.y)**2+(c[j+2]-p.z)**2;if(d<bd){bd=d;near[i]=[c[j+3],c[j+4]]}}}});
  // hands and fingers never tuck or take the cloth's weights: a finger weighted like the sleeve stays straight when the hand closes round a wheel
  {const hx=/_(Hand|Index|Mid|Ring|Pinky|Thumb)/;own.forEach(([m,i],k)=>{if(!S[k])return;const B=m.skeleton.bones,si=m.geometry.attributes.skinIndex,sw=m.geometry.attributes.skinWeight,ix=[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)],w=[sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i)];let h=0;for(let c=0;c<4;c++){const b=B[ix[c]];if(b&&hx.test(b.name))h+=w[c]}if(h>=0.25)S[k]=0})}
  let s=S;for(let it=0;it<3;it++){s=s.map((x,i)=>{if(!x)return 0;let t=0;for(const j of nb[i])t+=s[j];return Math.min(x,t/nb[i].length)})}
  const inv=new Map();for(const m of skin){const b=new THREE.Matrix4().copy(m.bindMatrix).invert();inv.set(m,new THREE.Matrix3().setFromMatrix4(b));const g=m.geometry;if(!g.userData.tk44){const pa=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,p0=new Float32Array(pa.count*3),i0=new Uint16Array(pa.count*4),w0=new Float32Array(pa.count*4);
    for(let i=0;i<pa.count;i++){p0[i*3]=pa.getX(i);p0[i*3+1]=pa.getY(i);p0[i*3+2]=pa.getZ(i);i0[i*4]=si.getX(i);i0[i*4+1]=si.getY(i);i0[i*4+2]=si.getZ(i);i0[i*4+3]=si.getW(i);w0[i*4]=sw.getX(i);w0[i*4+1]=sw.getY(i);w0[i*4+2]=sw.getZ(i);w0[i*4+3]=sw.getW(i)}
    g.userData.tk44={p0,p1:p0.slice(),i0,i1:i0.slice(),w0,w1:w0.slice(),on:false}}}
  // the chest, back and arms under the gown bend exactly as the cloth above them does, so a swung arm cannot pinch the skin out through the armpit
  let nw=0;own.forEach(([m,i],k)=>{const q=near[k];if(!q||m.material.name==='Std_Skin_Leg'||S[k]<0.05||s[k]<S[k]*0.85)return;const rm=robe[q[0]],rs=rm.geometry.attributes.skinIndex,rw=rm.geometry.attributes.skinWeight,B=m.skeleton.bones,RB=rm.skeleton.bones;
    const ix=[rs.getX(q[1]),rs.getY(q[1]),rs.getZ(q[1]),rs.getW(q[1])].map(j=>B.indexOf(RB[j])),w=[rw.getX(q[1]),rw.getY(q[1]),rw.getZ(q[1]),rw.getW(q[1])];
    if(ix.some((j,c)=>j<0&&w[c]>0.001))return;const t=m.geometry.userData.tk44;let sum=0;for(let c=0;c<4;c++){t.i1[i*4+c]=Math.max(0,ix[c]);t.w1[i*4+c]=ix[c]<0?0:w[c];sum+=t.w1[i*4+c]}if(sum>0)for(let c=0;c<4;c++)t.w1[i*4+c]/=sum;nw++});TK44.w=nw;
  let nt=0;own.forEach(([m,i],k)=>{if(s[k]<0.05)return;nt++;const d=N[k].clone().multiplyScalar(-s[k]).applyMatrix3(inv.get(m)),A=m.geometry.userData.tk44.p1;A[i*3]+=d.x;A[i*3+1]+=d.y;A[i*3+2]+=d.z});
  a.userData.tk44m=skin;TK44.n=nt;tuck44(a,true)}
const TK44={n:0};
function tuck44(a,on){for(const m of a.userData.tk44m||[]){const t=m.geometry.userData.tk44;if(!t||t.on===on)continue;t.on=on;const g=m.geometry,pa=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,A=on?t.p1:t.p0,I=on?t.i1:t.i0,W=on?t.w1:t.w0;
    for(let i=0;i<pa.count;i++){pa.setXYZ(i,A[i*3],A[i*3+1],A[i*3+2]);si.setXYZW(i,I[i*4],I[i*4+1],I[i*4+2],I[i*4+3]);sw.setXYZW(i,W[i*4],W[i*4+1],W[i*4+2],W[i*4+3])}pa.needsUpdate=true;si.needsUpdate=true;sw.needsUpdate=true}}
{const _ma=makeArchie;makeArchie=function(gl){const a=_ma.apply(this,arguments);try{skinTuck44(a)}catch(e){console.error('tuck44',e)}return a}}
// outfits are cut from the body as it really is, so the skin goes back out before any outfit is made, and in again only under the gown
{const _ao=applyOutfit;applyOutfit=function(){if(!karl||!karl.userData.tk44m)return _ao.apply(this,arguments);tuck44(karl,false);const r=_ao.apply(this,arguments);const h=karl.userData.hair;tuck44(karl,!!(h&&h.robe&&h.robe.length&&h.robe[0].visible));return r}}

// ================= v44 (Jonas): a more realistic Porsche Boxster =================
// One smooth shell for a 986 roadster: plan, profile and sections from monotone splines (no ripples between the key points),
// fender crowns standing above a lower bonnet, a tucked-in sill and round wheel openings cut out of the shell.
// Lights, intakes, the door and lid gaps and the handles are laid onto the shell by projection, so they follow its curves.
function pch44(K){const n=K.length,X=K.map(k=>k[0]),Y=K.map(k=>k[1]),d=[],m=new Array(n);for(let i=0;i<n-1;i++)d.push((Y[i+1]-Y[i])/(X[i+1]-X[i]));
  m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++){if(d[i-1]*d[i]<=0)m[i]=0;else{const h0=X[i]-X[i-1],h1=X[i+1]-X[i],w1=2*h1+h0,w2=h1+2*h0;m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}
  return x=>{if(x<=X[0])return Y[0];if(x>=X[n-1])return Y[n-1];let i=0;while(x>X[i+1])i++;const h=X[i+1]-X[i],t=(x-X[i])/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*Y[i]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*Y[i+1]+(t3-t2)*h*m[i+1]}}
const BX44=(()=>{const hl=2.16,R=0.33,xF=1.2,xR=-1.215,Ra=0.372,cpF=0.6,cpR=-0.84;
  // half width at the widest point, crown (fender tops and beltline), centre line, height of the widest point, sill, and how far the crown sits in from the side
  const Wb=pch44([[-2.16,0.84],[-1.9,0.874],[-1.35,0.892],[-0.85,0.879],[-0.3,0.863],[0.5,0.861],[0.95,0.868],[1.25,0.874],[1.6,0.866],[2.16,0.85]]);
  const Yf=pch44([[-2.16,0.58],[-2.12,0.74],[-2.04,0.86],[-1.9,0.925],[-1.6,0.95],[-1.3,0.948],[-1.0,0.925],[-0.7,0.902],[-0.2,0.886],[0.3,0.876],[0.6,0.862],[0.9,0.838],[1.2,0.818],[1.45,0.797],[1.7,0.757],[1.9,0.694],[2.02,0.625],[2.1,0.555],[2.16,0.48]]);
  const Yc=pch44([[-2.16,0.58],[-2.12,0.74],[-2.04,0.87],[-1.95,0.935],[-1.7,0.94],[-1.3,0.927],[-1.0,0.912],[-0.84,0.902],[0.0,0.87],[0.6,0.856],[0.9,0.812],[1.2,0.772],[1.5,0.727],[1.75,0.672],[1.95,0.602],[2.08,0.522],[2.16,0.462]]);
  const Ym=pch44([[-2.16,0.45],[-1.9,0.55],[-1.2,0.56],[-0.4,0.52],[0.6,0.5],[1.6,0.48],[2.16,0.38]]);
  const B0=pch44([[-2.16,0.34],[-2.1,0.28],[-1.98,0.235],[-1.75,0.215],[-1.4,0.2],[-0.8,0.18],[0.7,0.175],[1.6,0.178],[1.95,0.182],[2.1,0.2],[2.16,0.25]]);
  const Tm=pch44([[-2.16,0.22],[-1.8,0.2],[-1.3,0.19],[-0.8,0.16],[-0.3,0.13],[0.5,0.13],[1.0,0.17],[1.5,0.19],[1.9,0.2],[2.16,0.22]]);
  // the plan closes in rounded, nearly square corners at the nose and the tail
  const clo=x=>{if(x>1.56){const t=Math.min(1,(x-1.56)/(hl-1.56));return Math.pow(Math.max(0,1-Math.pow(t,2.5)),0.4)}if(x<-1.74){const t=Math.min(1,(-1.74-x)/(hl-1.74));return Math.pow(Math.max(0,1-Math.pow(t,3.2)),1/3.2)}return 1};
  const arch=x=>{let b=0;for(const xa of [xF,xR]){const d=x-xa;if(Math.abs(d)<Ra)b=Math.max(b,R+Math.sqrt(Ra*Ra-d*d))}return b};
  const NT=12,NS=12,NL=8;
  // one half section, from the centre line over the crown and down the side to the sill (z, y)
  function sec(x){const c=clo(x),W=Wb(x)*c,zf=Math.max(0,Wb(x)-Tm(x))*c,yf=Yf(x),yc=Yc(x),b=B0(x),ym=Math.max(b+0.03,Math.min(Ym(x),yf-0.1));const P=[];
    for(let i=0;i<=NT;i++){const t=i/NT;P.push([zf*t,yc+(yf-yc)*t*t*(3-2*t)])}
    for(let i=1;i<=NS;i++){const a=i/NS*Math.PI/2;P.push([zf+(W-zf)*Math.sin(a),ym+(yf-ym)*Math.cos(a)])}
    const tk=0.07*c;for(let i=1;i<=NL;i++){const a=i/NL*Math.PI/2;P.push([W-tk*(1-Math.cos(a)),ym-(ym-b)*Math.sin(a)])}
    // wheel openings: everything below the arch edge is pulled up onto it
    const ab=arch(x);if(ab>0){for(let k=1;k<P.length;k++)if(P[k][1]<ab){const p=P[k-1],q=P[k],t=(p[1]-ab)/(p[1]-q[1]),e=[p[0]+(q[0]-p[0])*t,ab];for(let i=k;i<P.length;i++)P[i]=e;break}}
    return P}
  // height of the top surface at (x, z)
  function topY(x,z){const P=sec(x);const az=Math.abs(z);for(let i=1;i<P.length;i++){const p=P[i-1],q=P[i];if(az<=q[0]&&q[0]>p[0]){const t=(az-p[0])/(q[0]-p[0]);return p[1]+(q[1]-p[1])*t}}return P[NT][1]}
  const xs=[];{const N=150;for(let i=0;i<=N;i++){const t=i/N;xs.push(-hl*(0.55*Math.cos(Math.PI*t)+0.45*(1-2*t)))}xs.push(cpF,cpR);for(const xa of [xF,xR])for(let k=-12;k<=12;k++)xs.push(xa+Ra*k/12.0001);
    xs.sort((a,b)=>a-b);for(let i=xs.length-1;i>0;i--)if(xs[i]-xs[i-1]<0.004&&xs[i]!==cpF&&xs[i]!==cpR)xs.splice(i,1)}
  return {hl,R,xF,xR,Ra,cpF,cpR,Wb,Yf,Yc,Tm,B0,clo,arch,sec,topY,xs,NT}})();
// ---- laying details onto the shell ----
const _rc44=new THREE.Raycaster();
function hit44(T,o,d){_rc44.set(o,d);_rc44.far=8;const h=_rc44.intersectObjects(T,false)[0];if(!h||!h.face)return null;const n=h.face.normal.clone();if(n.dot(d)>0)n.negate();return {p:h.point.clone(),n}}
function frame44(c,d,hint){d=new THREE.Vector3(...d).normalize();const h=new THREE.Vector3(...hint);const e2=h.sub(d.clone().multiplyScalar(h.dot(d))).normalize();const e1=new THREE.Vector3().crossVectors(e2,d).normalize();return {c:new THREE.Vector3(...c),d,e1,e2}}
const F44={side:sg=>({c:new THREE.Vector3(0,0,0),e1:new THREE.Vector3(1,0,0),e2:new THREE.Vector3(0,1,0),d:new THREE.Vector3(0,0,-sg)}),top:()=>({c:new THREE.Vector3(0,0,0),e1:new THREE.Vector3(1,0,0),e2:new THREE.Vector3(0,0,1),d:new THREE.Vector3(0,-1,0)}),
  front:()=>({c:new THREE.Vector3(0,0,0),e1:new THREE.Vector3(0,0,1),e2:new THREE.Vector3(0,1,0),d:new THREE.Vector3(-1,0,0)}),rear:()=>({c:new THREE.Vector3(0,0,0),e1:new THREE.Vector3(0,0,1),e2:new THREE.Vector3(0,1,0),d:new THREE.Vector3(1,0,0)})};
function fpt44(F,u,v,back){return F.c.clone().addScaledVector(F.e1,u).addScaledVector(F.e2,v).addScaledVector(F.d,-(back||4))}
// a patch inside a closed outline bnd(θ) -> [u, v], ringed out from its middle
function decal44(T,F,bnd,off,nr,ns,ctr){nr=nr||6;ns=ns||40;const B=[];let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let j=0;j<ns;j++){const q=bnd(j/ns*TAU);B.push(q);u0=Math.min(u0,q[0]);u1=Math.max(u1,q[0]);v0=Math.min(v0,q[1]);v1=Math.max(v1,q[1])}
  const c0=ctr||[(u0+u1)/2,(v0+v1)/2];const pos=[],uv=[],idx=[];
  for(let k=0;k<=nr;k++){const f=Math.pow(k/nr,0.85);for(let j=0;j<ns;j++){const u=c0[0]+(B[j][0]-c0[0])*f,v=c0[1]+(B[j][1]-c0[1])*f;const o=fpt44(F,u,v);const h=hit44(T,o,F.d);const p=h?h.p.addScaledVector(h.n,off):o.addScaledVector(F.d,4);
    pos.push(p.x,p.y,p.z);uv.push((u-u0)/(u1-u0),(v-v0)/(v1-v0))}}
  for(let k=0;k<nr;k++)for(let j=0;j<ns;j++){const a=k*ns+j,b=k*ns+(j+1)%ns,c=a+ns,d=b+ns;idx.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);const od=[-F.d.x,-F.d.y,-F.d.z];orientGeo(g,()=>od);g.computeVertexNormals();
  g.userData.box=[u0,u1,v0,v1];return g}
// a thin strip along a polyline: panel gaps and trim lines
function crv44(P,n){const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],0)),false,'centripetal');return c.getPoints(n||P.length*8).map(v=>[v.x,v.y])}
function ribbon44(T,F,pts,w,off){const H=[];for(const [u,v] of pts){const h=hit44(T,fpt44(F,u,v),F.d);if(h)H.push(h)}const pos=[],idx=[];
  for(let i=0;i<H.length;i++){const a=H[Math.max(0,i-1)].p,b=H[Math.min(H.length-1,i+1)].p;const t=b.clone().sub(a).normalize();const s=t.cross(H[i].n).normalize().multiplyScalar(w/2);const p=H[i].p.clone().addScaledVector(H[i].n,off);
    pos.push(p.x+s.x,p.y+s.y,p.z+s.z,p.x-s.x,p.y-s.y,p.z-s.z);if(i)idx.push((i-1)*2,(i-1)*2+1,i*2,(i-1)*2+1,i*2+1,i*2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);const od=[-F.d.x,-F.d.y,-F.d.z];orientGeo(g,()=>od);g.computeVertexNormals();return g}
const sre44=(cu,cv,a,b,p)=>t=>{const c=Math.cos(t),s=Math.sin(t);return [cu+a*Math.sign(c)*Math.pow(Math.abs(c),2/p),cv+b*Math.sign(s)*Math.pow(Math.abs(s),2/p)]};
// teardrop: blunt end at -L along the axis, the point at +L; returns [across, along]
const tear44=(L,W,ex)=>t=>[W*Math.sin(t)*Math.pow((1+Math.cos(t))/2,ex||0.75),-L*Math.cos(t)];
// ---- textures for the lamps and grilles, drawn in the decal's own (u, v) box ----
function tearPath44(x,w,h,box,bnd){x.beginPath();for(let j=0;j<=64;j++){const q=bnd(j/64*TAU);const X=(q[0]-box[0])/(box[1]-box[0])*w,Y=(1-(q[1]-box[2])/(box[3]-box[2]))*h;j?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath()}
function bxHeadTex44(box,bnd,glow){return vtex('bx44head'+(glow?'E':''),128,240,(x,w,h)=>{const P=(u,v)=>[(u-box[0])/(box[1]-box[0])*w,(1-(v-box[2])/(box[3]-box[2]))*h],S=w/(box[1]-box[0]);
  x.fillStyle=glow?'#000':'#2a2d31';x.fillRect(0,0,w,h);x.save();tearPath44(x,w,h,box,bnd);x.clip();if(!glow){const gg=x.createLinearGradient(0,0,0,h);gg.addColorStop(0,'#8a9096');gg.addColorStop(1,'#5a6066');x.fillStyle=gg;x.fillRect(0,0,w,h)}
  const bowl=(u,v,r,lit)=>{const [X,Y]=P(u,v);const R=r*S;if(glow){const g=x.createRadialGradient(X,Y,1,X,Y,R);g.addColorStop(0,'#fff');g.addColorStop(0.7,lit?'#fff':'#888');g.addColorStop(1,'#000');x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,TAU);x.fill();return}
    const g=x.createRadialGradient(X-R*0.2,Y-R*0.25,1,X,Y,R);g.addColorStop(0,'#ffffff');g.addColorStop(0.25,'#dfe4e8');g.addColorStop(0.7,'#8f979f');g.addColorStop(1,'#4b5157');x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,TAU);x.fill();
    x.strokeStyle='#1c1e21';x.lineWidth=3;x.stroke();x.fillStyle='#f6f8fa';x.beginPath();x.arc(X,Y,R*0.28,0,TAU);x.fill()};
  bowl(0,-0.1,0.085,1);bowl(0.01,0.05,0.05,1);
  if(!glow){// amber indicator along the blunt end, and the glass catching the light
    x.fillStyle='#d9861c';x.beginPath();const [ax,ay]=P(0,-0.232);x.ellipse(ax,ay,0.085*S,0.028*S,0,0,TAU);x.fill();
    x.strokeStyle='rgba(255,255,255,0.18)';x.lineWidth=1;for(let i=0;i<w;i+=6){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}}
  x.restore();if(!glow){x.strokeStyle='#2a2c30';x.lineWidth=2;tearPath44(x,w,h,box,bnd);x.stroke()}})}
function bxTailTex44(glow){return vtex('bx44tail'+(glow?'E':''),256,64,(x,w,h)=>{x.fillStyle=glow?'#000':'#2a0806';x.fillRect(0,0,w,h);
  const seg=[[0,0.36,glow?'#ff2a1a':'#b0140e'],[0.36,0.62,glow?'#000':'#d47a1a'],[0.62,0.76,glow?'#000':'#d8d8d8'],[0.76,1,glow?'#ff2a1a':'#b0140e']];for(const [a,b,c] of seg){x.fillStyle=c;x.fillRect(a*w+2,4,(b-a)*w-4,h-8)}
  if(!glow){x.strokeStyle='rgba(255,255,255,0.22)';x.lineWidth=1;for(let i=4;i<w;i+=5){x.beginPath();x.moveTo(i,4);x.lineTo(i,h-4);x.stroke()}x.strokeStyle='rgba(0,0,0,0.5)';for(let j=8;j<h;j+=8){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}}})}
function bxGrilleTex44(){return vtex('bx44grille',128,64,(x,w,h)=>{x.fillStyle='#08090a';x.fillRect(0,0,w,h);x.strokeStyle='#26282b';x.lineWidth=1.5;for(let j=-h;j<w;j+=7){x.beginPath();x.moveTo(j,0);x.lineTo(j+h,h);x.stroke();x.beginPath();x.moveTo(j+h,0);x.lineTo(j,h);x.stroke()}
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(0,0,0,0.75)');g.addColorStop(0.35,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)})}
function bxGaugeTex44(){return vtex('bx44gauge',256,128,(x,w,h)=>{x.fillStyle='#0c0d0e';x.fillRect(0,0,w,h);const dial=(cx,cy,r,max)=>{x.fillStyle='#16181a';x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();x.strokeStyle='#9aa0a6';x.lineWidth=2;x.stroke();
    x.strokeStyle='#e8e8e8';x.lineWidth=1.5;for(let i=0;i<=max;i++){const a=Math.PI*0.75+i/max*Math.PI*1.5;x.beginPath();x.moveTo(cx+Math.cos(a)*r*0.78,cy+Math.sin(a)*r*0.78);x.lineTo(cx+Math.cos(a)*r*0.92,cy+Math.sin(a)*r*0.92);x.stroke()}
    x.strokeStyle='#ff6a1a';x.lineWidth=2.5;const a=Math.PI*0.85;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*r*0.75,cy+Math.sin(a)*r*0.75);x.stroke()};
  dial(62,72,46,8);dial(194,72,46,8);dial(128,64,58,10)})}
// ---- the car ----
function makeBoxster44(col){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const B=BX44,hl=B.hl,R=B.R;
  const paint=vmat('bx44Paint:'+col,()=>{const m=new THREE.MeshPhysicalMaterial({color:col,roughness:0.26,metalness:0.06,clearcoat:1,clearcoatRoughness:0.06});m.userData.envK=1.15;return m});
  const blk=VM.blackP(),und=VM.under(),chr=VM.chrome(),alu=VM.alu(),glass=VM.glass();
  const leather=vmat('bxLeather',()=>new THREE.MeshStandardMaterial({color:0x222224,roughness:0.6}));const carpet=vmat('bx44Carpet',()=>new THREE.MeshStandardMaterial({color:0x151516,roughness:1}));
  const gap=vmat('bx44Gap',()=>new THREE.MeshStandardMaterial({color:0x070708,roughness:0.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
  const G=vgeo('bx44shell',()=>{const rows=B.xs.map(x=>({x,P:B.sec(x)}));const o={};
    for(const sg of [1,-1])o['side'+sg]=loftGeo(rows.map(r=>({x:r.x,pts:r.P.slice(B.NT).map(p=>[sg*p[0],p[1]])})),{out:()=>[0,0,sg]});
    const topRow=r=>{const L=r.P.slice(0,B.NT+1);return L.slice(1).reverse().map(p=>[-p[0],p[1]]).concat(L.map(p=>[p[0],p[1]]))};
    o.topF=loftGeo(rows.filter(r=>r.x>=B.cpF-1e-6).map(r=>({x:r.x,pts:topRow(r)})),{out:()=>[0,1,0]});o.topR=loftGeo(rows.filter(r=>r.x<=B.cpR+1e-6).map(r=>({x:r.x,pts:topRow(r)})),{out:()=>[0,1,0]});
    // the cockpit's rolled rim and the trimmed door panels below it
    const cr=rows.filter(r=>r.x>=B.cpR-1e-6&&r.x<=B.cpF+1e-6);
    for(const sg of [1,-1]){o['rim'+sg]=loftGeo(cr.map(r=>{const [z,y]=r.P[B.NT];return {x:r.x,pts:[[sg*z,y],[sg*(z-0.03),y-0.004],[sg*(z-0.052),y-0.024],[sg*(z-0.06),y-0.07]]}}),{out:()=>[0,0.5,-sg]});
      o['pan'+sg]=loftGeo(cr.map(r=>{const [z,y]=r.P[B.NT];return {x:r.x,pts:[[sg*(z-0.06),y-0.07],[sg*(z-0.07),y-0.2],[sg*(z-0.09),0.36]]}}),{out:()=>[0,0,-sg]})}
    // underneath, and over the wheels: a dark tray between the two sills
    o.under=loftGeo(rows.map(r=>{const p=r.P[r.P.length-1];return {x:r.x,pts:[[-p[0],p[1]-0.002],[p[0],p[1]-0.002]]}}),{out:()=>[0,-1,0]});
    // bulkheads closing the cockpit at both ends
    for(const [x,dir,k] of [[B.cpF,-1,'bhF'],[B.cpR,1,'bhR']]){const r=rows.find(q=>Math.abs(q.x-x)<1e-6)||{x,P:B.sec(x)};const pts=topRow(r);const z=r.P[B.NT][0];pts.push([z-0.09,0.33],[-(z-0.09),0.33]);o[k]=polyGeo(pts,x,[dir,0,0])}
    return o});
  for(const [k,m] of [['side1',paint],['side-1',paint],['topF',paint],['topR',paint],['rim1',paint],['rim-1',paint],['pan1',leather],['pan-1',leather],['under',und],['bhF',blk],['bhR',leather]])st.add(new THREE.Mesh(G[k],m));
  const T=[new THREE.Mesh(G.side1),new THREE.Mesh(G['side-1']),new THREE.Mesh(G.topF),new THREE.Mesh(G.topR)];for(const m of T)m.material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
  // the wheel openings: rolled lips, and dark inner walls so nothing shows through
  for(const xa of [B.xF,B.xR])for(const sg of [1,-1]){const L=vgeo('bx44lip'+xa+sg,()=>{const pts=[];for(let i=1;i<40;i++){const a=i/40*Math.PI,x=xa+B.Ra*Math.cos(a),y=B.R+B.Ra*Math.sin(a);const P=B.sec(x),e=P[P.length-1];pts.push(new THREE.Vector3(x,y-0.004,sg*(e[0]-0.004)))}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,0.012,6,false)});st.add(new THREE.Mesh(L,paint));
    const wl=new THREE.Mesh(vgeo('bx44well',()=>new THREE.CircleGeometry(B.Ra+0.02,24,0,Math.PI)),und);wl.position.set(xa,B.R,sg*0.43);wl.material.side=THREE.DoubleSide;st.add(wl);
    const lin=new THREE.Mesh(vgeo('bx44liner',()=>new THREE.CylinderGeometry(B.Ra+0.005,B.Ra+0.005,0.44,24,1,true,-Math.PI/2,Math.PI)),und);lin.rotation.x=-Math.PI/2;lin.position.set(xa,B.R,sg*0.65);st.add(lin)}
  // floor
  st.add(rbox(B.cpF-B.cpR,0.03,1.3,0.01,carpet,(B.cpF+B.cpR)/2,0.33,0));
  // ---- lamps ----
  const headM=vmat('bx44HeadM',()=>{const bnd=tear44(0.25,0.2);const box=decalBox44(bnd);const m=new THREE.MeshStandardMaterial({color:0xffffff,map:bxHeadTex44(box,bnd),emissive:0xfff2d0,emissiveMap:bxHeadTex44(box,bnd,true),emissiveIntensity:0,roughness:0.06,metalness:0.1});m.userData.envK=1.6;return m});
  const tailM=vmat('bx44TailM',()=>new THREE.MeshStandardMaterial({color:0xffffff,map:bxTailTex44(),emissive:0xff2a10,emissiveMap:bxTailTex44(true),emissiveIntensity:0,roughness:0.12,metalness:0.1}));
  const grilleM=vmat('bx44Grille',()=>new THREE.MeshStandardMaterial({color:0xffffff,map:bxGrilleTex44(),roughness:0.8}));
  BX44.mats={headM,tailM};
  for(const sg of [1,-1]){
    st.add(new THREE.Mesh(vgeo('bx44head'+sg,()=>decal44(T,frame44([1.85,0.7,sg*0.64],[-0.8,-0.5,-0.33*sg],[-1,0.34,-0.1*sg]),tear44(0.25,0.2),0.004,7,56)),headM));
    st.add(new THREE.Mesh(vgeo('bx44tail'+sg,()=>decal44(T,frame44([-2.06,0.8,sg*0.67],[1,-0.1,-0.8*sg],[0,1,0]),sre44(0,0,0.3,0.066,5),0.004,5,56)),tailM));
    // side marker on the front fender, outer intake in the bumper
    st.add(new THREE.Mesh(vgeo('bx44mark'+sg,()=>decal44(T,F44.side(sg),sre44(1.7,0.56,0.035,0.013,3),0.003,2,20)),VM.amber()));
    st.add(new THREE.Mesh(vgeo('bx44oint'+sg,()=>decal44(T,F44.front(),t=>{const q=sre44(sg*0.585,0.3,0.165,0.082,4)(t);q[1]+=(q[0]-sg*0.585)*sg*0.12;return q},0.003,4,40)),grilleM));
    // the intake ahead of the rear wheel
    st.add(new THREE.Mesh(vgeo('bx44sint'+sg,()=>decal44(T,F44.side(sg),t=>{const q=tear44(0.17,0.17,0.9)(t);return [-0.6+q[1],0.53+q[0]*0.72-q[1]*0.08]},0.003,5,40)),grilleM));
    // door handle and the panel gaps round the door
    st.add(new THREE.Mesh(vgeo('bx44hdl'+sg,()=>decal44(T,F44.side(sg),sre44(-0.27,0.785,0.07,0.016,4),0.003,2,24)),blk));
    st.add(new THREE.Mesh(vgeo('bx44door'+sg,()=>ribbon44(T,F44.side(sg),crv44([[0.665,B.Yf(0.665)-0.02],[0.685,0.6],[0.68,0.32],[0.63,0.245],[0.5,0.232],[-0.3,0.232],[-0.4,0.26],[-0.43,0.4],[-0.425,0.7],[-0.41,B.Yf(-0.41)-0.02]],90),0.006,0.0025)),gap));
    // mirror on the door
    {const mx=0.46,mw=B.Wb(mx);const hs=new THREE.Mesh(vgeo('bx44mir',()=>{const s=new THREE.SphereGeometry(1,20,12);s.scale(0.075,0.055,0.105);return s}),paint);hs.position.set(mx-0.02,0.95,sg*(mw+0.11));st.add(hs);
      const gl=vplane(0.1,0.07,VM.mirror(),mx-0.092,0.95,sg*(mw+0.11),-Math.PI/2);st.add(gl);st.add(rbox(0.07,0.03,0.12,0.012,blk,mx,0.9,sg*(mw+0.04)))}}
  st.add(new THREE.Mesh(vgeo('bx44lip',()=>ribbon44(T,F44.front(),crv44([[-0.74,0.23],[-0.4,0.218],[0,0.215],[0.4,0.218],[0.74,0.23]],60),0.035,0.004)),blk));
  st.add(new THREE.Mesh(vgeo('bx44diff',()=>ribbon44(T,F44.rear(),crv44([[-0.7,0.36],[-0.35,0.375],[0,0.38],[0.35,0.375],[0.7,0.36]],60),0.06,0.004)),blk));
  st.add(new THREE.Mesh(vgeo('bx44cint',()=>decal44(T,F44.front(),sre44(0,0.255,0.26,0.048,4),0.003,4,40)),grilleM));
  // lids: front boot between the headlights, engine lid and spoiler at the back
  st.add(new THREE.Mesh(vgeo('bx44bonnet',()=>ribbon44(T,F44.top(),crv44([[0.66,-0.555],[1.2,-0.6],[1.62,-0.585],[1.9,-0.44],[2.03,-0.2],[2.055,0],[2.03,0.2],[1.9,0.44],[1.62,0.585],[1.2,0.6],[0.66,0.555]],120),0.006,0.0025)),gap));
  st.add(new THREE.Mesh(vgeo('bx44lid',()=>ribbon44(T,F44.top(),crv44([[-0.93,-0.6],[-1.4,-0.64],[-1.85,-0.6],[-2.02,-0.4],[-2.05,0],[-2.02,0.4],[-1.85,0.6],[-1.4,0.64],[-0.93,0.6]],120),0.006,0.0025)),gap));
  st.add(new THREE.Mesh(vgeo('bx44spl',()=>ribbon44(T,F44.top(),crv44([[-1.86,-0.47],[-1.86,0.47],[-2.0,0.47],[-2.0,-0.47],[-1.86,-0.47]],80),0.005,0.0025)),gap));
  // plates, exhaust
  st.add(vplane(0.52,0.11,plateMat(plateText(986)),hl+0.008,0.395,0,Math.PI/2));st.add(vplane(0.52,0.11,plateMat(plateText(986)),-hl-0.008,0.47,0,-Math.PI/2));
  {const ex=vcyl(0.06,0.06,0.16,chr,16);ex.rotation.z=Math.PI/2;ex.scale.set(1,1,1.55);ex.position.set(-hl+0.02,0.27,0);st.add(ex);const ei=vcyl(0.046,0.046,0.02,und,14);ei.rotation.z=Math.PI/2;ei.scale.set(1,1,1.55);ei.position.set(-hl-0.065,0.27,0);st.add(ei)}
  // ---- windscreen, roll hoops ----
  {const zb=B.sec(B.cpF)[B.NT][0]-0.03,wsB=B.cpF+0.01;const base=[],top=[];for(let i=0;i<=12;i++){const u=-1+i/6;base.push([u*zb,B.topY(wsB,u*zb)+0.006,wsB-0.03*(1-u*u)]);top.push([u*0.635,1.215-0.03*u*u,0.03+0.075*u*u])}
    st.add(new THREE.Mesh(vgeo('bx44ws',()=>loftGeo([{x:0,pts:base},{x:0,pts:top}],{})),glass));
    st.add(vtube(top.map(p=>[p[2],p[1],p[0]]),0.024,blk,24));st.add(vtube(base.map(p=>[p[2],p[1]-0.004,p[0]]),0.014,blk,24));
    for(const sg of [1,-1])st.add(vtube([[base[sg>0?12:0][2],base[sg>0?12:0][1],sg*zb],[(base[sg>0?12:0][2]+top[sg>0?12:0][2])/2,(base[sg>0?12:0][1]+top[sg>0?12:0][1])/2+0.005,sg*(zb+0.635)/2],[top[sg>0?12:0][2],top[sg>0?12:0][1],sg*0.635]],0.026,paint,8))}
  for(const z of [-0.36,0.36]){const pts=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI;pts.push([-0.88,0.9+0.27*Math.sin(a),z+0.2*Math.cos(a)])}st.add(vtube(pts,0.024,alu,24))}
  st.add(rbox(0.02,0.2,0.48,0.01,vmat('bxMesh',()=>new THREE.MeshStandardMaterial({color:0x111214,roughness:0.6,transparent:true,opacity:0.75})),-0.87,1.02,0));
  // ---- interior: seats with bolsters, dash with the three-dial binnacle, console, steering wheel ----
  g.userData.seat=[-0.42,0.52,-0.36];g.userData.swheel=[0.12,0.84];boxCabin46(g,st,leather,blk,chr,col);
  // ---- wheels: five-spoke alloys, brake discs and red callipers behind them; the front pair on steering pivots ----
  const disc=vmat('bx44Disc',()=>new THREE.MeshStandardMaterial({color:0x8a8c8e,roughness:0.5,metalness:0.8})),calM=vmat('bx44Cal',()=>new THREE.MeshStandardMaterial({color:0xb01018,roughness:0.45,metalness:0.2}));
  g.userData.wheels=[];g.userData.steer=[];for(const [x,z] of [[B.xF,1],[B.xF,-1],[B.xR,1],[B.xR,-1]]){const tz=x>0?0.735:0.765;const w=makeCarWheel(R,'alloy5',z);const pv=new THREE.Group();pv.position.set(x,R,z*tz);pv.add(w);g.add(pv);g.userData.wheels.push(w);if(x>0)g.userData.steer.push(pv);w.traverse(o=>{if(o.isMesh)o.castShadow=true});
    const d=vcyl(0.15,0.15,0.026,disc,24);d.rotation.x=Math.PI/2;d.position.z=-z*0.045;pv.add(d);const c=rbox(0.11,0.07,0.05,0.015,calM,-0.1,0.07,-z*0.045);c.rotation.z=0.6;pv.add(c)}
  st.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});const m=mergeStatic(st);g.remove(st);g.add(m);g.userData.lights=[M_HEAD];return g}
function decalBox44(bnd){let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let j=0;j<48;j++){const q=bnd(j/48*TAU);u0=Math.min(u0,q[0]);u1=Math.max(u1,q[0]);v0=Math.min(v0,q[1]);v1=Math.max(v1,q[1])}return [u0,u1,v0,v1]}
makeBoxsterMesh=makeBoxster44;
// the lamps glow with the shared head and tail light switches
{const _ul=updateLife;updateLife=function(dt){_ul.apply(this,arguments);const M=BX44.mats;if(M){M.headM.emissiveIntensity=M_HEAD.emissiveIntensity*0.9;M.tailM.emissiveIntensity=M_TAIL.emissiveIntensity*1.3}}}
// ================= v45 (Jonas): detailed car interiors for first person: a moulded dashboard with working dials, the centre stack
// with radio and heater, console, gear lever and handbrake, pedals, door cards, mirror, visors, seats with bolsters; a real helicopter panel =================
// ---- dials: a face drawn once on canvas, needles as thin pieces that turn about each dial's centre ----
// angles are clockwise from twelve o'clock, in radians
function dial45(x,o){const {cx,cy,r}=o,a0=o.a0!=null?o.a0:-2.36,a1=o.a1!=null?o.a1:2.36,ink=o.ink||'#f2f0e8';x.save();
  if(o.face){x.fillStyle=o.face;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill()}if(o.bezel){x.strokeStyle=o.bezel;x.lineWidth=Math.max(2,r*0.07);x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke()}
  const P=(a,rr)=>[cx+Math.sin(a)*rr,cy-Math.cos(a)*rr];
  if(o.red!=null){x.strokeStyle='#d42a1a';x.lineWidth=r*0.09;x.beginPath();const s=a0+(a1-a0)*o.red;x.arc(cx,cy,r*0.86,s-Math.PI/2,a1-Math.PI/2);x.stroke()}
  const n=o.ticks||10,m=o.minor||1;x.strokeStyle=ink;x.fillStyle=ink;
  for(let i=0;i<=n*m;i++){const a=a0+(a1-a0)*i/(n*m),maj=i%m===0;x.lineWidth=maj?Math.max(1.5,r*0.04):Math.max(1,r*0.02);const [ax,ay]=P(a,r*0.92),[bx,by]=P(a,r*(maj?0.76:0.84));x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();
    if(maj&&o.num){const t=o.num(i/m);if(t!==''){const [tx,ty]=P(a,r*0.6);x.font=`bold ${Math.round(r*(o.ns||0.2))}px Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,tx,ty)}}}
  if(o.label){x.font=`${Math.round(r*0.13)}px Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(o.label,cx,cy+r*(o.ly||0.34))}
  if(o.sub){x.font=`${Math.round(r*0.11)}px Arial,sans-serif`;x.fillText(o.sub,cx,cy+r*((o.ly||0.34)+0.15))}x.restore()}
// a needle lying on a face plane: pivot at (px,py) in the plane, pointing at twelve o'clock when its angle is 0
function needle45(parent,px,py,len,w,m,hub){const g=new THREE.Group();g.position.set(px,py,0.004);const n=new THREE.Mesh(new THREE.PlaneGeometry(w,len*1.18),m);n.position.y=len*0.41;g.add(n);
  if(hub){const c=new THREE.Mesh(new THREE.CircleGeometry(hub,14),VM.blackP());c.position.z=0.002;g.add(c)}parent.add(g);return g}
function ndlMat45(c){return vmat('ndl45'+c,()=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:0.25,roughness:0.4}))}
// lit faces: the dials glow after dark while you drive
const IN45={faces:[]};
function faceMat45(key,tex){return vmat('face45'+key,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,map:tex,roughness:0.35,metalness:0,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:0});IN45.faces.push(m);return m})}
// ---- the instrument cluster of an eighties car: speedometer, rev counter, clock in the middle, fuel and temperature inside the big dials ----
function clusterTex45(old){return vtex('clus45'+(old?'o':'m'),1024,320,(x,w,h)=>{x.scale(2,2);w/=2;h/=2;x.fillStyle=old?'#2a2622':'#0b0c0e';x.fillRect(0,0,w,h);
  const face=old?'#e6dcc2':'#111214',ink=old?'#1c1a16':'#eeeae0',bz=old?'#c8ccd0':'#2a2c30';
  dial45(x,{cx:112,cy:82,r:70,face,ink,bezel:bz,ticks:10,minor:2,num:i=>String(i*20),label:'km/h',ly:0.3,ns:0.17});
  dial45(x,{cx:400,cy:82,r:70,face,ink,bezel:bz,ticks:7,minor:2,num:i=>String(i),red:6/7,label:'×1000 r/min',ly:0.3,ns:0.2});
  // fuel inside the speedometer, temperature inside the rev counter
  dial45(x,{cx:112,cy:128,r:22,ink,ticks:4,minor:1,a0:-1.0,a1:1.0,num:i=>i===0?'0':i===4?'1':''});dial45(x,{cx:400,cy:128,r:22,ink,ticks:4,minor:1,a0:-1.0,a1:1.0,num:i=>i===0?'C':i===4?'H':''});
  dial45(x,{cx:256,cy:66,r:42,face,ink,bezel:bz,ticks:12,minor:1,a0:0,a1:TAU*11/12,num:i=>String(i||12),ns:0.24});
  // a row of warning lamps under the clock, dark until something is wrong
  const L=[['#3a2a10','◄'],['#103a14','≡D'],['#3a1010','(!)'],['#3a2a10','oil'],['#3a1010','▭'],['#103a14','►']];L.forEach(([c,t],i)=>{const lx=196+i*24,ly=128;x.fillStyle=c;x.fillRect(lx-10,ly-8,20,16);x.fillStyle='#8a8070';x.font='9px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,lx,ly)});
  x.strokeStyle=old?'#8a7c60':'#26282c';x.lineWidth=3;x.strokeRect(2,2,w-4,h-4)})}
// the centre stack: two vents, the heater, the radio cassette (tuned to Svea FM) and a row of switches
function stackTex45(old){return vtex('stack45'+(old?'o':'m'),256,384,(x,w,h)=>{x.fillStyle=old?'#2b2824':'#141518';x.fillRect(0,0,w,h);
  for(const vx of [10,132]){x.fillStyle='#08090a';x.fillRect(vx,10,114,86);x.fillStyle='#2c2e32';for(let i=0;i<6;i++)x.fillRect(vx+4,16+i*13,106,6);x.fillStyle='#3c3e42';x.fillRect(vx+54,12,6,82)}
  x.fillStyle='#1d1f22';x.fillRect(8,106,240,86);const arc=(cx,c0,c1,lab)=>{const g=x.createLinearGradient(cx-26,0,cx+26,0);g.addColorStop(0,c0);g.addColorStop(1,c1);x.strokeStyle=g;x.lineWidth=5;x.beginPath();x.arc(cx,150,30,Math.PI*0.8,Math.PI*2.2);x.stroke();
    x.fillStyle='#b8b4a8';x.font='12px Arial,sans-serif';x.textAlign='center';x.fillText(lab,cx,186)};arc(50,'#3a7ad8','#d83a2a','TEMP');arc(128,'#8a8a8a','#e8e8e8','FAN');arc(206,'#8a8a8a','#e8e8e8','AIR');
  x.fillStyle='#0a0a0b';x.fillRect(8,202,240,92);x.fillStyle='#1a2a16';x.fillRect(66,212,124,30);x.fillStyle='#7cff6a';x.font='bold 22px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('FM 92.4',128,228);
  x.fillStyle='#202224';x.fillRect(40,252,176,14);x.fillStyle='#050505';x.fillRect(46,256,164,6);for(let i=0;i<6;i++){x.fillStyle='#3a3c40';x.fillRect(46+i*28,272,22,14);x.fillStyle='#d8d4c8';x.font='10px Arial,sans-serif';x.fillText(String(i+1),57+i*28,279)}
  x.fillStyle='#1d1f22';x.fillRect(8,304,240,72);const sw=[['#c8201a','△'],['#e8a020','◫'],['#3a8a3a','≋'],['#606266','✱']];sw.forEach(([c,t],i)=>{const sx=22+i*58;x.fillStyle='#2e3034';x.fillRect(sx,316,44,26);x.fillStyle=c;x.font='bold 16px Arial,sans-serif';x.fillText(t,sx+22,330)});
  x.fillStyle='#26282c';x.fillRect(60,350,136,20);x.fillStyle='#4a4c50';x.fillRect(110,356,36,6)})}
function ventTex45(){return vtex('vent45',64,48,(x,w,h)=>{x.fillStyle='#08090a';x.fillRect(0,0,w,h);x.fillStyle='#2e3034';for(let i=0;i<5;i++)x.fillRect(3,4+i*9,w-6,4);x.strokeStyle='#3e4044';x.lineWidth=3;x.strokeRect(1,1,w-2,h-2)})}
function grilleTex45(){return vtex('spk45',64,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#101112';x.beginPath();x.arc(32,32,31,0,TAU);x.fill();x.fillStyle='#2a2c30';for(let i=4;i<60;i+=5)for(let j=4;j<60;j+=5)if(Math.hypot(i-32,j-32)<27){x.fillRect(i,j,2,2)}})}
// seat cloth: velour with stitched pleats, shaded by the colour of each car's trim
function clothTex45(){return vtex('cloth45',128,128,(x,w,h)=>{x.fillStyle='#c8c8c8';x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){const v=180+Math.random()*50|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(Math.random()*w,Math.random()*h,1,1)}
  x.fillStyle='#8a8a8a';for(let i=0;i<w;i+=32){x.fillRect(i,0,3,h)}x.fillStyle='#e2e2e2';for(let i=4;i<w;i+=32){x.fillRect(i,0,1,h)}},{rep:true})}
function clothMat45(col){return vmat('cloth45:'+col,()=>{const t=clothTex45();const m=new THREE.MeshStandardMaterial({color:col,roughness:0.95,map:t});return m})}
function plastic45(c,r){return vmat('pl45:'+c+':'+(r||0.7),()=>new THREE.MeshStandardMaterial({color:c,roughness:r||0.7,metalness:0}))}
// a solid made by sweeping a side profile (x,y) across the car (z), centred
function sweep45(pts,wid,m,bev){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)s.quadraticCurveTo(p[0],p[1],p[2],p[3]);else s.lineTo(p[0],p[1])}s.closePath();
  const b=bev==null?0.012:bev;const g=new THREE.ExtrudeGeometry(s,{depth:wid-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:8});g.translate(0,0,-(wid-2*b)/2);g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;return o}
// a face (texture) set on a plane looking back at the driver, tilted up by t
function facePlane45(w,h,m,x,y,z,t){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.set(-(t||0),-Math.PI/2,0,'YXZ');return p}
// ---- seats: cushion and back with bolsters, a headrest on two posts, runners underneath ----
function seat45(st,x,z,fab,o){o=o||{};const w=o.w||0.48,trim=plastic45(0x1a1b1d,0.6),chr=VM.chrome();
  st.add(rbox(0.5,0.1,w-0.08,0.04,fab,x,0.505,z));for(const s of [-1,1]){const b=rbox(0.48,0.11,0.075,0.035,fab,x,0.54,z+s*(w/2-0.04));b.rotation.x=s*0.18;st.add(b)}
  st.add(rbox(0.46,0.05,w-0.06,0.02,trim,x,0.43,z));for(const s of [-1,1])st.add(rbox(0.56,0.025,0.03,0.008,VM.alu(),x+0.02,0.39,z+s*(w/2-0.09)));
  const R=0.18,bk=new THREE.Group();bk.position.set(x-0.17,0.55,z);bk.rotation.z=R;st.add(bk);
  bk.add(rbox(0.11,0.56,w-0.1,0.045,fab,-0.02,0.29,0));for(const s of [-1,1]){const b=rbox(0.13,0.5,0.08,0.035,fab,0.015,0.27,s*(w/2-0.045));b.rotation.y=-s*0.35;bk.add(b)}
  bk.add(rbox(0.04,0.56,w-0.04,0.015,trim,-0.085,0.29,0));
  if(o.head!==false){bk.add(rbox(0.09,0.17,0.25,0.04,fab,-0.05,0.68,0));for(const s of [-1,1]){const p=vcyl(0.0065,0.0065,0.1,chr,8);p.position.set(-0.05,0.56,s*0.075);bk.add(p)}}
  // the recline wheel on the outside of the seat
  {const k=vcyl(0.035,0.035,0.02,trim,14);k.rotation.x=Math.PI/2;k.position.set(x-0.2,0.52,z+Math.sign(z||1)*(w/2+0.012));st.add(k)}}
// ---- the steering wheel: padded hub with the horn, three spokes, a thick leather rim (or a thin ivory one with a chrome horn ring in an old car) ----
function wheel45(spin,old){const rimM=old?vmat('ivory45',()=>new THREE.MeshStandardMaterial({color:0xe6dcc0,roughness:0.35})):vmat('wleather45',()=>new THREE.MeshStandardMaterial({color:0x151517,roughness:0.55}));const blk=plastic45(0x141517,0.5);
  spin.add(new THREE.Mesh(new THREE.TorusGeometry(0.19,old?0.011:0.018,10,44),rimM));
  if(old){spin.add(new THREE.Mesh(new THREE.TorusGeometry(0.11,0.004,6,32),VM.chrome()));for(const a of [Math.PI*0.08,Math.PI*0.92]){const sp=rbox(0.17,0.016,0.008,0.004,rimM);sp.position.set(Math.cos(a)*0.1,Math.sin(a)*0.1-0.01,-0.01);sp.rotation.z=a;spin.add(sp)}
    const hb=vcyl(0.035,0.04,0.035,rimM,16);hb.rotation.x=Math.PI/2;spin.add(hb);const bd=new THREE.Mesh(new THREE.CircleGeometry(0.022,16),VM.chrome());bd.position.z=-0.02;bd.rotation.y=Math.PI;spin.add(bd);return}
  const pad=rbox(0.17,0.12,0.05,0.035,blk,0,-0.01,-0.012);spin.add(pad);for(const a of [0,Math.PI,-Math.PI/2]){const sp=rbox(0.13,0.045,0.016,0.008,blk);sp.position.set(Math.cos(a)*0.12,Math.sin(a)*0.12-0.01,0.004);sp.rotation.z=a;spin.add(sp)}
  const em=new THREE.Mesh(new THREE.CircleGeometry(0.015,16),vmat('emb45',()=>new THREE.MeshStandardMaterial({color:0x7a7d82,roughness:0.35,metalness:0.7})));em.position.set(0,-0.005,-0.039);em.rotation.y=Math.PI;spin.add(em)}
// ---- the whole interior of a road car (the shapes from carShape: P.ws windscreen base, P.belt window line, P.rf/P.rr roof ends, sh.bp B-pillar) ----
function carInterior45(g,model,v,col){const sh=carShape(model),P=sh.P,S=sh.S,st=g.children.find(o=>o.isGroup&&!o.userData.swm)||g;const old=S.bump==='chrome';
  // take out the first-generation boxes: dash, shelf, seats, column and the old wheel
  const dashM=VMAT.get('dash'),fabs=new Set();for(const [k,m] of VMAT)if(k.startsWith('fab:'))fabs.add(m);
  for(const c of st.children.slice())if(c.isMesh&&(c.material===dashM||fabs.has(c.material)))st.remove(c);
  const oldSpin=g.userData.swm;if(oldSpin&&oldSpin.parent&&oldSpin.parent.parent)oldSpin.parent.parent.remove(oldSpin.parent);
  const ws=P.ws,bl=P.belt,W=sh.halfW(ws-0.3)*2-0.1,seed=Math.floor((v?v.x*7.31+v.y*3.17:0)*1000)>>>0,rr=mulberry32(seed^0x45);
  const tcols=old?[0x6a2a22,0x3a3a3c,0x2a3a5a]:[0x2a2c30,0x4a3e2e,0x26304a,0x4a3028,0x3a3a3c];const tcol=tcols[Math.floor(rr()*tcols.length)];
  const fab=clothMat45(tcol),dk=plastic45(old?0x3a342e:0x2c2e32,0.75),dk2=plastic45(old?0x463e36:0x383a3f,0.6),chr=VM.chrome();
  // the dashboard: a moulded top under the windscreen, a rounded edge, the face sloping forward down to the knees
  const prof=[[ws-0.02,bl-0.014],[ws-0.28,bl+0.04],[ws-0.37,bl+0.062,ws-0.385,bl+0.0],[ws-0.35,bl-0.12],[ws-0.3,bl-0.3],[ws-0.12,bl-0.34],[ws-0.04,bl-0.2]];
  const dash=sweep45(prof,W,old?vmat('dpaint45:'+col,()=>new THREE.MeshStandardMaterial({color:col,roughness:0.32,metalness:0.15})):dk);g.add(dash);if(old){const strip=rbox(0.012,0.025,W-0.04,0.006,chr,ws-0.372,bl-0.035,0);g.add(strip)}
  // the binnacle over the dials, the cluster itself, its needles
  // (the pod stands up above the dash so the dials sit in the gap between the top of the rim and the hub, as seen from the driver's eyes)
  const cz=-0.37,bin=sweep45([[ws-0.16,bl+0.035],[ws-0.385,bl+0.0],[ws-0.412,bl+0.012],[ws-0.405,bl+0.03],[ws-0.385,bl+0.03],[ws-0.355,bl+0.165],[ws-0.415,bl+0.17],[ws-0.395,bl+0.19,ws-0.33,bl+0.188],[ws-0.17,bl+0.09]],0.45,dk,0.01);bin.position.z=cz;g.add(bin);
  for(const s of [-1,1])g.add(rbox(0.07,0.18,0.014,0.006,dk,ws-0.388,bl+0.092,cz+s*0.222));
  const cl=new THREE.Group();cl.position.set(ws-0.386,bl+0.101,cz);cl.rotation.set(-0.22,-Math.PI/2,0,'YXZ');g.add(cl);const CW=0.42,CH=0.13;
  cl.add(new THREE.Mesh(new THREE.PlaneGeometry(CW,CH),faceMat45('c'+(old?'o':'m'),clusterTex45(old))));
  const px=u=>(u/512-0.5)*CW,py=u=>(0.5-u/160)*CH,sc=CW/512,nm=ndlMat45(old?0x1a1a1a:0xff6a1a),nw=ndlMat45(old?0x1a1a1a:0xf2f0e8);
  const N={spd:needle45(cl,px(112),py(82),62*sc,0.0035,nm,0.009),rpm:needle45(cl,px(400),py(82),62*sc,0.0035,nm,0.009),fuel:needle45(cl,px(112),py(128),19*sc,0.0022,nm,0.004),temp:needle45(cl,px(400),py(128),19*sc,0.0022,nm,0.004),
    hr:needle45(cl,px(256),py(66),24*sc,0.004,nw,0.006),min:needle45(cl,px(256),py(66),36*sc,0.0028,nw,0)};
  {const gl=new THREE.Mesh(new THREE.PlaneGeometry(CW,CH),vmat('clGlass45',()=>new THREE.MeshStandardMaterial({color:0x101214,roughness:0.05,metalness:0.4,transparent:true,opacity:0.12,depthWrite:false})));gl.position.z=0.012;cl.add(gl)}
  g.userData.ndl45=N;
  // the centre stack: vents, heater, radio, switches; knobs that stand out of the face
  const stk=new THREE.Group();stk.position.set(ws-0.362,bl-0.16,0);stk.rotation.set(0.276,-Math.PI/2,0,'YXZ');g.add(stk);
  stk.add(rbox(0.25,0.36,0.06,0.02,dk2,0,0,-0.032));stk.add(new THREE.Mesh(new THREE.PlaneGeometry(0.22,0.33),faceMat45('s'+(old?'o':'m'),stackTex45(old))));
  for(const kx of [-0.067,0,0.067]){const k=vcyl(0.016,0.017,0.02,plastic45(0x2a2c30,0.5),18);k.rotation.x=Math.PI/2;k.position.set(kx,0.002,0.012);stk.add(k);const m=rbox(0.003,0.012,0.004,0.001,vmat('knobM45',()=>new THREE.MeshStandardMaterial({color:0xe8e4d8,roughness:0.5})),kx,0.008,0.023);stk.add(m)}
  for(const kx of [-0.094,0.094]){const k=vcyl(0.01,0.011,0.016,chr,14);k.rotation.x=Math.PI/2;k.position.set(kx,-0.047,0.01);stk.add(k)}
  // round vents at both ends of the dash, a glovebox on the passenger side
  const ventM=vmat('vent45',()=>new THREE.MeshStandardMaterial({map:ventTex45(),roughness:0.7}));for(const s of [-1,1]){const vz=s*(W/2-0.09);g.add(facePlane45(0.11,0.08,ventM,ws-0.372,bl-0.03,vz,0.1))}
  g.add(rbox(0.012,0.17,0.4,0.01,dk2,ws-0.345,bl-0.13,0.37));g.add(rbox(0.014,0.012,0.06,0.004,chr,ws-0.355,bl-0.06,0.37));
  // column: a shroud with the indicator and wiper stalks, the key in the lock
  {const cg=new THREE.Group();cg.position.set(ws-0.5,bl+0.02,cz);cg.rotation.set(0,Math.PI/2,-0.45,'ZYX');g.add(cg);const sh2=rbox(0.11,0.09,0.2,0.03,dk,0,-0.01,0.15);cg.add(sh2);
    const col=vcyl(0.024,0.03,0.2,dk,10);col.rotation.x=Math.PI/2;col.position.z=0.3;cg.add(col);
    for(const s of [-1,1]){const st2=vcyl(0.006,0.008,0.17,dk,6);st2.rotation.z=Math.PI/2;st2.position.set(s*0.12,0.0,0.09);st2.rotation.y=-s*0.25;cg.add(st2);const tip=rbox(0.03,0.014,0.014,0.006,dk2,s*0.205,0.0,0.07);cg.add(tip)}
    const key=rbox(0.006,0.025,0.035,0.002,chr,0.075,-0.035,0.14);cg.add(key);const ring=new THREE.Mesh(new THREE.TorusGeometry(0.012,0.0025,6,14),chr);ring.position.set(0.075,-0.07,0.13);cg.add(ring);
    const swg=new THREE.Group();swg.position.set(ws-0.5,bl+0.02,cz);swg.rotation.set(0,Math.PI/2,-0.45,'ZYX');const spin=new THREE.Group();swg.add(spin);g.add(swg);g.userData.swm=spin;wheel45(spin,old)}
  // pedals under the dash, mats in the footwells
  for(const [pz,wd] of [[-0.49,0.06],[-0.38,0.07],[-0.27,0.04]]){const arm=rbox(0.02,0.18,0.02,0.006,dk,ws-0.31,0.5,pz);arm.rotation.z=0.5;g.add(arm);const pd=rbox(0.02,0.07,wd,0.008,rubberPad45(),ws-0.37,0.43,pz);pd.rotation.z=0.45;g.add(pd)}
  for(const s of [-1,1])g.add(rbox(0.5,0.008,0.44,0.004,plastic45(0x121213,0.95),ws-0.6,0.366,s*0.38));
  // console between the seats: gear lever in its leather boot, the handbrake, a coin tray
  const seatX=ws-1.12;{const x0=ws-0.32,x1=seatX-0.12,cx=(x0+x1)/2;g.add(rbox(x0-x1,0.14,0.2,0.03,dk,cx,0.44,0));g.add(rbox(0.28,0.09,0.18,0.02,dk,ws-0.36,0.55,0));
    const gx=ws-0.72,boot=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.08,12,1,true),plastic45(0x101011,0.85));boot.position.set(gx,0.55,0);g.add(boot);
    const lev=new THREE.Group();lev.position.set(gx,0.56,0);g.add(lev);const stick=vcyl(0.007,0.008,0.2,chr,8);stick.position.set(-0.02,0.09,0);stick.rotation.z=0.2;lev.add(stick);E2(lev,0.024,0.026,0.024,plastic45(0x0e0e0f,0.4),-0.04,0.19,0,14);g.userData.gear46={lev,knob:new THREE.Vector3(-0.04,0.19,0)};
    const hb=new THREE.Group();hb.position.set(seatX+0.15,0.52,0);hb.rotation.z=-0.28;g.add(hb);hb.add(rbox(0.3,0.032,0.042,0.014,dk,-0.15,0,0));hb.add(rbox(0.1,0.04,0.05,0.018,plastic45(0x0e0e0f,0.5),-0.26,0.004,0));
    g.add(rbox(0.12,0.01,0.12,0.004,dk2,ws-0.92,0.515,0))}
  // seats: two fronts and a bench at the back
  for(const z of [-0.37,0.37])seat45(st,seatX,z,fab);const rx=Math.max(P.rr+0.3,sh.bp-0.95);
  {st.add(rbox(0.48,0.13,P.W-0.32,0.05,fab,rx,0.5,0));const bk=rbox(0.13,0.52,P.W-0.32,0.05,fab,rx-0.27,0.8,0);bk.rotation.z=0.2;st.add(bk);for(const z of [-0.38,0.38]){const hr=rbox(0.08,0.14,0.24,0.035,fab,rx-0.36,1.1,z);hr.rotation.z=0.2;st.add(hr)}}
  if(P.tail==='sedan'){st.add(rbox(0.36,0.025,P.W-0.28,0.01,dk,P.rr-0.1,bl+0.02,0));for(const z of [-0.45,0.45]){const sp=new THREE.Mesh(new THREE.CircleGeometry(0.07,18),vmat('spkM45',()=>new THREE.MeshStandardMaterial({map:grilleTex45(),transparent:true,roughness:0.8})));sp.rotation.x=-Math.PI/2;sp.position.set(P.rr-0.1,bl+0.034,z);st.add(sp)}}
  // door cards: armrest with a pull, the chrome opener, the window crank, a speaker, a map pocket, the lock knob on the sill
  const spk=vmat('spkM45',()=>new THREE.MeshStandardMaterial({map:grilleTex45(),transparent:true,roughness:0.8}));
  const doors=[[sh.bp+0.03,ws-0.02,true]];if(S.doors>=4)doors.push([sh.doorLines[3]+0.02,sh.bp-0.03,false]);
  for(const s of [-1,1])for(const [xa,xb,front] of doors){const xm=(xa+xb)/2,zi=x=>s*(sh.halfW(x)-0.045),ry=s>0?Math.PI:0;
    const ar=rbox(Math.min(0.36,xb-xa-0.2),0.05,0.075,0.022,dk2,xm-0.02,bl-0.24,zi(xm)-s*0.03);g.add(ar);g.add(rbox(0.1,0.022,0.02,0.008,dk,xm+0.08,bl-0.2,zi(xm)-s*0.065));
    const op=rbox(0.1,0.02,0.014,0.006,chr,xb-0.17,bl-0.08,zi(xb-0.17)-s*0.004);g.add(op);
    {const cr=new THREE.Group();cr.position.set(xa+0.2,bl-0.18,zi(xa+0.2)-s*0.006);cr.rotation.y=ry;g.add(cr);const d=vcyl(0.02,0.02,0.012,chr,14);d.rotation.x=Math.PI/2;cr.add(d);const a=rbox(0.012,0.08,0.01,0.004,chr,0,-0.035,0.008);a.rotation.z=0.3;cr.add(a);const kb=vcyl(0.009,0.009,0.03,dk,10);kb.rotation.x=Math.PI/2;kb.position.set(0.012,-0.07,0.022);cr.add(kb)}
    if(front){const sp=new THREE.Mesh(new THREE.CircleGeometry(0.065,18),spk);sp.position.set(xb-0.2,0.5,zi(xb-0.2)-s*0.004);sp.rotation.y=s>0?Math.PI:0;g.add(sp)}
    g.add(rbox(xb-xa-0.16,0.1,0.03,0.01,dk,xm,0.43,zi(xm)-s*0.02));
    const lk=vcyl(0.006,0.007,0.045,front?chr:dk,8);lk.position.set(xa+0.07,bl+0.012,zi(xa+0.07)-s*0.015);g.add(lk)}
  // the rear-view mirror, sun visors with a vanity mirror on the passenger side, the dome light, seat-belt anchors on the B-pillars
  {const mx=P.rf-0.07,my=P.roof-0.015;g.add(vcyl(0.008,0.01,0.07,dk,8).translateX(mx).translateY(my-0.03).translateZ(0.02));const mb=rbox(0.03,0.065,0.24,0.022,dk,mx-0.005,my-0.095,0.02);mb.rotation.y=-0.12;g.add(mb);
    const mg=facePlane45(0.225,0.052,VM.mirror(),mx-0.022,my-0.095,0.02+0.0,0.05);mg.rotation.y=-Math.PI/2-0.12;g.add(mg);
    for(const s of [-1,1]){const vs=rbox(0.17,0.014,0.36,0.012,vmat('visor45',()=>new THREE.MeshStandardMaterial({color:0xb8b2a4,roughness:0.9})),P.rf-0.12,P.roof-0.03,s*0.38);g.add(vs);g.add(rbox(0.02,0.01,0.03,0.005,dk,P.rf-0.11,P.roof-0.04,s*0.15))}
    g.add(rbox(0.13,0.016,0.075,0.008,plastic45(0xe8e4d8,0.4),sh.bp-0.05,P.roof-0.008,0));
    for(const s of [-1,1]){const bz=s*(sh.halfW(sh.bp)-0.11);g.add(rbox(0.04,0.06,0.03,0.01,dk,sh.bp,bl+0.33,bz));const belt=rbox(0.045,bl+0.3-0.55,0.004,0.002,plastic45(0x202124,0.8),sh.bp+0.01,(bl+0.3+0.55)/2,bz-s*0.008);g.add(belt)}}
  // the interior lamp and the dials light up when it is dark; the radio's display keeps its own glow
  return g}
function rubberPad45(){return vmat('pad45',()=>new THREE.MeshStandardMaterial({color:0x2a2a2c,roughness:0.9}))}
{const _mc=makeCarMesh;makeCarMesh=function(model,col,v){const g=_mc(model,col,v);try{carInterior45(g,model,v,col)}catch(e){console.error('interior45',e)}return g}}
// ---- the dials follow the car you are driving: speed, revs through four gears, fuel, a warm engine, the time of day ----
const DR45={rpm:900,temp:0.15};
function dials45(dt){const v=P.veh;if(!v||!v.mesh)return;const N=v.mesh.userData.ndl45;if(!N)return;const kmh=Math.abs(P.spd||0)*3.6;
  const gears=[0,22,42,68,100,999];let gi=1;while(gi<5&&kmh>gears[gi])gi++;const lo=gears[gi-1],hi=Math.min(gears[gi],160),f=clamp((kmh-lo)/Math.max(1,hi-lo),0,1);
  const tgt=typeof GB46!=='undefined'&&GB46.on?GB46.rpm+(GB46.g<=1&&kmh<2?Math.sin(CLOCK.t*7)*25:0):kmh<2?(keys.up?2400:850+Math.sin(CLOCK.t*7)*25):1500+f*3600+(keys.up?300:0);DR45.rpm+=(tgt-DR45.rpm)*Math.min(1,dt*(typeof GB46!=='undefined'&&GB46.on?14:6));DR45.temp=Math.min(0.5,DR45.temp+dt*0.004);
  const A=(n,fr,a0,a1)=>{if(n)n.rotation.z=-(a0+(a1-a0)*clamp(fr,0,1))};A(N.spd,kmh/(N.spdMax||200),-2.36,2.36);A(N.rpm,DR45.rpm/7000,-2.36,2.36);A(N.fuel,v.max>0?v.fuel/v.max:0.6,-1,1);A(N.temp,DR45.temp,-1,1);
  const mins=((S.time||0)%1440+1440)%1440;if(N.hr)N.hr.rotation.z=-(mins/720*TAU);if(N.min)N.min.rotation.z=-((mins%60)/60*TAU)}
{const _u=updateLife;updateLife=function(dt){_u(dt);try{dials45(dt||0.016);const inV=P.mode==='car'||P.mode==='heli',e=!inV?0:((TOD.night||0)>0.3?0.75:0.3);for(const m of IN45.faces)if(m.emissiveIntensity!==e)m.emissiveIntensity=e}catch(e){if(!DR45.err){DR45.err=1;console.error('dials45',e)}}}}
// ---- the helicopter: a proper panel under a glare shield, six flight instruments and the engine gauges, live needles and a tilting horizon ----
function heliPanelTex45(){return vtex('hpan45',512,256,(x,w,h)=>{x.fillStyle='#1a1c1e';x.fillRect(0,0,w,h);const face='#0c0d0e',ink='#eeeae0',bz='#2e3034';
  dial45(x,{cx:70,cy:70,r:56,face,ink,bezel:bz,ticks:8,minor:2,a0:-2.6,a1:2.6,num:i=>String(i*20),label:'KNOTS',ns:0.18});
  x.fillStyle='#0c0d0e';x.beginPath();x.arc(196,70,56,0,TAU);x.fill();x.strokeStyle=bz;x.lineWidth=4;x.stroke();
  dial45(x,{cx:322,cy:70,r:56,face,ink,bezel:bz,ticks:10,minor:5,a0:0,a1:TAU*0.98,num:i=>String(i),label:'ALT ×100 ft',ns:0.2});
  dial45(x,{cx:70,cy:190,r:50,face,ink,bezel:bz,ticks:4,minor:2,a0:-2.4,a1:2.4,num:i=>['2','1','0','1','2'][i],label:'VS ×1000',ns:0.2});
  dial45(x,{cx:196,cy:190,r:50,face,ink,bezel:bz,ticks:12,minor:3,a0:0,a1:TAU*11/12,num:i=>['N','3','6','E','12','15','S','21','24','W','30','33'][i],ns:0.18});
  dial45(x,{cx:322,cy:190,r:50,face,ink,bezel:bz,ticks:6,minor:2,red:5/6,num:i=>String(i*20),label:'ROTOR %',ns:0.18});
  for(let i=0;i<4;i++){const cx=440,cy=36+i*62;dial45(x,{cx,cy,r:28,face,ink,bezel:bz,ticks:4,minor:1,a0:-1.2,a1:1.2,red:0.85,label:['OIL P','OIL T','FUEL','AMPS'][i],ly:0.45,num:()=>''})}})}
function horizonTex45(){return vtex('hzn45',128,128,(x,w,h)=>{x.fillStyle='#3a7ad0';x.fillRect(0,0,w,h/2);x.fillStyle='#7a4a22';x.fillRect(0,h/2,w,h/2);x.strokeStyle='#f2f0e8';x.lineWidth=2;x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();
  for(const d of [-30,-20,-10,10,20,30]){const y=h/2-d*1.6,l=d%20?14:24;x.beginPath();x.moveTo(w/2-l,y);x.lineTo(w/2+l,y);x.stroke()}})}
function heliPanel45(g){const st=g.children.find(o=>o.isGroup)||g;if(!st)return;
  // the old box with round lamps comes out; the panel is a sloped board under a glare shield, the console runs down between the seats
  const old=st.children.filter(o=>o.isMesh&&((o.geometry.type==='CircleGeometry'&&o.position.x>1.1&&o.position.x<1.25)||(Math.abs(o.position.x-1.32)<0.01&&Math.abs(o.position.y-1.2)<0.01)));for(const o of old)st.remove(o);
  const dk=plastic45(0x1a1c1e,0.7),pan=new THREE.Group();pan.position.set(1.3,1.22,0);pan.rotation.set(-0.35,-Math.PI/2,0,'YXZ');st.add(pan);const PW=0.62,PH=0.31;
  pan.add(rbox(PW+0.04,PH+0.04,0.05,0.015,dk,0,0,-0.03));pan.add(new THREE.Mesh(new THREE.PlaneGeometry(PW,PH),faceMat45('heli',heliPanelTex45())));
  st.add(sweep45([[1.18,1.38],[1.5,1.36],[1.52,1.42,1.18,1.43]],0.8,dk,0.01));
  const px=u=>(u/512-0.5)*PW,py=u=>(0.5-u/256)*PH,sc=PW/512,nm=ndlMat45(0xf2f0e8);
  const hz=new THREE.Mesh(new THREE.CircleGeometry(48*sc,24),vmat('hzn45',()=>new THREE.MeshStandardMaterial({map:horizonTex45(),roughness:0.4,emissive:0xffffff,emissiveMap:horizonTex45(),emissiveIntensity:0.15})));hz.position.set(px(196),py(70),0.003);pan.add(hz);
  {const wg=rbox(48*sc*1.2,0.004,0.002,0.001,ndlMat45(0xffb020),px(196),py(70),0.008);pan.add(wg)}
  g.userData.hp45={pan,hz,ias:needle45(pan,px(70),py(70),50*sc,0.004,nm,0.008),alt:needle45(pan,px(322),py(70),50*sc,0.004,nm,0.008),alt2:needle45(pan,px(322),py(70),30*sc,0.007,nm,0),
    vs:needle45(pan,px(70),py(190),44*sc,0.004,nm,0.007),hdg:needle45(pan,px(196),py(190),40*sc,0.005,ndlMat45(0xffb020),0.007),rot:needle45(pan,px(322),py(190),44*sc,0.004,nm,0.007),
    eng:[0,1,2,3].map(i=>needle45(pan,px(440),py(36+i*62),24*sc,0.003,nm,0.004))};
  // a centre console with radios and switches, and a compass on the glare shield
  st.add(rbox(0.36,0.32,0.22,0.03,dk,1.05,0.95,0));{const cp=facePlane45(0.2,0.24,faceMat45('heliC',stackTex45(false)),0.868,0.98,0,1.0);cp.rotation.set(-1.0,-Math.PI/2,0,'YXZ');st.add(cp)}
  E2(st,0.04,0.035,0.04,vmat('cmp45',()=>new THREE.MeshStandardMaterial({color:0x101214,roughness:0.1,metalness:0.3})),1.34,1.47,0,12)}
{const _mh=makeHeliMesh;makeHeliMesh=function(v){const g=_mh(v);try{heliPanel45(g)}catch(e){console.error('heli45',e)}return g}}
function heliDials45(){const v=P.veh;if(P.mode!=='heli'||!v||!v.mesh)return;const H=v.mesh.userData.hp45;if(!H)return;const H0=typeof HELI!=='undefined'?HELI:{};
  const kt=Math.hypot(H0.vx||0,H0.vy||0,P.spd||0)*1.944,ft=Math.max(0,P.h||0)*3.281;
  H.ias.rotation.z=-(-2.6+5.2*clamp(kt/160,0,1));H.alt.rotation.z=-((ft%1000)/1000*TAU);H.alt2.rotation.z=-((ft%10000)/10000*TAU);H.vs.rotation.z=-(clamp((P.vy||0)*196.9/2000,-1,1)*2.4);
  H.hdg.rotation.z=-(((Math.PI/2+P.a)%TAU+TAU)%TAU);H.rot.rotation.z=-(-2.36+4.72*0.92);H.eng.forEach((n,i)=>n.rotation.z=-(-1.2+2.4*[0.62,0.55,v.max>0?v.fuel/v.max:0.7,0.5][i]));
  H.hz.rotation.z=-(H0.roll||0);H.hz.position.y=(0.5-70/256)*0.31-clamp(H0.pitch||0,-0.5,0.5)*0.05}
{const _u=updateLife;updateLife=function(dt){_u(dt);try{heliDials45()}catch(e){if(!DR45.herr){DR45.herr=1;console.error('heli dials45',e)}}}}

// ================= v46 (Jonas): gear changes. The gearbox shifts by itself, but every change can be heard (the revs fall away, the
// lever clicks out of gear and clunks into the next) and seen: in a car the right hand leaves the wheel for the knob, takes the lever
// through the H pattern and goes back to the rim. Motorcycles shift with the foot, so there it is only the sound. =================
const GB46={on:false,mc:false,g:1,rpm:850,t:-1,dur:0.85,from:1,to:1,cool:0,thr:0,hw:0,lev:[-1,1],pk:null,pkKey:'',hl:null,base:0.04,real:null,realF:null,realG:null,eng:false,clk:0};
// the H pattern, as [sideways, forward] per gear: reverse at the bottom right, fifth at the top right
const GH46={'-1':[1,-1],0:[0,0],1:[-1,1],2:[-1,-1],3:[0,1],4:[0,-1],5:[1,1]};
// the share of top speed each gear reaches at the red line
const GR46=[0.33,0.55,0.76,0.93,1.12];
function gbRpm46(g,kmh,top,red){if(g<=0)return kmh/(top*0.3)*red;return kmh/(top*GR46[g-1])*red}
function gbShift46(to){GB46.from=GB46.g;GB46.to=to;GB46.t=0;GB46.clk=0;GB46.dur=GB46.mc?0.32:0.85;GB46.cool=GB46.mc?0.7:(to<GB46.from?0.75:1.2)}
// the timeline of a car shift (0..1): reach for the knob, clutch in and move the lever, the new gear bites, the hand goes back
const GT46={reach:0.33,bite:0.6,back:0.62};
function gearStep46(dt){const m=P.mode,v=P.veh;const car=m==='car'&&v&&!v.big&&!v.wreck&&!(v.fuel!=null&&v.fuel<=0);const mc=m==='mc'&&v&&!v.wreck&&!(v.fuel!=null&&v.fuel<=0);
  const on=!!(car||mc)&&S.playing&&!S.paused;if(on&&!GB46.on){GB46.g=1;GB46.t=-1;GB46.rpm=mc?1300:850;GB46.cool=0.5}GB46.on=on;GB46.mc=!!mc;if(!on){GB46.t=-1;GB46.hw=0;return}
  dt=Math.min(Math.max(dt||0.016,0.001),0.05);const S2=(v&&v.spec)||SPEC[m]||SPEC.car,top=Math.max(25,(S2.max||38)*3.6),red=mc?10000:6000,idle=mc?1300:850;
  const kmh=Math.abs(P.spd||0)*3.6,thr=keys.up?1:0,brk=keys.down&&P.spd>0.3;GB46.thr+=(thr-GB46.thr)*Math.min(1,dt*8);GB46.cool-=dt;
  const rev=P.spd<-0.3||(!!keys.down&&!keys.up&&kmh<1.5);
  if(GB46.t>=0){const t0=GB46.t;GB46.t+=dt/GB46.dur;const bite=GB46.mc?0.65:GT46.bite,out=GB46.mc?0.05:GT46.reach;
    if(t0<out&&GB46.t>=out)gbClunk46('out');if(t0<bite&&GB46.t>=bite){GB46.g=GB46.to;gbClunk46('in')}if(GB46.t>=1)GB46.t=-1}
  if(GB46.t<0){let want=GB46.g;
    if(rev)want=-1;else if(GB46.g<=0)want=kmh<2&&!thr?GB46.g:1;
    else{const r=gbRpm46(GB46.g,kmh,top,red),up=thr?red*0.86:red*0.52,dn=brk?red*0.38:red*0.25;
      if(GB46.g<5&&r>up&&kmh>6&&!brk)want=GB46.g+1;else if(GB46.g>1&&r<dn){let g=GB46.g-1;while(g>1&&gbRpm46(g,kmh,top,red)<red*0.34&&gbRpm46(g-1,kmh,top,red)<red*0.8)g--;if(gbRpm46(g,kmh,top,red)<red*0.84)want=g}
      if(kmh<3&&GB46.g>1&&!thr)want=1}
    if(GB46.g===-1&&!rev&&(thr||kmh<0.5)&&!keys.down)want=1;
    if(want!==GB46.g&&(GB46.cool<=0||(kmh<2&&(want===-1||GB46.g===-1))))gbShift46(want)}
  // engine speed: the gear it is in, the clutch slipping as it pulls away, off the throttle between gears going up, a blip going down
  const g=GB46.g;let tgt=g<=0&&kmh<1?idle+thr*1500:Math.max(idle+(g===1&&kmh<14?thr*1500*(1-kmh/14):0),gbRpm46(g,kmh,top,red));
  if(GB46.t>=0&&GB46.t>(GB46.mc?0:GT46.reach)&&GB46.t<(GB46.mc?0.65:GT46.bite)){const nx=GB46.to>0?gbRpm46(GB46.to,kmh,top,red):idle;tgt=GB46.to>GB46.from?Math.max(idle,nx*0.94):Math.max(tgt,nx*1.06)}
  tgt=Math.min(tgt,red*1.03);GB46.rpm+=(tgt-GB46.rpm)*Math.min(1,dt*(GB46.t>=0?10:5));
  // the right hand: out to the knob, along with the lever, back to the rim
  if(!mc){const t=GB46.t,sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};GB46.hw=t<0?0:t<GT46.reach?sm(t/GT46.reach):t<GT46.back?1:sm((1-t)/(1-GT46.back));
    const A=GH46[GB46.g]||[0,0];if(t<0||t<GT46.reach){GB46.lev=(GH46[t<0?GB46.g:GB46.from]||A).slice()}
    else{const a=GH46[GB46.from]||[0,0],b=GH46[GB46.to]||[0,0],s=clamp((t-GT46.reach)/(GT46.bite-GT46.reach),0,1);
      GB46.lev=s<0.4?[a[0],a[1]*(1-sm(s/0.4))]:s<0.6?[a[0]+(b[0]-a[0])*sm((s-0.4)/0.2),0]:[b[0],b[1]*sm((s-0.6)/0.4)]}
    const G=v.mesh&&v.mesh.userData.gear46;if(G&&G.lev){G.lev.rotation.z=-GB46.lev[1]*0.2;G.lev.rotation.x=GB46.lev[0]*0.13}}
  gbSound46()}
{const _u=update;update=function(dt){_u(dt);try{gearStep46(dt)}catch(e){if(!GB46.err){GB46.err=1;console.error('gear46',e)}}}}
// ---- sound: the engine voice follows the revs of the gear it is in; the lever clicks out and clunks in ----
function gbAudio46(){if(!AC||GB46.real||!engOsc||!engFilt||!engGain)return;const o=engOsc,f=engFilt,g=engGain;GB46.real=o;GB46.realF=f;GB46.realG=g;
  engOsc={get type(){return o.type},set type(x){o.type=x},frequency:{setTargetAtTime:(x,t,c)=>{if(!GB46.on)o.frequency.setTargetAtTime(x,t,c)},get value(){return o.frequency.value}},real:o};
  engFilt={frequency:{setTargetAtTime:(x,t,c)=>{if(!GB46.on)f.frequency.setTargetAtTime(x,t,c)}},real:f};
  engGain={gain:{setTargetAtTime:(x,t,c)=>{GB46.base=x;if(!GB46.on)g.gain.setTargetAtTime(x,t,c)}},real:g}}
{const _ia=initAudio;initAudio=function(){_ia();try{gbAudio46()}catch(e){console.error('gear46 audio',e)}}}
function gbSound46(){if(AC&&!GB46.real)gbAudio46();if(!AC||!GB46.real||!GB46.on)return;const t=AC.currentTime,red=GB46.mc?10000:6000,r=GB46.rpm/red;
  const cut=GB46.t>=0&&GB46.t>(GB46.mc?0:GT46.reach)&&GB46.t<(GB46.mc?0.65:GT46.bite),load=cut?0.1:0.5+0.5*GB46.thr;
  GB46.real.frequency.setTargetAtTime(GB46.mc?40+r*170:22+r*105,t,0.035);
  GB46.realF.frequency.setTargetAtTime((GB46.mc?480:230)+r*(GB46.mc?950:640)*(0.55+0.45*load),t,0.05);
  GB46.realG.gain.setTargetAtTime(GB46.base*(0.6+0.4*load),t,0.05)}
function gbClunk46(kind){if(!AC||!noiseBuf||!master||S.paused)return;const t=AC.currentTime,mc=GB46.mc,inn=kind==='in';
  const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=inn?(mc?520:240):(mc?1400:950);f.Q.value=inn?2.2:4;
  const g=AC.createGain(),pk=inn?(mc?0.05:0.06):0.022,d=inn?(mc?0.05:0.075):0.03;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(pk,t+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*0.8);s.stop(t+d+0.02);
  if(inn){const o=AC.createOscillator(),og=AC.createGain();o.type='sine';o.frequency.setValueAtTime(mc?120:85,t);o.frequency.exponentialRampToValueAtTime(mc?70:45,t+0.07);og.gain.setValueAtTime(0.0001,t);og.gain.exponentialRampToValueAtTime(mc?0.03:0.05,t+0.005);og.gain.exponentialRampToValueAtTime(0.0001,t+0.09);o.connect(og);og.connect(master);o.start(t);o.stop(t+0.1)}}
// ---- the hand on the knob: a small solver finds the arm pose that puts the palm on top of the knob, palm down, fingers forward;
// it starts from the last answer, so after the first reach it needs only a few steps a frame as the lever moves ----
const _v46=new THREE.Vector3(),_w46=new THREE.Vector3(),_q46=new THREE.Quaternion(),_qk46=new THREE.Quaternion(),_m46=new THREE.Matrix4();
function handLocal46(i){const R=karl.userData.archie,hb=R.hand[i].b,F=R.fingers&&R.fingers[i];if(!F)return null;const u=karl.userData,g0=u.grip;
  const mids=F.list.filter(r=>r.f==='Mid'),mid1=mids.find(r=>r.j===1),mid3=mids.reduce((a,r)=>!a||r.j>a.j?r:a,null);if(!mid1||!mid3)return null;
  const loc=b=>{b.b.updateWorldMatrix(true,false);hb.updateWorldMatrix(true,false);return hb.worldToLocal(b.b.getWorldPosition(new THREE.Vector3()))};
  const m1=loc(mid1),palm=m1.clone().multiplyScalar(0.6),along=m1.clone().normalize();
  const gg=(x)=>{u.grip=[x,x];applyArchie(karl);return loc(mid3)};const a=gg(0),b=gg(1);u.grip=g0;applyArchie(karl);
  const pd=b.sub(a);pd.addScaledVector(along,-pd.dot(along)).normalize();return {palm,along,pd}}
function handIK46(i,tgt,p0,iters){const k=karl,R=k.userData.archie,A=k.userData.arms,hb=R.hand[i].b,H=GB46.hl;
  const put=p=>{A[i].sh.rotation.set(p[1],p[2],p[0]);A[i].el.rotation.z=p[3];A[i].wr.rotation.set(p[4],p[5],p[6])};
  k.updateWorldMatrix(true,false);_m46.copy(k.matrixWorld).invert();k.getWorldQuaternion(_qk46).invert();
  const dn=new THREE.Vector3(0,-1,0),fw=new THREE.Vector3(0.86,-0.32,0.2).normalize(),wd=0.045;
  const resid=p=>{put(p);applyArchie(k);hb.updateWorldMatrix(true,false);_v46.copy(H.palm).applyMatrix4(hb.matrixWorld).applyMatrix4(_m46);hb.getWorldQuaternion(_q46).premultiply(_qk46);
    const pd=_w46.copy(H.pd).applyQuaternion(_q46),r=[_v46.x-tgt.x,_v46.y-tgt.y,_v46.z-tgt.z,(pd.x-dn.x)*wd,(pd.y-dn.y)*wd,(pd.z-dn.z)*wd];const al=_w46.copy(H.along).applyQuaternion(_q46);r.push((al.x-fw.x)*wd,(al.y-fw.y)*wd,(al.z-fw.z)*wd);
    for(let j=0;j<7;j++)r.push((p[j]-p0[j])*0.012);return r};
  let p=p0.slice(),lam=1e-3,r=resid(p),e=r.reduce((a,x)=>a+x*x,0);
  for(let it=0;it<iters&&e>2e-6;it++){const J=[];for(let j=0;j<7;j++){const q=p.slice();q[j]+=1e-3;const r2=resid(q);J.push(r2.map((x,m)=>(x-r[m])/1e-3))}
    const M=[...Array(7)].map((_,a)=>[...Array(7)].map((_,b)=>{let s=0;for(let m=0;m<r.length;m++)s+=J[a][m]*J[b][m];return s+(a===b?lam:0)})),gv=[...Array(7)].map((_,a)=>{let s=0;for(let m=0;m<r.length;m++)s-=J[a][m]*r[m];return s});
    const d=solve7_46(M,gv),q=p.map((x,j)=>x+clamp(d[j],-0.3,0.3)),r2=resid(q),e2=r2.reduce((a,x)=>a+x*x,0);if(e2<e){p=q;r=r2;e=e2;lam*=0.5}else lam*=4}
  return p}
function solve7_46(M,b){const n=7,a=M.map((r,i)=>[...r,b[i]]);for(let c=0;c<n;c++){let m=c;for(let r=c+1;r<n;r++)if(Math.abs(a[r][c])>Math.abs(a[m][c]))m=r;[a[c],a[m]]=[a[m],a[c]];const d=a[c][c]||1e-9;for(let r=0;r<n;r++){if(r===c)continue;const f=a[r][c]/d;for(let j=c;j<=n;j++)a[r][j]-=f*a[c][j]}}return a.map((r,i)=>r[n]/(r[i]||1e-9))}
function gearHand46(){const v=P.veh;if(!GB46.on||GB46.mc||GB46.hw<=0.001||P.mode!=='car'||!v||!v.mesh||!karl||!karl.userData.archie)return;const G=v.mesh.userData.gear46;if(!G||!G.lev)return;
  const A=karl.userData.arms,i=1,pw=[A[i].sh.rotation.z,A[i].sh.rotation.x,A[i].sh.rotation.y,A[i].el.rotation.z,A[i].wr.rotation.x,A[i].wr.rotation.y,A[i].wr.rotation.z];
  if(!GB46.hl||GB46.hlK!==karl){GB46.hl=handLocal46(i);GB46.hlK=karl;GB46.pk=null}if(!GB46.hl)return;
  G.lev.updateWorldMatrix(true,false);karl.updateWorldMatrix(true,false);const tgt=G.lev.localToWorld(G.knob.clone().add(new THREE.Vector3(0,0.034,0)));karl.worldToLocal(tgt);
  const key=v.model+'|'+Math.round(((karl.userData.sl37)||0)*50);const warm=GB46.pk&&GB46.pkKey===key;const g0=karl.userData.grip;karl.userData.grip=[0.92,0.7];
  try{const pk=handIK46(i,tgt,warm?GB46.pk:pw,warm?3:40);GB46.pk=pk;GB46.pkKey=key;const w=GB46.hw;const p=pw.map((x,j)=>x+(pk[j]-x)*w);
    A[i].sh.rotation.set(p[1],p[2],p[0]);A[i].el.rotation.z=p[3];A[i].wr.rotation.set(p[4],p[5],p[6]);karl.userData.grip=[0.92,0.92+(0.7-0.92)*w];applyArchie(karl)}finally{karl.userData.grip=g0}}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);try{gearHand46()}catch(e){if(!GB46.herr){GB46.herr=1;console.error('gear46 hand',e)}}}}
// ================= v46 (Jonas): the Porsche gets a proper cabin: a moulded dash with round side vents, the three overlapping rings of
// the cluster with live needles, the centre stack with radio and heater, a console with the gear lever (it moves through the gears
// like the others), handbrake, window switches and a bin, sports seats with high bolsters, door panels, aluminium pedals, mirror and visors =================
function bxClusterTex46(){return vtex('bxcl46',1024,400,(x,w,h)=>{x.scale(2,2);w/=2;h/=2;x.fillStyle='#08090a';x.fillRect(0,0,w,h);const face='#0f1012',ink='#f0ece2',bz='#4a4c50';
  dial45(x,{cx:124,cy:104,r:82,face,ink,bezel:bz,ticks:13,minor:2,num:i=>i%2?'':String(i*20),label:'km/h',ly:0.5,ns:0.19});
  x.fillStyle=face;x.beginPath();x.arc(388,104,82,0,TAU);x.fill();x.strokeStyle=bz;x.lineWidth=5;x.stroke();
  dial45(x,{cx:388,cy:78,r:38,ink,ticks:4,minor:2,a0:-1,a1:1,num:i=>i===0?'0':i===4?'1':i===2?'½':'',label:'⛽',ly:0.2});
  dial45(x,{cx:388,cy:146,r:32,ink,ticks:4,minor:1,a0:-1,a1:1,num:i=>i===0?'C':i===4?'H':'',label:'°',ly:0.25});
  dial45(x,{cx:256,cy:96,r:94,face,ink,bezel:bz,ticks:7,minor:4,num:i=>String(i),red:6/7,label:'1/min × 1000',ly:0.36,ns:0.23});
  // the odometer under the rev counter, and a row of lamps
  x.fillStyle='#1c1a10';x.fillRect(214,148,84,18);x.fillStyle='#e8a030';x.font='bold 13px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('087412',256,158);
  const L=['#3a1010','#3a2a10','#103a14','#3a1010'];L.forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(226+i*20,182,6,0,TAU);x.fill()})})}
function bxVent46(st,x,y,z,m,ring){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=-Math.PI/2;st.add(g);
  const r=new THREE.Mesh(new THREE.TorusGeometry(0.042,0.008,8,24),ring);g.add(r);const d=new THREE.Mesh(new THREE.CircleGeometry(0.042,20),m);d.position.z=-0.01;g.add(d);
  for(const a of [-0.025,0,0.025])g.add(rbox(0.07,0.006,0.012,0.002,ring,0,a,-0.004));return g}
function bxSeat46(st,x,z,lea,dk,alu){const s=z<0?-1:1;
  st.add(rbox(0.44,0.08,0.42,0.02,dk,x,0.37,z));for(const q of [-1,1])st.add(rbox(0.52,0.02,0.03,0.006,alu,x,0.325,z+q*0.15));
  st.add(rbox(0.48,0.08,0.3,0.035,lea,x,0.45,z));for(const q of [-1,1]){const b=rbox(0.46,0.11,0.08,0.035,lea,x,0.48,z+q*0.19);b.rotation.x=q*0.22;st.add(b)}
  for(const q of [-0.07,0.07])st.add(rbox(0.44,0.004,0.006,0.002,dk,x,0.492,z+q));
  const bk=new THREE.Group();bk.position.set(x-0.26,0.47,z);bk.rotation.z=0.2;st.add(bk);
  bk.add(rbox(0.09,0.58,0.32,0.04,lea,0,0.3,0));for(const q of [-1,1]){const b=rbox(0.13,0.5,0.085,0.035,lea,0.035,0.27,q*0.19);b.rotation.y=-q*0.3;bk.add(b)}
  bk.add(rbox(0.07,0.07,0.16,0.02,lea,-0.005,0.62,0));bk.add(rbox(0.1,0.18,0.26,0.05,lea,-0.01,0.71,0));for(const q of [0.18,0.34])bk.add(rbox(0.004,0.006,0.3,0.002,dk,-0.047,q,0));
  const kn=vcyl(0.022,0.022,0.02,dk,14);kn.rotation.x=Math.PI/2;kn.position.set(x-0.22,0.44,z+s*0.235);st.add(kn)}
function boxCabin46(g,st,lea,blk,chr,col){const dk=plastic45(0x232427,0.65),dk2=plastic45(0x2e3034,0.55),alu=vmat('bxAlu46',()=>new THREE.MeshStandardMaterial({color:0xb8bcc2,roughness:0.35,metalness:0.85}));
  // the dash: a soft top running to the windscreen, a rounded edge, the face, the knee roll
  st.add(sweep45([[0.6,0.852],[0.45,0.866],[0.36,0.864,0.33,0.83],[0.33,0.74],[0.35,0.58],[0.48,0.52],[0.6,0.6]],1.3,dk,0.012));
  st.add(rbox(0.004,0.012,1.2,0.002,alu,0.329,0.79,0));
  for(const z of [-0.58,0.58])bxVent46(st,0.326,0.79,z,plastic45(0x0b0b0c,0.8),alu);
  // the cluster under its hood: three rings, the rev counter in the middle
  const cz=-0.36;{const hood=sweep45([[0.5,0.86],[0.34,0.79],[0.3,0.795],[0.305,0.81],[0.325,0.81],[0.345,0.935],[0.285,0.948],[0.3,0.975,0.38,0.972],[0.5,0.89]],0.36,lea,0.01);hood.position.z=cz;st.add(hood)}
  const cl=new THREE.Group();cl.position.set(0.319,0.875,cz);cl.rotation.set(-0.16,-Math.PI/2,0,'YXZ');g.add(cl);const CW=0.294,CH=0.115;
  cl.add(new THREE.Mesh(new THREE.PlaneGeometry(CW,CH),faceMat45('bx',bxClusterTex46())));
  {const gl=new THREE.Mesh(new THREE.PlaneGeometry(CW,CH),vmat('clGlass45',()=>new THREE.MeshStandardMaterial({color:0x101214,roughness:0.05,metalness:0.4,transparent:true,opacity:0.12,depthWrite:false})));gl.position.z=0.012;cl.add(gl)}
  const px=u=>(u/512-0.5)*CW,py=u=>(0.5-u/200)*CH,sc=CW/512,nm=ndlMat45(0xff5a1a);
  g.userData.ndl45={spd:needle45(cl,px(124),py(104),70*sc,0.003,nm,0.008),rpm:needle45(cl,px(256),py(96),82*sc,0.0034,nm,0.009),fuel:needle45(cl,px(388),py(78),31*sc,0.002,nm,0.004),temp:needle45(cl,px(388),py(146),26*sc,0.002,nm,0.004),spdMax:260};
  // the centre stack (radio, heater) and the passenger's glovebox
  const stk=new THREE.Group();stk.position.set(0.322,0.67,0);stk.rotation.set(0.12,-Math.PI/2,0,'YXZ');stk.scale.setScalar(0.62);g.add(stk);
  stk.add(rbox(0.25,0.36,0.06,0.02,dk2,0,0,-0.032));stk.add(new THREE.Mesh(new THREE.PlaneGeometry(0.22,0.33),faceMat45('sm',stackTex45(false))));
  for(const kx of [-0.067,0,0.067]){const k=vcyl(0.016,0.017,0.02,dk2,18);k.rotation.x=Math.PI/2;k.position.set(kx,0.002,0.012);stk.add(k)}
  st.add(rbox(0.006,0.12,0.34,0.003,blk,0.329,0.69,0.36));st.add(rbox(0.012,0.016,0.06,0.005,alu,0.322,0.745,0.36));
  // the console: riser under the stack, the tunnel between the seats, the gear lever, the handbrake, switches, a bin
  st.add(rbox(0.16,0.12,0.22,0.03,dk,0.28,0.53,0));st.add(rbox(1.1,0.15,0.21,0.03,lea,-0.22,0.43,0));st.add(rbox(1.0,0.012,0.17,0.004,dk2,-0.22,0.512,0));
  {const boot=new THREE.Mesh(new THREE.ConeGeometry(0.045,0.07,14,1,true),lea);boot.position.set(0.0,0.55,0);st.add(boot);st.add(rbox(0.12,0.006,0.12,0.004,alu,0,0.519,0));
    const lev=new THREE.Group();lev.position.set(0.0,0.53,0);g.add(lev);const stick=vcyl(0.007,0.008,0.17,chr,8);stick.position.set(-0.012,0.08,0);stick.rotation.z=0.18;lev.add(stick);
    E2(lev,0.026,0.024,0.026,plastic45(0x0e0e0f,0.35),-0.026,0.165,0,14);const ring=new THREE.Mesh(new THREE.TorusGeometry(0.024,0.003,6,18),alu);ring.rotation.x=Math.PI/2;ring.position.set(-0.026,0.15,0);lev.add(ring);
    g.userData.gear46={lev,knob:new THREE.Vector3(-0.026,0.165,0)}}
  for(const q of [-0.045,0.045])st.add(rbox(0.04,0.012,0.025,0.004,plastic45(0x0b0b0c,0.5),0.16,0.52,q));
  {const hb=new THREE.Group();hb.position.set(-0.32,0.52,-0.045);hb.rotation.z=-0.22;st.add(hb);hb.add(rbox(0.26,0.03,0.04,0.013,dk,-0.13,0,0));hb.add(rbox(0.09,0.036,0.046,0.016,lea,-0.23,0.004,0));hb.add(vcyl(0.006,0.006,0.012,chr,8).translateX(-0.275).translateY(0.012))}
  st.add(rbox(0.26,0.03,0.19,0.012,lea,-0.66,0.515,0));
  // seats
  for(const z of [-0.36,0.36])bxSeat46(st,-0.42,z,lea,blk,alu);
  // the doors: armrest and pull, the chrome opener, a speaker, the pocket, an aluminium strip
  for(const sg of [-1,1]){const z=sg*0.645;st.add(rbox(0.36,0.045,0.07,0.02,lea,-0.16,0.66,sg*0.615));st.add(rbox(0.12,0.03,0.035,0.012,dk,-0.02,0.7,sg*0.62));
    st.add(rbox(0.07,0.016,0.014,0.006,chr,0.2,0.755,sg*0.64));st.add(rbox(0.82,0.012,0.004,0.002,alu,-0.06,0.74,sg*0.648));st.add(rbox(0.42,0.1,0.04,0.012,dk,0.02,0.43,sg*0.625));
    const sp=new THREE.Mesh(new THREE.CircleGeometry(0.065,20),vmat('spkM45',()=>new THREE.MeshStandardMaterial({map:grilleTex45(),transparent:true,roughness:0.8})));sp.position.set(0.32,0.5,sg*0.64);sp.rotation.y=sg>0?Math.PI:0;st.add(sp)}
  // pedals in aluminium, a footrest, mats
  for(const [pz,wd] of [[-0.47,0.06],[-0.37,0.075],[-0.27,0.045]]){const arm=rbox(0.02,0.16,0.02,0.006,blk,0.55,0.5,pz);arm.rotation.z=0.5;st.add(arm);const pd=rbox(0.016,0.07,wd,0.006,alu,0.51,0.42,pz);pd.rotation.z=0.42;st.add(pd)}
  {const fr=rbox(0.016,0.12,0.07,0.006,alu,0.52,0.38,-0.57);fr.rotation.z=0.5;st.add(fr)}for(const z of [-0.37,0.37])st.add(rbox(0.5,0.008,0.4,0.004,plastic45(0x121213,0.95),0.25,0.31,z));
  // the mirror on the windscreen, visors folded against the frame
  st.add(rbox(0.05,0.012,0.012,0.004,blk,0.055,1.19,0));{const mr=rbox(0.03,0.06,0.22,0.02,blk,0.075,1.145,0);mr.rotation.y=-0.1;st.add(mr);const gl=new THREE.Mesh(new THREE.PlaneGeometry(0.2,0.045),vmat('mirG45',()=>new THREE.MeshStandardMaterial({color:0x8a9098,roughness:0.08,metalness:0.95})));gl.position.set(0.058,1.145,0);gl.rotation.y=-Math.PI/2-0.1;st.add(gl)}
  for(const z of [-0.3,0.3]){const vs=rbox(0.12,0.008,0.27,0.004,plastic45(0x46484c,0.8),0.078,1.19,z);vs.rotation.z=-0.54;st.add(vs)}
  // the wheel: three spokes and a padded boss, on a column with its stalks; the key goes in left of the column
  {const swg=new THREE.Group();swg.position.set(0.12,0.84,cz);swg.rotation.set(0,Math.PI/2,-0.45,'ZYX');const spin=new THREE.Group();swg.add(spin);g.add(swg);g.userData.swm=spin;wheel45(spin,false);
    const sh=rbox(0.11,0.09,0.2,0.035,dk,0,-0.025,0.15);swg.add(sh);const c2=vcyl(0.03,0.04,0.22,blk,10);c2.rotation.x=Math.PI/2;c2.position.set(0,-0.03,0.32);swg.add(c2);
    for(const q of [-1,1]){const s2=rbox(0.11,0.014,0.014,0.006,blk,q*0.1,-0.005,0.1);s2.rotation.z=q*0.12;swg.add(s2)}
    const key=rbox(0.012,0.035,0.022,0.004,chr,0.12,-0.06,0.16);swg.add(key);const kr=new THREE.Mesh(new THREE.TorusGeometry(0.014,0.002,6,14),chr);kr.position.set(0.12,-0.09,0.16);swg.add(kr)}}

// ================= v46 (Jonas): three camera views only: the usual one, close behind like the big city games, and through his eyes =================
const CAMS46=[1,0,3];CAM.mode=1; // Jonas: close behind is the default view
cycleCam43=function(){const i=CAMS46.indexOf(CAM.mode);CAM.mode=CAMS46[(i+1)%CAMS46.length];CAM.yawOff=0;if(CAM.mode===3){FPV43.pitch=0;FPV43.vyaw=0}
  toast([tr('Kamera: standard','Camera: default'),tr('Kamera: nära bakom','Camera: close behind'),'',tr('Kamera: med hans ögon (dra med musen för att titta)','Camera: first person (drag the mouse to look)')][CAM.mode],'')};
// the close camera: the same chase camera pulled in to a few metres and lowered, looking past his shoulder
{const _uc=updateCamera;updateCamera=function(dt){if(CAM.mode===2)CAM.mode=0;if(CAM.mode!==1)return _uc(dt);const z0=CAM.zoom,p0=CAM.pitch,veh=!!(P.veh||S.ride);
  CAM.mode=0;CAM.zoom=z0*(veh?0.32:0.27);CAM.pitch=Math.max(0.04,p0-(veh?0.13:0.17));try{return _uc(dt)}finally{CAM.mode=1;CAM.zoom=z0;CAM.pitch=p0}}}
// ================= v46 (Jonas): boats get more inside them: live gauges (revs, speed, fuel, temperature, trim) in place of the painted ones,
// a compass card that turns, switches and a key on a float, and the things a boat carries: life jackets, a coiled line, a paddle, a fire
// extinguisher, a fuel line to the outboard, rod holders; on the sports boats a cassette stereo, a grab handle, a glovebox, footrests,
// a cool box and a ski pylon =================
function gaugeTex46(key,w,h,list,extra){return vtex(key,w*2,h*2,(x,W,H)=>{x.scale(2,2);x.fillStyle='#16171a';x.fillRect(0,0,w,h);const face='#060607',ink='#e6e4de',bz='#c8ccd0';
  for(const d of list)dial45(x,Object.assign({face,ink,bezel:bz,ns:0.3,ly:0.48},d));if(extra)extra(x)})}
const BG46={rpm:700,faces:[]};
function bgMat46(key,tex){return vmat(key,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,map:tex,roughness:0.4,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:0});IN45.faces.push(m);return m})}
// dial sets: [canvas x, y, radius, what it shows, scale]
const BGS46={
  run:{w:128,h:192,d:[[40,60,20,'rpm'],[88,60,20,'spd']]},
  spd:{w:320,h:96,d:[[32,48,22,'fuel'],[96,48,22,'spd'],[160,48,26,'rpm'],[224,48,22,'temp'],[288,48,22,'trim']]},
  fl:{w:192,h:96,d:[[32,48,22,'spd'],[96,48,26,'rpm'],[160,48,22,'fuel']]}};
function dialSpec46(k,cx,cy,r){const b={cx,cy,r};if(k==='rpm')return Object.assign(b,{ticks:6,minor:2,num:i=>String(i),red:5/6,label:'RPM ×1000'});if(k==='spd')return Object.assign(b,{ticks:5,minor:2,num:i=>String(i*10),label:'KNOTS'});
  if(k==='fuel')return Object.assign(b,{ticks:4,minor:1,num:i=>i===0?'E':i===4?'F':'',label:'FUEL'});if(k==='temp')return Object.assign(b,{ticks:4,minor:1,num:i=>i===0?'C':i===4?'H':'',label:'TEMP'});return Object.assign(b,{ticks:4,minor:1,num:i=>i===0?'DN':i===4?'UP':'',label:'TRIM'})}
// the painted dashboards are drawn again without needles, before any boat is built
vmat('dashS',()=>{const S=BGS46.run;const t=gaugeTex46('bdash46',S.w,S.h,S.d.map(q=>dialSpec46(q[3],q[0],q[1],q[2])),x=>{x.fillStyle='#2a2c30';x.fillRect(14,104,100,64);x.fillStyle='#d8d6d0';x.font='7px Arial,sans-serif';x.textAlign='center';
  ['NAV','BILGE','HORN'].forEach((s,i)=>{x.fillText(s,30+i*24,114);x.fillStyle='#101012';x.fillRect(24+i*24,120,12,18);x.fillStyle='#d8d6d0'});x.fillText('OFF · ON · START',90,160);x.fillStyle='#8a8c90';x.beginPath();x.arc(98,146,8,0,TAU);x.fill()});
  const m=new THREE.MeshStandardMaterial({color:0xffffff,map:t,roughness:0.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0});IN45.faces.push(m);return m});
vmat('gaugesF',()=>{const S=BGS46.spd;const t=gaugeTex46('bgaugesF46',S.w,S.h,S.d.map(q=>dialSpec46(q[3],q[0],q[1],q[2])));const m=new THREE.MeshStandardMaterial({color:0xffffff,map:t,roughness:0.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0});IN45.faces.push(m);return m});
vmat('gaugesFl',()=>{const S=BGS46.fl;const t=gaugeTex46('bgaugesFl46',S.w,S.h,S.d.map(q=>dialSpec46(q[3],q[0],q[1],q[2])));const m=new THREE.MeshStandardMaterial({color:0xffffff,map:t,roughness:0.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0});IN45.faces.push(m);return m});
// needles on a copy of the dash plane's frame
function bgNeedles46(g,set,pw,ph,pos,rx,ry){const S=BGS46[set],fr=new THREE.Group();fr.position.copy(pos);fr.rotation.set(0,ry==null?-Math.PI/2:ry,0);fr.rotateX(rx);g.add(fr);const nm=ndlMat45(0xff6a1a),out=[];
  for(const [cx,cy,r,k] of S.d){const n=needle45(fr,(cx/S.w-0.5)*pw,(0.5-cy/S.h)*ph,r*0.78*pw/S.w,0.0026,nm,0.005);out.push({n,k})}
  g.userData.bg46=(g.userData.bg46||[]).concat(out);return fr}
function compassCard46(){return vtex('ccard46',128,128,(x,w,h)=>{x.fillStyle='#f0ece0';x.beginPath();x.arc(64,64,62,0,TAU);x.fill();x.strokeStyle='#202020';x.lineWidth=2;for(let i=0;i<36;i++){const a=i/36*TAU;const r0=i%9===0?40:52;x.beginPath();x.moveTo(64+Math.sin(a)*r0,64-Math.cos(a)*r0);x.lineTo(64+Math.sin(a)*60,64-Math.cos(a)*60);x.stroke()}
  x.font='bold 18px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';[['N',0,'#b01010'],['E',1],['S',2],['W',3]].forEach(([t,i,c])=>{x.fillStyle=c||'#202020';const a=i*Math.PI/2;x.fillText(t,64+Math.sin(a)*28,64-Math.cos(a)*28)})})}
function boatDials46(dt){const v=P.veh;if(!v||P.mode!=='boat'||!v.mesh)return;const u=v.mesh.userData;const S2=v.spec||SPEC.boat,sr=clamp(Math.abs(P.spd||0)/(S2.max||15),0,1.2),thr=keys.up?1:0;
  const tgt=700+thr*(1300+4200*sr)+(1-thr)*sr*2400;BG46.rpm+=(tgt-BG46.rpm)*Math.min(1,(dt||0.016)*4);const kn=Math.abs(P.spd||0)*1.944;
  const val={rpm:BG46.rpm/6000,spd:kn/50,fuel:v.max>0?v.fuel/v.max:0.7,temp:0.45+0.1*sr,trim:0.35+0.15*sr};
  if(u.bg46)for(const q of u.bg46){const f=clamp(val[q.k]||0,0,1);q.n.rotation.z=-(-2.36+4.72*f)}
  if(u.card46)u.card46.rotation.y=(P.a||0)}
{const _u=updateLife;updateLife=function(dt){_u(dt);try{boatDials46(dt);if(P.mode==='boat'){const e=(TOD.night||0)>0.3?0.75:0.25;for(const m of IN45.faces)if(m.emissiveIntensity!==e)m.emissiveIntensity=e}}catch(e){if(!BG46.err){BG46.err=1;console.error('boat dials46',e)}}}}
// things that lie about in a boat
function lifeJacket46(st,x,y,z,ry){const o=vmat('ljO46',()=>new THREE.MeshStandardMaterial({color:0xf06018,roughness:0.75})),b=plastic45(0x15161a,0.6);const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;st.add(g);
  g.add(rbox(0.36,0.06,0.28,0.03,o,0,0.03,0));g.add(rbox(0.1,0.05,0.24,0.02,o,0.16,0.07,0));for(const q of [-0.06,0.06])g.add(rbox(0.012,0.064,0.26,0.004,b,q,0.031,0));g.add(rbox(0.03,0.02,0.03,0.006,b,-0.05,0.065,0.08))}
function ropeCoil46(st,x,y,z){const m=vmat('rope46',()=>new THREE.MeshStandardMaterial({color:0xd8ccb0,roughness:0.95}));for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(0.1-i*0.012,0.012,6,22),m);t.rotation.x=Math.PI/2;t.position.set(x,y+0.012+i*0.022,z);st.add(t)}}
function extinguisher46(st,x,y,z){const r=vmat('fire46',()=>new THREE.MeshStandardMaterial({color:0xc01010,roughness:0.35}));st.add(vcyl(0.035,0.035,0.24,r,12).translateX(x).translateY(y).translateZ(z));st.add(rbox(0.05,0.03,0.03,0.008,VM.blackP(),x,y+0.135,z));
  st.add(vtube([[x,y+0.14,z],[x+0.05,y+0.1,z],[x+0.04,y-0.05,z+0.02]],0.005,VM.blackP(),6));for(const q of [-0.06,0.06])st.add(rbox(0.08,0.015,0.08,0.004,VM.alu(),x,y+q,z))}
function paddle46(st,x0,x1,y,z){const w=vmat('padW46',()=>new THREE.MeshStandardMaterial({color:0x9a7448,roughness:0.7}));const L=Math.abs(x1-x0);const s=vcyl(0.016,0.016,L*0.72,w,8);s.rotation.z=Math.PI/2;s.position.set(x0+(x1-x0)*0.36,y,z);st.add(s);
  st.add(rbox(L*0.3,0.08,0.012,0.01,w,x0+(x1-x0)*0.85,y,z));st.add(rbox(0.05,0.03,0.03,0.008,w,x0,y,z))}
{const _mb=makeBoatMesh;makeBoatMesh=function(col,model){const g=_mb(col,model);try{const st=new THREE.Group();
  bgNeedles46(g,'run',0.2,0.3,new THREE.Vector3(-0.33,0.734,0),-0.684);
  // the switches and the key with its orange float, on the dash below the dials
  {const fr=new THREE.Group();fr.position.set(-0.33,0.734,0);fr.rotation.set(0,-Math.PI/2,0);fr.rotateX(-0.684);st.add(fr);const px=u=>(u/128-0.5)*0.2,py=v=>(0.5-v/192)*0.3;
    for(let i=0;i<3;i++){const s=rbox(0.006,0.014,0.016,0.002,VM.chrome(),px(30+i*24),py(126),0.01);s.rotation.x=0.4;fr.add(s)}
    fr.add(rbox(0.008,0.016,0.012,0.002,VM.chrome(),px(98),py(146),0.012));const fl=E2(fr,0.012,0.026,0.012,vmat('float46',()=>new THREE.MeshStandardMaterial({color:0xff7a10,roughness:0.6})),px(98),py(146)-0.04,0.02,10);fl.rotation.z=0.1}
  // the compass card turns inside its dome
  {const cg=new THREE.Group();cg.position.set(-0.08,0.9,0);g.add(cg);const card=new THREE.Mesh(new THREE.CircleGeometry(0.048,20),vmat('ccard46',()=>new THREE.MeshStandardMaterial({map:compassCard46(),roughness:0.6})));card.rotation.x=-Math.PI/2;cg.add(card);g.userData.card46=cg}
  // the console: grab rails, a locker door with a latch, the extinguisher on its side
  for(const z of [-0.255,0.255]){st.add(vtube([[-0.21,0.9,z],[-0.08,0.93,z],[0.06,0.9,z]],0.009,VM.chrome(),10))}
  st.add(rbox(0.006,0.32,0.3,0.004,plastic45(0x9a9890,0.5),-0.457,0.3,0));st.add(rbox(0.012,0.02,0.07,0.005,VM.chrome(),-0.462,0.42,0));
  extinguisher46(st,-0.15,0.22,0.275);
  // life jackets and a coiled line on the floor forward of the console, a paddle along the side, the fuel line to the outboard, rod holders
  lifeJacket46(st,0.45,0.02,-0.2,0.2);lifeJacket46(st,0.5,0.08,-0.17,-0.1);ropeCoil46(st,0.9,0.02,0.2);paddle46(st,-0.2,-1.5,0.3,-0.68);
  st.add(vtube([[-1.36,0.23,0.3],[-1.6,0.26,0.25],[-1.85,0.3,0.12],[-2.0,0.42,0.04]],0.008,VM.blackP(),12));E2(st,0.02,0.035,0.02,VM.blackP(),-1.6,0.26,0.25,8);
  for(const z of [-0.6,0.6]){const t=vcyl(0.022,0.02,0.2,VM.chrome(),10);t.position.set(-1.9,0.45,z);t.rotation.z=0.5;st.add(t)}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});g.add(mergeStatic(st))}catch(e){console.error('boat46',e)}return g}}
{const _ms=makeSpeedboatMesh;makeSpeedboatMesh=function(col){const g=_ms(col);try{const st=new THREE.Group(),gel=BM.gel();
  bgNeedles46(g,'spd',0.62,0.2,new THREE.Vector3(-0.57,0.762,0),-0.6435);
  // rocker switches under the dials, a cassette stereo under the dash, compass on top, a grab handle and a glovebox for the passenger
  for(const z of [-0.28,-0.2,-0.12,0.12,0.2,0.28]){const s=rbox(0.022,0.012,0.03,0.004,VM.blackP(),-0.642,0.66,z);s.rotation.z=0.93;st.add(s);const l=rbox(0.004,0.004,0.008,0.001,vmat('ledG46',()=>new THREE.MeshStandardMaterial({color:0x40ff60,emissive:0x40ff60,emissiveIntensity:0.6})),-0.648,0.668,z+0.01);l.rotation.z=0.93;st.add(l)}
  {const hu=new THREE.Group();hu.position.set(-0.6,0.54,-0.38);hu.rotation.set(0,-Math.PI/2,0);hu.rotateX(0.62);st.add(hu);hu.add(rbox(0.18,0.05,0.06,0.006,VM.blackP(),0,0,-0.03));
    hu.add(new THREE.Mesh(new THREE.PlaneGeometry(0.17,0.045),vmat('stereo46',()=>new THREE.MeshStandardMaterial({map:vtex('stereo46',256,64,(x,w,h)=>{x.fillStyle='#0c0c0d';x.fillRect(0,0,w,h);x.fillStyle='#1a2a16';x.fillRect(84,10,96,24);x.fillStyle='#7cff6a';x.font='bold 16px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('FM 92.4',132,22);
      x.fillStyle='#202224';x.fillRect(84,40,96,14);x.fillStyle='#050505';x.fillRect(88,44,88,6);for(const cx of [36,220]){x.fillStyle='#2a2c30';x.beginPath();x.arc(cx,32,20,0,TAU);x.fill()}}),roughness:0.5,emissive:0x203020,emissiveIntensity:0.3}))))}
  {const c=E2(st,0.055,0.04,0.055,BM.screen(),-0.33,0.9,0,12);st.add(vcyl(0.06,0.065,0.03,VM.blackP(),14).translateX(-0.33).translateY(0.885))}
  st.add(vtube([[-0.47,0.88,0.42],[-0.5,0.95,0.48],[-0.5,0.95,0.62],[-0.47,0.88,0.68]],0.012,VM.chrome(),12));
  st.add(rbox(0.006,0.22,0.34,0.004,plastic45(0xdcdad2,0.4),-0.525,0.25,0.42));st.add(rbox(0.012,0.02,0.08,0.005,VM.chrome(),-0.53,0.34,0.42));
  // footrests, side pockets with a life jacket, a cool box, the ski pylon behind the bench
  for(const z of [-0.56,0,0.56]){const f=rbox(0.03,0.1,0.32,0.01,VM.alu(),-0.56,0.08,z);f.rotation.z=0.5;st.add(f)}
  for(const s of [-1,1]){st.add(rbox(0.62,0.18,0.04,0.012,BM.vinyl(0x2a2c30),-1.75,0.32,s*0.92));lifeJacket46(st,-1.75,0.36,s*0.88,0);}
  {const cb=rbox(0.42,0.3,0.3,0.03,plastic45(0xf2f0ea,0.4),-1.78,0.15,0.0);st.add(cb);st.add(rbox(0.43,0.04,0.31,0.015,plastic45(0x2a5ab0,0.4),-1.78,0.31,0.0));st.add(rbox(0.16,0.02,0.03,0.008,VM.chrome(),-1.78,0.34,0))}
  {st.add(vcyl(0.025,0.03,0.6,VM.chrome(),10).translateX(-2.72).translateY(0.95));const r=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.012,8,18),VM.chrome());r.position.set(-2.72,1.27,0);r.rotation.x=Math.PI/2;st.add(r)}
  ropeCoil46(st,1.3,0.75,0.25);extinguisher46(st,-0.48,0.2,-0.6);
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});g.add(mergeStatic(st))}catch(e){console.error('speedboat46',e)}return g}}
// the bowrider: live dials on its console and a few things aboard
{const _mf=makeFlamingo;makeFlamingo=function(){const g=_mf();try{bgNeedles46(g,'fl',0.36,0.16,new THREE.Vector3(0.12,0.69,0.47),-0.5);const st=new THREE.Group();
  lifeJacket46(st,-1.5,0.04,0.5,0.3);ropeCoil46(st,1.6,0.04,-0.15);extinguisher46(st,0.3,0.2,0.22);g.add(mergeStatic(st))}catch(e){console.error('flamingo46',e)}return g}}

// ================= v46 test run (Jonas): smoother frames =================
// reeds: the 170 m ring was re-sampled from scratch every 25 m (25 000 shore tests in one frame).
// The ring offsets are now sorted once and each cell's answer is kept, so a move only tests the new edge.
{const RC46=new Map();let RO46=null;const G=1.9,R=170,RB46=2500;
 updateReeds=function(){const CAP=5200;if(!REEDS){REEDS=new THREE.InstancedMesh(reedGeo(),M_TREE,CAP);REEDS.count=0;REEDS.castShadow=true;REEDS.receiveShadow=true;REEDS.frustumCulled=false;REEDS.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(CAP*3),3);scene.add(REEDS)}
  if(Math.hypot(P.x-reedsAt.x,P.y-reedsAt.y)<25)return;reedsAt={x:P.x,y:P.y};
  const n=Math.ceil(R/G);if(!RO46){const cells=[];for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d2=i*i+j*j;if(d2<=n*n)cells.push(d2*65536+(j+n)*256+(i+n))}cells.sort((a,b)=>a-b);RO46=new Int32Array(cells.length*2);cells.forEach((c,k)=>{RO46[k*2]=(c&255)-n;RO46[k*2+1]=((c>>8)&255)-n})}
  if(RC46.size>400000)RC46.clear();
  const cx=Math.round(P.x/G),cy=Math.round(P.y/G);let c=0,fresh=0,more=false;const q4=new THREE.Quaternion(),s3=new THREE.Vector3(),p3=new THREE.Vector3(),m4=new THREE.Matrix4(),col=new THREE.Color(),yA=new THREE.Vector3(0,1,0);
  for(let k=0;k<RO46.length&&c<CAP;k+=2){const gx=cx+RO46[k],gy=cy+RO46[k+1],key=(gx+40000)*80000+(gy+40000);let e=RC46.get(key);
    if(e===undefined){if(++fresh>RB46){more=true;continue}e=0;const r1=hash2(gx,gy,31),r2=hash2(gx,gy,32),r3=hash2(gx,gy,33);const x=(gx+r1)*G,y=(gy+r2)*G;
      ok:{const sd=shoreD(x,y);if(sd>1.0||sd<-16)break ok;const gh=groundAt(x,y);if(gh>0.3||gh<-1.6)break ok;
        const patch=nt(x*0.016+71,y*0.016+13);if(patch<0.34)break ok;let dens=sstep(0.34,0.5,patch)*(1-sstep(-11,-16,sd));
        if(x>120&&x<330&&y>-30&&y<140)break ok;const sh=sheltered(x,y);if(sh<2)break ok;if(sh<3)dens*=0.5;
        const [inx,iny]=shoreN(x,y);const lc=covAt(x+inx*(Math.max(0,-sd)+5),y+iny*(Math.max(0,-sd)+5));if(lc===C_PAVED||lc===C_WATER)break ok;if(lc===C_ROCK)dens*=0.3;if(r3>dens)break ok;
        if(onPier(x,y)||onPier(x+2.5,y)||onPier(x-2.5,y)||onPier(x,y+2.5)||onPier(x,y-2.5))break ok;
        e=[x,Math.max(gh,-0.45),y,r1,r2,r3]}
      RC46.set(key,e)}
    if(!e)continue;const [x,h,y,r1,r2,r3]=e;
    const s=0.75+r1*0.55;q4.setFromAxisAngle(yA,r2*TAU);s3.set(s*(1+r3*0.6),s*(0.85+r2*0.3),s*(1+r1*0.6));p3.set(x,h,y);m4.compose(p3,q4,s3);REEDS.setMatrixAt(c,m4);
    const k2=0.85+r3*0.3;col.setRGB(k2,k2*(0.95+r1*0.1),k2*0.9);REEDS.setColorAt(c,col);c++}
  REEDS.count=c;REEDS.instanceMatrix.needsUpdate=true;if(REEDS.instanceColor)REEDS.instanceColor.needsUpdate=true;
  // after a jump (start, ferry, respawn) the ring fills in over a few frames instead of one long stall
  if(more)reedsAt={x:1e9,y:1e9}}}

// car cabins: the v45 interior added about a hundred separate meshes per car (140 draw calls for one parked car).
// Everything in it that never moves is now merged by material; needles, the gear lever and the steering wheel stay separate.
function dynSet46(g){const S=new Set();const scan=(val,d)=>{if(!val||d>2||typeof val!=='object')return;if(val.isObject3D){S.add(val);return}if(val.isMaterial||val.isTexture||val.isVector3||val.isColor)return;if(Array.isArray(val)){for(const x of val)scan(x,d+1);return}for(const k in val)scan(val[k],d+1)};for(const k in g.userData)scan(g.userData[k],0);return S}
function mergeNew46(g,before,skip){g.updateMatrixWorld(true);const dyn=dynSet46(g);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();const T=[new THREE.Group(),new THREE.Group()],list=[];
  g.traverse(o=>{if(!o.isMesh||before.has(o)||o.isInstancedMesh||o.isSkinnedMesh||!o.visible||Array.isArray(o.material))return;for(let p=o;p&&p!==g;p=p.parent){if(dyn.has(p)||p===skip||!p.visible)return}list.push(o)});
  if(list.length<4)return 0;
  for(const o of list){const rel=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);o.parent.remove(o);o.matrixAutoUpdate=false;o.matrix.copy(rel);T[o.castShadow?0:1].add(o)}
  T.forEach((t,i)=>{if(!t.children.length)return;g.add(t);const m=mergeStatic(t);g.remove(t);if(i)m.traverse(q=>{if(q.isMesh)q.castShadow=false});m.userData.cab46=1;g.add(m)});
  return list.length}
// parked cars far away (or passed at speed) keep the simple first cabin; the detailed one is built when you come close and slow
const LOD46={near:30,slow:8,want(v){return !v||v===P.veh||(Math.hypot(v.x-P.x,v.y-P.y)<LOD46.near&&Math.abs(P.spd||0)<LOD46.slow)},
  ok(v){return v&&v.mesh&&v.lod46&&!v.burnt&&v.fuse==null&&!v.sunk&&!v.ridden},
  rebuild(v){scene.remove(v.mesh);v.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose()});v.mesh=vehMesh(v);scene.add(v.mesh);placeVeh(v)}};
{const _ci=carInterior45;carInterior45=function(g,model,v){if(!LOD46.want(v)){if(v)v.lod46=1;return}if(v)v.lod46=0;const before=new Set();g.traverse(o=>{if(o.isMesh)before.add(o)});const r=_ci.apply(this,arguments);try{mergeNew46(g,before)}catch(e){console.error('merge46',e)}return r}}
{const _bc=boxCabin46;boxCabin46=function(g,st){const before=new Set();g.traverse(o=>{if(o.isMesh)before.add(o)});const r=_bc.apply(this,arguments);try{mergeNew46(g,before,st)}catch(e){console.error('merge46p',e)}return r}}
// things built the first time they are needed cost a freeze mid-game: the Porsche shell (ray-cast details, seconds on a
// slow machine) and the painted fur of each animal and cat (40-110 ms each). Make them while the loading and start
// screens are up, one per frame; whatever is left when play starts is still made lazily as before.
const WARM46=[()=>makeBoxsterMesh(0x777777)];
try{for(const k of Object.keys(SPECIES))WARM46.push(()=>makeAnimalMesh(k));for(const C of CATC41)WARM46.push(()=>{coatMat41('cat:'+C.k,C.belly,C.coat,C.back,{pat:catStripes41(C,false),b0:C.tux?0.42:0.25});coatMat41('catH:'+C.k,C.belly,C.coat,C.back,{pat:catStripes41(C,true),b0:0.2});catEyeMat41(C)})}catch(e){console.error('warm46 list',e)}
{const _u=updateChunks;updateChunks=function(){const r=_u.apply(this,arguments);if(!S.playing&&WARM46.length){const f=WARM46.shift();try{f()}catch(e){console.error('warm46',e)}}return r}}
{const _uv=updateVehMeshes;updateVehMeshes=function(){const t0=performance.now();_uv.apply(this,arguments);if(performance.now()-t0>4)return;try{let best=null,bd=LOD46.near;if(Math.abs(P.spd||0)<LOD46.slow)for(const v of vNear(P.x,P.y,LOD46.near)){if(v.type!=='car'||!LOD46.ok(v))continue;const d=Math.hypot(v.x-P.x,v.y-P.y);if(d<bd){bd=d;best=v}}if(best)LOD46.rebuild(best)}catch(e){console.error('lod46',e)}}}
{const _up=update;update=function(dt){_up.apply(this,arguments);const v=P.veh;if(v&&v.type==='car'&&v.lod46&&v.mesh&&!v.burnt){try{const keep=v.ridden;v.ridden=false;LOD46.rebuild(v);v.ridden=keep}catch(e){console.error('lod46 own',e)}}}}

// ================= v47 (Jonas): a saved game for each player, autosave, and a new game =================
// Saves live in this browser's localStorage: a player list under 'lazyboy:players' and one save per player under
// 'lazyboy:save:<id>'. Each save holds the counters in S (money, cans, places...), how Lasse looks and what he owns,
// where he stands, the time of day, the discovered map, found places, picked cans, gnomes, berries and every vehicle
// that was moved, taken, burnt or sunk.
const SAVE47={key:'lazyboy:players',pre:'lazyboy:save:',L:null,cur:null,orig:null,land:null,prevVeh:{},t:0,landT:0,pending:null,started:false,warn:false,sel:null,confirmNew:0,confirmDel:null,adding:false};
const SKIP47=new Set(['playing','paused','map','ride','ff','crashCd','flung','flungV','flungRot','flungWall','flungAir','sauna','heaven','msg','msgT','toast','shot','golf','warnedFuel','lastTob','drunkT','drunkLv','alc','abducted','dance']);
function lsGet47(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet47(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
function lsDel47(k){try{localStorage.removeItem(k)}catch(e){}}
function plist47(){if(SAVE47.L)return SAVE47.L;let L=null;try{L=JSON.parse(lsGet47(SAVE47.key)||'null')}catch(e){}if(!L||!Array.isArray(L.players))L={players:[],last:null};SAVE47.L=L;return L}
function pstore47(){lsSet47(SAVE47.key,JSON.stringify(plist47()))}
function pget47(id){return plist47().players.find(p=>p.id===id)||null}
function b64e47(u){let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
function b64d47(t){const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
// run-length code: value byte, then the run as a 7-bit varint
function rle47(a){const out=[];let i=0;while(i<a.length){const v=a[i];let n=1;while(i+n<a.length&&a[i+n]===v&&n<0xffffff)n++;out.push(v);let m=n;do{const b=m&127;m>>>=7;out.push(m?b|128:b)}while(m);i+=n}return new Uint8Array(out)}
function unrle47(u,len){const a=new Uint8Array(len);let i=0,p=0;while(i<u.length&&p<len){const v=u[i++];let n=0,sh=0,b;do{b=u[i++];n|=(b&127)<<sh;sh+=7}while(b&128&&i<u.length);a.fill(v,p,Math.min(len,p+n));p+=n}return a}
function bits47(arr,f){const u=new Uint8Array(Math.ceil(arr.length/8));arr.forEach((c,i)=>{if(f(c))u[i>>3]|=1<<(i&7)});return b64e47(u)}
function unbits47(s,arr,f){const u=b64d47(s);arr.forEach((c,i)=>{if(u[i>>3]&(1<<(i&7)))f(c,i)})}
function plain47(v,d){if(v===null||typeof v==='number'||typeof v==='string'||typeof v==='boolean')return true;if(d>2)return false;
  if(v instanceof Set)return [...v].every(x=>plain47(x,d+1));if(Array.isArray(v))return v.every(x=>plain47(x,d+1));
  if(typeof v==='object'&&Object.getPrototypeOf(v)===Object.prototype)return Object.values(v).every(x=>plain47(x,d+1));return false}
// every vehicle gets a stable name from its model and where it was parked when the world was built
function vehKeys47(){if(SAVE47.orig)return;const O=SAVE47.orig=new Map();for(const v of VEH){let k=(v.model||v.type)+'@'+Math.round(v.x)+','+Math.round(v.y);while(O.has(k))k+='+';v.k47=k;O.set(k,{v,x:v.x,y:v.y,a:v.a,fuel:v.fuel,own:!!v.own,taken:!!v.taken})}}
const VTYPES47=new Set(['car','mc','moped','bike','skate']);
function vehRec47(v){const ride=v===P.veh,x=ride?P.x:v.x,y=ride?P.y:v.y,a=ride?P.a:v.a,h=ride?P.h:v.h;
  return {k:v.k47,x:+x.toFixed(2),y:+y.toFixed(2),a:+a.toFixed(3),h:h!=null?+(+h).toFixed(2):null,f:v.fuel!=null?+(+v.fuel).toFixed(2):null,o:v.own?1:0,t:v.taken?1:0,b:v.burnt?1:0,s:v.sunk?1:0,w:v.wreck?1:0,hp:v.hp!=null?+(+v.hp).toFixed(1):null}}
function where47(){const v=P.veh;
  if(!v&&!S.ride&&(P.mode==='foot'||P.mode==='swim'))return {x:P.x,y:P.y,h:P.h,a:P.a};
  if(v&&(VTYPES47.has(v.type)||v.kind2==='quad'||(v.type==='heli'&&typeof HELI!=='undefined'&&HELI.landed))){const x=P.x-Math.sin(P.a)*1.8,y=P.y+Math.cos(P.a)*1.8;return {x,y,h:surfAt(x,y,P.h+1),a:P.a}}
  if(v&&v.type==='boat'&&typeof exitSpot==='function'){const sp=exitSpot();if(sp)return {x:sp[0],y:sp[1],h:surfAt(sp[0],sp[1],P.h+1),a:P.a}}
  return SAVE47.land||null}
function snapshot47(){vehKeys47();const s={v:47,t:Date.now(),S:{},pos:where47()};
  for(const k of Object.keys(S)){if(SKIP47.has(k))continue;const val=S[k];if(!plain47(val,0))continue;s.S[k]=val instanceof Set?{__set:[...val]}:val}
  if(DISC){s.disc={w:DW,h:DH,d:b64e47(rle47(DISC))}}
  s.places=[];PLACES.forEach((p,i)=>{if(p.found)s.places.push(i)});
  s.cans={n:CANS.length,b:bits47(CANS,c=>c.got)};
  if(typeof EGG!=='undefined'){s.gnomes=[];EGG.gnomes.forEach((G,i)=>{if(G.got)s.gnomes.push(i)});s.eggFound=EGG.found}
  if(typeof BER_PICKED!=='undefined'){s.berries=[...BER_PICKED];s.berEaten=BER_EATEN}
  const vs=[],now={};for(const v of VEH){if(!v.k47)continue;const o=SAVE47.orig.get(v.k47);
    // a helicopter in the air keeps the last place it stood
    if(v===P.veh&&v.type==='heli'&&typeof HELI!=='undefined'&&!HELI.landed){if(SAVE47.prevVeh[v.k47]){vs.push(SAVE47.prevVeh[v.k47]);now[v.k47]=SAVE47.prevVeh[v.k47]}continue}
    const r=vehRec47(v);const moved=Math.hypot(r.x-o.x,r.y-o.y)>0.6||Math.abs(angDiff(r.a,o.a))>0.08;
    if(moved||r.f!==(o.fuel!=null?+(+o.fuel).toFixed(2):null)||!!r.o!==o.own||!!r.t!==o.taken||r.b||r.s||r.w||r.hp!=null){vs.push(r);now[v.k47]=r}}
  SAVE47.prevVeh=now;s.veh=vs;return s}
function summary47(){return {found:S.found,of:PLACES.length,money:Math.round(S.money),cans:S.recycled||0,day:S.day||0}}
function saveNow47(why){const id=SAVE47.cur;if(!id||!S.playing||S.heaven)return false;let s;try{s=snapshot47()}catch(e){console.error('save47',e);return false}
  const ok=lsSet47(SAVE47.pre+id,JSON.stringify(s));const p=pget47(id);if(p){p.last=Date.now();p.sum=summary47();plist47().last=id;pstore47()}
  if(!ok&&!SAVE47.warn){SAVE47.warn=true;toast(tr('Kunde inte spara','Could not save'),tr('Webbläsaren tillåter inte att spelet sparas här (privat läge eller fullt lagringsutrymme).','This browser will not let the game save here (private mode or storage full).'),'#ff4a3a')}
  return ok}
function readSave47(id){try{return JSON.parse(lsGet47(SAVE47.pre+id)||'null')}catch(e){return null}}
function applySave47(s){vehKeys47();
  for(const [k,val] of Object.entries(s.S||{})){if(SKIP47.has(k))continue;S[k]=val&&val.__set?new Set(val.__set):val}
  if(s.disc&&DISC&&s.disc.w===DW&&s.disc.h===DH){try{DISC.set(unrle47(b64d47(s.disc.d),DW*DH));fogDirty=true}catch(e){console.error('disc47',e)}}
  for(const i of s.places||[])if(PLACES[i])PLACES[i].found=true;S.found=PLACES.filter(q=>q.found).length;
  if(s.cans&&s.cans.n===CANS.length)unbits47(s.cans.b,CANS,c=>{c.got=true});
  if(typeof EGG!=='undefined'&&s.gnomes){for(const i of s.gnomes){const G=EGG.gnomes[i];if(G){G.got=true;if(G.m)G.m.visible=false}}if(s.eggFound!=null)EGG.found=s.eggFound}
  if(typeof BER_PICKED!=='undefined'&&s.berries){for(const b of s.berries)BER_PICKED.add(b);if(s.berEaten!=null)BER_EATEN=s.berEaten;try{updateBerries(true)}catch(e){}}
  const by=new Map();for(const v of VEH)if(v.k47)by.set(v.k47,v);const prev={};
  for(const r of s.veh||[]){const v=by.get(r.k);if(!v)continue;prev[r.k]=r;vRemove(v);v.x=r.x;v.y=r.y;v.a=r.a;if(r.h!=null)v.h=r.h;if(r.f!=null)v.fuel=r.f;v.own=!!r.o;v.taken=!!r.t;if(r.b)v.burnt=true;if(r.s)v.sunk=true;if(r.w)v.wreck=true;if(r.hp!=null)v.hp=r.hp;vAdd(v);
    if(v.mesh){scene.remove(v.mesh);v.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose()});v.mesh=null}}
  SAVE47.prevVeh=prev;
  for(const f of ['applyLook','applyOutfit','applyHat','applyGlasses','applyWear'])try{if(typeof window[f]==='function')window[f]()}catch(e){console.error('look47 '+f,e)}
  try{applyTime()}catch(e){}
  const p=s.pos;if(p&&isFinite(p.x)&&isFinite(p.y)){P.veh=null;P.mode='foot';P.spd=0;P.x=p.x;P.y=p.y;P.a=p.a||0;P.h=surfAt(p.x,p.y,(p.h||0)+0.6);SAVE47.land={x:P.x,y:P.y,h:P.h,a:P.a}}
  camInit=false;if(typeof CAM!=='undefined')CAM.lim=null}
// ---- starting: a fresh game runs the old Play button; a saved one is loaded, the world is built round the saved spot, then play starts
function begin47(){initAudio();if(AC&&AC.state==='suspended')AC.resume();
  $('#start').hidden=true;$('#hud').hidden=false;if(isTouch)$('#touch').hidden=false;S.playing=true;CAM.yawOff=0;resize();setStation(0);SAVE47.started=true;
  const p=pget47(SAVE47.cur);toast(tr('Välkommen tillbaka','Welcome back')+(p?', '+p.name:''),tr(`${S.found} av ${PLACES.length} platser upptäckta, ${fmtKr(S.money)} i fickan. Spelet sparas av sig självt.`,`${S.found} of ${PLACES.length} places found, ${fmtKr(S.money)} in your pocket. The game saves itself.`),'#ffe81a')}
function newPlayer47(name){const L=plist47();const id='p'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36);const n=(name||'').trim().slice(0,18)||tr('Spelare ','Player ')+(L.players.length+1);
  L.players.push({id,name:n,created:Date.now(),last:null,sum:null});L.last=id;pstore47();return id}
function play47(fresh){if(!worldReady||SAVE47.started||SAVE47.pending)return;const L=plist47();
  if(SAVE47.adding||!L.players.length){const inp=document.getElementById('pl47name');SAVE47.sel=newPlayer47(inp?inp.value:'');SAVE47.adding=false;fresh=true}
  if(!SAVE47.sel)SAVE47.sel=L.last&&pget47(L.last)?L.last:(L.players[0]&&L.players[0].id);
  SAVE47.cur=SAVE47.sel;L.last=SAVE47.cur;pstore47();vehKeys47();
  const s=fresh?null:readSave47(SAVE47.cur);
  if(fresh){lsDel47(SAVE47.pre+SAVE47.cur);const p=pget47(SAVE47.cur);if(p){p.sum=null;p.last=Date.now();pstore47()}SAVE47.go();SAVE47.started=true;setTimeout(()=>saveNow47('start'),1500);return}
  if(!s){SAVE47.go();SAVE47.started=true;setTimeout(()=>saveNow47('start'),1500);return}
  const x0=P.x,y0=P.y;applySave47(s);
  if(Math.hypot(P.x-x0,P.y-y0)>120){SAVE47.pending=true;worldReady=false;$('#go').disabled=true;render47()}else begin47()}
// the world builder flips worldReady back on when the tiles round the saved spot are done
{const _lm=updateLoadMsg;updateLoadMsg=function(){_lm.apply(this,arguments);if(SAVE47.pending&&!worldReady){const lm=$('#loadmsg');if(lm)lm.textContent=tr(`Hittar tillbaka dit du var … ${pendingN} kvar`,`Finding your way back … ${pendingN} left`)}
  if(!SAVE47.go&&$('#go')&&$('#go').onclick){SAVE47.go=$('#go').onclick;$('#go').onclick=()=>play47(false)}}}
{const _u=updateChunks;updateChunks=function(){const r=_u.apply(this,arguments);if(SAVE47.pending&&worldReady&&pendingN===0){SAVE47.pending=false;begin47()}return r}}
// ---- autosave: every 20 s of play, when the page is hidden or closed, and from the pause menu
{const _up=update;update=function(dt){_up.apply(this,arguments);if(!SAVE47.cur||!S.playing)return;
  if((SAVE47.landT+=dt)>0.5){SAVE47.landT=0;if(!P.veh&&!S.ride&&P.mode==='foot'&&groundAt(P.x,P.y)>0.15)SAVE47.land={x:P.x,y:P.y,h:P.h,a:P.a}}
  if((SAVE47.t+=dt)>20){SAVE47.t=0;saveNow47('auto')}}}
addEventListener('pagehide',()=>saveNow47('hide'));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveNow47('hide')});
// ---- the pause menu (P): carry on, save now, or go back to the start screen to switch player or start over
{const _tp=togglePause;togglePause=function(){if(!S.playing||S.heaven||!SAVE47.cur)return _tp.apply(this,arguments);S.paused=!S.paused;if(AC){S.paused?AC.suspend():AC.resume()}if(S.paused)pauseMenu47();else if(menuOpen&&menuOpen.pause47)closeMenu()}}
function pauseMenu47(){const p=pget47(SAVE47.cur);const when=p&&p.last?new Date(p.last).toLocaleTimeString(LANG==='sv'?'sv-SE':'en-GB',{hour:'2-digit',minute:'2-digit'}):'';
  openMenu({page:'LAZY-TEXT 100',title:tr('PAUS','PAUSED'),pause47:true,lines:[p?tr(`Spelare: ${p.name}`,`Player: ${p.name}`):'',when?{t:tr(`Senast sparat ${when}. Spelet sparas av sig självt var 20:e sekund.`,`Last saved ${when}. The game saves itself every 20 seconds.`),sub:true}:''].filter(Boolean),
    opts:[{t:tr('Fortsätt spela','Carry on playing'),f:()=>{closeMenu()}},
      {t:tr('Spara nu','Save now'),f:()=>{const ok=saveNow47('menu');closeMenu();toast(ok?tr('Sparat','Saved'):tr('Kunde inte spara','Could not save'),ok?tr('Allt är sparat.','Everything is saved.'):'',ok?'#5cff5c':'#ff4a3a')}},
      {t:tr('Spara och gå till startskärmen (byt spelare eller börja om)','Save and go to the start screen (switch player or start over)'),f:()=>{saveNow47('menu');SAVE47.cur=null;closeMenu();location.reload()}}]})}
{const _cm=closeMenu;closeMenu=function(){const was=menuOpen&&menuOpen.pause47;_cm.apply(this,arguments);if(was&&S.paused)togglePause47()}}
function togglePause47(){S.paused=false;if(AC)AC.resume()}
// ---- the player picker on the start card
function ago47(t){if(!t)return '';const d=new Date(t);return d.toLocaleDateString(LANG==='sv'?'sv-SE':'en-GB',{day:'numeric',month:'short'})+' '+d.toLocaleTimeString(LANG==='sv'?'sv-SE':'en-GB',{hour:'2-digit',minute:'2-digit'})}
function render47(){const box=document.getElementById('pl47');if(!box)return;const L=plist47();
  if(!SAVE47.sel||!pget47(SAVE47.sel))SAVE47.sel=L.last&&pget47(L.last)?L.last:(L.players[0]?L.players[0].id:null);
  box.innerHTML='';const head=document.createElement('div');head.className='row2';const lab=document.createElement('span');lab.style.color='var(--tt-cyan)';lab.textContent=tr('Vem spelar?','Who is playing?');head.appendChild(lab);box.appendChild(head);
  const adding=SAVE47.adding||!L.players.length;
  for(const p of L.players){const b=document.createElement('button');b.className='btn alt pl47'+(p.id===SAVE47.sel&&!adding?' on':'');b.textContent=p.name;b.onclick=()=>{SAVE47.sel=p.id;SAVE47.adding=false;SAVE47.confirmNew=0;SAVE47.confirmDel=null;render47()};head.appendChild(b)}
  if(L.players.length){const add=document.createElement('button');add.className='btn alt'+(adding?' on':'');add.textContent=tr('+ Ny spelare','+ New player');add.onclick=()=>{SAVE47.adding=true;SAVE47.confirmNew=0;render47();const i=document.getElementById('pl47name');if(i)i.focus()};head.appendChild(add)}
  const info=document.createElement('p');info.id='pl47info';info.style.cssText='color:#bbb;font-size:18px;margin:4px 12px';
  if(adding){const row=document.createElement('div');row.className='row2';const inp=document.createElement('input');inp.id='pl47name';inp.maxLength=18;inp.placeholder=tr('Ditt namn','Your name');inp.autocomplete='off';
    inp.style.cssText='font:inherit;font-size:24px;padding:3px 8px;background:#000;color:var(--tt-yellow);border:2px solid var(--tt-cyan);width:min(300px,60vw);user-select:text;-webkit-user-select:text';
    inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')play47(true)};inp.onkeyup=e=>e.stopPropagation();row.appendChild(inp);box.appendChild(row);
    info.textContent=tr('Skriv ditt namn. Varje spelare får ett eget sparat spel i den här webbläsaren.','Type your name. Each player gets their own saved game in this browser.')}
  else{const p=pget47(SAVE47.sel),s=p&&p.sum;info.textContent=s?tr(`${p.name}: ${s.found} av ${s.of} platser, ${fmtKr(s.money)}, ${s.cans} burkar pantade · senast ${ago47(p.last)}`,`${p.name}: ${s.found} of ${s.of} places, ${fmtKr(s.money)}, ${s.cans} cans returned · last played ${ago47(p.last)}`):tr(`${p?p.name:''} har inget sparat spel än.`,`${p?p.name:''} has no saved game yet.`)}
  box.appendChild(info);
  const go=$('#go'),nb=document.getElementById('pl47new'),del=document.getElementById('pl47del');const p=!adding&&pget47(SAVE47.sel),has=!!(p&&readSave47Meta47(p.id));
  if(go){go.textContent=SAVE47.pending?tr('Laddar …','Loading …'):has?tr('Fortsätt','Continue'):tr('Spela!','Play!')}
  if(nb){nb.hidden=!has||SAVE47.pending;nb.textContent=SAVE47.confirmNew?tr(`Säker? Klicka igen så raderas ${p.name}s sparade spel`,`Sure? Click again to erase ${p.name}'s save`):tr('Nytt spel','New game')}
  if(del){del.hidden=adding||!p||SAVE47.pending;del.textContent=SAVE47.confirmDel===SAVE47.sel?tr(`Ta bort ${p&&p.name}? Klicka igen`,`Remove ${p&&p.name}? Click again`):tr('Ta bort spelare','Remove player')}}
function readSave47Meta47(id){return lsGet47(SAVE47.pre+id)!=null}
{const go=document.getElementById('go');if(go&&go.parentNode){const card=go.parentNode;const box=document.createElement('div');box.id='pl47';card.parentNode.insertBefore(box,card);
  go.removeAttribute('data-sv');go.removeAttribute('data-en');
  const nb=document.createElement('button');nb.id='pl47new';nb.className='btn alt';nb.hidden=true;nb.onclick=()=>{if(!worldReady)return;if(SAVE47.confirmNew){SAVE47.confirmNew=0;play47(true)}else{SAVE47.confirmNew=1;SAVE47.confirmDel=null;render47()}};go.after(nb);
  const del=document.createElement('button');del.id='pl47del';del.className='btn alt';del.style.cssText='font-size:18px;padding:2px 10px;color:#aaa';del.hidden=true;
  del.onclick=()=>{const id=SAVE47.sel;if(!id)return;if(SAVE47.confirmDel===id){const L=plist47();L.players=L.players.filter(p=>p.id!==id);if(L.last===id)L.last=null;lsDel47(SAVE47.pre+id);pstore47();SAVE47.sel=null;SAVE47.confirmDel=null;render47()}else{SAVE47.confirmDel=id;SAVE47.confirmNew=0;render47()}};
  nb.after(del);render47()}}
{const _al=applyLang;applyLang=function(){_al.apply(this,arguments);try{render47()}catch(e){}}}

// ================= v48 (Jonas: add the ideas list) goals and progress =================
// A journal (J), a first-hour trail of soft goals, milestones with a chime, a credits roll in heaven,
// collectibles from the era hidden by sheds, bunkers and boathouses, a shelf at home and a driveway for
// vehicles you have driven, and a minimap glow when nothing new has turned up for ten minutes.
// Everything kept between sessions lives in S (S.st48, S.trail48, S.col48 ...) so the v47 saves carry it.
const J48={land:null,comp:null,isl:[],landN:0,row:0,done:false,lastPct:-1,chk:0,glowT:0,lastMoney:null,lastPant:0,lastVeh:null,catching:false,pick:[],near:0,pctT:0,pct:0};
function st48(){if(!S.st48)S.st48={earned:0,fish:0,big:0,bigSp:'',walked:0,drove:0,sailed:0,flown:0,top:{},played:0};if(!S.st48.top)S.st48.top={};return S.st48}
function ms48(){if(!Array.isArray(S.ms48))S.ms48=[];return S.ms48}
function col48(){if(!Array.isArray(S.col48))S.col48=[];return S.col48}
function chime48(big){if(!AC)return;const t=AC.currentTime;(big?[0,4,7,12,16]:[0,7,12]).forEach((n,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=440*Math.pow(2,(64+n-69)/12);g.gain.setValueAtTime(0.0001,t+i*0.11);g.gain.exponentialRampToValueAtTime(big?0.07:0.05,t+i*0.11+0.03);g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.11+1.6);o.connect(g);g.connect(master);o.start(t+i*0.11);o.stop(t+i*0.11+1.7)})}
function newFind48(){S.since48=0}
// ---- land mask and islands, built a few rows per frame while the world loads
function landStep48(rows){if(J48.done||!DISC||!HG)return;if(!J48.land){J48.land=new Uint8Array(DW*DH)}const L=J48.land;
  const j1=Math.min(DH,J48.row+rows);for(let j=J48.row;j<j1;j++){const y=REG.y0+(j+0.5)*10;for(let i=0;i<DW;i++){if(groundAt(REG.x0+(i+0.5)*10,y)>0.12){L[j*DW+i]=1;J48.landN++}}}J48.row=j1;
  if(J48.row>=DH)islands48()}
function islands48(){const L=J48.land,N=DW*DH,C=new Int32Array(N),Q=new Int32Array(N);let id=0;const isl=[];
  for(let s=0;s<N;s++){if(!L[s]||C[s])continue;id++;let qh=0,qt=0;Q[qt++]=s;C[s]=id;let sx=0,sy=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    while(qh<qt){const k=Q[qh++];const i=k%DW,j=(k/DW)|0;sx+=i;sy+=j;if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j;
      if(i>0&&L[k-1]&&!C[k-1]){C[k-1]=id;Q[qt++]=k-1}if(i<DW-1&&L[k+1]&&!C[k+1]){C[k+1]=id;Q[qt++]=k+1}if(j>0&&L[k-DW]&&!C[k-DW]){C[k-DW]=id;Q[qt++]=k-DW}if(j<DH-1&&L[k+DW]&&!C[k+DW]){C[k+DW]=id;Q[qt++]=k+DW}}
    if(qt>=120)isl.push({id,n:qt,cells:Q.slice(0,qt),cx:REG.x0+(sx/qt+0.5)*10,cy:REG.y0+(sy/qt+0.5)*10,x0:REG.x0+x0*10,y0:REG.y0+y0*10,x1:REG.x0+(x1+1)*10,y1:REG.y0+(y1+1)*10,seen:0,name:null})}
  // the biggest pieces reach the map edge (mainland); they count for the map percentage but not as islands to finish
  for(const I of isl){I.edge=I.x0<=REG.x0+10||I.y0<=REG.y0+10||I.x1>=REG.x1-10||I.y1>=REG.y1-10||I.n>60000}
  // the map percentage counts the archipelago, not the mainland that runs off the map
  J48.landN=0;for(const I of isl){if(I.edge){for(const k of I.cells)L[k]=2}}for(let k=0;k<N;k++)if(L[k]===1)J48.landN++;
  const cellOf=(x,y)=>{const i=Math.floor((x-REG.x0)/10),j=Math.floor((y-REG.y0)/10);return i>=0&&j>=0&&i<DW&&j<DH?j*DW+i:-1};
  for(const p of PLACES){let k=cellOf(p.x,p.y);let c=k>=0?C[k]:0;if(!c){// a label just off the shore: look round it
      for(let r=1;r<=6&&!c;r++)for(let a=0;a<8&&!c;a++){const kk=cellOf(p.x+Math.cos(a*TAU/8)*r*10,p.y+Math.sin(a*TAU/8)*r*10);if(kk>=0&&C[kk])c=C[kk]}}
    const I=isl.find(q=>q.id===c);if(I&&(!I.name||p.type==='island'&&I.ntype!=='island')){I.name=p.name;I.ntype=p.type}}
  J48.comp=C;J48.isl=isl.filter(I=>!I.edge&&I.n>=150);for(const I of J48.isl)if(!I.name)I.near=nearPlace48(I.cx,I.cy);J48.done=true}
function landPct48(){if(!J48.done||!J48.landN)return null;const L=J48.land;let n=0;for(let k=0;k<L.length;k++)if(L[k]===1&&DISC[k]>120)n++;return n/J48.landN*100}
{const _u=updateChunks;updateChunks=function(){const r=_u.apply(this,arguments);if(!S.playing&&dataReady&&DISC)try{landStep48(60)}catch(e){console.error('land48',e);J48.done=true}return r}}
// ---- collectibles: mixtapes, postcards, comic books and trading cards
const COLK48={tape:{sv:'Blandband',en:'Mixtape',col:0xff5ad0},card:{sv:'Vykort',en:'Postcard',col:0x7ad0ff},comic:{sv:'Serietidning',en:'Comic book',col:0xffd23a},trade:{sv:'Samlarkort',en:'Trading card',col:0x6aff7a}};
const TAPES48=[['Sommar -94, sida A','Summer 94, side A'],['Färjelåtar','Ferry songs'],['Pappas dansband','Dad\'s dance band tape'],['Nattkörning','Night drive'],['Radioinspelningar från Rindö','Radio rips from Rindö'],['Midsommarmix','Midsummer mix'],['Regnig juli','Rainy July'],['Skärgård i C-dur','Skerries in C major'],['Tryckare','Slow dances'],['Topp 20, våren -94','Top 20, spring 94'],['Mormors psalmer','Grandma\'s hymns'],['Mopeder och regn','Mopeds and rain']];
const COMICS48=[['Kapten Strömming nr 12','Captain Herring #12'],['Älgpatrullen nr 3','The Moose Patrol #3'],['Rymdmåsen nr 7','Space Gull #7'],['Fyrvaktarens hemlighet','The Lighthouse Keeper\'s Secret'],['Skräck i skären nr 1','Terror in the Skerries #1'],['Färjekaparna','The Ferry Hijackers'],['Superpensionären nr 22','Super Pensioner #22'],['Ensam ö, specialnummer','Lonely Island Special'],['Robotfri zon nr 5','Robot-Free Zone #5'],['Sommarlovet som försvann','The Lost Summer Holiday']];
const TRADE48=[['Målvakten, landslaget -94','The goalkeeper, 94 national squad'],['Mittbacken, landslaget -94','The centre back, 94 national squad'],['Yttern med pannband','The winger with the headband'],['Kaptenen','The captain'],['Ishockey: tre kronor-backen','Ice hockey: the defenceman'],['Ishockey: målvakten','Ice hockey: the netminder'],['Rallyföraren i Volvo','The rally driver'],['Bandyspelaren från Västerås','The bandy player'],['Skidkungen','The ski king'],['Tennisdrottningen','The tennis queen'],['Hjälten från Pasadena','The hero of Pasadena'],['Glanskort: landslagslogga','Shiny card: the team crest']];
const COL48=[];
function colName48(c){const T=c.k==='tape'?TAPES48:c.k==='comic'?COMICS48:c.k==='trade'?TRADE48:null;if(T)return tr(T[c.n][0],T[c.n][1]);return tr('Hälsningar från ','Greetings from ')+c.place}
function spot48(cx,cy,R){for(let k=0;k<12;k++){const a=k/12*TAU;for(const rr of [R,R+1.2,R+2.4]){const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;if(groundAt(x,y)>0.25&&!buildingAt(x,y,0.7)&&!onPier(x,y))return [x,y]}}return null}
function pickSpread48(cands,n,seed,minD){const r=mulberry32(seed);const a=cands.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  const out=[];for(const c of a){if(out.length>=n)break;if(out.some(o=>Math.hypot(o[0]-c[0],o[1]-c[1])<minD))continue;out.push(c)}return out}
function nearPlace48(x,y){let b=null,bd=1e9;for(const p of PLACES){const d=Math.hypot(p.x-x,p.y-y)*(p.type==='island'?0.7:1);if(d<bd){bd=d;b=p}}return b?b.name:'Vaxholm'}
function buildCol48(){if(COL48.length)return;
  const sheds=[];for(const b of BLD){if(!b||!(b.area>5&&b.area<22)||!b.pts)continue;const R=Math.sqrt(b.area)*0.75+0.9;const s=spot48(b.cx,b.cy,R);if(s)sheds.push(s)}
  const bh=[];if(typeof SHORE_BOATHOUSES!=='undefined')for(const b of SHORE_BOATHOUSES){const s=spot48(b.x,b.y,3.4);if(s)bh.push(s)}
  const bunk=[];if(typeof BUNKS41!=='undefined')for(const B of BUNKS41){const s=spot48(B.cx||B.x,B.cy||B.y,4.5);if(s)bunk.push(s)}
  const views=[];for(const p of PIERS||[]){const x=p.x!=null?p.x:(p.pts?p.pts[0]:null),y=p.y!=null?p.y:(p.pts?p.pts[1]:null);if(x==null)continue;const s=spot48(x,y,6);if(s)views.push(s)}
  for(const p of PLACES){const s=spot48(p.x,p.y,4);if(s)views.push(s)}
  const add=(k,list,n,seed,minD)=>{pickSpread48(list,n,seed,minD).forEach((s,i)=>{const c={k,n:i,x:s[0],y:s[1],id:k+i};if(k==='card')c.place=nearPlace48(s[0],s[1]);COL48.push(c)})};
  add('tape',bh.length>=12?bh:bh.concat(sheds),12,4801,350);
  add('card',views,12,4802,500);
  add('comic',bunk.concat(sheds),10,4803,450);
  add('trade',sheds.concat(bunk),12,4804,450)}
function colMesh48(c){const g=new THREE.Group();const K=COLK48[c.k];const m=new THREE.MeshStandardMaterial({color:K.col,emissive:K.col,emissiveIntensity:0.55,roughness:0.5});
  let b;if(c.k==='tape'){b=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.07,0.017),m);const w=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.025,0.019),new THREE.MeshBasicMaterial({color:0x111111}));b.add(w)}
  else if(c.k==='card')b=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.1,0.004),m);
  else if(c.k==='comic')b=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.26,0.01),m);
  else b=new THREE.Mesh(new THREE.BoxGeometry(0.064,0.089,0.004),m);
  b.scale.setScalar(2.2);g.add(b);g.userData.item=b;
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.35,3.2,10,1,true),new THREE.MeshBasicMaterial({color:K.col,transparent:true,opacity:0.16,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=1.2;g.add(beam);
  const ring=new THREE.Mesh(new THREE.RingGeometry(0.35,0.5,24),new THREE.MeshBasicMaterial({color:K.col,transparent:true,opacity:0.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=-0.55;g.add(ring);
  return g}
function updateCol48(dt){if(!COL48.length)return;const have=new Set(col48());const t=performance.now()/1000;
  for(const c of COL48){const d=Math.hypot(c.x-P.x,c.y-P.y);const got=have.has(c.id);
    if(!got&&d<140){if(!c.m){c.m=colMesh48(c);c.h=surfAt(c.x,c.y,groundAt(c.x,c.y)+0.5);c.m.position.set(c.x,c.h+0.75,c.y);scene.add(c.m)}c.m.visible=true;c.m.userData.item.rotation.y=t*1.6;c.m.position.y=c.h+0.75+Math.sin(t*2+c.n)*0.06;
      if(d<1.9&&!S.ride&&P.mode!=='heli'&&P.mode!=='boat'&&Math.abs(P.h-c.h)<2.5)getCol48(c)}
    else if(c.m){scene.remove(c.m);c.m.traverse(o=>{if(o.geometry)o.geometry.dispose()});c.m=null}}}
function colCount48(k){const have=new Set(col48());return COL48.filter(c=>c.k===k&&have.has(c.id)).length}
function getCol48(c){const L=col48();if(L.includes(c.id))return;L.push(c.id);newFind48();chime48(false);
  const K=COLK48[c.k],n=colCount48(c.k),of=COL48.filter(q=>q.k===c.k).length;
  const more=c.k==='tape'?tr(' Spela den i en bil med kassettspelare.',' Play it in a car with a tape deck.'):c.k==='card'?tr(' Den hamnar på kylskåpet hemma.',' It goes on the fridge at home.'):tr(' Den hamnar på hyllan hemma.',' It goes on the shelf at home.');
  toast(tr(K.sv,K.en)+` ${n}/${of}`,colName48(c)+'.'+more,'#'+K.col.toString(16).padStart(6,'0'));
  if(n===of)milestone48('col:'+c.k,tr(`Alla ${K.sv.toLowerCase()} hittade`,`Every ${K.en.toLowerCase()} found`),tr('Samlingen är komplett. Titta på den hemma.','The collection is complete. Have a look at home.'))}
// ---- milestones
function milestone48(id,title,body){const M=ms48();if(M.includes(id))return false;M.push(id);chime48(true);toast(title,body||'','#ffb347');return true}
function checkMs48(){const st=st48();
  for(const n of [5,10,20,30,40,50])if(S.found>=n)milestone48('pl'+n,tr(`${n} platser upptäckta`,`${n} places found`),tr(`${PLACES.length-S.found} kvar till slutet.`,`${PLACES.length-S.found} to go before the end.`));
  for(const n of [50,100,250,500,1000])if((S.recycled|0)>=n)milestone48('can'+n,tr(`${n} burkar pantade`,`${n} cans returned`),tr('Pantautomaterna känner igen dig nu.','The can machines know you by now.'));
  for(const n of [1,10,25])if(st.fish>=n)milestone48('fish'+n,n===1?tr('Din första fisk','Your first fish'):tr(`${n} fiskar fångade`,`${n} fish caught`),'');
  for(const n of [1000,5000])if(st.earned>=n)milestone48('kr'+n,tr(`${n} kr intjänat`,`${n} kr earned`),'');
  const pct=J48.pct;for(const n of [2,5,10,25,50])if(pct>=n)milestone48('map'+n,tr(`${n} % av kartan utforskad`,`${n}% of the map explored`),tr('Kartan (M) fylls på.','The map (M) is filling in.'));
  // islands: explored when nine tenths of their land has been seen
  for(const I of J48.isl){if(I.ok)continue;if(Math.max(Math.abs(P.x-I.cx)-(I.x1-I.x0)/2,Math.abs(P.y-I.cy)-(I.y1-I.y0)/2)>500)continue;let n=0;const C=I.cells;for(let k=0;k<C.length;k++)if(DISC[C[k]]>120)n++;I.seen=n;
    if(n/I.n>=0.9){I.ok=true;const nm=I.name||tr(`holmen vid ${I.near}`,`the islet off ${I.near}`);if(milestone48('isl'+I.id,tr(`Hela ${nm} utforskad`,`All of ${nm} explored`),tr('Varenda stig och strand på ön.','Every path and shore on the island.')))newFind48()}}}
// ---- the first-hour trail: soft goals with a marker on the map
const TRAIL48=[
  {t:()=>tr('Plocka fem burkar längs vägarna','Pick up five cans along the roads'),done:()=>(S.pant|0)+(S.recycled|0)>=5,to:()=>{let b=null,bd=1e9;for(const c of CANS){if(c.got)continue;const d=Math.hypot(c.x-P.x,c.y-P.y);if(d<bd){bd=d;b=c}}return b}},
  {t:()=>tr('Panta burkarna på ICA eller Coop','Return the cans at ICA or Coop'),done:()=>(S.recycled|0)>0,to:()=>{let b=null,bd=1e9;for(const p of POIS){if(p.kind!=='super')continue;const d=Math.hypot(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b=p}}return b}},
  {t:()=>tr('Ta en båt från en brygga','Take a boat from a jetty'),done:()=>!!(P.veh&&P.veh.type==='boat'),to:()=>{let b=null,bd=1e9;for(const v of VEH){if(v.type!=='boat'||v.sunk||v.burnt)continue;const d=Math.hypot(v.x-P.x,v.y-P.y);if(d<bd){bd=d;b=v}}return b}},
  {t:()=>tr('Åk med den gula vägfärjan','Ride the yellow road ferry'),done:()=>!!ferryDeckAt(P.x,P.y),to:()=>{let b=null,bd=1e9;for(const F of FERRIES){const d=Math.hypot(F.x-P.x,F.y-P.y);if(d<bd){bd=d;b=F}}return b}}];
function trailInit48(){if(S.trail48!=null)return;let s=0;while(s<TRAIL48.length&&TRAIL48[s].done())s++;S.trail48=s;if(S.hints48==null)S.hints48=true}
function trailTarget48(){if(!S.hints48||S.trail48==null||S.trail48>=TRAIL48.length)return null;try{return TRAIL48[S.trail48].to()}catch(e){return null}}
function updateTrail48(){const el=J48.el;if(!el)return;trailInit48();
  if(S.trail48<TRAIL48.length&&TRAIL48[S.trail48].done()){S.trail48++;chime48(false);if(S.trail48>=TRAIL48.length)toast(tr('Du hittar runt nu','You know your way around now'),tr('Resten är ditt. J öppnar dagboken med allt du har gjort och hittat.','The rest is yours. J opens your journal with everything you have done and found.'),'#ffe81a')}
  const on=S.hints48&&S.trail48<TRAIL48.length&&!S.heaven&&!S.map;el.hidden=!on;if(!on)return;
  const T=trailTarget48();let d='';if(T){const m=Math.hypot(T.x-P.x,T.y-P.y);d=m>1000?` · ${(m/1000).toFixed(1).replace('.',LANG==='sv'?',':'.')} km`:` · ${Math.round(m/10)*10} m`}
  el.textContent=tr('Mål: ','Goal: ')+TRAIL48[S.trail48].t()+d}
// ---- the journal (J)
function bar48(f,w){const n=Math.round(clamp(f,0,1)*(w||20));return '█'.repeat(n)+'░'.repeat((w||20)-n)}
function kmh48(v){return Math.round(v)+' km/h'}
function journal48(){const st=st48();const pct=landPct48();if(pct!=null)J48.pct=pct;
  const VN={car:tr('Bil','Car'),mc:tr('Motorcykel','Motorcycle'),moped:tr('Moped','Moped'),bike:tr('Cykel','Bicycle'),skate:tr('Skateboard','Skateboard'),boat:tr('Båt','Boat'),heli:tr('Helikopter','Helicopter'),quad:tr('Fyrhjuling','Quad bike')};
  const tops=Object.entries(st.top).filter(e=>e[1]>1).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${VN[k]||k} ${kmh48(v)}`).join(' · ');
  const isl=J48.isl.filter(I=>I.ok).length;const hrs=Math.floor(st.played/3600),mins=Math.floor(st.played/60)%60;
  const km=m=>(m/1000).toFixed(1).replace('.',LANG==='sv'?',':'.')+' km';
  const lines=[
    {t:tr(`Platser\u00a0\u00a0${bar48(S.found/PLACES.length)} ${S.found}/${PLACES.length}`,`Places\u00a0\u00a0\u00a0${bar48(S.found/PLACES.length)} ${S.found}/${PLACES.length}`)},
    {t:tr(`Burkar\u00a0\u00a0\u00a0${bar48((S.recycled|0)/CANS.length)} ${S.recycled|0}/${CANS.length}`,`Cans\u00a0\u00a0\u00a0\u00a0\u00a0${bar48((S.recycled|0)/CANS.length)} ${S.recycled|0}/${CANS.length}`)},
    {t:tr('Hitta alla platser eller panta alla burkar, så kommer du till himlen.','Find every place or return every can, and you go to heaven.'),sub:1},
    {t:tr(`Kartan\u00a0\u00a0\u00a0${pct==null?'räknas …':bar48(pct/100)+' '+pct.toFixed(1).replace('.',',')+' %'}`,`Map\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0${pct==null?'counting …':bar48(pct/100)+' '+pct.toFixed(1)+'%'}`)},
    {t:tr(`Öar utforskade helt: ${isl} av ${J48.isl.length}`,`Islands fully explored: ${isl} of ${J48.isl.length}`),sub:1},
    {t:tr(`Samlat: blandband ${colCount48('tape')}/12 · vykort ${colCount48('card')}/12 · serietidningar ${colCount48('comic')}/10 · samlarkort ${colCount48('trade')}/12`,`Collected: mixtapes ${colCount48('tape')}/12 · postcards ${colCount48('card')}/12 · comics ${colCount48('comic')}/10 · trading cards ${colCount48('trade')}/12`)},
    {t:tr(`Intjänat ${fmtKr(st.earned)} · i fickan ${fmtKr(S.money)} · fiskar ${st.fish}${st.big?` (största ${fmtKg(st.big)})`:''}`,`Earned ${fmtKr(st.earned)} · in your pocket ${fmtKr(S.money)} · fish ${st.fish}${st.big?` (biggest ${fmtKg(st.big)})`:''}`)},
    {t:tr(`Till fots ${km(st.walked)} · kört ${km(st.drove)} · på sjön ${km(st.sailed)} · i luften ${km(st.flown)}`,`On foot ${km(st.walked)} · driven ${km(st.drove)} · at sea ${km(st.sailed)} · in the air ${km(st.flown)}`)},
    tops?{t:tr('Topphastighet: ','Top speed: ')+tops,sub:1}:'',
    {t:tr(`Dag ${(S.day|0)+1} · spelat ${hrs} h ${mins} min`,`Day ${(S.day|0)+1} · played ${hrs} h ${mins} min`),sub:1}].filter(Boolean);
  if(typeof rally49==='object'&&rally49.lines)lines.push(...rally49.lines());
  openMenu({page:'LAZY-TEXT 300',title:tr('DAGBOK','JOURNAL'),journal48:true,lines,opts:[
    {t:S.hints48?tr('Dölj målen överst på skärmen','Hide the goals at the top of the screen'):tr('Visa målen överst på skärmen','Show the goals at the top of the screen'),f:()=>{S.hints48=!S.hints48;if(S.hints48&&S.trail48>=TRAIL48.length)S.trail48=0;journal48()}},
    {t:tr('Milstolpar','Milestones'),f:()=>{const M=ms48();openMenu({page:'LAZY-TEXT 301',title:tr('MILSTOLPAR','MILESTONES'),journal48:true,lines:M.length?[{t:M.map(msName48).join(' · ')}]:[{t:tr('Inga än.','None yet.'),sub:1}],opts:[{t:tr('Tillbaka','Back'),f:()=>journal48()}]})}}]})}
function msName48(id){let m;if((m=/^pl(\d+)/.exec(id)))return tr(`${m[1]} platser`,`${m[1]} places`);if((m=/^can(\d+)/.exec(id)))return tr(`${m[1]} burkar`,`${m[1]} cans`);if((m=/^fish(\d+)/.exec(id)))return tr(`${m[1]} fiskar`,`${m[1]} fish`);if((m=/^kr(\d+)/.exec(id)))return `${m[1]} kr`;if((m=/^map(\d+)/.exec(id)))return tr(`${m[1]} % av kartan`,`${m[1]}% of the map`);
  if((m=/^isl(\d+)/.exec(id))){const I=J48.isl.find(q=>q.id===+m[1]);return I?(I.name||tr(`holmen vid ${I.near}`,`the islet off ${I.near}`)):tr('en ö','an island')}if((m=/^col:(\w+)/.exec(id)))return tr('alla '+COLK48[m[1]].sv.toLowerCase(),'every '+COLK48[m[1]].en.toLowerCase());return id}
addEventListener('keydown',e=>{if(e.code!=='KeyJ'||e.repeat||!S.playing||S.heaven)return;const ae=document.activeElement;if(ae&&/INPUT|TEXTAREA/.test(ae.tagName))return;if(menuOpen){if(menuOpen.journal48)closeMenu();return}if(S.map)toggleMap();journal48()});
// ---- home: a shelf with what you found, and a driveway for vehicles you have driven
function homeSpot48(){const H={x:START.x,y:START.y};for(const rr of [9,12,15,18])for(let k=0;k<16;k++){const a=k/16*TAU;const x=H.x+Math.cos(a)*rr,y=H.y+Math.sin(a)*rr;if(groundAt(x,y)<0.4||buildingAt(x,y,2.6)||onPier(x,y))continue;let busy=false;for(const v of VEH){if(Math.abs(v.x-x)<4&&Math.abs(v.y-y)<4){busy=true;break}}if(!busy)return {x,y,a:Math.atan2(H.y-y,H.x-x)}}return null}
function bringHome48(v){const s=homeSpot48();if(!s){toast(tr('Ingen plats','No room'),tr('Uppfarten är full.','The driveway is full.'));return}
  vRemove(v);v.x=s.x;v.y=s.y;v.a=s.a;v.h=groundAt(s.x,s.y);vAdd(v);if(v.mesh){scene.remove(v.mesh);v.mesh=null}
  toast(tr('Hämtad hem','Brought home'),tr(`${v.model||v.type} står på uppfarten.`,`The ${v.model||v.type} is on the driveway.`),'#5cff5c')}
function shelf48(){const have=new Set(col48());const list=k=>COL48.filter(c=>c.k===k&&have.has(c.id)).map(colName48);const st=st48();
  const L=[];for(const k of ['tape','card','comic','trade']){const a=list(k);const K=COLK48[k];L.push({t:`${tr(K.sv,K.en)} ${a.length}/${COL48.filter(c=>c.k===k).length}: `+(a.length?a.join(' · '):tr('inga än','none yet'))})}
  if(st.big)L.push({t:tr(`På väggen: en uppstoppad ${st.bigSp||'fisk'} på ${fmtKg(st.big)}, din största.`,`On the wall: a stuffed ${st.bigSp||'fish'}, ${fmtKg(st.big)}, your biggest.`),sub:1});
  return L}
function homeMenu48(){const driven=(S.driven48||[]).map(k=>VEH.find(v=>v.k47===k)).filter(v=>v&&v.type!=='boat'&&!v.sunk&&!v.burnt&&v!==P.veh&&Math.hypot(v.x-START.x,v.y-START.y)>25);
  openMenu({page:'LAZY-TEXT 101',title:tr('HYLLAN HEMMA','THE SHELF AT HOME'),lines:shelf48(),opts:[
    ...driven.slice(-7).reverse().map(v=>({t:tr(`Hämta hem ${v.model||v.type} till uppfarten`,`Bring the ${v.model||v.type} home to the driveway`),f:()=>{bringHome48(v);closeMenu()}})),
    {t:tr('Tillbaka','Back'),f:()=>closeMenu()}]})}
// the POI menus open after a short fade, so extra options are added when the menu itself opens
const POIM48={p:null,t:0,adds:[]};
{const _ip=interactPOI;interactPOI=function(p){POIM48.p=p;POIM48.t=performance.now();return _ip.apply(this,arguments)}}
{const _om=openMenu;openMenu=function(cfg){if(cfg&&cfg.opts&&!cfg.poi48&&POIM48.p&&performance.now()-POIM48.t<4000&&!/^LAZY-TEXT 3/.test(cfg.page||'')){cfg.poi48=1;const p=POIM48.p;POIM48.p=null;for(const f of POIM48.adds){try{f(p,cfg)}catch(e){console.error('poi48',e)}}}return _om.apply(this,arguments)}}
POIM48.adds.push((p,cfg)=>{if(p.kind==='home'&&!p.big)cfg.opts.push({t:tr('Titta på hyllan och hämta hem fordon','Look at the shelf and bring vehicles home'),f:()=>homeMenu48()})});
// ---- the minimap: the goal marker, and a glow toward somewhere new after ten quiet minutes
function glowTarget48(){let b=null,bd=1e9;for(const p of PLACES){if(p.found)continue;const d=Math.hypot(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b=p}}return b}
{const _dm=drawMapTo;drawMapTo=function(c,cx,cy,z,big){_dm.apply(this,arguments);if(!S.playing)return;const g=c.getContext('2d'),w=c.width,h=c.height,D=devicePixelRatio||1;const toX=x=>(x-cx)*z+w/2,toY=y=>(y-cy)*z+h/2;const t=performance.now()/1000;
  const T=trailTarget48();if(T){let X=toX(T.x),Y=toY(T.y);const m=8*D;const out=X<m||Y<m||X>w-m||Y>h-m;X=clamp(X,m,w-m);Y=clamp(Y,m,h-m);g.save();g.strokeStyle='#ffe81a';g.lineWidth=2*D;g.globalAlpha=0.6+0.4*Math.sin(t*4);g.beginPath();g.arc(X,Y,(out?4:6+2*Math.sin(t*4))*D,0,TAU);g.stroke();if(!out){g.fillStyle='#ffe81a';g.fillRect(X-1.5*D,Y-1.5*D,3*D,3*D)}g.restore()}
  if(!big&&(S.since48||0)>600){const G=glowTarget48();if(G){const a=Math.atan2(G.y-cy,G.x-cx);const r=Math.min(w,h)/2;const X=w/2+Math.cos(a)*r*0.82,Y=h/2+Math.sin(a)*r*0.82;const gr=g.createRadialGradient(X,Y,0,X,Y,r*0.6);const al=0.35+0.2*Math.sin(t*1.5);gr.addColorStop(0,`rgba(255,232,26,${al})`);gr.addColorStop(1,'rgba(255,232,26,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}}}}
// ---- credits in heaven
{const _gh=goHeaven;goHeaven=function(cheat,why){const was=S.heaven;_gh.apply(this,arguments);if(was||!S.heaven)return;const o=document.getElementById('heaven');if(!o)return;const st=st48();
  const km=m=>(m/1000).toFixed(1)+' km';const rows=[tr('DIN SOMMAR 1994','YOUR SUMMER OF 1994'),'',tr(`${(S.day|0)+1} dagar på öarna`,`${(S.day|0)+1} days on the islands`),tr(`${S.found} av ${PLACES.length} platser`,`${S.found} of ${PLACES.length} places`),tr(`${S.recycled|0} burkar pantade`,`${S.recycled|0} cans returned`),tr(`${fmtKr(st.earned)} intjänat`,`${fmtKr(st.earned)} earned`),
    tr(`${st.fish} fiskar`,`${st.fish} fish caught`),tr(`${col48().length} saker samlade`,`${col48().length} things collected`),tr(`${km(st.walked)} till fots, ${km(st.drove)} på vägarna, ${km(st.sailed)} på sjön`,`${km(st.walked)} on foot, ${km(st.drove)} on the roads, ${km(st.sailed)} at sea`),'',tr('Tack för att du spelade','Thank you for playing'),"Lazyboy's Lonesome Island World"];
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:0;right:0;bottom:-60%;text-align:center;color:#6a4a10;font-size:26px;line-height:1.6;text-shadow:0 0 8px #fff;animation:cr48 40s linear 8s forwards;pointer-events:none';
  cr.innerHTML='<style>@keyframes cr48{from{transform:translateY(0)}to{transform:translateY(-230vh)}}</style>';for(const r of rows){const d=document.createElement('div');d.textContent=r;cr.appendChild(d)}o.appendChild(cr)}}
// ---- bookkeeping each frame
{const _c=catchFish;catchFish=function(){J48.catching=true;try{return _c.apply(this,arguments)}finally{J48.catching=false}}}
{const _g=giveFish;giveFish=function(f){if(J48.catching&&f){const st=st48();st.fish++;newFind48();if(f.w>st.big){st.big=f.w;const sp=FISH_SP.find(q=>q.id===f.sp);st.bigSp=sp?tr(sp.sv,sp.en):''}}return _g.apply(this,arguments)}}
{const _u=update;update=function(dt){_u.apply(this,arguments);if(!S.playing||S.paused)return;
  if(!J48.done)try{landStep48(12)}catch(e){console.error('land48',e);J48.done=true}
  if(!COL48.length&&worldReady)try{buildCol48()}catch(e){console.error('col48',e);COL48.push({k:'x',id:'x',x:1e9,y:1e9,n:0})}
  if(!J48.el){const el=document.createElement('div');el.id='goal48';el.className='tt';el.style.cssText='position:fixed;top:34px;left:50%;transform:translateX(-50%);z-index:6;background:rgba(0,0,0,.78);color:#ffe81a;padding:2px 10px;font-size:20px;pointer-events:none;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis';el.hidden=true;document.body.appendChild(el);J48.el=el}
  const st=st48();st.played+=dt;S.since48=(S.since48||0)+dt;
  if(J48.lastMoney!=null&&S.money>J48.lastMoney+0.001)st.earned+=S.money-J48.lastMoney;J48.lastMoney=S.money;
  if((S.pant|0)>J48.lastPant)newFind48();J48.lastPant=S.pant|0;if((S.found|0)>(J48.lastFound|0))newFind48();J48.lastFound=S.found|0;
  if(P.veh!==J48.lastVeh){J48.lastVeh=P.veh;if(P.veh&&P.veh.k47){const D=S.driven48=(S.driven48||[]).filter(k=>k!==P.veh.k47);D.push(P.veh.k47);if(D.length>12)D.shift()}}
  if(J48.px!=null){const d=Math.hypot(P.x-J48.px,P.y-J48.py);if(d<60&&!S.ride){const v=P.veh;if(!v)st.walked+=d;else if(v.type==='boat')st.sailed+=d;else if(v.type==='heli')st.flown+=d;else st.drove+=d}}J48.px=P.x;J48.py=P.y;
  if(P.veh){const k=P.veh.kind2==='quad'?'quad':P.veh.type;const s=Math.abs(P.spd||0)*3.6;if(s<400&&s>(st.top[k]||0))st.top[k]=s}
  updateCol48(dt);
  if((J48.chk+=dt)>2){J48.chk=0;updateTrail48();if(J48.done&&(J48.pctT+=2)>=10){J48.pctT=0;const p=landPct48();if(p!=null)J48.pct=p}checkMs48()}}}
// ---- bug fix (Jonas: small boats get the waves inside the boat): the v41 waves and wakes rise above the water mask at
// the gunwale, so the water surface is now cut away inside the hull of the six nearest boats
const HULL48={hull:Array.from({length:6},()=>new THREE.Vector4()),size:Array.from({length:6},()=>new THREE.Vector4()),n:{value:0},done:false};
function patchHull48(){if(HULL48.done)return;HULL48.done=true;Object.assign(waterUni,{uHull48:{value:HULL48.hull},uHullS48:{value:HULL48.size},uNH48:HULL48.n});let fs=waterMat.fragmentShader;const k='void main(){vec2 p=vW.xz;';
  if(fs.indexOf(k)<0){console.warn('hull48: water shader changed');return}
  fs='uniform vec4 uHull48[6];uniform vec4 uHullS48[6];uniform int uNH48;\n'+fs.replace(k,k+'for(int i=0;i<6;i++){if(i>=uNH48)break;vec4 h=uHull48[i];vec2 d=vW.xz-h.xy;float lx=dot(d,h.zw),ly=dot(d,vec2(-h.w,h.z));vec4 s=uHullS48[i];float ax=abs(lx)/s.x,ay=abs(ly)/s.y;if((lx<0.?max(ax,ay):sqrt(ax*ax+ay*ay))<1.)discard;}');
  waterMat.fragmentShader=fs;waterMat.needsUpdate=true}
function updateHull48(){patchHull48();const L=[];for(const v of VEH){if(v.type!=='boat'||v.sunk||!v.mesh||!v.mesh.visible)continue;const x=v===P.veh?P.x:v.x,y=v===P.veh?P.y:v.y;const d=Math.hypot(x-P.x,y-P.y);if(d<90)L.push({v,x,y,a:v===P.veh?P.a:v.a,d})}
  L.sort((a,b)=>a.d-b.d);const n=Math.min(6,L.length);for(let i=0;i<n;i++){const o=L[i];const sz=typeof boatSize41==='function'?boatSize41(o.v):[2.4,0.9];const big=o.v.kind2==='yacht'||o.v.kind2==='sail'||o.v.kind2==='cb90';
    HULL48.hull[i].set(o.x,o.y,Math.cos(o.a),Math.sin(o.a));HULL48.size[i].set(sz[0]*(big?0.8:0.94),sz[1]*(big?0.8:0.92),0,0)}HULL48.n.value=n}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{updateHull48()}catch(e){console.error('hull48',e)}}}

// ================= v49 (Jonas: add the ideas list) things to do =================
// Gravel rally stages, a buoy course and a long run to Rindö for boats, helicopter landing pads, a dawn fishing
// contest and a grill by the sauna, scored skate runs with a ghost of your best one, odd jobs for money (the morning
// paper round, a parcel by boat, mowing the churchyard) and a photo mode with a 90s film look (O).
// Records and bests live in S (S.best49, S.pads49, S.board49, S.sk49 ...) so the saved games keep them.
const A49={el:null,courses:[],pads:[],race:null,job:null,sk:null,ghost:null,lastVy:0,prevH:null,wasLanded:true,built:false,photo:null};
function hud49(t){if(!A49.el){const el=document.createElement('div');el.id='act49';el.className='tt';el.style.cssText='position:fixed;top:62px;left:50%;transform:translateX(-50%);z-index:6;background:rgba(0,0,0,.8);color:#3ff3f3;padding:2px 12px;font-size:24px;pointer-events:none;white-space:nowrap';el.hidden=true;document.body.appendChild(el);A49.el=el}
  A49.el.hidden=!t;if(t)A49.el.textContent=t}
function tfmt49(s){const m=Math.floor(s/60),r=s-m*60;return m+':'+(r<10?'0':'')+r.toFixed(1)}
function bests49(){if(!S.best49||typeof S.best49!=='object')S.best49={};return S.best49}
function beam49(col,h,r){const m=new THREE.Mesh(new THREE.CylinderGeometry(r*0.3,r,h,12,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.y=h/2;return m}
function water49(x,y,d){return groundAt(x,y)<-(d||1.5)&&!onPier(x,y)}
// ---- courses: rally stages on gravel roads, a buoy loop and the run to Rindö
function resample49(pts,step){const out=[[pts[0],pts[1]]];let acc=0;for(let k=0;k+3<pts.length;k+=2){const ax=pts[k],ay=pts[k+1],bx=pts[k+2],by=pts[k+3];const L=Math.hypot(bx-ax,by-ay);let s=step-acc;while(s<L){out.push([ax+(bx-ax)*s/L,ay+(by-ay)*s/L]);s+=step}acc=L-(s-step)}
  const lx=pts[pts.length-2],ly=pts[pts.length-1];const l=out[out.length-1];if(Math.hypot(l[0]-lx,l[1]-ly)>step*0.4)out.push([lx,ly]);else out[out.length-1]=[lx,ly];return out}
function buildCourses49(){const C=A49.courses;
  const cand=ROADS.filter(r=>r.drive&&!r.paved&&!r.bridge&&!r.tunnel&&!r.priv&&r.len>650&&r.len<3200&&r.pts.length>=6).sort((a,b)=>b.len-a.len);const got=[];
  for(const r of cand){if(got.length>=3)break;const mx=r.pts[r.pts.length>>1&~1],my=r.pts[(r.pts.length>>1&~1)+1];if(got.some(g=>Math.hypot(g.mx-mx,g.my-my)<1500))continue;got.push({r,mx,my})}
  got.forEach((g,i)=>{const pts=resample49(g.r.pts,130);C.push({id:'rally'+i,kind:'land',name:tr('Grusrally: ','Gravel rally: ')+(g.r.name||nearPlace48(g.mx,g.my)),pts,rad:13,len:g.r.len})});
  // a buoy loop off the Vaxholm harbour: ten buoys in open water
  let best=null;for(let r=0;r<2500&&!best;r+=100)for(let k=0;k<Math.max(1,Math.round(r/40))&&!best;k++){const a=k/Math.max(1,Math.round(r/40))*TAU;const cx=300+Math.cos(a)*r,cy=-120+Math.sin(a)*r;const R=150,n=10;const ring=[];let ok=true;
    for(let i=0;i<n&&ok;i++){const b=i/n*TAU;const x=cx+Math.cos(b)*R,y=cy+Math.sin(b)*R*0.7;if(!water49(x,y,2))ok=false;ring.push([x,y])}
    for(let i=0;i<n&&ok;i++){const p=ring[i],q=ring[(i+1)%n];for(let s=0.25;s<1;s+=0.25)if(!water49(p[0]+(q[0]-p[0])*s,p[1]+(q[1]-p[1])*s,1.2))ok=false}if(ok)best=ring}
  if(best){C.push({id:'buoy',kind:'boat',name:tr('Bojbanan','The buoy course'),pts:best.concat([best[0]]),rad:18,buoys:true})}
  // the long run: from the harbour to Rindö and back
  const rin=PLACES.filter(p=>/Rindö/.test(p.name)).sort((a,b)=>(a.type==='island'?0:1)-(b.type==='island'?0:1))[0];
  if(best&&rin){let wp=null;for(let r=50;r<900&&!wp;r+=25)for(let k=0;k<24&&!wp;k++){const a=k/24*TAU;const x=rin.x+Math.cos(a)*r,y=rin.y+Math.sin(a)*r;if(water49(x,y,2))wp=[x,y]}
    if(wp){const s=best[0];C.push({id:'rindo',kind:'boat',name:tr('Långloppet till Rindö','The long run to Rindö'),pts:[s,wp,s],rad:30})}}
  for(const c of C)courseMeshes49(c)}
function courseMeshes49(c){const g=new THREE.Group();const s=c.pts[0],n=c.pts[1];const a=Math.atan2(n[1]-s[1],n[0]-s[0]);
  if(c.kind==='land'){const post=new THREE.MeshStandardMaterial({color:0xeeeeee,roughness:0.6});const ban=checkerMat49();for(const sd of [-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.25,4.2,0.25),post);p.position.set(-Math.sin(a)*sd*6,2.1,Math.cos(a)*sd*6);g.add(p)}
    const b=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.9,12),ban);b.position.y=3.8;b.rotation.y=-a;g.add(b);g.position.set(s[0],groundAt(s[0],s[1]),s[1]);
    const f=c.pts[c.pts.length-1],fg=g.clone();fg.position.set(f[0],groundAt(f[0],f[1]),f[1]);scene.add(fg);c.fin=fg}
  else{const bm=new THREE.MeshStandardMaterial({color:0xffc81e,roughness:0.5,emissive:0x302000});const rm=new THREE.MeshStandardMaterial({color:0xe02018,roughness:0.5,emissive:0x200000});
    const buoy=(x,y,m)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(0.6,12,8),m);o.position.set(x,0.25,y);g.add(o);const t=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,1.4,6),m);t.position.set(x,1,y);g.add(t)};
    buoy(s[0]-Math.sin(a)*9,s[1]+Math.cos(a)*9,rm);buoy(s[0]+Math.sin(a)*9,s[1]-Math.cos(a)*9,rm);if(c.buoys)for(let i=1;i<c.pts.length-1;i++)buoy(c.pts[i][0],c.pts[i][1],bm)}
  scene.add(g);c.g=g;const nb=beam49(c.kind==='land'?0x3ff3f3:0xffc81e,30,c.kind==='land'?7:10);nb.visible=false;scene.add(nb);c.next=nb}
function checkerMat49(){return vmat('chk49',()=>{const cv=document.createElement('canvas');cv.width=256;cv.height=32;const x=cv.getContext('2d');for(let i=0;i<32;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#111':'#f4f4f4';x.fillRect(i*8,j*8,8,8)}const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:t,roughness:0.7})})}
function courseOk49(c){const m=P.mode;return c.kind==='land'?(P.veh&&(m==='car'||m==='mc'||m==='moped')):(P.veh&&m==='boat')}
function updateRace49(dt){const R=A49.race;
  if(!R){for(const c of A49.courses){if(!courseOk49(c))continue;const s=c.pts[0];if(Math.hypot(P.x-s[0],P.y-s[1])<c.rad&&Math.abs(P.spd||0)>2){A49.race={c,i:1,t:0,cpT:0};chime48(false);toast(c.name,tr('Klockan går! Kör genom ljuspelarna.','The clock is running! Go through the pillars of light.'),'#3ff3f3');break}}
    for(const c of A49.courses)if(c.next)c.next.visible=false;return}
  const c=R.c;R.t+=dt;R.cpT+=dt;const p=c.pts[R.i];c.next.visible=true;c.next.position.set(p[0],c.kind==='land'?groundAt(p[0],p[1]):0,p[1]);
  if(!courseOk49(c)||R.cpT>120){A49.race=null;c.next.visible=false;hud49('');toast(tr('Avbrutet','Abandoned'),c.name,'#ff8040');return}
  hud49(`${c.name}  ${tfmt49(R.t)}  ·  ${R.i}/${c.pts.length-1}`);
  if(Math.hypot(P.x-p[0],P.y-p[1])<c.rad){R.cpT=0;R.i++;blip(1100,0.05);if(R.i>=c.pts.length){const B=bests49();const old=B[c.id];const rec=!old||R.t<old;if(rec)B[c.id]=+R.t.toFixed(2);
      if(!old){S.money+=50}chime48(rec);toast(rec?tr('Nytt rekord!','New record!'):tr('I mål','Finished'),`${c.name}: ${tfmt49(R.t)}`+(old?tr(` (bästa ${tfmt49(old)})`,` (best ${tfmt49(old)})`):tr(' Första gången: 50 kr.',' First finish: 50 kr.')),'#3ff3f3');
      A49.race=null;c.next.visible=false;hud49('')}}}
// ---- helicopter landing pads
function padMat49(){return vmat('pad49',()=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');x.fillStyle='#3a3d40';x.beginPath();x.arc(128,128,126,0,TAU);x.fill();x.strokeStyle='#ffe81a';x.lineWidth=10;x.beginPath();x.arc(128,128,110,0,TAU);x.stroke();
  x.fillStyle='#f4f4f4';x.fillRect(80,62,24,132);x.fillRect(152,62,24,132);x.fillRect(80,116,96,24);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:0.8,polygonOffset:true,polygonOffsetFactor:-2})})}
function buildPads49(){const L=[];
  if(typeof FORT!=='undefined'&&FORT.inner){let x=0,y=0;const n=FORT.inner.length>>1;for(let i=0;i<n;i++){x+=FORT.inner[2*i];y+=FORT.inner[2*i+1]}L.push({id:'fort',name:tr('Kastellets borggård','The fortress courtyard'),x:x/n,y:y/n})}
  FIELDS.forEach((f,i)=>{if(!f.kind)L.push({id:'field'+i,name:tr('Fotbollsplanen vid ','The football pitch at ')+nearPlace48(f.x,f.y),x:f.x+Math.cos(f.a)*f.L*0.3,y:f.y+Math.sin(f.a)*f.L*0.3})});
  const longP=PIERS.filter(p=>!p.closed&&p.len>45&&!p.own).sort((a,b)=>b.len-a.len);for(const p of longP){if(L.filter(q=>/^pier/.test(q.id)).length>=3)break;const x=p.pts[p.pts.length-2],y=p.pts[p.pts.length-1];if(L.some(q=>Math.hypot(q.x-x,q.y-y)<1200))continue;L.push({id:'pier'+p.i,name:tr('Bryggan vid ','The jetty at ')+nearPlace48(x,y),x,y,pier:true})}
  {const h=POIS.find(q=>q.kind==='home'&&!q.big);if(h){const s=spot48(h.x,h.y,22);if(s)L.push({id:'home',name:tr('Gräsmattan hemma','The lawn at home'),x:s[0],y:s[1]})}}
  for(const q of L){const m=new THREE.Mesh(new THREE.CircleGeometry(5,40),padMat49());m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);q.m=m}A49.pads=L}
function updatePads49(dt){const H=typeof HELI!=='undefined'?HELI:null;
  for(const q of A49.pads){const d=Math.hypot(q.x-P.x,q.y-P.y);if(d<400){if(q.h==null){q.h=q.pier?PIER_H:surfAt(q.x,q.y,groundAt(q.x,q.y)+60)}q.m.position.set(q.x,q.h+0.04,q.y);q.m.visible=true}else q.m.visible=false}
  if(P.mode!=='heli'||!H){A49.prevH=null;A49.wasLanded=true;return}
  if(A49.prevH!=null&&dt>0)A49.lastVy=A49.lastVy*0.6+((P.h-A49.prevH)/dt)*0.4;A49.prevH=P.h;
  if(H.landed&&!A49.wasLanded){for(const q of A49.pads){const d=Math.hypot(q.x-P.x,q.y-P.y);if(d>6||q.h==null||Math.abs(P.h-q.h)>1.6)continue;const v=Math.abs(A49.lastVy);const st=v<0.7&&d<2.5?3:v<1.6?2:1;
      const S2=S.pads49=(S.pads49&&typeof S.pads49==='object')?S.pads49:{};const first=S2[q.id]==null;if(first||st>S2[q.id])S2[q.id]=st;if(first)S.money+=30;
      chime48(st===3);toast(tr('Landning: ','Landing: ')+'★'.repeat(st)+'☆'.repeat(3-st),q.name+'. '+(st===3?tr('Mjukt som en fjäder.','Soft as a feather.'):st===2?tr('Godkänt.','Not bad.'):tr('Det small rejält.','That was a thump.'))+(first?tr(' Ny plats: 30 kr.',' New pad: 30 kr.'):''),'#ffe81a');break}}
  A49.wasLanded=H.landed}
// ---- the dawn fishing contest and the grill by the sauna
function dawn49(){const t=S.time%1440;return t>=210&&t<=420}
{const _g=giveFish;giveFish=function(f){if(J48.catching&&f&&dawn49()){const B=S.board49=Array.isArray(S.board49)?S.board49:[];const sp=FISH_SP.find(q=>q.id===f.sp);B.push({w:+f.w.toFixed(3),sp:sp?sp.id:'',d:S.day|0});B.sort((a,b)=>b.w-a.w);const pos=B.findIndex(q=>q.w===+f.w.toFixed(3));B.length=Math.min(B.length,5);
    if(pos>=0&&pos<5)setTimeout(()=>toast(tr('Gryningstävlingen','The dawn contest'),tr(`Plats ${pos+1} på tavlan vid bryggan.`,`Place ${pos+1} on the board by the jetty.`)+(pos===0?tr(' Du leder!',' You lead!'):''),'#7ad0ff'),900)}return _g.apply(this,arguments)}}
function grill49(){if(A49.grill)return;const p=POIS.find(q=>q.kind==='sauna');if(!p)return;const s=spot48(p.x,p.y,5)||[p.x+3,p.y];const g=new THREE.Group();const blk=new THREE.MeshStandardMaterial({color:0x151515,roughness:0.5,metalness:0.4});
  const bowl=new THREE.Mesh(new THREE.SphereGeometry(0.32,16,8,0,TAU,Math.PI/2,Math.PI/2),blk);bowl.position.y=0.75;g.add(bowl);const lid=new THREE.Mesh(new THREE.CircleGeometry(0.3,16),new THREE.MeshStandardMaterial({color:0x777777,metalness:0.7,roughness:0.4}));lid.rotation.x=-Math.PI/2;lid.position.y=0.74;g.add(lid);
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.75,5),blk);const a=i/3*TAU;l.position.set(Math.cos(a)*0.2,0.37,Math.sin(a)*0.2);l.rotation.z=Math.cos(a)*0.2;l.rotation.x=-Math.sin(a)*0.2;g.add(l)}
  const ember=new THREE.PointLight(0xff6020,0,4);ember.position.y=0.9;g.add(ember);g.userData.ember=ember;g.position.set(s[0],surfAt(s[0],s[1],groundAt(s[0],s[1])+2),s[1]);scene.add(g);A49.grill=g}
// ---- skate runs at Skejtarberget with a ghost of the best one
const SKC49={x:733,y:-389,r:46};
function ghostMesh49(){const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0x7ff7ff,transparent:true,opacity:0.32,depthWrite:false});const b=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.24,1.1,8),m);b.position.y=1.05;g.add(b);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,8),m);h.position.y=1.8;g.add(h);for(const sd of [-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.6,6),m);l.position.set(sd*0.12,0.38,0);g.add(l)}
  const d=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.04,0.8),m);d.position.y=0.06;g.add(d);g.visible=false;scene.add(g);return g}
function updateSkate49(dt){const K=A49.sk;const inPark=Math.hypot(P.x-SKC49.x,P.y-SKC49.y)<SKC49.r;
  if(!K){if(P.mode==='skate'&&inPark&&!A49.race){A49.sk={t:0,score:0,path:[],pt:0,n:0};chime48(false);toast(tr('Skejtrunda','Skate run'),tr('60 sekunder. Trick ger poäng: kickflip, spinn och volter.','60 seconds. Tricks score: kickflips, spins and flips.'),'#ffd84a')}if(A49.ghost)A49.ghost.visible=false;return}
  K.t+=dt;if((K.pt+=dt)>=0.1){K.pt=0;K.path.push(Math.round(P.x*10)/10,Math.round(P.y*10)/10,Math.round(P.h*10)/10,Math.round(P.a*100)/100)}
  const G=S.sk49&&S.sk49.path;if(G&&G.length>=4){if(!A49.ghost)A49.ghost=ghostMesh49();const i=Math.min(G.length/4-1,Math.floor(K.t*10))*4;A49.ghost.visible=true;A49.ghost.position.set(G[i],G[i+2],G[i+1]);A49.ghost.rotation.y=-G[i+3]}
  hud49(tr(`Skejtrunda  ${Math.max(0,60-K.t).toFixed(0)} s  ·  ${K.score} poäng`,`Skate run  ${Math.max(0,60-K.t).toFixed(0)} s  ·  ${K.score} points`)+(S.sk49?tr(`  (rekord ${S.sk49.score})`,`  (best ${S.sk49.score})`):''));
  if(K.t>=60||P.mode!=='skate'||Math.hypot(P.x-SKC49.x,P.y-SKC49.y)>SKC49.r+25){A49.sk=null;hud49('');if(A49.ghost)A49.ghost.visible=false;if(K.t<5)return;const old=S.sk49;const rec=!old||K.score>old.score;if(rec&&K.score>0)S.sk49={score:K.score,path:K.path.slice(0,2400)};chime48(rec&&K.score>0);
    toast(rec&&K.score>0?tr('Nytt skejtrekord!','New skate record!'):tr('Rundan slut','Run over'),tr(`${K.score} poäng${old?` (rekord ${Math.max(old.score,K.score)})`:''}. Ditt bästa åk syns som en spöksejtare nästa gång.`,`${K.score} points${old?` (best ${Math.max(old.score,K.score)})`:''}. Your best run rides along as a ghost next time.`),'#ffd84a')}}
{const _lt=landTrick;landTrick=function(){const n0=S.tricks|0,sp=Math.abs(TRK.spin),fl=Math.abs(TRK.flip);_lt.apply(this,arguments);if(A49.sk&&(S.tricks|0)>n0){const pts=Math.round(sp/Math.PI)*100+Math.round(fl/TAU)*300;A49.sk.score+=Math.max(50,pts)}}}
{const _kf=kickflip;kickflip=function(){const n0=FLIP.n;_kf.apply(this,arguments);if(A49.sk&&FLIP.n>n0)A49.sk.score+=50}}
// ---- odd jobs
function mark49(x,y,col){const g=new THREE.Group();g.add(beam49(col,8,0.9));const r=new THREE.Mesh(new THREE.RingGeometry(1.1,1.4,24),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.6,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=0.1;g.add(r);g.position.set(x,surfAt(x,y,groundAt(x,y)+1),y);scene.add(g);return g}
function endJob49(){const J=A49.job;if(!J)return;for(const t of J.targets||[])if(t.m)scene.remove(t.m);if(J.mower)scene.remove(J.mower);if(J.cut)scene.remove(J.cut);A49.job=null;hud49('')}
function paperJob49(shop){const R=mulberry32((S.day|0)*31+7);const hs=BLD.filter(b=>b&&b.area>70&&b.area<260&&Math.hypot(b.cx-shop.x,b.cy-shop.y)<750).sort(()=>R()-0.5);const T=[];
  for(const b of hs){if(T.length>=8)break;if(T.some(t=>Math.hypot(t.x-b.cx,t.y-b.cy)<70))continue;const s=spot48(b.cx,b.cy,Math.sqrt(b.area)*0.6+1.5);if(!s)continue;T.push({x:s[0],y:s[1]})}
  if(!T.length){toast(tr('Inga tidningar idag','No papers today'),'');return}for(const t of T)t.m=mark49(t.x,t.y,0xffe81a);A49.job={k:'paper',targets:T,done:0,pay:15};toast(tr('Morgontidningen','The morning paper round'),tr(`${T.length} tidningar i korgen. Åk förbi de gula ljusen, gärna på moped. 15 kr styck.`,`${T.length} papers in the basket. Ride past the yellow lights, a moped is best. 15 kr each.`),'#ffe81a')}
function parcelJob49(from){const ps=POIS.filter(q=>q.kind==='pier'&&q!==from).map(q=>({q,d:Math.hypot(q.x-from.x,q.y-from.y)})).filter(o=>o.d>900&&o.d<5000).sort((a,b)=>a.d-b.d);if(!ps.length)return;const to=ps[Math.floor(Math.random()*Math.min(4,ps.length))];
  const pay=Math.round(40+to.d/60);A49.job={k:'parcel',targets:[{x:to.q.x,y:to.q.y,m:mark49(to.q.x,to.q.y,0xff9a3a),name:to.q.name}],done:0,pay};toast(tr('Ett paket','A parcel'),tr(`Till ${to.q.name}, med båt. ${pay} kr när det är framme.`,`To ${to.q.name}, by boat. ${pay} kr on delivery.`),'#ff9a3a')}
function mowJob49(ch){const cells=[];for(let dx=-46;dx<=46;dx+=2)for(let dy=-46;dy<=46;dy+=2){const x=ch.x+dx,y=ch.y+dy;if(Math.hypot(dx,dy)<14)continue;if(groundAt(x,y)<0.4||buildingAt(x,y,1.2)||rdistAt(x,y)<2.5||onPier(x,y))continue;cells.push({x,y,d:Math.hypot(dx,dy),cut:false})}
  cells.sort((a,b)=>a.d-b.d);cells.length=Math.min(cells.length,220);if(cells.length<30){toast(tr('Ingen gräsmatta här','No lawn here'),'');return}
  const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:0x8fcf5a,roughness:0.9,transparent:true,opacity:0.55,polygonOffset:true,polygonOffsetFactor:-1}),cells.length);im.count=0;scene.add(im);
  const mower=new THREE.Group();const red=new THREE.MeshStandardMaterial({color:0xc0281e,roughness:0.5});const deck=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.22,0.6),red);deck.position.y=0.2;mower.add(deck);const hdl=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.04,0.45),new THREE.MeshStandardMaterial({color:0x222222}));hdl.position.set(-0.55,0.95,0);mower.add(hdl);
  for(const sd of [-1,1]){const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.9,5),hdl.material);bar.position.set(-0.33,0.62,sd*0.2);bar.rotation.z=0.6;mower.add(bar)}scene.add(mower);
  A49.job={k:'mow',cells,cut:im,mower,done:0,pay:90};toast(tr('Gräsklippning','Mowing the churchyard'),tr('Gå över gräset tills nio tiondelar är klippt. 90 kr.','Walk over the grass until nine tenths is cut. 90 kr.'),'#8fcf5a')}
function updateJob49(dt){const J=A49.job;if(!J)return;
  if(J.k==='paper'){if(S.time%1440>540){toast(tr('För sent','Too late'),tr('Klockan är nio. Ingen läser morgontidningen nu.','It is nine o\'clock. Nobody reads the morning paper now.'));endJob49();return}
    for(const t of J.targets){if(t.ok)continue;if(Math.hypot(t.x-P.x,t.y-P.y)<7&&!S.ride&&P.mode!=='boat'&&P.mode!=='heli'){t.ok=true;scene.remove(t.m);J.done++;S.money+=J.pay;blip(990,0.05)}}
    hud49(tr(`Tidningar: ${J.done}/${J.targets.length}`,`Papers: ${J.done}/${J.targets.length}`));if(J.done>=J.targets.length){S.money+=40;S.jobs49=(S.jobs49|0)+1;chime48(true);toast(tr('Rundan klar','Round done'),tr(`Alla tidningar utdelade. ${J.done*J.pay+40} kr totalt.`,`Every paper delivered. ${J.done*J.pay+40} kr in all.`),'#ffe81a');endJob49()}}
  else if(J.k==='parcel'){const t=J.targets[0];hud49(tr(`Paket till ${t.name}: ${Math.round(Math.hypot(t.x-P.x,t.y-P.y))} m`,`Parcel to ${t.name}: ${Math.round(Math.hypot(t.x-P.x,t.y-P.y))} m`));
    if(Math.hypot(t.x-P.x,t.y-P.y)<(P.mode==='boat'?28:10)){S.money+=J.pay;S.jobs49=(S.jobs49|0)+1;chime48(true);toast(tr('Levererat','Delivered'),tr(`${J.pay} kr.`,`${J.pay} kr.`),'#ff9a3a');endJob49()}}
  else if(J.k==='mow'){const fwdX=Math.cos(P.a),fwdY=Math.sin(P.a);J.mower.visible=P.mode==='foot';J.mower.position.set(P.x+fwdX*0.9,surfAt(P.x+fwdX*0.9,P.y+fwdY*0.9,P.h+0.5),P.y+fwdY*0.9);J.mower.rotation.y=-P.a;
    if(P.mode==='foot'){const M=new THREE.Matrix4();for(const c of J.cells){if(c.cut)continue;if(Math.abs(c.x-P.x-fwdX*0.9)<1.6&&Math.abs(c.y-P.y-fwdY*0.9)<1.6){c.cut=true;M.makeTranslation(c.x,groundAt(c.x,c.y)+0.04,c.y);J.cut.setMatrixAt(J.cut.count++,M);J.cut.instanceMatrix.needsUpdate=true;J.done++}}}
    hud49(tr(`Klippt: ${Math.round(J.done/J.cells.length*100)} %`,`Mown: ${Math.round(J.done/J.cells.length*100)}%`));if(J.done>=J.cells.length*0.9){S.money+=J.pay;S.jobs49=(S.jobs49|0)+1;chime48(true);toast(tr('Klippt och klart','All mown'),tr('Kyrkogården ser prydlig ut igen. 90 kr.','The churchyard looks tidy again. 90 kr.'),'#8fcf5a');const cut=J.cut;J.cut=null;endJob49();setTimeout(()=>scene.remove(cut),60000)}}}
POIM48.adds.push((p,cfg)=>{const add=o=>cfg.opts.push(o);const busy=!!A49.job;
  if(p.kind==='super'){const t=S.time%1440;if(t>=270&&t<=450)add({t:tr('Ta morgonrundan med tidningar (15 kr styck)','Take the morning paper round (15 kr a paper)'),dis:busy,f:()=>{closeMenu();paperJob49(p)}});else if(!busy)add({t:tr('Tidningsrundan går klockan 04:30–07:30','The paper round runs 04:30–07:30'),dis:true,f:()=>{}})}
  else if(p.kind==='pier')add({t:tr('Ta med ett paket med båt (betalt vid leverans)','Take a parcel by boat (paid on delivery)'),dis:busy,f:()=>{closeMenu();parcelJob49(p)}});
  else if(p.kind==='church')add({t:tr('Klipp kyrkogårdens gräsmatta (90 kr)','Mow the churchyard lawn (90 kr)'),dis:busy,f:()=>{closeMenu();mowJob49(p)}});
  else if(p.kind==='sauna'&&HELD.kind==='fish'){const f=HELD.fish;const sp=f&&FISH_SP.find(q=>q.id===f.sp);add({t:tr(`Grilla ${sp?sp.sv:'fisken'} på grillen vid bastun`,`Grill the ${sp?sp.en:'fish'} on the grill by the sauna`),f:()=>{closeMenu();dropHeld();S.grilled49=(S.grilled49|0)+1;grill49();const e=A49.grill&&A49.grill.userData.ember;if(e){e.intensity=2.5;setTimeout(()=>e.intensity=0,20000)}
      toast(tr('Grillad fisk','Grilled fish'),tr('Det fräser på gallret. Du äter på bryggkanten med fötterna i vattnet.','It sizzles on the grill. You eat on the edge of the jetty with your feet in the water.'),'#ff9a3a')}})}
  if(busy&&A49.job)add({t:tr('Avbryt jobbet du har','Drop the job you have'),f:()=>{endJob49();closeMenu()}})});
// ---- photo mode (O): a free camera and a 90s film look
function photoOn49(){if(A49.photo||!S.playing||menuOpen||S.map)return;A49.photo={x:camera.position.x,y:camera.position.y,z:camera.position.z,yaw:0,pitch:0,paused:S.paused,drag:null};const d=new THREE.Vector3();camera.getWorldDirection(d);A49.photo.yaw=Math.atan2(d.x,-d.z);A49.photo.pitch=Math.asin(clamp(d.y,-1,1));S.paused=true;
  const ov=document.createElement('div');ov.id='photo49';ov.style.cssText='position:fixed;inset:0;z-index:20;pointer-events:none';ov.innerHTML='<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(20,10,0,.55) 100%)"></div><canvas id="grain49" style="position:absolute;inset:0;width:100%;height:100%;opacity:.13;mix-blend-mode:overlay"></canvas><div style="position:absolute;right:4%;bottom:6%;font:28px VT323,monospace;color:#ff8a1a;text-shadow:0 0 6px #ff5a00;letter-spacing:2px">\'94 6 17</div><div class="tt" style="position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:rgba(0,0,0,.7);color:#fff;padding:2px 10px;font-size:18px">'+tr('FOTO · WASD flytta · Q/Z upp/ner · dra med musen · Mellanslag tar bilden · O eller Esc avslutar','PHOTO · WASD move · Q/Z up/down · drag with the mouse · Space takes the photo · O or Esc leaves')+'</div>';
  document.body.appendChild(ov);A49.photo.ov=ov;renderer.domElement.style.filter='sepia(.22) saturate(.88) contrast(1.07) brightness(1.03)';for(const id of ['hud','toasts','goal48','act49','touch'])if($('#'+id))$('#'+id).style.visibility='hidden'}
function photoOff49(){const F=A49.photo;if(!F)return;A49.photo=null;S.paused=F.paused;F.ov.remove();renderer.domElement.style.filter='';for(const id of ['hud','toasts','goal48','act49','touch'])if($('#'+id))$('#'+id).style.visibility='';camInit=false}
function grain49(){const c=$('#grain49');if(!c)return;if(c.width!==320){c.width=320;c.height=200}const x=c.getContext('2d');const im=x.createImageData(320,200);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0)}
function snap49(){const src=renderer.domElement;const w=src.width,h=src.height;const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.filter='sepia(.22) saturate(.88) contrast(1.07) brightness(1.03)';x.drawImage(src,0,0);x.filter='none';
  const g=x.createRadialGradient(w/2,h/2,Math.min(w,h)*0.35,w/2,h/2,Math.max(w,h)*0.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,10,0,.55)');x.fillStyle=g;x.fillRect(0,0,w,h);
  const im=x.getImageData(0,0,w,h);for(let i=0;i<im.data.length;i+=4){const n=(Math.random()-0.5)*18;im.data[i]+=n;im.data[i+1]+=n;im.data[i+2]+=n}x.putImageData(im,0,0);
  x.font=`${Math.round(h*0.045)}px VT323, monospace`;x.fillStyle='#ff8a1a';x.shadowColor='#ff5a00';x.shadowBlur=8;x.textAlign='right';x.fillText("'94 6 17",w*0.96,h*0.94);
  const url=c.toDataURL('image/jpeg',0.9);S.photos49=(S.photos49|0)+1;const a=document.createElement('a');a.href=url;a.download=`lazyboy-1994-06-17-${S.photos49}.jpg`;document.body.appendChild(a);try{a.click()}catch(e){}a.remove();
  const pv=document.createElement('img');pv.src=url;pv.style.cssText='position:fixed;right:24px;top:24px;width:min(34vw,360px);border:10px solid #f4f0e6;border-bottom-width:34px;box-shadow:0 6px 24px rgba(0,0,0,.6);z-index:30;transform:rotate(2deg);transition:opacity 1s';document.body.appendChild(pv);setTimeout(()=>pv.style.opacity='0',3500);setTimeout(()=>pv.remove(),4600);
  if(AC){const t=AC.currentTime,b=AC.createBuffer(1,AC.sampleRate*0.12|0,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);const s=AC.createBufferSource();s.buffer=b;const gn=AC.createGain();gn.gain.value=0.25;s.connect(gn);gn.connect(master);s.start(t)}}
{const _rs=renderScene;renderScene=function(){_rs.apply(this,arguments);if(A49.photo&&A49.photo.snap){A49.photo.snap=false;try{snap49()}catch(e){console.error('snap49',e)}}}}
{const _uc=updateCamera;updateCamera=function(dt){const F=A49.photo;if(!F)return _uc.apply(this,arguments);const sp=(keys.shift?14:5)*dt;const fx=Math.sin(F.yaw),fz=-Math.cos(F.yaw);
  if(keys.up){F.x+=fx*sp;F.z+=fz*sp}if(keys.down){F.x-=fx*sp;F.z-=fz*sp}if(keys.left){F.x+=fz*sp;F.z-=fx*sp}if(keys.right){F.x-=fz*sp;F.z+=fx*sp}if(F.upK)F.y+=sp;if(F.dnK)F.y-=sp;
  const dx=F.x-P.x,dz=F.z-P.y,dd=Math.hypot(dx,dz);if(dd>60){F.x=P.x+dx/dd*60;F.z=P.y+dz/dd*60}F.y=clamp(F.y,Math.max(0.3,groundAt(F.x,F.z)+0.3),P.h+40);
  camera.position.set(F.x,F.y,F.z);camera.lookAt(F.x+Math.sin(F.yaw)*Math.cos(F.pitch),F.y+Math.sin(F.pitch),F.z-Math.cos(F.yaw)*Math.cos(F.pitch));if(Math.random()<0.5)grain49()}}
addEventListener('keydown',e=>{const ae=document.activeElement;if(ae&&/INPUT|TEXTAREA/.test(ae.tagName))return;const F=A49.photo;
  if(F){if(e.code==='KeyO'||e.code==='Escape'){photoOff49();e.preventDefault();e.stopImmediatePropagation();return}if(e.code==='Space'||e.code==='Enter'){if(!e.repeat)F.snap=true;e.preventDefault();e.stopImmediatePropagation();return}if(e.code==='KeyQ'){F.upK=true;e.stopImmediatePropagation()}if(e.code==='KeyZ'){F.dnK=true;e.stopImmediatePropagation()}
    if(!KEYMAP[e.code])e.stopImmediatePropagation();return}
  if(e.code==='KeyO'&&!e.repeat&&S.playing&&!menuOpen&&!S.heaven){photoOn49();e.preventDefault()}},true);
addEventListener('keyup',e=>{const F=A49.photo;if(!F)return;if(e.code==='KeyQ')F.upK=false;if(e.code==='KeyZ')F.dnK=false},true);
addEventListener('pointerdown',e=>{const F=A49.photo;if(!F)return;F.drag={x:e.clientX,y:e.clientY,yaw:F.yaw,p:F.pitch}},true);
addEventListener('pointermove',e=>{const F=A49.photo;if(!F||!F.drag)return;F.yaw=F.drag.yaw+(e.clientX-F.drag.x)*0.005;F.pitch=clamp(F.drag.p-(e.clientY-F.drag.y)*0.005,-1.4,1.4)},true);
addEventListener('pointerup',()=>{if(A49.photo)A49.photo.drag=null},true);
// ---- journal lines and the big map
const rally49={lines(){const out=[];const B=bests49();const cs=A49.courses.filter(c=>B[c.id]);if(cs.length)out.push({t:tr('Bästa tider: ','Best times: ')+cs.map(c=>`${c.name} ${tfmt49(B[c.id])}`).join(' · ')});
  const P2=S.pads49||{};const pads=A49.pads.filter(q=>P2[q.id]);if(pads.length)out.push({t:tr(`Landningsplatser: ${pads.length}/${A49.pads.length}, `,`Landing pads: ${pads.length}/${A49.pads.length}, `)+pads.map(q=>'★'.repeat(P2[q.id])).join(' ')});
  if(Array.isArray(S.board49)&&S.board49.length)out.push({t:tr('Gryningstavlan: ','Dawn board: ')+S.board49.map((f,i)=>{const sp=FISH_SP.find(q=>q.id===f.sp);return `${i+1}. ${sp?tr(sp.sv,sp.en):''} ${fmtKg(f.w)}`}).join(' · ')});
  const ex=[];if(S.sk49)ex.push(tr(`skejtrekord ${S.sk49.score}`,`skate best ${S.sk49.score}`));if(S.jobs49)ex.push(tr(`${S.jobs49} jobb utförda`,`${S.jobs49} jobs done`));if(S.grilled49)ex.push(tr(`${S.grilled49} fiskar grillade`,`${S.grilled49} fish grilled`));if(S.photos49)ex.push(tr(`${S.photos49} foton`,`${S.photos49} photos`));if(ex.length)out.push({t:ex.join(' · '),sub:1});
  if(!out.length)out.push({t:tr('Att göra: grusrally (kör genom startportarna), bojbanan och långloppet till Rindö med båt, landningsplatser för helikoptern, skejtrundor på Skejtarberget, tidningsrunda, paket och gräsklippning (fråga i butiker, vid bryggor och kyrkor), fisketävling i gryningen och O för foto.','To do: gravel rallies (drive through the start gates), the buoy course and the long run to Rindö by boat, helicopter landing pads, skate runs at Skejtarberget, the paper round, parcels and mowing (ask at shops, jetties and churches), the dawn fishing contest, and O for photos.'),sub:1});return out}};
{const _dm=drawMapTo;drawMapTo=function(c,cx,cy,z,big){_dm.apply(this,arguments);if(!S.playing)return;const g=c.getContext('2d'),w=c.width,h=c.height,D=devicePixelRatio||1;const toX=x=>(x-cx)*z+w/2,toY=y=>(y-cy)*z+h/2;
  for(const C of A49.courses){const s=C.pts[0];if(!discovered(s[0],s[1]))continue;const X=toX(s[0]),Y=toY(s[1]);if(X<0||Y<0||X>w||Y>h)continue;g.fillStyle='#000';g.fillRect(X-5*D,Y-5*D,10*D,10*D);for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#fff':C.kind==='land'?'#3ff3f3':'#ffc81e';g.fillRect(X-4*D+i*4*D,Y-4*D+j*4*D,4*D,4*D)}}
  for(const q of A49.pads){if(!discovered(q.x,q.y))continue;const X=toX(q.x),Y=toY(q.y);if(X<0||Y<0||X>w||Y>h)continue;g.fillStyle='#000';g.beginPath();g.arc(X,Y,5*D,0,TAU);g.fill();g.fillStyle='#ffe81a';g.font=`bold ${9*D}px monospace`;g.textAlign='center';g.fillText('H',X,Y+3*D)}
  const R=A49.race;if(R){const p=R.c.pts[R.i];if(p){g.strokeStyle='#3ff3f3';g.lineWidth=2*D;g.beginPath();g.arc(clamp(toX(p[0]),6,w-6),clamp(toY(p[1]),6,h-6),6*D,0,TAU);g.stroke()}}
  const J=A49.job;if(J&&J.targets)for(const t of J.targets){if(t.ok)continue;g.fillStyle=J.k==='paper'?'#ffe81a':'#ff9a3a';g.beginPath();g.arc(clamp(toX(t.x),5,w-5),clamp(toY(t.y),5,h-5),4*D,0,TAU);g.fill()}}}
{const _u=update;update=function(dt){_u.apply(this,arguments);if(!S.playing||S.paused)return;
  if(!A49.built&&worldReady){A49.built=true;try{buildCourses49()}catch(e){console.error('courses49',e)}try{buildPads49()}catch(e){console.error('pads49',e)}}
  try{updateRace49(dt)}catch(e){console.error('race49',e);A49.race=null}try{updatePads49(dt)}catch(e){console.error('pads49',e)}try{updateSkate49(dt)}catch(e){console.error('sk49',e);A49.sk=null}try{updateJob49(dt)}catch(e){console.error('job49',e);endJob49()}
  if(!A49.race&&!A49.sk&&!A49.job&&A49.el&&!A49.el.hidden)hud49('')}}

// ================= v50 (Jonas: add the ideas list) world and mood =================
// Weather (drizzle with wet roads and wipers, sea fog, wind with bigger waves, thunder at night), seasons picked on the
// start card (summer, Midsummer with a maypole, an August night with lanterns on a jetty, winter with snow, sea ice
// to walk on and short days), a quiet mystery told by answering machines, notes and the radio, more sound (wind in the
// pines, halyards, gulls, footsteps that follow the ground), stars and northern lights, and a stray dog.
const WX50={kind:'clear',left:60,rain:0,fog:0,wind:0,cloud:1,storm:0,tgt:{rain:0,fog:0,wind:0,cloud:1,storm:0},flashT:8,flash:0,windPh:0,snd:null};
const SEAS50={pick:'summer',cur:null};
const U50={uSnow50:{value:0},uWet50:{value:0},uIce50:{value:0},uStars50:{value:0},uAur50:{value:0},uWind50:{value:0}};
const WXK50={clear:{cloud:0.8},cloudy:{cloud:1.7},drizzle:{cloud:1.9,rain:0.6},fog:{cloud:1.3,fog:1},windy:{cloud:1.2,wind:1},storm:{cloud:2,rain:1,wind:0.8,storm:1},snow:{cloud:1.6,rain:0.7}};
function season50(){return S.season50||SEAS50.pick}
function wxPick50(){const s=season50(),t=S.time%1440,night=t<240||t>1320;const W=s==='winter'?{clear:3,cloudy:4,fog:2,windy:1,snow:4}:s==='august'?{clear:4,cloudy:3,drizzle:2,fog:2,windy:1,storm:night?2:0}:{clear:7,cloudy:3,drizzle:1.5,fog:1.5,windy:1.5,storm:night?1:0};
  let tot=0;for(const k in W)tot+=W[k];let r=Math.random()*tot;for(const k in W){r-=W[k];if(r<=0)return k}return 'clear'}
function setWx50(k,quiet){WX50.kind=k;S.wx50=k;const T=WXK50[k]||WXK50.clear;WX50.tgt={rain:T.rain||0,fog:T.fog||0,wind:T.wind||0,cloud:T.cloud||1,storm:T.storm||0};WX50.left=40+Math.random()*100;S.wxLeft50=WX50.left;
  if(!quiet){const N={clear:['Det klarnar upp','It is clearing up'],cloudy:['Det mulnar','Clouds are rolling in'],drizzle:['Duggregn','Drizzle'],fog:['Havsdimma','Sea fog'],windy:['Det blåser upp','The wind is picking up'],storm:['Åska i luften','Thunder in the air'],snow:['Det börjar snöa','It is starting to snow']}[k];if(N)toast(tr(N[0],N[1]),'','#9ab8c8')}}
// ---- shader patches: snow and wet ground, snow on roofs and trees, sea ice, wind on the water, stars and aurora
{const _gm=groundMat40;groundMat40=function(mat,wt){const r=_gm.apply(this,arguments);const _ob=mat.onBeforeCompile;mat.onBeforeCompile=sh=>{_ob(sh);sh.uniforms.uSnow50=U50.uSnow50;sh.uniforms.uWet50=U50.uWet50;
    sh.fragmentShader='uniform float uSnow50,uWet50;\n'+sh.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n  {float sn=uSnow50*(1.-0.45*wr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.9,0.92,0.96),sn);roughnessFactor=mix(roughnessFactor,0.75,sn);\n   float wt50=uWet50*(1.-uSnow50);diffuseColor.rgb*=1.-0.32*wt50;roughnessFactor=mix(roughnessFactor,0.18+0.3*(1.-wa),wt50*0.85);}')};return r}}
function snowMat50(m,amt){if(!m||m.userData.snow50)return;m.userData.snow50=1;const _ob=m.onBeforeCompile;m.onBeforeCompile=function(sh,rr){if(_ob)_ob.call(this,sh,rr);sh.uniforms.uSnow50=U50.uSnow50;sh.fragmentShader='uniform float uSnow50;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>\n  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.9,0.92,0.96),uSnow50*${amt.toFixed(2)});`)};const ck=m.customProgramCacheKey;m.customProgramCacheKey=function(){return (ck?ck.call(this):'')+'sn50'};m.needsUpdate=true}
function patchWater50(){if(patchWater50.done)return;patchWater50.done=true;Object.assign(waterUni,{uIce50:U50.uIce50,uWind50:U50.uWind50});let fs=waterMat.fragmentShader;
  fs='uniform float uIce50;uniform float uWind50;\n'+fs;
  const k='gl_FragColor=vec4(col,a);';if(fs.indexOf(k)>=0){fs=fs.replace(k,`{float wc=uWind50*smoothstep(0.62,0.8,texture2D(tNorm,p*0.06+vec2(t*0.05,t*0.03)).g)*smoothstep(1.,4.,depth);col+=vec3(0.55)*wc*length(uSunCol)/3.+vec3(0.18)*wc;
    vec3 ic=vec3(0.8,0.86,0.9)*(0.82+0.18*texture2D(tNorm,p*0.02).r)*(0.35+0.65*clamp(length(uSunCol)/2.,0.,1.))+vec3(0.06,0.07,0.09);ic=mix(ic,refl*0.6+ic*0.5,0.25);col=mix(col,ic,uIce50);a=mix(a,1.,uIce50);}\n    gl_FragColor=vec4(col,a);`)}
  // stronger normals in wind
  fs=fs.replace('vec3 nn=normalize(n1*0.55+n2*0.8+n3*0.25+vec3(0.,0.,1.2));','vec3 nn=normalize((n1*0.55+n2*0.8+n3*0.25)*(1.+uWind50*1.2)*(1.-uIce50*0.9)+vec3(0.,0.,1.2));');
  waterMat.fragmentShader=fs;waterMat.needsUpdate=true}
function patchSky50(){if(patchSky50.done)return;patchSky50.done=true;Object.assign(skyUni,{uStars50:U50.uStars50,uAur50:U50.uAur50});let fs=skyMat.fragmentShader;
  fs=fs.replace('varying vec3 vDir;void main(){','uniform float uStars50,uAur50;varying vec3 vDir;void main(){');
  fs=fs.replace('gl_FragColor=vec4(col,1.);',`if(uStars50>0.01&&d.y>0.){vec3 q=d/max(abs(d.x),max(abs(d.y),abs(d.z)))*260.;float h=h21(floor(q.xz)+floor(q.y)*13.7);float s=smoothstep(0.9965,1.,h)*(0.6+0.4*sin(uTime*3.+h*900.));
      float cl=smoothstep(0.48,0.78,fbm2(d.xz/(d.y+0.1)*1.17+vec2(uTime*0.0036,uTime*0.00135)))*uCloud;col+=vec3(0.95,0.97,1.)*s*uStars50*(1.-min(1.,cl*1.2))*smoothstep(0.02,0.2,d.y)*1.6;}
    if(uAur50>0.01&&d.y>0.03){vec2 ap=vec2(d.x/(d.y+0.25),-d.z/(d.y+0.25));float b=fbm2(vec2(ap.x*1.6+uTime*0.02,ap.y*0.4))*1.4;float band=smoothstep(0.08,0.,abs(ap.y-0.9-0.35*sin(ap.x*1.3+uTime*0.05)-b*0.3));
      float curt=band*smoothstep(0.,0.5,-d.z)*(0.6+0.4*sin(ap.x*14.+uTime*0.4+b*6.));col+=(vec3(0.1,0.95,0.45)*curt+vec3(0.5,0.1,0.6)*curt*smoothstep(0.25,0.6,d.y))*uAur50*0.6;}
    gl_FragColor=vec4(col,1.);`);skyMat.fragmentShader=fs;skyMat.needsUpdate=true}
// ---- seasons: the date, the sun, snow and ice
const SEASON_BASE50={summer:[1994,5,17],midsummer:[1994,5,24],august:[1994,7,12],winter:[1994,11,16]};
gameDate=function(){const b=SEASON_BASE50[season50()]||SEASON_BASE50.summer;return new Date(Date.UTC(b[0],b[1],b[2]+(S.day|0)))};
fmtMin=function(abs){const d=Math.floor(abs/1440),m=Math.floor(((abs%1440)+1440)%1440);const b=SEASON_BASE50[season50()]||SEASON_BASE50.summer;const wd=new Date(Date.UTC(b[0],b[1],b[2]+d)).getUTCDay();return (d>S.day?tx(WDAY[wd])+' ':'')+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
{const _sd=sunDirAt;sunDirAt=function(hours){const s=season50();if(s==='summer'||s==='midsummer')return _sd(hours);const dt=gameDate();const doy=Math.floor((dt-Date.UTC(dt.getUTCFullYear(),0,0))/864e5);
  const dec=23.44*Math.sin(TAU*(284+doy)/365)*Math.PI/180,lat=59.4*Math.PI/180;const solar=hours-(dt.getUTCMonth()>=3&&dt.getUTCMonth()<=8?0.777:-0.223);const H=(solar-12)*15*Math.PI/180;
  const sinEl=Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(H);const el=Math.asin(sinEl);const az=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(lat)-Math.tan(dec)*Math.cos(lat));
  return new THREE.Vector3(-Math.sin(az)*Math.cos(el),sinEl,Math.cos(az)*Math.cos(el)).normalize()}}
{const _sa=surfAt;surfAt=function(x,y,h){const r=_sa(x,y,h);if(U50.uIce50.value>0.5&&r<0.08&&groundAt(x,y)<0.08&&!onPier(x,y))return 0.08;return r}}
function applySeason50(){const s=season50();if(SEAS50.cur===s)return;SEAS50.cur=s;S.season50=s;const w=s==='winter';
  U50.uSnow50.value=w?0.88:0;U50.uIce50.value=w?1:0;for(const m of [M_ROOF,M_LEAF])snowMat50(m,m===M_ROOF?0.85:0.55);
  try{if(typeof GRASS!=='undefined'&&GRASS)GRASS.visible=!w}catch(e){}
  if(s==='midsummer')maypole50();if(s==='august')lanterns50();try{applyTime()}catch(e){}}
function maypole50(){if(SEAS50.pole)return;const h=POIS.find(q=>q.kind==='home'&&!q.big);if(!h)return;const sp=spot48(h.x,h.y,34)||[h.x+30,h.y];const g=new THREE.Group();
  const leaf=new THREE.MeshStandardMaterial({color:0x3f7a2a,roughness:0.9});const wood=new THREE.MeshStandardMaterial({color:0xc8b48a,roughness:0.8});
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,9,10),leaf);pole.position.y=4.5;g.add(pole);const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,3.4,8),leaf);bar.rotation.z=Math.PI/2;bar.position.y=7.2;g.add(bar);
  for(const sd of [-1,1]){const ring=new THREE.Mesh(new THREE.TorusGeometry(0.85,0.14,8,24),leaf);ring.position.set(sd*1.25,6.2,0);g.add(ring)}
  const fl=[0xffe040,0xffffff,0x6a4ad0,0xe0304a];for(let i=0;i<60;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,4),new THREE.MeshStandardMaterial({color:fl[i%4],roughness:0.7}));const a=Math.random()*TAU,y=Math.random();
    if(i<30){f.position.set(Math.cos(a)*0.19,y*8.6+0.2,Math.sin(a)*0.19)}else{const sd=i%2?1:-1;f.position.set(sd*1.25+Math.cos(a)*0.85,6.2+Math.sin(a)*0.85,0.12)}g.add(f)}
  const base=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.6,0.3,8),wood);base.position.y=0.15;g.add(base);g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.position.set(sp[0],groundAt(sp[0],sp[1]),sp[1]);scene.add(g);SEAS50.pole=g}
function lanterns50(){if(SEAS50.lan)return;const h=POIS.find(q=>q.kind==='home'&&!q.big)||{x:P.x,y:P.y};let best=null,bd=1e9;for(const p of PIERS){if(p.closed||p.len<12)continue;const d=Math.hypot(p.pts[0]-h.x,p.pts[1]-h.y);if(d<bd){bd=d;best=p}}if(!best)return;
  const g=new THREE.Group();const cols=[0xff5a2a,0xffc040,0xff3a6a,0xfff0a0,0x40b0ff];const pts=best.pts;const L=Math.min(best.len,40);let acc=0;const ax=pts[0],ay=pts[1],bx=pts[2],by=pts[3];const seg=Math.hypot(bx-ax,by-ay)||1;
  for(let i=0;i<14;i++){const s=Math.min(seg,L)*i/13;const x=ax+(bx-ax)/seg*s,y=ay+(by-ay)/seg*s;const m=new THREE.Mesh(new THREE.SphereGeometry(0.22,12,8),new THREE.MeshStandardMaterial({color:cols[i%5],emissive:cols[i%5],emissiveIntensity:0.9,roughness:0.6}));m.scale.y=1.3;m.position.set(x,PIER_H+2.1+Math.sin(i/13*Math.PI)*0.4,y);g.add(m)}
  for(const s of [0.25,0.75]){const l=new THREE.PointLight(0xffa050,1.4,14);l.position.set(ax+(bx-ax)*s*Math.min(1,L/seg),PIER_H+2,ay+(by-ay)*s*Math.min(1,L/seg));g.add(l);SEAS50.lights=(SEAS50.lights||[]).concat(l)}
  const tb=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.06,0.9),new THREE.MeshStandardMaterial({color:0xf4f0e6,roughness:0.8}));tb.position.set(ax+(bx-ax)/seg*4,PIER_H+0.75,ay+(by-ay)/seg*4);g.add(tb);
  for(let i=0;i<8;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.05,0.06),new THREE.MeshStandardMaterial({color:0xd0301a,roughness:0.6}));c.position.set(tb.position.x+(Math.random()-0.5)*1.2,tb.position.y+0.06,tb.position.z+(Math.random()-0.5)*0.5);c.rotation.y=Math.random()*3;g.add(c)}
  scene.add(g);SEAS50.lan=g}
// ---- precipitation: rain streaks or snowflakes round the camera
function precip50(){if(WX50.pr)return WX50.pr;const N=2600,pos=new Float32Array(N*6);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const m=new THREE.LineBasicMaterial({color:0xc8d4de,transparent:true,opacity:0.45,depthWrite:false});const L=new THREE.LineSegments(g,m);L.frustumCulled=false;L.renderOrder=6;scene.add(L);
  const seeds=new Float32Array(N*3);for(let i=0;i<N;i++){seeds[i*3]=Math.random()*40-20;seeds[i*3+1]=Math.random()*24;seeds[i*3+2]=Math.random()*40-20}WX50.pr={L,pos,seeds,N,g};return WX50.pr}
function updatePrecip50(dt){const amt=WX50.rain;const snow=season50()==='winter';if(amt<0.02&&!WX50.pr)return;const R=precip50();R.L.visible=amt>0.02&&!(P.mode==='car'&&CAM.mode!==3&&false);if(!R.L.visible)return;
  const n=Math.floor(R.N*Math.min(1,amt));R.g.setDrawRange(0,n*2);const cx=camera.position.x,cy=camera.position.y,cz=camera.position.z;const fall=snow?1.6:16,len=snow?0.06:0.55;const sx=snow?Math.sin(CLOCK.t*0.7)*0.6:WX50.wind*3;
  R.L.material.color.setHex(snow?0xffffff:0xc8d4de);R.L.material.opacity=snow?0.9:0.32+0.2*TOD.night*0;
  for(let i=0;i<n;i++){let y=R.seeds[i*3+1]-dt*fall*(0.8+(i%7)*0.05);if(y<0)y+=24;R.seeds[i*3+1]=y;R.seeds[i*3]+=sx*dt*(snow?(i%3-1):1);if(R.seeds[i*3]>20)R.seeds[i*3]-=40;if(R.seeds[i*3]<-20)R.seeds[i*3]+=40;
    const x=cx+R.seeds[i*3],z=cz+R.seeds[i*3+2],yy=cy-10+y;const k=i*6;R.pos[k]=x;R.pos[k+1]=yy;R.pos[k+2]=z;R.pos[k+3]=x+sx*0.03+(snow?0.04:0);R.pos[k+4]=yy+len;R.pos[k+5]=z}
  R.g.attributes.position.needsUpdate=true}
// wipers on the windscreen in first person in a car when it rains
function wipers50(){let w=document.getElementById('wipe50');const on=P.mode==='car'&&CAM.mode===3&&WX50.rain>0.15&&!A49.photo;if(!on){if(w)w.hidden=true;return}
  if(!w){w=document.createElement('div');w.id='wipe50';w.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden';w.innerHTML='<style>@keyframes wp50{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(-112deg)}}#wipe50 i{position:absolute;bottom:6%;width:44vw;height:5px;background:#111;border-radius:3px;transform-origin:0 50%;animation:wp50 1.6s ease-in-out infinite}</style><i style="left:14%"></i><i style="left:46%;animation-delay:.08s"></i>';document.body.appendChild(w)}w.hidden=false}
// ---- lightning and thunder
function noiseBurst50(dur,f,q,gain,type){if(!AC)return;const t=AC.currentTime,n=Math.floor(AC.sampleRate*dur),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;l=l*0.97+w*0.03;d[i]=(type==='brown'?l*6:w)*Math.pow(1-i/n,type==='brown'?1.5:3)}
  const s=AC.createBufferSource();s.buffer=b;const fl=AC.createBiquadFilter();fl.type=f>2000?'highpass':'bandpass';fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();g.gain.value=gain;s.connect(fl);fl.connect(g);g.connect(master);s.start(t)}
function updateStorm50(dt){if(WX50.storm<0.3){WX50.flash=0;return}WX50.flashT-=dt;if(WX50.flashT<=0){WX50.flashT=6+Math.random()*16;WX50.flash=1;const dist=0.8+Math.random()*3.5;setTimeout(()=>noiseBurst50(3.5,90,0.6,0.9/dist+0.2,'brown'),dist*1000)}
  if(WX50.flash>0){WX50.flash=Math.max(0,WX50.flash-dt*5);const f=WX50.flash;hemi.intensity+=f*2.5;let el=document.getElementById('flash50');if(!el){el=document.createElement('div');el.id='flash50';el.style.cssText='position:fixed;inset:0;background:#dfe8ff;pointer-events:none;z-index:3;opacity:0';document.body.appendChild(el)}el.style.opacity=(f*f*0.35).toFixed(3)}}
// ---- weather each frame, applied after the time of day has set the sky
{const _at=applyTime;applyTime=function(){_at.apply(this,arguments);const W=WX50;const oc=clamp((W.cloud-1)/1,0,1),fg=W.fog;const grey=new THREE.Color(0x9aa4aa).multiplyScalar(0.25+0.75*(1-TOD.night));
  skyUni.uHor.value.lerp(grey,Math.max(oc*0.45,fg*0.75));skyUni.uZen.value.lerp(grey,oc*0.55+fg*0.4);skyUni.uSun.value.multiplyScalar(1-oc*0.7-fg*0.5);sunL.intensity*=1-oc*0.6-fg*0.35;
  scene.fog.color.lerp(grey,Math.max(oc*0.4,fg));waterUni.uSunCol.value.multiplyScalar(1-oc*0.6);waterUni.uFogCol.value.copy(scene.fog.color);
  const s=season50();U50.uStars50.value=TOD.night*(1-fg);U50.uAur50.value=s==='winter'&&S.aur50?TOD.night*(1-oc):0;
  if(SEAS50.lights)for(const l of SEAS50.lights)l.intensity=1.4*TOD.night;if(SEAS50.lan)SEAS50.lan.children.forEach(m=>{if(m.material&&m.material.emissive)m.material.emissiveIntensity=0.15+0.9*TOD.night})}}
function updateWx50(dt){const W=WX50,T=W.tgt,k=Math.min(1,dt*0.08);for(const q of ['rain','fog','wind','cloud','storm'])W[q]+=(T[q]-W[q])*k;
  if(S.wx50&&S.wx50!==W.kind)setWx50(S.wx50,true);W.left-=dt*(1/0.5)*0.5;S.wxLeft50=W.left;if(W.left<=0)setWx50(wxPick50());
  skyUni.uCloud.value=W.cloud;scene.fog.density=0.00032*(1+W.fog*14+W.rain*1.5);U50.uWet50.value=Math.min(1,Math.max(U50.uWet50.value-dt*0.004,W.rain>0.2&&season50()!=='winter'?U50.uWet50.value+dt*0.02:0));U50.uWind50.value=W.wind;
  W.windPh+=dt*W.wind*1.5;updatePrecip50(dt);updateStorm50(dt);wipers50();
  // wind slows small boats a little
  if(P.veh&&P.mode==='boat'&&W.wind>0.3&&!(P.veh.kind2==='cb90'||P.veh.kind2==='speed'))P.spd*=1-W.wind*0.06*dt;
  // the sea is frozen in winter: boats stay where they are
  if(U50.uIce50.value>0.5&&P.mode==='boat'&&P.veh){P.spd*=0.8;if(!W.iceTold){W.iceTold=true;toast(tr('Isen ligger','The sea is frozen'),tr('Båten sitter fast i isen. Gå i land och gå över isen i stället.','The boat is stuck in the ice. Step ashore and walk across the ice instead.'),'#bfe0ff')}}}
{const _uc=updateCamera;updateCamera=function(dt){_uc.apply(this,arguments);TREE_UNI.uTime.value+=WX50.windPh}}
// ---- the quiet mystery: messages found in the order you explore
const MYST50={machine:[['Lasse, det är mamma. Alla ska ner till kajen klockan fyra. De säger att det finns plats för alla. Ta med en tröja. Ring mig.','Lasse, it\'s Mum. Everyone is going down to the quay at four. They say there\'s room for everybody. Bring a jumper. Ring me back.'],
    ['Det är jag. Du sover, va? Jag är inte arg. Vi väntar så länge vi kan. Ljuset är så konstigt i dag.','It\'s me. You\'re asleep, aren\'t you. I\'m not angry. We\'ll wait as long as we can. The light is so strange today.'],
    ['… detta är ett inspelat meddelande till alla hushåll i Vaxholms kommun. Lämna nycklarna i fordonen. Ta inget bagage. Det behövs inte …','… this is a recorded message to all households in Vaxholm. Leave the keys in your vehicles. Take no luggage. You won\'t need it …']],
  note:[['"Gått ner till kajen. Katten har fått mat. /B"','"Gone down to the quay. The cat has been fed. /B"'],['"Kalle! Glöm inte termosen. Mamma säger att vi inte kommer tillbaka, så ta den bra."','"Kalle! Don\'t forget the thermos. Mum says we\'re not coming back, so take the good one."'],
    ['"Till den som kommer efter: kaffet är nykokt, dörren är öppen, ta det du behöver."','"To whoever comes after us: the coffee is fresh, the door is open, take what you need."'],['"Färjkarlen säger att det inte kostar något den här gången."','"The ferryman says it doesn\'t cost anything this time."'],
    ['"Bertil, ljuset över Kastellet har formen av en dörr. Jag gick dit för att titta. Kom."','"Bertil, the light over the fortress is shaped like a door. I went to have a look. Come."'],['"Hittar du det här så försov du dig också. Var inte ledsen. Det var vackert. Gå till slutet av allt så får du se."','"If you find this, you overslept too. Don\'t be sad. It was beautiful. Walk to the end of everything and you\'ll see."']],
  radio:[['… hela Roslagen är … (brus) … inga köer vid broarna …','… all of Roslagen has been … (static) … no queues at the bridges …'],['… vi påminner om att sista avgången går när alla är ombord …','… a reminder that the last departure leaves when everyone is aboard …'],['… det här är Svea FM, vi spelar fortfarande, för någon kanske lyssnar. Hej, Lasse.','… this is Svea FM, still playing, because somebody might still be listening. Hello, Lasse.']]};
function myst50(){if(!S.myst50||typeof S.myst50!=='object')S.myst50={machine:0,note:0,radio:0,log:[]};return S.myst50}
function nextMyst50(kind){const M=myst50();const L=MYST50[kind];if(M[kind]>=L.length)return null;const t=L[M[kind]];M[kind]++;M.log.push(kind+':'+(M[kind]-1));newFind48&&newFind48();return tr(t[0],t[1])}
function buildNotes50(){if(SEAS50.notes)return;SEAS50.notes=true;const R=mulberry32(5050);const hs=BLD.filter(b=>b&&b.area>60&&b.area<220).sort(()=>R()-0.5);const out=[];
  for(const b of hs){if(out.length>=MYST50.note.length+2)break;if(out.some(o=>Math.hypot(o.x-b.cx,o.y-b.cy)<900))continue;const s=spot48(b.cx,b.cy,Math.sqrt(b.area)*0.6+1.2);if(!s)continue;out.push({x:s[0],y:s[1]})}
  for(const o of out)POIS.push({kind:'note50',name:tx(['Lapp på dörren','Note on the door']),x:o.x,y:o.y,r:2.6})}
{const _pl=poiLabel;poiLabel=function(p){if(p&&p.kind==='note50')return p.read?tr('Läs lappen på kylskåpet igen','Read the note on the fridge again'):tr('Dörren står öppen. Det sitter en lapp på kylskåpet','The door is open. There is a note on the fridge');if(p&&p.kind==='dog50')return tr('Klappa hunden','Pet the dog');return _pl.apply(this,arguments)}}
{const _ip=interactPOI;interactPOI=function(p){if(p&&p.kind==='note50'){if(!p.text){p.text=nextMyst50('note')||tr('Lappen är tom, bara en ritad sol.','The note is blank, just a drawing of a sun.');p.read=true}
    openMenu({page:'LAZY-TEXT 400',title:tr('LAPPEN PÅ KYLSKÅPET','THE NOTE ON THE FRIDGE'),lines:[{t:p.text}],opts:[{t:tr('Lägg tillbaka den','Put it back'),f:()=>closeMenu()}]});return true}return _ip.apply(this,arguments)}}
POIM48.adds.push((p,cfg)=>{if(p.kind==='home'&&!p.big){const M=myst50();cfg.opts.unshift({t:M.machine<MYST50.machine.length?tr('Lyssna på telefonsvararen (den blinkar)','Listen to the answering machine (it is blinking)'):tr('Telefonsvararen är tom','The answering machine is empty'),dis:M.machine>=MYST50.machine.length,f:()=>{const t=nextMyst50('machine');openMenu({page:'LAZY-TEXT 401',title:tr('TELEFONSVARAREN','THE ANSWERING MACHINE'),lines:[{t:tr('Pip.','Beep.'),sub:1},{t}],opts:[{t:tr('Tillbaka','Back'),f:()=>closeMenu()}]})}})}});
function updateRadioMyst50(dt){const M=myst50();if(M.radio>=MYST50.radio.length)return;const t=S.time%1440;if(!(t>1320||t<240))return;if(typeof radioLvl==='undefined'||radioLvl<0.1)return;
  SEAS50.rT=(SEAS50.rT||0)+dt;if(SEAS50.rT<90)return;SEAS50.rT=0;if(Math.random()<0.5){const txt=nextMyst50('radio');if(txt)toast(tr('Mellan stationerna, en röst','Between the stations, a voice'),txt,'#c8a0ff')}}
function mystLines50(){const M=myst50();if(!M.log.length)return [];return [{t:tr(`Spår av de andra: ${M.log.length} av ${MYST50.machine.length+MYST50.note.length+MYST50.radio.length}. `,`Traces of the others: ${M.log.length} of ${MYST50.machine.length+MYST50.note.length+MYST50.radio.length}. `)+M.log.slice(-2).map(k=>{const [a,i]=k.split(':');const t=MYST50[a][+i];return tr(t[0],t[1])}).join(' '),sub:1}]}
{const _l=rally49.lines;rally49.lines=function(){return _l.call(this).concat(mystLines50())}}
// ---- more sound: wind in the pines, halyards, gulls, footsteps
const SND50={stepT:0,tinkT:2,gullT:8,wind:null};
function windBed50(){if(SND50.wind||!AC)return;const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource();s.buffer=b;s.loop=true;
  const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=520;f.Q.value=0.6;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();
  const rf=AC.createBiquadFilter();rf.type='highpass';rf.frequency.value=2500;const rg=AC.createGain();rg.gain.value=0;s.connect(rf);rf.connect(rg);rg.connect(master);SND50.wind={g,f,rg}}
function tink50(){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=2200+Math.random()*1400;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.025,t+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t+0.35);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.4)}
function gull50(){if(!AC)return;const t=AC.currentTime;const n=2+Math.floor(Math.random()*3);for(let k=0;k<n;k++){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';const t0=t+k*0.32;const f0=1250+Math.random()*250;
  o.frequency.setValueAtTime(f0,t0);o.frequency.linearRampToValueAtTime(f0*0.62,t0+0.26);f.type='bandpass';f.frequency.value=1600;f.Q.value=2.5;g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(0.03,t0+0.03);g.gain.exponentialRampToValueAtTime(0.0001,t0+0.3);
  o.connect(f);f.connect(g);g.connect(master);o.start(t0);o.stop(t0+0.32)}}
function surf50(){if(onPier(P.x,P.y))return 'wood';const nr=nearRoad(P.x,P.y,1.5,null);if(nr&&nr.d<0.5)return nr.rd.paved?'asph':'grav';const k=Math.floor((P.y-REG.y0)/CS)*CW+Math.floor((P.x-REG.x0)/CS);const c=COV[k];
  if(U50.uSnow50.value>0.5)return 'snow';if(c===C_ROCK)return 'rock';if(c===C_PAVED)return 'asph';return 'grass'}
function footstep50(kind,run){if(!AC)return;const v=run?1.3:1;switch(kind){case 'wood':noiseBurst50(0.09,260,1.2,0.12*v);break;case 'grav':noiseBurst50(0.11,2600,0.8,0.05*v);break;case 'asph':noiseBurst50(0.05,1800,1.5,0.04*v);break;case 'rock':noiseBurst50(0.04,3200,1,0.035*v);break;case 'snow':noiseBurst50(0.16,900,0.7,0.05*v);break;default:noiseBurst50(0.08,700,0.8,0.025*v)}}
function updateSound50(dt){if(!AC||S.paused)return;windBed50();const W=SND50.wind;const k=Math.floor((P.y-REG.y0)/CS)*CW+Math.floor((P.x-REG.x0)/CS);const forest=COV[k]===C_FOREST?1:0.25;const inside=P.mode==='car'||(S.ride&&S.ride.kind==='bus');
  if(W){W.g.gain.setTargetAtTime((inside?0.25:1)*0.03*forest*(0.35+WX50.wind*1.4)*(0.75+0.25*Math.sin(CLOCK.t*0.3)),AC.currentTime,0.5);W.f.frequency.setTargetAtTime(420+WX50.wind*400,AC.currentTime,1);W.rg.gain.setTargetAtTime(WX50.rain*(inside?0.06:0.035)*(season50()==='winter'?0.15:1),AC.currentTime,0.5)}
  // halyards near boats at the jetties
  SND50.tinkT-=dt;if(SND50.tinkT<=0){SND50.tinkT=0.4+Math.random()*(2.5-WX50.wind*1.6);let n=0;for(const v of VEH)if(v.type==='boat'&&Math.abs(v.x-P.x)<45&&Math.abs(v.y-P.y)<45)n++;if(n>=2&&!inside)tink50()}
  // gulls over the water near the shore and the harbour
  SND50.gullT-=dt;if(SND50.gullT<=0){SND50.gullT=6+Math.random()*16;const nearWater=groundAt(P.x+30,P.y)<0||groundAt(P.x-30,P.y)<0||groundAt(P.x,P.y+30)<0||groundAt(P.x,P.y-30)<0;if(nearWater&&TOD.night<0.6&&!inside&&WX50.storm<0.3)gull50()}
  // footsteps
  if(P.mode==='foot'&&Math.abs(P.spd||0)>0.6&&P.h-surfAt(P.x,P.y,P.h)<0.15){const run=Math.abs(P.spd)>4;SND50.stepT-=dt;if(SND50.stepT<=0){SND50.stepT=run?0.3:0.48;footstep50(surf50(),run)}}else SND50.stepT=0.1}
// ---- animals: a stray dog, deer at the forest edge at dusk
ANI29.dog={belly:'#f0e4d0',coat:'#b07c46',back:'#8a5a30',legc:0xa87444,dark:0x1a1410,W:[[0,0.03],[0.08,0.11],[0.3,0.14],[0.6,0.13],[0.85,0.12],[1,0.04]],H:[[0,0.04],[0.08,0.13],[0.3,0.16],[0.6,0.14],[0.85,0.16],[1,0.05]],C:[[0,0.5],[0.5,0.5],[1,0.53]]};
SPECIES.dog={len:0.78,bh:0.32,bw:0.27,leg:0.4,neck:0.2,head:0.21,col:0xb07c46,belly:0xf0e4d0,walk:1.6,run:7.5,flee:0,scale:1};
const DOG50={x:0,y:0,a:0,spd:0,ph:0,m:null,st:'idle',t:3,poi:null};
function initDog50(){if(DOG50.m||DOG50.fail)return;const sup=POIS.filter(q=>q.kind==='super').sort((a,b)=>Math.hypot(a.x-300,a.y)-Math.hypot(b.x-300,b.y))[0];const s=sup?spot48(sup.x,sup.y,14):null;if(!s)return;
  DOG50.home={x:s[0],y:s[1]};DOG50.x=s[0];DOG50.y=s[1];if(S.dog50){DOG50.x=P.x+2;DOG50.y=P.y+2}DOG50.m=makeAnimalMesh('dog');if(!DOG50.m){DOG50.fail=1;return}DOG50.m.scale.setScalar(1);scene.add(DOG50.m);
  DOG50.poi={kind:'dog50',name:tx(['Hunden','The dog']),x:DOG50.x,y:DOG50.y,r:2.2};POIS.push(DOG50.poi)}
{const _ip=interactPOI;interactPOI=function(p){if(p&&p.kind==='dog50'){if(!S.dog50){if(S.sausage50||HELD.kind==='meat'){S.dog50=true;if(HELD.kind==='meat')dropHeld();chime48(true);toast(tr('En kompis','A friend'),tr('Hunden äter korven ur handen på dig och bestämmer sig: du är dess människa nu. Den följer med dig.','The dog eats the sausage from your hand and decides: you are its person now. It follows you.'),'#ffb347')}
      else toast(tr('Hunden','The dog'),tr('Den viftar på svansen men håller avstånd. Den ser hungrig ut. Korv finns på ICA och Coop.','It wags its tail but keeps its distance. It looks hungry. Sausages are sold at ICA and Coop.'),'#ffb347')}
    else{toast(tr('Bra hund','Good dog'),tr('Den lutar huvudet mot ditt knä.','It leans its head against your knee.'),'#ffb347');DOG50.st='sit';DOG50.t=4}return true}return _ip.apply(this,arguments)}}
POIM48.adds.push((p,cfg)=>{if(p.kind==='super')for(const o of cfg.opts){if(/korv|sausage/i.test(o.t)&&!o.d50){o.d50=1;const f=o.f;o.f=()=>{f();S.sausage50=true}}}});
function updateDog50(dt){if(!DOG50.m){if(worldReady)initDog50();return}const D=DOG50,m=D.m;const fol=S.dog50;const dP=Math.hypot(P.x-D.x,P.y-D.y);
  if(fol&&(P.veh||S.ride)){m.visible=false;D.x=P.x;D.y=P.y;D.hid=true;D.poi.x=1e9;return}if(D.hid){D.hid=false;D.x=P.x+Math.cos(P.a+2)*2;D.y=P.y+Math.sin(P.a+2)*2}
  if(dP>500&&!fol){m.visible=false;return}m.visible=true;let tx=D.x,ty=D.y,want=0;D.t-=dt;
  if(fol){if(dP>120){D.x=P.x-Math.cos(P.a)*3;D.y=P.y-Math.sin(P.a)*3}if(dP>3.2&&D.st!=='sit'){tx=P.x;ty=P.y;want=dP>9?D.spd+6*dt:Math.min(Math.abs(P.spd||0)+0.8,4)}if(D.t<=0&&D.st==='sit')D.st='idle'}
  else{if(D.t<=0){D.t=4+Math.random()*8;D.st=D.st==='walk'?'idle':'walk';const a=Math.random()*TAU;D.tx=D.home.x+Math.cos(a)*10;D.ty=D.home.y+Math.sin(a)*10}if(D.st==='walk'){tx=D.tx;ty=D.ty;want=1.4}if(dP<6&&!fol){tx=P.x;ty=P.y;want=dP>2.5?1.2:0}}
  const dx=tx-D.x,dy=ty-D.y,L=Math.hypot(dx,dy);if(L>0.3&&want>0){const ta=Math.atan2(dy,dx);let da=Math.atan2(Math.sin(ta-D.a),Math.cos(ta-D.a));D.a+=clamp(da,-4*dt,4*dt)}else want=0;
  D.spd+=(Math.min(want,SPECIES.dog.run)-D.spd)*Math.min(1,dt*3);const nx=D.x+Math.cos(D.a)*D.spd*dt,ny=D.y+Math.sin(D.a)*D.spd*dt;if(groundAt(nx,ny)>0.1||onPier(nx,ny)||U50.uIce50.value>0.5){D.x=nx;D.y=ny}
  m.position.set(D.x,surfAt(D.x,D.y,groundAt(D.x,D.y)+1),D.y);m.rotation.y=-D.a;D.ph+=dt*D.spd/(0.4*0.6);const u=m.userData;const amp=Math.min(0.6,D.spd*0.15);if(u&&u.legs)for(let i=0;i<4;i++)u.legs[i].rotation.z=Math.sin(D.ph+[0,Math.PI,Math.PI,0][i])*amp;
  if(u&&u.tail)u.tail.rotation.z=0.5+Math.sin(CLOCK.t*(fol?12:5))*0.35;if(u&&u.head)u.head.rotation.z=D.st==='sit'?0.25:0;D.poi.x=D.x;D.poi.y=D.y}
function updateDusk50(dt){const el=TOD.el;const dusk=el>-5&&el<4&&S.time%1440>900;SEAS50.dkT=(SEAS50.dkT||0)+dt;if(SEAS50.dkT<5)return;SEAS50.dkT=0;
  const mine=ANIMALS.filter(a=>a.dusk50);if(!dusk){for(const a of mine){if(a.mesh)scene.remove(a.mesh);ANIMALS.splice(ANIMALS.indexOf(a),1)}return}if(mine.length>=3||P.veh)return;
  for(let k=0;k<30;k++){const a=Math.random()*TAU,d=60+Math.random()*100;const x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;const c=Math.floor((y-REG.y0)/CS)*CW+Math.floor((x-REG.x0)/CS);if(COV[c]!==C_FOREST)continue;
    const ox=x+Math.cos(a+Math.PI)*12,oy=y+Math.sin(a+Math.PI)*12;const c2=Math.floor((oy-REG.y0)/CS)*CW+Math.floor((ox-REG.x0)/CS);if(COV[c2]===C_FOREST||groundAt(ox,oy)<0.8||buildingAt(ox,oy,4))continue;
    const isle=isleAt(ox,oy);if(!isle)continue;ANIMALS.push({kind:'deer',isle,x:ox,y:oy,a:Math.random()*TAU,spd:0,tx:ox,ty:oy,st:'idle',t:4+Math.random()*6,ph:Math.random()*10,graze:0,mesh:null,sp:SPECIES.deer,dusk50:true});break}}
// ---- the season picker on the start card
function seasonRow50(){const card=document.getElementById('pl47');if(!card||document.getElementById('seas50'))return;const row=document.createElement('div');row.className='row2';row.id='seas50';const lab=document.createElement('span');lab.style.color='var(--tt-cyan)';row.appendChild(lab);
  const OPTS=[['summer','Sommar','Summer'],['midsummer','Midsommar','Midsummer'],['august','Augustinatt','August night'],['winter','Vinter','Winter']];const bs=[];
  for(const [k,sv,en] of OPTS){const b=document.createElement('button');b.className='btn alt';b.dataset.k=k;b.onclick=()=>{SEAS50.pick=k;try{localStorage.setItem('lazyboy:season',k)}catch(e){}draw()};row.appendChild(b);bs.push([b,sv,en])}
  const note=document.createElement('p');note.style.cssText='color:#bbb;font-size:18px;margin:2px 12px';
  const draw=()=>{lab.textContent=tr('Årstid','Season');for(const [b,sv,en] of bs){b.textContent=tr(sv,en);b.classList.toggle('on',b.dataset.k===SEAS50.pick)}note.textContent=tr('Gäller nya spel. Ett sparat spel behåller sin årstid.','For new games. A saved game keeps its own season.')};
  card.parentNode.insertBefore(row,card.nextSibling);row.after(note);SEAS50.draw=draw;draw()}
try{SEAS50.pick=localStorage.getItem('lazyboy:season')||'summer'}catch(e){}
{const _al=applyLang;applyLang=function(){_al.apply(this,arguments);try{if(SEAS50.draw)SEAS50.draw()}catch(e){}}}
try{seasonRow50()}catch(e){console.error('seas50',e)}
// a fresh game takes the season from the start card; a saved one brings its own
{const _p=play47;play47=function(fresh){const had=S.season50;_p.apply(this,arguments);if(!SAVE47.cur)return;if(fresh||!had&&!S.season50)S.season50=SEAS50.pick;if(!S.season50)S.season50='summer';
  if(S.season50==='winter'&&S.aur50==null)S.aur50=Math.random()<0.6;if(!S.wx50)setWx50(S.season50==='winter'?'snow':'clear',true);applySeason50()}}
{const _u=update;update=function(dt){_u.apply(this,arguments);if(!S.playing||S.paused)return;try{patchWater50();patchSky50();if(SEAS50.cur!==season50())applySeason50();if(!SEAS50.notes&&worldReady)buildNotes50();updateWx50(dt);updateSound50(dt);updateDog50(dt);updateDusk50(dt);updateRadioMyst50(dt)}catch(e){console.error('v50',e)}}}
// ================= v51 (Jonas): vehicles. A manual gearbox if you want one (N, then X up and Z down), fuel that matters (the engine
// coughs near empty, a warning points to the pumps, a jerrycan from the pumps), a garage at every fuel station (repair, respray),
// the found mixtapes play in the car's tape deck (K), boats that feel different, indicators (, and .), a headlight flash (B) and a gamepad. =================
const V51={hud:null,ind:0,indA:0,indT:0,flash:0,cough:0,coughT:0,lowWarn:null,pad:null,padKeys:{},padBtn:[],tape:-1,tapeSt:-1};
function v51Hud(){if(V51.hud)return V51.hud;const d=document.createElement('div');d.id='hud51';
  d.style.cssText='position:fixed;right:14px;bottom:150px;z-index:20;font:700 15px/1.25 "VT323",monospace;color:#fff;text-shadow:0 1px 3px #000;text-align:right;pointer-events:none;white-space:pre';
  document.body.appendChild(d);V51.hud=d;return d}
function inVeh51(){const v=P.veh;return v&&!S.ride&&(P.mode==='car'||P.mode==='mc'||P.mode==='moped')?v:null}

// ---- manual gearbox: the v46 box still does the sound and the hand on the lever; here only who decides changes ----
function manual51(){return !!S.manual51}
{const _g=gearStep46;gearStep46=function(dt){if(manual51()&&GB46.on)GB46.cool=99;return _g(dt)}}
function gearKey51(d){if(!GB46.on||!manual51()||GB46.t>=0)return;const to=d>0?(GB46.g<=0?1:Math.min(5,GB46.g+1)):(GB46.g<=1?GB46.g:GB46.g-1);
  if(to!==GB46.g){gbShift46(to);GB46.cool=0}}
{const _u=update;update=function(dt){const v=P.veh,prev=P.spd;_u(dt);if(!S.playing||S.paused)return;
  try{if(manual51()&&GB46.on&&v&&P.veh===v&&GB46.g>0){const S2=v.spec||SPEC[P.mode]||SPEC.car,top=Math.max(25,(S2.max||38)*3.6),red=GB46.mc?10000:6000;
      const cap=(S2.max||38)*GR46[GB46.g-1]*1.04;if(P.spd>cap)P.spd=Math.max(cap,P.spd-dt*(2+(P.spd-cap)*1.5));
      const dv=P.spd-prev;if(dv>0){const r=gbRpm46(GB46.g,Math.abs(prev)*3.6,top,red)/red;let eff=r<0.18?0.3:r<0.4?0.6:r>1?0.2:1;
        if(GB46.t>=0&&GB46.t>GT46.reach&&GB46.t<GT46.bite)eff=0.1;P.spd=prev+dv*eff}}
    fuel51(dt,v,prev);boats51(dt,v,prev);ind51(dt)}catch(e){if(!V51.err){V51.err=1;console.error('v51',e)}}}}

// ---- fuel ----
function nearFuel51(boat){let b=null,bd=1e9;for(const p of POIS){if(p.kind!==(boat?'boatfuel':'fuel'))continue;const d=Math.hypot(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b=p}}return b?{p:b,d:bd}:null}
function dirName51(dx,dy){const a=Math.atan2(-dy,dx),i=((Math.round(a/(Math.PI/4))%8)+8)%8;
  return tr(['öster','nordost','norr','nordväst','väster','sydväst','söder','sydost'][i],['east','north-east','north','north-west','west','south-west','south','south-east'][i])}
function cough51(){if(!AC||!noiseBuf||!master)return;const t=AC.currentTime;for(let k=0;k<3;k++){const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=260;
  const g=AC.createGain(),t0=t+k*0.13;g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(0.16,t0+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t0+0.1);s.connect(f);f.connect(g);g.connect(master);s.start(t0,Math.random()*0.5);s.stop(t0+0.12)}}
function fuel51(dt,v,prev){if(!v||P.veh!==v||!(v.max>0)||v.fuel==null||S.ride)return;const motor=P.mode==='car'||P.mode==='mc'||P.mode==='moped'||P.mode==='boat';if(!motor)return;
  const f=v.fuel/v.max;
  // a jerrycan bought at the pumps is poured in as soon as the tank is dry
  if(v.fuel<1&&S.can51>0&&P.mode!=='boat'){S.can51--;v.fuel+=10;toast(tr('Dunken','The jerrycan'),tr('Du häller i tio liter ur dunken. Det räcker till macken.','You pour in ten litres from the can. Enough to reach the pumps.'),'#5cff5c');return}
  if(f<0.12&&f>0&&V51.lowWarn!==v){V51.lowWarn=v;const n=nearFuel51(P.mode==='boat');
    toast(tr('Snart tom tank','Nearly out of fuel'),n?tr(`Närmaste ${P.mode==='boat'?'sjömack':'mack'}: ${Math.round(n.d/10)*10} m åt ${dirName51(n.p.x-P.x,n.p.y-P.y)}.`,`Nearest ${P.mode==='boat'?'marine pumps':'pumps'}: ${Math.round(n.d/10)*10} m to the ${dirName51(n.p.x-P.x,n.p.y-P.y)}.`):'','#ffb020')}
  if(f>0.2&&V51.lowWarn===v)V51.lowWarn=null;
  // near empty the engine misses: no pull for a moment, a cough
  if(f<0.06&&f>0&&keys.up){V51.coughT-=dt;if(V51.coughT<=0){V51.coughT=0.8+Math.random()*2.5*(f/0.06+0.3);V51.cough=0.35+Math.random()*0.3;cough51()}}
  if(V51.cough>0){V51.cough-=dt;if(P.spd>prev)P.spd=prev-dt*0.6}}

// ---- boats that feel different: the Eka glides on, a speedboat slams over the chop ----
function boats51(dt,v,prev){if(!v||P.mode!=='boat'||P.veh!==v||S.ride)return;
  if(v.model==='Eka'){if(!keys.up&&!keys.down&&P.spd<prev)P.spd=prev-(prev-P.spd)*0.35}
  else if(v.kind2==='speed'||v.model==='Microfun'){const s=Math.abs(P.spd);if(s>9){V51.slam=(V51.slam||0)-dt*s*(0.12+(typeof WX50!=='undefined'?WX50.wind||0:0)*0.2);
    if(V51.slam<=0){V51.slam=1+Math.random()*1.6;shake=Math.max(shake,Math.min(0.5,s/40));if(typeof splash40==='function'&&Math.random()<0.6)splash40(P.x+Math.cos(P.a)*2,P.y+Math.sin(P.a)*2,0.4+s/30);
      if(AC&&noiseBuf){const t=AC.currentTime,b=AC.createBufferSource();b.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=420;const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.22,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+0.25);b.connect(f);f.connect(g);g.connect(master);b.start(t,Math.random()*0.5);b.stop(t+0.3)}}}}
  else if(v.big||v.kind2==='cb90'){}}

// ---- indicators and the headlight flash ----
const IND51={m:null,l:null,r:null};
function indMat51(){if(!IND51.m)IND51.m=new THREE.MeshBasicMaterial({color:0xffa020,transparent:true,opacity:1});return IND51.m}
function indLamps51(v){if(!v.mesh)return null;if(v.mesh.userData.ind51)return v.mesh.userData.ind51;const B=vehBox(v);if(!B)return null;
  const geo=new THREE.SphereGeometry(0.07,8,6),L=[],R=[];for(const x of [B.x1-0.05,B.x0+0.05])for(const s of [-1,1]){const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0xffa020}));
    m.position.set(x,B.y0+(B.y1-B.y0)*0.42,s<0?B.z0+0.04:B.z1-0.04);m.visible=false;v.mesh.add(m);(s<0?L:R).push(m)}
  return v.mesh.userData.ind51={L,R}}
function tick51(hi){if(!AC||!master)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=hi?1900:1500;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.025,t+0.002);g.gain.exponentialRampToValueAtTime(0.0001,t+0.025);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.03)}
function setInd51(d){const v=inVeh51();if(!v||v.type==='bike'||v.type==='skate')return;V51.ind=V51.ind===d?0:d;V51.indA=P.a;V51.indT=0;V51.turned=0;tick51(true)}
function ind51(dt){const v=inVeh51();const d=document.getElementById('hud51');
  if(!v){if(V51.indV&&V51.indV.mesh&&V51.indV.mesh.userData.ind51){const I=V51.indV.mesh.userData.ind51;[...I.L,...I.R].forEach(m=>m.visible=false)}V51.ind=0;V51.indV=null;
    if(d)d.textContent='';return}
  V51.indV=v;V51.flash=Math.max(0,V51.flash-dt);
  if(V51.ind){V51.indT+=dt;const on=(V51.indT%0.8)<0.4,was=((V51.indT-dt)%0.8)<0.4;if(on!==was)tick51(on);
    // it switches itself off once a turn is done
    const da=Math.abs(angDiff(V51.indA,P.a));if(da>0.9)V51.turned=1;if(V51.turned&&da<0.35||V51.turned&&da>2.2){V51.ind=0}
    const I=indLamps51(v);if(I){I.L.forEach(m=>m.visible=on&&V51.ind<0);I.R.forEach(m=>m.visible=on&&V51.ind>0)}}
  else{const I=v.mesh&&v.mesh.userData.ind51;if(I)[...I.L,...I.R].forEach(m=>m.visible=false)}
  const h=v51Hud();let s='';if(V51.ind){const on=(V51.indT%0.8)<0.4;s+=(V51.ind<0?(on?'◀':'◁')+'      ':'      '+(on?'▶':'▷'))+'\n'}
  if(GB46.on&&manual51())s+=tr('Växel ','Gear ')+(GB46.g<0?'R':GB46.g===0?'N':GB46.g)+tr(' · manuell',' · manual')+'\n';
  if(TAPE51.on)s+='▶ '+tapeName51()+'\n';if(S.can51>0&&v.max>0)s+=tr('Dunk: 10 l','Jerrycan: 10 l')+'\n';h.textContent=s}
{const _h=updateHeadlight;updateHeadlight=function(){_h();if(V51.flash>0&&HEADL&&P.veh&&(P.mode==='car'||P.mode==='mc'||P.mode==='moped')){const ca=Math.cos(P.a),sa=Math.sin(P.a);
  HEADL.intensity=Math.max(HEADL.intensity,1600*Math.min(1,V51.flash*6));HEADL.position.set(P.x+ca*2,P.h+0.8,P.y+sa*2);HEADL.target.position.set(P.x+ca*22,P.h-1,P.y+sa*22);HEADL.target.updateMatrixWorld()}}}

// ---- the tape deck: the mixtapes you have found play in any car ----
const TAPE51={on:false,i:-1,prevSt:0};
function myTapes51(){const have=new Set(col48());return COL48.filter(c=>c.k==='tape'&&have.has(c.id))}
function tapeName51(){const c=myTapes51()[TAPE51.i];return c?colName48(c):''}
function tapeKey51(){const v=inVeh51();if(!v||P.mode!=='car'){toast(tr('Kassettdäck','Tape deck'),tr('Det finns ett kassettdäck i varje bil.','There is a tape deck in every car.'));return}
  const T=myTapes51();if(!T.length){toast(tr('Inga band','No tapes'),tr('Du har inte hittat några blandband än. De ligger i sjöbodar.','You have not found any mixtapes yet. They lie in boathouses.'));return}
  if(!TAPE51.on){TAPE51.on=true;TAPE51.prevSt=station;TAPE51.i=0}else{TAPE51.i++;if(TAPE51.i>=T.length){tapeOff51(true);return}}
  clunk51();const n=T[TAPE51.i].n;setStation([0,3,2,4,1][n%5]);toast(tr('Kassett','Tape'),tapeName51())}
function tapeOff51(eject){if(!TAPE51.on)return;TAPE51.on=false;if(eject)clunk51();setStation(TAPE51.prevSt||0)}
function clunk51(){if(!AC||!noiseBuf)return;const t=AC.currentTime,s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=3;const g=AC.createGain();
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.08,t+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t+0.06);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.08)}
{const _n=newSong;newSong=function(){_n();if(TAPE51.on&&song){const c=myTapes51()[TAPE51.i];if(c){
  song.title=[[TAPES48[c.n][0],TAPES48[c.n][1]],['','']];song.artist=tr('ett blandband','a mixtape');
  const el=document.getElementById('r-st'),tk=document.getElementById('r-tick');if(el)el.textContent=tr('Kassett · ','Tape · ')+colName48(c);if(tk)tk.textContent=`♪ ${tx(song.title[0])}${tx(song.title[1])}  ·  ${tr('Bandsus och sommar.','Tape hiss and summer.')}  ·  `}}}}
{const _s=setRadioText;setRadioText=function(){_s();if(TAPE51.on){const el=document.getElementById('r-st');if(el)el.textContent=tr('Kassett · ','Tape · ')+tapeName51()}}}
{const _c=cycleRadio;cycleRadio=function(){if(TAPE51.on){tapeOff51(true);return}return _c.apply(this,arguments)}}
{const _u=update;update=function(dt){_u(dt);if(TAPE51.on&&(!P.veh||P.mode!=='car'||S.ride))tapeOff51(false);if(TAPE51.on&&AC&&hissGain)hissGain.gain.setTargetAtTime(0.004*radioLvl,AC.currentTime,0.3)}}

// ---- the garage at every fuel station: repair, respray, a jerrycan ----
const PAINT51=[[0xb8221c,['Röd','Red']],[0x1f3f8a,['Blå','Blue']],[0xe8e4d8,['Vit','White']],[0x1a1a1a,['Svart','Black']],[0x3d6b3a,['Grön','Green']],[0xc9a227,['Senapsgul','Mustard']],[0x8a8f96,['Silver','Silver']],[0x6b2b4a,['Vinröd','Wine red']]];
function garageVeh51(p){if(P.veh&&P.veh.type!=='boat'&&P.veh.type!=='heli')return P.veh;let b=null,bd=16;for(const v of VEH){if(v.type!=='car'&&v.type!=='mc'&&v.type!=='moped')continue;if(v.burnt||v.sunk)continue;
  const d=Math.hypot(v.x-p.x,v.y-p.y);if(d<bd){bd=d;b=v}}return b}
function vehName51(v){return v.model||(v.type==='mc'?tr('motorcykeln','the motorcycle'):tr('bilen','the car'))}
function repairCost51(v){const hp0=typeof vehHP0==='function'?vehHP0(v):100;const lost=v.hp!=null?Math.max(0,hp0-v.hp)/hp0:0;return Math.round(((v.dmg||0)*1.1+lost*400+(v.wreck?600:0))/10)*10}
function rebuild51(v){if(!v.mesh)return;if(v.mesh.userData.ind51)delete v.mesh.userData.ind51;scene.remove(v.mesh);v.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose()});v.mesh=vehMesh(v);scene.add(v.mesh);placeVeh(v);v._vb=null}
POIM48.adds.push((p,cfg)=>{if(p.kind!=='fuel')return;const v=garageVeh51(p);const add=o=>cfg.opts.splice(Math.max(0,cfg.opts.length-1),0,o);
  add({t:tr('Köp en dunk bensin (10 l, 95 kr)','Buy a jerrycan of fuel (10 l, 95 kr)'),dis:S.money<95||(S.can51||0)>=2,f:()=>{S.money-=95;S.can51=(S.can51||0)+1;toast(tr('Dunk','Jerrycan'),tr('Den hälls i av sig själv när tanken är tom.','It goes in by itself when the tank runs dry.'),'#5cff5c');closeMenu()}});
  if(!v)return;const cost=repairCost51(v);
  add({t:cost>0?tr(`Verkstaden: laga ${vehName51(v)} (${cost} kr)`,`Garage: repair ${vehName51(v)} (${cost} kr)`):tr(`Verkstaden: ${vehName51(v)} är hel`,`Garage: ${vehName51(v)} is fine`),dis:cost<=0||S.money<cost,
    f:()=>{S.money-=cost;v.dmg=0;if(typeof vehHP0==='function')v.hp=vehHP0(v);if(v.wreck){v.wreck=false;if(v.fuel!=null&&v.fuel<=0)v.fuel=Math.min(v.max||10,5)}v.fuse=null;rebuild51(v);
      toast(tr('Verkstaden','Garage'),tr('Bucklor uträtade, kylaren tät. Som ny, nästan.','Dents knocked out, radiator sealed. As good as new, nearly.'),'#5cff5c');closeMenu()}});
  if(v.col!=null&&v.type==='car')add({t:tr(`Verkstaden: lacka om ${vehName51(v)} (250 kr)`,`Garage: respray ${vehName51(v)} (250 kr)`),dis:S.money<250,f:()=>paintMenu51(v)})});
function paintMenu51(v){openMenu({page:'LAZY-TEXT 251',title:tr('LACKERING','RESPRAY'),lines:[{t:tr('Välj färg. 250 kr.','Pick a colour. 250 kr.')}],
  opts:PAINT51.map(([c,n])=>({t:tx(n),dis:S.money<250||v.col===c,f:()=>{S.money-=250;v.col=c;if(!S.paint51||typeof S.paint51!=='object')S.paint51={};if(v.k47)S.paint51[v.k47]=c;rebuild51(v);
    toast(tr('Omlackerad','Resprayed'),tr(`${vehName51(v)} är ${tx(n).toLowerCase()} nu.`,`${vehName51(v)} is ${tx(n).toLowerCase()} now.`),'#5cff5c');closeMenu()}}))})}
// a respray survives a reload: the colours are kept in S and put back after a save is loaded
{const _a=applySave47;applySave47=function(s){const r=_a.apply(this,arguments);try{const P5=S.paint51;if(P5&&typeof P5==='object')for(const v of VEH)if(v.k47&&P5[v.k47]!=null&&v.col!==P5[v.k47]){v.col=P5[v.k47];if(v.mesh)rebuild51(v)}}catch(e){console.error('paint51',e)}return r}}

// ---- keys ----
addEventListener('keydown',e=>{if(!S.playing||menuOpen||S.paused||e.repeat)return;const c=e.code;
  if(c==='KeyN'&&(P.mode==='car'||P.mode==='mc')&&P.veh){S.manual51=!S.manual51;toast(tr('Växellåda','Gearbox'),S.manual51?tr('Manuell: X växlar upp, Z ner.','Manual: X shifts up, Z down.'):tr('Automatisk.','Automatic.'))}
  else if(c==='KeyX'&&manual51())gearKey51(1);else if(c==='KeyZ'&&manual51()&&P.veh&&P.mode!=='heli')gearKey51(-1);
  else if(c==='Comma')setInd51(-1);else if(c==='Period')setInd51(1);
  else if(c==='KeyB'&&inVeh51()){V51.flash=0.35}
  else if(c==='KeyK')tapeKey51()});

// ---- gamepad: left stick steers, triggers drive, A uses, B jumps, X horn, Y camera, bumpers shift, Start pauses, Back map ----
const PAD51={on:false,prev:[],set:{}};
addEventListener('gamepadconnected',e=>{PAD51.on=true;toast(tr('Handkontroll','Gamepad'),tr('Ansluten. Vänster spak styr, avtryckarna gasar och bromsar.','Connected. Left stick steers, triggers drive and brake.'))});
function padKey51(k,on){if(on){keys[k]=true;PAD51.set[k]=1}else if(PAD51.set[k]){keys[k]=false;delete PAD51.set[k]}}
function padStep51(){if(!PAD51.on||!navigator.getGamepads)return;const gp=[...navigator.getGamepads()].find(g=>g&&g.connected);if(!gp)return;
  const ax=gp.axes||[],bt=gp.buttons||[],b=i=>!!(bt[i]&&(bt[i].pressed||bt[i].value>0.5)),press=i=>b(i)&&!PAD51.prev[i];
  const lx=ax[0]||0,ly=ax[1]||0,rt=bt[7]?bt[7].value:0,lt=bt[6]?bt[6].value:0,drive=!!P.veh;
  padKey51('left',lx<-0.35);padKey51('right',lx>0.35);padKey51('up',drive?rt>0.25||b(0)&&false:ly<-0.4||rt>0.25);padKey51('down',drive?lt>0.25:ly>0.4||lt>0.25);padKey51('shift',b(10)||(!drive&&rt>0.8));
  if(Math.abs(ax[2]||0)>0.2&&typeof CAM!=='undefined')CAM.yawOff=(CAM.yawOff||0)-(ax[2])*0.05;
  if(menuOpen){if(press(1))closeMenu();else if(press(12)||press(13)){const opts=[...document.querySelectorAll('#menu button:not([disabled])')];if(opts.length){PAD51.mi=((PAD51.mi||0)+(press(13)?1:-1)+opts.length)%opts.length;opts[PAD51.mi].focus()}}
    else if(press(0)){const f=document.activeElement;if(f&&f.closest&&f.closest('#menu'))f.click();else{const o=document.querySelector('#menu button:not([disabled])');if(o)o.click()}}}
  else if(S.playing){if(press(0))doInteract();if(press(1)&&(P.mode==='foot'||P.mode==='skate')){P.mode==='skate'?kickflip():jump()}if(press(2))horn();
    if(press(3)){CAM.mode=(CAM.mode+1)%3;CAM.yawOff=0}if(press(4))gearKey51(-1);if(press(5))gearKey51(1);if(press(14))setInd51(-1);if(press(15))setInd51(1);if(press(11)&&inVeh51())V51.flash=0.35;
    if(press(8))toggleMap();if(press(9))togglePause()}
  PAD51.prev=bt.map((x,i)=>b(i))}
(function padLoop51(){try{padStep51()}catch(e){}requestAnimationFrame(padLoop51)})();
// a vehicle boarded before its model was built (just after loading, or after a long jump) gets it built at once
{const _u=update;update=function(dt){_u(dt);const v=P.veh;if(v&&!v.mesh&&!v.big&&P.mode!=='heli'&&!S.ride){try{v.mesh=vehMesh(v);scene.add(v.mesh);placeVeh(v)}catch(e){if(!V51.merr){V51.merr=1;console.error('veh51',e)}}}}}
// ================= v52 (Jonas): comfort. A settings page (view distance, shadows, grass, mouse sensitivity, invert look, volumes),
// keys you can change, a key list on the pause screen, a quality step-down when the frame rate sinks, and a touch stick. =================
const SET52={view:1,shadows:true,grass:true,sens:1,invert:false,vol:1,radio:1,auto:true,keys:{}};
try{const o=JSON.parse(localStorage.getItem('lazyboy:settings')||'null');if(o&&typeof o==='object')Object.assign(SET52,o,{keys:Object.assign({},o.keys||{})})}catch(e){}
function saveSet52(){try{localStorage.setItem('lazyboy:settings',JSON.stringify(SET52))}catch(e){}}

// ---- applying them ----
function applySet52(){try{if(typeof sunL!=='undefined')sunL.castShadow=!!SET52.shadows&&GFX.high;if(GRASS)GRASS.visible=!!SET52.grass;
  if(AC&&master)master.gain.setTargetAtTime(0.85*SET52.vol,AC.currentTime,0.05);camera.far=14000*Math.max(0.5,SET52.view);camera.updateProjectionMatrix()}catch(e){console.error('set52',e)}}
// view distance: the fog is set fresh by the weather every frame, so it is scaled just for the draw
{const _r=renderScene;renderScene=function(){const f=scene.fog,d=f?f.density:0;if(f)f.density=d/Math.max(0.35,SET52.view);try{return _r.apply(this,arguments)}finally{if(f)f.density=d}}}
{const _g=updateGrass;updateGrass=function(){if(!SET52.grass){if(GRASS)GRASS.visible=false;return}const r=_g.apply(this,arguments);if(GRASS)GRASS.visible=true;return r}}
{const _t=toggleGfx;toggleGfx=function(){_t.apply(this,arguments);applySet52()}}
// the radio volume rides on the gain the radio code sets
function radioVol52(){if(!radioBus||radioBus.gain._set52)return;const g=radioBus.gain,orig=g.setTargetAtTime.bind(g);g._set52=1;g.setTargetAtTime=(v,t,c)=>orig(v*SET52.radio,t,c);g.value=g.value*SET52.radio}
{const _ia=initAudio;initAudio=function(){_ia.apply(this,arguments);try{radioVol52();applySet52()}catch(e){}}}

// mouse: every look handler moves the camera its own way, so the change is measured around them and scaled afterwards
const LOOK52={};
addEventListener('pointermove',e=>{if(!CAM.drag)return;LOOK52.a=P.a;LOOK52.vy=FPV43.vyaw;LOOK52.fp=FPV43.pitch;LOOK52.av=typeof AIM!=='undefined'?AIM.v:0;LOOK52.on=1},true);
addEventListener('pointermove',e=>{if(!LOOK52.on)return;LOOK52.on=0;const s=SET52.sens,inv=SET52.invert?-1:1;if(s===1&&inv===1)return;const D=CAM.drag;if(!D)return;
  P.a=LOOK52.a+(P.a-LOOK52.a)*s;FPV43.vyaw=LOOK52.vy+(FPV43.vyaw-LOOK52.vy)*s;FPV43.pitch=clamp(LOOK52.fp+(FPV43.pitch-LOOK52.fp)*s*inv,fpvInVeh45()?-1.3:-1.48,1.3);
  if(typeof AIM!=='undefined')AIM.v=clamp(LOOK52.av+(AIM.v-LOOK52.av)*s*inv,-0.6,0.75);
  if(D.yo!=null)CAM.yawOff=D.yo+(CAM.yawOff-D.yo)*s;if(D.p!=null)CAM.pitch=clamp(D.p+(CAM.pitch-D.p)*s*inv,0.05,1.25)});

// ---- keys you can change: a pressed key is passed on as the key the game expects ----
const ACT52=[['up','KeyW',['Framåt / gasa','Forward / throttle']],['down','KeyS',['Bakåt / broms','Back / brake']],['left','KeyA',['Vänster','Left']],['right','KeyD',['Höger','Right']],
  ['shift','ShiftLeft',['Spring / boost','Sprint / boost']],['use','KeyE',['Använd / kliv i','Use / get in']],['jump','Space',['Hoppa','Jump']],['radio','KeyR',['Byt kanal','Change station']],
  ['map','KeyM',['Karta','Map']],['horn','KeyH',['Tuta','Horn']],['cam','KeyC',['Kamera','Camera']],['pause','KeyP',['Paus','Pause']],['journal','KeyJ',['Dagbok','Journal']],
  ['photo','KeyO',['Fotoläge','Photo mode']],['tape','KeyK',['Kassett','Tape']],['gearbox','KeyN',['Manuell/automat','Manual/automatic']],['gup','KeyX',['Växla upp','Shift up']],
  ['gdn','KeyZ',['Växla ner','Shift down']],['indl','Comma',['Blinkers vänster','Indicate left']],['indr','Period',['Blinkers höger','Indicate right']],['flash','KeyB',['Helljusblink','Flash headlights']],['help','KeyI',['Hjälp','Help']]];
function bind52(id){const a=ACT52.find(x=>x[0]===id);return (SET52.keys&&SET52.keys[id])||a[1]}
function keyName52(c){if(!c)return '–';if(/^Key/.test(c))return c.slice(3);if(/^Digit/.test(c))return c.slice(5);
  return ({Space:tr('Mellanslag','Space'),ShiftLeft:'Shift',ShiftRight:'Shift',Comma:',',Period:'.',Minus:'-',Equal:'=',Semicolon:';',Quote:"'",Slash:'/',Backslash:'\\',BracketLeft:'[',BracketRight:']',Tab:'Tab',
    ControlLeft:'Ctrl',AltLeft:'Alt',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Enter:'Enter',Backspace:'⌫'})[c]||c}
function keyRev52(){const m={},hide=new Set();for(const [id,def] of ACT52){const b=bind52(id);if(b!==def){m[b]=def;hide.add(def)}}for(const k in m)hide.delete(k);return {m,hide}}
let REV52=keyRev52();
function passKey52(e){if(!e.isTrusted||KEYCAP52.id)return;const ae=document.activeElement;if(ae&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName))return;const R=REV52;const to=R.m[e.code];
  if(to){e.stopImmediatePropagation();e.preventDefault();const ev=new KeyboardEvent(e.type,{code:to,key:to==='Space'?' ':to.replace(/^Key/,'').toLowerCase(),repeat:e.repeat,bubbles:true,cancelable:true});window.dispatchEvent(ev);return}
  if(R.hide.has(e.code)){e.stopImmediatePropagation();e.preventDefault()}}
addEventListener('keydown',passKey52,true);addEventListener('keyup',passKey52,true);

// ---- the settings page ----
const KEYCAP52={id:null};
function setLine52(label,val){return {t:label+': '+val}}
function settings52(){const on=v=>v?tr('På','On'):tr('Av','Off'),pct=v=>Math.round(v*100)+' %';
  const view=SET52.view<0.8?tr('Kort','Short'):SET52.view<1.3?tr('Normal','Normal'):SET52.view<2?tr('Lång','Long'):tr('Mycket lång','Very long');
  openMenu({page:'LAZY-TEXT 190',title:tr('INSTÄLLNINGAR','SETTINGS'),set52:true,lines:[{t:tr('Sparas på den här datorn.','Kept on this computer.'),sub:true}],
    opts:[{t:tr('Siktsträcka: ','View distance: ')+view,f:()=>{SET52.view=SET52.view<0.8?1:SET52.view<1.3?1.6:SET52.view<2?2.4:0.6;saveSet52();applySet52();settings52()}},
      {t:tr('Skuggor: ','Shadows: ')+on(SET52.shadows),f:()=>{SET52.shadows=!SET52.shadows;saveSet52();applySet52();settings52()}},
      {t:tr('Gräs: ','Grass: ')+on(SET52.grass),f:()=>{SET52.grass=!SET52.grass;if(SET52.grass)grassAt={x:1e9,y:1e9};saveSet52();applySet52();settings52()}},
      {t:tr('Grafik: ','Graphics: ')+(GFX.high?tr('Hög','High'):tr('Låg','Low'))+tr(' (G)',' (G)'),f:()=>{toggleGfx();settings52()}},
      {t:tr('Sänk grafiken av sig själv när det går trögt: ','Lower the graphics by itself when it gets slow: ')+on(SET52.auto),f:()=>{SET52.auto=!SET52.auto;saveSet52();settings52()}},
      {t:tr('Muskänslighet: ','Mouse sensitivity: ')+pct(SET52.sens),f:()=>{const L=[0.5,0.75,1,1.4,2];SET52.sens=L[(L.indexOf(SET52.sens)+1)%L.length]||1;saveSet52();settings52()}},
      {t:tr('Inverterad upp/ner: ','Invert look up/down: ')+on(SET52.invert),f:()=>{SET52.invert=!SET52.invert;saveSet52();settings52()}},
      {t:tr('Volym: ','Volume: ')+pct(SET52.vol),f:()=>{const L=[0,0.25,0.5,0.75,1];SET52.vol=L[(L.indexOf(SET52.vol)+1)%L.length];saveSet52();applySet52();settings52()}},
      {t:tr('Radiovolym: ','Radio volume: ')+pct(SET52.radio),f:()=>{const L=[0,0.25,0.5,0.75,1];SET52.radio=L[(L.indexOf(SET52.radio)+1)%L.length];saveSet52();if(AC&&radioBus)radioBus.gain.value=0.34*SET52.radio*(radioLvl||0);settings52()}},
      {t:tr('Tangenter…','Keys…'),f:()=>keys52()}]})}
function keys52(){openMenu({page:'LAZY-TEXT 191',title:tr('TANGENTER','KEYS'),set52:true,lines:[{t:KEYCAP52.id?tr('Tryck den nya tangenten (Esc avbryter).','Press the new key (Esc cancels).'):tr('Klicka på en rad och tryck sedan den nya tangenten. Piltangenterna fungerar alltid.','Click a line, then press the new key. The arrow keys always work.'),sub:true}],
  opts:ACT52.map(([id,def,n])=>({t:tx(n)+': '+keyName52(bind52(id))+(KEYCAP52.id===id?'  ← ?':''),f:()=>{KEYCAP52.id=id;keys52()}})).concat([
    {t:tr('Återställ alla','Reset all'),f:()=>{SET52.keys={};REV52=keyRev52();saveSet52();keys52()}},{t:tr('Tillbaka','Back'),f:()=>{KEYCAP52.id=null;settings52()}}])})}
addEventListener('keydown',e=>{if(!KEYCAP52.id)return;e.stopImmediatePropagation();e.preventDefault();const id=KEYCAP52.id;KEYCAP52.id=null;
  if(e.code!=='Escape'&&!/^Arrow|^Digit|^Numpad/.test(e.code)){const def=ACT52.find(x=>x[0]===id)[1];
    // a key can only do one thing: whoever had it before gets its own key back
    for(const [o] of ACT52)if(o!==id&&bind52(o)===e.code){delete SET52.keys[o]}
    if(e.code===def)delete SET52.keys[id];else SET52.keys[id]=e.code;REV52=keyRev52();saveSet52()}
  keys52()},true);
// the settings and the key list on the pause screen
{const _om=openMenu;openMenu=function(cfg){if(cfg&&cfg.pause47&&cfg.opts&&!cfg.p52){cfg.p52=1;const keep=cfg.opts.length;
  cfg.opts.splice(Math.min(1,keep),0,{t:tr('Inställningar','Settings'),f:()=>settings52()},{t:tr('Visa tangenterna','Show the keys'),f:()=>keyList52()})}return _om.apply(this,arguments)}}
function keyList52(){const half=Math.ceil(ACT52.length/2),line=(a)=>tx(a[2])+'  '+keyName52(bind52(a[0]));
  openMenu({page:'LAZY-TEXT 192',title:tr('TANGENTER','KEYS'),set52:true,lines:ACT52.slice(0,half).map((a,i)=>{const L=keyName52(bind52(a[0])).padEnd(6,'\u00a0')+tx(a[2]);return {t:L.padEnd(30,'\u00a0')+(ACT52[i+half]?keyName52(bind52(ACT52[i+half][0])).padEnd(6,'\u00a0')+tx(ACT52[i+half][2]):'')}}).concat([{t:tr('Piltangenterna styr också. Esc stänger menyer. 1–9 väljer i menyer.','The arrow keys steer too. Esc closes menus. 1–9 pick in menus.'),sub:true}]),
    opts:[{t:tr('Ändra tangenter','Change keys'),f:()=>keys52()}]})}
// a settings menu opened from the pause screen goes back to the game when closed, like the pause screen
{const _cm=closeMenu;closeMenu=function(){const was=menuOpen&&menuOpen.set52;KEYCAP52.id=null;_cm.apply(this,arguments);if(!menuOpen){const m=document.getElementById('menu');if(m)m.style.zIndex=''}if(was&&S.paused&&typeof togglePause47==='function')togglePause47()}}

// a settings button on the start card too
function startBtn52(){const go=document.getElementById('go');if(!go||document.getElementById('set52b'))return;const b=document.createElement('button');b.id='set52b';b.type='button';b.className=go.className;
  b.style.cssText='margin-left:8px;opacity:.85';b.textContent=tr('Inställningar','Settings');b.onclick=e=>{e.preventDefault();const m=document.getElementById('menu');if(m)m.style.zIndex=40;settings52()};go.insertAdjacentElement('afterend',b)}
setTimeout(startBtn52,0);

// ---- quality step-down: when the frame rate stays low, the costly things go one at a time ----
const AQ52={t:0,n:0,acc:0,step:0,cool:20,last:performance.now()};
(function aqLoop52(){const now=performance.now(),dt=Math.min(1,(now-AQ52.last)/1000);AQ52.last=now;
  if(SET52.auto&&S.playing&&!S.paused&&!menuOpen&&!document.hidden&&worldReady){AQ52.acc+=dt;AQ52.n++;AQ52.cool-=dt;
    if(AQ52.acc>=4){const fps=AQ52.n/AQ52.acc;AQ52.acc=0;AQ52.n=0;
      if(fps<22&&AQ52.cool<=0){AQ52.cool=25;const st=[
        ()=>{if(SET52.view>1){SET52.view=1;return tr('kortare sikt','shorter view')}},
        ()=>{if(SET52.shadows&&GFX.high){SET52.shadows=false;return tr('inga skuggor','no shadows')}},
        ()=>{if(GFX.high){toggleGfx();return tr('låg grafik','low graphics')}},
        ()=>{if(SET52.grass){SET52.grass=false;return tr('inget gräs','no grass')}},
        ()=>{if(SET52.view>0.6){SET52.view=0.6;return tr('kort sikt','short view')}}];
        for(const f of st){const what=f();if(what){applySet52();saveSet52();toast(tr('Det går trögt','Running slowly'),tr(`Grafiken sänktes: ${what}. Ändra i Inställningar (P).`,`Lowered the graphics: ${what}. Change it in Settings (P).`),'#ffb020');break}}}}}
  else{AQ52.acc=0;AQ52.n=0}
  requestAnimationFrame(aqLoop52)})();

// ---- touch: a stick on the left half of the screen instead of four arrow buttons ----
const TS52={id:null,x:0,y:0,el:null,knob:null};
function touchStick52(){if(!isTouch||TS52.el)return;const el=document.createElement('div');el.id='stick52';
  el.style.cssText='position:fixed;left:24px;bottom:24px;width:132px;height:132px;border-radius:50%;background:rgba(0,0,0,.28);border:2px solid rgba(255,255,255,.35);z-index:30;touch-action:none';
  const k=document.createElement('div');k.style.cssText='position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.55)';el.appendChild(k);document.body.appendChild(el);TS52.el=el;TS52.knob=k;
  for(const id of ['#t-left','#t-right','#t-up','#t-down']){const b=document.querySelector(id);if(b)b.style.display='none'}
  const set=(dx,dy)=>{const r=Math.hypot(dx,dy),m=46,s=r>m?m/r:1;k.style.left=(41+dx*s)+'px';k.style.top=(41+dy*s)+'px';const nx=dx/m,ny=dy/m;
    keys.left=nx<-0.35;keys.right=nx>0.35;keys.up=ny<-0.3;keys.down=ny>0.45;keys.shift=Math.hypot(nx,ny)>1.6};
  el.addEventListener('pointerdown',e=>{e.preventDefault();TS52.id=e.pointerId;const r=el.getBoundingClientRect();TS52.x=r.left+r.width/2;TS52.y=r.top+r.height/2;el.setPointerCapture(e.pointerId);set(e.clientX-TS52.x,e.clientY-TS52.y)});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==TS52.id)return;e.preventDefault();set(e.clientX-TS52.x,e.clientY-TS52.y)});
  const end=e=>{if(e.pointerId!==TS52.id)return;TS52.id=null;set(0,0);keys.shift=false};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
setTimeout(touchStick52,0);
{const _u=update;update=function(dt){_u(dt);if(!AQ52.applied&&worldReady){AQ52.applied=1;applySet52()}}}

// ================= Vaxö skola (Jonas): the school on Vaxön at -402,-200, with a name board over the entrance =================
const VAXO52={x:-402,y:-200,done:false};
function addVaxo52(){VAXO52.done=true;let b=buildingAt(VAXO52.x,VAXO52.y,0.5);if(!b){let bd=30;for(const o of BLD){const d=Math.hypot(o.cx-VAXO52.x,o.cy-VAXO52.y);if(d<bd){bd=d;b=o}}}if(!b){console.warn('vaxo52: no building');return}
  const nr=nearRoad(b.cx,b.cy,120,null);const fx=nr?nr.x-b.cx:1,fy=nr?nr.y-b.cy:0,fl=Math.hypot(fx,fy)||1;const n=b.n,P2=b.pts;let E=null;
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<4)continue;let nx=(by-ay)/L,ny=-(bx-ax)/L;const mx=(ax+bx)/2,my=(ay+by)/2;
    if(buildingAt(mx+nx*0.6,my+ny*0.6,0)===b){nx=-nx;ny=-ny}const sc=(nx*fx+ny*fy)/fl*Math.min(1,L/10);if(!E||sc>E.sc)E={sc,mx,my,nx,ny,L}}
  if(!E)return;const f0=b.floor0!=null?b.floor0:groundAt(b.cx,b.cy)+0.4;const rot=Math.atan2(E.nx,E.ny);
  const W=Math.min(5,E.L*0.5),H=W*0.13,cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*H/W);const c=cv.getContext('2d');
  c.fillStyle='#f4f1e8';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#1d3b6e';c.textAlign='center';c.textBaseline='middle';c.font=`bold ${Math.round(cv.height*0.62)}px Helvetica,Arial,sans-serif`;
  c.fillText('VAXÖ SKOLA',cv.width/2,cv.height*0.54);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:t,roughness:0.6}));const wallH=b.height>0?b.height:(b.levels||2)*3;const hgt=wallH>4.5?3.05:Math.max(2.4,wallH-0.8);b.name='Vaxö skola';
  m.position.set(E.mx+E.nx*0.06,f0+hgt,E.my+E.ny*0.06);m.rotation.y=rot;scene.add(m);VAXO52.sign=m;
  let px=E.mx+E.nx*2,py=E.my+E.ny*2;for(let k=0;k<8&&buildingAt(px,py,0.4);k++){px+=E.nx;py+=E.ny}POIS.push({kind:'vaxo52',name:'Vaxö skola',x:px,y:py,r:5})}
{const _u=update;update=function(dt){_u(dt);if(!VAXO52.done&&worldReady&&typeof BLD!=='undefined'&&BLD.length){try{addVaxo52()}catch(e){console.error('vaxo52',e)}}}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='vaxo52')return tr('Gå fram till Vaxö skola','Walk up to Vaxö skola');return _l(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p&&p.kind==='vaxo52'){openMenu({page:'LAZY-TEXT 315 · VAXÖN',title:'VAXÖ SKOLA',
  lines:[{t:tr('Sommarlov. Skolgården är tom, gungorna rör sig lite i vinden och någon har glömt en fotboll vid staketet.','Summer holidays. The schoolyard is empty, the swings move a little in the wind and someone has left a football by the fence.')}],
  opts:[{t:tr('Titta in genom fönstret','Look in through the window'),f:()=>{closeMenu();toast('Vaxö skola',tr('Teckningar av båtar på väggen, en jordglob på hyllan och schemat för hösten uppsatt på tavlan.','Drawings of boats on the wall, a globe on the shelf and the autumn timetable pinned to the board.'),'#9ad0ff')}}]});return}return _ip.apply(this,arguments)}}
// ================= Getfoten Sjökrog (Jonas): the archipelago restaurant at 376,2561: a name board, a wooden deck out on the rock
// with tables and chairs, a white party tent over half of it, a flagpole, and a menu =================
const GET53={x:376,y:2561,done:false,g:null};
// a white house with a red tiled roof, like the real one
HOUSE_OV.push({x:381,y:2559,wall:'white',roofc:'tile'});
function addGetfoten53(){GET53.done=true;let b=buildingAt(GET53.x,GET53.y,0.5);if(!b){let bd=30;for(const o of BLD){const d=Math.hypot(o.cx-GET53.x,o.cy-GET53.y);if(d<bd){bd=d;b=o}}}
  if(!b){console.warn('getfoten53: no building');return}b.name='Getfoten Sjökrog';
  // the deck goes on the side that faces the water: the wall whose outside drops away the most
  const n=b.n,P2=b.pts;let E=null;
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<3.5)continue;let nx=(by-ay)/L,ny=-(bx-ax)/L;const mx=(ax+bx)/2,my=(ay+by)/2;
    if(buildingAt(mx+nx*0.6,my+ny*0.6,0)===b){nx=-nx;ny=-ny}let wet=0;for(const r of [10,20,35]){const h=groundAt(mx+nx*r,my+ny*r);if(h<0.3)wet+=1;wet+=Math.max(0,groundAt(mx,my)-h)*0.05}
    const sc=wet+Math.min(1,L/10)*0.5;if(!E||sc>E.sc)E={sc,mx,my,nx,ny,L,ax,ay,bx,by}}
  if(!E)return;const tx=-E.ny,ty=E.nx,f0=b.floor0!=null?b.floor0:groundAt(b.cx,b.cy)+0.4,rot=Math.atan2(E.nx,E.ny);
  const g=new THREE.Group();scene.add(g);GET53.g=g;const wood=mat(0x8a6a48,{roughness:0.85}),dark=mat(0x2a2a2a,{roughness:0.6}),white=mat(0xf4f4f0,{roughness:0.7}),cloth=mat(0xf2f2ee,{roughness:0.9,side:THREE.DoubleSide});
  const at=(u,v)=>[E.mx+tx*u+E.nx*v,E.my+ty*u+E.ny*v];const add=(m,u,v,h)=>{const [x,y]=at(u,v);m.position.set(x,h,y);m.rotation.y=rot;g.add(m);return m};
  // deck: along the wall, out over the rock; its surface level with the floor, posts down to the ground
  const DL=Math.min(18,Math.max(9,E.L+2)),DW=7.5,dh=f0-0.05;add(new THREE.Mesh(new THREE.BoxGeometry(DL,0.14,DW),wood),0,DW/2+0.1,dh-0.07);
  for(let u=-DL/2+0.4;u<=DL/2-0.3;u+=2.2)for(const v of [0.6,DW/2,DW-0.3]){const [x,y]=at(u,v+0.1);const gh=groundAt(x,y),len=Math.max(0.2,dh-gh+0.3);add(new THREE.Mesh(new THREE.BoxGeometry(0.14,len,0.14),wood),u,v+0.1,dh-0.14-len/2)}
  // railing on the three open sides, with a gap for the steps at one end
  const rail=(u0,v0,u1,v1)=>{const L=Math.hypot(u1-u0,v1-v0),a=Math.atan2(v1-v0,u1-u0);const m=new THREE.Mesh(new THREE.BoxGeometry(L,0.07,0.07),wood);const [x,y]=at((u0+u1)/2,(v0+v1)/2);m.position.set(x,dh+0.95,y);m.rotation.y=rot-a;g.add(m);
    for(let s=0;s<=L;s+=1.2){const [px,py]=at(u0+(u1-u0)*s/L,v0+(v1-v0)*s/L);const p=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.95,0.07),wood);p.position.set(px,dh+0.47,py);g.add(p)}};
  rail(-DL/2,DW+0.1,DL/2,DW+0.1);rail(DL/2,0.2,DL/2,DW+0.1);rail(-DL/2,2.2,-DL/2,DW+0.1);
  for(let k=0;k<4;k++)add(new THREE.Mesh(new THREE.BoxGeometry(0.34,0.14,1.8),wood),-DL/2-0.2-k*0.34,1.2,dh-0.2-k*0.2);
  // the white party tent over the far half of the deck
  const TL=DL*0.55,TW=DW-0.8,TH=2.3,tu=DL/2-TL/2-0.2,tv=DW/2+0.3;const tg=new THREE.Group();
  for(const s of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(TL,TH),cloth);w.position.set(0,TH/2,s*TW/2);tg.add(w);const e=new THREE.Mesh(new THREE.PlaneGeometry(TW,TH),cloth);e.rotation.y=Math.PI/2;e.position.set(s*TL/2,TH/2,0);tg.add(e)}
  // windows in the tent walls: clear panes with arched tops are too fine here, so a row of darker panels does it
  const win=mat(0xc8d0d4,{roughness:0.2,transparent:true,opacity:0.55});for(let u=-TL/2+0.9;u<TL/2-0.5;u+=1.5){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.1),win);p.position.set(u,1.25,TW/2+0.01);tg.add(p)}
  tg.rotation.y=rot;const [gx,gy]=at(tu,tv);tg.position.set(gx,dh,gy);g.add(tg);
  // the tent roof: a low gable, one triangular prism
  {const sh=new THREE.Shape();sh.moveTo(-TW/2-0.1,0);sh.lineTo(TW/2+0.1,0);sh.lineTo(0,0.95);sh.lineTo(-TW/2-0.1,0);
    const r=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:TL+0.2,bevelEnabled:false}),cloth);r.rotation.y=Math.PI/2;r.position.set(-TL/2-0.1,TH,0);tg.add(r)}
  // tables and chairs on the open part of the deck
  const tops=[];for(let u=-DL/2+1.6;u<tu-TL/2-0.6;u+=2.4)for(const v of [2.2,4.6,6.6]){if(v>DW-0.6)continue;tops.push([u,v])}
  for(const [u,v] of tops){add(new THREE.Mesh(new THREE.BoxGeometry(1.1,0.05,0.75),dark),u,v,dh+0.74);add(new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.72,6),dark),u,v,dh+0.37);
    for(const s of [-1,1]){add(new THREE.Mesh(new THREE.BoxGeometry(0.42,0.05,0.42),dark),u,v+s*0.62,dh+0.45);add(new THREE.Mesh(new THREE.BoxGeometry(0.42,0.45,0.04),dark),u,v+s*0.83,dh+0.7)}}
  // a tall flagpole on the rock with the Swedish flag
  {const [x,y]=at(-DL/2-3,DW*0.6);const gh=groundAt(x,y);const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.09,11,8),white);pole.position.set(x,gh+5.5,y);g.add(pole);
    const knob=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),mat(0xd4af37,{metalness:0.6,roughness:0.3}));knob.position.set(x,gh+11.05,y);g.add(knob);
    const cv=document.createElement('canvas');cv.width=160;cv.height=100;const c=cv.getContext('2d');c.fillStyle='#006aa7';c.fillRect(0,0,160,100);c.fillStyle='#fecc00';c.fillRect(50,0,20,100);c.fillRect(0,40,160,20);
    const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.0,8,1),new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:0.8}));
    fl.position.set(x+0.8,gh+10.4,y);g.add(fl);GET53.flag=fl;GET53.flag0=fl.geometry.attributes.position.array.slice()}
  // the name board on the wall above the deck
  {const W=Math.min(5.5,E.L*0.7),H=W*0.17,cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*H/W);const c=cv.getContext('2d');c.fillStyle='#f6f3ea';c.fillRect(0,0,cv.width,cv.height);
    c.strokeStyle='#1d2f52';c.lineWidth=8;c.strokeRect(10,10,cv.width-20,cv.height-20);c.fillStyle='#1d2f52';c.textAlign='center';c.textBaseline='middle';c.font=`bold ${Math.round(cv.height*0.5)}px Georgia,serif`;c.fillText('GETFOTEN SJÖKROG',cv.width/2,cv.height*0.55);
    const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:t,roughness:0.6}));add(m,Math.max(-E.L/2+W/2+0.3,tu-TL/2-W/2-0.4),0.06,f0+2.6)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  const [px,py]=at(-DL/2+1.2,3.4);POIS.push({kind:'getfoten53',name:'Getfoten Sjökrog',x:px,y:py,r:5})}
{const _u=update;update=function(dt){_u(dt);if(!GET53.done&&worldReady&&typeof BLD!=='undefined'&&BLD.length){try{addGetfoten53()}catch(e){console.error('getfoten53',e)}}
  // the flag flutters
  const F=GET53.flag;if(F&&Math.hypot(F.position.x-P.x,F.position.z-P.y)<250){const a=F.geometry.attributes.position,o=GET53.flag0,t=CLOCK.t,w=1+(typeof WX50!=='undefined'?WX50.wind||0:0);
    for(let i=0;i<a.count;i++){const x=o[i*3]+0.8;a.array[i*3+2]=Math.sin(t*4*w-x*3)*0.12*x}a.needsUpdate=true}}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='getfoten53')return tr('Gå in på Getfoten Sjökrog','Go into Getfoten Sjökrog');return _l(p)}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='getfoten53')return getMenu53(p);return _x(p)}}
function eat53(price,min,sv,en,item){if(!pay(price))return;advance(min);closeMenu();if(item)give(item);toast('Getfoten Sjökrog',tr(sv,en),'#9ad0ff')}
function getMenu53(){openMenu({page:'LAZY-TEXT 289 · SJÖKROGEN',title:'GETFOTEN SJÖKROG',
  lines:[{t:tr('Krogen ute på klipporna. Tältet är uppe, borden står på däcket och flaggan slår i vinden. Ingen i köket, men allt står framme och priserna sitter på griffeltavlan.','The inn out on the rocks. The tent is up, the tables stand on the deck and the flag snaps in the wind. Nobody in the kitchen, but everything is laid out and the prices are on the chalkboard.')}],
  opts:[{t:tr('Räksmörgås (85 kr)','Shrimp sandwich (85 kr)'),dis:S.money<85,f:()=>eat53(85,30,'Ett berg av räkor på ägg och sallad, med en citronklyfta. Du äter på däcket och tittar ut över fjärden.','A mountain of shrimp on egg and lettuce, with a wedge of lemon. You eat on the deck looking out over the bay.')},
    {t:tr('Fisksoppa med aioli (95 kr)','Fish soup with aioli (95 kr)'),dis:S.money<95,f:()=>eat53(95,35,'Het soppa med torsk, lax och musslor. Brödet är nybakat.','Hot soup with cod, salmon and mussels. The bread is freshly baked.')},
    {t:tr('Sill och potatis med snaps (75 kr)','Herring and potatoes with a schnapps (75 kr)'),dis:S.money<75,f:()=>{eat53(75,30,'Tre sorters sill, nypotatis och gräddfil. Snapsen går ner med en rysning.','Three kinds of herring, new potatoes and sour cream. The schnapps goes down with a shiver.')}},
    {t:tr('En stor stark (42 kr)','A large lager (42 kr)'),dis:S.money<42,f:()=>eat53(42,5,'Kall och skummande i ett högt glas.','Cold and foaming in a tall glass.','beer')},
    {t:tr('Kaffe och kanelbulle (28 kr)','Coffee and a cinnamon bun (28 kr)'),dis:S.money<28,f:()=>eat53(28,15,'Bryggkaffe i en tjock kopp och en bulle med pärlsocker.','Filter coffee in a thick cup and a bun with pearl sugar.','coffee')}]});return true}
// ================= Kajkanten (Jonas): the restaurant and pub by the Rindö ferry at 819,-127: a white house with a black roof,
// a glassed veranda towards the road, a dark name board along the eaves, a white railing, a flagpole, and a menu =================
const KAJ54={x:819,y:-127,done:false};
HOUSE_OV.push({x:819,y:-127,wall:'white',roofc:'black'});
function addKajkanten54(){KAJ54.done=true;let b=buildingAt(KAJ54.x,KAJ54.y,0.5);if(!b){let bd=25;for(const o of BLD){const d=Math.hypot(o.cx-KAJ54.x,o.cy-KAJ54.y);if(d<bd){bd=d;b=o}}}
  if(!b){console.warn('kaj54: no building');return}b.name='Kajkanten';
  // make sure the colours stick even if the override above did not match this footprint's centre
  if(!b.ov)b.ov={wall:'white',roofc:'black'};
  const nr=nearRoad(b.cx,b.cy,80,null);const fx=nr?nr.x-b.cx:1,fy=nr?nr.y-b.cy:0,fl=Math.hypot(fx,fy)||1;const n=b.n,P2=b.pts;let E=null;
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<3.5)continue;let nx=(by-ay)/L,ny=-(bx-ax)/L;const mx=(ax+bx)/2,my=(ay+by)/2;
    if(buildingAt(mx+nx*0.6,my+ny*0.6,0)===b){nx=-nx;ny=-ny}const sc=(nx*fx+ny*fy)/fl*Math.min(1,L/8);if(!E||sc>E.sc)E={sc,mx,my,nx,ny,L}}
  if(!E)return;const tx=-E.ny,ty=E.nx,f0=b.floor0!=null?b.floor0:groundAt(b.cx,b.cy)+0.4,rot=Math.atan2(E.nx,E.ny);
  const st=typeof styleOf==='function'?styleOf(b):{wallH:2.8};const wallH=st.wallH||2.8;
  const g=new THREE.Group();scene.add(g);const white=mat(0xf4f4f0,{roughness:0.6}),black=mat(0x1e1f22,{roughness:0.7}),glass=new THREE.MeshStandardMaterial({color:0x22303a,roughness:0.08,metalness:0.3,transparent:true,opacity:0.6}),deck=mat(0x7a6a58,{roughness:0.9});
  const at=(u,v)=>[E.mx+tx*u+E.nx*v,E.my+ty*u+E.ny*v];const add=(m,u,v,h)=>{const [x,y]=at(u,v);m.position.set(x,h,y);m.rotation.y=rot;g.add(m);return m};
  // the glassed veranda: a low box against the road side, glass between white posts, a flat black roof
  const VL=Math.min(E.L*0.62,11),VD=3,VH=2.5,vu=-E.L/2+VL/2+0.3;
  add(new THREE.Mesh(new THREE.BoxGeometry(VL,0.25,VD),white),vu,VD/2,f0-0.05);
  {let gm=f0;for(const u of [-VL/2,0,VL/2])for(const v of [0,VD/2,VD])gm=Math.min(gm,groundAt(...at(vu+u,v)));const ph=f0-0.15-gm+0.3;if(ph>0.05)add(new THREE.Mesh(new THREE.BoxGeometry(VL-0.1,ph,VD-0.1),mat(0x8c8c88,{roughness:0.9})),vu,VD/2,gm-0.3+ph/2)}
  add(new THREE.Mesh(new THREE.BoxGeometry(VL+0.3,0.18,VD+0.3),black),vu,VD/2+0.05,f0+VH+0.1);
  add(new THREE.Mesh(new THREE.BoxGeometry(VL,0.5,0.08),white),vu,VD,f0+0.3);for(const s of [-1,1])add(new THREE.Mesh(new THREE.BoxGeometry(0.08,0.5,VD),white),vu+s*VL/2,VD/2,f0+0.3);
  add(new THREE.Mesh(new THREE.BoxGeometry(VL,VH-0.6,0.03),glass),vu,VD,f0+0.55+(VH-0.6)/2);for(const s of [-1,1])add(new THREE.Mesh(new THREE.BoxGeometry(0.03,VH-0.6,VD),glass),vu+s*VL/2,VD/2,f0+0.55+(VH-0.6)/2);
  for(let u=-VL/2;u<=VL/2+0.01;u+=VL/Math.round(VL/0.9))add(new THREE.Mesh(new THREE.BoxGeometry(0.07,VH,0.09),white),vu+u,VD,f0+VH/2);
  for(let v=0.9;v<VD;v+=0.9)for(const s of [-1,1])add(new THREE.Mesh(new THREE.BoxGeometry(0.09,VH,0.07),white),vu+s*VL/2,v,f0+VH/2);
  // the name board along the eaves, dark with white script
  {const W=Math.min(E.L*0.55,7.5),H=0.95,cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*H/W);const c=cv.getContext('2d');c.fillStyle='#16181c';c.fillRect(0,0,cv.width,cv.height);
    c.fillStyle='#ffffff';c.textBaseline='middle';c.font=`bold ${Math.round(cv.height*0.3)}px Georgia,serif`;c.textAlign='left';c.fillText('Restaurang & Pub',cv.width*0.04,cv.height*0.4);
    c.font=`italic ${Math.round(cv.height*0.62)}px "Brush Script MT","Segoe Script",cursive`;c.textAlign='right';c.fillText('Kajkanten',cv.width*0.97,cv.height*0.5);
    c.font=`${Math.round(cv.height*0.14)}px Arial,sans-serif`;c.textAlign='left';c.fillText('LUNCH · PIZZA · GRILL · KAFFE',cv.width*0.04,cv.height*0.78);
    const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:t,roughness:0.5}));
    add(m,vu,VD+0.12,f0+VH+0.75);const back=new THREE.Mesh(new THREE.BoxGeometry(W,H,0.08),black);add(back,vu,VD+0.07,f0+VH+0.75)}
  // a white railing in front, with a gap and steps at the door
  {const RL=E.L+2,rv=VD+1.6,gap=[E.L*0.18,E.L*0.18+1.4];const seg=(u0,u1)=>{const L=u1-u0;if(L<0.3)return;for(const h of [0.45,0.9])add(new THREE.Mesh(new THREE.BoxGeometry(L,0.06,0.06),white),(u0+u1)/2,rv,groundAt(...at((u0+u1)/2,rv))+h);
      for(let u=u0;u<=u1+0.01;u+=1.1)add(new THREE.Mesh(new THREE.BoxGeometry(0.08,0.95,0.08),white),u,rv,groundAt(...at(u,rv))+0.47);
      for(let u=u0+0.55;u<u1;u+=1.1){const h0=groundAt(...at(u,rv));for(const s of [-1,1]){const x=new THREE.Mesh(new THREE.BoxGeometry(0.04,1.1,0.04),white);add(x,u,rv,h0+0.45);x.rotation.z=s*0.78}}};
    seg(-RL/2,gap[0]);seg(gap[1],RL/2);for(let k=0;k<3;k++)add(new THREE.Mesh(new THREE.BoxGeometry(1.4,0.15,0.32),white),(gap[0]+gap[1])/2,VD+0.2+k*0.32,f0-0.2-k*0.17)}
  // the flagpole at the end of the house
  {const [x,y]=at(-E.L/2-1.5,VD+1);const gh=groundAt(x,y);{const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.07,8,8),white);pole.position.set(x,gh+4,y);g.add(pole)}
    const cv=document.createElement('canvas');cv.width=160;cv.height=100;const c=cv.getContext('2d');c.fillStyle='#006aa7';c.fillRect(0,0,160,100);c.fillStyle='#fecc00';c.fillRect(50,0,20,100);c.fillRect(0,40,160,20);
    const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.8),new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:0.8}));fl.position.set(x+0.65,gh+7.5,y);g.add(fl)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  const [px,py]=at((E.L*0.18+E.L*0.18+1.4)/2,VD+2.4);POIS.push({kind:'kaj54',name:'Kajkanten',x:px,y:py,r:4.5})}
{const _u=update;update=function(dt){_u(dt);if(!KAJ54.done&&worldReady&&typeof BLD!=='undefined'&&BLD.length){try{addKajkanten54()}catch(e){console.error('kaj54',e)}}}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='kaj54')return tr('Gå in på Kajkanten','Go into Kajkanten');return _l(p)}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='kaj54')return kajMenu54(p);return _x(p)}}
function kajMenu54(){const eat=(price,min,sv,en,item)=>{if(!pay(price))return;advance(min);closeMenu();if(item)give(item);toast('Kajkanten',tr(sv,en),'#9ad0ff')};
  openMenu({page:'LAZY-TEXT 290 · RINDÖ SMEDJA',title:'RESTAURANG & PUB KAJKANTEN',
  lines:[{t:tr('Verandan vid färjeläget. Dagens lunch står på svarta tavlan, pizzaugnen är varm och det luktar grillkol. Ingen i kassan, men priserna står där.','The veranda by the ferry landing. Today\'s lunch is on the blackboard, the pizza oven is warm and it smells of charcoal. Nobody at the till, but the prices are up.')}],
  opts:[{t:tr('Dagens lunch: pannbiff med lök (59 kr)','Lunch of the day: beef patty with onions (59 kr)'),dis:S.money<59,f:()=>eat(59,30,'Pannbiff, stekt lök, kokt potatis och lingon. Salladsbuffén och kaffet ingår.','Beef patty, fried onions, boiled potatoes and lingonberries. Salad bar and coffee included.')},
    {t:tr('Pizza Kajkanten (65 kr)','Pizza Kajkanten (65 kr)'),dis:S.money<65,f:()=>eat(65,25,'Skinka, räkor och ananas. Du äter halva på verandan och tar med en bit.','Ham, shrimp and pineapple. You eat half on the veranda and take a slice along.','pizza')},
    {t:tr('Grillad korv med bröd (20 kr)','Grilled sausage in a bun (20 kr)'),dis:S.money<20,f:()=>eat(20,5,'Senap och ketchup, och rostad lök på toppen.','Mustard and ketchup, and crispy onions on top.')},
    {t:tr('En stor stark (39 kr)','A large lager (39 kr)'),dis:S.money<39,f:()=>eat(39,5,'Kall, i ett tjockt glas, medan färjan lägger till.','Cold, in a thick glass, while the ferry comes in.','beer')},
    {t:tr('Kaffe och en mjukglass (25 kr)','Coffee and a soft ice cream (25 kr)'),dis:S.money<25,f:()=>eat(25,10,'Glassen smälter fortare än du hinner äta den.','The ice cream melts faster than you can eat it.','coffee')}]});return true}
