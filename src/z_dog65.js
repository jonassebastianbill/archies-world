// ================= Version 65 (Jonas, 18 Dec 2026) =================
// ---- the dog looked too much like a fox (Jonas): now a yellow Labrador-type dog. Pale golden coat instead of fox red,
// a deeper chest and sturdier legs, a broad skull with a short square muzzle and hanging lips, soft ears that hang down
// beside the cheeks, a thick otter tail with no white tip, no light socks, and a red collar with a tag ----
ANI29.dog.belly='#efdcb4';ANI29.dog.coat='#d9b57c';ANI29.dog.back='#c49a5e';ANI29.dog.legc=0xd0aa70;
ANI29.dog.W=[[0,0.04],[0.08,0.12],[0.3,0.15],[0.6,0.15],[0.84,0.16],[1,0.05]];
ANI29.dog.H=[[0,0.05],[0.08,0.14],[0.3,0.165],[0.6,0.17],[0.82,0.2],[1,0.06]];
ANI29.dog.C=[[0,0.5],[0.45,0.48],[0.82,0.47],[1,0.5]];
SPECIES.dog.head=0.23;SPECIES.dog.col=0xd9b57c;SPECIES.dog.belly=0xefdcb4;
FUR58.len.dog=0.012;
function dogDetail64(g){const u=g.userData;if(!u||!u.hd)return;const D=ANI29.dog,sp=SPECIES.dog,L=sp.len,x0=-L*0.55,x1=L*0.55;
  const body=g.children.find(o=>o.isMesh);if(body){body.geometry.dispose();body.geometry=blobGeo(x0,x1,D.W,D.H,D.C,44,32,2.3)}
  const hs=sp.head,hl=hs*1.08,hd=u.hd;for(const c of hd.children.slice())hd.remove(c);
  const hm=furMat('dog64H','#e8d2a2',D.coat,D.back,{b0:0.15,b1:0.3}),coatF=furMat('dog64C',D.coat,D.coat,D.back,{b0:0.1,b1:0.2});
  const dark=mat(0x1c1612,{roughness:0.35}),coatM=mat(new THREE.Color(D.coat).getHex(),{roughness:0.92});
  // a broad, rounded skull, a clear stop, then a short deep muzzle that ends square instead of in a point
  const HW=[[0,hs*0.32],[0.15,hs*0.42],[0.38,hs*0.42],[0.5,hs*0.32],[0.6,hs*0.27],[0.85,hs*0.25],[0.95,hs*0.22],[1,hs*0.11]];
  const HH=[[0,hs*0.32],[0.15,hs*0.42],[0.38,hs*0.38],[0.5,hs*0.27],[0.6,hs*0.23],[0.85,hs*0.22],[0.95,hs*0.19],[1,hs*0.09]];
  const HC=[[0,0],[0.25,hs*0.06],[0.45,hs*0.02],[0.55,-hs*0.07],[0.8,-hs*0.09],[1,-hs*0.09]];
  const hx0=-hl*0.3,hx1=hl*0.95,tAt=x=>(x-hx0)/(hx1-hx0);
  hd.add(new THREE.Mesh(blobGeo(hx0,hx1,HW,HH,HC,30,24,2.5),hm));
  // hanging upper lips (flews) on both sides of the muzzle, and the lower jaw under them
  for(const z of [-1,1]){const f=ell(hs*0.22,hs*0.11,hs*0.07,hm,hl*0.7,-hs*0.22,z*hs*0.19,12);hd.add(f)}
  hd.add(new THREE.Mesh(blobGeo(hl*0.2,hl*0.82,[[0,hs*0.2],[0.6,hs*0.17],[1,hs*0.1]],[[0,hs*0.1],[0.6,hs*0.08],[1,hs*0.05]],[[0,-hs*0.2],[1,-hs*0.24]],14,14,2),hm));
  // a big square nose with nostrils, on top of the blunt muzzle
  hd.add(ell(hs*0.09,hs*0.08,hs*0.12,dark,hl*0.94,-hs*0.03,0,14));for(const z of [-1,1])hd.add(ell(hs*0.02,hs*0.015,hs*0.022,mat(0x050403,{roughness:0.6}),hl*1.02,-hs*0.04,z*hs*0.045,6));
  for(const z of [-1,1])hd.add(vtube([[hl*0.5,-hs*0.28,z*hs*0.2],[hl*0.72,-hs*0.3,z*hs*0.2],[hl*0.9,-hs*0.24,z*hs*0.12]],hs*0.01,dark,8,5));
  // kind brown eyes, set forward, with soft brows above
  const eyeM=vmat('aniEye',()=>new THREE.MeshStandardMaterial({color:0x0c0a08,roughness:0.08,metalness:0.2}));const iris=mat(0x4a2a10,{roughness:0.15});
  {const ex=hl*0.3,ez=profAt(HW,tAt(ex))*0.86;for(const z of [-1,1]){hd.add(ell(hs*0.065,hs*0.06,hs*0.045,iris,ex,hs*0.11,z*ez,12));hd.add(ell(hs*0.038,hs*0.038,hs*0.02,eyeM,ex+hs*0.025,hs*0.11,z*(ez+hs*0.03),8));
    hd.add(ell(hs*0.1,hs*0.045,hs*0.08,hm,ex-hs*0.03,hs*0.2,z*ez*0.85,10))}}
  // ears: soft flaps that hang down beside the cheeks, rolled over a little where they leave the skull
  const ew=hs*0.36,el=hs*0.66;const eg=vgeo('ear:dog64',()=>{const sh=new THREE.Shape();sh.moveTo(-ew/2,0);sh.bezierCurveTo(-ew*0.7,-el*0.4,-ew*0.55,-el*0.95,0,-el);sh.bezierCurveTo(ew*0.55,-el*0.95,ew*0.6,-el*0.4,ew/2,0);sh.closePath();
    const g2=new THREE.ExtrudeGeometry(sh,{depth:0.008,bevelEnabled:true,bevelThickness:0.006,bevelSize:0.006,bevelSegments:2,curveSegments:12});g2.translate(0,0,-0.004);
    const P3=g2.attributes.position;for(let i=0;i<P3.count;i++){const t=Math.max(0,1+P3.getY(i)/(el*0.3));P3.setZ(i,P3.getZ(i)-t*t*hs*0.05)}g2.computeVertexNormals();return g2});
  const earM=furMat('dog64E',D.back,D.back,D.back,{b0:0.1,b1:0.2});earM.side=THREE.DoubleSide;
  {const ex=-hl*0.06,ez=profAt(HW,tAt(ex))*0.9;for(const z of [-1,1]){const e=new THREE.Mesh(eg,earM);e.position.set(ex,hs*0.27,z*ez);e.scale.z=z;e.rotation.set(-z*0.22,0,0.12,'XYZ');hd.add(e)}}
  // shoulders and thighs: muscle under the coat where the legs meet the body
  u.legs.forEach((pv,i)=>{const front=i<2;pv.add(ell(front?0.085:0.105,front?0.12:0.13,0.058,coatM,front?0.0:-0.02,-0.05,0,12))});
  // legs: thicker and the same colour all the way down (the light socks and black feet read as a fox)
  u.knees.forEach(J=>J.forEach(j=>{for(const c of j.children){if(!c.isMesh)continue;const pr=c.geometry.parameters||{};
    if(c.geometry.type==='CylinderGeometry'){c.geometry=new THREE.CylinderGeometry(pr.radiusTop*1.4,pr.radiusBottom*1.45,pr.height,18,5);c.geometry.translate(0,0,0);c.material=coatF}
    else if(c.geometry.type==='SphereGeometry'){c.geometry=new THREE.SphereGeometry(pr.radius*1.4,16,12);c.material=coatF}}}));
  for(const J of u.knees){let f=J[J.length-1];while(f.children.find(c=>c.isGroup&&!c.isMesh))f=f.children.find(c=>c.isGroup&&!c.isMesh);for(const c of f.children)if(c.isMesh)c.visible=false;
    // a round paw with dark toe lines
    f.add(ell(0.046,0.026,0.04,coatF,0.016,-0.012,0,14));for(const z of [-1,0,1])f.add(ell(0.012,0.006,0.004,dark,0.055,-0.016,z*0.013,5))}
  u.legs.forEach(pv=>{for(const c of pv.children)if(c.isMesh)c.material=coatF});
  // tail: thick at the root, tapering, carried out behind; no white tip
  const tl=u.tail;for(const c of tl.children.slice())tl.remove(c);
  tl.add(new THREE.Mesh(blobGeo(-0.38,0,[[0,0.013],[0.35,0.028],[0.8,0.042],[1,0.042]],[[0,0.013],[0.35,0.03],[0.8,0.044],[1,0.044]],[[0,0.06],[0.5,0.015],[1,0]],24,12,2),furMat('dog64T',D.coat,D.coat,D.back,{b0:0.3,b1:0.5})));
  // red leather collar round the neck with a brass tag under the throat
  {const hp=u.head;const a=Math.atan2(hd.position.y,hd.position.x),k=0.55;const grp=new THREE.Group();grp.position.set(hd.position.x*k,hd.position.y*k,0);grp.rotation.z=a-Math.PI/2;hp.add(grp);
    const nr=profAt(D.H,0.92)*0.9,nw=profAt(D.W,0.92)*0.8,r1=(nr+(hs*0.42-nr)*k)*1.02,r2=(nw+(hs*0.38-nw)*k)*1.06;
    const cm=mat(0xa01c1c,{roughness:0.55});const ring=new THREE.Mesh(vgeo('collar:dog64',()=>new THREE.TorusGeometry(1,0.12,8,32)),cm);ring.rotation.x=Math.PI/2;ring.scale.set(r1,r2,0.14);grp.add(ring);
    const tag=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.016,0.004,14),mat(0xc8a040,{roughness:0.3,metalness:0.8}));tag.rotation.z=Math.PI/2;tag.position.set(r1+0.02,0,0);grp.add(tag)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true})}
dogDetail59=dogDetail64;

// ---- the dog in boats (Jonas: it sat inside Lasse): it now rides inside the boat's own model on a free bit of floor,
// found once per boat by looking down into the hull on either side of the helm, away from the driver ----
const DOGBOAT64={rc:new THREE.Raycaster(),v:new THREE.Vector3(),dn:new THREE.Vector3(0,-1,0),q:new THREE.Quaternion()};
function dogBoatSpot64(v){const bm=v.mesh,ud=bm.userData;if(ud.dogSpot64)return ud.dogSpot64;
  const prevP=bm.position.clone(),prevQ=bm.quaternion.clone();bm.position.set(0,0,0);bm.quaternion.identity();bm.updateMatrixWorld(true);
  const meshes=[];bm.traverse(o=>{if(o.isMesh&&o.visible&&!o.userData.fur58&&!(o.material&&o.material.transparent))meshes.push(o)});
  const bb=new THREE.Box3();for(const o of meshes){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bb.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}
  const HP=v.helm,k2=v.kind2;const px=-(HP?HP.back:k2==='jetski'?0.35:k2==='speed'?1.0:0.8),pz=HP&&HP.side?HP.side:0;
  // a console or cabin side that stands above the driver's seat blocks the spot; things far overhead (booms, hard tops) don't count
  const cap=(HP?HP.y:k2==='jetski'?-0.14:k2==='speed'?-0.32:-0.35)+1.1;
  const rc=DOGBOAT64.rc,O=DOGBOAT64.v;const floor=(x,z)=>{O.set(x,bb.max.y+1,z);rc.set(O,DOGBOAT64.dn);rc.far=bb.max.y-bb.min.y+2;let y=null;for(const h of rc.intersectObjects(meshes,false)){if(h.point.y>cap+1)continue;if(h.point.y>cap)return null;y=h.point.y;break}return y};
  // jet skis (Jonas): the dog sits on the seat right behind the driver
  if(k2==='jetski'){const x=px-0.45;let y=null;for(const dx of [-0.12,0,0.12]){const f=floor(x+dx,0);if(f!==null)y=Math.max(y===null?-1e9:y,f)}
    bm.position.copy(prevP);bm.quaternion.copy(prevQ);bm.updateMatrixWorld(true);ud.dogSpot64={x,y:y===null?0.5:y,z:0,sit:1};return ud.dogSpot64}
  let best=null;for(let x=bb.min.x+0.4;x<=bb.max.x-0.45;x+=0.1){if(Math.abs(x-px)<0.75)continue;
    for(const z of [0,-pz*0.6]){let f=-1e9,ok=true;for(const [dx,dz] of [[0,0],[-0.3,0],[0.3,0],[0,-0.15],[0,0.15],[-0.3,0.12],[0.3,-0.12]]){const y=floor(x+dx,z+dz);if(y===null){ok=false;break}f=Math.max(f,y)}
      if(!ok)continue;const sc=f*3+Math.abs(x-px)*0.25+Math.abs(z)*0.5;if(!best||sc<best.sc)best={x,y:f,z,sc}}}
  bm.position.copy(prevP);bm.quaternion.copy(prevQ);bm.updateMatrixWorld(true);
  ud.dogSpot64=best||{x:px-0.8,y:0.25,z:0};return ud.dogSpot64}
{const _ud=updateDog50;updateDog50=function(dt){const D=DOG50,m=D.m,v=P.veh;
  if(!(m&&S.dog50&&!S.dogDead58&&P.mode==='boat'&&v&&v.mesh&&!v.big&&!S.ride))return _ud(dt);
  try{const u=m.userData||{};const sp=dogBoatSpot64(v);if(m.parent!==v.mesh)v.mesh.add(m);const sc=v.mesh.scale.x||1,ds=0.8;
    // it lies down on its belly, front paws stretched out, head up and watching the water
    m.visible=true;D.hid=false;m.scale.setScalar(ds/sc);
    if(sp.sit){// sitting up on the seat: haunches down, front legs straight, hind legs folded forward under it
      m.position.set(sp.x,sp.y-0.12*ds,sp.z);m.rotation.set(0,0,0.75);if(u.legs)for(let i=0;i<4;i++)u.legs[i].rotation.z=i<2?-0.72:0.75}
    else{m.position.set(sp.x,sp.y-0.25*ds,sp.z);m.rotation.set(0,0,0);if(u.legs)for(let i=0;i<4;i++)u.legs[i].rotation.z=i<2?1.45:1.3}if(u.tail)u.tail.rotation.z=0.25+Math.sin(CLOCK.t*5)*0.08;if(u.tail)u.tail.rotation.x=Math.sin(CLOCK.t*3)*0.3;if(u.head){u.head.rotation.z=0.05+Math.sin(CLOCK.t*0.7)*0.08;u.head.rotation.y=Math.sin(CLOCK.t*0.31)*0.5}
    m.updateMatrixWorld(true);const wp=DOGBOAT64.v.setFromMatrixPosition(m.matrixWorld);D.x=wp.x;D.y=wp.z;if(D.poi)D.poi.x=1e9}catch(e){console.error('dogboat64',e)}}}
