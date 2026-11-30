// ================= v24b: Kodjupsbron, yacht, sailboats, hotel =================
// helper: a straight member (box section) from a to b, both [x,h,y] in world space
function memberAB(a,b,t1,t2,m,round){const A=new THREE.Vector3(a[0],a[1],a[2]),B=new THREE.Vector3(b[0],b[1],b[2]);const d=B.clone().sub(A);const L=d.length();if(L<1e-3)return null;
  const g=round?new THREE.CylinderGeometry(t1,t1,L,6,1):new THREE.BoxGeometry(t1,L,t2);const o=new THREE.Mesh(g,m);o.position.copy(A).add(B).multiplyScalar(0.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());o.castShadow=true;return o}

// The road 274 bridge over Kodjupet, traced from Google Earth: a level deck about six metres over the water,
// two pale steel arch ribs braced together over the road with vertical hangers, and at each end a pair of
// tall masts whose stays fan out to the deck on both sides. The cycle bridge runs beside it on its own girder.
function makeKodjupet(){const br=BRIDGES.find(b=>b.style==='kodjupet');if(!br)return null;const g=new THREE.Group();
  const steel=mat(0xd9dcd8,{roughness:0.45,metalness:0.35}),cable=mat(0x7d8286,{roughness:0.35,metalness:0.7}),gird=mat(0x66717a,{roughness:0.6,metalness:0.3}),conc=mat(0xa29f97,{roughness:0.95});
  const p=br.pts||br.rd.pts,E=br.E||0,s0=E,s1=br.L-E;const A=ptAlong(p,br.cum,s0),B=ptAlong(p,br.cum,s1);const ux=(B[0]-A[0])/(s1-s0),uy=(B[1]-A[1])/(s1-s0);const nx=-uy,ny=ux;
  const h=deckH(br,(s0+s1)/2);const w=br.rd.hw+0.7;const at=(s,v,z)=>[A[0]+ux*(s-s0)+nx*v,z,A[1]+uy*(s-s0)+ny*v];
  const span=s1-s0,rot=-Math.atan2(uy,ux);
  // box girder under the deck, the full length between the abutments
  {const o=new THREE.Mesh(new THREE.BoxGeometry(span+4,1.3,2*w-1.2),gird);const c=at((s0+s1)/2,0,h-1.6);o.position.set(c[0],c[1],c[2]);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;g.add(o)}
  const mA=s0+3,mB=s1-3,MH=14.2,rib=w+0.45,mv=w+0.75;
  // the two masts at each end, standing on concrete footings on the shore
  for(const sm of [mA,mB])for(const sg of [1,-1]){const q=at(sm,sg*mv,0);const gr=groundAt(q[0],q[2]);
    g.add(memberAB([q[0],Math.min(gr,h-2.3)-0.5,q[2]],[q[0],h-2.2,q[2]],1.4,1.4,conc));
    g.add(memberAB([q[0],h-2.2,q[2]],[q[0],h+MH,q[2]],0.62,0.62,steel));
    const cap=bx(0.8,0.25,0.8,steel,q[0],h+MH+0.1,q[2]);cap.rotation.y=rot;g.add(cap)}
  // arch ribs: springing just inside the masts, about thirteen metres high at the crown
  const aA=mA+2.5,aB=mB-2.5,RISE=13.0,NS=28;const archY=t=>h-0.4+RISE*(1-(2*t-1)**2);
  for(const sg of [1,-1]){let prev=null;for(let i=0;i<=NS;i++){const t=i/NS;const q=at(lerp(aA,aB,t),sg*rib,archY(t));if(prev)g.add(memberAB(prev,q,0.62,0.78,steel));prev=q}}
  // bracing between the ribs where they clear the traffic
  for(let i=4;i<=NS-4;i+=2){const t=i/NS,t2=(i+2)/NS;if(archY(t)<h+7.5)continue;const a1=at(lerp(aA,aB,t),rib,archY(t)),b1=at(lerp(aA,aB,t),-rib,archY(t));g.add(memberAB(a1,b1,0.32,0.32,steel));
    if(i+2<=NS-4&&archY(t2)>=h+7.5){const a2=at(lerp(aA,aB,t2),rib,archY(t2)),b2=at(lerp(aA,aB,t2),-rib,archY(t2));g.add(memberAB(a1,b2,0.14,0,steel,true));g.add(memberAB(b1,a2,0.14,0,steel,true))}}
  // vertical hangers every five metres or so
  const nh=Math.round((aB-aA)/5);for(let i=1;i<nh;i++){const t=i/nh;for(const sg of [1,-1]){const top=at(lerp(aA,aB,t),sg*rib,archY(t)-0.3),bot=at(lerp(aA,aB,t),sg*rib,h+0.05);g.add(memberAB(bot,top,0.055,0,cable,true))}}
  // stays from the mast tops: three fanning in over the deck, one back-stay out to an anchor block on the shore
  for(const [sm,dir] of [[mA,1],[mB,-1]])for(const sg of [1,-1]){const top=at(sm,sg*mv,h+MH-0.4);
    for(const d of [9,17,25]){const q=at(sm+dir*d,sg*rib,h+0.1);g.add(memberAB(top,q,0.05,0,cable,true))}
    const sb=sm-dir*20;const q0=at(sb,sg*mv,0);const gz=Math.max(groundAt(q0[0],q0[2]),deckH(br,Math.max(0.1,Math.min(br.L-0.1,sb)))-0.15);const an=at(sb,sg*mv,gz+0.3);
    g.add(memberAB(top,an,0.06,0,cable,true));const blk=bx(1.2,0.8,1.2,conc,an[0],gz,an[2]);blk.rotation.y=rot;g.add(blk)}
  return g}
{const _acp=addCustomPlaces;addCustomPlaces=function(){_acp();try{const k=makeKodjupet();if(k)scene.add(mergeStatic(k))}catch(e){console.error('kodjupet',e)}}}

// ================= the Porsche Boxster, rebuilt =================
// 986 roadster proportions (4.32 m long, 1.78 m wide, 2.42 m wheelbase): fender humps over a low bonnet, teardrop headlights,
// a raked screen, open cockpit with roll hoops, side intakes ahead of the rear wheels, a long rear deck with a lip and a centre exhaust
function makeBoxsterMesh(col){const g=new THREE.Group(),st=new THREE.Group();g.add(st);
  const paint=vmat('bxPaint:'+col,()=>{const m=new THREE.MeshPhysicalMaterial({color:col,roughness:0.3,metalness:0.15,clearcoat:0.9,clearcoatRoughness:0.08});m.userData.envK=1.1;return m});
  const blk=VM.blackP(),und=VM.under(),chr=VM.chrome(),alu=VM.alu(),glass=VM.glass();const leather=vmat('bxLeather',()=>new THREE.MeshStandardMaterial({color:0x222224,roughness:0.6}));
  const hl=2.16,R=0.33,xF=1.2,xR=-1.215,Ra=R+0.05;
  const key=(K,x)=>{if(x<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(x<=K[i][0]){const t=(x-K[i-1][0])/(K[i][0]-K[i-1][0]);const s=t*t*(3-2*t);return lerp(K[i-1][1],K[i][1],s)}return K[K.length-1][1]};
  const SH=[[-2.16,0.6],[-2.11,0.78],[-1.96,0.87],[-1.5,0.915],[-1.15,0.925],[-0.82,0.9],[-0.3,0.872],[0.3,0.852],[0.55,0.835],[0.9,0.8],[1.25,0.792],[1.6,0.765],[1.95,0.68],[2.1,0.58],[2.16,0.5]];
  const CF=[[0.5,0.83],[1.0,0.755],[1.5,0.705],[1.9,0.625],[2.1,0.545],[2.16,0.5]],CR=[[-2.16,0.6],[-2.09,0.8],[-1.95,0.895],[-1.6,0.915],[-1.2,0.925],[-0.82,0.93]];
  const W=x=>{let w=0.842+0.03*Math.exp(-(((x-1.25)/0.55)**2))+0.048*Math.exp(-(((x+1.2)/0.6)**2));if(x>1.55)w*=Math.sqrt(Math.max(0.05,1-((x-1.55)/0.64)**2*0.62));if(x<-1.72)w*=Math.sqrt(Math.max(0.05,1-((-1.72-x)/0.46)**2*0.38));return w};
  const B=x=>{let b=0.17;if(x>1.7)b+=(x-1.7)*0.3;if(x<-1.75)b+=(-1.75-x)*0.35;for(const xa of [xF,xR]){const d=x-xa;if(Math.abs(d)<Ra)b=Math.max(b,R+Math.sqrt(Ra*Ra-d*d)*0.98)}return b};
  const S=x=>key(SH,x),C=x=>x>0?key(CF,x):key(CR,x);
  const cpF=0.5,cpR=-0.82;// the cockpit opening
  const xs=[];for(let i=0;i<=120;i++){const t=i/120;xs.push(-hl+2*hl*(t-0.01*Math.sin(t*TAU)))}
  const sideRow=(x,sg)=>{const b=B(x),s=S(x),w=W(x),hgt=s-b;const T=[0,0.06,0.2,0.5,0.84,0.96,1],Z=[-0.1,-0.025,0,0.012,0,-0.035,-0.08];return T.map((t,i)=>[sg*(w+Z[i]),b+hgt*t])};
  for(const sg of [1,-1])st.add(new THREE.Mesh(vgeo('bxSide'+sg,()=>loftGeo(xs.map(x=>({x,pts:sideRow(x,sg)})),{out:p=>[0,0,sg]})),paint));
  // bonnet and rear deck: humped over the fenders, lower down the middle at the front
  const topRow=x=>{const s=S(x),c=C(x),w=W(x)-0.08;const r=[];for(let i=0;i<=16;i++){const u=1-i/8;const au=Math.abs(u);r.push([u*w,s+(c-s)*(1-Math.pow(au,2.4))+0.014*(1-au*au)])}return r};
  st.add(new THREE.Mesh(vgeo('bxBonnet',()=>loftGeo(xs.filter(x=>x>=cpF).map(x=>({x,pts:topRow(x)})),{out:()=>[0,1,0]})),paint));
  st.add(new THREE.Mesh(vgeo('bxDeck',()=>loftGeo(xs.filter(x=>x<=cpR).map(x=>({x,pts:topRow(x)})),{out:()=>[0,1,0]})),paint));
  // cockpit: inner rim and side panels, a floor, bulkheads at both ends
  const cxs=xs.filter(x=>x>cpR&&x<cpF);cxs.unshift(cpR);cxs.push(cpF);
  for(const sg of [1,-1]){st.add(new THREE.Mesh(vgeo('bxRim'+sg,()=>loftGeo(cxs.map(x=>{const s=S(x),w=W(x);return {x,pts:[[sg*(w-0.08),s],[sg*(w-0.15),s+0.004],[sg*(w-0.19),s-0.05],[sg*(w-0.2),0.36]]}}),{out:p=>[0,0.4,-sg]})),leather))}
  st.add(rbox(cpF-cpR,0.04,1.4,0.01,und,(cpF+cpR)/2,0.34,0));
  for(const [x,dir] of [[cpF,-1],[cpR,1]]){const pts=[];const w=W(x)-0.08,c=C(x),s=S(x);for(let i=0;i<=16;i++){const u=1-i/8,au=Math.abs(u);pts.push([u*w,s+(c-s)*(1-Math.pow(au,2.4))])}pts.push([-w,0.34],[w,0.34]);st.add(new THREE.Mesh(polyGeo(pts,x,[dir,0,0]),x>0?blk:leather))}
  // nose and tail caps, underbody
  for(const [x,dir] of [[hl,1],[-hl,-1]]){const pts=sideRow(x,1).concat(topRow(x).slice(1,-1).map(p=>p),sideRow(x,-1).reverse());st.add(new THREE.Mesh(polyGeo(pts,x+dir*0.002,[dir,0,0]),paint))}
  st.add(new THREE.Mesh(vgeo('bxUnder',()=>loftGeo(xs.map(x=>{const w=W(x)-0.1,b=B(x);return {x,pts:[[-w,b],[w,b]]}}),{out:()=>[0,-1,0]})),und));
  // wheel-well liners
  for(const xa of [xF,xR])for(const sg of [1,-1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(Ra,Ra,0.36,18,1,true,-Math.PI/2,Math.PI),und);l.rotation.x=Math.PI/2;l.position.set(xa,R,sg*(W(xa)-0.2));l.material.side=THREE.DoubleSide;st.add(l)}
  // windscreen: black frame round a raked, slightly curved glass
  const wsB=0.57,wsT=0.02,yB=0.84,yT=1.2;const wsRows=[0,1].map(j=>{const x=lerp(wsB,wsT,j),y=lerp(yB,yT,j),hw=lerp(0.74,0.63,j);const pts=[];for(let i=0;i<=10;i++){const u=-1+i/5;pts.push([u*hw,y+0.02*(1-u*u),x-0.06*(1-u*u)])}return {x,pts}});
  st.add(new THREE.Mesh(vgeo('bxWs',()=>loftGeo(wsRows,{})),glass));
  st.add(vtube(wsRows[1].pts.map(p=>[p[2],p[1],p[0]]),0.025,blk,24));for(const sg of [1,-1])st.add(vtube([[wsB,yB,sg*0.75],[wsT,yT,sg*0.64]],0.028,blk,4));
  // roll hoops with a wind deflector between them, seats, dash, steering wheel on the left
  for(const z of [-0.36,0.36]){const pts=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI;pts.push([-0.86,0.9+0.24*Math.sin(a),z+0.2*Math.cos(a)])}st.add(vtube(pts,0.024,alu,20))}
  st.add(rbox(0.02,0.18,0.5,0.01,vmat('bxMesh',()=>new THREE.MeshStandardMaterial({color:0x111214,roughness:0.6,transparent:true,opacity:0.75})),-0.85,1.0,0));
  g.userData.seat=[-0.42,0.52,-0.36];g.userData.swheel=[0.12,0.84];for(const z of [-0.36,0.36]){st.add(rbox(0.48,0.12,0.46,0.05,leather,-0.42,0.46,z));const bk=rbox(0.12,0.56,0.46,0.05,leather,-0.68,0.78,z);bk.rotation.z=0.22;st.add(bk);st.add(rbox(0.08,0.16,0.24,0.04,leather,-0.76,1.12,z))}
  st.add(rbox(0.3,0.14,1.4,0.05,blk,0.42,0.78,0));st.add(rbox(0.12,0.1,0.38,0.04,blk,0.32,0.86,-0.36));
  {const sw=new THREE.Mesh(new THREE.TorusGeometry(0.18,0.018,6,24),blk);sw.position.set(0.12,0.84,-0.36);sw.rotation.set(0,Math.PI/2,0.5,'ZYX');st.add(sw);E2(st,0.05,0.05,0.03,blk,0.12,0.84,-0.36,10)}
  // teardrop headlights sloping back along the fenders, with the amber indicator under the lens
  for(const sg of [1,-1]){const hd=new THREE.Mesh(new THREE.SphereGeometry(1,22,12),M_HEAD);hd.scale.set(0.18,0.05,0.12);hd.position.set(1.93,0.66,sg*0.6);hd.rotation.set(0,sg*0.25,-0.42);st.add(hd);
    const ind=new THREE.Mesh(new THREE.SphereGeometry(1,14,8),VM.amber());ind.scale.set(0.06,0.03,0.08);ind.position.set(2.02,0.6,sg*0.55);ind.rotation.z=-0.5;st.add(ind)}
  // front: three intakes and a plate; rear: light band, plate, lip spoiler, centre exhaust
  for(const z of [-0.55,0,0.55])st.add(rbox(0.06,0.1,z?0.3:0.48,0.03,blk,hl-0.02,0.35,z));
  st.add(vplane(0.52,0.11,plateMat(plateText(986)),hl+0.012,0.47,0,Math.PI/2));
  for(const sg of [1,-1]){st.add(rbox(0.06,0.09,0.36,0.03,M_TAIL,-hl+0.03,0.76,sg*0.5));st.add(rbox(0.06,0.04,0.36,0.015,VM.amber(),-hl+0.035,0.7,sg*0.5))}
  st.add(rbox(0.04,0.05,0.62,0.015,blk,-hl+0.02,0.74,0));st.add(vplane(0.52,0.11,plateMat(plateText(986)),-hl-0.012,0.5,0,-Math.PI/2));
  st.add(rbox(0.18,0.035,1.1,0.015,paint,-1.98,0.915,0));
  {const ex=vcyl(0.055,0.055,0.14,chr,14);ex.rotation.z=Math.PI/2;ex.scale.set(1,1,1.6);ex.position.set(-hl-0.02,0.29,0);st.add(ex);const ei=vcyl(0.04,0.04,0.02,blk,12);ei.rotation.z=Math.PI/2;ei.position.set(-hl-0.09,0.29,0);ei.scale.set(1,1,1.6);st.add(ei)}
  // side intakes ahead of the rear wheels, door handles, mirrors
  for(const sg of [1,-1]){const x0=-0.9;let zs=W(x0);{st.updateMatrixWorld(true);const rc=new THREE.Raycaster(new THREE.Vector3(x0,0.6,sg*3),new THREE.Vector3(0,0,-sg),0,3);const hit=rc.intersectObjects(st.children,false).find(h=>h.object.material===paint);if(hit)zs=Math.abs(hit.point.z)}
    for(const [sc,dz,mt] of [[1,0.004,blk],[0.82,0.007,VM.under()]]){const si=new THREE.Mesh(new THREE.CircleGeometry(1,20),mt);si.scale.set(0.17*sc,0.055*sc,1);si.position.set(x0,0.6,sg*(zs+dz));si.rotation.set(0,sg>0?0:Math.PI,-0.12*sg);st.add(si)}
    st.add(rbox(0.14,0.02,0.02,0.008,blk,-0.55,0.8,sg*(W(-0.55)+0.004)));
    const mx=0.42,mw=W(mx);st.add(rbox(0.08,0.04,0.12,0.015,blk,mx,0.88,sg*(mw+0.02)));st.add(rbox(0.12,0.08,0.14,0.035,paint,mx-0.02,0.94,sg*(mw+0.1)));const mg=vplane(0.1,0.06,VM.mirror(),mx-0.081,0.94,sg*(mw+0.1),-Math.PI/2);st.add(mg)}
  // wheels: 17-inch five-spoke alloys, the front pair on steering pivots
  g.userData.wheels=[];g.userData.steer=[];for(const [x,z] of [[xF,1],[xF,-1],[xR,1],[xR,-1]]){const w=makeCarWheel(R,'alloy5',z);const pv=new THREE.Group();pv.position.set(x,R,z*(W(x)-0.115));pv.add(w);g.add(pv);g.userData.wheels.push(w);if(x>0)g.userData.steer.push(pv);w.traverse(o=>{if(o.isMesh)o.castShadow=true})}
  st.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});const m=mergeStatic(st);g.remove(st);g.add(m);g.userData.lights=[M_HEAD];return g}

// ================= sailboats and the motor yacht =================
SPEC2.sail0={max:7.6,top:7.0,acc:1.4,brk:1.3,turn:0.8,r:1.5};SPEC2.sail1={max:8.8,top:8.1,acc:1.25,brk:1.15,turn:0.7,r:1.9};SPEC2.sail2={max:10.2,top:9.4,acc:1.1,brk:1.0,turn:0.6,r:2.5};
SPEC2.yacht={max:17.6,top:16.7,acc:3.0,brk:2.2,turn:0.55,r:3.6};
VNAME2.sail=['Segelbåt','Sailboat'];VNAME2.yacht=['Motoryacht','Motor yacht'];
const SAIL_SZ=[{L:6.2,B:2.2,fb:0.62,hd:0.36,dr:1.1,MH:8.2,ch:0.42,cap:0.26,models:['Nordisk Folkbåt','IF-båt','Maxi 68','Albin Express']},
  {L:8.6,B:2.85,fb:0.8,hd:0.48,dr:1.45,MH:11.4,ch:0.55,cap:0.32,models:['Albin Vega 27','Maxi 84','Allegro 27','Hallberg-Rassy 29']},
  {L:11.8,B:3.75,fb:1.04,hd:0.66,dr:1.9,MH:15.6,ch:0.7,cap:0.4,models:['Hallberg-Rassy 38','Najad 373','Malö 38','Arcona 40']}];
function sailKind(v,size,r){const Z=SAIL_SZ[size];v.kind2='sail';v.size=size;v.spec=SPEC2['sail'+size];v.model=pick(Z.models,r);v.col=pick([0xf4f2ec,0xf0ece2,0x1d2c4e,0xf4f2ec,0x6a1e1a,0x2e4a3a],r);
  v.max=9999;v.fuel=9999;v.wb=[3.4,4.4,5.8][size];const x0=-Z.L*0.48;v.helm={back:-(x0+Z.L*0.13),y:Z.fb*0.45+0.4-0.78};return v}
function yachtKind(v,r){v.kind2='yacht';v.spec=SPEC2.yacht;v.model=pick(['Princess 45','Fairline Phantom 41','Storebro Royal Cruiser 420','Nimbus 4002'],r);v.col=pick([0x1d2c4e,0x22252a,0x5a1a1a],r);v.max=900;v.fuel=600;v.wb=7;v.helm={back:0.55,y:3.11,side:0.45};return v}
{const _vm=vehMesh;vehMesh=function(v){if(v.kind2==='sail')return makeSailboatMesh(v.size,v.col);if(v.kind2==='yacht')return makeYachtMesh(v.col);return _vm(v)}}

// a sail with some belly: A tack, B head, C clew; dir is the side it fills towards
function sailGeo(A,B,C,camber,dir){const N=10,pos=[],idx=[],id=(i,j)=>i*(N+1)-((i*(i-1))>>1)+j;
  for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++){const u=i/N,w=j/N;const s=N-i>0?j/(N-i):0;const b=camber*Math.sin(Math.PI*s)*(1-u)*(1-0.4*w);
    pos.push(A[0]+(B[0]-A[0])*u+(C[0]-A[0])*w+dir[0]*b,A[1]+(B[1]-A[1])*u+(C[1]-A[1])*w+dir[1]*b,A[2]+(B[2]-A[2])*u+(C[2]-A[2])*w+dir[2]*b)}
  for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){idx.push(id(i,j),id(i,j+1),id(i+1,j));if(j<N-i-1)idx.push(id(i,j+1),id(i+1,j+1),id(i+1,j))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}

// a 90s cruising sloop in three sizes: lofted hull with a boot stripe, cockpit aft, coachroof with windows, fin keel and spade rudder,
// mast with spreaders and standing rigging, pulpit, pushpit and lifelines; the sails are up only while someone sails her
function makeSailboatMesh(size,col){const Z=SAIL_SZ[size],L=Z.L,B=Z.B/2,fb=Z.fb,hd=Z.hd;const g=new THREE.Group(),st=new THREE.Group();g.add(st);const hc=hexc(col);
  const dark=((col>>16)&255)+((col>>8)&255)+(col&255)<300;
  const hullM=vmat('hullSail'+size+':'+col,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.3,map:bandTex('sl'+size+col,-hd-0.1,fb*1.3,hc,[[-hd-0.1,-0.02,'#28324a'],[-0.02,0.07,dark?'#f2f0ea':'#1d2c4e'],[fb*0.86,fb*0.9,dark?'#f2f0ea':'#1d2c4e']])});m.userData.envK=1.1;return m});
  const x0=-L*0.48,x1=L*0.52;const H={key:'hullSail'+size,open:true,x0,x1,B,y0:-hd-0.1,y1:fb*1.3,floorY:fb*0.45,xfd:x0+L*0.27,cap:Z.cap,crown:0.06,hullM,floorM:BM.teak(),N:34,
    sec:t=>{const gw=B*(t<0.42?0.8+0.2*Math.sin(t/0.42*Math.PI/2):Math.sqrt(Math.max(0,1-Math.pow((t-0.42)/0.58,2.1))));const gy=fb*(1+0.22*Math.pow(Math.max(0,t-0.45)/0.55,2)+0.05*Math.pow(Math.max(0,0.2-t)/0.2,2));
      const k=-hd+hd*1.25*Math.pow(Math.max(0,t-0.55)/0.45,2)+hd*0.75*Math.pow(Math.max(0,0.22-t)/0.22,2);const cw=gw*0.72;return {k,cw,cy:k+(gy-k)*0.42,gw,gy,fl:0.015}}};
  const hb=buildHull(st,H);const S=hb.S;const gel=BM.gel(),blk=VM.blackP(),alu=VM.alu(),chr=VM.chrome();const fy=H.floorY;
  // coachroof with a dark window band and a hatch
  const xc0=H.xfd,xc1=H.xfd+L*0.36;const cw=x=>{const t=(x-xc0)/(xc1-xc0);return (S(x).gw-Z.cap-0.03)*(1-0.22*t*t)},chh=x=>{const t=(x-xc0)/(xc1-xc0);return Z.ch*(1-0.35*Math.pow(Math.max(0,t-0.55)/0.45,1.5))};
  const cxs=[];for(let i=0;i<=16;i++)cxs.push(xc0+(xc1-xc0)*i/16);
  const cabSec=x=>{const w=cw(x),y=S(x).gy+0.02,h=chh(x);return [[-w,y-0.03],[-w*0.94,y+h],[-w*0.6,y+h+0.04],[w*0.6,y+h+0.04],[w*0.94,y+h],[w,y-0.03]]};
  st.add(new THREE.Mesh(vgeo('cab'+size,()=>loftGeo(cxs.map(x=>({x,pts:cabSec(x)})),{out:p=>[0,1,0]})),gel));
  for(const [x,d] of [[xc0,-1],[xc1,1]])st.add(new THREE.Mesh(polyGeo(cabSec(x),x,[d,0,0]),gel));
  const xcm=(xc0+xc1)/2,winM=roomGlass('sail'+size,[xc0,S(xcm).gy-1.15,-cw(xcm)],[xc1,S(xcm).gy+Z.ch,cw(xcm)],{wood:'0.42,0.24,0.12',cush:'0.16,0.24,0.42',win:'vec2(0.74,0.95)'});
  for(const sg of [1,-1])st.add(new THREE.Mesh(vgeo('cabw'+size+sg,()=>loftGeo(cxs.slice(3,14).map(x=>{const w=cw(x),y=S(x).gy+0.02,h=chh(x);return {x,pts:[[sg*(w-(w-w*0.94)*0.3+0.006),y+h*0.3],[sg*(w-(w-w*0.94)*0.8+0.006),y+h*0.8]]}}),{out:()=>[0,0,sg]})),winM));
  st.add(rbox(0.5,0.06,0.5,0.03,gel,xc1-L*0.08,S(xc1).gy+chh(xc1-L*0.08)+0.07,0));
  // cockpit benches, the companionway, winches
  for(const sg of [1,-1]){const xa=x0+L*0.05,xb=xc0-0.08;const w=S((xa+xb)/2).gw-Z.cap-0.2;st.add(rbox(xb-xa,0.06,0.36,0.02,BM.teak(),(xa+xb)/2,fy+0.42,sg*w));st.add(rbox(xb-xa,0.4,0.05,0.02,gel,(xa+xb)/2,fy+0.2,sg*(w-0.2)));
    for(const xw of [xc0-0.35,x0+L*0.12]){const s=S(xw);st.add(vcyl(0.07*(1+size*0.2),0.09*(1+size*0.2),0.14,chr,14).translateX(xw).translateY(s.gy+0.09).translateZ(sg*(s.gw-Z.cap*0.5)))}}
  st.add(rbox(0.06,Z.ch*0.9,0.6,0.02,VM.blackP(),xc0-0.01,S(xc0).gy+Z.ch*0.45,0));
  // keel and rudder under the hull
  const fin=new THREE.Mesh(vgeo('fin'+size,()=>{const sh=new THREE.Shape();const c0=L*0.17,c1=L*0.1,D=Z.dr-hd*0.7;sh.moveTo(-c0/2,0);sh.lineTo(c0/2,0);sh.lineTo(c1/2-c0*0.15,-D);sh.lineTo(-c1/2-c0*0.15,-D);sh.closePath();const e=new THREE.ExtrudeGeometry(sh,{depth:0.1+size*0.03,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.02,bevelSegments:2});e.translate(0,0,-(0.05+size*0.015));return e}),vmat('keelM',()=>new THREE.MeshStandardMaterial({color:0x28324a,roughness:0.6})));
  fin.position.set(x0+L*0.53,-hd*0.75,0);st.add(fin);E2(st,L*0.09,0.1+size*0.03,0.1+size*0.04,fin.material,x0+L*0.5,-Z.dr+0.05,0,14);
  {const rd=rbox(L*0.06,Z.dr*0.62,0.06,0.025,fin.material,x0+L*0.09,-hd*0.4-Z.dr*0.22,0);st.add(rd)}
  // mast, spreaders, boom fitting and standing rigging
  const xm=x0+L*0.6,base=(xm<xc1?S(xm).gy+chh(xm)+0.04:S(xm).gy),MH=Z.MH,top=base+MH;const mr=0.05+size*0.02;
  {const m=vcyl(mr*0.75,mr,MH,alu,10);m.position.set(xm,base+MH/2,0);st.add(m);m.scale.set(1.3,1,1)}
  const spH=base+MH*0.55,spW=B*0.75;st.add(memberAB([xm,spH,-spW],[xm,spH,spW],0.025,0,alu,true));
  const bowX=x1-0.12,bowY=S(Math.min(1,(bowX-x0)/(x1-x0))*(x1-x0)+x0).gy;const sternY=S(x0+0.1).gy;
  const wire=(a,b)=>st.add(memberAB(a,b,0.008+size*0.003,0,chr,true));
  wire([xm,top-0.1,0],[bowX,bowY+0.05,0]);wire([xm,top,0],[x0+0.08,sternY+0.05,0]);
  for(const sg of [1,-1]){const sx=xm-0.15,s=S(sx);wire([xm,spH,sg*spW],[sx,s.gy+0.05,sg*(s.gw-0.06)]);wire([xm,top-MH*0.12,0],[xm,spH,sg*spW]);wire([xm,spH,0],[xm+0.4,S(xm+0.4).gy+0.05,sg*(S(xm+0.4).gw-0.06)])}
  st.add(E2Mesh(0.08,0.05,0.08,VM.mirror(),xm,top+0.05,0));
  // pulpit, pushpit, stanchions and lifelines
  {const rh=0.62+size*0.08;const pts=[];for(let i=0;i<=8;i++){const x=x1-0.15-i*0.12*(1+size*0.3);const s=S(x);pts.push([x,s.gy+rh,(i/8)*(s.gw-0.06)])}const pp=pts.map(p=>[p[0],p[1],-p[2]]).reverse().concat(pts.slice(1));st.add(vtube(pp,0.014,chr,24));
    for(const sg of [1,-1]){const xs=[];for(let x=x0+0.15;x<x1-0.6;x+=1.4+size*0.3)xs.push(x);const line=xs.map(x=>{const s=S(x);return [x,s.gy+rh,sg*(s.gw-0.06)]});line.push(pts[pts.length-1].slice(0,2).concat([sg*pts[pts.length-1][2]]));st.add(vtube(line,0.006,chr,30));
      for(const p of line.slice(0,-1)){const s=p[1]-rh;st.add(memberAB([p[0],s,p[2]],[p[0],p[1],p[2]],0.012,0,chr,true))}}
    const sp=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI;const s=S(x0+0.1);sp.push([x0+0.15+Math.sin(a)*0.25,s.gy+rh,Math.cos(a)*(s.gw-0.08)])}st.add(vtube(sp,0.014,chr,20))}
  // tiller on the small and middle boats, a wheel on the big one; a little outboard on the smallest
  if(size<2){const tl=memberAB([x0+0.12,fy+0.75,0],[x0+0.12+L*0.16,fy+0.72,0],0.025,0,BM.teak(),true);st.add(tl)}
  if(size===0){const ob=makeOutboard(0.55,0x1a1b1d,0.5);ob.pv.position.set(x0-0.02,S(x0).gy-0.05,-0.35);g.add(ob.pv)}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);
  let hwh=null;if(size===2){hwh=helmWheel(0.42,false);hwh.outer.position.set(x0+L*0.12,fy+0.95,0);hwh.outer.rotation.set(0,-Math.PI/2,0);g.add(hwh.outer)}
  // sails up (only while sailing) and furled (moored)
  const sailM=vmat('sailcloth',()=>new THREE.MeshStandardMaterial({color:0xf3f0e6,roughness:0.85,side:THREE.DoubleSide}));const cover=vmat('sailcover',()=>new THREE.MeshStandardMaterial({color:0x1d2c4e,roughness:0.8}));
  const by=base+0.9+size*0.15,Lb=Math.max(1.6,xm-(x0+L*0.1));
  const up=new THREE.Group(),fur=new THREE.Group();g.add(up,fur);const phi=0.32;const be=[xm-Lb*Math.cos(phi),by+0.1,Lb*Math.sin(phi)];
  up.add(memberAB([xm-0.05,by,0],be,0.04+size*0.012,0,alu,true));
  up.add(new THREE.Mesh(sailGeo([xm-0.06,by+0.05,0],[xm-0.06,top-0.25,0],[be[0]+0.05,be[1]+0.05,be[2]],Lb*0.09,[0,0,1]),sailM));
  const jt=[bowX,bowY+0.25,0],jh=[lerp(bowX,xm,0.86),lerp(bowY,top-0.1,0.86),0],jc=[xm-L*0.08,S(xm).gy+0.55,B*0.85];up.add(new THREE.Mesh(sailGeo(jt,jh,jc,L*0.05,[0,0,1]),sailM));
  fur.add(memberAB([xm-0.05,by,0],[xm-Lb,by+0.1,0],0.04+size*0.012,0,alu,true));fur.add(memberAB([xm-0.1,by+0.13,0],[xm-Lb+0.2,by+0.2,0],0.11+size*0.03,0,cover,true));
  fur.add(memberAB([bowX,bowY+0.3,0],jh,0.05+size*0.01,0,sailM,true));
  up.visible=false;up.traverse(o=>{if(o.isMesh)o.castShadow=true});fur.traverse(o=>{if(o.isMesh)o.castShadow=true});
  g.userData.sails=up;g.userData.furled=fur;g.userData.helm=hwh?[hwh.spin]:[];g.userData.prop=[];g.userData.steer=[];g.rotation.order='YXZ';return g}
function E2Mesh(sx,sy,sz,m,x,y,z){const o=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);return o}

// a 90s flybridge motor yacht, 13 m: deep-V hull with a dark sheer band and portholes, saloon with tinted wrap-round windows,
// flybridge with a screen, helm and bimini, radar arch, swim platform, rails all round
function makeYachtMesh(col){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const hc=hexc(col);const L=13.2,B=2.1,fb=1.3,hd=0.8;
  const hullM=vmat('hullY:'+col,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.22,map:bandTex('y'+col,-hd-0.1,fb*1.4,'#f4f3ee',[[-hd-0.1,-0.03,'#1c2436'],[-0.03,0.06,hc],[fb*0.62,fb*0.86,hc],[fb*0.9,fb*0.93,'#c8ccd0']])});m.userData.envK=1.2;return m});
  const x0=-L/2,x1=L/2;const H={key:'hullY',open:false,x0,x1,B,y0:-hd-0.1,y1:fb*1.4,floorY:0,xfd:x0,cap:0.1,crown:0.08,hullM,N:40,railR:0.03,railM:VM.chrome(),
    sec:t=>{const gw=B*(t<0.4?0.93+0.07*Math.sin(t/0.4*Math.PI/2):Math.sqrt(Math.max(0,1-Math.pow((t-0.4)/0.6,2.3))));const gy=fb*(1+0.32*Math.pow(Math.max(0,t-0.5)/0.5,2));const k=-hd+hd*1.55*Math.pow(Math.max(0,t-0.62)/0.38,2.2);const cw=gw*0.9;return {k,cw,cy:Math.min(k+cw*0.55,k+(gy-k)*0.5),gw,gy,fl:0.05*gw/B}}};
  const hb=buildHull(st,H);const S=hb.S;const gel=BM.gel(),chr=VM.chrome(),alu=VM.alu();
  const tint=roomGlass('yacht',[-3.7,S(0).gy-0.05,-(S(0).gw-0.42)],[2.5,S(0).gy+2.0,S(0).gw-0.42],{wood:'0.5,0.32,0.18',cush:'0.78,0.72,0.6',win:'vec2(0.42,0.9)'});
  // saloon: inset side decks, raked front, dark wrap-round windows
  const xs0=-3.7,xs1=2.5,sh=2.0;const sw=x=>Math.max(0.3,S(x).gw-0.42)*(x>xs1-1.6?1-0.18*((x-(xs1-1.6))/1.6)**2:1),shh=x=>x<xs1-1.6?sh:lerp(sh,0.75,(x-(xs1-1.6))/1.6);
  const sxs=[];for(let i=0;i<=20;i++)sxs.push(xs0+(xs1-xs0)*i/20);
  const sal=x=>{const w=sw(x),y=S(x).gy,h=shh(x);return [[-w,y-0.02],[-w*0.985,y+h*0.45],[-w*0.94,y+h],[-w*0.7,y+h+0.06],[w*0.7,y+h+0.06],[w*0.94,y+h],[w*0.985,y+h*0.45],[w,y-0.02]]};
  st.add(new THREE.Mesh(vgeo('ysal',()=>loftGeo(sxs.map(x=>({x,pts:sal(x)})),{out:p=>[0,1,0]})),gel));
  st.add(new THREE.Mesh(polyGeo(sal(xs0),xs0,[-1,0,0]),gel));st.add(new THREE.Mesh(polyGeo(sal(xs1),xs1,[1,0,0]),gel));
  for(const sg of [1,-1])st.add(new THREE.Mesh(vgeo('ywin'+sg,()=>loftGeo(sxs.slice(1,20).map(x=>{const w=sw(x),y=S(x).gy,h=shh(x);return {x,pts:[[sg*(w*0.99+0.01),y+h*0.42],[sg*(w*0.95+0.01),y+h*0.9]]}}),{out:()=>[0,0,sg]})),tint));
  {const xa=xs1-1.55,xb=xs1-0.05;const rows=[xa,xb].map(x=>{const w=sw(x),y=S(x).gy,h=shh(x);const pts=[];for(let i=0;i<=8;i++){const u=-1+i/4;pts.push([u*w*0.92,y+h*0.93-(x-xa)*0.0,x+0.02])}return {x,pts}});
    st.add(new THREE.Mesh(vgeo('yws',()=>{const P=[];for(let i=0;i<=8;i++){const u=-1+i/4;P.push(i)}const r0=[],r1=[];for(let i=0;i<=8;i++){const u=-1+i/4;r0.push([u*sw(xa)*0.9,S(xa).gy+shh(xa)*0.93+0.02,xa]);r1.push([u*sw(xb)*0.9,S(xb).gy+shh(xb)*0.55,xb+0.02])}return loftGeo([{x:xa,pts:r0},{x:xb,pts:r1}],{})}),tint))}
  // saloon doors aft, aft deck rail, swim platform with a ladder
  st.add(rbox(0.04,1.7,1.4,0.02,tint,xs0-0.02,S(xs0).gy+0.9,0));
  st.add(rbox(0.9,0.09,2*B*0.86,0.03,BM.teak(),x0-0.42,0.32,0));for(const z of [-0.6,0.6])st.add(rbox(0.5,0.25,0.12,0.03,gel,x0-0.2,0.2,z));
  for(let i=0;i<4;i++)st.add(memberAB([x0-0.75,0.36-i*0.2,0.55],[x0-0.75,0.36-i*0.2,0.85],0.012,0,chr,true));
  {const rh=0.82;const rail=(xa,xb,n)=>{for(const sg of [1,-1]){const pts=[];for(let i=0;i<=n;i++){const x=lerp(xa,xb,i/n);const s=S(x);pts.push([x,s.gy+rh,sg*(s.gw-0.07)])}st.add(vtube(pts,0.018,chr,n*4));for(const p of pts.filter((_,i)=>i%2===0))st.add(memberAB([p[0],p[1]-rh,p[2]],[p[0],p[1],p[2]],0.014,0,chr,true))}};
    rail(x0+0.15,x1-0.7,24);const bp=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI;const x=x1-0.75+Math.sin(a)*0.5;bp.push([x,S(x).gy+rh,Math.cos(a)*(S(x1-0.75).gw-0.07)])}st.add(vtube(bp,0.018,chr,16));
    const ap=[];for(let i=0;i<=8;i++){const z=-1+i/4;ap.push([x0+0.15,S(x0+0.15).gy+rh,z*(S(x0+0.15).gw-0.07)])}st.add(vtube(ap.slice(0,3),0.018,chr,6));st.add(vtube(ap.slice(6),0.018,chr,6))}
  // portholes, anchor
  for(const sg of [1,-1])for(const x of [3.0,3.7,4.4]){const s=S(x);const p=vcyl(0.09,0.09,0.02,tint,12);p.rotation.x=Math.PI/2;p.position.set(x,s.gy*0.62,sg*(hullZ(s,s.gy*0.62)+0.01));st.add(p)}
  st.add(rbox(0.35,0.12,0.25,0.04,chr,x1-0.25,S(x1-0.25).gy-0.1,0));
  // flybridge: low coaming, console with a screen, helm seat, bench, bimini on tubes, radar arch
  const fy=S(0).gy+sh+0.06,fx0=-3.3,fx1=0.9,fw=sw(0)*0.92;
  st.add(rbox(fx1-fx0,0.42,0.06,0.02,gel,(fx0+fx1)/2,fy+0.21,fw));st.add(rbox(fx1-fx0,0.42,0.06,0.02,gel,(fx0+fx1)/2,fy+0.21,-fw));st.add(rbox(0.06,0.42,2*fw,0.02,gel,fx1,fy+0.21,0));
  st.add(rbox(0.7,0.9,1.5,0.08,gel,0.35,fy+0.45,0.45));st.add(rbox(0.04,0.3,1.3,0.02,BM.screen(),0.6,fy+1.05,0.45));
  st.add(rbox(0.5,0.06,0.3,0.02,VM.blackP(),0.12,fy+0.9,0.45));
  st.add(rbox(0.55,0.45,1.3,0.06,gel,-0.55,fy+0.22,0.45));st.add(rbox(0.5,0.1,1.25,0.04,BM.vinyl(0xf2efe6),-0.55,fy+0.5,0.45));const bk=rbox(0.12,0.45,1.25,0.05,BM.vinyl(0xf2efe6),-0.85,fy+0.75,0.45);bk.rotation.z=0.12;st.add(bk);
  st.add(rbox(1.6,0.45,0.55,0.06,gel,-2.0,fy+0.22,-fw+0.35));st.add(rbox(1.55,0.1,0.5,0.04,BM.vinyl(0xf2efe6),-2.0,fy+0.5,-fw+0.35));
  {const bim=vmat('bimini',()=>new THREE.MeshStandardMaterial({color:0x1d2c4e,roughness:0.85,side:THREE.DoubleSide}));const bt=fy+2.0;st.add(rbox(2.4,0.05,2*fw+0.1,0.02,bim,-0.9,bt,0));for(const x of [-2.0,0.2])for(const sg of [1,-1])st.add(memberAB([x,fy,sg*(fw-0.05)],[x,bt,sg*(fw+0.02)],0.018,0,chr,true))}
  for(const sg of [1,-1])st.add(memberAB([-3.2,fy,sg*(fw-0.1)],[-2.8,fy+1.6,sg*(fw-0.25)],0.07,0,gel,true));st.add(memberAB([-2.8,fy+1.6,fw-0.25],[-2.8,fy+1.6,-fw+0.25],0.07,0,gel,true));
  st.add(rbox(0.5,0.18,0.5,0.08,gel,-2.8,fy+1.8,0));st.add(E2Mesh(0.06,0.06,0.06,VM.mirror(),-2.8,fy+2.0,0.6));
  // ladder from the aft deck up to the flybridge
  for(const sg of [1,-1])st.add(memberAB([xs0-0.9,S(xs0).gy,0.65+sg*0.22],[xs0-0.05,fy+0.05,0.65+sg*0.22],0.02,0,chr,true));for(let i=1;i<7;i++){const t=i/7;st.add(memberAB([lerp(xs0-0.9,xs0-0.05,t),lerp(S(xs0).gy,fy,t),0.43],[lerp(xs0-0.9,xs0-0.05,t),lerp(S(xs0).gy,fy,t),0.87],0.015,0,chr,true))}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);
  const hw=helmWheel(0.24,true);hw.outer.position.set(0.0,fy+1.0,0.45);hw.outer.rotation.set(0,-Math.PI/2,0);hw.outer.rotateX(-0.6);g.add(hw.outer);
  g.userData.helm=[hw.spin];g.userData.prop=[];g.userData.steer=[];return g}

// ================= where the new boats lie =================
const MARINA={yacht:{x:84.6,y:230.5},poles:[],buoys:[]};
function hullWet(x,y,a,L,B,depth){const ca=Math.cos(a),sa=Math.sin(a);for(const u of [-0.5,-0.25,0,0.25,0.5])for(const w of [-0.5,0,0.5]){const px=x+ca*u*L-sa*w*B,py=y+sa*u*L+ca*w*B;if(groundAt(px,py)>-depth||onPier(px,py))return false}return true}
const BOAT_DIM={boat:[4.4,1.8],speed:[7,2.4],jetski:[3,1.2],sail0:[6.2,2.2],sail1:[8.6,2.85],sail2:[11.8,3.75],yacht:[13.2,4.2]};
function marinaBoat(kind,x,y,a,r){const v=makeVeh('boat',x,y,a,r);if(kind==='speed'||kind==='jetski')boatKind(v,kind,r);else if(kind==='yacht')yachtKind(v,r);else if(kind.startsWith('sail'))sailKind(v,+kind[4],r);VEH.push(v);vAdd(v);return v}
function addMarina(){const r=mulberry32(4242);const near=(x,y,rr)=>VEH.some(o=>Math.hypot(o.x-x,o.y-y)<rr);
  // the motor yacht alongside the guest-harbour pontoon at Vaxholm
  {const ax=67.9,ay=245.3,bx=124,by=175.6,d=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/d,uy=(by-ay)/d,nx=-uy,ny=ux;const a=Math.atan2(uy,ux);
    for(const [s,o] of [[22,3.7],[22,-3.7],[30,3.7],[14,3.7],[38,3.7]]){const x=ax+ux*s+nx*o,y=ay+uy*s+ny*o;if(!hullWet(x,y,a,13.2,4.0,1.0)||near(x,y,7))continue;MARINA.yacht={x,y};marinaBoat('yacht',x,y,a,r);break}
    // a few sailboats along the outer pontoon
    const cx=-3,cy=252.8,ex=67.9,ey=245.3,dd=Math.hypot(ex-cx,ey-cy),vx=(ex-cx)/dd,vy=(ey-cy)/dd;let s=8;for(let i=0;i<5&&s<dd-4;i++){const k='sail'+(r()<0.5?1:r()<0.6?0:2);const [L,B]=BOAT_DIM[k];s+=L/2;
      for(const sg of [-1,1]){const o=sg*(1.1+0.35+B/2);const x=cx+vx*s-vy*o,y=cy+vy*s+vx*o;const a=Math.atan2(vy,vx)+(r()<0.5?0:Math.PI);if(hullWet(x,y,a,L,B,1.2)&&!near(x,y,L*0.6)){marinaBoat(k,x,y,a,r);break}}s+=L/2+2.5}}
  // the long pontoon on Skarpö: boats bow-in on both sides, mooring poles at their sterns, a big one on the T
  {const sx=y=>lerp(1417.5,1416.7,(y+718)/80.5);const mix={1:['boat','speed','sail1','boat','jetski','sail0','speed','boat','sail1','boat','speed','sail0'],'-1':['sail0','boat','speed','sail1','boat','boat','jetski','speed','sail0','boat','sail1']};
    for(const sg of [1,-1]){let y=-705.5;let i=0;const poleX=sx(-670)+sg*12.5;while(y<-645){const k=mix[sg][i%mix[sg].length];i++;const [L,B]=BOAT_DIM[k];if(r()<0.12){MARINA.poles.push([poleX,y]);y+=3.4;continue}
      const yc=y+B/2+0.5;const x=sx(yc)+sg*(1.3+0.45+L/2);const a=sg>0?Math.PI:0;MARINA.poles.push([poleX,y]);if(hullWet(x,yc,a,L,B,0.7)&&!near(x,yc,B*0.8))marinaBoat(k,x,yc,a,r);y+=B+1.0}MARINA.poles.push([poleX,y])}
    const x=1417.5,y=-634.9+0.45+2.1;if(hullWet(x,y,0,13.2,4.0,1.0))marinaBoat('yacht',x,y,0,r);
    {const k='sail2',[L,B]=BOAT_DIM[k];const yy=-641.5-0.45-B/2,xx=1411;if(hullWet(xx,yy,Math.PI,L,B,1.5))marinaBoat(k,xx,yy,Math.PI,r)}}
  // sailboats alongside the outer ends of private jetties, spread out over the archipelago
  {const placed=[];const prs=PIERS.filter(p=>p.gen&&!p.closed&&p.n>=2).sort((a,b)=>hash2(a.x0|0,a.y0|0,7)-hash2(b.x0|0,b.y0|0,7));let n=0;
    for(const pr of prs){if(n>=24)break;const p=pr.pts,m=pr.n;const ex=p[2*m-2],ey=p[2*m-1],fx=p[2*m-4],fy=p[2*m-3];if(placed.some(q=>Math.hypot(q[0]-ex,q[1]-ey)<170))continue;
      const d=Math.hypot(ex-fx,ey-fy);if(d<4)continue;const ux=(ex-fx)/d,uy=(ey-fy)/d;const size=r()<0.45?0:r()<0.75?1:2;const k='sail'+size,[L,B]=BOAT_DIM[k];
      for(const sg of [1,-1]){const o=sg*(pr.hw+0.35+B/2);const s=Math.min(d,L*0.45);const x=ex-ux*s-uy*o,y=ey-uy*s+ux*o;const a=Math.atan2(uy,ux)+(r()<0.5?0:Math.PI);
        if(hullWet(x,y,a,L,B,SAIL_SZ[size].dr*0.6)&&!near(x,y,L*0.7)){marinaBoat(k,x,y,a,r);placed.push([ex,ey]);n++;break}}}}
  // and some on mooring buoys out in the sheltered bays, all lying head to the south-westerly breeze
  {const placed=VEH.filter(v=>v.kind2==='sail').map(v=>[v.x,v.y]);let n=0;for(let t=0;t<4000&&n<18;t++){const x=-3800+r()*9600,y=-2600+r()*5400;if(!inReg(x,y,200))continue;const sd=shoreD(x,y);if(sd>-30||sd<-120||groundAt(x,y)>-3)continue;
      if(placed.some(q=>Math.hypot(q[0]-x,q[1]-y)<230))continue;let ferry=false;for(const f of FERRYL){const q=f.pts;for(let k=0;k+3<q.length;k+=2)if(segDist(x,y,q[k],q[k+1],q[k+2],q[k+3])[0]<60){ferry=true;break}if(ferry)break}if(ferry)continue;
      const size=r()<0.35?0:r()<0.7?1:2,k='sail'+size,[L,B]=BOAT_DIM[k];const a=2.356+(r()-0.5)*0.5;if(!hullWet(x,y,a,L,B,2))continue;marinaBoat(k,x,y,a,r);placed.push([x,y]);MARINA.buoys.push([x+Math.cos(a)*(L/2+2.6),y+Math.sin(a)*(L/2+2.6)]);n++}}
  addMarinaProps()}
{const _p=populate;populate=function(){_p();try{addMarina()}catch(e){console.error('marina',e)}}}
// mooring poles at the pontoon and white buoys with a red top
function addMarinaProps(){const g=new THREE.Group();const wood=mat(0x5a4a3a,{roughness:0.9}),wh=mat(0xf2f0ea,{roughness:0.4}),rd=mat(0xb02018,{roughness:0.4});
  for(const [x,y] of MARINA.poles){const gr=groundAt(x,y);const p=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.13,Math.max(2,1.6-gr),8),wood);p.position.set(x,(1.6+Math.min(gr,-0.4))/2,y);g.add(p)}
  for(const [x,y] of MARINA.buoys){const b=new THREE.Mesh(new THREE.SphereGeometry(0.32,12,8),wh);b.position.set(x,0.12,y);g.add(b);const t=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.2,0.22,10),rd);t.position.set(x,0.45,y);g.add(t)}
  if(g.children.length)scene.add(mergeStatic(g))}
// sails go up when you take the helm and come down when you step ashore; she heels a little with speed
{const _s=step;step=function(dt){_s(dt);for(const v of P.veh?[P.veh]:[]){}
  const cur=P.veh&&P.veh.kind2==='sail'?P.veh:null;
  for(const v of vNear(P.x,P.y,60))if(v.kind2==='sail'&&v.mesh&&v.mesh.userData.sails){const on=v===cur;v.mesh.userData.sails.visible=on;v.mesh.userData.furled.visible=!on;if(!on)v.mesh.rotation.x=0}
  if(cur&&cur.mesh){const sp=SPEC2['sail'+cur.size];const k=Math.min(1,Math.abs(P.spd)/sp.top);cur.mesh.rotation.x=0.05+0.13*k-P.steer*0.15*k}}}
