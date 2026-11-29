
// ================= models (metres) =================
const MATC=new Map();
function mat(hex,o){const k=hex+JSON.stringify(o||{});let m=MATC.get(k);if(!m){m=new THREE.MeshStandardMaterial(Object.assign({color:hex,roughness:0.6,metalness:0},o||{}));ENV_MATS.push(m);MATC.set(k,m)}return m}
const M_GLASS=new THREE.MeshStandardMaterial({color:0x10161c,roughness:0.05,metalness:0.2});ENV_MATS.push(M_GLASS);M_GLASS.userData.envK=1.4;
const M_TIRE=mat(0x1a1a1a,{roughness:0.9});const M_CHROME=mat(0xc8ccd0,{roughness:0.25,metalness:0.9});const M_BLACK=mat(0x161616,{roughness:0.7});
const M_HEAD=new THREE.MeshStandardMaterial({color:0xf4f0e0,emissive:0xfff0c0,emissiveIntensity:0,roughness:0.2});const M_TAIL=new THREE.MeshStandardMaterial({color:0x8a1010,emissive:0xff2010,emissiveIntensity:0,roughness:0.3});
function bx(w,h,d,m,x,y,z){const g=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);g.position.set(x,y,z);g.castShadow=true;return g}
function extrudeSide(pts,width,m,bevel){const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const b=bevel==null?0.035:bevel;
  const g=new THREE.ExtrudeGeometry(sh,{depth:width-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:6});g.translate(0,0,-(width-2*b)/2);g.computeVertexNormals();const mesh=new THREE.Mesh(g,m);mesh.castShadow=true;return mesh}
const CAR_MODELS={
  'Volvo 240':{L:4.79,wb:2.64,W:1.71,hood:0.80,belt:0.93,ws:1.25,rf:0.62,rr:-0.95,rg:-1.42,trunk:0.94,roof:1.40,tail:'sedan',r:0.31},
  'Volvo 240 kombi':{L:4.79,wb:2.64,W:1.71,hood:0.80,belt:0.93,ws:1.25,rf:0.62,rr:-2.25,rg:-2.32,trunk:0.94,roof:1.42,tail:'estate',r:0.31},
  'Volvo 740':{L:4.79,wb:2.77,W:1.75,hood:0.82,belt:0.95,ws:1.2,rf:0.5,rr:-1.0,rg:-1.5,trunk:1.0,roof:1.41,tail:'sedan',r:0.31},
  'Saab 900':{L:4.68,wb:2.52,W:1.69,hood:0.84,belt:0.95,ws:1.0,rf:0.2,rr:-0.95,rg:-2.1,trunk:0.98,roof:1.42,tail:'hatch',r:0.31},
  'VW Golf':{L:3.99,wb:2.47,W:1.66,hood:0.8,belt:0.92,ws:1.05,rf:0.45,rr:-1.3,rg:-1.85,trunk:0.95,roof:1.41,tail:'hatch',r:0.29},
  'Mercedes 230E':{L:4.72,wb:2.8,W:1.79,hood:0.86,belt:0.98,ws:1.3,rf:0.68,rr:-0.9,rg:-1.4,trunk:0.98,roof:1.44,tail:'sedan',r:0.32},
  'Volvo 940':{L:4.87,wb:2.77,W:1.75,hood:0.82,belt:0.95,ws:1.22,rf:0.5,rr:-1.05,rg:-1.55,trunk:1.0,roof:1.41,tail:'sedan',r:0.31},
  'Volvo 145':{L:4.64,wb:2.6,W:1.73,hood:0.80,belt:0.93,ws:1.2,rf:0.6,rr:-2.15,rg:-2.24,trunk:0.92,roof:1.44,tail:'estate',r:0.3},
  'Volvo Amazon':{L:4.45,wb:2.6,W:1.62,hood:0.84,belt:0.9,ws:1.0,rf:0.5,rr:-0.75,rg:-1.15,trunk:0.88,roof:1.5,tail:'sedan',r:0.3},
  'Saab 99':{L:4.35,wb:2.47,W:1.69,hood:0.8,belt:0.93,ws:1.05,rf:0.3,rr:-1.0,rg:-1.95,trunk:0.95,roof:1.44,tail:'hatch',r:0.3},
  'Saab 96':{L:4.2,wb:2.5,W:1.58,hood:0.78,belt:0.9,ws:0.8,rf:0.1,rr:-0.9,rg:-2.05,trunk:0.82,roof:1.47,tail:'hatch',r:0.29},
  'Saab 9000':{L:4.62,wb:2.67,W:1.76,hood:0.82,belt:0.95,ws:1.15,rf:0.45,rr:-1.25,rg:-2.05,trunk:1.0,roof:1.42,tail:'hatch',r:0.31},
  'Opel Kadett':{L:4.2,wb:2.52,W:1.66,hood:0.78,belt:0.9,ws:1.1,rf:0.5,rr:-1.1,rg:-1.8,trunk:0.92,roof:1.39,tail:'hatch',r:0.29}};
const CAR_W={'Volvo 240':5,'Volvo 240 kombi':4,'Volvo 740':4,'Volvo 940':2,'Volvo 145':1,'Volvo Amazon':1,'Saab 900':4,'Saab 99':2,'Saab 96':1,'Saab 9000':2,'VW Golf':1,'Mercedes 230E':1,'Opel Kadett':1};
const CAR_LIST=[];for(const k in CAR_W)for(let i=0;i<CAR_W[k];i++)CAR_LIST.push(k);
const CAR_COLS=[0x1f3358,0x7a1e1a,0xd8d4c6,0x2f4a36,0xa89a78,0x5c6066,0x141516,0x4b6e90,0x8a4a2a,0x5a2434,0xb8b8b0];
function makeCarMesh(model,col){const P=CAR_MODELS[model]||CAR_MODELS['Volvo 240'];const g=new THREE.Group();const hl=P.L/2;const body=mat(col,{roughness:0.35,metalness:0.25});body.userData.envK=1.2;
  const lower=[[hl,0.3],[hl,P.hood-0.08],[hl-0.1,P.hood],[P.ws+0.05,P.belt-0.04],[P.rg,P.belt],[-hl+0.12,P.trunk],[-hl,P.trunk-0.08],[-hl,0.3]];
  // bring the boot lid line up to the trunk height on sedans
  const low=extrudeSide(lower,P.W,body,0.07);g.add(low);
  let cab;if(P.tail==='estate')cab=[[P.ws,P.belt-0.02],[P.rf,P.roof-0.04],[P.rr,P.roof-0.04],[P.rg,P.belt]];else if(P.tail==='hatch')cab=[[P.ws,P.belt-0.02],[P.rf,P.roof-0.04],[P.rr,P.roof-0.06],[P.rg,P.belt+0.02]];else cab=[[P.ws,P.belt-0.02],[P.rf,P.roof-0.04],[P.rr,P.roof-0.04],[P.rg,P.belt]];
  g.add(extrudeSide(cab,P.W-0.16,M_GLASS,0.02));
  const roofT=[[P.rf-0.05,P.roof-0.05],[P.rf+0.02,P.roof],[P.rr-0.02,P.roof],[P.rr+0.02,P.roof-0.05]];g.add(extrudeSide(roofT,P.W-0.12,body,0.02));
  // pillars
  const bp=(P.rf+P.rr)/2+0.1;g.add(bx(0.1,P.roof-P.belt,P.W-0.13,body,bp,(P.roof+P.belt)/2-0.02,0));if(P.tail!=='sedan')g.add(bx(0.12,P.roof-P.belt,P.W-0.13,body,P.rr+0.12,(P.roof+P.belt)/2,0));
  g.add(bx(0.12,0.2,P.W+0.04,M_BLACK,hl+0.02,0.42,0));g.add(bx(0.12,0.2,P.W+0.04,M_BLACK,-hl-0.02,0.42,0));
  g.add(bx(0.04,0.16,P.W*0.5,M_BLACK,hl+0.005,P.hood-0.22,0));
  for(const z of [-1,1]){const h=bx(0.05,0.15,0.36,M_HEAD,hl+0.01,P.hood-0.22,z*(P.W/2-0.27));g.add(h);const t=bx(0.05,0.18,0.3,M_TAIL,-hl-0.01,P.trunk-0.2,z*(P.W/2-0.22));g.add(t)}
  const wg=new THREE.CylinderGeometry(P.r,P.r,0.2,16);wg.rotateX(Math.PI/2);const hg=new THREE.CylinderGeometry(P.r*0.6,P.r*0.6,0.21,12);hg.rotateX(Math.PI/2);g.userData.wheels=[];
  for(const [x,z] of [[P.wb/2,1],[P.wb/2,-1],[-P.wb/2,1],[-P.wb/2,-1]]){const w=new THREE.Group();w.position.set(x+(P.L-4.6)*0.05,P.r,z*(P.W/2-0.13));const t=new THREE.Mesh(wg,M_TIRE);t.castShadow=true;const tr=new THREE.Mesh(new THREE.TorusGeometry(P.r*0.78,P.r*0.24,8,20),M_TIRE);tr.scale.z=0.85;w.add(t,tr,new THREE.Mesh(hg,M_CHROME));for(let k=0;k<5;k++){const sp=bx(0.03,P.r*1.1,0.02,M_CHROME,0,0,z*0.105);sp.rotation.z=k/5*Math.PI;sp.castShadow=false;w.add(sp)}g.add(w);g.userData.wheels.push(w)}
  // detail: wheel arches, bumpers, grille, trim, mirrors, handles, plates, door seams, exhaust
  const dark=mat(0x16171a,{roughness:0.8}),plate=mat(0xf2f0e6,{roughness:0.5}),seam=mat(0x0c0c0e,{roughness:0.9});
  for(const [x,z] of [[P.wb/2,1],[P.wb/2,-1],[-P.wb/2,1],[-P.wb/2,-1]]){const ar=new THREE.Mesh(new THREE.TorusGeometry(P.r+0.06,0.045,6,16,Math.PI),dark);ar.position.set(x+(P.L-4.6)*0.05,P.r,z*(P.W/2+0.005));g.add(ar)}
  for(const sx of [1,-1]){const bu=new THREE.Mesh(new THREE.CapsuleGeometry(0.07,P.W-0.1,3,8),M_CHROME);bu.rotation.x=Math.PI/2;bu.position.set(sx*(hl+0.07),0.45,0);g.add(bu);
    const pl=bx(0.02,0.11,0.48,plate,sx*(hl+0.13),0.3,0);g.add(pl);g.add(bx(0.021,0.02,0.5,dark,sx*(hl+0.131),0.36,0))}
  g.add(bx(0.03,0.2,P.W*0.52,M_CHROME,hl+0.012,P.hood-0.21,0));for(let i=0;i<4;i++)g.add(bx(0.035,0.018,P.W*0.48,dark,hl+0.016,P.hood-0.28+i*0.045,0));
  for(const z of [-1,1]){const zz=z*(P.W/2+0.006);g.add(bx(P.L-0.7,0.035,0.012,M_CHROME,(hl-0.35-hl+0.35)/2,P.belt-0.17,zz));
    g.add(bx(0.012,P.belt-0.38,0.014,seam,P.ws-0.02,(P.belt+0.38)/2-0.04,zz));g.add(bx(0.012,P.belt-0.38,0.014,seam,bp,(P.belt+0.38)/2-0.04,zz));
    g.add(bx(0.12,0.025,0.03,M_CHROME,P.ws-0.32,P.belt-0.1,z*(P.W/2+0.015)));g.add(bx(0.12,0.025,0.03,M_CHROME,bp-0.3,P.belt-0.1,z*(P.W/2+0.015)));
    const mi=bx(0.08,0.1,0.14,dark,P.ws-0.05,P.belt+0.06,z*(P.W/2+0.08));g.add(mi);g.add(bx(0.005,0.08,0.11,M_CHROME,P.ws-0.095,P.belt+0.06,z*(P.W/2+0.08)))}
  const ex=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.25,8),dark);ex.rotation.z=Math.PI/2;ex.position.set(-hl-0.05,0.24,P.W*0.3);g.add(ex);
  g.userData.lights=[M_HEAD];return g}
// a 986-style roadster: smooth lofted body, open cockpit with two seats and roll hoops, teardrop headlights, ducktail, five-spoke alloys
function makeBoxsterMesh(col){const g=new THREE.Group();const body=mat(col,{roughness:0.24,metalness:0.08});body.userData.envK=0.9;const dark=mat(0x141416,{roughness:0.85}),trim=mat(0x1e1e20,{roughness:0.5}),leather=mat(0x2a2624,{roughness:0.7});
  // stations: x, bottom, top, half width
  const ST=[[2.18,0.32,0.47,0.5],[2.14,0.25,0.55,0.68],[2.05,0.21,0.62,0.78],[1.8,0.2,0.7,0.85],[1.5,0.2,0.74,0.88],[1.2,0.2,0.76,0.89],[0.9,0.2,0.78,0.88],[0.55,0.2,0.81,0.87],[0.0,0.2,0.83,0.86],[-0.5,0.2,0.84,0.87],[-1.0,0.2,0.87,0.89],[-1.3,0.2,0.91,0.9],[-1.7,0.21,0.92,0.88],[-1.95,0.24,0.9,0.84],[-2.1,0.29,0.86,0.75],[-2.17,0.36,0.8,0.6]];
  const NS=28,n=3.2,pos=[],idx=[];for(const [x,b,t,w] of ST){const yc=(b+t)/2,hy=(t-b)/2;for(let k=0;k<NS;k++){const a=k/NS*TAU,sa=Math.sin(a),ca=Math.cos(a);pos.push(x,yc+hy*Math.sign(sa)*Math.pow(Math.abs(sa),2/n),w*Math.sign(ca)*Math.pow(Math.abs(ca),2/n))}}
  for(let i=0;i+1<ST.length;i++)for(let k=0;k<NS;k++){const a=i*NS+k,b=i*NS+(k+1)%NS,c=a+NS,d=b+NS;idx.push(a,c,b,b,c,d)}
  for(const [e,sg] of [[0,1],[ST.length-1,-1]]){const ci=pos.length/3;const [x,b,t]=ST[e];pos.push(x+0.02*sg,(b+t)/2,0);for(let k=0;k<NS;k++){const a=e*NS+k,bb=e*NS+(k+1)%NS;if(sg>0)idx.push(ci,a,bb);else idx.push(ci,bb,a)}}
  const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));bg.setIndex(idx);bg.computeVertexNormals();const bm=new THREE.Mesh(bg,body);bm.castShadow=true;bm.receiveShadow=true;g.add(bm);
  // open cockpit: dark tub, two bucket seats, roll hoops, dash and wheel (left-hand drive)
  g.add(bx(1.05,0.03,1.42,dark,-0.45,0.84,0));g.add(bx(0.3,0.1,1.3,trim,0.02,0.86,0));
  for(const z of [-0.37,0.37]){g.add(bx(0.48,0.1,0.46,leather,-0.5,0.82,z));const bk=bx(0.1,0.46,0.44,leather,-0.82,1.02,z);bk.rotation.z=0.22;g.add(bk);g.add(bx(0.09,0.13,0.26,leather,-0.88,1.3,z));
    const hp=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.028,6,14,Math.PI),M_CHROME);hp.position.set(-1.04,0.88,z);hp.rotation.y=Math.PI/2;g.add(hp)}
  const sw=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.022,6,18),trim);sw.position.set(-0.12,1.02,-0.37);sw.rotation.set(0,Math.PI/2,0.45,'ZYX');g.add(sw);
  // raked windscreen with a black frame
  {const ws=bx(0.02,0.66,1.38,new THREE.MeshStandardMaterial({color:0x8a9aa4,transparent:true,opacity:0.32,roughness:0.04,metalness:0.2,depthWrite:false}),0.3,1.03,0);ws.userData.noShadow=true;ws.rotation.z=0.87;g.add(ws);const tb=bx(0.05,0.05,1.42,trim,0.05,1.29,0);g.add(tb);for(const z of [-0.7,0.7]){const pf=bx(0.04,0.68,0.04,trim,0.3,1.03,z);pf.rotation.z=0.87;g.add(pf)}}
  // teardrop headlights on the wing tops, indicators, intakes, tail strip, ducktail, twin centre exhaust
  for(const z of [-1,1]){const hl=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),mat(0xaebac4,{roughness:0.06,metalness:0.55,emissive:0x1a1c1e}));hl.scale.set(0.21,0.03,0.09);hl.position.set(1.74,0.66,z*0.6);hl.rotation.set(z*0.5,z*0.25,-0.12,'YXZ');g.add(hl);const hr=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),trim);hr.scale.set(0.225,0.026,0.102);hr.position.set(1.74,0.655,z*0.6);hr.rotation.copy(hl.rotation);g.add(hr);
    const ind=new THREE.Mesh(new THREE.SphereGeometry(1,10,6),mat(0xe8a030,{roughness:0.3}));ind.scale.set(0.12,0.04,0.08);ind.position.set(1.92,0.6,z*0.42);g.add(ind);
    g.add(bx(0.05,0.12,0.34,dark,2.12,0.34,z*0.42));g.add(bx(0.03,0.07,0.5,M_TAIL,-2.15,0.72,z*0.38));const si=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),dark);si.scale.set(0.3,0.1,0.02);si.position.set(-1.45,0.55,z*0.895);g.add(si)}
  g.add(bx(0.06,0.04,1.2,body,-2.06,0.93,0));g.add(bx(0.03,0.08,0.4,dark,-2.17,0.6,0));for(const z of [-0.06,0.06]){const ex=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.12,10),M_CHROME);ex.rotation.z=Math.PI/2;ex.position.set(-2.18,0.3,z);g.add(ex)}
  for(const z of [-1,1]){const mi=bx(0.1,0.07,0.14,body,0.42,0.88,z*0.92);g.add(mi);g.add(bx(0.012,0.012,0.6,M_CHROME,-0.3,0.66,z*0.875))}
  // wheel wells and five-spoke wheels
  const R=0.32,wg=new THREE.CylinderGeometry(R,R,0.22,20);wg.rotateX(Math.PI/2);const rim=new THREE.CylinderGeometry(R*0.68,R*0.68,0.23,18);rim.rotateX(Math.PI/2);g.userData.wheels=[];const alloy=mat(0xc8ccd0,{metalness:0.85,roughness:0.3});
  for(const [x,z] of [[1.2,1],[1.2,-1],[-1.2,1],[-1.2,-1]]){const hw=x>0?0.89:0.9;const well=new THREE.Mesh(new THREE.CircleGeometry(R+0.05,20),dark);well.position.set(x,R+0.02,z*(hw+0.004));well.rotation.y=z>0?0:Math.PI;g.add(well);
    const w=new THREE.Group();w.position.set(x,R,z*(hw-0.06));const t=new THREE.Mesh(wg,M_TIRE);t.castShadow=true;w.add(t);const rm=new THREE.Mesh(rim,dark);w.add(rm);
    for(let k=0;k<5;k++){const sp=bx(0.05,R*0.62,0.02,alloy,0,0,z*0.117);sp.geometry.translate(0,R*0.3,0);sp.rotation.z=k/5*TAU;w.add(sp)}const hub=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.02,10),alloy);hub.rotation.x=Math.PI/2;hub.position.z=z*0.118;w.add(hub);
    const lip=new THREE.Mesh(new THREE.TorusGeometry(R*0.66,0.012,4,24),alloy);lip.position.z=z*0.116;w.add(lip);g.add(w);g.userData.wheels.push(w)}
  g.traverse(o=>{if(o.isMesh&&!o.userData.noShadow)o.castShadow=true});g.userData.lights=[M_HEAD];return g}
function makeVespaMesh(col){const g=new THREE.Group();const fm=mat(col,{roughness:0.3,metalness:0.2});const R=0.2;
  for(const x of [0.52,-0.5]){const w=new THREE.Mesh(new THREE.TorusGeometry(R*0.8,R*0.24,8,18),M_TIRE);w.position.set(x,R,0);g.add(w);const hb=new THREE.Mesh(new THREE.CylinderGeometry(R*0.5,R*0.5,0.09,10),M_CHROME);hb.rotation.x=Math.PI/2;hb.position.set(x,R,0);g.add(hb)}
  const cowl=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),fm);cowl.scale.set(0.42,0.27,0.27);cowl.position.set(-0.42,0.46,0);cowl.castShadow=true;g.add(cowl);
  g.add(bx(0.62,0.06,0.34,M_BLACK,0.05,0.24,0));
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.24,0.62,14,1,true,-Math.PI/2,Math.PI),fm);sh.position.set(0.38,0.58,0);sh.rotation.y=Math.PI/2;sh.castShadow=true;g.add(sh);
  const fend=new THREE.Mesh(new THREE.SphereGeometry(1,12,8,0,Math.PI*2,0,Math.PI/2),fm);fend.scale.set(0.24,0.16,0.13);fend.position.set(0.52,0.34,0);g.add(fend);
  const col2=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.5,8),fm);col2.position.set(0.46,0.98,0);col2.rotation.z=-0.2;g.add(col2);
  g.add(bx(0.12,0.08,0.58,fm,0.5,1.22,0));const hl=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.05,12),M_CHROME);hl.rotation.z=Math.PI/2;hl.position.set(0.57,1.22,0);g.add(hl);
  g.add(bx(0.5,0.09,0.24,mat(0x3a2a22,{roughness:0.7}),-0.36,0.76,0));g.add(bx(0.18,0.05,0.26,M_CHROME,-0.7,0.72,0));return g}
function makeParkedBus(){const g=makeBusMesh();g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
// a 90s sport quad (two-stroke twin, twin chrome pipes); local +x is forward, wheels spin about local z
function makeQuadMesh(col){const g=new THREE.Group();const plast=mat(col,{roughness:0.35});plast.userData.envK=1.1;const wht=mat(0xf2f0ea,{roughness:0.4}),frame=mat(0x2a2a2c,{roughness:0.5,metalness:0.4}),alu=mat(0xb8bcc0,{roughness:0.35,metalness:0.8}),seatM=mat(0x161618,{roughness:0.75});
  const tube=(pts,r,m,seg)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])));const o=new THREE.Mesh(new THREE.TubeGeometry(c,seg||Math.max(4,pts.length*4),r,7,false),m);o.castShadow=true;g.add(o);return o};
  const ellM=(sx,sy,sz,m,x,y,z)=>{const e=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),m);e.scale.set(sx,sy,sz);e.position.set(x,y,z);e.castShadow=true;g.add(e);return e};
  const wheels=[];
  const tire=(x,z,R,W)=>{const w=new THREE.Group();const pr=[];const ri=R*0.52;pr.push(new THREE.Vector2(ri,-W/2));for(let i=0;i<=8;i++){const t=i/8;const a=-Math.PI/2+t*Math.PI;pr.push(new THREE.Vector2(R-W*0.22+Math.cos(a)*W*0.22,Math.sin(a)*W*0.5))}pr.push(new THREE.Vector2(ri,W/2));
    const lg=new THREE.LatheGeometry(pr,22);lg.rotateX(Math.PI/2);const tm=new THREE.Mesh(lg,M_TIRE);tm.castShadow=true;w.add(tm);
    for(let i=0;i<20;i++){const a=i/20*TAU;for(const s of [-1,1]){if((i+(s>0?1:0))%2)continue;const k=new THREE.Mesh(new THREE.BoxGeometry(0.055,0.035,W*0.36),M_TIRE);k.position.set(Math.cos(a)*(R+0.006),Math.sin(a)*(R+0.006),s*W*0.2);k.rotation.z=a-Math.PI/2;w.add(k)}}
    const rim=new THREE.Mesh(new THREE.CylinderGeometry(ri*1.02,ri*1.02,W*0.86,16),alu);rim.rotation.x=Math.PI/2;w.add(rim);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(ri*0.32,ri*0.32,W*0.9+0.02,10),frame);hub.rotation.x=Math.PI/2;hub.position.z=(z>0?1:-1)*0.01;w.add(hub);
    for(let i=0;i<5;i++){const a=i/5*TAU;const b=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.012,5),M_CHROME);b.rotation.x=Math.PI/2;b.position.set(Math.cos(a)*ri*0.6,Math.sin(a)*ri*0.6,(z>0?1:-1)*(W*0.45+0.004));w.add(b)}
    const m=mergeStatic(w);m.position.set(x,R,z);g.add(m);m.traverse(o=>{if(o.isMesh)o.castShadow=true});wheels.push(m);return m};
  const RF=0.265,RR=0.255,WF=0.18,WR=0.27,XF=0.64,XR=-0.63,ZF=0.43,ZR=0.44;
  for(const s of [-1,1]){tire(XF,s*ZF,RF,WF);tire(XR,s*ZR,RR,WR)}
  // frame, front A-arms, solid rear axle with swingarm
  tube([[0.78,0.42,0],[0.4,0.48,0],[0,0.4,0],[-0.45,0.48,0],[-0.85,0.58,0]],0.025,frame);
  tube([[0.35,0.48,0],[0.15,0.78,0],[-0.6,0.76,0]],0.022,frame);
  for(const s of [-1,1]){tube([[0.48,0.36,s*0.09],[XF,RF,s*(ZF-0.1)]],0.016,frame,4);tube([[0.78,0.4,s*0.09],[XF,RF+0.02,s*(ZF-0.1)]],0.016,frame,4);
    tube([[0.02,0.34,s*0.12],[XR,RR,s*0.14]],0.028,frame,4);
    // nerf bars and footpegs
    tube([[0.42,0.34,s*0.3],[0.25,0.3,s*0.46],[-0.3,0.3,s*0.46],[-0.42,0.36,s*0.34]],0.016,frame,10);g.add(bx(0.12,0.025,0.1,frame,0.0,0.32,s*0.3));
    // fenders: shallow arcs over each wheel with a flat flare
    for(const [x,R,W] of [[XF,RF,WF+0.1],[XR,RR,WR+0.08]]){const zc=s*(x>0?ZF:ZR);const cg=new THREE.CylinderGeometry(R+0.07,R+0.07,W,18,1,true,x>0?0.3:0.75,2.2);cg.rotateX(Math.PI/2);cg.rotateZ(Math.PI/2);const f=new THREE.Mesh(cg,mat(col,{roughness:0.35,side:THREE.DoubleSide}));f.position.set(x,R,zc);f.castShadow=true;g.add(f)}}
  // front plastics: a nose joining the fenders, headlights in the nose, black bumper
  {const sh=new THREE.Shape();sh.moveTo(1.0,0.5);sh.quadraticCurveTo(1.02,0.6,0.92,0.64);sh.lineTo(0.36,0.66);sh.lineTo(0.3,0.56);sh.lineTo(0.5,0.5);sh.closePath();const eg=new THREE.ExtrudeGeometry(sh,{depth:0.62,bevelEnabled:true,bevelThickness:0.03,bevelSize:0.03,bevelSegments:2,curveSegments:6});eg.translate(0,0,-0.31);const n=new THREE.Mesh(eg,plast);n.castShadow=true;g.add(n);
    for(const s of [-1,1]){const fl=bx(0.62,0.025,0.26,plast,0.62,0.6,s*0.43);fl.rotation.z=0.05;g.add(fl)}
    for(const s of [-1,1]){const hl=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.03,14),mat(0xfff6dc,{emissive:0x332a18,roughness:0.1}));hl.rotation.z=Math.PI/2;hl.position.set(1.0,0.56,s*0.13);g.add(hl);const rr=new THREE.Mesh(new THREE.TorusGeometry(0.058,0.008,6,16),M_CHROME);rr.rotation.y=Math.PI/2;rr.position.set(1.012,0.56,s*0.13);g.add(rr)}
    tube([[1.0,0.36,-0.22],[1.1,0.42,-0.18],[1.12,0.5,0],[1.1,0.42,0.18],[1.0,0.36,0.22]],0.018,M_BLACK,14);tube([[1.11,0.46,0],[0.92,0.4,0]],0.016,M_BLACK,3)}
  // tank with white side panels, seat, rear plastics and grab bar
  ellM(0.3,0.13,0.2,plast,0.16,0.8,0);for(const s of [-1,1]){const p=bx(0.36,0.14,0.02,wht,0.1,0.72,s*0.2);p.rotation.y=-s*0.08;g.add(p)}
  {const st=ellM(0.5,0.075,0.17,seatM,-0.3,0.85,0);g.add(bx(0.86,0.1,0.3,seatM,-0.3,0.8,0));void st}
  {const sh=new THREE.Shape();sh.moveTo(-0.15,0.62);sh.lineTo(-0.98,0.74);sh.quadraticCurveTo(-1.04,0.7,-1.0,0.62);sh.lineTo(-0.3,0.56);sh.closePath();const eg=new THREE.ExtrudeGeometry(sh,{depth:1.0,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.02,bevelSegments:2});eg.translate(0,0,-0.5);const r=new THREE.Mesh(eg,plast);r.castShadow=true;g.add(r)}
  g.add(bx(0.08,0.06,0.16,mat(0xb81812,{emissive:0x200000,roughness:0.3}),-1.0,0.66,0));
  tube([[-0.7,0.78,-0.3],[-0.98,0.8,-0.26],[-1.04,0.8,0],[-0.98,0.8,0.26],[-0.7,0.78,0.3]],0.014,M_CHROME,14);
  // engine: finned twin cylinders and crankcase
  g.add(bx(0.36,0.22,0.26,mat(0x6a6c70,{roughness:0.5,metalness:0.6}),0.0,0.42,0));
  for(const s of [-1,1]){const cy=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.06,0.2,10),mat(0x2a2a2c,{roughness:0.6,metalness:0.5}));cy.position.set(0.1,0.6,s*0.07);cy.rotation.z=-0.5;cy.castShadow=true;g.add(cy);for(let i=0;i<4;i++){const fin=new THREE.Mesh(new THREE.CylinderGeometry(0.085,0.085,0.008,10),alu);fin.position.set(0.1+Math.sin(0.5)*(i*0.04-0.06),0.6+Math.cos(0.5)*(i*0.04-0.06),s*0.07);fin.rotation.z=-0.5;g.add(fin)}}
  // the twin chrome expansion chambers, running back under the seat to black silencers
  for(const s of [-1,1]){tube([[0.2,0.62,s*0.07],[0.32,0.5,s*0.1],[0.2,0.36,s*0.16],[-0.1,0.4,s*0.2],[-0.45,0.58,s*0.21],[-0.66,0.66,s*0.2]],0.032,M_CHROME,30);
    const sil=new THREE.Mesh(new THREE.CylinderGeometry(0.036,0.04,0.3,10),M_BLACK);sil.rotation.z=Math.PI/2+0.12;sil.position.set(-0.82,0.68,s*0.2);sil.castShadow=true;g.add(sil)}
  // steering column and wide handlebar with grips, brake levers, a small number plate on the nose
  tube([[0.4,0.5,0],[0.36,0.84,0],[0.32,0.98,0]],0.02,frame,6);
  tube([[0.3,1.04,-0.37],[0.34,1.0,-0.2],[0.34,0.98,0],[0.34,1.0,0.2],[0.3,1.04,0.37]],0.012,M_CHROME,14);
  for(const s of [-1,1]){const gr=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.12,8),M_BLACK);gr.rotation.x=Math.PI/2;gr.position.set(0.3,1.04,s*0.38);g.add(gr);const lv=bx(0.12,0.01,0.012,M_BLACK,0.36,1.04,s*0.3);lv.rotation.y=s*0.3;g.add(lv)}
  g.add(bx(0.06,0.04,0.12,M_BLACK,0.34,1.02,0));
  {const np=bx(0.012,0.12,0.2,wht,0.36,0.78,0);g.add(np)}
  g.userData.wheels=wheels;return g}
function makeBikeMesh(type,col,model){if(type==='moped'&&/^Vespa/.test(model||''))return makeVespaMesh(col);const g=new THREE.Group();const fm=mat(col,{roughness:0.4,metalness:0.3});
  const tube=(x0,y0,x1,y1,r,m)=>{const L=Math.hypot(x1-x0,y1-y0);const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,6),m||fm);c.position.set((x0+x1)/2,(y0+y1)/2,0);c.rotation.z=Math.atan2(y1-y0,x1-x0)-Math.PI/2;c.castShadow=true;g.add(c)};
  if(type==='bike'){const R=0.34;for(const x of [0.53,-0.53]){const w=new THREE.Mesh(new THREE.TorusGeometry(R,0.022,6,24),M_TIRE);w.position.set(x,R,0);g.add(w)}
    tube(-0.53,R,-0.05,R+0.02,0.016);tube(-0.05,R+0.02,0.42,0.86,0.018);tube(-0.53,R,-0.12,0.86,0.014);tube(-0.12,0.86,0.42,0.86,0.018);tube(-0.05,R+0.02,-0.15,0.92,0.018);tube(0.42,0.86,0.53,R,0.016);tube(0.42,0.86,0.36,1.02,0.016,M_CHROME);
    g.add(bx(0.05,0.03,0.55,M_CHROME,0.36,1.03,0));g.add(bx(0.24,0.05,0.12,M_BLACK,-0.15,0.95,0));g.add(bx(0.45,0.03,0.16,M_CHROME,-0.42,0.75,0))}
  else if(type==='skate'){g.add(bx(0.8,0.03,0.21,mat(col,{roughness:0.7}),0,0.09,0));for(const x of [0.27,-0.27])for(const z of [0.08,-0.08]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.035,8),mat(0xe8e0c8));w.rotation.x=Math.PI/2;w.position.set(x,0.035,z);g.add(w)}}
  else{const R=type==='mc'?0.32:0.24;for(const x of [type==='mc'?0.72:0.55,type==='mc'?-0.72:-0.5]){const w=new THREE.Mesh(new THREE.TorusGeometry(R*0.82,R*0.2,8,20),M_TIRE);w.position.set(x,R,0);g.add(w);const hb=new THREE.Mesh(new THREE.CylinderGeometry(R*0.55,R*0.55,0.08,10),M_CHROME);hb.rotation.x=Math.PI/2;hb.position.set(x,R,0);g.add(hb)}
    if(type==='mc'){g.add(bx(0.5,0.25,0.3,fm,0.18,0.92,0));g.add(bx(0.5,0.35,0.28,M_CHROME,0.0,0.5,0));g.add(bx(0.6,0.1,0.3,M_BLACK,-0.32,0.88,0));tube(0.72,R,0.48,1.05,0.025,M_CHROME);g.add(bx(0.05,0.04,0.7,M_CHROME,0.48,1.08,0));g.add(bx(0.6,0.12,0.22,fm,-0.6,0.62,0))}
    else{g.add(bx(0.45,0.3,0.24,fm,-0.15,0.55,0));g.add(bx(0.5,0.08,0.24,M_BLACK,-0.2,0.75,0));tube(0.55,R,0.4,0.98,0.022,M_CHROME);g.add(bx(0.05,0.04,0.6,M_CHROME,0.4,1.0,0));g.add(bx(0.2,0.25,0.25,fm,0.38,0.75,0))}}
  return g}
function makeBoatMesh(col){const g=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(2.3,0);sh.quadraticCurveTo(1.4,0.85,0,0.9);sh.lineTo(-2.1,0.82);sh.lineTo(-2.1,-0.82);sh.lineTo(0,-0.9);sh.quadraticCurveTo(1.4,-0.85,2.3,0);
  const hull=new THREE.ExtrudeGeometry(sh,{depth:0.75,bevelEnabled:true,bevelThickness:0.06,bevelSize:0.06,bevelSegments:2,curveSegments:8});hull.rotateX(-Math.PI/2);hull.translate(0,-0.35,0);
  const hm=new THREE.Mesh(hull,mat(col,{roughness:0.35}));hm.castShadow=true;g.add(hm);
  const inner=new THREE.ExtrudeGeometry(sh,{depth:0.1,bevelEnabled:false,curveSegments:8});inner.rotateX(-Math.PI/2);inner.scale(0.86,1,0.82);inner.translate(-0.1,0.32,0);g.add(new THREE.Mesh(inner,mat(0x8a6a48,{roughness:0.8})));
  g.add(bx(0.5,0.35,1.3,mat(0xe8e6e0),0.6,0.55,0));const ws=bx(0.04,0.3,1.2,M_GLASS,0.82,0.85,0);ws.rotation.z=-0.4;g.add(ws);g.add(bx(0.3,0.8,0.3,M_BLACK,-2.2,0.25,0));g.add(bx(0.55,0.1,1.2,mat(0x2a4a6a),-1.2,0.5,0));return g}
// fast boats: a 90s speedboat, a jet ski, and the police's Stridsbåt 90
function hullGeo(pts,depth,bev){const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)sh.quadraticCurveTo(p[0],p[1],p[2],p[3]);else sh.lineTo(p[0],p[1])}
  const g=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:!!bev,bevelThickness:bev||0,bevelSize:bev||0,bevelSegments:2,curveSegments:10});g.rotateX(-Math.PI/2);return g}
function makeSpeedboatMesh(col){const g=new THREE.Group();const P=[[3.7,0],[2.2,1.15,0,1.18],[-3.2,1.12],[-3.2,-1.12],[0,-1.18],[2.2,-1.15,3.7,0]];
  const hull=hullGeo(P,0.95,0.06);hull.translate(0,-0.45,0);const hm=new THREE.Mesh(hull,mat(0xf4f2ec,{roughness:0.25}));hm.castShadow=true;g.add(hm);
  const band=hullGeo(P,0.14,0);band.scale(1.015,1,1.03);band.translate(0,0.12,0);g.add(new THREE.Mesh(band,mat(col,{roughness:0.3})));
  const deck=hullGeo(P,0.06,0);deck.scale(0.9,1,0.86);deck.translate(-0.15,0.5,0);g.add(new THREE.Mesh(deck,mat(0xe8e2d4,{roughness:0.6})));
  const cock=bx(2.4,0.08,1.7,mat(0x6a5a48,{roughness:0.8}),-1.4,0.54,0);g.add(cock);
  for(const z of [-0.45,0.45]){g.add(bx(0.6,0.35,0.6,mat(0xf0ece2,{roughness:0.6}),-0.9,0.75,z));g.add(bx(0.12,0.55,0.6,mat(0xf0ece2,{roughness:0.6}),-1.2,0.95,z))}
  g.add(bx(1.4,0.35,0.6,mat(0xf0ece2,{roughness:0.6}),-2.5,0.72,0));
  const ws=bx(0.05,0.45,1.8,M_GLASS,0.05,0.85,0);ws.rotation.z=-0.55;g.add(ws);g.add(bx(0.4,0.2,0.5,M_BLACK,-0.25,0.7,0.45));
  g.add(bx(0.55,0.9,0.5,M_BLACK,-3.35,0.2,0));g.add(bx(0.3,0.15,0.45,mat(col),-3.35,0.7,0));return g}
function makeJetskiMesh(col){const g=new THREE.Group();const P=[[1.45,0],[0.9,0.55,0,0.56],[-1.35,0.5],[-1.35,-0.5],[0,-0.56],[0.9,-0.55,1.45,0]];
  const hull=hullGeo(P,0.45,0.05);hull.translate(0,-0.25,0);g.add(new THREE.Mesh(hull,mat(0xf4f4f0,{roughness:0.3})));
  const top=hullGeo(P,0.12,0.04);top.scale(0.95,1,0.9);top.translate(0.02,0.22,0);g.add(new THREE.Mesh(top,mat(col,{roughness:0.3})));
  const hood=new THREE.Mesh(new THREE.SphereGeometry(0.5,14,8,0,TAU,0,Math.PI/2),mat(col,{roughness:0.3}));hood.scale.set(1.1,0.55,0.8);hood.position.set(0.55,0.32,0);g.add(hood);
  const seat=new THREE.Mesh(new THREE.CapsuleGeometry(0.2,0.9,4,10),mat(0x1a1a1c,{roughness:0.6}));seat.rotation.z=Math.PI/2;seat.position.set(-0.5,0.48,0);seat.scale.set(1,1,1.1);g.add(seat);
  const post=bx(0.08,0.4,0.1,M_BLACK,0.25,0.55,0);post.rotation.z=0.5;g.add(post);g.add(bx(0.08,0.06,0.75,M_BLACK,0.15,0.74,0));for(const z of [-0.38,0.38])g.add(bx(0.12,0.08,0.08,mat(0x2a2a2a),0.15,0.74,z));
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
function kbvTex(){const c=document.createElement('canvas');c.width=1024;c.height=118;const x=c.getContext('2d');x.fillStyle='#e9ebec';x.fillRect(0,0,1024,118);x.fillStyle='#16306e';x.font='bold 76px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('KUSTBEVAKNINGEN',512,62);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function kbvBandTex(){const c=document.createElement('canvas');c.width=1024;c.height=48;const x=c.getContext('2d');x.clearRect(0,0,1024,48);
  const band=(x0,w,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(x0,48);x.lineTo(x0+w,48);x.lineTo(x0+w+34,0);x.lineTo(x0+34,0);x.closePath();x.fill()};
  band(690,26,'#f2c400');band(722,70,'#16306e');band(798,14,'#f2c400');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function makeCB90Mesh(){const g=new THREE.Group();const grey=mat(0x5d646a,{roughness:0.55,metalness:0.2}),dk=mat(0x3a3f44,{roughness:0.6}),deckM=mat(0x4a4f52,{roughness:0.85});
  const P=[[8,0],[5.6,1.92],[-7.9,1.92],[-7.9,-1.92],[5.6,-1.92]];const hull=hullGeo(P,1.7,0.08);hull.translate(0,-0.8,0);const hm=new THREE.Mesh(hull,grey);hm.castShadow=true;g.add(hm);
  const deck=hullGeo(P,0.05,0);deck.scale(0.97,1,0.94);deck.translate(0,0.92,0);g.add(new THREE.Mesh(deck,deckM));
  g.add(bx(15.6,0.18,3.9,dk,-0.1,-0.05,0));
  // troop compartment forward, wheelhouse aft with the slanted windows
  g.add(bx(4.6,1.1,3.2,grey,2.2,1.45,0));const ramp=bx(0.12,1.0,2.4,dk,5.2,1.3,0);ramp.rotation.z=-0.35;g.add(ramp);
  g.add(bx(5.0,2.1,3.3,grey,-2.6,1.95,0));const win=bx(0.06,0.7,3.0,M_GLASS,0.0,2.45,0);win.rotation.z=-0.45;g.add(win);for(const z of [-1.67,1.67])g.add(bx(4.2,0.6,0.04,M_GLASS,-2.4,2.45,z));
  const pm=new THREE.MeshStandardMaterial({map:kbvTex(),roughness:0.5});for(const z of [-1.66,1.66]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(4.8,0.55),pm);pl.position.set(-2.6,1.4,z);pl.rotation.y=z>0?0:Math.PI;g.add(pl)}
  const bm=new THREE.MeshStandardMaterial({map:kbvBandTex(),roughness:0.5,transparent:true,alphaTest:0.4,side:THREE.DoubleSide});for(const z of [-1.93,1.93]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(9,0.8),bm);pl.position.set(0.5,0.4,z*1.045);g.add(pl)}
  g.add(bx(4.6,0.12,3.4,dk,-2.6,3.06,0));const mast=bx(0.15,2.2,0.15,dk,-3.4,4.2,0);g.add(mast);g.add(bx(0.12,0.12,1.6,dk,-3.4,4.6,0));
  const dome=new THREE.Mesh(new THREE.SphereGeometry(0.35,12,8),mat(0xe8e8e4));dome.position.set(-3.4,5.4,0);g.add(dome);
  const blue=new THREE.MeshStandardMaterial({color:0x2050ff,emissive:0x2050ff,emissiveIntensity:1.2,roughness:0.3});g.add(bx(0.3,0.18,1.4,blue,-1.0,3.2,0));
  for(const z of [-0.9,0.9])g.add(bx(0.6,0.9,0.7,dk,-7.6,0.2,z));g.add(bx(1.6,0.08,3.6,dk,-7.2,1.0,0));
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
function makeBusMesh(){const g=new THREE.Group();const red=mat(0xb8261e,{roughness:0.45,metalness:0.1});
  g.add(bx(11.8,2.3,2.5,red,0,1.75,0));g.add(bx(11.6,1.05,2.52,M_GLASS,0,2.2,0));g.add(bx(11.8,0.2,2.5,mat(0xe8e6de),0,2.98,0));g.add(bx(11.8,0.35,2.52,M_BLACK,0,0.72,0));
  g.add(bx(0.06,1.5,2.3,M_GLASS,5.92,2.1,0));const c=document.createElement('canvas');c.width=256;c.height=48;const x=c.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,256,48);x.fillStyle='#ffb400';x.font='bold 34px monospace';x.fillText('670 VAXHOLM',12,36);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const sm=new THREE.Mesh(new THREE.PlaneGeometry(2.1,0.36),new THREE.MeshBasicMaterial({map:t}));sm.position.set(5.96,2.72,0);sm.rotation.y=Math.PI/2;g.add(sm);
  const wg=new THREE.CylinderGeometry(0.5,0.5,0.32,16);wg.rotateX(Math.PI/2);for(const [px,pz] of [[3.9,1.1],[3.9,-1.1],[-2.3,1.1],[-2.3,-1.1]]){const w=new THREE.Mesh(wg,M_TIRE);w.position.set(px,0.5,pz);g.add(w)}
  for(const z of [-1,1])g.add(bx(0.05,0.18,0.35,M_HEAD,5.92,0.95,z*0.9));return g}
function makeFerryMesh(name){const g=new THREE.Group();const yel=mat(0xe8b818,{roughness:0.5});const L=44,W=13;
  g.add(bx(L,1.6,W,yel,0,0.2,0));g.add(bx(L-1,0.08,W-2,mat(0x3c3c3c,{roughness:0.9}),0,1.04,0));for(const z of [-1,1])g.add(bx(L-6,1.3,0.4,yel,0,1.65,z*(W/2-0.2)));
  g.add(bx(L,0.4,W+0.1,M_BLACK,0,-0.55,0));
  const wh=new THREE.Group();wh.add(bx(9,2.6,3.2,mat(0xf0eee6),0,4.2,0));wh.add(bx(9.1,0.9,3.3,M_GLASS,0,4.8,0));wh.add(bx(1.2,3.2,1.2,mat(0xf0eee6),0,2.3,0));wh.position.set(0,0,W/2-1.6);g.add(wh);
  for(const s of [-1,1]){const r=bx(3.5,0.15,W-3,mat(0x5a5a58,{roughness:0.8}),s*(L/2+1.4),0.75,0);r.rotation.z=s*0.18;g.add(r)}
  const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle='#e8b818';x.fillRect(0,0,512,64);x.fillStyle='#111';x.font='bold 44px sans-serif';x.fillText(name.toUpperCase(),16,48);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;for(const z of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(16,2),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));p.position.set(0,0.5,z*(W/2+0.06));g.add(p)}
  g.userData.L=L;g.userData.W=W;return g}
function makeWaxBoatMesh(){const g=new THREE.Group();const white=mat(0xf2f0ea,{roughness:0.4});const L=30,W=7;
  const sh=new THREE.Shape();sh.moveTo(L/2,0);sh.quadraticCurveTo(L/2-4,W/2,L/2-9,W/2);sh.lineTo(-L/2+1,W/2);sh.quadraticCurveTo(-L/2,W/2-1,-L/2,0);sh.quadraticCurveTo(-L/2,-W/2+1,-L/2+1,-W/2);sh.lineTo(L/2-9,-W/2);sh.quadraticCurveTo(L/2-4,-W/2,L/2,0);
  const hull=new THREE.ExtrudeGeometry(sh,{depth:2.6,bevelEnabled:false,curveSegments:10});hull.rotateX(-Math.PI/2);hull.translate(0,-1.2,0);const hm=new THREE.Mesh(hull,white);hm.castShadow=true;g.add(hm);
  g.add(bx(L-10,0.25,W+0.05,mat(0x1d3f7a),-1,0.9,0));g.add(bx(L-10,2.4,W-1.4,white,-2,2.6,0));g.add(bx(L-10.2,0.9,W-1.3,M_GLASS,-2,2.9,0));g.add(bx(7,2.2,W-2.4,white,2,4.9,0));g.add(bx(7.1,0.8,W-2.3,M_GLASS,2,5.2,0));
  const f=new THREE.Mesh(new THREE.CylinderGeometry(0.7,0.8,2.6,12),M_BLACK);f.position.set(-2,6.6,0);g.add(f);g.add(bx(1.6,0.3,1.6,mat(0xd8c040),-2,6.0,0));g.userData.L=L;g.userData.W=W;return g}

// --- Lasse "LazyBoy" B., 35: bald with a blond fringe of stubble at the back and sides, blond brows, blue jacket and jeans ---
const KB={skin:0xe2b496,blond:0xdcc27c,jacket:0x2c5aa0,shirt:0x6f9ad0,jeans:0x27385e,shoe:0xe8e6e0};
function makeKarl(){const g=new THREE.Group();const skin=mat(KB.skin,{roughness:0.7}),jk=mat(KB.jacket,{roughness:0.8}),jn=mat(KB.jeans,{roughness:0.85}),sh=mat(KB.shoe,{roughness:0.6}),bl=mat(KB.blond,{roughness:0.95});
  const cap=(r,l,m)=>{const c=new THREE.Mesh(new THREE.CapsuleGeometry(r,l,6,16),m);c.castShadow=true;return c};
  const torso=cap(0.17,0.38,jk);torso.scale.set(1,1,0.68);torso.position.y=1.24;g.add(torso);
  const collar=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.11,0.08,10),mat(KB.shirt));collar.position.y=1.52;g.add(collar);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.058,0.12,12),skin);neck.position.y=1.57;g.add(neck);
  const shirt=new THREE.Mesh(new THREE.CapsuleGeometry(0.1,0.3,4,12),mat(KB.shirt,{roughness:0.8}));shirt.scale.set(0.45,1,0.7);shirt.position.set(0.075,1.25,0);g.add(shirt);
  for(const z of [-1,1]){const lap=bx(0.02,0.22,0.05,jk,0.13,1.4,z*0.06);lap.rotation.x=z*0.35;g.add(lap);const shd=new THREE.Mesh(new THREE.SphereGeometry(0.075,12,10),jk);shd.position.set(0,1.45,z*0.19);shd.castShadow=true;g.add(shd);
    const pk=bx(0.015,0.07,0.1,mat(0x244c8a,{roughness:0.85}),0.105,1.08,z*0.09);g.add(pk)}
  const hem=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.175,0.06,16),jk);hem.scale.z=0.7;hem.position.y=1.0;g.add(hem);
  const pelvis=cap(0.11,0.12,jn);pelvis.rotation.x=Math.PI/2;pelvis.scale.set(1,1,0.85);pelvis.position.y=0.95;g.add(pelvis);
  const belt=new THREE.Mesh(new THREE.CylinderGeometry(0.165,0.165,0.035,16),mat(0x3a2618,{roughness:0.6}));belt.scale.z=0.72;belt.position.y=1.03;g.add(belt);g.add(bx(0.02,0.04,0.05,M_CHROME,0.12,1.03,0));
  const head=new THREE.Group();head.position.y=1.66;g.add(head);
  const sk=new THREE.Mesh(new THREE.SphereGeometry(0.112,18,14),skin);sk.scale.set(0.92,1.06,1);sk.castShadow=true;head.add(sk);
  const fr=new THREE.Mesh(new THREE.SphereGeometry(0.116,18,10,Math.PI*0.62,Math.PI*1.76,Math.PI*0.5,Math.PI*0.2),bl);fr.scale.set(0.93,1.06,1.01);head.add(fr);
  for(const z of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.026,8,6),skin);e.position.set(0,-0.01,z*0.105);e.scale.set(0.6,1,0.5);head.add(e);const br=bx(0.012,0.012,0.04,bl,0.1,0.035,z*0.035);br.castShadow=false;head.add(br);const ey=new THREE.Mesh(new THREE.SphereGeometry(0.011,6,4),mat(0x223040));ey.position.set(0.098,0.012,z*0.034);head.add(ey)}
  const mouth=bx(0.01,0.008,0.04,mat(0x8a4a40),0.106,-0.055,0);mouth.castShadow=false;head.add(mouth);const chin=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),skin);chin.position.set(0.05,-0.075,0);chin.scale.set(1,0.7,1.1);head.add(chin);const nose=new THREE.Mesh(new THREE.ConeGeometry(0.018,0.045,8),skin);nose.rotation.z=-Math.PI/2;nose.position.set(0.115,-0.01,0);head.add(nose);
  const legs=[],arms=[];for(const z of [-1,1]){const hip=new THREE.Group();hip.position.set(0,0.94,z*0.095);const th=cap(0.072,0.36,jn);th.position.y=-0.24;hip.add(th);const knee=new THREE.Group();knee.position.y=-0.46;hip.add(knee);const shin=cap(0.062,0.36,jn);shin.position.y=-0.22;knee.add(shin);const shoe=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),sh);shoe.scale.set(0.14,0.055,0.06);shoe.position.set(0.06,-0.435,0);shoe.castShadow=true;knee.add(shoe);const sole=bx(0.27,0.025,0.1,mat(0x2a2a2a),0.06,-0.475,0);knee.add(sole);const cuff=new THREE.Mesh(new THREE.CylinderGeometry(0.068,0.072,0.05,12),mat(0x203050));cuff.position.y=-0.4;knee.add(cuff);g.add(hip);legs.push({hip,knee});
    const sh2=new THREE.Group();sh2.position.set(0,1.43,z*0.215);const ua=cap(0.055,0.26,jk);ua.position.y=-0.17;sh2.add(ua);const el=new THREE.Group();el.position.y=-0.33;sh2.add(el);const fa=cap(0.048,0.22,jk);fa.position.y=-0.14;el.add(fa);const hand=new THREE.Mesh(new THREE.SphereGeometry(0.045,10,8),skin);hand.scale.set(0.8,1.15,0.55);hand.position.y=-0.31;el.add(hand);const th2=new THREE.Mesh(new THREE.CapsuleGeometry(0.013,0.03,3,6),skin);th2.position.set(0.03,-0.29,0);th2.rotation.z=0.6;el.add(th2);const sc=new THREE.Mesh(new THREE.CylinderGeometry(0.052,0.05,0.04,12),jk);sc.position.y=-0.26;el.add(sc);g.add(sh2);arms.push({sh:sh2,el})}
  g.userData={legs,arms,torso,head};return g}
function poseKarl(k,mode,ph,spd){const u=k.userData;const L=u.legs,A=u.arms;k.rotation.set(0,k.rotation.y,0);let bob=0;for(const a of A){a.sh.rotation.y=0;if(a.wr)a.wr.rotation.set(0,0,0)}for(const l of L)l.hip.rotation.x=0;
  if(mode==='walk'){// walk blends into a proper run: longer stride, high knee in the swing, bent elbows, forward lean and a flight bounce
    const amp=clamp(spd/2.5,0,1),run=clamp((spd-4.2)/4,0,1);const s=Math.sin(ph),c=Math.cos(ph);
    for(let i=0;i<2;i++){const sg=i?-1:1,si=s*sg,ci=c*sg;
      L[i].hip.rotation.z=(si*(0.5+0.32*run)+0.12*run)*amp;
      // knee: a little bend at contact, deep fold while the leg swings forward
      const swing=Math.max(0,ci);L[i].knee.rotation.z=-(0.08+0.22*run+swing*(0.75+1.25*run)+Math.max(0,-ci)*0.12)*amp;
      // arms: opposite the legs; running, the elbows hold near a right angle (a little more closed on the way forward),
      // the hands come up to the chest in front and back to the hip behind, and cross in a little towards the middle
      const sw=-si;A[i].sh.rotation.z=sw*(0.42+0.1*run)*amp+0.04*run;A[i].el.rotation.z=(0.18+0.25*amp)*(1-run)+(1.2+0.15*sw)*run;A[i].sh.rotation.x=(i?1:-1)*(0.08+0.06*run);A[i].sh.rotation.y=(i?-1:1)*0.3*run}
    u.torso.rotation.z=-(0.05+0.22*run)*amp;u.head.rotation.z=0.14*run;
    bob=(Math.abs(c)*0.04*(1-run)+Math.abs(s)*0.11*run)*amp}
  else if(mode==='jump'){for(let i=0;i<2;i++){L[i].hip.rotation.z=i?0.75:0.35;L[i].knee.rotation.z=i?-1.25:-0.7;A[i].sh.rotation.z=1.2;A[i].el.rotation.z=0.5;A[i].sh.rotation.x=i?0.4:-0.4}u.torso.rotation.z=-0.1;u.head.rotation.z=0.1}
  else if(mode==='swim'){k.rotation.z=-1.25;bob=-0.05;const s=Math.sin(ph);L[0].hip.rotation.z=s*0.35;L[1].hip.rotation.z=-s*0.35;L[0].knee.rotation.z=L[1].knee.rotation.z=-0.2;for(let i=0;i<2;i++){const a0=TAU-((ph+i*Math.PI)%TAU);A[i].sh.rotation.z=a0;A[i].sh.rotation.x=0;const sn=Math.sin(a0);A[i].el.rotation.z=0.2+(sn<0?-sn*0.7:sn*0.25)}u.head.rotation.z=1.0}
  else if(mode==='ride'||mode==='pedal'){const s=mode==='pedal'?ph:0;for(let i=0;i<2;i++){const p=s+i*Math.PI;L[i].hip.rotation.z=1.15+Math.sin(p)*0.35;L[i].knee.rotation.z=-1.3-Math.cos(p)*0.35;A[i].sh.rotation.z=0.9;A[i].el.rotation.z=0.4;A[i].sh.rotation.x=0}u.torso.rotation.z=-0.25;u.head.rotation.z=0.2}
  else if(mode==='skate'){L[0].hip.rotation.z=0.15;L[1].hip.rotation.z=-0.2+Math.max(0,Math.sin(ph))*0.5;L[0].knee.rotation.z=-0.25;L[1].knee.rotation.z=-0.3;A[0].sh.rotation.z=0.3;A[1].sh.rotation.z=-0.3;A[0].sh.rotation.x=-0.5;A[1].sh.rotation.x=0.5;u.torso.rotation.z=-0.1;u.head.rotation.z=0}
  else{for(let i=0;i<2;i++){L[i].hip.rotation.z=0;L[i].knee.rotation.z=0;A[i].sh.rotation.z=0;A[i].el.rotation.z=0.08;A[i].sh.rotation.x=i?0.06:-0.06}u.torso.rotation.z=0;u.head.rotation.z=0}return bob}
function makeSign(lines,bg,fg,w,h){const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const fs=Math.min(c.height/lines.length*0.75,90);x.font=`bold ${fs}px "Arial Black",Arial,sans-serif`;lines.forEach((l,i)=>x.fillText(l,128,c.height*(i+0.5)/lines.length,240));
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;const m=new THREE.MeshStandardMaterial({map:t,roughness:0.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0});SIGN_MATS.push(m);
  const g=new THREE.Group();const fr=bx(0.14,h+0.06,w+0.06,mat(0xd8d8d4),0,0,0);g.add(fr);for(const sd of [1,-1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.rotation.y=sd*Math.PI/2;p.position.x=sd*0.075;g.add(p)}return g}
const SIGN_MATS=[];
function makePylon(lines,bg,fg){const g=new THREE.Group();const p=bx(0.18,4.2,0.18,mat(0x666a6c,{metalness:0.5,roughness:0.4}),0,2.1,0);g.add(p);const s=makeSign(lines,bg,fg,2.6,1.3);s.position.set(0,4.6,0);s.castShadow=true;g.add(s);g.userData.sign=s;return g}

// ================= Lasse "LazyBoy" B.: the rigged 3D model (CC BY 4.0, see start page) =================
// The model is loaded from archie.glb. Its bones are driven by the same pose values as the
// simple stand-in body: the pose writes to proxy objects, applyArchie turns them into bone rotations.
function makeArchie(gl){const wrap=new THREE.Group(),inner=new THREE.Group();wrap.add(inner);const m=gl.scene;inner.add(m);const hair={long:[],bald:[],robe:[]};
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=false;o.frustumCulled=false;const mt=o.material;if(mt.transparent||mt.alphaMap||/Transparency/.test(mt.name)){mt.transparent=false;mt.alphaTest=0.35;mt.depthWrite=true;mt.side=THREE.DoubleSide}
    if(mt.map)mt.map.anisotropy=ANISO;mt.metalness=0;mt.roughness=Math.max(0.6,mt.roughness||0.6);ENV_MATS.push(mt);
    if(/Old_Long/.test(mt.name))hair.long.push(o);else if(/Bald/.test(mt.name))hair.bald.push(o);else if(/belt|robe/i.test(mt.name+o.name))hair.robe.push(o)}});
  inner.rotation.y=Math.PI/2;wrap.updateMatrixWorld(true);
  // measure in the rest pose and stand him on the ground, 1.82 m tall
  const B=new THREE.Box3();const v=new THREE.Vector3();m.traverse(o=>{if(o.isSkinnedMesh){const pa=o.geometry.attributes.position;for(let i=0;i<pa.count;i+=7){v.fromBufferAttribute(pa,i);o.applyBoneTransform(i,v);v.applyMatrix4(o.matrixWorld);B.expandByPoint(v)}}});
  const s=1.82/Math.max(0.1,B.max.y-B.min.y);inner.scale.setScalar(s);inner.position.y=-B.min.y*s;inner.position.x=-(B.min.x+B.max.x)/2*s;inner.position.z=-(B.min.z+B.max.z)/2*s;wrap.updateMatrixWorld(true);
  const bone=n=>{let f=null;m.traverse(o=>{if(!f&&o.isBone&&o.name.indexOf(n)===0)f=o});return f};
  const qRoot=new THREE.Quaternion();wrap.getWorldQuaternion(qRoot);const qRootI=qRoot.clone().invert();
  const rig=b=>{if(!b)return null;const pq=new THREE.Quaternion();b.parent.getWorldQuaternion(pq);pq.premultiply(qRootI);const pqi=pq.clone().invert();
    return {b,q0:b.quaternion.clone(),pq,pqi,ax:new THREE.Vector3(1,0,0).applyQuaternion(pqi),az:new THREE.Vector3(0,0,1).applyQuaternion(pqi)}};
  const wp=b=>{const p=new THREE.Vector3();b.getWorldPosition(p);return wrap.worldToLocal(p)};
  const side=n=>{const b=bone(n);return b?wp(b).z:0};
  const LR=side('CC_Base_L_Thigh')<side('CC_Base_R_Thigh')?['L','R']:['R','L'];
  const R={thigh:LR.map(s=>rig(bone(`CC_Base_${s}_Thigh`))),calf:LR.map(s=>rig(bone(`CC_Base_${s}_Calf`))),ua:LR.map(s=>rig(bone(`CC_Base_${s}_Upperarm`))),fa:LR.map(s=>rig(bone(`CC_Base_${s}_Forearm`))),spine:rig(bone('CC_Base_Spine02')),head:rig(bone('CC_Base_Head'))};
  // bring the arms down along the sides if the model rests in a T or A pose
  for(let i=0;i<2;i++){const ua=R.ua[i],fa=R.fa[i];if(!ua||!fa)continue;const d=wp(fa.b).sub(wp(ua.b)).normalize();const tgt=new THREE.Vector3(0,-0.97,Math.sign(d.z||1)*0.24).normalize();
    const qb=new THREE.Quaternion().setFromUnitVectors(d,tgt);const ql=ua.pqi.clone().multiply(qb).multiply(ua.pq);ua.q0.premultiply(ql);
    // the elbow's bend axis must follow the lowered upper arm, or the forearms swing out sideways when running
    ua.b.quaternion.copy(ua.q0);ua.b.updateMatrixWorld(true);R.fa[i]=rig(fa.b)}
  // upper arms: roll about their own length, so a bent forearm can come in across the body to the mouth
  for(let i=0;i<2;i++){const ua=R.ua[i],fa=R.fa[i];if(ua&&fa)ua.ay=wp(fa.b).sub(wp(ua.b)).normalize().applyQuaternion(ua.pqi)}
  // wrists: bend and roll the hand, the roll about the forearm's own axis
  R.hand=LR.map(s=>{const h=bone(`CC_Base_${s}_Hand`),fa=bone(`CC_Base_${s}_Forearm`);if(!h||!fa)return null;const r=rig(h);r.ay=wp(h).sub(wp(fa)).normalize().applyQuaternion(r.pqi);return r});
  // fingers: each joint curls about the axis across the finger, towards the palm, so the hands can close round what they hold
  R.fingers=LR.map(sd=>{const h=bone(`CC_Base_${sd}_Hand`),g=n=>bone(`CC_Base_${sd}_${n}`);const I1=g('Index1'),P1=g('Pinky1'),M1=g('Mid1');if(!h||!I1||!P1||!M1)return null;
    const along=wp(M1).sub(wp(h)).normalize(),across=wp(I1).sub(wp(P1)).normalize();const n=new THREE.Vector3().crossVectors(across,along);if(sd==='L')n.negate();n.normalize();const list=[];
    for(const f of ['Index','Mid','Ring','Pinky','Thumb'])for(let j=1;j<=3;j++){const b=g(f+j);if(!b)continue;const c=b.children.find(o=>o.isBone);const d=c?wp(c).sub(wp(b)).normalize():along.clone();
      const ax=new THREE.Vector3().crossVectors(d,n);if(ax.lengthSq()<1e-6)continue;ax.normalize();const r=rig(b);r.fx=ax.applyQuaternion(r.pqi);r.f=f;r.j=j;list.push(r)}return {list}});
  const P0=()=>new THREE.Object3D();const legs=[0,1].map(()=>({hip:P0(),knee:P0()})),arms=[0,1].map(()=>({sh:P0(),el:P0(),wr:P0()}));
  wrap.userData={legs,arms,torso:P0(),head:P0(),archie:R,hair};return wrap}
const _qa=new THREE.Quaternion(),_qb=new THREE.Quaternion(),_qc=new THREE.Quaternion();
function applyArchie(k){const u=k.userData,R=u.archie;if(!R)return;
  const set=(r,ox,oz)=>{if(!r)return;_qa.setFromAxisAngle(r.az,oz);_qb.setFromAxisAngle(r.ax,ox);r.b.quaternion.copy(r.q0).premultiply(_qb).premultiply(_qa)};
  for(let i=0;i<2;i++){set(R.thigh[i],u.legs[i].hip.rotation.x,u.legs[i].hip.rotation.z);set(R.calf[i],0,u.legs[i].knee.rotation.z);{const r=R.ua[i],sh=u.arms[i].sh;if(r){_qa.setFromAxisAngle(r.az,sh.rotation.z);_qb.setFromAxisAngle(r.ax,sh.rotation.x);_qc.setFromAxisAngle(r.ay||r.ax,r.ay?sh.rotation.y:0);r.b.quaternion.copy(r.q0).premultiply(_qc).premultiply(_qb).premultiply(_qa)}}set(R.fa[i],0,u.arms[i].el.rotation.z);const H=R.hand&&R.hand[i],w=u.arms[i].wr;if(H&&w){_qa.setFromAxisAngle(H.az,w.rotation.z);_qb.setFromAxisAngle(H.ax,w.rotation.x);_qc.setFromAxisAngle(H.ay,w.rotation.y);H.b.quaternion.copy(H.q0).premultiply(_qc).premultiply(_qb).premultiply(_qa)}}
  set(R.spine,0,u.torso.rotation.z);set(R.head,0,u.head.rotation.z);
  const gr=u.grip||[0.3,0.3];if(R.fingers)for(let i=0;i<2;i++){const F=R.fingers[i];if(!F)continue;const g=gr[i];for(const r of F.list){const amt=r.f==='Thumb'?(r.j===1?0.2:r.j===2?0.45:0.35)*g:(r.j===1?1.0:r.j===2?1.25:0.7)*g;_qa.setFromAxisAngle(r.fx,amt);r.b.quaternion.copy(r.q0).premultiply(_qa)}}}
function loadArchie(){(async()=>{try{const r=await fetch('archie.json');if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();
  // the binary buffer travels as base64 inside the JSON; rebuild a GLB in memory so nothing is fetched from data: or blob: addresses
  const b64=j.buffers[0].b64;delete j.buffers[0].b64;delete j.buffers[0].uri;const bs=atob(b64);const bin=new Uint8Array((bs.length+3)&~3);for(let i=0;i<bs.length;i++)bin[i]=bs.charCodeAt(i);
  let js=new TextEncoder().encode(JSON.stringify(j));const jl=(js.length+3)&~3;const jp=new Uint8Array(jl).fill(0x20);jp.set(js);
  const total=12+8+jl+8+bin.length;const glb=new ArrayBuffer(total);const dv=new DataView(glb);dv.setUint32(0,0x46546C67,true);dv.setUint32(4,2,true);dv.setUint32(8,total,true);
  dv.setUint32(12,jl,true);dv.setUint32(16,0x4E4F534A,true);new Uint8Array(glb,20,jl).set(jp);dv.setUint32(20+jl,bin.length,true);dv.setUint32(24+jl,0x004E4942,true);new Uint8Array(glb,28+jl,bin.length).set(bin);
  const base=location.href.replace(/[^/]*([?#].*)?$/,'');
  new GLTFLoader().parse(glb,base,gl=>{try{const a=makeArchie(gl);const old=karl;a.position.copy(old.position);a.rotation.copy(old.rotation);a.visible=old.visible;scene.remove(old);karl=a;scene.add(a);applyLook();console.log('archie ready')}catch(e){console.error('archie',e)}},e=>console.error('archie parse',e))}catch(e){console.error('archie load',e)}})()}
