// ================= Version 58 (Jonas, 4 Dec 2026) =================
// ---- glasses stay on in vehicles (Jonas): after the rider has been tilted and leant, put the glasses back on the head bone ----
{const _k=updateKarl;updateKarl=function(dt){_k(dt);try{const W=HELD.wear;if(!(P.veh||P.mode==='boat')||!W||!W.shades||!HEADB||!SHADE_REL||!karl)return;
  W.shades.visible=karl.visible&&!!(S.look.shades||S.shades)&&!(typeof FPV43!=='undefined'&&FPV43.k>0.5);if(!W.shades.visible)return;
  karl.updateMatrixWorld(true);_shM.multiplyMatrices(HEADB.matrixWorld,SHADE_REL);_shM.decompose(W.shades.position,W.shades.quaternion,W.shades.scale)}catch(e){}}}
// ---- the dog rides inside the car's own model (Jonas: it glitched): no lag behind the car, no jitter ----
{const _ud=updateDog50;updateDog50=function(dt){_ud(dt);try{const D=DOG50,m=D.m;if(!m)return;const v=P.veh;const st=v&&v.mesh&&v.mesh.userData.seat;
  const inCar=S.dog50&&v&&v.mesh&&st&&(P.mode==='car'&&!v.big||P.mode==='heli')&&!S.ride;
  if(inCar){if(m.parent!==v.mesh)v.mesh.add(m);const sc=v.mesh.scale.x||1;m.position.set(st[0]+(P.mode==='heli'?-0.1:-0.05),st[1]-0.18,-st[2]);m.rotation.set(0,0,0.35);m.scale.setScalar(0.72/sc);
    m.updateMatrixWorld(true);const wp=DOGRIDE56.v.setFromMatrixPosition(m.matrixWorld);D.x=wp.x;D.y=wp.z}
  else if(m.parent!==scene){scene.add(m);m.scale.setScalar(1)}}catch(e){console.error('dog58',e)}}}
// ---- sleep on to the next season (Jonas): wherever you can sleep, at home or in a hotel bed ----
const SGRP58={midsummer:'summer',august:'summer'};function sgrp58(s){return SGRP58[s]||s}
// the next start of each of the other three seasons (midsummer and August count as summer)
function nextSeasons58(){const out=[];const seen=new Set([sgrp58(season50())]);const d0=S.day;for(let k=1;k<=40&&out.length<3;k++){S.day=d0+k;const g=sgrp58(season50());S.day=d0;if(!seen.has(g)){seen.add(g);out.push({k,s:g})}}return out}
function sleepSeason58(n,cost){if(cost&&!pay(cost))return;closeMenu();S.day+=n.k;S.time=7*60+30;normDay();if(typeof applyTime==='function')applyTime();S.drunkT=0;S.alc=0;S.drunkLv=0;
  try{SEAS50.cur=null;applySeason50()}catch(e){}const nm=(typeof SEAS_NAME56!=='undefined'&&SEAS_NAME56[n.s])||[n.s,n.s];const dt=gameDate();
  toast(tr('Du sov länge','You slept a long time'),tr(`${n.k} dygn senare: ${nm[0].toLowerCase()}, ${dt.getUTCDate()} ${dt.toLocaleString('sv-SE',{month:'long',timeZone:'UTC'})}. Skägget har vuxit.`,`${n.k} days later: ${nm[1].toLowerCase()}, ${dt.getUTCDate()} ${dt.toLocaleString('en-GB',{month:'long',timeZone:'UTC'})}. Your beard has grown.`),'#7ad')}
{const _om=openMenu;openMenu=function(cfg){try{if(cfg&&cfg.opts&&!cfg.s58&&cfg.opts.some(o=>o&&/^(Sov |Sleep |Enkelrum|Single room)/.test(o.t||''))){cfg.s58=1;const hotel=cfg.opts.some(o=>/^(Enkelrum|Single room)/.test(o.t||''));const add=[];
  for(const n of nextSeasons58()){const nm=(typeof SEAS_NAME56!=='undefined'&&SEAS_NAME56[n.s])||[n.s,n.s];const cost=hotel?Math.min(1500,n.k*120):0;
    const o={t:tr(`Sov tills det blir ${nm[0].toLowerCase()} (${n.k} ${n.k===1?'dygn':'dygn'}${cost?`, ${cost} kr`:''})`,`Sleep until ${nm[1].toLowerCase()} (${n.k} ${n.k===1?'day':'days'}${cost?`, ${cost} kr`:''})`),f:()=>sleepSeason58(n,cost)};if(cost&&S.money<cost)o.dis=true;add.push(o)}
  cfg.opts.splice(Math.max(1,cfg.opts.length-1),0,...add)}}catch(e){console.error('sleep58',e)}return _om.apply(this,arguments)}}
// ---- raised asphalt (Jonas): paved roads stand ~7 cm above the ground and sidewalks ~13 cm, with a kerb face at the edge ----
// Each near terrain chunk gets ribbons over its paved roads, drawn with the chunk's own material so the painted lines and the detail stay.
// RL58 keeps a 0.5 m lift raster per chunk for surfAt, so wheels and feet stand on the raised surface.
const RL58={m:new Map(),cs:0.5,n:TS/0.5,road:0.07,walk:0.13,kerbM:null,walkM:null};
function rlKey58(ci,cj){return ci+','+cj}
function rlLiftAt58(x,y){const ci=Math.floor(x/TS),cj=Math.floor(y/TS);const A=RL58.m.get(rlKey58(ci,cj));if(!A)return 0;const i=Math.floor((x-ci*TS)/RL58.cs),j=Math.floor((y-cj*TS)/RL58.cs);return A[j*RL58.n+i]/100}
function rlRoad58(rd){if(rd.tunnel||rd.bridge||!rd.paved)return 0;if(rd.type==='steps'||rd.type==='platform')return 0;if(/footway|pedestrian|cycleway/.test(rd.type))return RL58.walk;if(rd.drive)return RL58.road;return 0}
function rlBuild58(ci,cj,mat){const x0=ci*TS,y0=cj*TS,x1=x0+TS,y1=y0+TS;const A=new Uint8Array(RL58.n*RL58.n);const P=[],U=[],K=[],W=[];let any=false;
  // v59: an extended raster (8 m margin) is marked first, so a kerb is only built where the ground beyond it is not raised road too
  const M=16,NE=RL58.n+2*M,E=new Uint8Array(NE*NE),ex0=x0-M*RL58.cs,ey0=y0-M*RL58.cs;
  const mark=(ax,ay,bx,by,hw,lift)=>{const L=Math.hypot(bx-ax,by-ay)||1;const mi=Math.max(0,Math.floor((Math.min(ax,bx)-hw-ex0)/RL58.cs)),Mi=Math.min(NE-1,Math.floor((Math.max(ax,bx)+hw-ex0)/RL58.cs)),mj=Math.max(0,Math.floor((Math.min(ay,by)-hw-ey0)/RL58.cs)),Mj=Math.min(NE-1,Math.floor((Math.max(ay,by)+hw-ey0)/RL58.cs));const lv=Math.round(lift*100);
    for(let j=mj;j<=Mj;j++)for(let i=mi;i<=Mi;i++){const px=ex0+(i+0.5)*RL58.cs,py=ey0+(j+0.5)*RL58.cs;const t=clamp(((px-ax)*(bx-ax)+(py-ay)*(by-ay))/(L*L),0,1);if(Math.hypot(px-ax-(bx-ax)*t,py-ay-(by-ay)*t)<=hw){const k=j*NE+i;if(E[k]<lv)E[k]=lv}}};
  const liftE=(x,y)=>{const i=Math.floor((x-ex0)/RL58.cs),j=Math.floor((y-ey0)/RL58.cs);if(i<0||j<0||i>=NE||j>=NE)return 0;return E[j*NE+i]/100};
  const list=roadsIn(x0-12,y0-12,x1+12,y1+12);const segs=[];
  for(const pass of [0,1])for(const rd of list){const lift=rlRoad58(rd);if(!lift||(pass===0)!==(lift===RL58.road))continue;const walk=lift===RL58.walk;const hw=walk?rd.w/2:rd.w/2+0.1;
    const src=rd.pts,pts=[];for(let k=0;k+3<src.length;k+=2){const ax=src[k],ay=src[k+1],bx=src[k+2],by=src[k+3];const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/2.5));for(let s=0;s<n;s++)pts.push([ax+(bx-ax)*s/n,ay+(by-ay)*s/n])}pts.push([src[src.length-2],src[src.length-1]]);
    const N=pts.length;if(N<2)continue;const nrm=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [-dy/l,dx/l]});
    for(let i=0;i+1<N;i++){const a=pts[i],b=pts[i+1];const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;if(cx<ex0||cx>=x1+M*RL58.cs||cy<ey0||cy>=y1+M*RL58.cs)continue;
      if(walk){const nr=nearRoad(cx,cy,12,DRIVEF);if(nr&&nr.d<nr.rd.hw+0.4&&nr.rd.paved)continue}
      if(onPier(cx,cy)||(typeof onBridge==='function'&&onBridge(cx,cy,groundAt(cx,cy)+1)))continue;
      mark(a[0],a[1],b[0],b[1],hw,lift);if(cx>=x0&&cx<x1&&cy>=y0&&cy<y1)segs.push({a,b,na:nrm[i],nb:nrm[i+1],hw,lift,walk})}}
  for(let j=0;j<RL58.n;j++)for(let i=0;i<RL58.n;i++)A[j*RL58.n+i]=E[(j+M)*NE+i+M];
  for(const S8 of segs){const {a,b,hw,lift,walk}=S8;any=true;
      const v=[];for(const [p,n] of [[a,S8.na],[b,S8.nb]])for(const s of [-1,1]){const x=p[0]+n[0]*hw*s,y=p[1]+n[1]*hw*s;const g=groundAt(x,y);v.push([x,g+lift,y,g-0.06])}
      const base=P.length/3;for(const q of v){P.push(q[0],q[1],q[2]);U.push((q[0]-x0)/TS,1-(q[2]-y0)/TS)}K.push(base,base+2,base+1,base+1,base+2,base+3);
      // kerb faces, only where the ground outside is lower (not another raised road or walk)
      const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,nn=[(S8.na[0]+S8.nb[0])/2,(S8.na[1]+S8.nb[1])/2];
      for(const [s0,s1,sg] of [[0,2,-1],[3,1,1]]){const ox=mx+nn[0]*sg*(hw+0.3),oy=my+nn[1]*sg*(hw+0.3);if(liftE(ox,oy)>=lift-0.005)continue;
        const p0=v[s0],p1=v[s1];const kb=W.length/3;W.push(p0[0],p0[1],p0[2],p1[0],p1[1],p1[2],p1[0],p1[3],p1[2],p0[0],p0[3],p0[2]);(walk?RL58.wi:RL58.ri).push(kb,kb+1,kb+2,kb,kb+2,kb+3)}}
  if(any)RL58.m.set(rlKey58(ci,cj),A);else RL58.m.delete(rlKey58(ci,cj));
  if(!P.length)return null;const g=new THREE.Group();
  const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));tg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));tg.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(P.length).map((_,i)=>i%3===1?1:0),3));tg.setIndex(K);
  const top=new THREE.Mesh(tg,mat);top.receiveShadow=true;top.name='road58';g.add(top);
  const mk=(idx,m)=>{if(!idx.length)return;const kg=new THREE.BufferGeometry();kg.setAttribute('position',new THREE.Float32BufferAttribute(W,3));kg.setIndex(idx.slice());kg.computeVertexNormals();const o=new THREE.Mesh(kg,m);o.receiveShadow=true;g.add(o)};
  if(!RL58.kerbM){RL58.kerbM=new THREE.MeshStandardMaterial({color:0x3e3e3c,roughness:0.95,side:THREE.DoubleSide});RL58.walkM=new THREE.MeshStandardMaterial({color:0x8e8c86,roughness:0.85,side:THREE.DoubleSide})}
  mk(RL58.ri,RL58.kerbM);mk(RL58.wi,RL58.walkM);return g}
{const _bc=buildChunk;buildChunk=function(ci,cj){const res=_bc(ci,cj);try{if(res&&res.mat){RL58.ri=[];RL58.wi=[];const g=rlBuild58(ci,cj,res.mat);if(g){res.grp.add(g);g.traverse(o=>{if(o.geometry)res.disp.push(o.geometry)})}}}catch(e){console.error('road58',e)}return res}}
{const _s=surfAt;surfAt=function(x,y,h){const r=_s(x,y,h);try{const L=rlLiftAt58(x,y);if(L>0){const g=groundAt(x,y);if(r<=g+0.03)return g+L}}catch(e){}return r}}
// ---- grass tufts (Jonas: less detail, taller): fewer, broader blades on each card; the cards are drawn taller in updateGrass ----
grassTexture=function(){const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');const r=mulberry32(78);
  for(let i=0;i<24;i++){const x=12+r()*104,h=120+r()*130,lean=(r()-0.5)*40,w=3+r()*3.5;const sh=0.6+r()*0.4;g.fillStyle=`rgb(${(78+r()*40)*sh|0},${(112+r()*50)*sh|0},${(46+r()*24)*sh|0})`;
    g.beginPath();g.moveTo(x-w,256);g.quadraticCurveTo(x+lean*0.3,256-h*0.6,x+lean,256-h);g.quadraticCurveTo(x+lean*0.3+1,256-h*0.6,x+w,256);g.fill()}
  for(let i=0;i<3;i++){const x=24+r()*80,y=40+r()*80;const col=['#f4f0e0','#e8d040','#c86ad0'][i];g.fillStyle=col;for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.26)*3,y+Math.sin(k*1.26)*3,2.4,0,TAU);g.fill()}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t};
// ---- Hembygdsgården (Jonas): the house at 47,-335; fika, and tables with parasols and chairs facing the water ----
const HEM58={x:47,y:-335,done:false};
function hemWaterDir58(x,y){let best=null;for(let k=0;k<32;k++){const a=k*TAU/32;for(let d=4;d<90;d+=1.5){if(groundAt(x+Math.cos(a)*d,y+Math.sin(a)*d)<0.02){if(!best||d<best.d)best={a,d};break}}}return best}
function hemChair58(m){const g=new THREE.Group();g.add(bx(0.44,0.04,0.42,m,0,0.45,0));g.add(bx(0.44,0.42,0.04,m,0,0.68,-0.2));for(const [x,z] of [[-0.19,-0.18],[0.19,-0.18],[-0.19,0.18],[0.19,0.18]])g.add(bx(0.035,0.45,0.035,m,x,0.225,z));return g}
function hemTable58(i){const g=new THREE.Group();const wht=mat(0xf2f0ea,{roughness:0.5}),wood=mat(0x8a6a48,{roughness:0.8});
  const top=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.04,24),wht);top.position.y=0.74;g.add(top);g.add(bx(0.05,0.72,0.05,wht,0,0.36,0));g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.3,0.03,16),wht));
  // the parasol: pole through the table, a canvas cone in green or red/white stripes
  g.add(bx(0.04,2.3,0.04,mat(0xd8d4cc,{metalness:0.4,roughness:0.4}),0,1.15,0));
  const cv=document.createElement('canvas');cv.width=256;cv.height=64;const c=cv.getContext('2d');const cols=i%2?['#c8302a','#f4f0e6']:['#2f6a42','#e8e2cc'];for(let k=0;k<8;k++){c.fillStyle=cols[k%2];c.fillRect(k*32,0,32,64)}const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
  const pa=new THREE.Mesh(new THREE.ConeGeometry(1.35,0.45,16,1,true),new THREE.MeshStandardMaterial({map:tx,roughness:0.85,side:THREE.DoubleSide}));pa.position.y=2.12;g.add(pa);
  const cm=mat(i%3===0?0xf2f0ea:0x6a4a30,{roughness:0.7});for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;const ch=hemChair58(cm);ch.position.set(Math.cos(a)*0.75,0,Math.sin(a)*0.75);ch.rotation.y=-a-Math.PI/2;g.add(ch)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
function addHem58(){HEM58.done=true;let b=null,bd=30;for(const o of BLD){const d=Math.hypot(o.cx-HEM58.x,o.cy-HEM58.y);if(d<bd){bd=d;b=o}}const cx=b?b.cx:HEM58.x,cy=b?b.cy:HEM58.y;if(b)b.name='Hembygdsgården';
  const W=hemWaterDir58(cx,cy);const a=W?W.a:0,ca=Math.cos(a),sa=Math.sin(a);const half=b?Math.max(b.x1-b.x0,b.y1-b.y0)/2:6;
  // tables in rows between the house and the shore, the chairs round them; only on dry, fairly flat open ground
  const g=new THREE.Group();g.name='hem58';let n=0;const spots=[];const d0=Math.min(half*0.75+4,W?W.d-4:12),d1=W?W.d-3:d0+12;
  for(let d=d0;d<=d1&&n<8;d+=3.4)for(const s of [0,-3.6,3.6,-7.2,7.2]){if(n>=8)break;const x=cx+ca*d-sa*s,y=cy+sa*d+ca*s;const h=groundAt(x,y);if(h<0.35||buildingAt(x,y,1.4)||rdistAt(x,y)<3||onPier(x,y))continue;
    if(Math.abs(groundAt(x+1,y)-groundAt(x-1,y))>0.5||Math.abs(groundAt(x,y+1)-groundAt(x,y-1))>0.5)continue;if(spots.some(q=>Math.hypot(q[0]-x,q[1]-y)<3))continue;
    const t=hemTable58(n);t.position.set(x,h,y);t.rotation.y=-a;g.add(t);spots.push([x,y]);n++}
  // a name board on two posts on the land side of the house
  const sx=cx-ca*(half+2.5),sy=cy-sa*(half+2.5);const sg=new THREE.Group();const wood=mat(0x5a4230,{roughness:0.9});sg.add(bx(0.1,2.0,0.1,wood,-1.1,1.0,0));sg.add(bx(0.1,2.0,0.1,wood,1.1,1.0,0));
  const sign=makeSign(['HEMBYGDSGÅRDEN',tr('Kaffe · Våfflor · Bullar','Coffee · Waffles · Buns')],'#f2ece0','#2a3a2a',2.4,0.8);sign.position.set(0,1.75,0.06);sg.add(sign);const s2=sign.clone();s2.rotation.y=Math.PI;s2.position.z=-0.06;sg.add(s2);
  sg.position.set(sx,groundAt(sx,sy),sy);sg.rotation.y=-a+Math.PI/2;g.add(sg);scene.add(g);HEM58.g=g;HEM58.spots=spots;
  const px=spots.length?spots[0][0]:cx+ca*(half+2),py=spots.length?spots[0][1]:cy+sa*(half+2);POIS.push({kind:'hem58',name:'Hembygdsgården',x:(px+cx+ca*(half+1))/2,y:(py+cy+sa*(half+1))/2,r:6})}
{const _u=update;update=function(dt){_u(dt);if(!HEM58.done&&worldReady&&typeof BLD!=='undefined'&&BLD.length){try{addHem58()}catch(e){HEM58.done=true;console.error('hem58',e)}}}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='hem58')return tr('Fika på Hembygdsgården','Have fika at Hembygdsgården');return _l(p)}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='hem58')return hemMenu58(p);return _x(p)}}
function hemMenu58(){const eat=(price,min,sv,en,item)=>{if(!pay(price))return;advance(min);closeMenu();if(item)give(item);toast('Hembygdsgården',tr(sv,en),'#e8c868')};
  openMenu({page:'LAZY-TEXT 295 · VAXHOLM',title:'HEMBYGDSGÅRDEN · KAFÉ',
  lines:[{t:tr('Ett gammalt trähus vid vattnet. Kakorna ligger under glasklockor på disken, kaffet står på värmeplattan och en burk för pengarna står bredvid. Borden under parasollerna vetter mot vattnet.','An old wooden house by the water. The cakes sit under glass domes on the counter, the coffee is on the hot plate and there is a jar for the money beside it. The tables under the parasols face the water.')}],
  opts:[{t:tr('Kaffe och kanelbulle (30 kr)','Coffee and a cinnamon bun (30 kr)'),dis:S.money<30,f:()=>eat(30,15,'Du sitter vid ett bord och tittar på båtarna. Bullen är fortfarande ljummen.','You sit at a table and watch the boats. The bun is still warm.','coffee')},
    {t:tr('Våffla med sylt och grädde (40 kr)','Waffle with jam and cream (40 kr)'),dis:S.money<40,f:()=>eat(40,20,'Hjortronsylt och vispgrädde. En geting är också intresserad.','Cloudberry jam and whipped cream. A wasp is interested too.')},
    {t:tr('Prinsesstårta och kaffe (45 kr)','Princess cake and coffee (45 kr)'),dis:S.money<45,f:()=>eat(45,20,'Grön marsipan, vaniljkräm och en rosa ros på toppen.','Green marzipan, custard and a pink rose on top.','coffee')},
    {t:tr('Saft och mazarin (25 kr)','Cordial and an almond tart (25 kr)'),dis:S.money<25,f:()=>eat(25,10,'Rabarbersaft i ett högt glas. Mazarinen smular.','Rhubarb cordial in a tall glass. The tart crumbles.')}]});return true}
// ---- the rifle can hit the dog (Jonas). It falls over and lies there; a new stray turns up at the same spot after three days ----
function dogRay58(o,d){const D=DOG50;if(!D||!D.m||!D.m.visible||S.dogDead58)return null;const c=new THREE.Vector3();D.m.getWorldPosition(c);c.y+=0.35;
  const ox=o[0]-c.x,oy=o[1]-c.y,oz=o[2]-c.z,dl=Math.hypot(d[0],d[1],d[2])||1,dx=d[0]/dl,dy=d[1]/dl,dz=d[2]/dl;const b=ox*dx+oy*dy+oz*dz,cc=ox*ox+oy*oy+oz*oz-0.42*0.42;const disc=b*b-cc;if(disc<0)return null;const t=-b-Math.sqrt(disc);return t>0?{t,x:c.x,y:c.y,z:c.z}:null}
{const _f=fireRifle;fireRifle=function(){const tw=traceShot;let dog=null;traceShot=function(o,d,m){const h=tw(o,d,m);if(m>=400&&!dog){const r=dogRay58(o,d);if(r){const hd=h?Math.hypot(h.x-o[0],h.y-o[1],h.z-o[2]):1e9;if(r.t<hd){dog=r;return null}}}return h};
  try{_f()}finally{traceShot=tw}if(dog){try{const D=DOG50;S.dogDead58={t:gameMin56(),x:D.x,y:D.y,a:D.a};S.dog50=false;puff(dog.x,dog.y,dog.z,0x7a2a22,6,0.05,0.35);thud(dog.x,dog.z);S.shot=(S.shot||0)+1;
    toast(tr('Träff','Hit'),tr('Hunden gnyr till och blir liggande. Det blir väldigt tyst.','The dog yelps once and lies still. It gets very quiet.'),'#ffb040')}catch(e){console.error('dogshot58',e)}}}}
{const _ud=updateDog50;updateDog50=function(dt){const X=S.dogDead58,D=DOG50;if(X&&D&&D.m){if(gameMin56()-X.t>3*1440){S.dogDead58=null;D.m.rotation.set(0,0,0);if(D.home){D.x=D.home.x;D.y=D.home.y}return _ud(dt)}
    if(D.m.parent!==scene)scene.add(D.m);D.m.visible=true;D.m.scale.setScalar(1);D.x=X.x;D.y=X.y;D.m.position.set(X.x,surfAt(X.x,X.y,groundAt(X.x,X.y)+1)+0.12,X.y);D.m.rotation.set(Math.PI/2,-X.a,0,'YXZ');if(D.poi)D.poi.x=1e9;return}return _ud(dt)}}
// ---- animals (Jonas: more realistic): fur grown as shells over the coat, and a new cat built like the other animals ----
// Each fur-textured part gets 5 thin copies pushed out along its normals; each copy keeps fewer, thinner hair tips,
// so the outline turns soft and hairy instead of a smooth plastic blob.
const FUR58={set:new WeakSet(),cache:new Map(),N:5,len:{deer:0.011,moose:0.02,fox:0.024,badger:0.028,hare:0.02,dog:0.016,cat:0.014}};
{const _fm=furMat;furMat=function(){const m=_fm.apply(this,arguments);try{FUR58.set.add(m)}catch(e){}return m}}
function furShellMat58(src,k){const key=src.uuid+':'+k;let m=FUR58.cache.get(key);if(m)return m;m=src.clone();m.map=src.map;const L=(k+1)/FUR58.N;
  m.onBeforeCompile=sh=>{sh.uniforms.uOff58={value:0};m.userData.sh=sh;sh.uniforms.uL58={value:L};
    sh.vertexShader='uniform float uOff58;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n  transformed+=normalize(objectNormal)*uOff58;transformed.y-=uOff58*0.35;');
    sh.fragmentShader='uniform float uL58;\nfloat fh58(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  {vec2 c=vMapUv*vec2(150.,190.);vec2 f=fract(c)-0.5;float h=fh58(floor(c));if(h<uL58*0.9||length(f)>0.5*(1.-uL58*0.75))discard;diffuseColor.rgb*=mix(0.72,1.08,uL58);}`)};
  m.customProgramCacheKey=()=>'fur58:'+k;m.userData.L=L;FUR58.cache.set(key,m);return m}
function furShells58(g,kind){const len=FUR58.len[kind]||0.015;const list=[];g.traverse(o=>{if(o.isMesh&&!o.userData.fur58&&FUR58.set.has(o.material)&&o.geometry.attributes.uv)list.push(o)});
  for(const o of list)for(let k=0;k<FUR58.N;k++){const sm=furShellMat58(o.material,k);const s=new THREE.Mesh(o.geometry,sm);s.userData.fur58=1;s.castShadow=false;s.receiveShadow=true;
    // the push-out is in the part's own units; scaled parts (the neck) get it divided back
    const sc=Math.max(1e-3,(o.scale.x+o.scale.y+o.scale.z)/3);s.onBeforeRender=()=>{const sh=sm.userData.sh;if(sh)sh.uniforms.uOff58.value=len*(k+1)/FUR58.N/sc};o.add(s);(g.userData.fur58s||(g.userData.fur58s=[])).push(s)}
  return g}
// ---- v59 (Jonas): a more detailed dog: a finer body, a real dog's head (rounded skull, stop, muzzle, jaw, wet nose, brows,
// soft half-folded ears), muscled shoulders and thighs, rounded paws and a long tapered tail that curves up ----
function dogDetail59(g){const u=g.userData;if(!u||!u.hd)return;const D=ANI29.dog,sp=SPECIES.dog,L=sp.len,x0=-L*0.55,x1=L*0.55;
  const body=g.children.find(o=>o.isMesh);if(body){body.geometry.dispose();body.geometry=blobGeo(x0,x1,D.W,D.H,D.C,44,32,2.3)}
  const hs=sp.head,hl=hs*1.3,hd=u.hd;for(const c of hd.children.slice())hd.remove(c);
  const hm=furMat('dog59H',D.belly,D.coat,D.back,{b0:0.22,b1:0.36}),bel=furMat('dog59J',D.belly,D.belly,D.coat,{b0:0.6,b1:0.9}),dark=mat(0x14100c,{roughness:0.35}),coatM=mat(new THREE.Color(D.coat).getHex(),{roughness:0.92});
  const HW=[[0,hs*0.30],[0.18,hs*0.40],[0.4,hs*0.38],[0.52,hs*0.25],[0.75,hs*0.2],[0.92,hs*0.16],[1,hs*0.07]];
  const HH=[[0,hs*0.30],[0.18,hs*0.40],[0.4,hs*0.36],[0.52,hs*0.21],[0.75,hs*0.17],[0.92,hs*0.15],[1,hs*0.07]];
  const HC=[[0,0],[0.25,hs*0.06],[0.45,hs*0.02],[0.56,-hs*0.07],[0.8,-hs*0.09],[1,-hs*0.1]];
  const head=new THREE.Mesh(blobGeo(-hl*0.3,hl*0.95,HW,HH,HC,30,24,2.1),hm);hd.add(head);
  // lower jaw and chin, a little lighter
  const jaw=new THREE.Mesh(blobGeo(hl*0.18,hl*0.86,[[0,hs*0.2],[0.6,hs*0.15],[1,hs*0.06]],[[0,hs*0.1],[0.6,hs*0.07],[1,hs*0.04]],[[0,-hs*0.18],[1,-hs*0.2]],14,14,2),bel);hd.add(jaw);
  // nose, nostrils and the dark lip line
  const nose=ell(hs*0.09,hs*0.07,hs*0.1,dark,hl*0.93,-hs*0.07,0,12);hd.add(nose);for(const z of [-1,1])hd.add(ell(hs*0.02,hs*0.015,hs*0.02,mat(0x050403,{roughness:0.6}),hl*0.99,-hs*0.08,z*hs*0.035,6));
  for(const z of [-1,1]){const lip=vtube([[hl*0.42,-hs*0.17,z*hs*0.17],[hl*0.66,-hs*0.19,z*hs*0.15],[hl*0.88,-hs*0.16,z*hs*0.09]],hs*0.012,dark,8,5);hd.add(lip)}
  // eyes with a brow ridge above them
  const eyeM=vmat('aniEye',()=>new THREE.MeshStandardMaterial({color:0x0c0a08,roughness:0.08,metalness:0.2}));const iris=mat(0x5a3414,{roughness:0.15});
  for(const z of [-1,1]){const e=ell(hs*0.07,hs*0.065,hs*0.045,iris,hl*0.3,hs*0.12,z*hs*0.27,12);hd.add(e);hd.add(ell(hs*0.04,hs*0.04,hs*0.02,eyeM,hl*0.33,hs*0.12,z*hs*0.305,8));
    const brow=ell(hs*0.11,hs*0.05,hs*0.09,hm,hl*0.26,hs*0.22,z*hs*0.22,10);hd.add(brow)}
  // ears: thick soft leaves that stand at the base and fold forward at the tip
  const ew=hs*0.36,el=hs*0.62;const eg=vgeo('ear:dog59',()=>{const sh=new THREE.Shape();sh.moveTo(-ew/2,0);sh.bezierCurveTo(-ew*0.62,el*0.45,-ew*0.25,el*0.9,0,el);sh.bezierCurveTo(ew*0.3,el*0.9,ew*0.62,el*0.45,ew/2,0);sh.closePath();
    const g2=new THREE.ExtrudeGeometry(sh,{depth:0.008,bevelEnabled:true,bevelThickness:0.006,bevelSize:0.006,bevelSegments:2,curveSegments:12});g2.translate(0,0,-0.004);
    const P3=g2.attributes.position;for(let i=0;i<P3.count;i++){const y=P3.getY(i),t=Math.max(0,(y-el*0.55)/(el*0.45));P3.setZ(i,P3.getZ(i)+t*t*el*0.45);P3.setY(i,y-t*t*el*0.18)}g2.computeVertexNormals();return g2});
  const earM=mat(new THREE.Color(D.back).getHex(),{roughness:0.9,side:THREE.DoubleSide});
  for(const z of [-1,1]){const e=new THREE.Mesh(eg,earM);e.position.set(-hl*0.08,hs*0.3,z*hs*0.24);e.rotation.set(z*0.5,z>0?-0.25:0.25,0.35,'YXZ');hd.add(e)}
  // shoulders and thighs: muscle under the coat where the legs meet the body
  u.legs.forEach((pv,i)=>{const front=i<2;const m=ell(front?0.075:0.095,front?0.11:0.12,0.05,coatM,front?0.0:-0.02,-0.05,0,12);pv.add(m)});
  // legs: rounder segments with fur, light socks on the lower legs; the old hoof-like foot is hidden
  {const upM=furMat('dog59L',D.coat,D.coat,D.back,{b0:0.1,b1:0.2}),loM=furMat('dog59P',D.belly,D.coat,D.coat,{b0:0.18,b1:0.55});
   u.knees.forEach(J=>J.forEach((j,ji)=>{const M=ji===0?upM:loM;for(const c of j.children){if(!c.isMesh)continue;const pr=c.geometry.parameters||{};
     if(c.geometry.type==='CylinderGeometry'){c.geometry=new THREE.CylinderGeometry(pr.radiusTop*1.05,pr.radiusBottom*1.05,pr.height,18,5);c.material=M}
     else if(c.geometry.type==='SphereGeometry'){c.geometry=new THREE.SphereGeometry(pr.radius,16,12);c.material=M}}}));
   for(const J of u.knees){let f=J[J.length-1];while(f.children.find(c=>c.isGroup&&!c.isMesh))f=f.children.find(c=>c.isGroup&&!c.isMesh);for(const c of f.children)if(c.isMesh)c.visible=false}
   coatM.map=null;u.legs.forEach(pv=>{for(const c of pv.children)if(c.isMesh)c.material=upM})}
  // paws: rounded with a dark pad line
  for(const J of u.knees){const last=J[J.length-1];let foot=last;while(foot.children.find(c=>c.isGroup&&!c.isMesh))foot=foot.children.find(c=>c.isGroup&&!c.isMesh);
    foot.add(ell(0.038,0.022,0.032,furMat('dog59P',D.belly,D.coat,D.coat,{b0:0.18,b1:0.55}),0.012,-0.01,0,14))}
  // tail: long, tapered, curving up at the tip
  const tl=u.tail;for(const c of tl.children.slice())tl.remove(c);const tm=furMat('dog59T',D.coat,D.coat,D.back,{b0:0.3,b1:0.5,patch:(x,w,h)=>{x.fillStyle='rgba(240,228,208,0.9)';x.fillRect(0,0,w*0.12,h)}});
  const tail=new THREE.Mesh(blobGeo(-0.42,0,[[0,0.012],[0.25,0.03],[0.7,0.038],[1,0.03]],[[0,0.012],[0.25,0.032],[0.7,0.04],[1,0.032]],[[0,0.1],[0.35,0.035],[0.7,0.008],[1,0]],24,12,2),tm);tl.add(tail);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true})}
{const _m=makeAnimalMesh;makeAnimalMesh=function(kind){const g=_m.apply(this,arguments);if(g&&kind==='dog'){try{dogDetail59(g)}catch(e){console.error('dog59',e)}}return g}}
{const _m=makeAnimalMesh;makeAnimalMesh=function(kind){const g=_m.apply(this,arguments);try{if(g)furShells58(g,kind)}catch(e){console.error('fur58',e)}return g}}
// the cat: a blob body and head like the other animals, tabby or plain coat, jointed legs, green eyes, a tapering tail
ANI29.cat58={belly:'#e8e0d0',coat:'#8a6a48',back:'#5a4430',legc:0x7a5c40,dark:0x1a1612,W:[[0,0.02],[0.1,0.06],[0.35,0.075],[0.65,0.07],[0.88,0.065],[1,0.02]],H:[[0,0.025],[0.1,0.07],[0.35,0.085],[0.65,0.08],[0.88,0.075],[1,0.025]],C:[[0,0.24],[0.5,0.235],[1,0.25]]};
const CATCOLS58=[['#efe9dc','#2a2622','#1c1a18'],['#f2e6d0','#c8823c','#a8642a'],['#e8e4dc','#9a9890','#6a6864'],['#f0ebe2','#8a6a48','#5a4430'],['#f4f2ee','#f0ece6','#2a2622']];
makeCatMesh=function(){const g=new THREE.Group();const body=new THREE.Group();g.add(body);const ci=Math.floor(Math.random()*CATCOLS58.length),cc=CATCOLS58[ci];const tabby=ci===3||ci===1;
  const fm=furMat('cat58:'+ci,cc[0],cc[1],cc[2],{patch:tabby?(x,w,h)=>{x.fillStyle='rgba(40,28,18,0.35)';for(let i=0;i<9;i++){x.fillRect(i*w/9,h*0.45,w/22,h*0.55)}}:ci===4?(x,w,h)=>{x.fillStyle='#2a2622';x.fillRect(w*0.2,h*0.6,w*0.35,h*0.4)}:null});
  const D=ANI29.cat58,L=0.42,x0=-L*0.55,x1=L*0.55;const b=new THREE.Mesh(blobGeo(x0,x1,D.W,D.H,D.C,18,14,2.2),fm);body.add(b);
  const legM=mat(new THREE.Color(cc[1]).getHex(),{roughness:0.95}),pawM=mat(new THREE.Color(cc[0]).getHex(),{roughness:0.95});const legs=[];
  for(const [x,z] of [[0.13,-0.042],[0.13,0.042],[-0.12,-0.045],[-0.12,0.045]]){const p=new THREE.Group();p.position.set(x,0.22,z);body.add(p);const front=x>0;
    const ch=front?segLeg(p,[[0.11,-0.05,0.024,0.016],[0.1,0.04,0.015,0.013]],[legM,legM]):segLeg(p,[[0.1,0.5,0.03,0.018],[0.09,-0.6,0.016,0.012],[0.05,0.05,0.012,0.011]],[legM,legM,legM]);
    const paw=new THREE.Mesh(new THREE.SphereGeometry(0.018,8,6),pawM);paw.scale.set(1.3,0.6,1);paw.position.set(0.006,-0.004,0);ch.foot.add(paw);legs.push(p)}
  // head: round skull, short muzzle, nose, eyes with a slit pupil, upright ears
  const hd=new THREE.Group();hd.position.set(0.21,0.3,0);body.add(hd);const hm=furMat('cat58h:'+ci,cc[0],cc[1],cc[2],{b0:0.25,b1:0.4});
  const head=new THREE.Mesh(blobGeo(-0.045,0.06,[[0,0.03],[0.3,0.05],[0.65,0.045],[0.9,0.025],[1,0.01]],[[0,0.03],[0.3,0.047],[0.65,0.04],[0.9,0.024],[1,0.01]],[[0,0],[0.7,-0.008],[1,-0.014]],14,12,2.1),hm);hd.add(head);
  {const nose=new THREE.Mesh(new THREE.SphereGeometry(0.008,8,6),mat(0xc89088,{roughness:0.6}));nose.position.set(0.062,-0.012,0);hd.add(nose)}
  const eyeM=new THREE.MeshStandardMaterial({color:0x9ab828,roughness:0.15,emissive:0x1a2400});const pupM=mat(0x080808,{roughness:0.2});
  for(const z of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.011,10,8),eyeM);e.position.set(0.04,0.008,z*0.022);e.scale.set(0.6,1,1);hd.add(e);const pu=new THREE.Mesh(new THREE.BoxGeometry(0.003,0.014,0.004),pupM);pu.position.set(0.0465,0.008,z*0.022);hd.add(pu);
    const s=new THREE.Shape();s.moveTo(-0.017,0);s.quadraticCurveTo(-0.012,0.03,0.002,0.042);s.quadraticCurveTo(0.012,0.03,0.017,0);s.closePath();const ear=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.004,bevelEnabled:false}),legM);ear.position.set(-0.005,0.035,z*0.026);ear.rotation.set(z*0.3,z>0?-0.5:0.5,0.1,'YXZ');hd.add(ear)}
  for(const z of [-1,1])for(let k=0;k<3;k++){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.0006,0.0006,0.07,3),mat(0xf4f2ee));w.position.set(0.058,-0.012+k*0.004,z*0.03);w.rotation.set(Math.PI/2+z*(0.1+k*0.08),0,0);hd.add(w)}
  // tail: a tapering tube that curls up at the end
  const tc=new THREE.CatmullRomCurve3([new THREE.Vector3(-0.22,0.25,0),new THREE.Vector3(-0.31,0.27,0),new THREE.Vector3(-0.37,0.38,0.02),new THREE.Vector3(-0.36,0.5,0.05),new THREE.Vector3(-0.32,0.56,0.06)]);
  const tg=new THREE.TubeGeometry(tc,20,0.016,8,false);{const pa=tg.attributes.position,uv=tg.attributes.uv;const ctr=new THREE.Vector3();for(let i=0;i<pa.count;i++){const t=uv.getX(i);const r=1-t*0.45;const p=tc.getPointAt(Math.min(1,t));pa.setXYZ(i,p.x+(pa.getX(i)-p.x)*r,p.y+(pa.getY(i)-p.y)*r,p.z+(pa.getZ(i)-p.z)*r)}tg.computeVertexNormals()}
  const tail=new THREE.Mesh(tg,fm);body.add(tail);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});furShells58(g,'cat');g.userData={body,legs,hd,fur58s:g.userData.fur58s};return g};
// fur only close up: past 70 m the shells are switched off
{const _u=updateLife;updateLife=function(dt){_u(dt);try{FUR58.t=(FUR58.t||0)+dt;if(FUR58.t<0.5)return;FUR58.t=0;const cx=camera.position.x,cz=camera.position.z;
  const tog=m=>{const L=m&&m.userData&&m.userData.fur58s;if(!L)return;const on=Math.hypot(m.position.x-cx,m.position.z-cz)<70;if(L.on58===on)return;L.on58=on;for(const s of L)s.visible=on};
  for(const A of ANIMALS)tog(A.mesh);if(typeof DOG50!=='undefined')tog(DOG50.m);if(typeof CAT!=='undefined')tog(CAT.m)}catch(e){}}}
// ---- skids on the bike and the skateboard (Jonas): the direction of travel can only turn as fast as the tyres or wheels grip,
// so a sharp turn at speed slides out a little, with a scrape and a mark on the ground ----
const SK58={va:null,slip:0,last:null};
{const _s=step;step=function(dt){const m=P.mode;const on=(m==='bike'||m==='skate')&&P.veh&&!S.ride&&!(typeof VP29!=='undefined'&&VP29.air)&&!(typeof GR56!=='undefined'&&GR56.on);
  if(!on){SK58.va=null;SK58.slip=0;if(SK58.snd)screech(0);SK58.snd=false;return _s.apply(this,arguments)}
  const x0=P.x,y0=P.y;const r=_s.apply(this,arguments);try{const dx=P.x-x0,dy=P.y-y0,d=Math.hypot(dx,dy);const sp=Math.abs(P.spd||0);const head=P.spd>=0?P.a:P.a+Math.PI;
    if(SK58.va==null||sp<2){SK58.va=head;SK58.slip=0}else{const mu=(m==='bike'?7.5:5.5)*(typeof surfKind43==='function'?({asphalt:1,rock:0.85,gravel:0.6,grass:0.55,sand:0.5}[surfKind43(P.x,P.y,P.h)]||1):1);
      const maxW=mu/Math.max(1,sp);const diff=Math.atan2(Math.sin(head-SK58.va),Math.cos(head-SK58.va));SK58.va+=clamp(diff,-maxW*dt,maxW*dt);const slip=Math.abs(Math.atan2(Math.sin(head-SK58.va),Math.cos(head-SK58.va)));SK58.slip=slip;
      if(slip>0.04&&d>0){const nx=x0+Math.cos(SK58.va)*d,ny=y0+Math.sin(SK58.va)*d;if(!blockedAt(nx,ny,0.3,m)){P.x=nx;P.y=ny;if(P.veh){P.veh.x=nx;P.veh.y=ny}}
        P.spd*=1-Math.min(0.5,slip*1.2)*dt;// the slide scrubs off speed
        // past a quarter turn sideways the rider gives up and the slide straightens out
        if(slip>1.1)SK58.va=head-Math.sign(diff)*1.1}}
    const sl=SK58.slip>0.12&&sp>3;screech(sl?Math.min(0.05,SK58.slip*0.05):0);SK58.snd=sl;
    if(sl&&typeof tmSeg43==='function'){tmInit43();const k=typeof surfKind43==='function'?surfKind43(P.x,P.y,P.h):'asphalt';const c=TM43.col[k]||TM43.col.asphalt;const h0=surfAt(x0,y0,P.h)+0.02,h1=surfAt(P.x,P.y,P.h)+0.02;
      tmSeg43(x0,y0,h0,P.x,P.y,h1,m==='bike'?0.05:0.04,c[0],c[1]*0.6*Math.min(1,SK58.slip*3),c[1]*0.6*Math.min(1,SK58.slip*3));tmFlush43()}}catch(e){console.error('sk58',e)}return r}}
// ---- the Statoil station on Pålsundsvägen (Jonas's photo as a look guide; it stays Statoil): a low salmon shop with a grey hipped roof,
// a white canopy with a red and blue fascia over three pump islands, an asphalt forecourt, a tall price pylon and three flagpoles ----
const ST58={c:[-1412.25,-55.75],d:[-0.7071,-0.7071],L:15.6,W:9.2,done:false};
BFIX.del.push([-1412,-56]);// the canopy was drawn as a closed red building
WALLC.stat58=0xc48e6e;
function stUV58(u,v){const C=ST58.c,d=ST58.d;return [C[0]+d[0]*u+d[1]*v,C[1]+d[1]*u-d[0]*v]}
// the forecourt turns to asphalt in the terrain before the chunks are painted
{const _dw=decodeWorld;decodeWorld=function(){const r=_dw.apply(this,arguments);try{const C=ST58.c;for(let y=C[1]-30;y<=C[1]+30;y+=CS*0.5)for(let x=C[0]-30;x<=C[0]+30;x+=CS*0.5){const rx=x-C[0],ry=y-C[1];const u=rx*ST58.d[0]+ry*ST58.d[1],v=rx*ST58.d[1]-ry*ST58.d[0];
    if(Math.abs(u)<15&&v>-5.5&&v<17){const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);if(i>=0&&j>=0&&i<CW&&j<CHH&&COV[j*CW+i]!==C_WATER)COV[j*CW+i]=C_PAVED}}}catch(e){console.error('st58 cov',e)}return r}}
function stLogoTex58(w,h,price){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');return [cv,c]}
function stFascia58(len){const [cv,c]=stLogoTex58(1024,96);c.fillStyle='#f6f5f0';c.fillRect(0,0,1024,96);c.fillStyle='#d8261c';c.fillRect(0,62,1024,22);c.fillStyle='#1a3a8a';c.fillRect(0,84,1024,12);
  const reps=Math.max(1,Math.round(len/9));for(let r=0;r<reps;r++){const cx=1024*(r+0.5)/reps;c.fillStyle='#f07a1a';c.beginPath();c.arc(cx-150,32,22,0,TAU);c.fill();c.fillStyle='#f6f5f0';c.beginPath();c.arc(cx-150,32,10,0,TAU);c.fill();
    c.fillStyle='#1a3a8a';c.font='bold 46px Arial,Helvetica,sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText('Statoil',cx-118,34)}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
function stPylon58(){const g=new THREE.Group();const wht=mat(0xf4f3ee,{roughness:0.5}),grey=mat(0x5a5e62,{metalness:0.5,roughness:0.4});
  g.add(bx(1.5,7.2,0.42,wht,0,3.6,0));
  const [cv,c]=stLogoTex58(256,1024);c.fillStyle='#f4f3ee';c.fillRect(0,0,256,1024);c.fillStyle='#f07a1a';c.beginPath();c.arc(128,100,62,0,TAU);c.fill();c.fillStyle='#f4f3ee';c.beginPath();c.arc(128,100,28,0,TAU);c.fill();
  c.fillStyle='#1a3a8a';c.font='bold 56px Arial,Helvetica,sans-serif';c.textAlign='center';c.fillText('Statoil',128,232);c.fillStyle='#d8261c';c.fillRect(0,262,256,10);
  const rows=[['95','7.49','#1a5ad0'],['98','7.89','#1a5ad0'],['D','7.18','#202020']];rows.forEach(([k,p,col],i)=>{const y=300+i*120;c.fillStyle=col;c.fillRect(14,y,80,92);c.fillStyle='#fff';c.font='bold 54px Arial';c.fillText(k,54,y+66);c.fillStyle='#101010';c.fillRect(104,y,140,92);c.fillStyle='#ff3a2a';c.font='bold 60px "Courier New",monospace';c.fillText(p,174,y+68)});
  c.fillStyle='#1a3a8a';c.fillRect(0,690,256,90);c.fillStyle='#fff';c.font='bold 44px Arial';c.fillText('BILTVÄTT',128,750);c.fillStyle='#f07a1a';c.fillRect(0,800,256,80);c.fillStyle='#fff';c.font='bold 40px Arial';c.fillText(tr('ÖPPET 7–22','OPEN 7–22'),128,854);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const fm=new THREE.MeshStandardMaterial({map:t,roughness:0.5,emissive:0x222222,emissiveMap:t});
  for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.42,5.6),fm);p.position.set(0,4.15,s*0.215);if(s<0)p.rotation.y=Math.PI;g.add(p)}
  g.add(bx(1.7,0.25,0.6,grey,0,0.12,0));g.userData.sign=g.children[1];return g}
// buildPOIMeshes asks makePylon for the Statoil sign; the new pylon stands in its place by the road
{const _mp=makePylon;makePylon=function(lines){if(lines&&lines[0]==='Statoil')return stPylon58();return _mp.apply(this,arguments)}}
function addStatoil58(){ST58.done=true;const g=new THREE.Group();g.name='statoil58';const C=ST58.c,d=ST58.d;const ang=Math.atan2(d[1],d[0]);const g0=groundAt(C[0],C[1])+0.02;
  const wht=mat(0xf4f3ee,{roughness:0.55}),under=new THREE.MeshStandardMaterial({color:0xf6f6f0,roughness:0.6,emissive:0x2a2a26}),post=mat(0xe8e8e4,{roughness:0.5,metalness:0.2});
  const put=(m,u,v,y)=>{const p=stUV58(u,v);m.position.set(p[0],y,p[1]);m.rotation.y=-ang;g.add(m);return m};const H=4.8,L=ST58.L,W=ST58.W;
  // canopy: roof slab, fascia band with the name all round, light panels underneath, six posts
  put(new THREE.Mesh(new THREE.BoxGeometry(L,0.35,W),wht),0,0,g0+H+0.55);put(new THREE.Mesh(new THREE.BoxGeometry(L-0.4,0.04,W-0.4),under),0,0,g0+H+0.36);
  const ft=stFascia58(L),fw=stFascia58(W);for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.PlaneGeometry(L+0.1,0.85),new THREE.MeshStandardMaterial({map:ft,roughness:0.5}));put(a,0,s*(W/2+0.02),g0+H+0.55);if(s<0)a.rotation.y+=Math.PI;
    const b=new THREE.Mesh(new THREE.PlaneGeometry(W+0.1,0.85),new THREE.MeshStandardMaterial({map:fw,roughness:0.5}));put(b,s*(L/2+0.02),0,g0+H+0.55);b.rotation.y+=s>0?Math.PI/2:-Math.PI/2}
  for(const u of [-L/2+1.6,0,L/2-1.6]){put(new THREE.Mesh(new THREE.BoxGeometry(0.35,H+0.4,0.35),post),u,0,g0+(H+0.4)/2)}
  // three pump islands across the canopy, two pumps on each
  const red=mat(0xd8261c,{roughness:0.5}),blue=mat(0x1a3a8a,{roughness:0.5}),dark=mat(0x202224,{roughness:0.6}),conc=mat(0x9a9890,{roughness:0.9});
  for(const u of [-L/2+1.6,0,L/2-1.6]){put(new THREE.Mesh(new THREE.BoxGeometry(1.0,0.18,W-2.2),conc),u,0,g0+0.09);put(new THREE.Mesh(new THREE.BoxGeometry(0.9,0.5,0.25),mat(0xf0c020,{roughness:0.6})),u,-(W-2.2)/2+0.2,g0+0.33);
    for(const v of [-1.6,1.6]){const pg=new THREE.Group();pg.add(bx(0.7,1.75,0.5,wht,0,0.18+0.875,0));pg.add(bx(0.72,0.3,0.52,blue,0,1.95,0));pg.add(bx(0.72,0.1,0.52,red,0,1.75,0));pg.add(bx(0.02,0.4,0.36,dark,0.36,1.35,0));pg.add(bx(0.02,0.4,0.36,dark,-0.36,1.35,0));
      pg.add(bx(0.1,0.35,0.12,dark,0.38,0.95,0.12));pg.add(bx(0.1,0.35,0.12,dark,-0.38,0.95,-0.12));put(pg,u,v,g0)}}
  // three flagpoles on the grass by the road side of the forecourt, orange and red flags
  const fl=[0xf07a1a,0xd8261c,0xf07a1a];for(let i=0;i<3;i++){const p=stUV58(-L/2-4+i*3.2,W/2+8.5);const h=groundAt(p[0],p[1]);const fp=new THREE.Group();fp.add(bx(0.09,9.5,0.09,mat(0xf0f0ec,{metalness:0.4,roughness:0.4}),0,4.75,0));
    const fgm=new THREE.PlaneGeometry(0.9,2.6,8,4);fgm.translate(0.45,0,0);const f=new THREE.Mesh(fgm,waveMat58(new THREE.MeshStandardMaterial({color:fl[i],roughness:0.8,side:THREE.DoubleSide}),0.9));f.position.set(0.05,7.9,0);fp.add(f);fp.userData.flag=f;fp.position.set(p[0],h,p[1]);fp.rotation.y=Math.random()*TAU;g.add(fp);(ST58.flags||(ST58.flags=[])).push(f)}
  // a picnic table and an air and water post
  {const p=stUV58(L/2+5,W/2+6);const t=new THREE.Group();const wd=mat(0x7a5a3a,{roughness:0.85});t.add(bx(1.8,0.05,0.7,wd,0,0.75,0));for(const s of [-1,1])t.add(bx(1.8,0.05,0.28,wd,0,0.45,s*0.62));for(const s of [-0.7,0.7])t.add(bx(0.06,0.75,1.4,wd,s,0.37,0));t.position.set(p[0],groundAt(p[0],p[1]),p[1]);t.rotation.y=-ang;g.add(t)}
  {const p=stUV58(-L/2-2,-2);const a=new THREE.Group();a.add(bx(0.3,1.3,0.25,blue,0,0.65,0));a.add(bx(0.32,0.25,0.27,red,0,1.2,0));a.position.set(p[0],groundAt(p[0],p[1]),p[1]);a.rotation.y=-ang;g.add(a)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(g);ST58.g=g}
{const _u=update;update=function(dt){_u(dt);if(!ST58.done&&worldReady){try{addStatoil58()}catch(e){ST58.done=true;console.error('st58',e)}}
  if(ST58.flags&&Math.hypot(P.x-ST58.c[0],P.y-ST58.c[1])<200)for(const f of ST58.flags){f.rotation.y=Math.sin(CLOCK.t*0.6+f.id)*0.6}}}
// the canopy is open: posts block, the roof does not
{const _b=blockedAt;blockedAt=function(x,y,r,mode){const w=_b.apply(this,arguments);return w}}
// ---- no stars through rain, snow or full cloud (Jonas); checked every frame, not only when the clock moves ----
{const _u=update;update=function(dt){_u(dt);try{if(typeof WX50==='undefined'||typeof U50==='undefined')return;const W=WX50;const oc=clamp((W.cloud-1)/1,0,1);const wet=clamp((W.rain||0)*4,0,1);
  const want=TOD.night*(1-(W.fog||0))*(1-wet)*(1-oc*0.9);U50.uStars50.value=Math.min(U50.uStars50.value,want)+(want>U50.uStars50.value?Math.min(dt*0.2,want-U50.uStars50.value):0)}catch(e){}}}
// ---- the Rindö car park is flat (Jonas): the small road and the strips beside it get one even slope from end to end ----
{const _dw=decodeWorld;decodeWorld=function(){const r=_dw.apply(this,arguments);try{const A=[790.1,-137.1],B=[755.3,-175.8];const L=Math.hypot(B[0]-A[0],B[1]-A[1]);const ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L;
  const hA=groundAt(A[0],A[1]),hB=groundAt(B[0],B[1]);const x0=Math.min(A[0],B[0])-14,x1=Math.max(A[0],B[0])+14,y0=Math.min(A[1],B[1])-14,y1=Math.max(A[1],B[1])+14;
  for(let j=Math.floor((y0-REG.y0)/CS);j<=Math.floor((y1-REG.y0)/CS);j++)for(let i=Math.floor((x0-REG.x0)/CS);i<=Math.floor((x1-REG.x0)/CS);i++){if(i<0||j<0||i>=CW||j>=CHH)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;
    const t=clamp(((x-A[0])*ux+(y-A[1])*uy)/L,0,1);const d=Math.abs((x-A[0])*-uy+(y-A[1])*ux);if(d>11)continue;const k=j*CW+i;if(COV[k]===C_WATER||HG[k]<0.2)continue;const want=hA+(hB-hA)*t;HG[k]=d<=8?want:lerp(want,HG[k],(d-8)/3)}}catch(e){console.error('park58 flat',e)}return r}}

// ---- helicopter pads lie on the ground (Jonas: the pad at home was half in the air, half under the lawn): the disc is draped over the terrain ----
function drapePad58(q){const g=new THREE.RingGeometry(0.001,5,40,10);const P3=g.attributes.position;let lo=1e9;
  for(let i=0;i<P3.count;i++){const lx=P3.getX(i),ly=P3.getY(i);const x=q.x+lx,y=q.y-ly;const g0=groundAt(x,y);const h=Math.max(g0,surfAt(x,y,g0+0.4));lo=Math.min(lo,h);P3.setXYZ(i,lx,h-q.h+0.06,-ly)}
  g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<n.count;i++)if(n.getY(i)<0)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));
  q.m.geometry.dispose();q.m.geometry=g;q.m.rotation.set(0,0,0);q.drape58=true}
{const _u=updatePads49;updatePads49=function(dt){_u(dt);if(!A49.pads)return;for(const q of A49.pads){if(q.pier||q.drape58||q.h==null||!q.m.visible)continue;try{drapePad58(q)}catch(e){console.error('pad58',e);q.drape58=true}}}}

// ---- spray paint lands where you aim (Jonas): walls in the neighbouring 40 m cells count as targets too, the ground includes the raised roads,
// and a dot on the ground sits just above the terrain triangles so it is not swallowed ----
sprGround55=function(x,z){let g=groundAt(x,z);if(g<0.1&&onPier(x,z))return PIER_H;if(typeof rlLiftAt58==='function')g+=rlLiftAt58(x,z);return g};
sprayTargets41=function(){const L=[];for(const R of ROCKS41)if(R.mesh)L.push(R.mesh);for(const B of BUNKS41)if(B.g&&Math.hypot(B.cx-P.x,B.cy-P.y)<40)L.push(B.g);
  solidIndex();const seen=new Set();const ci=Math.floor(P.x/40),cj=Math.floor(P.y/40);for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){const a=SOLID38.grid.get((ci+di)*100003+(cj+dj));if(!a)continue;
    for(const e of a){if(seen.has(e.o))continue;if(P.x>e.x0-12&&P.x<e.x1+12&&P.y>e.z0-12&&P.y<e.z1+12&&e.o.parent){seen.add(e.o);L.push(e.o)}}}
  for(const v of vNear(P.x,P.y,10))if(v.mesh)L.push(v.mesh);if(typeof CH41!=='undefined'&&CH41.g)L.push(CH41.g);return L};
{const _d=sprayDot41;sprayDot41=function(p,n,r){if(n.y>0.9&&Math.abs(p.y-sprGround55(p.x,p.z))<0.02)p.y+=0.035;return _d(p,n,r)}}

// ---- bunkers are round on top (Jonas): an arched concrete vault over the room instead of the flat slab, with a rounded back to walk on ----
const VAULT58={rise:0.55,W:2.7};
function vaultShape58(top,F){const s=new THREE.Shape();const W=VAULT58.W,rise=VAULT58.rise,N=20;
  const Ro=(W*W+rise*rise)/(2*rise),co=top+rise-Ro;s.moveTo(-W,top);for(let i=1;i<=N;i++){const v=-W+2*W*i/N;s.lineTo(v,co+Math.sqrt(Ro*Ro-v*v))}
  const wi=2.2,sp=F+2.1,ai=top-0.06,hi=ai-sp,Ri=(wi*wi+hi*hi)/(2*hi),ci=ai-Ri;s.lineTo(wi,top);s.lineTo(wi,sp);for(let i=1;i<N;i++){const v=wi-2*wi*i/N;s.lineTo(v,ci+Math.sqrt(Ri*Ri-v*v))}s.lineTo(-wi,sp);s.lineTo(-wi,top);s.lineTo(-W,top);return s}
{const _bb=buildBunk41;buildBunk41=function(B){const g=_bb(B);try{const top=B.T+0.8,F=B.F;
    for(const o of g.children.slice())if(o.isMesh&&Math.abs(o.position.x-3.25)<0.01&&Math.abs(o.position.z)<0.01&&(Math.abs(o.position.y-(top+0.05))<0.01||Math.abs(o.position.y-(top+0.32))<0.01))g.remove(o);
    const geo=new THREE.ExtrudeGeometry(vaultShape58(top,F),{depth:7.5,bevelEnabled:false,steps:1});const P3=geo.attributes.position,uv=geo.attributes.uv;
    for(let i=0;i<P3.count;i++)uv.setXY(i,(P3.getX(i)+P3.getZ(i))/2.5,P3.getY(i)/2.5);
    const m=new THREE.Mesh(geo,concMat41());m.rotation.y=Math.PI/2;m.position.set(-0.5,0,0);m.castShadow=true;m.receiveShadow=true;g.add(m);
    // the end faces of the vault under the overhang are closed by the walls; a thin lip hides the step at the eaves
    B.vault58=true}catch(e){console.error('vault58',e)}return g}}
{const _bs=bunkSurf41;bunkSurf41=function(B,x,y,curH){const r=_bs(B,x,y,curH);if(r==null||!B.vault58||Math.abs(r-(B.T+0.8))>1e-6)return r;const [u,v]=bLoc41(B,x,y);if(u<-0.5||u>7.0||Math.abs(v)>VAULT58.W)return r;
  const W=VAULT58.W,rise=VAULT58.rise,Ro=(W*W+rise*rise)/(2*rise);return B.T+0.8+rise-Ro+Math.sqrt(Ro*Ro-v*v)}}
// no tall grass growing through a helicopter pad
{const _ig=inGarden;inGarden=function(x,y,m){if(_ig(x,y,m))return true;const L=typeof A49!=='undefined'&&A49.pads;if(L)for(const q of L)if(!q.pier&&Math.abs(q.x-x)<5.6&&Math.abs(q.y-y)<5.6&&Math.hypot(q.x-x,q.y-y)<5.6)return true;return false}}
// feeding the dog that already follows you (Jonas: give it fish): it eats from your hand, wags and stays close
{const _ip=interactPOI;interactPOI=function(p){if(p&&p.kind==='dog50'&&S.dog50&&DOGFOOD56.includes(HELD.kind)){const k=HELD.kind;dropHeld();S.dogFed58=(S.dogFed58|0)+1;chime48(true);
    toast(tr('Matdags','Dinner time'),k==='fish'?tr('Hunden slukar fisken med huvud och stjärt och slickar sig om nosen.','The dog wolfs down the fish, head and tail, and licks its nose.'):tr('Hunden äter ur handen på dig och viftar på svansen.','The dog eats from your hand and wags its tail.'),'#ffd84a');return}
  return _ip.apply(this,arguments)}}

// ===== v58 (Jonas): it should be clear where and when the competitions are =====
// A "Competitions" page in the journal (J) with where, when and how for each; tall coloured beacons with a name board over every start;
// a hint when you come near a start (and which vehicle it needs); the dawn fishing contest is announced before it starts and when it ends;
// the big map names every start, also where you have not been yet.
const COMP58={beacons:[],hinted:{},dawnSaid:-1,dawnEndSaid:-1};
function hhmm58(m){m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')}
function compList58(){const L=[];const B=typeof bests49==='function'?bests49():{};
  for(const c of A49.courses){const s=c.pts[0];const land=c.kind==='land';L.push({id:c.id,name:c.name,x:s[0],y:s[1],col:land?'#3ff3f3':'#ffc81e',
    when:tr('När som helst','Any time'),how:land?tr('Kör genom startporten i bil, på motorcykel eller moped.','Drive through the start gate in a car, on a motorbike or a moped.'):tr('Kör båt mellan de röda startbojarna.','Take a boat between the red start buoys.'),
    best:B[c.id]?tr('Bästa tid ','Best time ')+tfmt49(B[c.id]):''})}
  L.push({id:'skate',name:tr('Skejtrunda på Skejtarberget','Skate run at Skejtarberget'),x:733,y:-389,col:'#ffd84a',when:tr('När som helst','Any time'),how:tr('Rulla in i parken på en skateboard. 60 sekunder, trick ger poäng.','Roll into the park on a skateboard. 60 seconds, tricks score points.'),best:S.sk49?tr('Rekord ','Best ')+S.sk49.score:''});
  if(typeof SKP55!=='undefined'&&SKP55.x!=null)L.push({id:'skp',name:tr('Skejtparken','The skatepark'),x:SKP55.x,y:SKP55.y,col:'#ffd84a',when:tr('När som helst','Any time'),how:tr('Rulla in på en skateboard: rundan startar av sig själv.','Roll in on a skateboard: the run starts by itself.'),best:''});
  const jt=POIS.find(q=>q.kind==='sauna');const on=dawn49();
  L.push({id:'dawn',name:tr('Fisketävlingen i gryningen','The dawn fishing contest'),x:jt?jt.x:null,y:jt?jt.y:null,col:'#7ad0ff',when:tr('Varje morgon 03:30–07:00','Every morning 03:30–07:00')+(on?tr(' (pågår nu!)',' (on now!)'):''),
    how:tr('Fiska var som helst (F med spöt vid vattnet). Den tyngsta fisken leder tavlan.','Fish anywhere (F with the rod by the water). The heaviest fish leads the board.'),best:Array.isArray(S.board49)&&S.board49[0]?tr('Ledare ','Leader ')+fmtKg(S.board49[0].w):''});
  return L}
function compPage58(){const L=compList58();const now=S.time%1440;const lines=[{t:tr(`Klockan är ${hhmm58(now)}. Starterna syns som höga färgade ljuspelare och på kartan (M).`,`It is ${hhmm58(now)}. The starts show as tall coloured beacons and on the map (M).`),sub:1}];
  for(const c of L){const d=c.x!=null?Math.hypot(c.x-P.x,c.y-P.y):null;const dir=d!=null?(d<1000?Math.round(d)+' m':(d/1000).toFixed(1).replace('.',tr(',','.'))+' km')+' '+compass58(c.x-P.x,c.y-P.y):'';
    lines.push({t:`${c.name} · ${c.when}${dir?' · '+dir:''}`});lines.push({t:c.how+(c.best?' '+c.best+'.':''),sub:1})}
  openMenu({page:'LAZY-TEXT 302',title:tr('TÄVLINGAR','COMPETITIONS'),journal48:true,lines,opts:[{t:tr('Tillbaka','Back'),f:()=>journal48()}]})}
function compass58(dx,dy){const a=Math.atan2(dx,-dy);const k=((Math.round(a/(Math.PI/4))%8)+8)%8;return tr(['N','NO','O','SO','S','SV','V','NV'],['N','NE','E','SE','S','SW','W','NW'])[k]}
{const _om=openMenu;openMenu=function(o){if(o&&o.page==='LAZY-TEXT 300'&&Array.isArray(o.opts)&&!o.opts.some(q=>q.comp58))o.opts.splice(0,0,{t:tr('Tävlingar: var och när','Competitions: where and when'),f:()=>compPage58(),comp58:1});return _om.apply(this,arguments)}}
// a name board for the beacons
function compBoard58(txt,col){const cv=document.createElement('canvas');cv.width=512;cv.height=96;const x=cv.getContext('2d');x.fillStyle='rgba(0,0,0,0.78)';x.fillRect(0,0,512,96);x.fillStyle=col;x.fillRect(0,0,512,8);
  x.fillStyle='#fff';x.font='bold 40px monospace';x.textAlign='center';x.textBaseline='middle';let s=txt;while(x.measureText(s).width>490&&s.length>4)s=s.slice(0,-2);x.fillText(s,256,54);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,fog:false}));sp.scale.set(16,3,1);return sp}
function buildBeacons58(){for(const c of compList58()){if(c.x==null||c.id==='dawn')continue;const g=new THREE.Group();const col=new THREE.Color(c.col);
    const b=beam49(col.getHex(),60,2.2);b.material.opacity=0.28;g.add(b);const bd=null;// v59 (Jonas): the beam alone, no name board
    const water=A49.courses.some(q=>q.id===c.id&&q.kind!=='land');g.position.set(c.x,water?0:groundAt(c.x,c.y),c.y);g.visible=false;scene.add(g);COMP58.beacons.push({g,c,board:bd})}}
{const _u=update;update=function(dt){_u.apply(this,arguments);if(!S.playing||S.paused||!A49.built)return;try{
    if(!COMP58.built){COMP58.built=true;buildBeacons58()}
    const busy=A49.race||A49.sk||A49.job;
    for(const B of COMP58.beacons){const d=Math.hypot(B.c.x-P.x,B.c.y-P.y);B.g.visible=!busy&&d>12&&d<1400;
      if(!busy&&d<70&&!COMP58.hinted[B.c.id]){COMP58.hinted[B.c.id]=true;toast(B.c.name,B.c.how+(B.c.best?' '+B.c.best+'.':''),B.c.col)}else if(d>200)COMP58.hinted[B.c.id]=false}
    const t=S.time%1440,day=S.day|0;
    if(t>=180&&t<210&&COMP58.dawnSaid!==day){COMP58.dawnSaid=day;toast(tr('Snart fisketävling','Fishing contest soon'),tr('Klockan 03:30 börjar gryningstävlingen. Fiska var som helst till 07:00: tyngsta fisken vinner.','The dawn contest starts at 03:30. Fish anywhere until 07:00: the heaviest fish wins.'),'#7ad0ff')}
    else if(t>=210&&t<240&&COMP58.dawnSaid!==day+0.5){COMP58.dawnSaid=day+0.5;toast(tr('Fisketävlingen har börjat','The fishing contest has started'),tr('Till 07:00. Fiska var som helst, vägningen sker direkt.','Until 07:00. Fish anywhere, every catch is weighed straight away.'),'#7ad0ff')}
    if(t>=420&&t<450&&COMP58.dawnEndSaid!==day){COMP58.dawnEndSaid=day;const L=Array.isArray(S.board49)?S.board49.filter(f=>f.d===day):[];if(L.length)toast(tr('Fisketävlingen är slut','The fishing contest is over'),tr(`Din tyngsta fisk i dag: ${fmtKg(L[0].w)}.`,`Your heaviest fish today: ${fmtKg(L[0].w)}.`),'#7ad0ff')}
    if(dawn49()&&!busy&&!A49.el?.textContent&&(J48.catching||(HELD.kind==='rod'))){hud49(tr(`Fisketävling pågår till 07:00 · klockan ${hhmm58(t)}`,`Fishing contest on until 07:00 · ${hhmm58(t)}`))}
  }catch(e){console.error('comp58',e);COMP58.built=true}}}
// the big map names every start, also places you have not seen yet
{const _dm=drawMapTo;drawMapTo=function(c,cx,cy,z,big){_dm.apply(this,arguments);if(!S.playing||!big||!A49.built)return;const g=c.getContext('2d'),w=c.width,h=c.height,D=devicePixelRatio||1;const toX=x=>(x-cx)*z+w/2,toY=y=>(y-cy)*z+h/2;
  g.font=`bold ${10*D}px monospace`;g.textAlign='left';for(const q of compList58()){if(q.x==null)continue;const X=toX(q.x),Y=toY(q.y);if(X<0||Y<0||X>w||Y>h)continue;
    if(!discovered(q.x,q.y)){g.fillStyle=q.col;g.beginPath();g.arc(X,Y,5*D,0,TAU);g.fill()}const s=q.name+(q.id==='dawn'?' 03:30–07:00':'');g.fillStyle='rgba(0,0,0,0.7)';g.fillRect(X+7*D,Y-7*D,g.measureText(s).width+6*D,13*D);g.fillStyle=q.col;g.fillText(s,X+10*D,Y+3*D)}}}

// skate runs also start in the skatepark (it is listed as a competition): the run area follows whichever park you roll into
{const H=Object.assign({},SKC49);const _us=updateSkate49;updateSkate49=function(dt){if(!A49.sk&&typeof SKP55!=='undefined'&&SKP55.x!=null){const inP=Math.hypot(P.x-SKP55.x,P.y-SKP55.y)<20;SKC49.x=inP?SKP55.x:H.x;SKC49.y=inP?SKP55.y:H.y;SKC49.r=inP?20:H.r}return _us(dt)}}
// the Eka (Jonas): Lasse sat in the air above the thwart and the dog floated over the stern; both now sit down in the boat
EKA.y0=-0.62;
{const _ud=updateDog50;updateDog50=function(dt){_ud(dt);try{const v=P.veh;if(S.dog50&&ekaRowing()&&v&&v.mesh&&DOG50.m){const a=P.a+Math.PI;const x=P.x+Math.cos(a)*0.85,y=P.y+Math.sin(a)*0.85;DOG50.m.position.set(x,v.mesh.position.y-0.3,y);DOG50.x=x;DOG50.y=y}}catch(e){}}}

// ---- flags and pennants wave in the wind (Jonas): a vertex wave that grows from the pole out to the free end; local +x runs from the pole along the flag ----
const WAVE58={t:{value:0}};
function waveMat58(m,L){m.onBeforeCompile=sh=>{sh.uniforms.uWT58=WAVE58.t;sh.uniforms.uL58={value:L};
    sh.vertexShader='uniform float uWT58;uniform float uL58;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      {float s58=clamp(position.x/uL58,0.,1.);vec3 ip58=vec3(0.);
      #ifdef USE_INSTANCING
      ip58=instanceMatrix[3].xyz;
      #endif
      float ph58=ip58.x*0.37+ip58.z*0.21;float k58=position.x/uL58;
      transformed.z+=(sin(uWT58*4.2-k58*7.0+ph58)*0.7+sin(uWT58*7.3-k58*12.0+ph58*1.7)*0.3)*0.14*uL58*s58;
      transformed.y+=sin(uWT58*3.1-k58*5.0+ph58)*0.03*uL58*s58;}`)};
  m.customProgramCacheKey=()=>'wave58'+(m.map?'m':'')+(m.vertexColors?'v':'');return m}
{const _u=update;update=function(dt){_u.apply(this,arguments);const w=typeof WX50!=='undefined'&&WX50.wind!=null?WX50.wind:0.4;WAVE58.t.value+=dt*(0.7+Math.min(1.6,w*0.9))}}
