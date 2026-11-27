
// ================= things you buy: carried in the hand, used with F =================
// One item at a time in the right hand. Drinks are sipped, food is eaten in bites, F throws it
// (or squirts the water pistol, or switches the torch). Wearables (crown, sunglasses, afro wig) sit on the head.
const ITEMS={
  coffee:{sv:'kaffe',en:'coffee',drink:6},mug:{sv:'varm choklad',en:'hot chocolate',drink:5},beer:{sv:'öl',en:'beer',drink:6},milk:{sv:'Pucko',en:'chocolate milk',drink:4},
  icecream:{sv:'glass',en:'ice cream',eat:5},bun:{sv:'bulle',en:'bun',eat:4},hotdog:{sv:'korv med bröd',en:'hot dog',eat:4},sandwich:{sv:'laxmacka',en:'salmon sandwich',eat:4},truffles:{sv:'tryffelask',en:'box of truffles',eat:6},
  cake:{sv:'prinsesstårta',en:'princess cake'},puffs:{sv:'Kalaspuffar',en:'cereal bag'},herring:{sv:'sillburk',en:'jar of herring'},sausages:{sv:'korvpaket',en:'pack of sausages'},
  flowers:{sv:'pionbukett',en:'bouquet of peonies'},paint:{sv:'rödfärgsburk',en:'tin of red paint'},chart:{sv:'sjökort',en:'chart'},
  pistol:{sv:'vattenpistol',en:'water pistol'},torch:{sv:'ficklampa',en:'torch'}};
const GIVE_RULES=[[/vattenpistol|water pistol/,'pistol'],[/varm choklad|hot chocolate/,'mug'],[/kaffe|coffee/,'coffee'],[/toast skagen/,'beer'],[/pucko|chocolate milk/,'milk'],[/\bglass\b|ice cream/,'icecream'],
  [/tryffl|truffle/,'truffles'],[/gravad lax|salmon sandwich/,'sandwich'],[/sill |herring/,'herring'],[/prinsesstårta|princess cake/,'cake'],[/kalaspuff|puffed/,'puffs'],[/midsommarkrans|flower crown/,'@crown'],
  [/pioner|peonies/,'flowers'],[/ficklampa|torch/,'torch'],[/rödfärg|red paint/,'paint'],[/solglasögon|sunglasses/,'@shades'],[/sjökort|take a chart/,'chart'],[/grillkol|charcoal/,'sausages'],
  [/grilla en korv|grill a sausage/,'hotdog'],[/bulle|\bbun/,'bun']];
const HELD={kind:null,mesh:null,left:0,sipT:4,act:0,actKind:'',thrown:[],drops:[],splash:[],useWas:false,hint:false,wear:{crown:null,shades:null,afro:null}};
function giveFor(label){const l=(label||'').toLowerCase();for(const [re,k] of GIVE_RULES)if(re.test(l)){if(k[0]==='@')wear(k.slice(1));else give(k);return}}
function give(k){const I=ITEMS[k];if(!I)return;if(HELD.mesh){scene.remove(HELD.mesh)}HELD.kind=k;HELD.mesh=makeItemMesh(k);scene.add(HELD.mesh);HELD.left=I.drink||I.eat||0;HELD.sipT=2.5;HELD.act=0;
  if(k==='torch')S.torch=true;
  if(!HELD.hint){HELD.hint=true;setTimeout(()=>toast(tr('I handen','In your hand'),k==='pistol'?tr('Håll F för att spruta.','Hold F to squirt.'):k==='torch'?tr('F tänder och släcker.','F switches it on and off.'):tr('F kastar den. Dryck och mat tar du klunkar och tuggor av av dig själv.','F throws it. You sip drinks and bite food on your own.'),'#ffd84a'),900)}}
function wear(w){S.look[w]=true;if(w==='shades')S.shades=true;applyWear()}
function dropHeld(){if(HELD.mesh)scene.remove(HELD.mesh);HELD.mesh=null;HELD.kind=null;S.torch=false}

// ---------- meshes ----------
function lathe(pts,m,seg){const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg||18);const o=new THREE.Mesh(g,m);o.castShadow=true;return o}
function sph(r,m,x,y,z,sx,sy,sz){const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,9),m);o.position.set(x||0,y||0,z||0);o.scale.set(sx||1,sy||1,sz||1);o.castShadow=true;return o}
function cyl(r0,r1,h,m,x,y,z,seg){const o=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,seg||14),m);o.position.set(x||0,y||0,z||0);o.castShadow=true;return o}
function labelTex(bg,fg,txt,w,h){const c=document.createElement('canvas');c.width=w||128;c.height=h||64;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.font=`bold ${Math.round(c.height*0.42)}px Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,c.width/2,c.height/2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function makeItemMesh(k){const g=new THREE.Group();const wht=mat(0xf2f0ea,{roughness:0.55});
  if(k==='coffee'){g.add(lathe([[0,0],[0.03,0],[0.042,0.11],[0.0001,0.11]],wht));const band=cyl(0.04,0.036,0.035,mat(0xb0281e,{roughness:0.6}),0,0.055,0);band.scale.set(1.02,1,1.02);g.add(band);g.add(cyl(0.045,0.045,0.012,mat(0xf6f6f2,{roughness:0.4}),0,0.115,0))}
  else if(k==='mug'){g.add(lathe([[0,0],[0.038,0],[0.04,0.09],[0.034,0.09],[0.032,0.012],[0,0.012]],wht));g.add(sph(0.036,mat(0xfbf8ef,{roughness:0.8}),0,0.09,0,1,0.45,1));const h=new THREE.Mesh(new THREE.TorusGeometry(0.022,0.007,6,12,Math.PI),wht);h.rotation.z=-Math.PI/2;h.position.set(0.04,0.045,0);g.add(h)}
  else if(k==='beer'||k==='milk'){const gl=new THREE.MeshStandardMaterial({color:k==='beer'?0x5a2e0c:0xd9b27a,roughness:0.15,metalness:0.1,transparent:true,opacity:0.92});
    g.add(lathe(k==='beer'?[[0,0],[0.032,0],[0.033,0.13],[0.03,0.16],[0.013,0.2],[0.013,0.235],[0,0.235]]:[[0,0],[0.03,0],[0.031,0.1],[0.016,0.135],[0.016,0.15],[0,0.15]],gl));
    const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.0335,0.0335,0.05,16,1,true),new THREE.MeshStandardMaterial({map:labelTex(k==='beer'?'#f2e6c4':'#f4d21c',k==='beer'?'#1b3a7a':'#6a2c12',k==='beer'?'PILS':'PUCKO'),roughness:0.6}));lb.position.y=k==='beer'?0.07:0.055;g.add(lb);
    g.add(cyl(0.015,0.015,0.01,mat(k==='beer'?0xc9b23a:0xd23a20,{metalness:0.6,roughness:0.4}),0,k==='beer'?0.238:0.153,0))}
  else if(k==='icecream'){g.add(lathe([[0.0001,0],[0.03,0.11],[0,0.11]],mat(0xc48a48,{roughness:0.9}),12));g.add(sph(0.034,mat(0xf6e8c8,{roughness:0.7}),0,0.12,0));g.add(sph(0.03,mat(0xe9a8b4,{roughness:0.7}),0.005,0.16,0))}
  else if(k==='bun'){const b=mat(0xb8763a,{roughness:0.85});const t=new THREE.Mesh(new THREE.TorusGeometry(0.03,0.018,8,16),b);t.rotation.x=Math.PI/2;t.position.y=0.02;g.add(t);g.add(sph(0.022,b,0,0.025,0,1,0.8,1));for(let i=0;i<7;i++)g.add(sph(0.004,mat(0xf4f2ec),Math.cos(i)*0.03,0.04,Math.sin(i*1.7)*0.03))}
  else if(k==='hotdog'){const br=mat(0xd8a868,{roughness:0.85});const bb=new THREE.Mesh(new THREE.CapsuleGeometry(0.025,0.1,4,8),br);bb.rotation.z=Math.PI/2;bb.scale.set(1,1,0.8);g.add(bb);const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.016,0.13,4,8),mat(0xa84a2a,{roughness:0.5}));s.rotation.z=Math.PI/2;s.position.y=0.018;g.add(s);const mu=new THREE.Mesh(new THREE.CapsuleGeometry(0.005,0.1,3,6),mat(0xe8c020));mu.rotation.z=Math.PI/2;mu.position.y=0.034;g.add(mu)}
  else if(k==='sandwich'){const br=mat(0x7a5232,{roughness:0.9});const b1=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.016,0.08),br);g.add(b1);const f=new THREE.Mesh(new THREE.BoxGeometry(0.115,0.012,0.085),mat(0xf08a6a,{roughness:0.5}));f.position.y=0.014;g.add(f);const d=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.006,0.07),mat(0x4a8a3a));d.position.y=0.022;g.add(d)}
  else if(k==='truffles'){const bx2=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.035,0.08),mat(0x3a1a12,{roughness:0.5}));g.add(bx2);const r=new THREE.Mesh(new THREE.BoxGeometry(0.122,0.012,0.082),mat(0xc8a040,{metalness:0.7,roughness:0.3}));r.position.y=0.01;g.add(r)}
  else if(k==='cake'){g.add(cyl(0.13,0.13,0.01,wht,0,0,0,24));g.add(sph(0.1,mat(0x9cc46a,{roughness:0.6}),0,0.01,0,1,0.75,1));g.add(sph(0.018,mat(0xe86a8a,{roughness:0.5}),0,0.085,0))}
  else if(k==='puffs'){const m2=new THREE.MeshStandardMaterial({map:labelTex('#f2c41a','#c0281e','PUFFAR',128,160),roughness:0.6});g.add(new THREE.Mesh(new THREE.BoxGeometry(0.1,0.15,0.04),m2));g.children[0].position.y=0.075}
  else if(k==='herring'){g.add(lathe([[0,0],[0.04,0],[0.042,0.09],[0.03,0.1],[0,0.1]],new THREE.MeshStandardMaterial({color:0xdfe8e0,roughness:0.1,transparent:true,opacity:0.6})));g.add(cyl(0.032,0.032,0.015,mat(0xd0b030,{metalness:0.6,roughness:0.4}),0,0.105,0));g.add(cyl(0.035,0.035,0.07,mat(0xd8d0b8,{roughness:0.8}),0,0.04,0))}
  else if(k==='sausages'){const m2=new THREE.MeshStandardMaterial({map:labelTex('#c02a20','#fff2d0','GRILLKORV',160,80),roughness:0.5});const o=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.04,0.08),m2);g.add(o)}
  else if(k==='flowers'){const st=mat(0x3e7a2e,{roughness:0.8});const c=cyl(0.012,0.03,0.28,st,0,0.06,0,8);g.add(c);const pk=[0xf0a0c0,0xe06a90,0xf8d0e0,0xffffff];for(let i=0;i<9;i++){const a=i*2.4,r=i?0.045:0;g.add(sph(0.032,mat(pk[i%4],{roughness:0.8}),Math.cos(a)*r,0.22+(i%3)*0.015,Math.sin(a)*r,1,0.8,1))}g.add(cyl(0.034,0.03,0.06,new THREE.MeshStandardMaterial({color:0xf6f2e6,roughness:0.9}),0,0.03,0,10))}
  else if(k==='paint'){g.add(cyl(0.07,0.07,0.15,mat(0xc8c8c4,{metalness:0.6,roughness:0.4}),0,0.075,0,20));const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.0705,0.0705,0.09,20,1,true),new THREE.MeshStandardMaterial({map:labelTex('#8a2c20','#f2e8d0','FALU RÖDFÄRG',200,80),roughness:0.7}));lb.position.y=0.075;g.add(lb);const h=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.004,4,16,Math.PI),mat(0x8a8a88,{metalness:0.6}));h.position.y=0.15;g.add(h)}
  else if(k==='chart'){const c=cyl(0.02,0.02,0.32,mat(0xeee6cc,{roughness:0.9}),0,0,0,10);c.rotation.z=Math.PI/2;g.add(c)}
  else if(k==='pistol'){const pl=mat(0x2ab04a,{roughness:0.35}),or=mat(0xff7a1a,{roughness:0.35});const b=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.045,0.035),pl);b.position.set(0.05,0.07,0);g.add(b);const gr=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.09,0.03),or);gr.position.set(-0.01,0.025,0);gr.rotation.z=-0.25;g.add(gr);
    const t=sph(0.04,new THREE.MeshStandardMaterial({color:0x7ac8ff,roughness:0.1,transparent:true,opacity:0.75}),0.03,0.115,0,1.2,0.8,0.8);g.add(t);const n=cyl(0.008,0.01,0.05,or,0.15,0.07,0,8);n.rotation.z=Math.PI/2;g.add(n)}
  else if(k==='fish'&&HELD.fish){g.add(makeFishMesh(HELD.fish))}
  else if(k==='torch'){const c=cyl(0.018,0.022,0.17,mat(0x1a1a1c,{roughness:0.4,metalness:0.3}),0,0,0,12);c.rotation.z=Math.PI/2;g.add(c);const l=cyl(0.026,0.026,0.012,new THREE.MeshStandardMaterial({color:0xfff6d0,emissive:0xfff0b0,emissiveIntensity:1}),0.09,0,0,12);l.rotation.z=Math.PI/2;g.add(l);g.userData.lens=l}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=false}});return g}
function makeAfro(){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x2a1c14,roughness:1});const r=mulberry32(77);
  for(let i=0;i<70;i++){const u=r()*2-1,a=r()*TAU;const s=Math.sqrt(1-u*u);const x=Math.cos(a)*s,y=u,z=Math.sin(a)*s;if(y<-0.15&&x>0.1)continue;const o=new THREE.Mesh(new THREE.IcosahedronGeometry(0.06+r()*0.03,1),m);o.position.set(x*0.15,y*0.13+0.02,z*0.16);g.add(o)}
  const core=new THREE.Mesh(new THREE.SphereGeometry(0.16,16,12),m);core.scale.set(0.95,0.85,1);core.position.y=0.02;g.add(core);g.userData.mat=m;return g}
function makeCrown(){const g=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(0.105,0.012,6,24),mat(0x4a7a30,{roughness:0.9}));t.rotation.x=Math.PI/2;g.add(t);const pk=[0xffffff,0xf4e04a,0xe86a9a,0x7a8ae8];for(let i=0;i<14;i++){const a=i/14*TAU;g.add(sph(0.017,mat(pk[i%4],{roughness:0.8}),Math.cos(a)*0.105,0.01,Math.sin(a)*0.105))}return g}
function makeShades(){const g=new THREE.Group();const lens=new THREE.MeshStandardMaterial({color:0x1a1408,roughness:0.05,metalness:0.6});const fr=mat(0xc8a040,{metalness:0.8,roughness:0.3});
  for(const z of [-0.034,0.034]){const l=new THREE.Mesh(new THREE.SphereGeometry(0.026,12,8),lens);l.scale.set(0.25,0.85,1.05);l.position.set(0,0,z);g.add(l)}const b=new THREE.Mesh(new THREE.BoxGeometry(0.005,0.004,0.03),fr);g.add(b);
  for(const z of [-0.06,0.06]){const a=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.004,0.004),fr);a.position.set(-0.045,0.005,z);g.add(a)}return g}
function applyWear(){const W=HELD.wear;const L=S.look;
  const need={afro:L.hair==='afro',crown:!!L.crown,shades:!!(L.shades||S.shades)};
  for(const k of ['afro','crown','shades']){if(need[k]&&!W[k]){W[k]=k==='afro'?makeAfro():k==='crown'?makeCrown():makeShades();scene.add(W[k])}if(W[k])W[k].visible=need[k]}
  if(W.afro){const hc=HAIR_COL[L.hairCol]||null;const base=new THREE.Color(0x2a1c14);if(hc&&L.hairCol!=='natural')base.setRGB(0.16*hc[0],0.11*hc[1],0.08*hc[2]);W.afro.userData.mat.color.copy(base)}}

// ---------- where the hand and head are ----------
const _iv=new THREE.Vector3(),_iv2=new THREE.Vector3(),_iq=new THREE.Quaternion(),_ie=new THREE.Euler(0,0,0,'YXZ');
let HANDB=null,HEADB=null;
function findBones(){const R=karl&&karl.userData.archie;if(!R||HANDB)return;const root=R.head&&R.head.b;if(!root)return;let top=root;while(top.parent&&top.parent.isBone)top=top.parent;
  const fa=R.fa[1]&&R.fa[1].b;const side=fa&&/_L_/.test(fa.name)?'L':'R';top.traverse(o=>{if(!HANDB&&o.isBone&&o.name.indexOf(`CC_Base_${side}_Hand`)===0)HANDB=o});HEADB=root}
function handWorld(out){findBones();if(HANDB){HANDB.getWorldPosition(out);return out}const A=karl.userData.arms[1];return A.el.localToWorld(out.set(0,-0.31,0))}
function headWorld(out){findBones();if(HEADB){HEADB.getWorldPosition(out);return out}return karl.userData.head.localToWorld(out.set(0,0.1,0))}

// right arm overrides: holding, sipping, throwing, aiming
function itemPose(k,dt){if(k&&P.mode==='foot'&&FISH.on){fishPose(k);return}if(!k||P.mode!=='foot'||!HELD.kind)return;const A=k.userData.arms[1];const I=ITEMS[HELD.kind];
  if(HELD.act>0){HELD.act=Math.max(0,HELD.act-dt);const t=1-HELD.act/(HELD.actKind==='throw'?0.45:1.6);
    if(HELD.actKind==='throw'){const s=t<0.45?-0.9*t/0.45:-0.9+3.4*(t-0.45)/0.55;A.sh.rotation.z=s;A.el.rotation.z=t<0.45?1.6:1.6-1.4*(t-0.45)/0.55;A.sh.rotation.x=0.15}
    else{const e=Math.sin(Math.min(1,t)*Math.PI);A.sh.rotation.z=0.35+0.75*e;A.el.rotation.z=1.25+0.95*e;A.sh.rotation.x=0.25*e;k.userData.head.rotation.z-=0.25*e}return}
  if(HELD.kind==='pistol'&&keys.use){A.sh.rotation.z=1.5;A.el.rotation.z=0.05;A.sh.rotation.x=0.05;return}
  const walk=Math.abs(P.spd)>0.3;A.sh.rotation.z=walk?A.sh.rotation.z*0.3+0.3:0.32;A.el.rotation.z=I.drink||I.eat||HELD.kind==='cake'?1.35:1.05;A.sh.rotation.x=0.12}

function itemAttach(){const onFoot=P.mode==='foot'&&karl&&karl.visible&&!S.sauna;const m=HELD.mesh;
  if(m){m.visible=onFoot;if(onFoot){handWorld(_iv);const a=P.a;const cx=Math.cos(a),cz=Math.sin(a);
    // a little in front of the palm
    m.position.set(_iv.x+cx*0.03-cz*0.01,_iv.y-0.05,_iv.z+cz*0.03+cx*0.01);
    let tilt=0;if(HELD.act>0&&HELD.actKind==='use'){const t=1-HELD.act/1.6;tilt=Math.sin(Math.min(1,t)*Math.PI)*1.5}
    _ie.set(0,-a,(HELD.kind==='pistol'||HELD.kind==='torch'||HELD.kind==='chart'?0:tilt));m.quaternion.setFromEuler(_ie);
    if(HELD.kind==='pistol'&&keys.use)m.position.y+=0.02;
    if(m.userData.lens)m.userData.lens.material.emissiveIntensity=S.torch?2:0}}
  const W=HELD.wear;if(!karl)return;const show=karl.visible&&P.mode!=='car';
  if(W.afro||W.crown||W.shades){headWorld(_iv);const a=P.a,cx=Math.cos(a),cz=Math.sin(a);_ie.set(0,-a,0);
    if(W.afro){W.afro.visible=show&&S.look.hair==='afro';W.afro.position.set(_iv.x-cx*0.02,_iv.y+0.13,_iv.z-cz*0.02);W.afro.quaternion.setFromEuler(_ie)}
    if(W.crown){W.crown.visible=show&&!!S.look.crown;W.crown.position.set(_iv.x,_iv.y+(S.look.hair==='afro'?0.25:0.15),_iv.z);W.crown.quaternion.setFromEuler(_ie)}
    if(W.shades){W.shades.visible=show&&!!(S.look.shades||S.shades);W.shades.position.set(_iv.x+cx*0.095,_iv.y+0.075,_iv.z+cz*0.095);W.shades.quaternion.setFromEuler(_ie)}}
  // hair from the model hides under the afro
  const h=karl.userData.hair;if(h&&S.look.hair==='afro'){for(const o of h.long)o.visible=false}}

// ---------- use: F ----------
function itemUse(){if(!HELD.kind||P.mode!=='foot'||menuOpen)return;const k=HELD.kind;
  if(k==='torch'){S.torch=!S.torch;blip(S.torch?990:660,0.04);return}
  if(k==='pistol')return;// squirting is continuous while F is held
  if(HELD.act>0)return;HELD.act=0.45;HELD.actKind='throw';HELD.pend=0.19}
function throwHeld(){if(!HELD.mesh||!HELD.kind)return;const k=HELD.kind,m=HELD.mesh;const a=P.a;const sp=8.5+Math.max(0,P.spd)*0.6;
  HELD.thrown.push({m,k,f:HELD.fish,vx:Math.cos(a)*sp,vy:4.6,vz:Math.sin(a)*sp,spin:6+Math.random()*6,life:60,landed:false,full:HELD.left>0});
  HELD.mesh=null;HELD.kind=null;if(k==='torch')S.torch=false;woosh()}
function woosh(){if(!AC)return;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(1800,t+0.25);const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.08,t+0.08);g.gain.exponentialRampToValueAtTime(0.0001,t+0.3);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.32)}
function splat(x,y,col,n,wet){const h=surfAt(x,y,10);if(AC){const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type=wet?'lowpass':'bandpass';f.frequency.value=wet?1200:900;const g=AC.createGain();g.gain.setValueAtTime(0.12,t);g.gain.exponentialRampToValueAtTime(0.0001,t+(wet?0.35:0.15));s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.4)}
  const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.9});for(let i=0;i<n;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(0.018+Math.random()*0.02,5,4),m);o.position.set(x,Math.max(h,0)+0.05,y);scene.add(o);const a=Math.random()*TAU,v=0.8+Math.random()*2.2;
    HELD.splash.push({o,vx:Math.cos(a)*v,vy:1.5+Math.random()*2.5,vz:Math.sin(a)*v,life:0.7+Math.random()*0.4})}}
const SPLASH_COL={coffee:0x5a3a22,mug:0x6a4630,beer:0xe8c860,milk:0x9a6a3a,icecream:0xf2e6d0,paint:0x8a2c20,cake:0x9cc46a,herring:0xe8e0c8,flowers:0xf0a0c0};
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
const SIP_L={coffee:['Starkt och lite bränt. Precis som på jobbet.','Strong and a bit burnt. Just like at work.'],mug:['Grädden fastnar i mustaschen du inte har.','The cream sticks to the moustache you do not have.'],beer:['Ljummen. Men den är gratis, nästan.','Lukewarm. But it is almost free.'],milk:['Pucko. Smaken av varje skolutflykt.','Chocolate milk. The taste of every school trip.'],
  icecream:['Det droppar på morgonrocken.','It drips onto the dressing gown.'],bun:['Kardemumma. Mormor hade godkänt.','Cardamom. Grandma would approve.'],hotdog:['Senapen hamnar på kinden.','The mustard ends up on your cheek.'],sandwich:['Dillen fastnar mellan tänderna.','The dill gets stuck between your teeth.'],truffles:['En till. Bara en till.','One more. Just one more.']};
function updateConsume(dt){const k=HELD.kind;if(!k||P.mode!=='foot')return;const I=ITEMS[k];if(!(I.drink||I.eat)||HELD.left<=0)return;if(HELD.act>0)return;HELD.sipT-=dt;if(HELD.sipT>0)return;
  HELD.sipT=6+Math.random()*4;HELD.act=1.6;HELD.actKind='use';HELD.left--;
  setTimeout(()=>{if(AC){const t=AC.currentTime;const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(I.drink?220:160,t);o.frequency.exponentialRampToValueAtTime(I.drink?140:90,t+0.12);g.gain.setValueAtTime(0.05,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.15);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.16)}},650);
  if(HELD.left===I.drink-1||HELD.left===I.eat-1){const l=SIP_L[k];if(l&&Math.random()<0.7)toast(tr(ITEMS[k].sv[0].toUpperCase()+ITEMS[k].sv.slice(1),ITEMS[k].en[0].toUpperCase()+ITEMS[k].en.slice(1)),tr(l[0],l[1]))}
  if(I.eat&&HELD.mesh){const s=0.35+0.65*HELD.left/I.eat;HELD.mesh.scale.setScalar(s)}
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
