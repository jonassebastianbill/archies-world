
// ================= v27 =================
// ---------- the calendar runs on for as long as you play: a real date from Friday 17 June 1994 ----------
function gameDate(){const d=new Date(Date.UTC(1994,5,17+(S.day|0)));return d}
const MON=[['jan','Jan'],['feb','Feb'],['mar','Mar'],['apr','Apr'],['maj','May'],['jun','Jun'],['jul','Jul'],['aug','Aug'],['sep','Sep'],['okt','Oct'],['nov','Nov'],['dec','Dec']];
const WDAY=[['Sön','Sun'],['Mån','Mon'],['Tis','Tue'],['Ons','Wed'],['Tor','Thu'],['Fre','Fri'],['Lör','Sat']];
dateStr=function(){const d=gameDate();return LANG==='en'?`${WDAY[d.getUTCDay()][1]} ${d.getUTCDate()} ${MON[d.getUTCMonth()][1]} ${d.getUTCFullYear()}`:`${WDAY[d.getUTCDay()][0]} ${d.getUTCDate()} ${MON[d.getUTCMonth()][0]} ${d.getUTCFullYear()}`};
fmtMin=function(abs){const d=Math.floor(abs/1440),m=Math.floor(((abs%1440)+1440)%1440);const wd=new Date(Date.UTC(1994,5,17+d)).getUTCDay();return (d>S.day?tx(WDAY[wd])+' ':'')+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
// every way of passing time ends up here: whatever pushed the clock past midnight (or several), the day follows
function normDay(){if(typeof S.time!=='number'||!isFinite(S.time))return;while(S.time>=1440){S.time-=1440;S.day=(S.day|0)+1}while(S.time<0){S.time+=1440;S.day=Math.max(0,(S.day|0)-1)}}
{const _u=update;update=function(dt){_u(dt);normDay()}}
{const _a=advance;advance=function(min){_a(min);normDay()}}

// ---------- on a car ferry the ferry does the driving: no throttle while it is under way ----------
{const _s=step;step=function(dt){let held=null;if(P.veh&&P.mode!=='boat'&&!S.ride){const F=ferryDeckAt(P.x,P.y);if(F&&F.v>0.2){held=[keys.up,keys.down];keys.up=keys.down=false;P.spd*=Math.exp(-dt*3);
      if(held[0]||held[1]){if(!step._t||CLOCK.t-step._t>6){step._t=CLOCK.t;toast(tr('Färjan','The ferry'),tr('Färjan är på väg. Bilen står still tills den har lagt till.','The ferry is under way. The car stays put until it has docked.'))}}}}
  _s(dt);if(held){keys.up=held[0];keys.down=held[1]}}}

// ---------- free aim with the rifle: dragging turns LazyBoy, the camera comes in over his right shoulder ----------
{const _c=updateCamera;updateCamera=function(dt){const armed=HELD.kind==='rifle'&&P.mode==='foot'&&!menuOpen&&!S.ride;
  if(armed){if(Math.abs(CAM.yawOff)>1e-4){P.a+=CAM.yawOff;CAM.yaw+=0;CAM.yawOff=0}
    // turn towards a locked animal so the body, the gun and the shot agree
    const A=RIFLE.lockA;if(A&&!A.dead){const tA=Math.atan2(A.y-P.y,A.x-P.x);P.a+=angDiff(P.a,tA)*Math.min(1,dt*4)}}
  const z0=CAM.zoom;CAM.aimK=(CAM.aimK||0)+((armed?1:0)-(CAM.aimK||0))*Math.min(1,dt*5);if(CAM.aimK>0.01)CAM.zoom=z0*(1-0.55*CAM.aimK);
  _c(dt);CAM.zoom=z0;
  if(CAM.aimK>0.01){const k=CAM.aimK*0.75;const rx=-Math.sin(P.a),rz=Math.cos(P.a);camera.position.x+=rx*k;camera.position.z+=rz*k;camera.position.y+=0.15*CAM.aimK;
    _v1.set(camLook.x+rx*k,camLook.y+0.15*CAM.aimK,camLook.z+rz*k);camera.lookAt(_v1)}}}
// keep the vertical aim on a locked animal
{const _r=updateRifle;updateRifle=function(dt){_r(dt);const A=RIFLE.lockA;if(A&&!A.dead&&HELD.kind==='rifle'){const o=muzzle0(),C=animalCentre(A);RIFLE.aimV=Math.atan2(C[1]-o[1],Math.hypot(C[0]-o[0],C[2]-o[2]))}}}

// ---------- shot animals: eat raw, or cut meat to carry in your pockets ----------
ITEMS.meat={sv:'bit kött',en:'piece of meat',eat:4};
if(ARMP.sandwich)ARMP.meat=ARMP.sandwich;GRIP.meat=GRIP.sandwich||{g:0,r:0.03};
SIP_L.meat=['Rått och segt. Det smakar järn och skog.','Raw and chewy. It tastes of iron and forest.'];
THROW_L.meat=[['Köttbiten landar i gruset. En kråka har redan sett den.','The meat lands in the gravel. A crow has already spotted it.']];
{const _m=makeItemMesh;makeItemMesh=function(k){if(k==='meat'){const g=new THREE.Group();const geo=new THREE.IcosahedronGeometry(0.05,2);const p=geo.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.x*=1.5;v.y*=0.6;v.multiplyScalar(1+nt(v.x*40,v.z*40+v.y*20)*0.25);p.setXYZ(i,v.x,v.y,v.z)}geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,mat(0x8a1e1c,{roughness:0.45}));m.position.y=0.03;g.add(m);const f=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.012,0.04),mat(0xe8dcc8,{roughness:0.6}));f.position.set(0.02,0.055,0);f.rotation.z=0.2;g.add(f);return g}return _m(k)}}
const MEAT={deer:4,moose:8,fox:1,badger:2,hare:1};
const ANIMAL_NAME={deer:['rådjuret','the deer'],fox:['räven','the fox'],badger:['grävlingen','the badger'],moose:['älgen','the moose'],hare:['haren','the hare']};
function carcassPOIs(){for(const A of ANIMALS){if(!A.dead||A.poi)continue;A.meat=A.meat!=null?A.meat:(MEAT[A.kind]||2);A.poi={kind:'carcass',A,name:'',x:A.x,y:A.y,r:2.6};POIS.push(A.poi)}
  for(let i=POIS.length-1;i>=0;i--){const p=POIS[i];if(p.kind==='carcass'&&p.A.meat<=0){POIS.splice(i,1)}}}
function carcassMenu(p){const A=p.A,nm=ANIMAL_NAME[A.kind]||['djuret','the animal'];
  openMenu({page:'LAZY-TEXT 455 · JAKT',title:tr(nm[0].toUpperCase(),nm[1].replace('the ','').toUpperCase()),lines:[{t:tr(`Det ligger stilla i gräset. Du har en kniv i fickan. Det räcker till ${A.meat} bitar till.`,`It lies still in the grass. You have a knife in your pocket. There is enough for ${A.meat} more pieces.`),sub:1}],opts:[
    {t:tr('Ät en bit rått, här och nu','Eat a piece raw, here and now'),f:()=>{closeMenu();A.meat--;advance(10);blip(220,0.08);if(typeof vox==='function')vox('eating_01_large_portion');
      const sick=Math.random()<0.35;toast(tr('Rått kött','Raw meat'),sick?tr('Segt och blodigt. Magen protesterar en stund efteråt.','Chewy and bloody. Your stomach protests for a while afterwards.'):tr('Segt och blodigt, men du blir mätt. Ingen såg dig.','Chewy and bloody, but it fills you up. Nobody saw you.'),'#c84040');
      if(sick){S.drunkT=Math.max(S.drunkT||0,90);S.drunkLv=Math.max(S.drunkLv||0,0.8)}carcassPOIs()}},
    {t:tr('Skär loss en bit och stoppa den i fickan','Cut off a piece and put it in your pocket'),f:()=>{closeMenu();A.meat--;S.meat=(S.meat||0)+1;advance(5);blip(500,0.04);
      toast(tr('I fickan','In your pocket'),tr(`${S.meat} ${S.meat===1?'bit':'bitar'} kött i fickan. Q tar fram en.`,`${S.meat} ${S.meat===1?'piece':'pieces'} of meat in your pocket. Q takes one out.`),'#c84040');carcassPOIs()}},
    {t:tr('Fyll fickorna med allt som går','Fill your pockets with all of it'),dis:A.meat<2,f:()=>{closeMenu();const n=A.meat;A.meat=0;S.meat=(S.meat||0)+n;advance(5*n);
      toast(tr('I fickan','In your pocket'),tr(`Du skär och skär. ${S.meat} bitar kött i fickorna nu. Q tar fram en.`,`You cut and cut. ${S.meat} pieces of meat in your pockets now. Q takes one out.`),'#c84040');carcassPOIs()}}]});return true}
function meatOut(){if(!(S.meat>0)){toast(tr('Fickan','Pocket'),tr('Inget kött i fickorna. Skjut ett djur och gå fram till det.','No meat in your pockets. Shoot an animal and walk up to it.'));return}
  if(P.mode!=='foot')return;if(HELD.kind&&HELD.kind!=='meat'){toast(tr('Händerna är fulla','Hands full'),tr('F kastar det du håller först.','F throws what you are holding first.'));return}
  if(HELD.kind==='meat')return;S.meat--;give('meat');toast(tr('Kött','Meat'),tr(`Du tar fram en bit. ${S.meat} kvar i fickan. Den äts tugga för tugga.`,`You take a piece out. ${S.meat} left in your pocket. You eat it bite by bite.`),'#c84040')}
addEventListener('keydown',e=>{if(e.code==='KeyQ'&&!e.repeat&&S.playing&&!S.paused&&!menuOpen){meatOut()}});
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='carcass')return carcassMenu(p);return _x(p)}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='carcass'){const nm=ANIMAL_NAME[p.A.kind]||['djuret','the animal'];return tr(`Gå fram till ${nm[0]}`,`Go up to ${nm[1]}`)}return _l(p)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);if(!updateLife._t||CLOCK.t-updateLife._t>0.5){updateLife._t=CLOCK.t;carcassPOIs()}}}

// ---------- arm poses solved against the rig: both hands on the rifle, and a proper overarm throw ----------
const RIFP={v:[-0.4,-0.2,0,0.2,0.4,0.6],
  R:[[0.373,-0.215,2.159,0,0,0,-1.19],[0.465,-0.175,2.171,0,0,0,-1.092],[0.571,-0.144,2.19,0,0,0,-1.023],[0.684,-0.121,2.215,0,0,0,-0.975],[0.804,-0.106,2.247,0,0,0,-0.946],[0.927,-0.099,2.282,0,0,0,-0.929]],
  L:[[0.752,-0.734,0.575,0,0,0,0.298],[0.934,-0.726,0.587,0,0,0,0.327],[1.116,-0.725,0.598,0,0,0,0.334],[1.293,-0.727,0.616,0,0,0,0.333],[1.472,-0.726,0.638,0,0,0,0.348],[1.648,-0.727,0.665,0,0,0,0.359]]};
const _rpR=new Array(9).fill(0),_rpL=new Array(9).fill(0);
function rifleArms(v,out,set){const P0=RIFP.v;v=Math.max(P0[0],Math.min(P0[P0.length-1],v));let j=0;while(j<P0.length-2&&v>P0[j+1])j++;const s=(v-P0[j])/(P0[j+1]-P0[j]);
  for(let q=0;q<7;q++)out[q]=set[j][q]+(set[j+1][q]-set[j][q])*s;out[7]=0;out[8]=0;return out}
const THROWP={w:[1.412,-1.748,1.824,0,0,0,0.346,0,0],r:[2.062,-0.111,0.64,0,0,0,-0.901,0,0],f:[0.855,0.45,0.178,0,0,0,-0.641,0,0],
  lw:[1.321,-0.235,0.423,0,0,0,-0.027,0,0],lf:[-0.327,-0.032,0.804,0,0,0,0,0,0]};
{const _p=itemPose;itemPose=function(k,dt){
  if(k&&P.mode==='foot'&&!(FISH&&FISH.on)&&HELD.kind&&!(HELD.snusT>0)){
    if(HELD.act>0&&HELD.actKind==='throw'){HELD.act=Math.max(0,HELD.act-dt);const t=1-HELD.act/0.45;
      armTrack(k,1,[[0,null],[0.3,'w'],[0.46,'r'],[0.72,'f'],[1,null]],THROWP,t);armTrack(k,0,[[0,null],[0.3,'lw'],[0.62,'lf'],[1,null]],THROWP,t);return}
    if(HELD.kind==='rifle'&&!(HELD.act>0)){const v=RIFLE.aimV||0;armTo(k,1,rifleArms(v,_rpR,RIFP.R),1);armTo(k,0,rifleArms(v,_rpL,RIFP.L),1);return}}
  return _p(k,dt)}}

// ---------- revised boats: the Flamingo day boat and the coast guard's Combat Boat 90, both lofted like the other boats ----------
// a faceted block: bottom rectangle, narrower top pulled in by rf at the front and rb at the back (flat shaded, for angular superstructures)
function prism(xa,xb,yb,yt,wb,wt,rf,rb,m){const v=[[xa,yb,-wb],[xb,yb,-wb],[xb,yb,wb],[xa,yb,wb],[xa+rb,yt,-wt],[xb-rf,yt,-wt],[xb-rf,yt,wt],[xa+rb,yt,wt]];
  const F=[[0,1,2,3],[7,6,5,4],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]];const pos=[],uv=[];for(const f of F){const q=f.map(i=>v[i]);for(const t of [0,1,2,0,2,3]){pos.push(...q[t]);uv.push(q[t][0]*0.5,q[t][1]*0.5+q[t][2]*0.5)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;return o}
makeFlamingo=function(){const g=new THREE.Group(),st=new THREE.Group();g.add(st);
  const hullM=vmat('hullFl',()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.26,map:bandTex('fl',-0.45,0.85,'#f4f2ee',[[-0.45,-0.04,'#7a2a22'],[-0.04,0.01,'#1d3f7a'],[0.3,0.37,'#1d3f7a'],[0.405,0.425,'#1d3f7a']])});m.userData.envK=1.15;return m});
  const B=1.0,H={key:'hullFl',open:true,x0:-2.55,x1:2.75,B,y0:-0.45,y1:0.85,floorY:0.02,xfd:0.62,cap:0.11,crown:0.07,hullM,floorM:BM.deck(),railM:VM.alu(),railR:0.018,N:32,
    sec:t=>{const gw=B*(t<0.42?0.9+0.1*Math.sin(t/0.42*Math.PI/2):Math.sqrt(Math.max(0,1-Math.pow((t-0.42)/0.58,2.3))));const gy=0.58+0.2*Math.pow(Math.max(0,t-0.5)/0.5,2);const k=-0.34+0.98*Math.pow(Math.max(0,t-0.55)/0.45,2.2);const cw=gw*0.84;const d=0.28+0.42*Math.max(0,t-0.4)/0.6;return {k,cw,cy:Math.min(k+cw*d,k+(gy-k)*0.6),gw,gy,fl:0.035*gw/B}}};
  const hb=buildHull(st,H);const S=hb.S;const gel=BM.gel(),navy=BM.vinyl(0x22345a),wht=BM.vinyl(0xf0ede4);const lw=x=>hullZ(S(x),0.3)-0.06;
  // two bucket seats, the driver to starboard; a stern bench with a backrest across the whole width
  for(const z of [-0.42,0.42]){st.add(rbox(0.36,0.32,0.36,0.04,gel,-0.55,0.18,z));st.add(rbox(0.46,0.1,0.46,0.045,navy,-0.55,0.4,z));const bk=rbox(0.09,0.4,0.44,0.04,navy,-0.79,0.62,z);bk.rotation.z=0.14;st.add(bk);st.add(rbox(0.36,0.03,0.4,0.012,wht,-0.55,0.453,z))}
  {const w=2*lw(-2.05);st.add(rbox(0.5,0.38,w,0.03,gel,-2.18,0.2,0));st.add(rbox(0.48,0.09,w-0.1,0.04,navy,-2.16,0.43,0));const br=rbox(0.08,0.3,w-0.14,0.035,navy,-2.38,0.66,0);br.rotation.z=0.18;st.add(br)}
  // two consoles under the screen, walk-through between them; dials on the starboard one
  for(const z of [-0.47,0.47]){const sh=new THREE.Shape();sh.moveTo(-0.05,0);sh.lineTo(0.62,0);sh.lineTo(0.62,0.6);sh.lineTo(0.22,0.72);sh.lineTo(0.0,0.6);sh.closePath();const eg=new THREE.ExtrudeGeometry(sh,{depth:0.42,bevelEnabled:true,bevelThickness:0.025,bevelSize:0.025,bevelSegments:3,curveSegments:4});eg.translate(0,0,-0.21);const cm=new THREE.Mesh(eg,gel);cm.position.z=z;st.add(cm)}
  {const gp=vplane(0.36,0.16,vmat('gaugesFl',()=>new THREE.MeshStandardMaterial({roughness:0.4,map:gaugeTex(3)})),0,0,0);gp.position.set(0.12,0.69,0.47);gp.rotation.set(0,-Math.PI/2,0);gp.rotateX(-0.5);st.add(gp);
    st.add(rbox(0.12,0.07,0.07,0.02,VM.chrome(),0.0,0.62,0.74));const lv=vcyl(0.011,0.011,0.2,VM.chrome(),8);lv.position.set(-0.05,0.7,0.74);lv.rotation.z=0.45;st.add(lv);E2(st,0.026,0.026,0.026,VM.blackP(),-0.1,0.79,0.74,10)}
  // wrap-around windscreen in a thin aluminium frame
  {const xb=zz=>0.62+0.36*Math.sqrt(Math.max(0,1-zz*zz*0.97));const yb=zz=>0.72+0.05*(1-zz*zz);
    const ws=new THREE.Mesh(vgeo('flws',()=>{const rows=[];for(let j=0;j<2;j++){const pts=[];for(let i=0;i<=16;i++){const zz=-1+i/8;pts.push([zz*0.9*(j?0.94:1),yb(zz)+j*0.34,xb(zz)-j*0.24])}rows.push({x:0,pts})}return loftGeo(rows,{})}),BM.screen());st.add(ws);
    const fp=[];for(let i=0;i<=16;i++){const zz=-1+i/8;fp.push([xb(zz)-0.24,yb(zz)+0.34,zz*0.9*0.94])}st.add(vtube(fp,0.011,VM.alu(),48));for(const z of [-1,1])st.add(vtube([[xb(z),yb(z),z*0.9],[xb(z)-0.24,yb(z)+0.34,z*0.846]],0.011,VM.alu(),4))}
  // bow rail, cleats, bow light, stern light pole
  for(const z of [-1,1]){const pts=[];for(const x of [0.9,1.5,2.1,2.5]){const s=S(x);pts.push([x,s.gy+0.28,z*Math.max(0.05,s.gw-0.06)])}pts.push([2.66,S(2.6).gy+0.28,0]);st.add(vtube(pts,0.011,VM.chrome(),30));for(const x of [0.9,1.5,2.1]){const s=S(x);st.add(vcyl(0.01,0.01,0.28,VM.chrome(),6).translateX(x).translateY(s.gy+0.14).translateZ(z*(s.gw-0.06)))}
    for(const x of [-2.3,0.8]){const s=S(x);cleat(st,x,s.gy+0.022,z*(s.gw-0.07),0)}}
  {const s=S(2.3);navLight(st,2.3,s.gy+0.04,0);const s2=S(-2.45);const p=vcyl(0.011,0.011,0.8,VM.alu(),8);p.position.set(-2.45,s2.gy+0.42,-(s2.gw-0.08));st.add(p);E2(st,0.035,0.045,0.035,vmat('navW',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x303030,roughness:0.2})),-2.45,s2.gy+0.84,-(s2.gw-0.08),10)}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);
  const hw=helmWheel(0.16,false);hw.outer.position.set(-0.06,0.78,0.47);hw.outer.rotation.set(0,-Math.PI/2,0);hw.outer.rotateX(-0.6);g.add(hw.outer);
  const ob=makeOutboard(0.92,0x1a1b1d,0.66);ob.pv.position.set(-2.56,S(-2.55).gy+0.02,0);g.add(ob.pv);
  g.userData.steer=[ob.pv];g.userData.prop=[ob.prop];g.userData.helm=[hw.spin];return g};
{const _vm=vehMesh;vehMesh=function(v){if(v.model&&/Flamingo/.test(v.model))v.helm={back:0.42,y:-0.37,side:0.47};return _vm(v)}}

makeCB90Mesh=function(){const g=new THREE.Group(),st=new THREE.Group();g.add(st);
  const grey=vmat('cbGrey',()=>new THREE.MeshStandardMaterial({color:0x667077,roughness:0.5,metalness:0.35})),dk=vmat('cbDark',()=>new THREE.MeshStandardMaterial({color:0x3b4247,roughness:0.6,metalness:0.3}));
  const deckM=vmat('cbDeck',()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.92,map:vtex('cbdeck',128,128,(x,w,h)=>{x.fillStyle='#4c5357';x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){const c=60+(i*53%30);x.fillStyle=`rgb(${c},${c+6},${c+10})`;x.fillRect((i*37)%w,(i*91+(i>>2))%h,2,2)}},{rep:true})}));
  const glass=vmat('cbGlass',()=>{const m=new THREE.MeshStandardMaterial({color:0x1a2328,roughness:0.06,metalness:0.7});m.userData.envK=1.8;return m});
  const hullM=vmat('cbHull',()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.45,metalness:0.35,map:bandTex('cb90',-0.85,1.45,'#667077',[[-0.85,0.04,'#2a2d30'],[0.04,0.1,'#15171a']])});m.userData.envK=0.9;return m});
  const B=1.9,H={key:'hullCB',open:false,x0:-7.9,x1:8.0,B,y0:-0.85,y1:1.45,crown:0.06,hullM,deckM,railM:VM.rubber(),railR:0.09,N:36,
    sec:t=>{const gw=B*(t<0.55?1:Math.sqrt(Math.max(0,1-Math.pow((t-0.55)/0.45,2.2))));const gy=1.0+0.38*Math.pow(Math.max(0,t-0.6)/0.4,2);const k=-0.78+1.45*Math.pow(Math.max(0,t-0.5)/0.5,2.2);const cw=gw*0.96;return {k,cw,cy:Math.min(k+cw*0.36,gy-0.55),gw,gy,fl:0}}};
  const hb=buildHull(st,H);const S=hb.S;
  // the coast guard band, painted on the hull itself so it follows the bow
  {const bm=vmat('kbvBand2',()=>new THREE.MeshStandardMaterial({map:kbvBandTex(),roughness:0.5,transparent:true,alphaTest:0.4,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));
    for(const sd of [1,-1]){const rows=[];for(let i=0;i<=24;i++){const x=-4+9.5*i/24,s=S(Math.min(7.9,x));rows.push({x,pts:[0.2,0.9].map(y=>[sd*(hullZ(s,y)+0.012),y])})}st.add(new THREE.Mesh(loftGeo(rows,{uv:(x,y)=>[(x+4)/9.5,(y-0.2)/0.7]}),bm))}}
  // troop compartment forward, wheelhouse behind it with a raked glass band, roof and mast
  st.add(prism(0.5,5.0,1.0,1.9,1.62,1.36,0.55,0.0,grey));for(const x of [1.4,3.2])st.add(rbox(0.9,0.08,0.9,0.03,dk,x,1.93,0));
  for(const sd of [1,-1])for(const x of [1.2,2.2,3.2,4.1]){const w=vplane(0.34,0.24,glass,x,1.5,sd*1.505,sd>0?0:Math.PI);w.rotation.x=sd*-0.14;st.add(w)}
  st.add(prism(-3.7,0.6,1.0,2.15,1.66,1.52,0.12,0.06,grey));
  st.add(prism(-3.6,0.46,2.15,2.86,1.52,1.32,0.6,0.14,cabGlass()));cb90Interior(st);
  for(const z of [-1.0,-0.35,0.35,1.0])st.add(vtube([[0.47,2.16,z*1.48],[-0.12,2.86,z*1.3]],0.028,grey,3));for(const x of [-2.6,-1.5,-0.4])for(const sd of [1,-1])st.add(vtube([[x,2.16,sd*1.52],[x+0.05,2.86,sd*1.33]],0.028,grey,3));
  st.add(prism(-3.5,-0.06,2.86,3.0,1.36,1.24,0.14,0.05,grey));
  {const tm=vmat('kbvT2',()=>new THREE.MeshStandardMaterial({map:kbvTex(),roughness:0.5}));for(const sd of [1,-1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(3.6,0.42),tm);p.position.set(-1.55,1.6,sd*1.605);p.rotation.set(sd>0?-0.12:0.12,sd>0?0:Math.PI,0);st.add(p)}}
  // mast: a tripod with an open radar array, a dome, whip aerials, a searchlight and the blue lights
  {const top=[-2.5,4.5,0];for(const [x,z] of [[-3.2,-0.9],[-3.2,0.9],[-1.7,0]])st.add(vtube([[x,3.0,z],top],0.05,dk,3));st.add(vcyl(0.12,0.12,0.12,dk,12).translateX(-2.5).translateY(4.55));
    st.add(rbox(0.22,0.14,2.0,0.04,dk,-2.5,4.72,0));E2(st,0.3,0.24,0.3,vmat('cbDome',()=>new THREE.MeshStandardMaterial({color:0xe8e8e4,roughness:0.4})),-2.95,3.35,0.7,14);
    for(const z of [-1.1,1.1])st.add(vcyl(0.015,0.025,2.6,dk,6).translateX(-3.3).translateY(4.3).translateZ(z));
    const sl=vcyl(0.14,0.12,0.22,dk,14);sl.rotation.z=Math.PI/2;sl.position.set(-0.4,3.15,0.6);st.add(sl);
    const blue=vmat('cbBlue',()=>new THREE.MeshStandardMaterial({color:0x2050ff,emissive:0x2050ff,emissiveIntensity:1.2,roughness:0.3}));st.add(rbox(0.28,0.16,1.3,0.05,blue,-0.45,3.1,-0.25))}
  // foredeck: bow ramp, bollards and an anchor; aft deck: engine hatches with louvres, railings, towing bitt
  {const r=rbox(1.2,0.1,2.3,0.03,dk,6.0,1.38,0);r.rotation.z=-0.32;st.add(r);for(const z of [-1,1]){const s=S(5.6);st.add(vcyl(0.09,0.1,0.25,dk,10).translateX(5.6).translateY(s.gy+0.15).translateZ(z*(s.gw-0.3)))}}
  st.add(prism(-7.3,-4.1,1.0,1.32,1.3,1.2,0.12,0.12,grey));for(let i=0;i<7;i++)st.add(rbox(0.06,0.04,1.8,0.01,dk,-6.9+i*0.4,1.34,0));
  for(const sd of [1,-1]){const pts=[];for(const x of [-7.75,-6.5,-5.2,-4.0]){const s=S(x);pts.push([x,s.gy+0.95,sd*(s.gw-0.15)])}st.add(vtube(pts,0.025,VM.alu(),20));for(const x of [-7.75,-6.5,-5.2,-4.0]){const s=S(x);st.add(vcyl(0.02,0.02,0.92,VM.alu(),6).translateX(x).translateY(s.gy+0.5).translateZ(sd*(s.gw-0.15)))}}
  st.add(vtube([[-7.75,S(-7.75).gy+0.95,-(S(-7.75).gw-0.15)],[-7.75,S(-7.75).gy+0.95,S(-7.75).gw-0.15]],0.025,VM.alu(),4));st.add(vcyl(0.12,0.14,0.4,dk,12).translateX(-7.2).translateY(1.2));
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);
  // two water jets under the transom: the nozzles turn with the steering
  const jets=[];for(const z of [-0.75,0.75]){const h=rbox(0.6,0.5,0.62,0.08,dk,-8.1,-0.3,z);g.add(h);const pv=new THREE.Group();pv.position.set(-8.4,-0.32,z);const nz=vcyl(0.2,0.16,0.4,dk,14);nz.rotation.z=Math.PI/2;nz.position.x=-0.2;pv.add(nz);const bk=rbox(0.12,0.46,0.5,0.05,grey,-0.48,-0.02,0);pv.add(bk);g.add(pv);jets.push(pv)}
  g.userData.steer=jets;return g};

// ---------- revised rides: the Waxholm boat, the yellow road ferry and the SL bus ----------
// a strip of windows painted on a canvas: nx panes in a frame colour
function winMat(key,nx,frame,glass,o){o=o||{};return vmat('win:'+key,()=>new THREE.MeshStandardMaterial({roughness:0.3,metalness:0.15,map:vtex('win:'+key,Math.min(2048,64*nx),64,(x,w,h)=>{x.fillStyle=frame;x.fillRect(0,0,w,h);const pw=w/nx;
  for(let i=0;i<nx;i++){const x0=i*pw+(o.gap||5),x1=(i+1)*pw-(o.gap||5),y0=o.top||8,y1=h-(o.bot||10);const gr=x.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,glass[0]);gr.addColorStop(1,glass[1]);x.fillStyle=gr;
    const r=o.r||6;x.beginPath();x.moveTo(x0+r,y0);x.lineTo(x1-r,y0);x.quadraticCurveTo(x1,y0,x1,y0+r);x.lineTo(x1,y1-r);x.quadraticCurveTo(x1,y1,x1-r,y1);x.lineTo(x0+r,y1);x.quadraticCurveTo(x0,y1,x0,y1-r);x.lineTo(x0,y0+r);x.quadraticCurveTo(x0,y0,x0+r,y0);x.fill();
    x.fillStyle='rgba(255,255,255,0.12)';x.beginPath();x.moveTo(x0+6,y0+2);x.lineTo(x0+pw*0.4,y0+2);x.lineTo(x0+6,y1-4);x.fill()}})}))}
function sidePanes(g,m,x0,x1,y,h,z,sd){const p=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,h),m);p.position.set((x0+x1)/2,y,z);p.rotation.y=sd>0?0:Math.PI;g.add(p);return p}
makeWaxBoatMesh=function(){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const L=30,W=7;
  const white=vmat('waxW',()=>new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:0.42})),blk=VM.blackP(),navy=vmat('waxNavy',()=>new THREE.MeshStandardMaterial({color:0x1d3f7a,roughness:0.45}));
  const hullM=vmat('waxHull',()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.35,map:bandTex('wax',-1.3,2.4,'#f2f0ea',[[-1.3,-0.1,'#6a2420'],[-0.1,0.14,'#16181a'],[0.95,1.2,'#1d3f7a']])});m.userData.envK=1;return m});
  const B=3.5,H={key:'waxHull',open:false,x0:-14.6,x1:15,B,y0:-1.3,y1:2.4,crown:0.12,hullM,deckM:BM.planks(),railM:blk,railR:0.07,N:40,
    sec:t=>{const gw=B*(t<0.12?0.82+0.18*Math.sin(t/0.12*Math.PI/2):t<0.55?1:Math.sqrt(Math.max(0,1-Math.pow((t-0.55)/0.45,2))));const gy=1.5+0.7*Math.pow(Math.max(0,t-0.55)/0.45,2);const k=-1.25+(t<0.1?(0.1-t)/0.1*0.75:0)+1.3*Math.pow(Math.max(0,t-0.7)/0.3,2.5);const cw=gw*0.9;return {k,cw,cy:Math.min(k+cw*0.42,gy-0.7),gw,gy,fl:0.06}}};
  const hb=buildHull(st,H);const S=hb.S;const dY=1.62;
  // main saloon with a long row of windows, wheelhouse on the upper deck, a black funnel with a yellow band
  const sw=2.95;hollowCab(st,{x0:-11.1,x1:7.9,y0:dY,y1:dY+2.1,z:sw,w0:dY+0.775,w1:dY+1.725,m:white,wx0:-10.6,wx1:7.4,nx:16,front:5,back:5,roof:false});waxInterior(st,dY,sw);st.add(rbox(19.3,0.1,2*sw+0.3,0.04,white,-1.6,dY+2.14,0));
    for(const sd of [1,-1])st.add(rbox(19.1,0.16,0.04,0.01,navy,-1.6,dY+0.5,sd*(sw+0.01)));
  hollowCab(st,{x0:1.8,x1:7.0,y0:dY+2.2,y1:dY+4.1,z:2.2,w0:dY+3.05,w1:dY+3.85,m:white,wx0:2.2,wx1:6.6,nx:4,front:5,back:0,roof:false});st.add(rbox(5.8,0.14,4.9,0.05,white,4.5,dY+4.18,0));
  
  {const fn=vcyl(0.72,0.82,2.4,blk,20);fn.position.set(-2.2,dY+3.4,0);st.add(fn);const yb=vcyl(0.745,0.76,0.42,vmat('waxYel',()=>new THREE.MeshStandardMaterial({color:0xd8b830,roughness:0.4})),20);yb.position.set(-2.2,dY+3.8,0);st.add(yb)}
  // upper deck railing, benches aft, mast forward, flag aft, lifebuoys on the saloon
  {const rl=[[-10.8,-2.75],[6.9,-2.75],[6.9,2.75],[-10.8,2.75],[-10.8,-2.75]];st.add(vtube(rl.map(([x,z])=>[x,dY+3.1,z]),0.03,VM.alu(),60,6));for(let x=-10.8;x<=6.9;x+=1.6)for(const z of [-2.75,2.75])st.add(vcyl(0.02,0.02,0.95,VM.alu(),6).translateX(x).translateY(dY+2.65).translateZ(z))}
  for(const x of [-9.5,-7.5,-5.5])st.add(rbox(0.5,0.45,3.6,0.04,BM.teak(),x,dY+2.45,0));
  {const m=vcyl(0.06,0.08,4.2,white,8);m.position.set(9.5,S(9.5).gy+2.2,0);st.add(m);E2(st,0.08,0.08,0.08,vmat('navW',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x303030,roughness:0.2})),9.5,S(9.5).gy+4.3,0,10)}
  {const fp=vcyl(0.03,0.03,2.2,white,6);fp.position.set(-14.1,S(-14.1).gy+1.1,0);st.add(fp);const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.0,0.62),vmat('flagSE',()=>new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:0.8,map:vtex('flagSE',160,100,(x,w,h)=>{x.fillStyle='#1d5aa6';x.fillRect(0,0,w,h);x.fillStyle='#f2c400';x.fillRect(50,0,20,h);x.fillRect(0,40,w,20)})})));fl.position.set(-14.62,S(-14.1).gy+1.9,0);st.add(fl)}
  {const ob=vmat('buoy',()=>new THREE.MeshStandardMaterial({color:0xe85a1c,roughness:0.5}));for(const sd of [1,-1])for(const x of [-8,0,6.5]){const t=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.07,8,18),ob);t.position.set(x,dY+0.75,sd*(sw+0.08));st.add(t)}}
  for(const sd of [1,-1])for(const x of [-12.5,10.5]){const s=S(x);cleat(st,x,s.gy+0.05,sd*(s.gw-0.3),0)}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);g.userData.L=L;g.userData.W=W;return g};

makeFerryMesh=function(name){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const L=44,W=13;
  const yel=vmat('fyYel',()=>new THREE.MeshStandardMaterial({color:0xe8b818,roughness:0.5,metalness:0.1})),blk=VM.blackP(),white=vmat('waxW',()=>new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:0.42})),grey=vmat('fyGrey',()=>new THREE.MeshStandardMaterial({color:0x55585a,roughness:0.75,metalness:0.3}));
  const deckM=vmat('fyDeck',()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.95,map:vtex('fydeck',128,128,(x,w,h)=>{x.fillStyle='#45484a';x.fillRect(0,0,w,h);for(let i=0;i<2200;i++){const c=52+(i*29%26);x.fillStyle=`rgb(${c},${c+2},${c+4})`;x.fillRect((i*37)%w,(i*71+(i>>3))%h,2,2)}},{rep:true})}));
  // double-ended hull with raked ends, black boot topping, a steel car deck with lane lines
  st.add(prism(-L/2+1.0,L/2-1.0,-0.8,-0.25,W/2-0.45,W/2-0.27,-0.55,-0.55,blk));st.add(prism(-L/2+0.45,L/2-0.45,-0.25,1.0,W/2-0.27,W/2,-0.75,-0.75,yel));
  st.add(prism(-L/2-0.25,L/2+0.25,1.0,1.08,W/2-0.6,W/2-0.6,0,0,deckM));
  {const lm=vmat('laneW',()=>new THREE.MeshStandardMaterial({color:0xe8e6de,roughness:0.7}));for(const z of [-1.95,1.95])for(let x=-L/2+1.5;x<L/2-1.5;x+=3)st.add(rbox(1.6,0.012,0.12,0.004,lm,x+0.8,1.086,z))}
  // side casings with doors and portholes, a railing on top, life raft canisters
  for(const sd of [1,-1]){st.add(rbox(L-5,1.35,0.6,0.06,yel,0,1.08+0.675,sd*(W/2-0.3)));st.add(rbox(L-5,0.08,0.66,0.02,blk,0,2.47,sd*(W/2-0.3)));
    for(const x of [-14,-6,6,14]){st.add(rbox(0.8,1.1,0.03,0.02,grey,x,1.62,sd*(W/2-0.61)))}for(let x=-18;x<=18;x+=3)E2(st,0.14,0.14,0.02,VM.glass(),x,1.85,sd*(W/2+0.005),12);
    st.add(vtube([[-L/2+2.6,3.3,sd*(W/2-0.1)],[L/2-2.6,3.3,sd*(W/2-0.1)]],0.03,VM.alu(),8));for(let x=-L/2+2.6;x<=L/2-2.6;x+=2.6)st.add(vcyl(0.02,0.02,0.8,VM.alu(),6).translateX(x).translateY(2.9).translateZ(sd*(W/2-0.1)));
    for(const x of [-9,9]){const c=vcyl(0.3,0.3,1.1,white,14);c.rotation.z=Math.PI/2;c.position.set(x,2.82,sd*(W/2-0.3));st.add(c)}}
  // the bridge: a tower on one side and a wheelhouse across, high enough for lorries to pass under
  {const zt=W/2-0.25;st.add(rbox(2.4,4.6,1.0,0.08,yel,0,1.08+2.3,zt));hollowCab(st,{x0:-3.5,x1:3.5,y0:5.9,y1:8.1,z:1.9,zc:W/2-1.6,w0:6.775,w1:7.725,m:white,wx0:-3.3,wx1:3.3,nx:7,front:4,back:4,roof:false});ferryInterior(st,W/2-1.6);st.add(rbox(7.4,0.14,4.2,0.05,white,0,8.1,W/2-1.6));
        st.add(vcyl(0.06,0.06,2.2,grey,8).translateY(9.2).translateZ(W/2-1.6));st.add(rbox(0.16,0.1,1.4,0.03,grey,0,10.2,W/2-1.6));E2(st,0.12,0.12,0.12,vmat('navW',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x303030,roughness:0.2})),0,10.4,W/2-1.6,10)}
  // ramps at both ends, ribbed, under a lifting portal
  for(const s of [-1,1]){const rp=new THREE.Group();rp.add(rbox(3.6,0.16,W-3.2,0.03,grey,0,0,0));for(let i=0;i<6;i++)rp.add(rbox(0.06,0.06,W-3.4,0.01,blk,-1.5+i*0.6,0.1,0));rp.position.set(s*(L/2+1.4),0.78,0);rp.rotation.z=s*0.18;st.add(rp);
    for(const z of [-1,1])st.add(rbox(0.35,4.6,0.35,0.05,yel,s*(L/2-0.9),1.08+2.3,z*(W/2-0.3)));st.add(rbox(0.4,0.45,W-0.4,0.05,yel,s*(L/2-0.9),5.6,0));
    for(const z of [-1,1]){const c=vtube([[s*(L/2-0.9),5.4,z*(W/2-1.2)],[s*(L/2+2.6),1.0,z*(W/2-1.8)]],0.02,blk,3);st.add(c)}}
  // the ferry's name along both casings
  {const nm=vmat('fyName:'+name,()=>new THREE.MeshStandardMaterial({roughness:0.5,map:vtex('fyName:'+name,512,64,(x,w,h)=>{x.fillStyle='#e8b818';x.fillRect(0,0,w,h);x.fillStyle='#111';x.font='bold 44px sans-serif';x.fillText(String(name).toUpperCase(),16,48)})}));
    for(const sd of [1,-1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(10,1.25),nm);p.position.set(0,0.45,sd*(W/2-0.005)+sd*0.01);p.rotation.set(sd>0?-0.21:0.21,sd>0?0:Math.PI,0);st.add(p)}}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);g.userData.L=L;g.userData.W=W;return g};

makeBusMesh=function(){const g=new THREE.Group(),st=new THREE.Group();g.add(st);
  const red=vmat('busRed',()=>{const m=new THREE.MeshStandardMaterial({color:0xb8261e,roughness:0.38,metalness:0.15});m.userData.envK=1;return m}),blk=VM.blackP(),roof=vmat('busRoof',()=>new THREE.MeshStandardMaterial({color:0xdcdad2,roughness:0.6}));
  const glass=vmat('busGlass',()=>{const m=new THREE.MeshStandardMaterial({color:0x1c2428,roughness:0.05,metalness:0.6});m.userData.envK=1.6;return m});
  hollowCab(st,{x0:-5.9,x1:5.9,y0:0.4,y1:2.84,z:1.25,w0:1.59,w1:2.57,m:red,pillar:blk,side:[[-5.5,4.2,7],[-5.5,5.6,8]],front:-1,back:-1,roof:false,doors:[[4.95,1.2,2.62],[0.4,1.2,2.62]]});st.add(rbox(11.4,0.14,2.36,0.06,roof,0,2.86,0));st.add(rbox(11.84,0.34,2.54,0.06,blk,0,0.55,0));busInterior(st);
  for(const [cx,cz] of [[5.86,1.21],[5.86,-1.21],[-5.86,1.21],[-5.86,-1.21]])st.add(vcyl(0.06,0.06,2.44,red,10).translateX(cx).translateY(1.62).translateZ(cz));
  for(const x of [2.2,-2.6])st.add(rbox(0.9,0.12,0.8,0.04,roof,x,2.96,0));
  // side window band with pillars, the doors on the kerb side, windscreen and rear window
  
  // glazed folding doors: black rubber frames round tall panes, so you see the steps and the aisle through them
  {const g3=cabGlass();for(const x of [4.95,0.4])for(const lf of [-1,1]){const cx=x+lf*0.3,zz=1.24;for(const [w,h,px,py] of [[0.6,0.07,cx,2.585],[0.6,0.09,cx,0.52],[0.07,2.13,cx-0.265,1.55],[0.07,2.13,cx+0.265,1.55],[0.6,0.06,cx,1.5]])st.add(rbox(w,h,0.05,0.01,blk,px,py,zz));
    st.add(vplane(0.48,0.98,g3,cx,2.03,zz+0.005,0));st.add(vplane(0.48,0.9,g3,cx,0.99,zz+0.005,0))}
   const stepM=vmat('busStep',()=>new THREE.MeshStandardMaterial({color:0x3a3936,roughness:0.9}));for(const x of [4.95,0.4]){st.add(rbox(1.15,0.06,0.5,0.01,stepM,x,0.5,0.98));st.add(rbox(1.15,0.06,0.3,0.01,stepM,x,0.68,0.75))}}
  {const g2=cabGlass();st.add(rbox(0.06,0.98,2.5,0.02,red,5.88,0.89,0));st.add(rbox(0.06,0.24,2.5,0.02,red,5.88,2.73,0));const ws=vplane(2.36,1.23,g2,5.9,2.0,0,Math.PI/2);st.add(ws);
   st.add(rbox(0.06,1.3,2.5,0.02,red,-5.88,1.05,0));st.add(rbox(0.06,0.24,2.5,0.02,red,-5.88,2.73,0));st.add(vplane(2.1,0.9,g2,-5.9,2.15,0,-Math.PI/2));for(const z of [-1.15,1.15])st.add(rbox(0.06,0.9,0.2,0.02,red,-5.88,2.15,z))}
  {const c=vtex('busDest',256,48,(x,w,h)=>{x.fillStyle='#111';x.fillRect(0,0,w,h);x.fillStyle='#ffb400';x.font='bold 34px monospace';x.fillText('670 VAXHOLM',12,36)});const sm=new THREE.Mesh(new THREE.PlaneGeometry(2.0,0.34),new THREE.MeshBasicMaterial({map:c}));sm.position.set(5.94,2.72,0);sm.rotation.y=Math.PI/2;st.add(sm)}
  // lamps, bumpers, mirrors, a rear engine grille
  for(const z of [-1,1]){st.add(rbox(0.06,0.18,0.42,0.04,M_HEAD,5.92,0.95,z*0.88));st.add(rbox(0.06,0.3,0.16,0.03,M_TAIL,-5.92,1.05,z*1.05));st.add(rbox(0.06,0.12,0.16,0.03,VM.amber(),5.92,1.2,z*1.08));
    st.add(vtube([[5.85,2.5,z*1.2],[6.25,2.5,z*1.38],[6.3,2.2,z*1.4]],0.025,blk,8));st.add(rbox(0.06,0.36,0.2,0.03,blk,6.3,2.05,z*1.4))}
  st.add(rbox(0.12,0.24,2.56,0.05,blk,5.98,0.6,0));st.add(rbox(0.12,0.24,2.56,0.05,blk,-5.98,0.6,0));for(let i=0;i<6;i++)st.add(rbox(0.03,0.04,1.8,0.01,blk,-5.925,1.2+i*0.1,0));
  // wheels with hubs and dark arches
  {const tg=vgeo('busTyre',()=>{const t=new THREE.CylinderGeometry(0.5,0.5,0.32,24);t.rotateX(Math.PI/2);return t}),hg=vgeo('busHub',()=>{const t=new THREE.CylinderGeometry(0.26,0.3,0.34,16);t.rotateX(Math.PI/2);return t});
    for(const [px,pz] of [[3.9,1.1],[3.9,-1.1],[-2.3,1.1],[-2.3,-1.1]]){const w=new THREE.Mesh(tg,M_TIRE);w.position.set(px,0.5,pz);st.add(w);const h=new THREE.Mesh(hg,VM.alu());h.position.set(px,0.5,pz);st.add(h);st.add(rbox(1.25,0.6,0.08,0.03,VM.under(),px,0.95,Math.sign(pz)*1.24))}}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);return g};
// the rifle sits with its butt in the shoulder: move it forward along the aim from the grip hand
{const _ia=itemAttach;itemAttach=function(){_ia();const m=HELD.mesh;if(m&&m.visible&&HELD.kind==='rifle'&&P.mode==='foot'){const v=RIFLE.aimV||0,c=Math.cos(v)*0.3;m.position.x+=Math.cos(P.a)*c;m.position.z+=Math.sin(P.a)*c;m.position.y+=Math.sin(v)*0.3}}}
