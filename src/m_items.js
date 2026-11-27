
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
function itemPose(k,dt){if(!k||P.mode!=='foot'||!HELD.kind)return;const A=k.userData.arms[1];const I=ITEMS[HELD.kind];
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
  HELD.thrown.push({m,k,vx:Math.cos(a)*sp,vy:4.6,vz:Math.sin(a)*sp,spin:6+Math.random()*6,life:60,landed:false,full:HELD.left>0});
  HELD.mesh=null;HELD.kind=null;if(k==='torch')S.torch=false;woosh()}
function woosh(){if(!AC)return;const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(1800,t+0.25);const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.08,t+0.08);g.gain.exponentialRampToValueAtTime(0.0001,t+0.3);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.32)}
function splat(x,y,col,n,wet){const h=surfAt(x,y,10);if(AC){const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type=wet?'lowpass':'bandpass';f.frequency.value=wet?1200:900;const g=AC.createGain();g.gain.setValueAtTime(0.12,t);g.gain.exponentialRampToValueAtTime(0.0001,t+(wet?0.35:0.15));s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+0.4)}
  const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.9});for(let i=0;i<n;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(0.018+Math.random()*0.02,5,4),m);o.position.set(x,Math.max(h,0)+0.05,y);scene.add(o);const a=Math.random()*TAU,v=0.8+Math.random()*2.2;
    HELD.splash.push({o,vx:Math.cos(a)*v,vy:1.5+Math.random()*2.5,vz:Math.sin(a)*v,life:0.7+Math.random()*0.4})}}
const SPLASH_COL={coffee:0x5a3a22,mug:0x6a4630,beer:0xe8c860,milk:0x9a6a3a,icecream:0xf2e6d0,paint:0x8a2c20,cake:0x9cc46a,herring:0xe8e0c8,flowers:0xf0a0c0};
const THROW_L={coffee:[['Kaffet målar asfalten brun.','The coffee paints the tarmac brown.']],paint:[['Falu rödfärg överallt. Nu ser marken ut som en stuga.','Falu red everywhere. Now the ground looks like a cottage.']],cake:[['Prinsesstårtan landar med marsipanen nedåt. Som alltid.','The princess cake lands marzipan side down. As always.']],
  herring:[['Burken går sönder. Det kommer lukta sill här till jul.','The jar breaks. It will smell of herring here until Christmas.']],flowers:[['Pionerna sprids i en båge. Nästan romantiskt.','The peonies scatter in an arc. Almost romantic.']],beer:[['Flaskan klirrar. Panten är förlorad.','The bottle clinks. There goes the deposit.']],
  _:[['Ingen ser dig skräpa ner. Det känns ändå fel.','Nobody sees you littering. It still feels wrong.'],['Snyggt kast. Ingen applåderar.','Nice throw. Nobody applauds.'],['Det landar med en duns i tystnaden.','It lands with a thud in the silence.']]};
function updateThrown(dt){for(let i=HELD.thrown.length-1;i>=0;i--){const T=HELD.thrown[i],m=T.m;T.life-=dt;if(T.life<=0){scene.remove(m);HELD.thrown.splice(i,1);continue}if(T.landed)continue;
    T.vy-=9.8*dt;m.position.x+=T.vx*dt;m.position.y+=T.vy*dt;m.position.z+=T.vz*dt;m.rotation.z+=T.spin*dt;m.rotation.x+=T.spin*0.3*dt;
    const x=m.position.x,y=m.position.z;const g=groundAt(x,y);const s=surfAt(x,y,m.position.y+0.3);const hitB=buildingAt(x,y,0.05);
    if(hitB&&m.position.y<s+6){T.vx*=-0.3;T.vz*=-0.3}
    if(m.position.y<=Math.max(s,g<0?0:s)){T.landed=true;const wet=g<-0.3&&!onPier(x,y);const col=SPLASH_COL[T.k];
      if(wet){splat(x,y,0xcfe4f2,14,true);scene.remove(m);HELD.thrown.splice(i,1);toast(tr('Plask','Splash'),tr('Det sjunker till botten. Gäddorna får något att undra över.','It sinks to the bottom. The pike will have something to wonder about.'));continue}
      if(col&&(ITEMS[T.k].drink?T.full:true))splat(x,y,col,T.k==='paint'?22:12,false);else splat(x,y,0x9a9080,5,false);
      m.position.y=s+0.03;m.rotation.set(Math.PI/2*(T.k==='pistol'?0:1),m.rotation.y,0);if(T.k==='herring'||T.k==='beer'||T.k==='cake'||T.k==='icecream'){m.scale.set(1,0.35,1)}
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

function updateItems(dt){if(HELD.pend>0){HELD.pend-=dt;if(HELD.pend<=0)throwHeld()}const u=!!keys.use;if(u&&!HELD.useWas)itemUse();HELD.useWas=u;updatePistol(dt);updateDrops(dt);updateThrown(dt);updateConsume(dt)}
