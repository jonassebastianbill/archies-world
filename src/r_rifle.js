// ================= tobacco and rifles (v20, Jonas 2026-11-28) =================
// cigarettes and snus at the petrol stations and grocery shops; working hunting rifles in a few sheds whose doors stand ajar; you can shoot windows and animals

// ---------- tobacco ----------
function tobaccoOpts(){return [
  {t:tr('Ett paket Prince (32 kr)','A pack of Prince cigarettes (32 kr)'),dis:S.money<32,f:()=>{pay(32);closeMenu();S.cigs=(S.cigs||0)+19;S.lastTob='cig';give('cig');toast(tr('Prince','Prince'),tr('Du river av plasten och tänder en direkt. Tändstickorna låg vid kassan. F tänder nästa när den här är slut.','You tear off the cellophane and light one straight away. The matches were by the till. F lights the next one when this is done.'),'#e8d8b0')}},
  {t:tr('En dosa General (21 kr)','A tin of General snus (21 kr)'),dis:S.money<21,f:()=>{pay(21);closeMenu();S.snus=(S.snus||0)+24;S.lastTob='snus';takeSnus(true)}}]}
function takeSnus(first){if(!(S.snus>0))return;S.snus--;S.lastTob='snus';blip(300,0.03);HELD.snusT=2.2;
  const L=[['Du lägger in en prilla under läppen. Det svider och sedan blir allt lite skarpare.','You tuck a pinch under your lip. It stings, then everything gets a little sharper.'],['En ny prilla. Den gamla flyger ut i diket.','A fresh pinch. The old one flies into the ditch.'],['Det rycker i kinden. General, som farfar.','Your cheek twitches. General, like grandad.']];
  const l=first?L[0]:L[1+Math.floor(Math.random()*2)];toast(tr('Snus','Snus'),tr(l[0],l[1])+' '+tr(`${S.snus} prillor kvar.`,`${S.snus} pinches left.`),'#b8c8e8')}
// the snus tin, held in the left palm while he takes a pinch
let TIN=null,TINB=null;const _tA=new THREE.Vector3(),_tB=new THREE.Vector3(),_tX=new THREE.Vector3(),_tY=new THREE.Vector3(),_tN=new THREE.Vector3(),_tZ=new THREE.Vector3(),_tM=new THREE.Matrix4();
function makeTin(){const g=new THREE.Group();const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');c.fillStyle='#1d2b52';c.fillRect(0,0,64,64);c.strokeStyle='#e8e4da';c.lineWidth=3;c.beginPath();c.arc(32,32,26,0,TAU);c.stroke();
  c.fillStyle='#e8e4da';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText('GENERAL',32,36);const tx2=new THREE.CanvasTexture(cv);tx2.colorSpace=THREE.SRGBColorSpace;
  const body=new THREE.Mesh(new THREE.CylinderGeometry(0.034,0.034,0.016,20),new THREE.MeshStandardMaterial({color:0x1d2b52,roughness:0.5,metalness:0.2}));body.position.y=0.008;g.add(body);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.007,20),[new THREE.MeshStandardMaterial({color:0xd8d4ca,roughness:0.5}),new THREE.MeshStandardMaterial({map:tx2,roughness:0.5}),new THREE.MeshStandardMaterial({color:0x1d2b52})]);lid.position.y=0.019;g.add(lid);return g}
function placeTin(onFoot){const t=HELD.snusT>0?1-HELD.snusT/2.2:-1;const show=onFoot&&t>0.12&&t<0.88;if(!show){if(TIN)TIN.visible=false;return}
  if(!TINB){const R=karl.userData.archie;if(!R||!R.head)return;let top=R.head.b;while(top.parent&&top.parent.isBone)top=top.parent;const sd=HANDSIDE==='R'?'L':'R';TINB={sd};top.traverse(o=>{if(!o.isBone)return;for(const n of ['Hand','Mid1','Index1','Pinky1'])if(!TINB[n]&&o.name.indexOf(`CC_Base_${sd}_${n}`)===0)TINB[n]=o})}
  if(!TINB.Hand||!TINB.Mid1||!TINB.Index1||!TINB.Pinky1)return;if(!TIN){TIN=makeTin();scene.add(TIN)}TIN.visible=true;
  TINB.Hand.getWorldPosition(_tA);TINB.Mid1.getWorldPosition(_tB);_tX.subVectors(_tB,_tA).normalize();TINB.Index1.getWorldPosition(_tY);TINB.Pinky1.getWorldPosition(_tZ);_tY.sub(_tZ).normalize();
  _tN.crossVectors(_tY,_tX);if(TINB.sd==='L')_tN.negate();_tN.normalize();_tZ.crossVectors(_tX,_tN).normalize();_tM.makeBasis(_tX,_tN,_tZ);TIN.quaternion.setFromRotationMatrix(_tM);
  TIN.position.copy(_tB).addScaledVector(_tN,0.012).addScaledVector(_tX,-0.025)}
// a breath of smoke from the mouth after each drag
const SMOKE=[];let SMOKEM=null;
function exhale(){if(!karl||typeof headWorld!=='function')return;if(!SMOKEM)SMOKEM=new THREE.MeshBasicMaterial({color:0xd8d8d4,transparent:true,opacity:0.35,depthWrite:false});headWorld(_iv);const a=P.a,cx=Math.cos(a),cz=Math.sin(a);
  for(let i=0;i<7;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(0.04,6,5),SMOKEM.clone());o.position.set(_iv.x+cx*0.16,_iv.y-0.05,_iv.z+cz*0.16);scene.add(o);SMOKE.push({o,vx:cx*(0.25+Math.random()*0.2)+(Math.random()-0.5)*0.1,vy:0.12+Math.random()*0.1,vz:cz*(0.25+Math.random()*0.2)+(Math.random()-0.5)*0.1,t:0,life:2.4+Math.random(),d:i*0.06})}}
function puff(x,y,z,col,n,sz,up){for(let i=0;i<n;i++){const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.5,depthWrite:false});const o=new THREE.Mesh(new THREE.SphereGeometry(sz,6,5),m);o.position.set(x,y,z);scene.add(o);
  SMOKE.push({o,vx:(Math.random()-0.5)*0.8,vy:up*(0.4+Math.random()*0.6),vz:(Math.random()-0.5)*0.8,t:0,life:1.2+Math.random()*0.8,d:0})}}
function updateSmoke(dt){for(let i=SMOKE.length-1;i>=0;i--){const s=SMOKE[i];if(s.d>0){s.d-=dt;continue}s.t+=dt;const o=s.o;o.position.x+=s.vx*dt;o.position.y+=s.vy*dt;o.position.z+=s.vz*dt;s.vx*=1-dt*0.8;s.vz*=1-dt*0.8;
  const f=s.t/s.life;o.scale.setScalar(1+f*4);o.material.opacity=0.4*(1-f);if(f>=1){scene.remove(o);o.geometry.dispose();o.material.dispose();SMOKE.splice(i,1)}}}

// ---------- the rifle ----------
function makeRifleMesh(){const g=new THREE.Group();const steel=mat(0x26282a,{metalness:0.8,roughness:0.35}),wood=mat(0x6a3e20,{roughness:0.55}),blk=mat(0x111214,{metalness:0.5,roughness:0.4});
  const b=new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.011,0.62,10),steel);b.rotation.z=Math.PI/2;b.position.set(0.47,0.035,0);g.add(b);
  const rc=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.05,0.04),steel);rc.position.set(0.05,0.03,0);g.add(rc);
  const bolt=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,0.06,6),steel);bolt.rotation.x=Math.PI/2;bolt.position.set(-0.02,0.04,0.045);g.add(bolt);const knob=new THREE.Mesh(new THREE.SphereGeometry(0.011,8,6),steel);knob.position.set(-0.02,0.04,0.075);g.add(knob);
  // scope on two rings
  const sc=new THREE.Mesh(new THREE.CylinderGeometry(0.017,0.017,0.24,12),blk);sc.rotation.z=Math.PI/2;sc.position.set(0.06,0.09,0);g.add(sc);for(const x of [-0.08,0.19]){const e=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.017,0.05,12),blk);e.rotation.z=Math.PI/2*(x<0?1:-1);e.position.set(x,0.09,0);g.add(e)}
  for(const x of [0.0,0.12]){const r=new THREE.Mesh(new THREE.BoxGeometry(0.015,0.04,0.025),blk);r.position.set(x,0.065,0);g.add(r)}
  // walnut stock and fore-end
  const fe=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.045,0.042),wood);fe.position.set(0.3,0.012,0);g.add(fe);
  const grip=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.07,0.038),wood);grip.position.set(-0.11,-0.005,0);grip.rotation.z=0.35;g.add(grip);
  const st=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.1,0.042),wood);st.position.set(-0.33,-0.02,0);st.rotation.z=0.08;g.add(st);const butt=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.13,0.044),blk);butt.position.set(-0.5,-0.035,0);butt.rotation.z=0.08;g.add(butt);
  const tg=new THREE.Mesh(new THREE.TorusGeometry(0.02,0.004,5,10,Math.PI),steel);tg.position.set(-0.03,-0.0,0);tg.rotation.z=Math.PI;g.add(tg);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
const RIFLE={sheds:[],cool:0,aimV:0,hit:null,aimT:0,xh:null,flash:null,flashT:0,broken:new Set(),decals:[],shards:[]};
// a few sheds around the islands have a rifle in them; their doors stand ajar
function makeRifleSheds(extra){const C=[];for(const b of BLD){if(b.custom||b.area<10||b.area>60)continue;const st=styleOf(b);if(st.kind!=='shed')continue;if(groundAt(b.cx,b.cy)<2.6)continue;C.push(b)}if(!C.length)return;
  const pick=[];let first=null,bd=1e9;for(const b of C){const d=Math.abs(Math.hypot(b.cx-START.x,b.cy-START.y)-220);if(d<bd){bd=d;first=b}}pick.push(first);
  while(pick.length<12&&pick.length<C.length){let best=null,bv=-1;for(const b of C){let m=1e9;for(const q of pick)m=Math.min(m,Math.hypot(b.cx-q.cx,b.cy-q.cy));if(m>bv){bv=m;best=b}}if(!best||bv<150)break;pick.push(best)}
  if(extra){pick.length=0;pick.push(...extra)}
  const g=new THREE.Group();const dark=mat(0x0a0908,{roughness:1});
  pick.forEach((b,i)=>{const st=styleOf(b);const P2=b.pts,n=b.n;const nr=nearRoad(b.cx,b.cy,80,null);const gx=nr?nr.x:b.cx+1,gy=nr?nr.y:b.cy;let E=null;
    for(let k=0;k<n;k++){const j=(k+1)%n;const ax=P2[2*k],ay=P2[2*k+1],bx=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<1.6)continue;let nx=(by-ay)/L,ny=-(bx-ax)/L;const mx=(ax+bx)/2,my=(ay+by)/2;if(pip(P2,n,mx+nx*0.3,my+ny*0.3)){nx=-nx;ny=-ny}
      const fx=gx-mx,fy=gy-my,fl=Math.hypot(fx,fy)||1;const sc=(fx*nx+fy*ny)/fl+Math.min(L,4)*0.05;if(!E||sc>E.sc)E={sc,mx,my,nx,ny,L,ux:(bx-ax)/L,uy:(by-ay)/L}}
    if(!E)return;let gmin=1e9,gmax=-1e9;for(let k=0;k<n;k++){const h=groundAt(P2[2*k],P2[2*k+1]);gmin=Math.min(gmin,h);gmax=Math.max(gmax,h)}gmax=Math.max(gmax,0.6);const f0=Math.max(0.7,(gmin+gmax)/2+0.1);
    const dw=0.85,dh=Math.min(1.85,st.wallH-0.2);const ry=Math.atan2(E.nx,E.ny);
    // the dark doorway, and the door swung open on its hinge
    const hole=new THREE.Mesh(new THREE.BoxGeometry(dw,dh,0.06),dark);hole.position.set(E.mx+E.nx*0.02,f0+dh/2,E.my+E.ny*0.02);hole.rotation.y=ry;g.add(hole);
    const dc=st.wall==='falu'?0x7a2a1e:st.wall==='white'?0xe4e2da:0x6a4a32;const door=new THREE.Group();const leaf=new THREE.Mesh(new THREE.BoxGeometry(dw,dh,0.045),mat(dc,{roughness:0.85}));leaf.position.set(dw/2,dh/2,0);door.add(leaf);
    for(const yy of [0.2,0.5,0.8]){const br=new THREE.Mesh(new THREE.BoxGeometry(dw*0.92,0.08,0.02),mat(0xefede6,{roughness:0.8}));br.position.set(dw/2,dh*yy,0.032);door.add(br)}
    const hx=E.mx-E.ux*dw/2+E.nx*0.05,hy=E.my-E.uy*dw/2+E.ny*0.05;door.position.set(hx,f0,hy);
    // the leaf's local +x runs along the wall from the hinge; turning it swings it towards (uy,-ux), so pick the sign that swings it outwards
    const sw=(E.nx*E.uy-E.ny*E.ux)>0?1:-1;door.rotation.y=Math.atan2(-E.uy,E.ux)+0.75*sw;g.add(door);
    const x=E.mx+E.nx*1.3,y=E.my+E.ny*1.3;RIFLE.sheds.push({x,y,taken:false,b});POIS.push({kind:'rifle',name:tx(['Boden','The shed']),x,y,r:2.6,shed:RIFLE.sheds.length-1})});
  scene.add(g);RIFLE.g=g}
function rifleMenu(p){const R=RIFLE.sheds[p.shed];if(!R)return true;
  if(R.taken){openMenu({page:'LAZY-TEXT 330',title:tr('BODEN','THE SHED'),lines:[{t:tr('Bara gamla fiskespön, en trasig gräsklippare och spindelväv. Geväret har du redan tagit.','Only old fishing rods, a broken lawnmower and cobwebs. You already took the rifle.'),sub:1}],opts:[]});return true}
  openMenu({page:'LAZY-TEXT 330',title:tr('BODEN','THE SHED'),lines:[{t:tr('Dörren står på glänt. Innanför, bakom vedtraven, står en gammal Husqvarna älgstudsare med kikarsikte. På hyllan ovanför ligger en ask patroner.','The door is ajar. Inside, behind the woodpile, stands an old Husqvarna hunting rifle with a scope. A box of cartridges sits on the shelf above.'),sub:1}],opts:[
    {t:tr('Ta geväret och patronerna','Take the rifle and the cartridges'),f:()=>{closeMenu();R.taken=true;S.ammo=(S.ammo||0)+10;give('rifle');boltSound(0);
      toast(tr('Älgstudsaren','The hunting rifle'),tr(`Den är laddad och fungerar. ${S.ammo} patroner. F skjuter, dra med musen för att sikta upp och ner. Fönster går sönder och djuren faller.`,`It is loaded and it works. ${S.ammo} cartridges. F fires, drag the mouse to aim up and down. Windows break and animals fall.`),'#ffb040')}},
    {t:tr('Ta bara patronerna','Take only the cartridges'),f:()=>{closeMenu();R.taken=true;S.ammo=(S.ammo||0)+10;toast(tr('Patroner','Cartridges'),tr(`Du stoppar asken i fickan. ${S.ammo} patroner.`,`You pocket the box. ${S.ammo} cartridges.`))}}]});return true}
// where the barrel points: the way he faces, tilted by how the camera looks
function animalCentre(A){const s=A.sp.scale||1;return [A.x,groundAt(A.x,A.y)+(A.sp.leg+A.sp.bh*0.5)*s,A.y]}
// free aim: the player's heading and the camera pitch; locked onto an animal when the aim passes close to one
function aimFree(){const v=RIFLE.aimV,c=Math.cos(v);return [Math.cos(P.a)*c,Math.sin(v),Math.sin(P.a)*c]}
function aimDir(){const A=RIFLE.lockA;if(A&&!A.dead&&A.mesh&&A.mesh.visible){const o=muzzle0(),C=animalCentre(A);const dx=C[0]-o[0],dy=C[1]-o[1],dz=C[2]-o[2],L=Math.hypot(dx,dy,dz)||1;return [dx/L,dy/L,dz/L]}return aimFree()}
function muzzle0(){const d=aimFree();if(typeof handWorld==='function'&&karl){handWorld(_iv);if(Math.hypot(_iv.x-P.x,_iv.z-P.y)<1.5&&Math.abs(_iv.y-P.h-1.3)<1.2)return [_iv.x+d[0]*0.8,_iv.y+d[1]*0.8+0.04,_iv.z+d[2]*0.8]}return [P.x+d[0]*0.9,P.h+1.45+d[1]*0.9,P.y+d[2]*0.9]}
function muzzle(){const d=aimDir();if(typeof handWorld==='function'&&karl){handWorld(_iv);if(Math.hypot(_iv.x-P.x,_iv.z-P.y)<1.5&&Math.abs(_iv.y-P.h-1.3)<1.2)return [_iv.x+d[0]*0.8,_iv.y+d[1]*0.8+0.04,_iv.z+d[2]*0.8]}return [P.x+d[0]*0.9,P.h+1.45+d[1]*0.9,P.y+d[2]*0.9]}
function bldTop(b){if(b.top!=null)return b.top;const st=styleOf(b);let gmin=1e9,gmax=-1e9;for(let i=0;i<b.n;i++){const g=groundAt(b.pts[2*i],b.pts[2*i+1]);gmin=Math.min(gmin,g);gmax=Math.max(gmax,g)}gmax=Math.max(gmax,0.6);
  b.floor0=Math.max(0.7,(gmin+gmax)/2+(st.kind==='shed'?0.1:0.35));return b.floor0+st.wallH}
// follow the bullet: animals first (as spheres), then walls, ground and water
function traceShot(o,d,maxT){let best=null;
  for(const A of ANIMALS){if(A.dead||!A.mesh||!A.mesh.visible)continue;const sp=A.sp,s=sp.scale||1;const cy=groundAt(A.x,A.y)+(sp.leg+sp.bh*0.5)*s;const R=Math.max(sp.bh*0.75,sp.len*0.42)*s*1.15;
    const lx=A.x-o[0],ly=cy-o[1],lz=A.y-o[2];const tc=lx*d[0]+ly*d[1]+lz*d[2];if(tc<0||tc>maxT)continue;const d2=lx*lx+ly*ly+lz*lz-tc*tc;if(d2>R*R)continue;const t=tc-Math.sqrt(R*R-d2);if(!best||t<best.t)best={t,kind:'animal',A}}
  const lim=best?best.t:maxT;let prevB=null;
  for(let t=0.5;t<lim;t+=t<60?0.35:0.7){const x=o[0]+d[0]*t,y=o[1]+d[1]*t,z=o[2]+d[2]*t;const g=groundAt(x,z);
    const b=buildingAt(x,z,0);if(b&&y<bldTop(b)&&y>g-0.5){let t0=t-(t<60?0.35:0.7),t1=t;for(let k=0;k<7;k++){const tm=(t0+t1)/2;const bb=buildingAt(o[0]+d[0]*tm,o[2]+d[2]*tm,0);if(bb===b)t1=tm;else t0=tm}return {t:t1,kind:'wall',b,x:o[0]+d[0]*t1,y:o[1]+d[1]*t1,z:o[2]+d[2]*t1}}
    if(g<0&&y<0)return {t,kind:'water',x,y:0,z};if(y<g)return {t,kind:'ground',x,y:g,z}}
  if(best){best.x=o[0]+d[0]*best.t;best.y=o[1]+d[1]*best.t;best.z=o[2]+d[2]*best.t}return best}
// the facade shader's window grid, so a bullet knows whether it hit glass
function hh2(x,y){const f=Math.fround,fr=v=>f(v-Math.floor(v));let px=fr(f(x*233.34)),py=fr(f(y*851.73));const dd=f(f(px*f(px+23.45))+f(py*f(py+23.45)));px=f(px+dd);py=f(py+dd);return fr(f(px*py))}
function windowAt(b,x,y,z){const st=styleOf(b);const P2=b.pts,n=b.n;let E=null;
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx=P2[2*j],by=P2[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<0.05)continue;const ux=(bx-ax)/L,uy=(by-ay)/L;const u=clamp((x-ax)*ux+(z-ay)*uy,0,L);const d=Math.hypot(ax+ux*u-x,ay+uy*u-z);if(!E||d<E.d)E={d,i,ax,ay,ux,uy,L,u}}
  if(!E)return null;const fl=st.flag,segL=E.L,wallH=st.wallH,sd=b.seed%997;if(fl<0.5||segL<1.7)return null;const tileW=fl>2.5?4.2:fl>1.5?3.4:2.7;const tn=Math.max(1,Math.floor(segL/tileW+0.5));const tl=segL/tn;
  const v=y-(b.floor0!=null?b.floor0:bldTop(b)-wallH);const fu=E.u/tl,fv=v/2.85;const ti=Math.floor(fu),fi=Math.floor(fv),tu=fu-ti,tv=fv-fi;if(fv<0||fi+0.86>wallH/2.85)return null;if(hh2(ti+sd*0.173,fi+sd*0.311)<0.2)return null;
  const seed=sd/997;const doorT=Math.floor(seed*tn);if(fl>=0.5&&fl<=1.5&&fi<1&&Math.abs(ti-doorT)<=0.1&&segL>=2.4&&((sd*0.0073+0.31)%1)>=0.5)return null;
  if(tu<0.27||tu>0.73||tv<0.28||tv>0.86)return null;let nx=E.uy,ny=-E.ux;if(pip(P2,n,E.ax+E.ux*E.u+nx*0.3,E.ay+E.uy*E.u+ny*0.3)){nx=-nx;ny=-ny}
  const cu=(ti+0.5)*tl,cv=(fi+0.56)*2.85+(b.floor0!=null?b.floor0:bldTop(b)-wallH);return {key:`${b.i}:${E.i}:${ti}:${fi}`,x:E.ax+E.ux*cu+nx*0.025,z:E.ay+E.uy*cu+ny*0.025,y:cv,w:0.38*tl,h:0.48*2.85,ry:Math.atan2(nx,ny)}}
let BROKEN_TEX=null;
function brokenTex(){if(BROKEN_TEX)return BROKEN_TEX;const cv=document.createElement('canvas');cv.width=128;cv.height=160;const c=cv.getContext('2d');c.fillStyle='#08090b';c.fillRect(0,0,128,160);
  // jagged shards left in the frame, and cracks
  const r=mulberry32(77);c.fillStyle='rgba(150,170,180,0.75)';for(const [x0,y0,dx,dy] of [[0,0,1,0],[128,0,0,1],[128,160,-1,0],[0,160,0,-1]]){c.beginPath();c.moveTo(x0,y0);let x=x0,y=y0;for(let k=0;k<7;k++){x+=dx*(18+r()*8);y+=dy*(22+r()*8);const ix=dy!==0?(x0===0?1:-1):0,iy=dx!==0?(y0===0?1:-1):0;c.lineTo(x+ix*(8+r()*34),y+iy*(8+r()*40));c.lineTo(x,y)}c.closePath();c.fill()}
  c.strokeStyle='rgba(220,230,235,0.8)';c.lineWidth=1.2;for(let k=0;k<9;k++){c.beginPath();c.moveTo(64,80);let x=64,y=80;const a=r()*TAU;for(let s=0;s<4;s++){x+=Math.cos(a+(r()-0.5)*0.6)*18;y+=Math.sin(a+(r()-0.5)*0.6)*22;c.lineTo(x,y)}c.stroke()}
  BROKEN_TEX=new THREE.CanvasTexture(cv);BROKEN_TEX.colorSpace=THREE.SRGBColorSpace;return BROKEN_TEX}
function breakGlass(W){if(RIFLE.broken.has(W.key))return false;RIFLE.broken.add(W.key);const m=new THREE.Mesh(new THREE.PlaneGeometry(W.w,W.h),new THREE.MeshStandardMaterial({map:brokenTex(),roughness:0.4}));m.position.set(W.x,W.y,W.z);m.rotation.y=W.ry;scene.add(m);RIFLE.decals.push(m);
  if(RIFLE.decals.length>400){const o=RIFLE.decals.shift();scene.remove(o)}
  // glass falls out of the frame
  const gm=new THREE.MeshBasicMaterial({color:0xc8dce4,transparent:true,opacity:0.7,side:THREE.DoubleSide});const nx=Math.sin(W.ry),nz=Math.cos(W.ry);
  for(let i=0;i<16;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(0.05+Math.random()*0.1,0.06+Math.random()*0.12),gm);s.position.set(W.x+(Math.random()-0.5)*W.w*Math.cos(W.ry),W.y+(Math.random()-0.5)*W.h,W.z-(Math.random()-0.5)*W.w*Math.sin(W.ry));scene.add(s);
    RIFLE.shards.push({o:s,vx:nx*(0.5+Math.random()*1.5),vy:Math.random()*1.5,vz:nz*(0.5+Math.random()*1.5),sx:Math.random()*8,sz:Math.random()*8,life:3})}
  shatterSound(W.x,W.z);return true}
// a display window in one of the shopfronts
function shopGlassAt(x,y,z){for(const o of SHOPF_G){if(Math.abs(o.x-x)>12||Math.abs(o.y-z)>12||!o.glass)continue;const ry=o.g.rotation.y,c=Math.cos(ry),s=Math.sin(ry);const dx=x-o.x,dz=z-o.y;const lx=dx*c-dz*s,lz=dx*s+dz*c,ly=y-o.g.position.y;if(Math.abs(lz)>0.6)continue;
    for(let k=0;k<o.glass.length;k++){const q=o.glass[k];if(Math.abs(lx-q[0])<=q[2]/2&&ly>=q[1]-q[3]/2&&ly<=q[1]+q[3]/2){const wx=o.x+q[0]*c,wz=o.y-q[0]*s;return {key:`shop:${o.x.toFixed(1)}:${k}`,x:wx+s*0.1,z:wz+c*0.1,y:o.g.position.y+q[1],w:q[2],h:q[3],ry}}}}return null}
function fireRifle(){if(RIFLE.cool>0)return;if(!(S.ammo>0)){RIFLE.cool=0.4;blip(1800,0.02);toast(tr('Klick','Click'),tr('Magasinet är tomt. Leta efter fler patroner i bodarna. F igen kastar geväret.','The magazine is empty. Look for more cartridges in the sheds. F again throws the rifle away.'));if(RIFLE.empty){HELD.act=0.45;HELD.actKind='throw';HELD.pend=0.19}RIFLE.empty=true;return}
  RIFLE.empty=false;S.ammo--;RIFLE.cool=1.1;const o=muzzle(),d=aimDir();gunSound();shake=Math.max(shake,0.18);puff(o[0],o[1],o[2],0xd0ccc4,6,0.05,0.4);
  if(!RIFLE.flash){RIFLE.flash=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,6),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:0.9}));scene.add(RIFLE.flash)}RIFLE.flash.position.set(o[0],o[1],o[2]);RIFLE.flash.visible=true;RIFLE.flashT=0.06;
  setTimeout(()=>boltSound(0),550);
  // every animal within earshot runs
  for(const A of ANIMALS){if(A.dead)continue;const dd=Math.hypot(A.x-P.x,A.y-P.y);if(dd<320){A.st='flee';A.t=5+Math.random()*4;const aw=Math.atan2(A.y-P.y,A.x-P.x)+(Math.random()-0.5)*0.9;const fd=60+Math.random()*60;const x=A.x+Math.cos(aw)*fd,y=A.y+Math.sin(aw)*fd;if(animalOK(A,x,y)){A.tx=x;A.ty=y}}}
  const h=traceShot(o,d,420);if(!h)return;
  if(h.kind==='animal'){const A=h.A;A.dead=true;A.deadT=0;A.st='dead';A.spd=0;thud(h.x,h.z);puff(h.x,h.y,h.z,0x8a7a64,4,0.06,0.3);const nm={deer:['Rådjuret','The deer'],fox:['Räven','The fox'],badger:['Grävlingen','The badger'],moose:['Älgen','The moose'],hare:['Haren','The hare']}[A.kind]||['Djuret','The animal'];
    S.shot=(S.shot||0)+1;toast(tr('Träff','Hit'),tr(`${nm[0]} faller ihop i gräset.`,`${nm[1]} collapses in the grass.`),'#ffb040');return}
  if(h.kind==='wall'){const W=shopGlassAt(h.x,h.y,h.z)||windowAt(h.b,h.x,h.y,h.z);if(W&&breakGlass(W))return;puff(h.x,h.y,h.z,0xb8b0a0,5,0.05,0.2);ricochet(h.x,h.z);bulletHole(h,d);return}
  if(h.kind==='water'){if(typeof splash==='function')splash(h.x,h.z,0.5);return}
  puff(h.x,h.y+0.05,h.z,0x7a6a52,6,0.06,0.5);bulletHole(h,d)}
function updateRifle(dt){RIFLE.cool=Math.max(0,RIFLE.cool-dt);if(RIFLE.flashT>0){RIFLE.flashT-=dt;if(RIFLE.flashT<=0)RIFLE.flash.visible=false}updateSmoke(dt);
  for(let i=RIFLE.shards.length-1;i>=0;i--){const s=RIFLE.shards[i];s.life-=dt;s.vy-=9.8*dt;s.o.position.x+=s.vx*dt;s.o.position.y+=s.vy*dt;s.o.position.z+=s.vz*dt;s.o.rotation.x+=s.sx*dt;s.o.rotation.z+=s.sz*dt;
    const g=groundAt(s.o.position.x,s.o.position.z);if(s.o.position.y<g+0.01){s.o.position.y=g+0.01;s.vx=s.vy=s.vz=s.sx=s.sz=0}if(s.life<=0){scene.remove(s.o);s.o.geometry.dispose();RIFLE.shards.splice(i,1)}}
  // aim and crosshair
  const armed=HELD.kind==='rifle'&&P.mode==='foot'&&!menuOpen;if(!RIFLE.xh){const x=document.createElement('div');x.id='xhair';x.style.cssText='position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;pointer-events:none;z-index:30;display:none';
    x.innerHTML='<svg width="26" height="26" viewBox="0 0 26 26"><g stroke="#000" stroke-opacity=".55" stroke-width="3.2"><path d="M13 2v7M13 17v7M2 13h7M17 13h7"/></g><g stroke="#fff" stroke-width="1.4"><path d="M13 2v7M13 17v7M2 13h7M17 13h7"/></g><circle cx="13" cy="13" r="1.4" fill="#ff5030"/></svg><div style="position:absolute;left:30px;top:4px;font:bold 12px monospace;color:#ffe81a;text-shadow:0 0 3px #000;white-space:nowrap"></div>';document.body.appendChild(x);RIFLE.xh=x}
  if(!armed){RIFLE.xh.style.display='none';return}
  // drag the camera down to aim up; small help onto an animal close to the line of fire
  let v=clamp((0.3-CAM.pitch)*1.3+0.02,-0.45,0.6);RIFLE.aimT-=dt;
  RIFLE.aimV=v;
  if(RIFLE.aimT<=0){RIFLE.aimT=0.1;const o=muzzle0(),f=aimFree();let lock=null,sd=0.085;
    for(const A of ANIMALS){if(A.dead||!A.mesh||!A.mesh.visible)continue;const C=animalCentre(A);const dx=C[0]-o[0],dy=C[1]-o[1],dz=C[2]-o[2],L=Math.hypot(dx,dy,dz);if(L>260||L<2)continue;
      const ang=Math.acos(clamp((dx*f[0]+dy*f[1]+dz*f[2])/L,-1,1));const tol=Math.max(sd*0.5,Math.min(sd,Math.atan2(2.2,L)));if(ang<tol){const h=traceShot(o,[dx/L,dy/L,dz/L],L+2);if(h&&h.kind==='animal'&&h.A===A){sd=ang;lock=A}}}
    RIFLE.lockA=lock;const d=aimDir();const h=traceShot(muzzle(),d,420);const o2=muzzle();RIFLE.hit=h?[h.x,h.y,h.z]:[o2[0]+d[0]*120,o2[1]+d[1]*120,o2[2]+d[2]*120]}
  const p=_v1.set(RIFLE.hit[0],RIFLE.hit[1],RIFLE.hit[2]).project(camera);const vis=p.z<1&&Math.abs(p.x)<1.05&&Math.abs(p.y)<1.05;RIFLE.xh.style.display=vis?'block':'none';
  RIFLE.xh.style.transform=`translate(${(p.x*0.5+0.5)*innerWidth}px,${(-p.y*0.5+0.5)*innerHeight}px)`;RIFLE.xh.lastChild.textContent=tr(`${S.ammo||0} patroner`,`${S.ammo||0} rounds`)+(RIFLE.lockA?tr(' · låst',' · locked'):'');RIFLE.xh.firstChild.style.filter=RIFLE.lockA?'drop-shadow(0 0 2px #f00) hue-rotate(0deg)':'';{const gs=RIFLE.xh.querySelectorAll('g')[1];if(gs)gs.setAttribute('stroke',RIFLE.lockA?'#ff3a2a':'#fff')}}
// ---------- sounds ----------
function gunSound(){if(!AC)return;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(6000,t);f.frequency.exponentialRampToValueAtTime(260,t+0.5);
  const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.9,t+0.004);g.gain.exponentialRampToValueAtTime(0.0008,t+0.7);
  // the echo off the islands
  const dl=AC.createDelay(2);dl.delayTime.value=0.62;const fb=AC.createGain();fb.gain.value=0.38;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=800;
  s.connect(f);f.connect(g);g.connect(master);g.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(master);s.start(t);s.stop(t+0.7);
  const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(38,t+0.18);og.gain.setValueAtTime(0.7,t);og.gain.exponentialRampToValueAtTime(0.001,t+0.25);o.connect(og);og.connect(master);o.start(t);o.stop(t+0.26);
  setTimeout(()=>{try{fb.disconnect();lp.disconnect();dl.disconnect()}catch(e){}},5000)}
function boltSound(dly){if(!AC)return;const t=AC.currentTime+dly;for(const [k,fq] of [[0,2600],[0.16,1900],[0.3,2300]]){const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=fq;f.Q.value=6;const g=AC.createGain();g.gain.setValueAtTime(0.18,t+k);g.gain.exponentialRampToValueAtTime(0.0005,t+k+0.05);s.connect(f);f.connect(g);g.connect(master);s.start(t+k);s.stop(t+k+0.06)}}
function shatterSound(x,z){if(!AC)return;const t=AC.currentTime;const d=Math.hypot(x-P.x,z-P.y);const v=1/(1+d/25);const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=2800;const g=AC.createGain();g.gain.setValueAtTime(0.35*v,t+0.03);g.gain.exponentialRampToValueAtTime(0.0005,t+0.5);s.connect(f);f.connect(g);g.connect(master);s.start(t+0.03);s.stop(t+0.52);
  for(let i=0;i<9;i++){const o=AC.createOscillator(),og=AC.createGain();const tt=t+0.05+Math.random()*0.7;o.frequency.value=2500+Math.random()*4500;og.gain.setValueAtTime(0.05*v,tt);og.gain.exponentialRampToValueAtTime(0.0003,tt+0.09);o.connect(og);og.connect(master);o.start(tt);o.stop(tt+0.1)}}
function thud(x,z){if(!AC)return;const t=AC.currentTime+0.04;const v=1/(1+Math.hypot(x-P.x,z-P.y)/40);const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=400;const g=AC.createGain();g.gain.setValueAtTime(0.3*v,t);g.gain.exponentialRampToValueAtTime(0.0005,t+0.2);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.22)}
function ricochet(x,z){if(!AC)return;const t=AC.currentTime+0.02;const v=1/(1+Math.hypot(x-P.x,z-P.y)/40);const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(3200,t);o.frequency.exponentialRampToValueAtTime(900,t+0.25);g.gain.setValueAtTime(0.05*v,t);g.gain.exponentialRampToValueAtTime(0.0005,t+0.28);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.3)}
// a shot animal lies on its side
function deadAnimal(A,dt,d){if(d>420){if(A.mesh)A.mesh.visible=false;return}if(!A.mesh){A.mesh=makeAnimalMesh(A.kind);scene.add(A.mesh)}const m=A.mesh;m.visible=true;A.deadT=(A.deadT||0)+dt;const f=Math.min(1,A.deadT/0.45);const sp=A.sp,s=sp.scale||1;
  m.position.set(A.x,groundAt(A.x,A.y)+sp.bw*0.5*s*f,A.y);m.quaternion.setFromAxisAngle(_yAx,-A.a);_qR.setFromAxisAngle(_xAx,f*f*Math.PI/2);m.quaternion.multiply(_qR)}
const _yAx=new THREE.Vector3(0,1,0),_xAx=new THREE.Vector3(1,0,0),_qR=new THREE.Quaternion();

// ---------- bullet holes: a dark hole with a ring of chipped paint or dirt, left where the bullet stopped ----------
let HOLE_TEX=null;
function holeTex(){if(HOLE_TEX)return HOLE_TEX;const N=64,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d');const r=mulberry32(31);
  for(let i=0;i<26;i++){const a=r()*TAU,d=6+r()*9;c.fillStyle=`rgba(${200+r()*40},${190+r()*40},${170+r()*40},${0.35+r()*0.3})`;c.beginPath();c.arc(32+Math.cos(a)*d,32+Math.sin(a)*d,1.5+r()*3,0,TAU);c.fill()}
  const g=c.createRadialGradient(32,32,1,32,32,11);g.addColorStop(0,'rgba(8,6,4,1)');g.addColorStop(0.45,'rgba(20,16,12,0.95)');g.addColorStop(1,'rgba(40,32,24,0)');c.fillStyle=g;c.beginPath();c.arc(32,32,11,0,TAU);c.fill();
  for(let i=0;i<7;i++){const a=r()*TAU;c.strokeStyle='rgba(20,16,12,0.6)';c.lineWidth=1;c.beginPath();c.moveTo(32+Math.cos(a)*6,32+Math.sin(a)*6);c.lineTo(32+Math.cos(a)*(12+r()*8),32+Math.sin(a)*(12+r()*8));c.stroke()}
  HOLE_TEX=new THREE.CanvasTexture(cv);HOLE_TEX.colorSpace=THREE.SRGBColorSpace;return HOLE_TEX}
let HOLE_MAT=null;const HOLES=[];
function bulletHole(h,d){if(!HOLE_MAT)HOLE_MAT=new THREE.MeshStandardMaterial({map:holeTex(),transparent:true,depthWrite:false,roughness:0.95,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
  let nx=-d[0],ny=-d[1],nz=-d[2];
  if(h.kind==='wall'&&h.b){const b=h.b,P2=b.pts,n=b.n;let best=1e9,e=null;for(let i=0;i<n;i++){const j=(i+1)%n;const r2=segDist(h.x,h.z,P2[2*i],P2[2*i+1],P2[2*j],P2[2*j+1]);if(r2[0]<best){best=r2[0];e=[P2[2*j]-P2[2*i],P2[2*j+1]-P2[2*i+1]]}}
    if(e){const L=Math.hypot(e[0],e[1])||1;nx=e[1]/L;nz=-e[0]/L;ny=0;if(nx*d[0]+nz*d[2]>0){nx=-nx;nz=-nz}}}
  else if(h.kind==='ground'){nx=0;ny=1;nz=0}else return;
  const sz=h.kind==='ground'?0.16:0.12;const m=new THREE.Mesh(new THREE.PlaneGeometry(sz,sz),HOLE_MAT);m.position.set(h.x+nx*0.012,h.y+ny*0.012,h.z+nz*0.012);
  m.lookAt(m.position.x+nx,m.position.y+ny,m.position.z+nz);m.rotateZ(Math.random()*TAU);m.receiveShadow=true;scene.add(m);HOLES.push(m);if(HOLES.length>120){const o=HOLES.shift();scene.remove(o);o.geometry.dispose()}}
