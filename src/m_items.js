
// ================= things you buy: carried in the hand, used with F =================
// One item at a time in the right hand. Drinks are sipped, food is eaten in bites, F throws it
// (or squirts the water pistol, or switches the torch). Wearables (crown, sunglasses, afro wig) sit on the head.
const ITEMS={
  coffee:{sv:'kaffe',en:'coffee',drink:6},mug:{sv:'varm choklad',en:'hot chocolate',drink:5},beer:{sv:'öl',en:'beer',drink:6,alc:1},lattol:{sv:'lättöl',en:'light beer',drink:6,alc:0.15},vodka:{sv:'vodka',en:'vodka',drink:6,alc:3},cock_blue:{sv:'Blue Lagoon',en:'Blue Lagoon',drink:5,alc:1.6},cock_sunrise:{sv:'Tequila Sunrise',en:'Tequila Sunrise',drink:5,alc:1.6},cock_pina:{sv:'Piña Colada',en:'Piña Colada',drink:5,alc:1.4},cock_gt:{sv:'gin och tonic',en:'gin and tonic',drink:5,alc:1.5},magazine:{sv:'bögtidning',en:'gay magazine'},milk:{sv:'Pucko',en:'chocolate milk',drink:4},
  icecream:{sv:'glass',en:'ice cream',eat:5},bun:{sv:'bulle',en:'bun',eat:4},hotdog:{sv:'korv med bröd',en:'hot dog',eat:4},sandwich:{sv:'laxmacka',en:'salmon sandwich',eat:4},truffles:{sv:'tryffelask',en:'box of truffles',eat:6},
  cake:{sv:'prinsesstårta',en:'princess cake'},puffs:{sv:'Kalaspuffar',en:'cereal bag'},herring:{sv:'sillburk',en:'jar of herring'},sausages:{sv:'korvpaket',en:'pack of sausages'},
  flowers:{sv:'pionbukett',en:'bouquet of peonies'},paint:{sv:'rödfärgsburk',en:'tin of red paint'},chart:{sv:'sjökort',en:'chart'},
  pistol:{sv:'vattenpistol',en:'water pistol'},torch:{sv:'ficklampa',en:'torch'},cig:{sv:'cigarett',en:'cigarette',smoke:8},rifle:{sv:'älgstudsare',en:'hunting rifle'}};
const GIVE_RULES=[[/vattenpistol|water pistol/,'pistol'],[/varm choklad|hot chocolate/,'mug'],[/kaffe|coffee/,'coffee'],[/toast skagen/,'beer'],[/pucko|chocolate milk/,'milk'],[/\bglass\b|ice cream/,'icecream'],
  [/tryffl|truffle/,'truffles'],[/gravad lax|salmon sandwich/,'sandwich'],[/sill |herring/,'herring'],[/prinsesstårta|princess cake/,'cake'],[/kalaspuff|puffed/,'puffs'],[/midsommarkrans|flower crown/,'@crown'],
  [/pioner|peonies/,'flowers'],[/ficklampa|torch/,'torch'],[/rödfärg|red paint/,'paint'],[/solglasögon|sunglasses/,'@shades'],[/sjökort|take a chart/,'chart'],[/grillkol|charcoal/,'sausages'],
  [/grilla en korv|grill a sausage/,'hotdog'],[/bulle|\bbun/,'bun']];
const HELD={kind:null,mesh:null,left:0,sipT:4,act:0,actKind:'',thrown:[],drops:[],splash:[],useWas:false,hint:false,wear:{crown:null,shades:null,afro:null}};
function giveFor(label){const l=(label||'').toLowerCase();for(const [re,k] of GIVE_RULES)if(re.test(l)){if(k[0]==='@')wear(k.slice(1));else give(k);return}}
function give(k){const I=ITEMS[k];if(!I)return;if(HELD.mesh){scene.remove(HELD.mesh)}HELD.kind=k;HELD.mesh=makeItemMesh(k);scene.add(HELD.mesh);HELD.left=I.drink||I.eat||I.smoke||0;HELD.sipT=2.5;HELD.act=0;
  if(k==='torch')S.torch=true;
  if(!HELD.hint){HELD.hint=true;setTimeout(()=>toast(tr('I handen','In your hand'),k==='pistol'?tr('Håll F för att spruta.','Hold F to squirt.'):k==='torch'?tr('F tänder och släcker.','F switches it on and off.'):tr('F kastar den. Dryck och mat tar du klunkar och tuggor av automatiskt.','F throws it. You sip drinks and bite food on your own.'),'#ffd84a'),900)}}
function wear(w){S.look[w]=true;if(w==='shades')S.shades=true;applyWear()}
function dropHeld(){if(HELD.mesh)scene.remove(HELD.mesh);HELD.mesh=null;HELD.kind=null;S.torch=false}

// ---------- meshes ----------
function lathe(pts,m,seg){const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg||18);const o=new THREE.Mesh(g,m);o.castShadow=true;return o}
function sph(r,m,x,y,z,sx,sy,sz){const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,9),m);o.position.set(x||0,y||0,z||0);o.scale.set(sx||1,sy||1,sz||1);o.castShadow=true;return o}
function cyl(r0,r1,h,m,x,y,z,seg){const o=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,seg||14),m);o.position.set(x||0,y||0,z||0);o.castShadow=true;return o}
function labelTex(bg,fg,txt,w,h){const c=document.createElement('canvas');c.width=w||128;c.height=h||64;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.font=`bold ${Math.round(c.height*0.42)}px Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,c.width/2,c.height/2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function makeItemMesh(k){const g=new THREE.Group();const wht=mat(0xf2f0ea,{roughness:0.55});
  if(k==='cig'){const filt=cyl(0.0045,0.0045,0.024,mat(0xc8873a,{roughness:0.7}),0,0.012,0,8);g.add(filt);const burn=cyl(0.0045,0.0045,0.06,wht,0,0,0,8);burn.geometry.translate(0,0.03,0);burn.position.y=0.024;g.add(burn);
    const tip=cyl(0.0046,0.0046,0.006,new THREE.MeshStandardMaterial({color:0x5a5650,emissive:0xff5a10,emissiveIntensity:1.6,roughness:0.9}),0,0.087,0,8);g.add(tip);g.userData.burn=burn;g.userData.tip=tip;g.userData.tip0=0.065;return g}
  if(k==='rifle')return makeRifleMesh();
  if(k==='coffee'){g.add(lathe([[0,0],[0.03,0],[0.042,0.11],[0.0001,0.11]],wht));const band=cyl(0.04,0.036,0.035,mat(0xb0281e,{roughness:0.6}),0,0.055,0);band.scale.set(1.02,1,1.02);g.add(band);g.add(cyl(0.045,0.045,0.012,mat(0xf6f6f2,{roughness:0.4}),0,0.115,0))}
  else if(k==='mug'){g.add(lathe([[0,0],[0.038,0],[0.04,0.09],[0.034,0.09],[0.032,0.012],[0,0.012]],wht));g.add(sph(0.036,mat(0xfbf8ef,{roughness:0.8}),0,0.09,0,1,0.45,1));const h=new THREE.Mesh(new THREE.TorusGeometry(0.022,0.007,6,12,Math.PI),wht);h.rotation.z=-Math.PI/2;h.position.set(0.04,0.045,0);g.add(h)}
  else if(k==='beer'||k==='lattol'||k==='milk'){const gl=new THREE.MeshStandardMaterial({color:k!=='milk'?0x5a2e0c:0xd9b27a,roughness:0.15,metalness:0.1,transparent:true,opacity:0.92});
    g.add(lathe(k!=='milk'?[[0,0],[0.032,0],[0.033,0.13],[0.03,0.16],[0.013,0.2],[0.013,0.235],[0,0.235]]:[[0,0],[0.03,0],[0.031,0.1],[0.016,0.135],[0.016,0.15],[0,0.15]],gl));
    const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.0335,0.0335,0.05,16,1,true),new THREE.MeshStandardMaterial({map:labelTex(k==='beer'?'#f2e6c4':k==='lattol'?'#2a5ab8':'#f4d21c',k==='beer'?'#1b3a7a':k==='lattol'?'#f4f0e0':'#6a2c12',k==='beer'?'PILS':k==='lattol'?'LÄTTÖL':'PUCKO'),roughness:0.6}));lb.position.y=k!=='milk'?0.07:0.055;g.add(lb);
    g.add(cyl(0.015,0.015,0.01,mat(k!=='milk'?0xc9b23a:0xd23a20,{metalness:0.6,roughness:0.4}),0,k!=='milk'?0.238:0.153,0))}
  else if(/^cock_/.test(k)){const gl=new THREE.MeshStandardMaterial({color:0xe8f0f4,roughness:0.04,metalness:0.1,transparent:true,opacity:0.32,depthWrite:false});
    const hi=k!=='cock_pina';const prof=hi?[[0,0],[0.03,0],[0.031,0.012],[0.034,0.15],[0.031,0.15],[0.028,0.014],[0,0.014]]:[[0,0],[0.03,0],[0.03,0.008],[0.008,0.02],[0.007,0.05],[0.03,0.075],[0.038,0.12],[0.034,0.17],[0.032,0.17],[0.034,0.12],[0.026,0.08],[0,0.075]];
    g.add(lathe(prof,gl));const LQ={cock_blue:0x2a8ad8,cock_sunrise:0xf08a1a,cock_pina:0xf4ecd6,cock_gt:0xdfeee6}[k];const lm=new THREE.MeshStandardMaterial({color:LQ,roughness:0.2,transparent:true,opacity:k==='cock_gt'?0.5:0.88});
    g.add(lathe(hi?[[0,0.015],[0.029,0.015],[0.031,0.12],[0,0.12]]:[[0,0.077],[0.025,0.082],[0.033,0.12],[0.032,0.145],[0,0.145]],lm));
    if(k==='cock_sunrise')g.add(lathe([[0,0.015],[0.029,0.015],[0.0295,0.05],[0,0.05]],new THREE.MeshStandardMaterial({color:0xc8201a,roughness:0.2,transparent:true,opacity:0.9})));
    for(let i=0;i<3&&k!=='cock_pina';i++){const ic=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.02,0.02),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.05,transparent:true,opacity:0.5}));ic.position.set(Math.cos(i*2.1)*0.012,0.1+i*0.008,Math.sin(i*2.1)*0.012);ic.rotation.set(i,i*0.7,0);g.add(ic)}
    const top=hi?0.15:0.17;const st=cyl(0.0035,0.0035,0.16,mat(k==='cock_blue'?0xf2e020:0xe83a8a,{roughness:0.4}),0.012,top-0.02,0);st.rotation.z=-0.28;g.add(st);
    // a slice of fruit on the rim, and a paper umbrella in the tropical ones
    const fc={cock_blue:0xe8e040,cock_sunrise:0xf0a020,cock_pina:0xf4d040,cock_gt:0x5ab030}[k];const sl=cyl(0.022,0.022,0.006,mat(fc,{roughness:0.5}),-0.03,top+0.005,0);sl.rotation.x=Math.PI/2;sl.rotation.y=0.4;g.add(sl);
    if(k==='cock_pina'||k==='cock_sunrise'){const um=new THREE.Mesh(new THREE.ConeGeometry(0.04,0.018,10,1,true),new THREE.MeshStandardMaterial({color:k==='cock_pina'?0xf05aa0:0x3ab0e0,roughness:0.6,side:THREE.DoubleSide}));um.position.set(-0.012,top+0.07,0.01);um.rotation.z=0.35;g.add(um);const sk=cyl(0.0015,0.0015,0.085,mat(0xd8c8a0),-0.002,top+0.07,0.006);sk.rotation.z=0.35;g.add(sk)}}
  else if(k==='vodka'){const gl=new THREE.MeshStandardMaterial({color:0xdfe8ee,roughness:0.05,metalness:0.1,transparent:true,opacity:0.45});g.add(lathe([[0,0],[0.036,0],[0.037,0.15],[0.03,0.19],[0.014,0.23],[0.014,0.27],[0,0.27]],gl));
    const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.0375,0.0375,0.07,16,1,true),new THREE.MeshStandardMaterial({map:labelTex('#f4f0e6','#b0201a','ВОДКА'),roughness:0.6}));lb.position.y=0.085;g.add(lb);g.add(cyl(0.016,0.016,0.025,mat(0xb0201a,{roughness:0.4}),0,0.27,0))}
  else if(k==='magazine'){const c=document.createElement('canvas');c.width=168;c.height=224;const q=c.getContext('2d');const gr=q.createLinearGradient(0,0,0,224);gr.addColorStop(0,'#2a7ad0');gr.addColorStop(1,'#f07ab0');q.fillStyle=gr;q.fillRect(0,0,168,224);
    const rb=['#e8302a','#f08a1a','#f2d21a','#2aa84a','#2a5ad0','#8a3ab0'];rb.forEach((cl,i)=>{q.fillStyle=cl;q.fillRect(0,190+i*5,168,5)});q.fillStyle='#ffffff';q.font='bold 25px Arial,sans-serif';q.textAlign='center';q.fillText(tr('BÖGTIDNING','GAY MAGAZINE'),84,46);
    q.font='bold 13px Arial,sans-serif';q.fillText('ЖУРНАЛ ДЛЯ МУЖЧИН',84,68);q.fillText('№ 3 · 1993',84,180);q.fillStyle='rgba(255,255,255,0.85)';q.beginPath();q.arc(84,118,30,0,TAU);q.fill();q.fillStyle='#1a3a8a';q.fillRect(60,96,48,10);
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const cover=new THREE.MeshStandardMaterial({map:t,roughness:0.5}),pg=mat(0xf2eee2,{roughness:0.9});const mg=new THREE.Mesh(new THREE.BoxGeometry(0.21,0.28,0.008),[pg,pg,pg,pg,cover,cover]);g.add(mg)}
  else if(k==='icecream'){g.add(lathe([[0.0001,0],[0.03,0.11],[0,0.11]],mat(0xc48a48,{roughness:0.9}),12));g.add(sph(0.034,mat(0xf6e8c8,{roughness:0.7}),0,0.12,0));g.add(sph(0.03,mat(0xe9a8b4,{roughness:0.7}),0.005,0.16,0))}
  else if(k==='bun'){const b=mat(0xb8763a,{roughness:0.85});const t=new THREE.Mesh(new THREE.TorusGeometry(0.03,0.018,8,16),b);t.rotation.x=Math.PI/2;t.position.y=0.02;g.add(t);g.add(sph(0.022,b,0,0.025,0,1,0.8,1));for(let i=0;i<7;i++)g.add(sph(0.004,mat(0xf4f2ec),Math.cos(i)*0.03,0.04,Math.sin(i*1.7)*0.03))}
  else if(k==='hotdog'){const br=mat(0xd8a868,{roughness:0.85});const bb=new THREE.Mesh(new THREE.CapsuleGeometry(0.025,0.1,4,8),br);bb.rotation.z=Math.PI/2;bb.scale.set(1,1,0.8);g.add(bb);const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.016,0.13,4,8),mat(0xa84a2a,{roughness:0.5}));s.rotation.z=Math.PI/2;s.position.y=0.018;g.add(s);const mu=new THREE.Mesh(new THREE.CapsuleGeometry(0.005,0.1,3,6),mat(0xe8c020));mu.rotation.z=Math.PI/2;mu.position.y=0.034;g.add(mu)}
  else if(k==='sandwich'){const br=mat(0x7a5232,{roughness:0.9});const b1=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.016,0.08),br);g.add(b1);const f=new THREE.Mesh(new THREE.BoxGeometry(0.115,0.012,0.085),mat(0xf08a6a,{roughness:0.5}));f.position.y=0.014;g.add(f);const d=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.006,0.07),mat(0x4a8a3a));d.position.y=0.022;g.add(d)}
  else if(k==='truffles'){const bx2=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.035,0.08),mat(0x3a1a12,{roughness:0.5}));g.add(bx2);const r=new THREE.Mesh(new THREE.BoxGeometry(0.122,0.012,0.082),mat(0xc8a040,{metalness:0.7,roughness:0.3}));r.position.y=0.01;g.add(r)}
  else if(k==='cake'){g.add(cyl(0.13,0.13,0.01,wht,0,0,0,24));{const dm=new THREE.Mesh(new THREE.SphereGeometry(0.1,20,10,0,TAU,0,Math.PI/2),mat(0x9cc46a,{roughness:0.6}));dm.scale.set(1,0.75,1);dm.position.y=0.005;g.add(dm);const bs=new THREE.Mesh(new THREE.CircleGeometry(0.1,20),mat(0xf2e6c8,{roughness:0.8}));bs.rotation.x=-Math.PI/2;bs.position.y=0.006;g.add(bs)}g.add(sph(0.018,mat(0xe86a8a,{roughness:0.5}),0,0.085,0))}
  else if(k==='puffs'){const m2=new THREE.MeshStandardMaterial({map:labelTex('#f2c41a','#c0281e','PUFFAR',128,160),roughness:0.6});g.add(new THREE.Mesh(new THREE.BoxGeometry(0.1,0.15,0.04),m2));g.children[0].position.y=0.075}
  else if(k==='herring'){g.add(lathe([[0,0],[0.04,0],[0.042,0.09],[0.03,0.1],[0,0.1]],new THREE.MeshStandardMaterial({color:0xdfe8e0,roughness:0.1,transparent:true,opacity:0.6})));g.add(cyl(0.032,0.032,0.015,mat(0xd0b030,{metalness:0.6,roughness:0.4}),0,0.105,0));g.add(cyl(0.035,0.035,0.07,mat(0xd8d0b8,{roughness:0.8}),0,0.04,0))}
  else if(k==='sausages'){const m2=new THREE.MeshStandardMaterial({map:labelTex('#c02a20','#fff2d0','GRILLKORV',160,80),roughness:0.5});const o=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.04,0.08),m2);g.add(o)}
  else if(k==='flowers'){const st=mat(0x3e7a2e,{roughness:0.8});const c=cyl(0.012,0.03,0.28,st,0,0.06,0,8);g.add(c);const pk=[0xf0a0c0,0xe06a90,0xf8d0e0,0xffffff];for(let i=0;i<9;i++){const a=i*2.4,r=i?0.045:0;g.add(sph(0.032,mat(pk[i%4],{roughness:0.8}),Math.cos(a)*r,0.22+(i%3)*0.015,Math.sin(a)*r,1,0.8,1))}g.add(cyl(0.034,0.03,0.06,new THREE.MeshStandardMaterial({color:0xf6f2e6,roughness:0.9}),0,0.03,0,10))}
  else if(k==='paint'){g.add(cyl(0.07,0.07,0.15,mat(0xc8c8c4,{metalness:0.6,roughness:0.4}),0,0.075,0,20));const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.0705,0.0705,0.09,20,1,true),new THREE.MeshStandardMaterial({map:labelTex('#8a2c20','#f2e8d0','FALU RÖDFÄRG',200,80),roughness:0.7}));lb.position.y=0.075;g.add(lb);const h=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.004,4,16,Math.PI),mat(0x8a8a88,{metalness:0.6}));h.position.y=0.15;g.add(h)}
  else if(k==='chart'){const c=cyl(0.02,0.02,0.32,mat(0xeee6cc,{roughness:0.9}),0,0,0,10);g.add(c)}
  else if(k==='pistol'){const pl=mat(0x2ab04a,{roughness:0.35}),or=mat(0xff7a1a,{roughness:0.35});const b=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.045,0.035),pl);b.position.set(0.05,0.07,0);g.add(b);const gr=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.09,0.03),or);gr.position.set(-0.01,0.025,0);gr.rotation.z=-0.25;g.add(gr);
    const t=sph(0.04,new THREE.MeshStandardMaterial({color:0x7ac8ff,roughness:0.1,transparent:true,opacity:0.75}),0.03,0.115,0,1.2,0.8,0.8);g.add(t);const n=cyl(0.008,0.01,0.05,or,0.15,0.07,0,8);n.rotation.z=Math.PI/2;g.add(n)}
  else if(k==='fish'&&HELD.fish){g.add(makeFishMesh(HELD.fish))}
  else if(k==='torch'){const c=cyl(0.018,0.022,0.17,mat(0x1a1a1c,{roughness:0.4,metalness:0.3}),0,0,0,12);c.rotation.z=Math.PI/2;g.add(c);const l=cyl(0.026,0.026,0.012,new THREE.MeshStandardMaterial({color:0xfff6d0,emissive:0xfff0b0,emissiveIntensity:1}),0.09,0,0,12);l.rotation.z=Math.PI/2;g.add(l);g.userData.lens=l}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=false}});return g}
function makeAfro(){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x2a1c14,roughness:1});const r=mulberry32(77);
  for(let i=0;i<70;i++){const u=r()*2-1,a=r()*TAU;const s=Math.sqrt(1-u*u);const x=Math.cos(a)*s,y=u,z=Math.sin(a)*s;if(y<-0.15&&x>0.1)continue;const o=new THREE.Mesh(new THREE.IcosahedronGeometry(0.06+r()*0.03,1),m);o.position.set(x*0.15,y*0.13+0.02,z*0.16);g.add(o)}
  const core=new THREE.Mesh(new THREE.SphereGeometry(0.16,16,12),m);core.scale.set(0.95,0.85,1);core.position.y=0.02;g.add(core);g.userData.mat=m;return g}
function makeCrown(){const g=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(0.105,0.012,6,24),mat(0x4a7a30,{roughness:0.9}));t.rotation.x=Math.PI/2;g.add(t);const pk=[0xffffff,0xf4e04a,0xe86a9a,0x7a8ae8];for(let i=0;i<14;i++){const a=i/14*TAU;g.add(sph(0.017,mat(pk[i%4],{roughness:0.8}),Math.cos(a)*0.105,0.01,Math.sin(a)*0.105))}return g}
function makeShades(){// gold aviator-style frames: tinted mirror lenses with a rim, a bridge over the nose and arms back to the ears
  const g=new THREE.Group();const lens=new THREE.MeshStandardMaterial({color:0x14100a,roughness:0.06,metalness:0.9});const fr=mat(0xc8a040,{metalness:0.85,roughness:0.28});
  for(const z of [-0.035,0.035]){const l=new THREE.Mesh(new THREE.SphereGeometry(0.027,16,10),lens);l.scale.set(0.2,0.82,1.0);l.position.set(0,-0.002,z);g.add(l);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(0.027,0.0022,6,22),fr);rim.rotation.y=Math.PI/2;rim.scale.set(1,0.82,1);rim.position.set(0.001,-0.002,z);g.add(rim)}
  {const br=new THREE.Mesh(new THREE.BoxGeometry(0.004,0.004,0.02),fr);br.position.set(0.003,0.012,0);g.add(br)}
  for(const z of [-1,1]){const h=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.006,0.008),fr);h.position.set(-0.004,0.006,z*0.064);g.add(h);
    const a=new THREE.Mesh(new THREE.BoxGeometry(0.115,0.004,0.004),fr);a.position.set(-0.062,0.006,z*0.072);a.rotation.y=z*0.1;g.add(a);
    const tip=new THREE.Mesh(new THREE.BoxGeometry(0.004,0.03,0.004),fr);tip.position.set(-0.118,-0.008,z*0.077);tip.rotation.z=0.5;g.add(tip)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=false});return g}
function applyWear(){const W=HELD.wear;const L=S.look;
  const need={afro:L.hair==='afro',crown:!!L.crown,shades:!!(L.shades||S.shades)};
  for(const k of ['afro','crown','shades']){if(need[k]&&!W[k]){W[k]=k==='afro'?makeAfro():k==='crown'?makeCrown():makeShades();scene.add(W[k])}if(W[k])W[k].visible=need[k]}
  if(W.afro){const hc=HAIR_COL[L.hairCol]||null;const base=new THREE.Color(0x2a1c14);if(hc&&L.hairCol!=='natural')base.setRGB(0.16*hc[0],0.11*hc[1],0.08*hc[2]);W.afro.userData.mat.color.copy(base)}}

// ---------- where the hand and head are ----------
const _iv=new THREE.Vector3(),_iv2=new THREE.Vector3(),_iq=new THREE.Quaternion(),_ie=new THREE.Euler(0,0,0,'YXZ');
let HANDB=null,HEADB=null,HANDM1=null,HANDI1=null,HANDP1=null,HANDSIDE='R';const SHADE_OFF={f:0.118,u:0.075},_shM=new THREE.Matrix4();let SHADE_REL=null;
function findBones(){const R=karl&&karl.userData.archie;if(!R||HANDB)return;const root=R.head&&R.head.b;if(!root)return;let top=root;while(top.parent&&top.parent.isBone)top=top.parent;
  const fa=R.fa[1]&&R.fa[1].b;const side=fa&&/_L_/.test(fa.name)?'L':'R';HANDSIDE=side;top.traverse(o=>{if(!o.isBone)return;const nm=o.name;if(!HANDB&&nm.indexOf(`CC_Base_${side}_Hand`)===0)HANDB=o;if(!HANDM1&&nm.indexOf(`CC_Base_${side}_Mid1`)===0)HANDM1=o;if(!HANDI1&&nm.indexOf(`CC_Base_${side}_Index1`)===0)HANDI1=o;if(!HANDP1&&nm.indexOf(`CC_Base_${side}_Pinky1`)===0)HANDP1=o});HEADB=root}
function handWorld(out){findBones();if(HANDB){HANDB.getWorldPosition(out);return out}const A=karl.userData.arms[1];return A.el.localToWorld(out.set(0,-0.31,0))}
function headWorld(out){findBones();if(HEADB){HEADB.getWorldPosition(out);return out}return karl.userData.head.localToWorld(out.set(0,0.1,0))}

// right arm poses for eating, drinking and smoking, solved against the rigged model so the bottle, cup, food or cigarette reaches the lips.
// each pose: [shoulder forward, shoulder in, elbow, wrist x, wrist roll, wrist bend, upper-arm roll, head tilt back, torso lean back]
// r = held, l = lifted to the lips, s = sipping (tipped), b = bite, c = chewing, d = drag, a = smoke away from the lips
const ARMP={"beer":{"r":[-0.059,0.16,1.392,-0.189,-0.225,0.228,-0.203,0,0],"l":[1.031,-0.029,2.211,0.12,0.233,-0.595,-1.261,0,0],"s":[1.572,-0.09,1.862,-0.07,-0.314,-0.005,-1.123,0.22,0.04]},"lattol":{"r":[-0.059,0.16,1.392,-0.189,-0.225,0.228,-0.203,0,0],"l":[1.031,-0.029,2.211,0.12,0.233,-0.595,-1.261,0,0],"s":[1.572,-0.09,1.862,-0.07,-0.314,-0.005,-1.123,0.22,0.04]},"milk":{"r":[-0.074,0.137,1.502,-0.228,-0.202,0.123,-0.254,0,0],"l":[1.265,-0.012,2.191,0.45,0.436,-0.556,-1.212,0,0],"s":[1.632,-0.052,2.06,0.252,-0.24,-0.332,-1.099,0.2,0.04]},"vodka":{"r":[-0.032,0.078,1.306,-0.1,-0.139,0.275,-0.25,0,0],"l":[0.968,-0.053,2.133,0.234,0.182,-0.509,-1.202,0,0],"s":[1.667,-0.147,1.715,0.066,-0.224,0.073,-1.147,0.22,0.04]},"coffee":{"r":[0.093,-0.27,1.388,0.079,0.16,0.239,-0.604,0,0],"l":[1.343,-0.009,2.041,0.678,0.647,-0.43,-1.099,0,0],"s":[1.523,-0.029,2.041,0.604,0.288,-0.434,-1.099,0.08,0]},"mug":{"r":[0.132,-0.18,1.263,0.672,0.07,0.278,-0.319,0,0],"l":[1.378,-0.004,2.009,0.714,0.706,-0.363,-1.092,0,0],"s":[1.603,-0.073,2.043,0.58,0.373,-0.387,-1.169,0.08,0]},"cock_blue":{"r":[-0.012,0.121,1.287,-0.197,-0.175,0.275,-0.231,0,0],"l":[1.054,-0.071,2.184,0.267,0.468,-0.567,-1.298,0,0],"s":[1.14,-0.079,2.184,0.185,0.202,-0.594,-1.22,0.06,0]},"cock_gt":{"r":[-0.012,0.121,1.287,-0.197,-0.175,0.275,-0.231,0,0],"l":[1.054,-0.071,2.184,0.267,0.468,-0.567,-1.298,0,0],"s":[1.14,-0.079,2.184,0.185,0.202,-0.594,-1.22,0.06,0]},"cock_sunrise":{"r":[0,0.156,1.185,-0.307,-0.194,0.338,-0.242,0,0],"l":[0.537,0.215,2.376,0.13,0.053,-0.891,-1.182,0,0],"s":[0.642,0.133,2.392,0.325,0.037,-0.887,-1.174,0,0]},"cock_pina":{"r":[0.027,0.137,1.091,-0.139,-0.171,0.357,-0.246,0,0],"l":[0.688,0.125,2.071,0.697,0.207,-0.404,-1.162,0,0],"s":[0.792,0.017,2.149,0.671,0.202,-0.419,-1.257,0,0]},"bun":{"r":[-0.02,0.388,1.667,0.109,-0.426,-0.074,0,0,0],"b":[1.074,0.438,1.962,-0.165,0.405,0.422,-1.029,-0.06,0],"c":[1.04,0.439,1.838,-0.232,0.587,0.311,-0.915,-0.02,0]},"icecream":{"r":[-0.012,0.145,1.474,0.131,-0.221,0.01,-0.254,0,0],"b":[0.854,0.321,2.28,0.447,-0.203,-0.932,-0.919,-0.06,0],"c":[0.815,0.274,2.245,0.119,-0.144,-0.94,-0.919,-0.02,0]},"hotdog":{"r":[0.251,-0.348,1.462,0.106,0.253,0.228,-0.856,0,0],"b":[1.521,0.108,1.678,0.5,1.4,1.1,-1.22,-0.06,0],"c":[1.503,0.034,1.529,0.54,1.4,1.1,-1.146,-0.02,0]},"sandwich":{"r":[0.243,-0.356,1.474,-0.007,0.261,0.224,-0.891,0,0],"b":[1.574,0.164,1.684,0.468,1.4,1.1,-1.267,-0.06,0],"c":[1.535,0.098,1.532,0.522,1.4,1.1,-1.174,-0.02,0]},"truffles":{"r":[0.268,-0.284,1.395,0.457,0.218,0.252,-0.689,0,0],"b":[1.349,0.218,1.901,1.077,1.096,-0.223,-0.817,-0.12,0],"c":[1.395,0.138,1.776,1.006,0.993,-0.381,-0.798,-0.02,0]},"cig":{"r":[-0.453,-0.44,2.21,0.361,1.134,-0.289,-0.293,0,0],"d":[1.26,0.442,2.342,-0.889,1.009,0.415,-1.566,0,0],"a":[1.194,0.441,1.994,-0.787,1.228,0.549,-1.241,0.08,0]}};
const ARMK={drink:[[0,'r'],[0.26,'l'],[0.42,'s'],[0.74,'s'],[1,'r']],eat:[[0,'r'],[0.3,'b'],[0.42,'b'],[0.6,'c'],[1,'r']],smoke:[[0,'r'],[0.28,'d'],[0.6,'d'],[0.76,'a'],[1,'r']]};
const SNUSP={"t":[0.224,-0.441,1.288,-0.703,-1.012,-0.224,0.206,0,0],"p":[1.063,0.064,1.387,1.1,0.215,-1.1,-1.364,0,0],"m":[1.452,0.047,2.143,0.901,0.161,-0.112,-0.787,0.12,0]};
const _armV=new Array(9).fill(0);
// blend the arm from where the walk put it (w=0) to a pose (w=1); the head and torso values add to the walk's
function armTo(k,i,v,w){const A=k.userData.arms[i],u=k.userData;if(!v||w<=0)return;const L=(a,b)=>a+(b-a)*w;
  A.sh.rotation.z=L(A.sh.rotation.z,v[0]);A.sh.rotation.x=L(A.sh.rotation.x,v[1]);A.el.rotation.z=L(A.el.rotation.z,v[2]);A.sh.rotation.y=L(A.sh.rotation.y,v[6]);
  if(A.wr){A.wr.rotation.x=L(A.wr.rotation.x,v[3]);A.wr.rotation.y=L(A.wr.rotation.y,v[4]);A.wr.rotation.z=L(A.wr.rotation.z,v[5])}
  u.head.rotation.z+=v[7]*w;u.torso.rotation.z+=v[8]*w}
// play a keyframe track: keys are [time, pose name or null for "where the walk put it"]
function armTrack(k,i,keys,set,t){let j=0;while(j<keys.length-2&&t>keys[j+1][0])j++;const a=keys[j],b=keys[j+1];const s=sstep(0,1,(t-a[0])/Math.max(1e-4,b[0]-a[0]));
  const va=a[1]?set[a[1]]:null,vb=b[1]?set[b[1]]:null;if(!va&&!vb)return;
  if(va&&vb){for(let q=0;q<9;q++)_armV[q]=va[q]+(vb[q]-va[q])*s;armTo(k,i,_armV,1)}else armTo(k,i,va||vb,va?1-s:s)}
// right arm overrides: holding, sipping, throwing, aiming
function itemPose(k,dt){if(k&&P.mode==='foot'&&FISH.on){fishPose(k);return}if(!k||P.mode!=='foot')return;
  if(HELD.snusT>0){HELD.snusT=Math.max(0,HELD.snusT-dt);const t=1-HELD.snusT/2.2;
    armTrack(k,0,[[0,null],[0.2,'t'],[0.82,'t'],[1,null]],SNUSP,t);armTrack(k,1,[[0,null],[0.22,null],[0.36,'p'],[0.46,'p'],[0.62,'m'],[0.8,'m'],[1,null]],SNUSP,t);if(!HELD.kind)return}
  if(!HELD.kind)return;const A=k.userData.arms[1];const I=ITEMS[HELD.kind];const AP=ARMP[HELD.kind];
  const sw=A.sh.rotation.z;
  if(HELD.act>0){HELD.act=Math.max(0,HELD.act-dt);const t=HELD.actKind==='throw'?1-HELD.act/0.45:useT();
    if(HELD.actKind==='throw'){const s=t<0.45?-0.9*t/0.45:-0.9+3.4*(t-0.45)/0.55;A.sh.rotation.z=s;A.el.rotation.z=t<0.45?1.6:1.6-1.4*(t-0.45)/0.55;A.sh.rotation.x=0.15}
    else if(AP){armTrack(k,1,ARMK[I.smoke?'smoke':I.eat?'eat':'drink'],AP,t)}
    else{const e=Math.sin(Math.min(1,t)*Math.PI);A.sh.rotation.z=0.35+0.75*e;A.el.rotation.z=1.25+0.95*e;A.sh.rotation.x=0.25*e}return}
  if(HELD.kind==='pistol'&&keys.use){A.sh.rotation.z=1.5;A.el.rotation.z=0.05;A.sh.rotation.x=0.05;return}
  if(HELD.kind==='rifle'){A.sh.rotation.z=1.35+RIFLE.aimV*0.8;A.el.rotation.z=0.35;A.sh.rotation.x=0.18;return}
  // carrying: the held pose, swinging a little with the stride
  if(AP){armTo(k,1,AP.r,1);A.sh.rotation.z+=sw*0.22;return}
  const walk=Math.abs(P.spd)>0.3;A.sh.rotation.z=walk?sw*0.3+0.3:0.32;A.el.rotation.z=HELD.kind==='cake'?1.35:1.05;A.sh.rotation.x=0.12}

// where each thing sits in the fist: g = height of the grip above the item's base, r = its radius (how far from the palm its axis is), o = extra offset away from the palm
const GRIP={coffee:{g:0.05,r:0.038},mug:{g:0.045,r:0.04},beer:{g:0.08,r:0.033},lattol:{g:0.08,r:0.033},vodka:{g:0.09,r:0.036},cock_blue:{g:0.05,r:0.034},cock_sunrise:{g:0.05,r:0.034},cock_gt:{g:0.05,r:0.034},cock_pina:{g:0.045,r:0.02},milk:{g:0.055,r:0.031},icecream:{g:0.045,r:0.016},bun:{g:0.02,r:0.04},hotdog:{g:0.0,r:0.028},sandwich:{g:0.0,r:0.03},
  truffles:{g:0.0,r:0.03},cake:{g:0.0,r:0.0,o:0.125},puffs:{g:0.075,r:0.024},herring:{g:0.05,r:0.042},sausages:{g:0.0,r:0.03},flowers:{g:0.03,r:0.02},paint:{g:0.15,r:0.0},chart:{g:0.0,r:0.021},
  pistol:{g:0.03,r:0.0,x:0.01},torch:{g:0.0,r:0.022},cig:{g:0.012,r:0.006},fish:{g:0.0,r:0.02},magazine:{g:0.0,r:0.008,x:0.1}};
const _reR=new THREE.Euler();const _ha=new THREE.Vector3(),_hb=new THREE.Vector3(),_hn=new THREE.Vector3(),_hx=new THREE.Vector3(),_hy=new THREE.Vector3(),_hz=new THREE.Vector3(),_hm=new THREE.Matrix4();
// the item hangs off the real hand: upright along the thumb side of the fist, forward along the fingers, so it tilts with the wrist
function gripPlace(m,k){if(!HANDB||!HANDM1||!HANDI1||!HANDP1)return false;const G=GRIP[k]||{g:0.03,r:0.03};
  HANDB.getWorldPosition(_ha);HANDM1.getWorldPosition(_hb);_hx.subVectors(_hb,_ha).normalize();HANDI1.getWorldPosition(_hy);HANDP1.getWorldPosition(_hz);_hy.sub(_hz).normalize();
  _hn.crossVectors(_hy,_hx);if(HANDSIDE==='L')_hn.negate();_hn.normalize();_hy.addScaledVector(_hx,-_hy.dot(_hx)).normalize();_hz.crossVectors(_hx,_hy);
  _hm.makeBasis(_hx,_hy,_hz);m.quaternion.setFromRotationMatrix(_hm);
  m.position.copy(_hb).addScaledVector(_hn,0.014+G.r+(G.o||0)).addScaledVector(_hx,-0.008+(G.x||0)).addScaledVector(_hy,-G.g);return true}
function itemAttach(){const onFoot=P.mode==='foot'&&karl&&karl.visible&&!S.sauna;const m=HELD.mesh;if(typeof placeTin==='function')placeTin(onFoot);
  if(m&&onFoot&&HELD.kind==='rifle'){m.visible=true;handWorld(_iv);const a=P.a,cx=Math.cos(a),cz=Math.sin(a);m.position.set(_iv.x-cx*0.05-cz*0.02,_iv.y+0.02,_iv.z-cz*0.05+cx*0.02);_reR.set(0,-a,RIFLE.aimV,'YZX');m.quaternion.setFromEuler(_reR)}
  else if(m&&onFoot&&gripPlace(m,HELD.kind)){m.visible=true;if(m.userData.lens)m.userData.lens.material.emissiveIntensity=S.torch?2:0}
  else if(m){m.visible=onFoot;if(onFoot){handWorld(_iv);const a=P.a;const cx=Math.cos(a),cz=Math.sin(a);
    // a little in front of the palm
    m.position.set(_iv.x+cx*0.03-cz*0.01,_iv.y-0.05,_iv.z+cz*0.03+cx*0.01);
    let tilt=0;if(HELD.act>0&&HELD.actKind==='use'){const t=useT();tilt=Math.sin(Math.min(1,t)*Math.PI)*1.5}
    _ie.set(0,-a,(HELD.kind==='pistol'||HELD.kind==='torch'||HELD.kind==='chart'?0:tilt));m.quaternion.setFromEuler(_ie);
    if(HELD.kind==='pistol'&&keys.use)m.position.y+=0.02;
    if(m.userData.lens)m.userData.lens.material.emissiveIntensity=S.torch?2:0}}
  const W=HELD.wear;if(!karl)return;const show=karl.visible&&!(P.mode==='car'&&typeof FPV43!=='undefined'&&FPV43.k>0.5);
  if(W.afro||W.crown||W.shades){headWorld(_iv);const a=P.a,cx=Math.cos(a),cz=Math.sin(a);_ie.set(0,-a,0);
    if(W.afro){W.afro.visible=show&&S.look.hair==='afro';W.afro.position.set(_iv.x-cx*0.02,_iv.y+0.13,_iv.z-cz*0.02);W.afro.quaternion.setFromEuler(_ie)}
    if(W.crown){W.crown.visible=show&&!!S.look.crown;W.crown.position.set(_iv.x,_iv.y+(S.look.hair==='afro'?0.25:0.15),_iv.z);W.crown.quaternion.setFromEuler(_ie)}
    if(W.shades){W.shades.visible=show&&!!(S.look.shades||S.shades);const f=SHADE_OFF.f,u=SHADE_OFF.u;W.shades.position.set(_iv.x+cx*f,_iv.y+u,_iv.z+cz*f);W.shades.quaternion.setFromEuler(_ie);W.shades.scale.setScalar(1);
      // once, while he stands still, remember where the glasses sit relative to the head bone; after that they follow every nod and tilt of the head
      if(HEADB){HEADB.updateWorldMatrix(true,false);if(!SHADE_REL&&P.mode==='foot'&&Math.abs(P.spd)<0.05&&!HELD.act){W.shades.updateMatrix();SHADE_REL=new THREE.Matrix4().copy(HEADB.matrixWorld).invert().multiply(W.shades.matrix)}
        if(SHADE_REL){_shM.multiplyMatrices(HEADB.matrixWorld,SHADE_REL);_shM.decompose(W.shades.position,W.shades.quaternion,W.shades.scale)}}}}
  // hair from the model hides under the afro
  const h=karl.userData.hair;if(h&&S.look.hair==='afro'){for(const o of h.long)o.visible=false}}

// ---------- use: F ----------
function itemUse(){if(!HELD.kind&&P.mode==='foot'&&!menuOpen){if(HELD.snusT>0)return;if(S.lastTob==='snus'&&S.snus>0||!(S.cigs>0)&&S.snus>0)takeSnus();else if(S.cigs>0){S.cigs--;give('cig');blip(1400,0.03)}return}
  if(!HELD.kind||P.mode!=='foot'||menuOpen)return;const k=HELD.kind;
  if(k==='rifle'){fireRifle();return}
  if(k==='torch'){S.torch=!S.torch;blip(S.torch?990:660,0.04);return}
  if(k==='pistol')return;// squirting is continuous while F is held
  if(k==='magazine'){if(HELD.act>0)return;HELD.act=1.6;HELD.hold=0;HELD.actKind='use';const L=[['Du bläddrar. Sjömän i randiga tröjor, en novell om en ensam fyrvaktare och kontaktannonser från Murmansk.','You leaf through it. Sailors in striped shirts, a short story about a lonely lighthouse keeper and personal ads from Murmansk.'],['Någon har strukit under en kontaktannons med blyerts: "Ensam matros söker vän för långa promenader i Kronstadt."','Someone has underlined an ad in pencil: "Lonely sailor seeks friend for long walks in Kronstadt."'],['Mittuppslaget är en ubåtskapten i full uniform. Någon har ritat ett hjärta bredvid.','The centrefold is a submarine captain in full uniform. Someone has drawn a heart next to him.']];const l=L[(HELD.readN=(HELD.readN||0)+1)%L.length];toast(tr('Matros nr 3, 1993','Matros no. 3, 1993'),tr(l[0],l[1]),'#f07ab0');return}
  if(HELD.act>0)return;HELD.act=0.45;HELD.actKind='throw';HELD.pend=0.19}
function throwHeld(){if(!HELD.mesh||!HELD.kind)return;const k=HELD.kind,m=HELD.mesh;const a=P.a;const sp=8.5+Math.max(0,P.spd)*0.6;
  HELD.thrown.push({m,k,f:HELD.fish,vx:Math.cos(a)*sp,vy:4.6,vz:Math.sin(a)*sp,spin:6+Math.random()*6,life:60,landed:false,full:HELD.left>0});
  HELD.mesh=null;HELD.kind=null;if(k==='torch')S.torch=false;woosh()}
function woosh(){if(!AC)return;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(1800,t+0.25);const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.08,t+0.08);g.gain.exponentialRampToValueAtTime(0.0001,t+0.3);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.32)}
function splat(x,y,col,n,wet){const h=surfAt(x,y,10);if(AC){const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type=wet?'lowpass':'bandpass';f.frequency.value=wet?1200:900;const g=AC.createGain();g.gain.setValueAtTime(0.12,t);g.gain.exponentialRampToValueAtTime(0.0001,t+(wet?0.35:0.15));s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.4)}
  const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.9});for(let i=0;i<n;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(0.018+Math.random()*0.02,5,4),m);o.position.set(x,Math.max(h,0)+0.05,y);scene.add(o);const a=Math.random()*TAU,v=0.8+Math.random()*2.2;
    HELD.splash.push({o,vx:Math.cos(a)*v,vy:1.5+Math.random()*2.5,vz:Math.sin(a)*v,life:0.7+Math.random()*0.4})}}
const SPLASH_COL={cock_blue:0x2a8ad8,cock_sunrise:0xf08a1a,cock_pina:0xf4ecd6,cock_gt:0xdfeee6,vodka:0xe8eef2,coffee:0x5a3a22,mug:0x6a4630,beer:0xe8c860,lattol:0xe8d880,milk:0x9a6a3a,icecream:0xf2e6d0,paint:0x8a2c20,cake:0x9cc46a,herring:0xe8e0c8,flowers:0xf0a0c0};
const THROW_L={coffee:[['Kaffet målar asfalten brun.','The coffee paints the tarmac brown.']],paint:[['Falu rödfärg överallt. Nu ser marken ut som en stuga.','Falu red everywhere. Now the ground looks like a cottage.']],cake:[['Prinsesstårtan landar med marsipanen nedåt. Som alltid.','The princess cake lands marzipan side down. As always.']],
  herring:[['Burken går sönder. Det kommer lukta sill här till jul.','The jar breaks. It will smell of herring here until Christmas.']],flowers:[['Pionerna sprids i en båge. Nästan romantiskt.','The peonies scatter in an arc. Almost romantic.']],beer:[['Flaskan klirrar. Panten är förlorad.','The bottle clinks. There goes the deposit.']],
  _:[['Ingen ser dig skräpa ner. Det känns ändå fel.','Nobody sees you littering. It still feels wrong.'],['Snyggt kast. Ingen applåderar.','Nice throw. Nobody applauds.'],['Det landar med en duns i tystnaden.','It lands with a thud in the silence.']]};
function updateThrown(dt){for(let i=HELD.thrown.length-1;i>=0;i--){const T=HELD.thrown[i],m=T.m;T.life-=dt;if(T.life<=0){scene.remove(m);HELD.thrown.splice(i,1);continue}if(T.landed){if(T.k==='fish'&&T.flop>0){T.flop-=dt;m.position.y=T.base+Math.abs(Math.sin(T.flop*9))*0.07*Math.min(1,T.flop);m.rotation.y+=Math.sin(T.flop*13)*dt*3}continue}
    T.vy-=9.8*dt;m.position.x+=T.vx*dt;m.position.y+=T.vy*dt;m.position.z+=T.vz*dt;m.rotation.z+=T.spin*dt;m.rotation.x+=T.spin*0.3*dt;
    const x=m.position.x,y=m.position.z;const g=groundAt(x,y);const s=surfAt(x,y,m.position.y+0.3);const hitB=buildingAt(x,y,0.05);
    if(hitB&&m.position.y<s+6){T.vx*=-0.3;T.vz*=-0.3}
    if(m.position.y<=Math.max(s,g<0?0:s)){T.landed=true;const wet=g<-0.3&&!onPier(x,y);const col=SPLASH_COL[T.k];
      if(wet){splat(x,y,0xcfe4f2,14,true);scene.remove(m);HELD.thrown.splice(i,1);if(T.k==='fish'){FISH.back++;ripple(x,y,1.1);const sp=FISH_SP.find(q=>q.id===(T.f&&T.f.sp))||FISH_SP[0];const L=[['simmar iväg med ett slag med stjärten.','swims off with a flick of its tail.'],['försvinner ner i det mörka vattnet.','disappears into the dark water.'],['står still en sekund, sen är den borta.','hangs still for a second, then it is gone.']][FISH.back%3];toast(tr('Tillbaka i havet','Back in the sea'),tr(`Din ${sp.sv} ${L[0]}`,`Your ${sp.en} ${L[1]}`),'#7ad0ff')}else toast(tr('Plask','Splash'),tr('Det sjunker till botten. Gäddorna får något att undra över.','It sinks to the bottom. The pike will have something to wonder about.'));continue}
      if(col&&(ITEMS[T.k].drink?T.full:true))splat(x,y,col,T.k==='paint'?22:12,false);else splat(x,y,0x9a9080,5,false);
      m.position.y=s+0.03;m.rotation.set(Math.PI/2*(T.k==='pistol'?0:1),m.rotation.y,0);if(T.k==='herring'||T.k==='beer'||T.k==='cake'||T.k==='icecream'){m.scale.set(1,0.35,1)}
      if(T.k==='fish'){T.base=m.position.y;T.flop=5;toast(tr('Sprattel','Flop'),tr('Fisken hamnade på land. Plocka upp den med E och försök igen, mot vattnet.','The fish landed on dry ground. Pick it up with E and try again, towards the water.'),'#7ad0ff');continue}
      const L=THROW_L[T.k]||THROW_L._;const l=L[(Math.random()*L.length)|0];toast(tr('Kast','Throw'),tr(l[0],l[1]),'#ffd84a')}}
  for(let i=HELD.splash.length-1;i>=0;i--){const p=HELD.splash[i];p.life-=dt;if(p.life<=0){scene.remove(p.o);HELD.splash.splice(i,1);continue}p.vy-=9.8*dt;p.o.position.x+=p.vx*dt;p.o.position.y+=p.vy*dt;p.o.position.z+=p.vz*dt;const g=surfAt(p.o.position.x,p.o.position.z,p.o.position.y+0.2);if(p.o.position.y<g){p.o.position.y=g+0.01;p.vx*=0.3;p.vz*=0.3;p.vy=0}}}
// the water pistol: a stream of droplets while F is held
let DROPM=null,dropAcc=0,squirtT=0;
function updatePistol(dt){if(HELD.kind!=='pistol'||P.mode!=='foot'||!keys.use||!HELD.mesh){dropAcc=0;return}
  if(!DROPM)DROPM=new THREE.MeshStandardMaterial({color:0xbfe2ff,roughness:0.05,metalness:0.1,transparent:true,opacity:0.7});
  dropAcc+=dt*40;const a=P.a,cx=Math.cos(a),cz=Math.sin(a);const m=HELD.mesh.position;
  while(dropAcc>1){dropAcc--;const o=new THREE.Mesh(new THREE.SphereGeometry(0.014,5,4),DROPM);o.position.set(m.x+cx*0.18,m.y+0.07,m.z+cz*0.18);scene.add(o);const sp=9+Math.random()*0.8,j=(Math.random()-0.5)*0.05;
    HELD.drops.push({o,vx:Math.cos(a+j)*sp,vy:1.2+Math.random()*0.4,vz:Math.sin(a+j)*sp,life:1.6})}
  squirtT-=dt;if(squirtT<=0&&AC){squirtT=0.12;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=2500;const g=AC.createGain();g.gain.setValueAtTime(0.025,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.12);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.13)}}
function updateDrops(dt){for(let i=HELD.drops.length-1;i>=0;i--){const d=HELD.drops[i];d.life-=dt;d.vy-=9.8*dt;d.o.position.x+=d.vx*dt;d.o.position.y+=d.vy*dt;d.o.position.z+=d.vz*dt;
    const g=surfAt(d.o.position.x,d.o.position.z,d.o.position.y+0.3);if(d.life<=0||d.o.position.y<Math.max(g,0)){
      // squirted animals run away
      if(typeof ANIMALS!=='undefined')for(const A of ANIMALS){if(A.st!=='flee'&&Math.hypot(A.x-d.o.position.x,A.y-d.o.position.z)<3){A.st='flee';A.t=5;const aw=Math.atan2(A.y-P.y,A.x-P.x);const x=A.x+Math.cos(aw)*60,y=A.y+Math.sin(aw)*60;if(animalOK(A,x,y)){A.tx=x;A.ty=y}else{A.tx=A.x;A.ty=A.y}}}
      scene.remove(d.o);HELD.drops.splice(i,1)}}}

// sipping and biting on their own every few seconds while standing or walking
const SIP_L={cock_blue:['Söt och blå som en glasspinne. Smakar mest Sockerdricka.','Sweet and blue like an ice lolly. Tastes mostly of lemonade.'],cock_sunrise:['Apelsin, grenadin och tequila. Det känns som Ibiza fast det är Vaxholm.','Orange, grenadine and tequila. It feels like Ibiza even though it is Vaxholm.'],cock_pina:['Kokos och ananas. Paraplyet kittlar dig i näsan.','Coconut and pineapple. The umbrella tickles your nose.'],cock_gt:['Bitter och kall. Limen gör det.','Bitter and cold. The lime does it.'],vodka:['Det bränner hela vägen ner. Någon har skrivit "За Родину" på etiketten med kulspetspenna.','It burns all the way down. Someone has written "За Родину" on the label in biro.'],coffee:['Starkt och lite bränt. Precis som på jobbet.','Strong and a bit burnt. Just like at work.'],mug:['Grädden fastnar i mustaschen du inte har.','The cream sticks to the moustache you do not have.'],lattol:['Två komma åtta procent. Smakar som en tisdag.','Two point eight per cent. Tastes like a Tuesday.'],beer:['Ljummen. Men den är gratis, nästan.','Lukewarm. But it is almost free.'],milk:['Pucko. Smaken av varje skolutflykt.','Chocolate milk. The taste of every school trip.'],
  cig:['Prince. Det river i halsen och smakar 1994.','Prince. It scratches your throat and tastes of 1994.'],icecream:['Det droppar på morgonrocken.','It drips onto the dressing gown.'],bun:['Kardemumma. Mormor hade godkänt.','Cardamom. Grandma would approve.'],hotdog:['Senapen hamnar på kinden.','The mustard ends up on your cheek.'],sandwich:['Dillen fastnar mellan tänderna.','The dill gets stuck between your teeth.'],truffles:['En till. Bara en till.','One more. Just one more.']};
function updateConsume(dt){const k=HELD.kind;if(!k||P.mode!=='foot')return;const I=ITEMS[k];if(!(I.drink||I.eat||I.smoke)||HELD.left<=0)return;if(HELD.act>0)return;HELD.sipT-=dt;if(HELD.sipT>0)return;
  HELD.sipT=6+Math.random()*4;HELD.act=1.6;HELD.hold=0;HELD.actKind='use';HELD.left--;if(I.alc)drinkAlc(I.alc);if(I.smoke){setTimeout(()=>{if(HELD.kind===k)exhale()},1300)}
  if(!I.smoke&&typeof VOX==='undefined')setTimeout(()=>{if(AC){const t=AC.currentTime;const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(I.drink?220:160,t);o.frequency.exponentialRampToValueAtTime(I.drink?140:90,t+0.12);g.gain.setValueAtTime(0.05,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.15);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.16)}},650);
  if(HELD.left===I.drink-1||HELD.left===I.eat-1){const l=SIP_L[k];if(l&&Math.random()<0.7)toast(tr(ITEMS[k].sv[0].toUpperCase()+ITEMS[k].sv.slice(1),ITEMS[k].en[0].toUpperCase()+ITEMS[k].en.slice(1)),tr(l[0],l[1]))}
  if(I.eat&&HELD.mesh){const s=0.35+0.65*HELD.left/I.eat;HELD.mesh.scale.setScalar(s)}
  if(I.smoke&&HELD.mesh&&HELD.mesh.userData.burn){const f=HELD.left/I.smoke;HELD.mesh.userData.burn.scale.y=0.25+0.75*f;HELD.mesh.userData.tip.position.y=HELD.mesh.userData.tip0*(0.25+0.75*f)+0.02}
  if(HELD.left<=0&&I.smoke){setTimeout(()=>{if(HELD.kind===k){dropHeld();toast(tr('Fimpen','The butt'),S.cigs>0?tr(`Du trampar ut fimpen. ${S.cigs} kvar i paketet, F tänder en ny.`,`You stub it out with your heel. ${S.cigs} left in the pack, F lights another.`):tr('Du trampar ut fimpen. Paketet är tomt.','You stub it out with your heel. The pack is empty.'))}},1800);return}
  if(HELD.left<=0){if(I.eat){setTimeout(()=>{if(HELD.kind===k){dropHeld();toast(tr('Uppätet','All gone'),tr('Inte en smula kvar.','Not a crumb left.'))}},1500)}
    else toast(tr('Tom','Empty'),tr(`Din ${ITEMS[k].sv} är slut. F för att kasta.`,`Your ${ITEMS[k].en} is finished. F to throw.`))}}

function updateItems(dt){if(HELD.pend>0){HELD.pend-=dt;if(HELD.pend<=0)throwHeld()}const u=!!keys.use;if(u&&!HELD.useWas)itemUse();HELD.useWas=u;updatePistol(dt);updateDrops(dt);updateThrown(dt);updateConsume(dt);updateFishing(dt)}

// ================= fishing from any jetty: E casts, E again when the float dips, F throws the fish back =================
const FISH_SP=[
  {id:'abborre',sv:'abborre',en:'perch',p:38,w:[0.08,0.9],L:[0.14,0.34],col:0x6f7a3a,belly:0xd8d0a0,fin:0xd8642a,d:0.3,bars:1},
  {id:'mort',sv:'mört',en:'roach',p:24,w:[0.05,0.45],L:[0.12,0.3],col:0x9aa2a0,belly:0xe8e8e0,fin:0xc0403a,d:0.27},
  {id:'stromming',sv:'strömming',en:'Baltic herring',p:16,w:[0.02,0.08],L:[0.12,0.19],col:0x4a6478,belly:0xdfe6ea,fin:0x8a9aa4,d:0.2},
  {id:'gadda',sv:'gädda',en:'pike',p:10,w:[0.8,6.5],L:[0.45,0.95],col:0x5a6636,belly:0xe0dcb8,fin:0x8a7a3a,d:0.15,back:1},
  {id:'braxen',sv:'braxen',en:'bream',p:7,w:[0.4,3],L:[0.3,0.55],col:0x8a7a4c,belly:0xc8b884,fin:0x5a5040,d:0.4},
  {id:'gos',sv:'gös',en:'zander',p:4,w:[0.5,3.5],L:[0.35,0.65],col:0x7c8670,belly:0xe4e0d0,fin:0x6a6e5e,d:0.2,bars:1},
  {id:'oring',sv:'havsöring',en:'sea trout',p:1,w:[1,4.5],L:[0.45,0.75],col:0x9aa6ae,belly:0xf0f0ec,fin:0x7a868c,d:0.24}];
ITEMS.fish={sv:'fisk',en:'fish'};
const FISH={on:false,st:'',t:0,x:0,y:0,bx:0,by:0,bh:0,biteIn:0,biteT:0,rod:null,line:null,bob:null,n:0,back:0,spot:null,spotAt:{x:1e9,y:0,a:0}};
function makeFishMesh(f){const sp=FISH_SP.find(s=>s.id===f.sp)||FISH_SP[0];const L=f.L,D=L*sp.d,W=D*0.55;const g=new THREE.Group();
  const body=mat(sp.col,{roughness:0.35,metalness:0.25}),bel=mat(sp.belly,{roughness:0.4,metalness:0.2}),fin=mat(sp.fin,{roughness:0.6});
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.5,16,10),body);b.scale.set(L*0.82,D,W);g.add(b);
  const bb=new THREE.Mesh(new THREE.SphereGeometry(0.5,16,10),bel);bb.scale.set(L*0.74,D*0.7,W*0.94);bb.position.y=-D*0.15;g.add(bb);
  const tail=new THREE.Mesh(new THREE.ConeGeometry(D*0.45,L*0.22,4),fin);tail.rotation.z=-Math.PI/2;tail.scale.set(1,1,0.22);tail.position.x=-L*0.48;g.add(tail);
  const df=new THREE.Mesh(new THREE.BoxGeometry(L*(sp.back?0.12:0.26),D*0.32,W*0.12),fin);df.position.set(sp.back?-L*0.26:L*0.02,D*0.5,0);g.add(df);
  for(const z of [-1,1]){const pf=new THREE.Mesh(new THREE.BoxGeometry(L*0.1,D*0.05,W*0.5),fin);pf.position.set(L*0.18,-D*0.25,z*W*0.45);pf.rotation.x=z*0.5;g.add(pf);
    const e=new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.004,D*0.08),8,6),mat(0x101010,{roughness:0.2}));e.position.set(L*0.32,D*0.1,z*W*0.3);g.add(e)}
  if(sp.bars){const dk=mat(0x2a3020,{roughness:0.5});for(let i=0;i<5;i++){const x=L*(-0.2+i*0.095);const e=Math.sqrt(Math.max(0.05,1-(x/(L*0.41))**2));const o=new THREE.Mesh(new THREE.BoxGeometry(L*0.035,D*0.6*e,W*1.03*e),dk);o.position.set(x,D*0.12,0);g.add(o)}}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
// how far through a sip or bite (0..1, the mouth at 0.5); HELD.hold keeps it at the mouth longer
function useT(){const h=HELD.hold||0,e=1.6+h-HELD.act;return e<0.8?e/1.6:e<0.8+h?0.5:(e-h)/1.6}
function giveFish(f){const h=HELD.hint;HELD.hint=true;HELD.fish=f;give('fish');HELD.hint=h}
function makeRod(){const g=new THREE.Group();const blank=mat(0x23252b,{roughness:0.35,metalness:0.25}),cork=mat(0xb8905a,{roughness:0.9});
  const r=new THREE.Mesh(new THREE.CylinderGeometry(0.0035,0.011,2.5,6),blank);r.position.y=1.15;g.add(r);
  const h=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.015,0.34,8),cork);h.position.y=0.02;g.add(h);
  const reel=new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.032,0.04,12),mat(0x9a9a98,{metalness:0.7,roughness:0.3}));reel.rotation.x=Math.PI/2;reel.position.set(0,0.24,-0.045);g.add(reel);
  for(let i=1;i<5;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(0.008-i*0.001,0.0015,4,8),mat(0xb0b0b0,{metalness:0.8}));ring.position.set(0,0.4+i*0.45,-0.014);g.add(ring)}
  return g}
function makeBob(){const g=new THREE.Group();const r=0.045;const top=new THREE.Mesh(new THREE.SphereGeometry(r,12,6,0,TAU,0,Math.PI/2),mat(0xe0201a,{roughness:0.4}));g.add(top);
  const bot=new THREE.Mesh(new THREE.SphereGeometry(r,12,6,0,TAU,Math.PI/2,Math.PI/2),mat(0xf6f4ee,{roughness:0.4}));g.add(bot);
  const st=new THREE.Mesh(new THREE.CylinderGeometry(0.004,0.004,0.09,5),mat(0xe0201a));st.position.y=0.07;g.add(st);return g}
function fishSpot(){if(P.mode!=='foot'||!onPier(P.x,P.y))return null;
  if(Math.hypot(P.x-FISH.spotAt.x,P.y-FISH.spotAt.y)<0.25&&Math.abs(P.a-FISH.spotAt.a)<0.15)return FISH.spot;
  let best=null,bs=-9;for(let k=0;k<24;k++){const a=k/24*TAU,c=Math.cos(a),s=Math.sin(a);let d0=null;for(let d=0.5;d<=4.5;d+=0.5)if(!onPier(P.x+c*d,P.y+s*d)){d0=d;break}if(d0===null)continue;
    let ok=true;for(const d of [d0+0.3,d0+2.5,d0+5]){const x=P.x+c*d,y=P.y+s*d;if(onPier(x,y)||groundAt(x,y)>-0.3||buildingAt(x,y,0.2)){ok=false;break}}if(!ok)continue;
    const sc=Math.cos(a-P.a)-d0*0.1;if(sc>bs){bs=sc;best={a,d0}}}
  FISH.spotAt={x:P.x,y:P.y,a:P.a};FISH.spot=best;return best}
function fishNear(){if(P.mode!=='foot')return null;
  if(FISH.on)return {kind:'fish',prio:true,label:FISH.st==='bite'?tr('Dra upp!','Strike!'):tr('Veva in','Reel in')};
  for(const T of HELD.thrown)if(T.k==='fish'&&T.landed&&Math.hypot(T.m.position.x-P.x,T.m.position.z-P.y)<1.8)return {kind:'pickfish',T,label:tr('Plocka upp fisken','Pick up the fish')};
  const s=fishSpot();if(!s)return null;
  return {kind:'fish',label:HELD.kind==='fish'?tr('Fiska (F kastar tillbaka fisken först)','Fish (F throws the fish back first)'):HELD.kind?tr('Fiska (händerna är fulla, F kastar)','Fish (hands full, F throws)'):tr('Fiska','Fish')}}
function fishAct(){if(!FISH.on){if(HELD.kind){toast(tr('Händerna är fulla','Hands full'),HELD.kind==='fish'?tr('Kasta tillbaka fisken i havet med F först.','Throw the fish back into the sea with F first.'):tr('Släpp det du håller med F först.','Let go of what you are holding with F first.'));return}
    const s=fishSpot();if(!s)return;startFish(s);return}
  if(FISH.st==='bite'){catchFish();return}
  stopFish(false)}
function startFish(s){if(!FISH.rod){FISH.rod=makeRod();FISH.bob=makeBob();const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(16*3),3));FISH.line=new THREE.Line(lg,new THREE.LineBasicMaterial({color:0xe8e8e8,transparent:true,opacity:0.55}));FISH.line.frustumCulled=false;scene.add(FISH.rod,FISH.bob,FISH.line)}
  P.a=s.a;P.spd=0;const c=Math.cos(s.a),sn=Math.sin(s.a);let dist=s.d0+4+Math.random()*4;for(;dist>s.d0+1.2;dist-=0.5){const x=P.x+c*dist,y=P.y+sn*dist;if(groundAt(x,y)<-0.35&&!onPier(x,y))break}
  FISH.x=P.x+c*dist;FISH.y=P.y+sn*dist;FISH.on=true;FISH.st='cast';FISH.t=0;FISH.biteIn=(fishHour()?2:4)+Math.random()*(fishHour()?5:9);FISH.rod.visible=FISH.bob.visible=FISH.line.visible=true;woosh()}
function stopFish(quiet){FISH.on=false;FISH.st='';if(FISH.rod){FISH.rod.visible=FISH.bob.visible=FISH.line.visible=false}if(!quiet)blip(520,0.05)}
function fmtKg(w){if(w<1)return Math.round(w*1000/10)*10+' g';const s=w.toFixed(1);return (LANG==='sv'?s.replace('.',','):s)+' kg'}
function catchFish(){let tot=0;const dusk=fishHour();const ws=FISH_SP.map(s=>s.p*(dusk&&(s.id==='gadda'||s.id==='gos')?2:1));for(const w of ws)tot+=w;let r=Math.random()*tot,sp=FISH_SP[0];for(let i=0;i<ws.length;i++){r-=ws[i];if(r<=0){sp=FISH_SP[i];break}}
  const u=Math.pow(Math.random(),2.2);const w=sp.w[0]+(sp.w[1]-sp.w[0])*u;const L=sp.L[0]+(sp.L[1]-sp.L[0])*Math.cbrt(u);FISH.n++;
  stopFish(true);giveFish({sp:sp.id,w,L});ripple(FISH.x,FISH.y,0.8);if(AC)splash(FISH.x,FISH.y,0.5);blip(660,0.05);setTimeout(()=>blip(990,0.07),120);
  const big=w>2.5;toast(tr(big?'Storfångst!':'Napp!',big?'Big catch!':'Got one!'),tr(`En ${sp.sv} på ${fmtKg(w)}. ${FISH.n===1?'Din första fisk. ':''}F kastar tillbaka den i havet.`,`A ${sp.en}, ${fmtKg(w)}. ${FISH.n===1?'Your first fish. ':''}F throws it back into the sea.`),'#7ad0ff')}
function pickFish(T){const i=HELD.thrown.indexOf(T);if(i<0||HELD.kind)return;HELD.thrown.splice(i,1);scene.remove(T.m);giveFish(T.f);blip(500,0.05)}
const _fv=new THREE.Vector3(),_fu=new THREE.Vector3(0,1,0),_fq=new THREE.Quaternion();
function updateFishing(dt){if(!FISH.on)return;if(P.mode!=='foot'||keys.up||keys.down||menuOpen||S.sauna||!S.playing){stopFish(true);return}
  FISH.t+=dt;const t=FISH.t;handWorld(_iv);const a=P.a;let el=0.62;
  if(FISH.st==='cast')el=t<0.25?0.62+0.9*t/0.25:Math.max(0.45,1.52-1.07*Math.min(1,(t-0.25)/0.2));else if(FISH.st==='bite')el=0.78+Math.sin(t*30)*0.05;
  _fv.set(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el));FISH.rod.position.copy(_iv);_fq.setFromUnitVectors(_fu,_fv);FISH.rod.quaternion.copy(_fq);
  const tx=_iv.x+_fv.x*2.4,ty=_iv.y+_fv.y*2.4,tz=_iv.z+_fv.z*2.4;let bx,by,bz;
  if(FISH.st==='cast'){const u=clamp((t-0.3)/0.75,0,1);bx=lerp(tx,FISH.x,u);bz=lerp(tz,FISH.y,u);by=lerp(ty,0.02,u)+Math.sin(Math.PI*u)*2.2;if(u>=1){FISH.st='wait';FISH.t=0;ripple(FISH.x,FISH.y,0.45);if(AC)splash(FISH.x,FISH.y,0.25)}}
  else if(FISH.st==='wait'){bx=FISH.x;bz=FISH.y;by=0.02+Math.sin(CLOCK.t*2.1)*0.012;FISH.biteIn-=dt;
    if(FISH.biteIn<1.2&&FISH.biteIn>0&&Math.sin(t*17)>0.96)by-=0.02;
    if(FISH.biteIn<=0){FISH.st='bite';FISH.t=0;FISH.biteT=1.3+Math.random()*0.7;ripple(FISH.x,FISH.y,0.6);if(AC)splash(FISH.x,FISH.y,0.35);blip(880,0.05)}}
  else if(FISH.st==='bite'){bx=FISH.x+Math.sin(t*7)*0.08;bz=FISH.y+Math.cos(t*5)*0.08;by=-0.06+Math.sin(t*24)*0.035;FISH.biteT-=dt;
    if(FISH.biteT<=0){FISH.st='wait';FISH.t=0;FISH.biteIn=3+Math.random()*8;if(Math.random()<0.6)toast(tr('Den slank','It got away'),tr('Flötet guppar upp igen. Var snabbare med E nästa gång.','The float bobs back up. Be quicker with E next time.'))}}
  FISH.bob.position.set(bx,by,bz);
  const pa=FISH.line.geometry.attributes.position;const sag=FISH.st==='bite'?0.02:FISH.st==='cast'?0.05:0.35;for(let i=0;i<16;i++){const s=i/15;pa.setXYZ(i,lerp(tx,bx,s),lerp(ty,by+0.05,s)-Math.sin(Math.PI*s)*sag*Math.min(1,Math.hypot(bx-tx,bz-tz)/4),lerp(tz,bz,s))}pa.needsUpdate=true}
function fishPose(k){const A=k.userData.arms[1];const t=FISH.t;let s=0.95,e=0.7;if(FISH.st==='cast'){s=t<0.25?0.95+0.9*t/0.25:Math.max(0.95,1.85-0.9*Math.min(1,(t-0.25)/0.2));e=t<0.25?1.4:0.7}else if(FISH.st==='bite'){s=1.15;e=0.9}
  A.sh.rotation.z=s;A.el.rotation.z=e;A.sh.rotation.x=0.12}
