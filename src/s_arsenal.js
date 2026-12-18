// ================= v24 (Jonas 2026-11-29): the red boathouse, the gun house with dynamite, the coastal cannon and dancing at Badholmen =================

// ---------- the red boathouse at x 1026, y -625 (traced from the aerial view: on the rocks, doors towards the water to the south-west) ----------
const BOATHOUSE2={x:1025.8,y:-625.2,a:2.21};
BFIX.add.push({x:BOATHOUSE2.x,y:BOATHOUSE2.y,a:BOATHOUSE2.a,r:[-2.6,-1.8,2.6,1.8],ov:{skip:true}});
function addBoathouse2(){const B=BOATHOUSE2;const g=new THREE.Group();const m=makeBoathouse(0.4);const base=Math.max(groundAt(B.x,B.y),0.25)+0.05;
  const deck=mat(0x7a6a56,{roughness:0.95}),post=mat(0x3a2e24,{roughness:0.9});
  g.add(m);g.add(bx(7.6,0.16,6.0,deck,0.9,-0.08,0));for(const x of [-2.6,0.9,4.5])for(const z of [-2.8,0,2.8])g.add(bx(0.2,2.4,0.2,post,x,-1.3,z));
  // a mooring ring and a rope on the deck edge by the doors
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.015,6,14),mat(0x2a2a2a,{metalness:0.7,roughness:0.4}));ring.position.set(4.6,0.05,1.6);ring.rotation.x=Math.PI/2;g.add(ring);
  g.position.set(B.x,base,B.y);g.rotation.y=-B.a;scene.add(mergeStatic(g))}

// ---------- explosions: dynamite and cannon shells ----------
const EXPLO={fx:[],craters:[],first:true};
function boom(x,y,pow){if(!AC)return;const d=Math.hypot(x-P.x,y-P.y);
  // far away blasts (a cannon shell landing out in the fairway) are a quiet, dull rumble, not a second full boom
  const far=clamp((d-80)/420,0,1);const v=clamp(1.25-d/900,0.04,1)*Math.min(1,0.5+pow*0.25)*(1-0.82*far);const t=AC.currentTime+Math.min(2,d/340);
  const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(2600-2200*far,t);f.frequency.exponentialRampToValueAtTime(80,t+1.9);
  const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.01);g.gain.exponentialRampToValueAtTime(0.0005,t+2.8);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+2.9);
  const o=AC.createOscillator();o.type='sine';o.frequency.setValueAtTime(75,t);o.frequency.exponentialRampToValueAtTime(26,t+0.9);const g2=AC.createGain();g2.gain.setValueAtTime(v*0.9,t);g2.gain.exponentialRampToValueAtTime(0.0005,t+1.3);o.connect(g2);g2.connect(master);o.start(t);o.stop(t+1.4)}
function debris(x,y,z,col,n,v0,up){const m=new THREE.MeshBasicMaterial({color:col});for(let i=0;i<n;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(0.05+Math.random()*0.09,5,4),m);o.position.set(x,y,z);scene.add(o);const a=Math.random()*TAU,v=v0*(0.3+Math.random());
  HELD.splash.push({o,vx:Math.cos(a)*v,vy:up*(0.5+Math.random()),vz:Math.sin(a)*v,life:1.4+Math.random()*1.2})}}
function explode(x,y,z,pow){const g=groundAt(x,z);const wet=g<-0.3&&y<0.6&&!onPier(x,z);
  boom(x,z,pow);const d=Math.hypot(x-P.x,z-P.y);shake=Math.max(shake,clamp(1.4*pow-d/45,0,1.6));
  if(wet){// a white column of water
    debris(x,0.1,z,0xe8f2f6,Math.round(26*pow),3*pow,9+5*pow);debris(x,0.1,z,0xcfe4f2,Math.round(16*pow),6*pow,4);if(typeof ripple==='function')ripple(x,z,3*pow);
    puff(x,0.6,z,0xf2f4f4,Math.round(5*pow),0.5*pow,1.6)}
  else{const fb=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:1,toneMapped:false,depthWrite:false}));fb.position.set(x,y+0.4*pow,z);scene.add(fb);
    EXPLO.fx.push({o:fb,t:0,life:0.45,s0:0.6*pow,s1:3.2*pow});
    const fl=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:0.9,toneMapped:false,depthWrite:false}));fl.position.copy(fb.position);scene.add(fl);EXPLO.fx.push({o:fl,t:0,life:0.12,s0:1.5*pow,s1:2.5*pow});
    debris(x,y+0.2,z,0x4a3a2a,Math.round(22*pow),4*pow,6+3*pow);debris(x,y+0.2,z,0x6a6a66,Math.round(8*pow),5*pow,5);
    puff(x,y+0.8*pow,z,0x3a3632,Math.round(8*pow),0.55*pow,1.3);puff(x,y+0.4,z,0x8a847a,Math.round(6*pow),0.45*pow,0.5);
    // a scorched crater
    const c=new THREE.Mesh(new THREE.CircleGeometry(1,18),new THREE.MeshBasicMaterial({color:0x17130f,transparent:true,opacity:0.72,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));c.rotation.x=-Math.PI/2;c.scale.setScalar(1.1*pow+Math.random()*0.3);c.position.set(x,Math.max(g,0)+0.06,z);scene.add(c);EXPLO.craters.push(c);if(EXPLO.craters.length>40)scene.remove(EXPLO.craters.shift())}
  // windows blow in, close by
  const R=14*pow;let nb=0;const cand=typeof bldIn==='function'?bldIn(x-R,z-R,x+R,z+R):BLD.filter(b=>Math.abs(b.cx-x)<R+30&&Math.abs(b.cy-z)<R+30);
  for(const b of cand){if(nb>40)break;const st=styleOf(b);if(st.kind==='skip'||b.custom)continue;const top=bldTop(b),f0=top-st.wallH;const P2=b.pts,n=b.n;
    for(let i=0;i<n&&nb<=40;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx2=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx2-ax,by-ay);if(L<1.5)continue;
      for(let u=0.3;u<L;u+=0.45){const wx=ax+(bx2-ax)*u/L,wz=ay+(by-ay)*u/L;const dd=Math.hypot(wx-x,wz-z);if(dd>R*(0.55+Math.random()*0.45))continue;
        for(let v=f0+0.9;v<top-0.2;v+=0.55){const W=windowAt(b,wx,v,wz);if(W&&breakGlass(W)){nb++;break}}}}}
  // animals: close ones fall, the rest run
  for(const A of ANIMALS){if(A.dead)continue;const da=Math.hypot(A.x-x,A.y-z);if(da<9*pow){A.dead=true;A.deadT=0;A.st='dead';A.spd=0;S.shot=(S.shot||0)+1;continue}
    if(da<500){A.st='flee';A.t=6+Math.random()*4;const aw=Math.atan2(A.y-z,A.x-x)+(Math.random()-0.5)*0.9;const fd=70+Math.random()*60;const tx2=A.x+Math.cos(aw)*fd,ty=A.y+Math.sin(aw)*fd;if(animalOK(A,tx2,ty)){A.tx=tx2;A.ty=ty}}}
  if(d<3.2*pow&&P.mode==='foot'&&!CANNON.on){P.vy=4+pow;P.h+=0.1;toast(tr('Öronen tjuter','Your ears are ringing'),tr('Det var lite för nära. Du ligger kvar en sekund och räknar fingrarna. Alla tio.','That was a bit too close. You lie still for a second and count your fingers. All ten.'),'#ff8040')}
  else if(EXPLO.first&&!CANNON.on){EXPLO.first=false;toast(tr('PANG!','BANG!'),tr('Det ekar mellan öarna. Måsarna lyfter från varenda skär.','It echoes between the islands. The gulls lift from every skerry.'),'#ff8040')}}
function updateExplo(dt){for(let i=EXPLO.fx.length-1;i>=0;i--){const e=EXPLO.fx[i];e.t+=dt;const f=e.t/e.life;if(f>=1){scene.remove(e.o);e.o.geometry.dispose();e.o.material.dispose();EXPLO.fx.splice(i,1);continue}
  e.o.scale.setScalar(lerp(e.s0,e.s1,Math.sqrt(f)));e.o.material.opacity=1-f*f;if(e.o.material.color)e.o.material.color.setRGB(1,0.75-0.45*f,0.35-0.3*f)}}

// ---------- dynamite ----------
ITEMS.dynamite={sv:'dynamitgubbe',en:'stick of dynamite'};
const DYN={list:[],lit:false,regive:0};
function makeDynamiteMesh(){const g=new THREE.Group();const red=mat(0xb8261c,{roughness:0.7}),pap=mat(0xd8cfb8,{roughness:0.9}),fuse=mat(0xe8e2d0,{roughness:0.9});
  const s=cyl(0.017,0.017,0.2,red,0,0.1,0,12);g.add(s);for(const y of [0.004,0.196])g.add(cyl(0.0175,0.0175,0.01,pap,0,y,0,12));
  const lab=cyl(0.0176,0.0176,0.05,mat(0x1a1a1a,{roughness:0.8}),0,0.1,0,12);g.add(lab);const f=cyl(0.003,0.003,0.07,fuse,0.006,0.23,0,5);f.rotation.z=-0.3;g.add(f);
  const tip=cyl(0.005,0.005,0.008,new THREE.MeshBasicMaterial({color:0xffb030,toneMapped:false}),0.016,0.262,0,6);tip.visible=false;g.add(tip);g.userData.tip=tip;return g}
{const _mk=makeItemMesh;makeItemMesh=function(k){return k==='dynamite'?makeDynamiteMesh():_mk(k)}}
THROW_L.dynamite=[['Stubinen fräser i gräset. Spring!','The fuse fizzes in the grass. Run!'],['Den rullar en bit och fräser. Täck öronen.','It rolls a little way and fizzes. Cover your ears.']];
function hiss(){if(!AC)return null;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=3500;const g=AC.createGain();g.gain.value=0.035;s.connect(f);f.connect(g);g.connect(master);s.start(t);return {s,g}}
{const _use=itemUse;itemUse=function(){if(CANNON.on){cannonFire();return}if(DANCE.on)return;
  if(HELD.kind==='dynamite'&&P.mode==='foot'&&!menuOpen){if(HELD.act>0)return;S.dyn=Math.max(0,(S.dyn||1)-1);DYN.lit=true;if(HELD.mesh&&HELD.mesh.userData.tip)HELD.mesh.userData.tip.visible=true;blip(2400,0.03);HELD.act=0.45;HELD.actKind='throw';HELD.pend=0.19;return}
  _use()}}
{const _th=throwHeld;throwHeld=function(){const k=HELD.kind;_th();if(k==='dynamite'&&DYN.lit){DYN.lit=false;const T=HELD.thrown[HELD.thrown.length-1];if(T&&T.k==='dynamite'){T.fuse=2.6;T.life=30;T.snd=hiss();DYN.list.push(T)}DYN.regive=0.7}}}
function updateDynamite(dt){if(DYN.regive>0){DYN.regive-=dt;if(DYN.regive<=0&&!HELD.kind&&S.dyn>0&&P.mode==='foot'&&!menuOpen){const h=HELD.hint;HELD.hint=true;give('dynamite');HELD.hint=h}}
  for(let i=DYN.list.length-1;i>=0;i--){const T=DYN.list[i];T.fuse-=dt;const p=T.m.position;
    if(Math.random()<dt*40){const sp=new THREE.Mesh(new THREE.SphereGeometry(0.012,4,3),new THREE.MeshBasicMaterial({color:Math.random()<0.5?0xffd040:0xff8020,toneMapped:false}));sp.position.set(p.x,Math.max(p.y,0)+0.1,p.z);scene.add(sp);HELD.splash.push({o:sp,vx:(Math.random()-0.5)*1.5,vy:1+Math.random()*1.5,vz:(Math.random()-0.5)*1.5,life:0.35})}
    if(T.fuse<=0){DYN.list.splice(i,1);if(T.snd){try{T.snd.s.stop()}catch(e){}}const k=HELD.thrown.indexOf(T);if(k>=0)HELD.thrown.splice(k,1);scene.remove(T.m);
      const gy=groundAt(p.x,p.z);explode(p.x,Math.max(p.y,gy,0),p.z,1)}}}

// ---------- the gun house at x 1185, y -406: full of guns and dynamite ----------
const ARSENAL={x:1184.9,y:-406.1,b:null};
function makeCrate(label,w,h,d){const g=new THREE.Group();const cv=document.createElement('canvas');cv.width=256;cv.height=128;const c=cv.getContext('2d');c.fillStyle='#8a6a44';c.fillRect(0,0,256,128);
  c.strokeStyle='#6a5034';c.lineWidth=3;for(let y=0;y<128;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(256,y);c.stroke()}c.fillStyle='#1a1410';c.font='bold 34px "Arial Black",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
  label.forEach((l,i)=>{c.font=i?'bold 18px Arial,sans-serif':'bold 40px "Arial Black",Arial,sans-serif';c.fillText(l,128,label.length>1?(i?92:48):64)});const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
  const side=new THREE.MeshStandardMaterial({map:t,roughness:0.9}),plain=mat(0x8a6a44,{roughness:0.9});const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[plain,plain,plain,plain,side,side]);m.position.y=h/2;m.castShadow=true;g.add(m);return g}
function addArsenal(){const b=BLD.find(q=>Math.hypot(q.cx-ARSENAL.x,q.cy-ARSENAL.y)<1.5);if(!b)return;ARSENAL.b=b;const st=styleOf(b);const P2=b.pts,n=b.n;bldTop(b);const f0=b.floor0;
  const nr=nearRoad(b.cx,b.cy,60,null);const gx=nr?nr.x:b.cx+5,gy=nr?nr.y:b.cy;let E=null;
  for(let k=0;k<n;k++){const j=(k+1)%n;const ax=P2[2*k],ay=P2[2*k+1],bx2=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx2-ax,by-ay);if(L<1.8)continue;let nx=(by-ay)/L,ny=-(bx2-ax)/L;const mx=(ax+bx2)/2,my=(ay+by)/2;if(pip(P2,n,mx+nx*0.3,my+ny*0.3)){nx=-nx;ny=-ny}
    const fx=gx-mx,fy=gy-my,fl=Math.hypot(fx,fy)||1;const sc=(fx*nx+fy*ny)/fl;if(!E||sc>E.sc)E={sc,mx,my,nx,ny,L,ux:(bx2-ax)/L,uy:(by-ay)/L}}
  if(!E)return;const g=new THREE.Group();const dark=mat(0x0a0908,{roughness:1});const dw=0.9,dh=Math.min(1.9,st.wallH-0.3);const ry=Math.atan2(E.nx,E.ny);
  const hole=new THREE.Mesh(new THREE.BoxGeometry(dw,dh,0.06),dark);hole.position.set(E.mx+E.nx*0.02,f0+dh/2,E.my+E.ny*0.02);hole.rotation.y=ry;g.add(hole);
  const door=new THREE.Group();const leaf=new THREE.Mesh(new THREE.BoxGeometry(dw,dh,0.045),mat(0xe4e2da,{roughness:0.85}));leaf.position.set(dw/2,dh/2,0);door.add(leaf);
  // the lock has been forced: a broken hasp hangs off the frame
  const hasp=bx(0.04,0.14,0.02,mat(0x3a3a3a,{metalness:0.7,roughness:0.5}),dw-0.08,dh*0.55,0.035);hasp.rotation.z=0.6;door.add(hasp);
  const hx=E.mx-E.ux*dw/2+E.nx*0.05,hy=E.my-E.uy*dw/2+E.ny*0.05;door.position.set(hx,f0,hy);const sw=(E.nx*E.uy-E.ny*E.ux)>0?1:-1;door.rotation.y=Math.atan2(-E.uy,E.ux)+0.95*sw;g.add(door);
  // outside the door: a crate of dynamite with sticks on top, an ammunition box and a rack of rifles against the wall
  const side=(s,t)=>[E.mx+E.ux*s+E.nx*t,E.my+E.uy*s+E.ny*t];
  {const [x,y]=side(dw/2+0.9,0.6);const c=makeCrate(['DYNAMIT','NITROGLYCERIN AB · 50 ST'],0.9,0.5,0.55);c.position.set(x,groundAt(x,y),y);c.rotation.y=ry+Math.PI/2;g.add(c);
    const red=mat(0xb8261c,{roughness:0.7});for(let i=0;i<6;i++){const s=cyl(0.017,0.017,0.2,red,0,0,0,10);s.rotation.z=Math.PI/2;s.rotation.y=0.2*(i%3);const o=new THREE.Group();o.add(s);o.position.set(x+(i%3-1)*0.11,groundAt(x,y)+0.52+Math.floor(i/3)*0.035,y+(Math.floor(i/3)-0.5)*0.09);g.add(o)}}
  {const [x,y]=side(dw/2+0.85,1.45);const c=makeCrate(['AMMUNITION','6,5 × 55'],0.6,0.32,0.4);c.position.set(x,groundAt(x,y),y);c.rotation.y=ry+0.3;g.add(c)}
  {for(let i=0;i<4;i++){const [x,y]=side(-dw/2-0.4-i*0.32,0.18);const r=makeRifleMesh();r.rotation.set(0,0,Math.PI/2-0.22);const o=new THREE.Group();o.add(r);o.position.set(x,groundAt(x,y)+0.52,y);o.rotation.y=ry+Math.PI/2;g.add(o)}
    const [x,y]=side(-dw/2-0.88,0.06);g.add(bx(1.3,0.06,0.12,mat(0x6a4a2a,{roughness:0.8}),0,0,0));g.children[g.children.length-1].position.set(x,f0+1.1,y);g.children[g.children.length-1].rotation.y=ry+Math.PI/2}
  scene.add(g);ARSENAL.g=g;const px=E.mx+E.nx*1.3,py=E.my+E.ny*1.3;POIS.push({kind:'arsenal',name:tr('Vapenförrådet','The gun store'),x:px,y:py,r:2.8})}
function arsenalMenu(){openMenu({page:'LAZY-TEXT 331',title:tr('VAPENFÖRRÅDET','THE GUN STORE'),lines:[{t:tr('Hänglåset är uppbrutet. Innanför är väggarna täckta av vapen från golv till tak: älgstudsare, hagelgevär, en gammal Mauser m/96 och en kulsprutepistol utan slutstycke. På golvet står trälådor märkta DYNAMIT och kartonger med patroner.','The padlock has been forced. Inside, the walls are covered in guns from floor to ceiling: hunting rifles, shotguns, an old Mauser m/96 and a submachine gun without its bolt. Wooden crates marked DYNAMITE and boxes of cartridges stand on the floor.'),sub:1},
    {t:tr(`Du har ${S.ammo||0} patroner och ${S.dyn||0} dynamitgubbar.`,`You have ${S.ammo||0} cartridges and ${S.dyn||0} sticks of dynamite.`),sub:1}],opts:[
  {t:tr('Ta tio dynamitgubbar','Take ten sticks of dynamite'),f:()=>{closeMenu();S.dyn=(S.dyn||0)+10;give('dynamite');blip(660,0.05);
    toast(tr('Dynamit','Dynamite'),tr(`${S.dyn} dynamitgubbar. F tänder stubinen och kastar. Den smäller efter knappt tre sekunder, så spring. Fönster går sönder och djuren faller.`,`${S.dyn} sticks of dynamite. F lights the fuse and throws. It goes off after almost three seconds, so run. Windows break and animals fall.`),'#ff6030')}},
  {t:tr('Ta en älgstudsare och 30 patroner','Take a hunting rifle and 30 cartridges'),f:()=>{closeMenu();S.ammo=(S.ammo||0)+30;give('rifle');boltSound(0);
    toast(tr('Älgstudsaren','The hunting rifle'),tr(`Laddad. ${S.ammo} patroner. F skjuter, dra med musen för att sikta upp och ner.`,`Loaded. ${S.ammo} cartridges. F fires, drag the mouse to aim up and down.`),'#ffb040')}},
  {t:tr('Fyll fickorna med patroner (30 st)','Fill your pockets with cartridges (30)'),f:()=>{closeMenu();S.ammo=(S.ammo||0)+30;blip(900,0.04);toast(tr('Patroner','Cartridges'),tr(`${S.ammo} patroner i fickorna. De skramlar när du går.`,`${S.ammo} cartridges in your pockets. They rattle when you walk.`))}}]});return true}

// ---------- the coastal cannon at x 558, y -69, facing the water to the north ----------
const CANNON={x:558,y:-69,a0:-1.33,yaw:-1.33,el:0.12,on:false,cool:0,recoil:0,g:null,trav:null,elev:null,barrel:null,shells:[],hud:null,flash:null,flashT:0};
BFIX.add.push({x:CANNON.x,y:CANNON.y,a:0,r:[-1.5,-1.5,1.5,1.5],ov:{skip:true}});
function makeCannon(){const g=new THREE.Group();const paint=mat(0x58614e,{roughness:0.55,metalness:0.35}),dark=mat(0x2a2e28,{roughness:0.45,metalness:0.6}),conc=mat(0xa3a098,{roughness:0.95}),brass=mat(0xb08a3a,{roughness:0.35,metalness:0.8});
  const base=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.6,2.0,36),conc);base.position.y=-0.7;base.receiveShadow=true;g.add(base);
  const rail=new THREE.Mesh(new THREE.TorusGeometry(1.6,0.07,6,36),dark);rail.rotation.x=Math.PI/2;rail.position.y=0.31;g.add(rail);
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(0.85,1.15,0.9,24),paint);ped.position.y=0.75;g.add(ped);
  const trav=new THREE.Group();trav.position.y=1.2;g.add(trav);
  trav.add(bx(2.8,0.22,2.1,paint,-0.3,0.11,0));for(const sz of [-1,1]){const ch=bx(1.9,1.35,0.14,paint,-0.05,0.9,sz*0.56);trav.add(ch);trav.add(new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.22,14),dark).translateY(1.45).translateZ(sz*0.66).rotateX(Math.PI/2))}
  // the curved gun shield, open at the back
  {const sh=new THREE.Mesh(new THREE.CylinderGeometry(1.95,1.95,2.0,24,1,true,Math.PI/2-0.9,1.8),new THREE.MeshStandardMaterial({color:0x58614e,roughness:0.55,metalness:0.35,side:THREE.DoubleSide}));sh.position.set(-0.2,1.25,0);trav.add(sh);
   const top=new THREE.Mesh(new THREE.CylinderGeometry(1.95,1.95,0.06,24,1,false,Math.PI/2-0.9,1.8),paint);top.position.set(-0.2,2.25,0);trav.add(top)}
  // the platform the gunner stands on, with a rail
  trav.add(bx(1.6,0.1,1.8,mat(0x6a6a62,{roughness:0.9,metalness:0.4}),-1.9,0.05,0));for(const sz of [-1,1])trav.add(bx(0.05,0.9,0.05,dark,-2.6,0.5,sz*0.85));trav.add(bx(0.05,0.05,1.75,dark,-2.6,0.95,0));
  const elev=new THREE.Group();elev.position.set(0.05,1.45,0);trav.add(elev);
  const barrel=new THREE.Group();elev.add(barrel);
  {const b=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.16,5.6,22),paint);b.rotation.z=-Math.PI/2;b.position.x=2.6;barrel.add(b);
   const jk=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,1.8,22),paint);jk.rotation.z=-Math.PI/2;jk.position.x=0.2;barrel.add(jk);
   const mz=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.12,0.22,22),dark);mz.rotation.z=-Math.PI/2;mz.position.x=5.35;barrel.add(mz);
   const bore=new THREE.Mesh(new THREE.CircleGeometry(0.075,16),mat(0x050505,{roughness:1}));bore.rotation.y=Math.PI/2;bore.position.x=5.47;barrel.add(bore);
   barrel.add(bx(0.7,0.46,0.46,dark,-0.95,0,0));const h=cyl(0.025,0.025,0.4,brass,-1.1,0.1,0.3,8);h.rotation.x=Math.PI/2;barrel.add(h);
   for(const y of [-0.27,0.27]){const r=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,1.7,12),dark);r.rotation.z=-Math.PI/2;r.position.set(0.5,y,0);barrel.add(r)}}
  // elevation and traverse hand wheels
  for(const [x,z] of [[-0.4,0.78],[-0.9,-0.78]]){const w=new THREE.Mesh(new THREE.TorusGeometry(0.26,0.025,6,18),dark);w.position.set(x,1.25,z);trav.add(w);trav.add(cyl(0.03,0.03,0.18,brass,x,1.25,z+(z>0?0.1:-0.1),6).rotateX(Math.PI/2))}
  // a rack of shells by the platform
  const shellM=mat(0x8a7a3a,{roughness:0.4,metalness:0.7}),tipM=mat(0x4a4a46,{roughness:0.5,metalness:0.5});for(let i=0;i<5;i++){const s=new THREE.Group();s.add(cyl(0.075,0.075,0.5,shellM,0,0.25,0,12));s.add(cyl(0.02,0.075,0.2,tipM,0,0.6,0,12));s.position.set(-3.1,0.3,-1.3+i*0.2);g.add(s)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});CANNON.trav=trav;CANNON.elev=elev;CANNON.barrel=barrel;return g}
function addCannon(){const C=CANNON;const g=makeCannon();let gmax=-1e9;for(let a=0;a<TAU;a+=TAU/12)gmax=Math.max(gmax,groundAt(C.x+Math.cos(a)*3.5,C.y+Math.sin(a)*3.5));C.base=Math.max(gmax,groundAt(C.x,C.y))-0.1;
  g.position.set(C.x,C.base,C.y);scene.add(g);C.g=g;poseCannon();
  POIS.push({kind:'cannon',name:tr('Kanonen','The cannon'),x:C.x-Math.cos(C.a0)*3.6,y:C.y-Math.sin(C.a0)*3.6,r:4.2})}
function poseCannon(){const C=CANNON;if(!C.trav)return;C.trav.rotation.y=-(C.yaw);C.elev.rotation.z=C.el;C.barrel.position.x=-C.recoil}
function cannonMenu(){openMenu({page:'LAZY-TEXT 332',title:tr('KANONEN','THE CANNON'),lines:[{t:tr('En 15,2 cm kanon m/98 från kustartilleriet, riktad ut mot farleden. Någon har smort den nyligen. I stället bredvid står granaterna på rad och laddningarna ligger torra under en presenning.','A 15.2 cm m/98 coastal artillery gun, aimed out over the fairway. Someone has greased it recently. The shells stand in a row in the rack beside it and the charges lie dry under a tarpaulin.'),sub:1}],opts:[
  {t:tr('Ta plats vid kanonen','Man the gun'),f:()=>{closeMenu();manCannon()}}]});return true}
function manCannon(){const C=CANNON;C.on=true;P.spd=0;if(HELD.kind==='rifle'&&RIFLE.xh)RIFLE.xh.style.display='none';
  if(!C.hud){const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;bottom:64px;transform:translateX(-50%);padding:6px 12px;background:rgba(0,0,0,0.55);color:#ffe81a;font:bold 13px monospace;border-radius:4px;pointer-events:none;z-index:30;white-space:nowrap';document.body.appendChild(d);C.hud=d}
  C.hud.style.display='block';toast(tr('Vid kanonen','At the gun'),tr('Vänster och höger vrider kanonen, upp och ner höjer och sänker. F eller mellanslag skjuter. E kliver av.','Left and right turn the gun, up and down raise and lower it. F or Space fires. E steps off.'),'#ffb040')}
function leaveCannon(){const C=CANNON;C.on=false;if(C.hud)C.hud.style.display='none';const a=C.yaw;P.x=C.x-Math.cos(a)*3.6;P.y=C.y-Math.sin(a)*3.6;P.h=surfAt(P.x,P.y,P.h+2);P.a=a;camInit=false}
function cannonGunner(){const C=CANNON,a=C.yaw,ca=Math.cos(a),sa=Math.sin(a);const lx=-1.9,lz=0.55;P.x=C.x+ca*lx-sa*lz;P.y=C.y+sa*lx+ca*lz;P.h=C.base+1.27;P.a=a;P.spd=0}
function cannonFire(){const C=CANNON;if(C.cool>0){blip(300,0.02);return}C.cool=3.5;C.recoil=0.55;
  const a=C.yaw,ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(C.el),se=Math.sin(C.el);const px=C.x,py=C.base+1.2+1.45,pz=C.y;const mx=px+ca*ce*5.5,my=py+se*5.5,mz=pz+sa*ce*5.5;
  const V=150;const sh=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,6),new THREE.MeshBasicMaterial({color:0x2a2a28}));sh.position.set(mx,my,mz);scene.add(sh);C.shells.push({o:sh,vx:ca*ce*V,vy:se*V,vz:sa*ce*V,life:40,tr:0});
  boom(mx,mz,2.2);shake=Math.max(shake,0.9);puff(mx,my,mz,0xd8d4cc,10,0.6,0.6);puff(mx+ca*3,my,mz+sa*3,0xcfcac2,8,0.9,0.3);
  if(!C.flash){C.flash=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:0.95,toneMapped:false,depthWrite:false}));scene.add(C.flash)}C.flash.position.set(mx+ca*1.2,my,mz+sa*1.2);C.flash.scale.setScalar(1.6);C.flash.visible=true;C.flashT=0.09;
  for(const A of ANIMALS){if(A.dead)continue;if(Math.hypot(A.x-C.x,A.y-C.y)<600){A.st='flee';A.t=6;}}}
function updateCannon(dt){const C=CANNON;if(!C.g)return;C.cool=Math.max(0,C.cool-dt);if(C.recoil>0)C.recoil=Math.max(0,C.recoil-dt*0.5);if(C.flashT>0){C.flashT-=dt;if(C.flashT<=0)C.flash.visible=false}
  for(let i=C.shells.length-1;i>=0;i--){const s=C.shells[i];s.life-=dt;let hit=null;const n=4;for(let k=0;k<n&&!hit;k++){const h=dt/n;s.vy-=9.81*h;const o=s.o.position;o.x+=s.vx*h;o.y+=s.vy*h;o.z+=s.vz*h;
      const g=groundAt(o.x,o.z);if(g<0&&o.y<0)hit=[o.x,0,o.z];else if(o.y<g)hit=[o.x,g,o.z];else{const b=buildingAt(o.x,o.z,0);if(b&&o.y<bldTop(b))hit=[o.x,o.y,o.z]}}
    s.tr-=dt;if(s.tr<=0){s.tr=0.03;puff(s.o.position.x,s.o.position.y,s.o.position.z,0xd0ccc4,1,0.14,0.05)}
    if(hit||s.life<=0){scene.remove(s.o);C.shells.splice(i,1);if(hit)explode(hit[0],hit[1],hit[2],2.2)}}
  poseCannon();
  if(C.on&&C.hud){const deg=v=>Math.round(v*180/Math.PI);const brg=(deg(C.yaw)+90+720)%360;const rng=Math.round(150*150*Math.sin(2*Math.max(C.el,0.01))/9.81/50)*50;
    C.hud.textContent=tr(`Riktning ${brg}° · Höjd ${deg(C.el)}° · ca ${rng} m · ${C.cool>0?'laddar…':'F/mellanslag: eld'} · E: kliv av`,`Bearing ${brg}° · Elevation ${deg(C.el)}° · about ${rng} m · ${C.cool>0?'reloading…':'F/Space: fire'} · E: step off`)}}
function cannonStep(dt){const C=CANNON;const st=(keys.right?1:0)-(keys.left?1:0),ud=(keys.up?1:0)-(keys.down?1:0);
  if(st){C.yaw+=st*0.32*dt;const d=angDiff(C.a0,C.yaw);if(Math.abs(d)>1.75)C.yaw=C.a0+Math.sign(d)*1.75}
  if(ud)C.el=clamp(C.el+ud*0.14*dt,-0.05,0.7);cannonGunner()}

// ---------- dancing at Badholmen ----------
const DANCE={on:false,t:0,dur:18,cam:0};
function startDance(){if(P.mode!=='foot')return;DANCE.on=true;DANCE.t=0;DANCE.cam=P.a+0.6;P.spd=0;
  // only step onto Badholmen's dance floor when dancing there: elsewhere (the Skarpö pavilion) you dance where you stand
  if(BADH.px!=null&&Math.hypot(P.x-BADH.px,P.y-BADH.py)<30){let x=BADH.px,y=BADH.py;if(!buildingAt(x,y,0.6)){P.x=x;P.y=y;P.h=surfAt(x,y,P.h+1)}}
  toast(tr('Dansgolvet','The dance floor'),tr('Musiken dunkar ut över vattnet och du släpper loss. Ingen ser dig. Det är det bästa med det. (Pilarna eller E slutar.)','The music thumps out over the water and you let go. Nobody is watching. That is the best part. (Arrows or E stop.)'),'#ff60e0')}
function stopDance(done){DANCE.on=false;camInit=false;if(done){advance(20);toast(tr('Andfådd','Out of breath'),tr('Tjugo minuter senare är tröjan blöt av svett. Diskolamporna blinkar vidare.','Twenty minutes later your shirt is soaked with sweat. The disco lights keep blinking.'),'#ff60e0')}}
function danceStep(dt){DANCE.t+=dt;P.spd=0;if(keys.up||keys.down||keys.left||keys.right){stopDance(false);return}if(DANCE.t>DANCE.dur)stopDance(true)}
function danceRig(k){const u=k.userData,A=u.arms,L=u.legs;const t=DANCE.t,b=t*TAU*2.1;const mv=Math.floor(t/4.5)%4;const s=Math.sin(b),h=Math.sin(b/2);const out=i=>i?1:-1,spr=i=>i?-1:1;
  for(let i=0;i<2;i++){A[i].sh.rotation.set(0,0,0);A[i].el.rotation.set(0,0,0);if(A[i].wr)A[i].wr.rotation.set(0,0,0);L[i].hip.rotation.set(0,0,0);L[i].knee.rotation.set(0,0,0)}
  u.torso.rotation.set(0,0,0);u.head.rotation.set(0,0,0);let bounce=Math.abs(s)*0.05,twist=0,sway=0;
  if(mv===0){// the disco point, right arm up to the ceiling and down across the body
    const up=s>0;A[1].sh.rotation.z=up?2.75:0.55;A[1].sh.rotation.x=out(1)*(up?0.5:-0.55);A[1].el.rotation.z=up?0.05:0.4;A[0].sh.rotation.z=0.25;A[0].sh.rotation.x=out(0)*0.6;A[0].el.rotation.z=1.7;
    for(let q=0;q<2;q++){L[q].knee.rotation.z=-(0.12+0.22*Math.abs(s));L[q].hip.rotation.z=0.08+0.12*Math.abs(s)}sway=h*0.1;u.head.rotation.z=up?0.22:-0.12;twist=up?0.3:-0.15}
  else if(mv===1){// hands in the air
    for(let i=0;i<2;i++){A[i].sh.rotation.z=2.7+0.25*Math.sin(b/2+i*Math.PI);A[i].sh.rotation.x=out(i)*(0.4+0.2*h*out(i));A[i].el.rotation.z=0.35+0.2*Math.abs(s);L[i].knee.rotation.z=-(0.1+0.28*Math.abs(s));L[i].hip.rotation.z=0.14*Math.abs(s)}
    sway=h*0.17;u.head.rotation.z=0.18*s;twist=h*0.25}
  else if(mv===2){// the running man
    for(let i=0;i<2;i++){const sp=Math.sin(b/2+i*Math.PI);L[i].hip.rotation.z=0.1+sp*0.6;L[i].knee.rotation.z=-(0.2+Math.max(0,sp)*1.2);A[i].sh.rotation.z=0.45-sp*0.55;A[i].el.rotation.z=1.55;A[i].sh.rotation.x=out(i)*0.15}
    u.torso.rotation.z=-0.14;bounce=Math.abs(Math.sin(b/2))*0.1;u.head.rotation.z=0.1*s}
  else{// a spin with the arms out, then strike a pose
    const ph=(t%4.5)/4.5;if(ph<0.22){twist=ph/0.22*TAU;for(let i=0;i<2;i++){A[i].sh.rotation.x=out(i)*1.35;A[i].sh.rotation.z=0.25;A[i].el.rotation.z=0.1;L[i].knee.rotation.z=-0.15}}
    else{for(let i=0;i<2;i++){A[i].sh.rotation.z=i?2.6:0.3;A[i].sh.rotation.x=out(i)*(i?0.55:0.45);A[i].el.rotation.z=i?0.05:1.65;L[i].hip.rotation.x=spr(i)*0.28;L[i].knee.rotation.z=-(0.1+0.25*Math.abs(s)*(i?1:0.4))}
      u.head.rotation.z=0.25;twist=0.35+0.12*h;bounce=Math.abs(s)*0.035;sway=0.06*h}}
  k.position.y+=bounce;k.rotation.y+=twist;k.rotation.x=sway}

// ---------- hooks into the existing game ----------
{const _acp=addCustomPlaces;addCustomPlaces=function(){_acp();for(const f of [addBoathouse2,addArsenal,addCannon])try{f()}catch(e){console.error('v24 places',e)}}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='arsenal')return arsenalMenu(p);if(p.kind==='cannon')return cannonMenu(p);return _x(p)}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='arsenal')return tr('Gå in i vapenförrådet','Go into the gun store');if(p.kind==='cannon')return tr('Ta plats vid kanonen','Man the cannon');return _l(p)}}
{const _s=step;step=function(dt){if(CANNON.on||DANCE.on){updateFerries(dt);updateWax(dt);if(CANNON.on)cannonStep(dt);else danceStep(dt);return}_s(dt)}}
{const _d=doInteract;doInteract=function(){if(CANNON.on){leaveCannon();return}if(DANCE.on){stopDance(false);return}_d()}}
{const _j=jump;jump=function(){if(CANNON.on){cannonFire();return}if(DANCE.on)return;_j()}}
{const _ip=itemPose;itemPose=function(k,dt){_ip(k,dt);if(DANCE.on&&k===karl)danceRig(k)}}
{const _u=updateRifle;updateRifle=function(dt){_u(dt);updateExplo(dt);updateDynamite(dt);updateCannon(dt)}}
{const _c=updateCamera;updateCamera=function(dt){
  if(DANCE.on){const a=DANCE.cam+DANCE.t*0.32;const r=5.2;camera.position.set(P.x+Math.cos(a)*r,P.h+2.0,P.y+Math.sin(a)*r);camera.lookAt(P.x,P.h+1.05,P.y);return}
  if(CANNON.on){const C=CANNON,a=C.yaw,ca=Math.cos(a),sa=Math.sin(a);const bx0=C.x,by0=C.base+2.65,bz0=C.y;const ex=bx0-ca*8.5+sa*1.2,ey=by0+3.2,ez=bz0-sa*8.5-ca*1.2;
    camera.position.set(ex,ey,ez);if(shake>0){camera.position.x+=(Math.random()-0.5)*shake;camera.position.y+=(Math.random()-0.5)*shake;shake=Math.max(0,shake-dt)}
    const ce=Math.cos(C.el*0.6),se=Math.sin(C.el*0.6);camera.lookAt(bx0+ca*ce*60,by0+se*60,bz0+sa*ce*60);return}
  _c(dt)}}

// ---------- more rifle sheds where the animals are ----------
function addAnimalSheds(){if(!ANIMALS.length)return;const used=new Set(RIFLE.sheds.map(r=>r.b));const C=[];
  for(const b of BLD){if(b.custom||b.area<8||b.area>70||used.has(b))continue;const st=styleOf(b);if(st.kind!=='shed')continue;if(groundAt(b.cx,b.cy)<1.2)continue;
    let n=0;for(const A of ANIMALS)if(Math.abs(A.x-b.cx)<350&&Math.abs(A.y-b.cy)<350&&Math.hypot(A.x-b.cx,A.y-b.cy)<350)n++;if(n>=4)C.push({b,n})}
  C.sort((a,b)=>b.n-a.n);const pick=[];for(const c of C){if(pick.length>=16)break;if(pick.some(q=>Math.hypot(q.cx-c.b.cx,q.cy-c.b.cy)<110))continue;if(RIFLE.sheds.some(r=>Math.hypot(r.x-c.b.cx,r.y-c.b.cy)<110))continue;pick.push(c.b)}
  if(pick.length)makeRifleSheds(pick);ARSENAL.animalSheds=pick.length}
{const _bw=buildWildlife;buildWildlife=function(){_bw();try{addAnimalSheds()}catch(e){console.error('animal sheds',e)}}}

// ---------- the beach at x -2621, y -188: umbrellas, towels, deck chairs and beach balls, as if everyone just left ----------
const BEACH={x:-2621,y:-188,balls:[]};
function stripeTex(cols,n,w,h,vert){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');for(let i=0;i<n;i++){c.fillStyle=cols[i%cols.length];if(vert)c.fillRect(i*w/n,0,w/n+1,h);else c.fillRect(0,i*h/n,w,h/n+1)}const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
function makeUmbrella(cols){const g=new THREE.Group();g.add(cyl(0.022,0.022,2.3,mat(0xf2f0ea,{roughness:0.5}),0,1.15,0,8));
  const can=new THREE.Mesh(new THREE.ConeGeometry(1.15,0.42,16,1,true),new THREE.MeshStandardMaterial({map:stripeTex(cols,16,256,8,true),roughness:0.8,side:THREE.DoubleSide}));can.position.y=2.22;can.castShadow=true;g.add(can);
  g.add(new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),mat(0xf2f0ea)).translateY(2.45));return g}
function makeTowel(cols,n){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.85,1.7),new THREE.MeshStandardMaterial({map:stripeTex(cols,n,64,128,false),roughness:0.95,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;return m}
function makeDeckChair(cols){const g=new THREE.Group();const wood=mat(0x9a7a52,{roughness:0.8});const fab=new THREE.MeshStandardMaterial({map:stripeTex(cols,5,128,32,true),roughness:0.9,side:THREE.DoubleSide});
  for(const z of [-0.29,0.29]){const r=bx(1.2,0.04,0.04,wood,0,0.5,z);r.rotation.z=0.55;g.add(r);const l=bx(0.04,0.42,0.04,wood,0.4,0.21,z);g.add(l);const k=bx(0.04,0.6,0.04,wood,-0.15,0.3,z);k.rotation.z=-0.35;g.add(k)}
  const s=new THREE.Mesh(new THREE.PlaneGeometry(1.15,0.56),fab);s.rotation.set(-Math.PI/2,0,0);const hold=new THREE.Group();hold.add(s);hold.rotation.z=0.55;hold.position.set(0,0.47,0);g.add(hold);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
function makeBeachBall(){const m=new THREE.Mesh(new THREE.SphereGeometry(0.2,18,12),new THREE.MeshStandardMaterial({map:stripeTex(['#e8261c','#f6f4ee','#1f5fd0','#f2c21a','#f6f4ee','#2a9a48'],6,256,64,true),roughness:0.35}));m.castShadow=true;return m}
function addBeach(){const B=BEACH;const r=mulberry32(5151);const pts=[];
  for(let y=B.y-55;y<=B.y+55;y+=2.5)for(let x=B.x-55;x<=B.x+55;x+=2.5){const px=x+(r()-0.5)*2,py=y+(r()-0.5)*2;const g=groundAt(px,py);if(covAt(px,py)!==C_SAND||g<0.2||g>3.5||buildingAt(px,py,2)||nearRoad(px,py,2,null))continue;if(shoreD(px,py)<2)continue;pts.push([px,py,Math.hypot(px-B.x,py-B.y)])}
  pts.sort((a,b)=>a[2]-b[2]);const g=new THREE.Group();const used=[];const free=(x,y,d)=>!used.some(u=>Math.hypot(u[0]-x,u[1]-y)<d);
  const UC=[['#e8261c','#f6f4ee'],['#1f5fd0','#f6f4ee'],['#f2c21a','#e86a1a'],['#2a9a8a','#f6f4ee'],['#d02a7a','#f2c21a']],TC=[['#e8261c','#f6f4ee','#1f5fd0'],['#f2c21a','#2a9a48'],['#e86a1a','#f6f4ee'],['#6a3ad0','#f2c21a','#f6f4ee'],['#1f8ad0','#f6f4ee'],['#d02a7a','#f6f4ee','#f2c21a']];
  let nu=0;for(const [x,y] of pts){if(nu>=7)break;if(!free(x,y,6))continue;used.push([x,y]);nu++;const u=makeUmbrella(UC[nu%UC.length]);u.position.set(x,groundAt(x,y)-0.15,y);u.rotation.set((r()-0.5)*0.3,r()*TAU,(r()-0.5)*0.3);g.add(u);
    const nt=1+(r()<0.6?1:0);for(let k=0;k<nt;k++){const a=r()*TAU,d=1.0+r()*0.5;const tx=x+Math.cos(a)*d,ty=y+Math.sin(a)*d;const t=makeTowel(TC[(nu*2+k)%TC.length],3+Math.floor(r()*4));t.position.set(tx,groundAt(tx,ty)+0.025,ty);t.rotation.z=r()*TAU;g.add(t)}
    if(r()<0.5){const a=r()*TAU;const cx=x+Math.cos(a)*1.9,cy=y+Math.sin(a)*1.9;const c=makeDeckChair(UC[(nu+2)%UC.length]);c.position.set(cx,groundAt(cx,cy),cy);c.rotation.y=r()*TAU;g.add(c)}}
  // a cooler, a bucket and spade, a rubber ring
  const near=pts.filter(p=>free(p[0],p[1],2.5)).slice(0,30);
  if(near[0]){const [x,y]=near[0];const c=new THREE.Group();c.add(bx(0.55,0.32,0.36,mat(0x1f5fd0,{roughness:0.5}),0,0.16,0));c.add(bx(0.57,0.06,0.38,mat(0xf2f0ea,{roughness:0.5}),0,0.35,0));c.position.set(x,groundAt(x,y),y);c.rotation.y=r()*TAU;g.add(c);used.push([x,y])}
  if(near[3]){const [x,y]=near[3];const c=new THREE.Group();c.add(cyl(0.11,0.08,0.18,mat(0xe8261c,{roughness:0.5}),0,0.09,0,14));const sp=bx(0.07,0.02,0.3,mat(0xf2c21a,{roughness:0.5}),0.18,0.02,0.05);sp.rotation.y=0.5;c.add(sp);c.position.set(x,groundAt(x,y),y);g.add(c)}
  if(near[6]){const [x,y]=near[6];const t=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.11,10,20),mat(0xe86a1a,{roughness:0.4}));t.rotation.x=-Math.PI/2+0.1;t.position.set(x,groundAt(x,y)+0.1,y);t.castShadow=true;g.add(t)}
  scene.add(g);B.g=g;
  // beach balls: you can kick them, and they float
  for(const i of [1,9,15,22]){const p=near[i]||pts[Math.min(pts.length-1,i*3)];if(!p)continue;const m=makeBeachBall();const h=groundAt(p[0],p[1])+0.2;m.position.set(p[0],h,p[1]);scene.add(m);B.balls.push({o:m,vx:0,vy:0,vz:0})}}
function updateBalls(dt){for(const b of BEACH.balls){const o=b.o.position;const dx=o.x-P.x,dz=o.z-P.y;const d=Math.hypot(dx,dz);const pr=P.veh?(P.veh.type==='car'?2.2:1.2):0.55;
    if(d<pr+0.2&&Math.abs(o.y-P.h-0.3)<1.2&&!S.ride){const sp=Math.max(1.5,Math.abs(P.spd));const nx=d>0.01?dx/d:Math.cos(P.a),nz=d>0.01?dz/d:Math.sin(P.a);const kx=Math.cos(P.a)*0.6+nx*0.4,kz=Math.sin(P.a)*0.6+nz*0.4;
      b.vx=kx*(sp*1.3+1.5);b.vz=kz*(sp*1.3+1.5);b.vy=2+sp*0.45;o.x+=nx*0.1;o.z+=nz*0.1;if(AC)blip(180,0.04)}
    const g=groundAt(o.x,o.z);const wet=g<-0.1;const floor=wet?0.12:g+0.2;
    if(o.y>floor+0.01||b.vy>0){b.vy-=9.8*dt}
    o.x+=b.vx*dt;o.y+=b.vy*dt;o.z+=b.vz*dt;if(buildingAt(o.x,o.z,0.2)){o.x-=b.vx*dt;o.z-=b.vz*dt;b.vx*=-0.5;b.vz*=-0.5}
    if(o.y<floor){o.y=floor;if(wet){b.vy=0;b.vx*=1-dt*0.6;b.vz*=1-dt*0.6;b.vx+=0.08*dt;o.y=floor+Math.sin(CLOCK.t*2+o.x)*0.02}else{b.vy=Math.abs(b.vy)>1?-b.vy*0.55:0;b.vx*=1-dt*1.4;b.vz*=1-dt*1.4}}
    const sp=Math.hypot(b.vx,b.vz);if(sp>0.02){b.o.rotation.z-=b.vx*dt/0.2;b.o.rotation.x+=b.vz*dt/0.2}}}
{const _ex=explode;explode=function(x,y,z,pow){_ex(x,y,z,pow);for(const b of BEACH.balls){const o=b.o.position;const d=Math.hypot(o.x-x,o.z-z);if(d<16*pow){const f=(16*pow-d)/(16*pow)*14;b.vx+=(o.x-x)/(d+0.1)*f;b.vz+=(o.z-z)/(d+0.1)*f;b.vy+=f*0.8}}}}
{const _a=addCustomPlaces;addCustomPlaces=function(){_a();try{addBeach()}catch(e){console.error('beach',e)}}}
{const _u=updateRifle;updateRifle=function(dt){_u(dt);updateBalls(dt)}}
