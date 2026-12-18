
// ================= v66 (Jonas): mowing the churchyard =================
// The old job drew a flat bright square for every cut cell at the height of one point, so on sloping ground the squares
// sank into the hill or hung above it and flickered, the tall grass and flowers still stood on the "cut" lawn, and nothing
// showed where to cut. Now:
//  - the lawn to mow is one sheet that follows the ground (each 2 m cell has 9 heights), faint yellow where it is still to
//    be cut and green mowing stripes where it is done, with a yellow line round the edge of the job;
//  - the grass tufts and flowers on a cut cell are cut down to stubble (they stay short for the rest of the day);
//  - a real push mower (deck, engine, wheels, grass bag, handle) and Lasse holds the handlebar with both hands while walking;
//  - a faint two-stroke putter while the mower is running.
const MOW66={ch:null,cut:new Set(),day:-1,dirty:0,sheet:null,line:null,ik:{pk:[null,null],hl:[null,null],fail:false},snd:null,grips:null};
const mowKey66=(x,y)=>Math.round((x-MOW66.ch.x)/2)+','+Math.round((y-MOW66.ch.y)/2);
const MOW66_TODO=[1,0.84,0.28,0.4],MOW66_A=[0.56,0.8,0.33,0.5],MOW66_B=[0.42,0.66,0.25,0.5];
function mowSheet66(cells){const n=cells.length,pos=new Float32Array(n*9*3),col=new Float32Array(n*9*4),idx=[];
  for(let c=0;c<n;c++){const C=cells[c];C.i=c;for(let b=0;b<3;b++)for(let a=0;a<3;a++){const v=c*9+b*3+a,x=C.x-1+a,y=C.y-1+b;pos[v*3]=x;pos[v*3+1]=groundAt(x,y)+0.07;pos[v*3+2]=y}
    for(let b=0;b<2;b++)for(let a=0;a<2;a++){const v=c*9+b*3+a;idx.push(v,v+3,v+1,v+1,v+3,v+4)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();
  const m=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6});
  const mesh=new THREE.Mesh(g,m);mesh.renderOrder=3;mesh.frustumCulled=false;for(const C of cells)mowPaint66(mesh,C);return mesh}
function mowPaint66(mesh,C){const a=mesh.geometry.attributes.color,k=C.cut?(Math.round((C.y-MOW66.ch.y)/2)&1?MOW66_A:MOW66_B):MOW66_TODO;
  for(let v=C.i*9;v<C.i*9+9;v++)a.setXYZW(v,k[0],k[1],k[2],k[3]);a.needsUpdate=true}
// the outline: every cell side that has no job cell next to it
function mowLine66(cells){const has=new Set(cells.map(c=>mowKey66(c.x,c.y))),P_=[];
  const seg=(x0,y0,x1,y1)=>{for(let s=0;s<4;s++){const ax=x0+(x1-x0)*s/4,ay=y0+(y1-y0)*s/4,bx=x0+(x1-x0)*(s+1)/4,by=y0+(y1-y0)*(s+1)/4;P_.push(ax,groundAt(ax,ay)+0.13,ay,bx,groundAt(bx,by)+0.13,by)}};
  for(const c of cells){if(!has.has(mowKey66(c.x+2,c.y)))seg(c.x+1,c.y-1,c.x+1,c.y+1);if(!has.has(mowKey66(c.x-2,c.y)))seg(c.x-1,c.y-1,c.x-1,c.y+1);
    if(!has.has(mowKey66(c.x,c.y+2)))seg(c.x-1,c.y+1,c.x+1,c.y+1);if(!has.has(mowKey66(c.x,c.y-2)))seg(c.x-1,c.y-1,c.x+1,c.y-1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));
  const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xffd23a,transparent:true,opacity:0.85,depthWrite:false}));l.renderOrder=4;l.frustumCulled=false;return l}
// a push mower, built in its own frame: x forward, y up, z across, origin under Lasse's feet
function mowTube66(a,b,r,mat){const d=new THREE.Vector3().subVectors(b,a),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),8),mat);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m}
const MOW66_GRIP=[[0.27,1.03,-0.17],[0.27,1.03,0.17]];
function mowMower66(){const g=new THREE.Group(),V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const red=new THREE.MeshStandardMaterial({color:0xb82418,roughness:0.45,metalness:0.2}),blk=new THREE.MeshStandardMaterial({color:0x1b1b1b,roughness:0.7}),
    stl=new THREE.MeshStandardMaterial({color:0x9a9a9a,roughness:0.35,metalness:0.8}),eng=new THREE.MeshStandardMaterial({color:0x2c2c2e,roughness:0.5,metalness:0.4}),
    bag=new THREE.MeshStandardMaterial({color:0x2f4a26,roughness:0.95}),add=(m,x,y,z)=>{m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.3,0.1,24),red),0.9,0.2,0);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.05,24,1,true),red),0.9,0.13,0).material.side=THREE.DoubleSide;
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.12,0.15,14),eng),0.92,0.32,0);add(new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.03,14),blk),0.92,0.41,0);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.03,8),red),0.98,0.44,0.05);add(new THREE.Mesh(new THREE.BoxGeometry(0.08,0.06,0.06),blk),1.04,0.3,0.1);
  for(const fx of [0.68,1.12])for(const sd of [-1,1]){const w=add(new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.045,16),blk),fx,0.09,sd*0.29);w.rotation.x=Math.PI/2;
    const h=add(new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.05,10),stl),fx,0.09,sd*0.3);h.rotation.x=Math.PI/2}
  add(new THREE.Mesh(new THREE.BoxGeometry(0.3,0.22,0.36),bag),0.52,0.27,0);add(new THREE.Mesh(new THREE.BoxGeometry(0.06,0.04,0.38),blk),0.65,0.37,0);
  const G=MOW66_GRIP;for(const sd of [-1,1]){g.add(mowTube66(V(0.66,0.22,sd*0.21),V(G[0][0]+0.01,G[0][1],sd*0.22),0.013,stl))}
  g.add(mowTube66(V(G[0][0],G[0][1],-0.23),V(G[0][0],G[0][1],0.23),0.014,stl));g.add(mowTube66(V(G[0][0],G[0][1],-0.12),V(G[0][0],G[0][1],0.12),0.019,blk));
  g.add(mowTube66(V(G[0][0]+0.03,G[0][1]-0.03,-0.2),V(G[0][0]+0.03,G[0][1]-0.03,0.05),0.006,blk));
  g.userData.grips66=G.map(p=>V(p[0],p[1],p[2]));return g}
// the sound: low sawtooth putter and some filtered noise, chopped at the firing rate
function mowSound66(on,moving){if(!AC||!master)return;let s=MOW66.snd;if(!on){if(s){s.out.gain.setTargetAtTime(0,AC.currentTime,0.15);const ss=s;MOW66.snd=null;setTimeout(()=>{try{ss.o.stop();ss.n.stop();ss.l.stop();ss.out.disconnect()}catch(e){}},900)}return}
  if(!s){const t=AC.currentTime,out=AC.createGain();out.gain.value=0;out.connect(master);
    const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=46;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=300;const og=AC.createGain();og.gain.value=0.7;o.connect(lp);lp.connect(og);
    const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=700;bp.Q.value=0.8;const ng=AC.createGain();ng.gain.value=0.35;n.connect(bp);bp.connect(ng);
    const chop=AC.createGain();chop.gain.value=0.55;og.connect(chop);ng.connect(chop);chop.connect(out);
    const l=AC.createOscillator();l.type='square';l.frequency.value=23;const lg=AC.createGain();lg.gain.value=0.4;l.connect(lg);lg.connect(chop.gain);
    o.start(t);n.start(t);l.start(t);s=MOW66.snd={out,o,l,n}}
  const t=AC.currentTime;s.out.gain.setTargetAtTime(moving?0.05:0.035,t,0.3);s.o.frequency.setTargetAtTime(moving?50:44,t,0.4);s.l.frequency.setTargetAtTime(moving?25:21,t,0.4)}
function mowClear66(){const J=A49.job;if(J&&J.k==='mow'){if(J.line)scene.remove(J.line)}mowSound66(false);MOW66.ik.pk=[null,null]}

mowJob49=function(ch){const cells=[];for(let dx=-46;dx<=46;dx+=2)for(let dy=-46;dy<=46;dy+=2){const x=ch.x+dx,y=ch.y+dy;if(Math.hypot(dx,dy)<14)continue;if(groundAt(x,y)<0.4||buildingAt(x,y,1.2)||rdistAt(x,y)<2.5||onPier(x,y))continue;cells.push({x,y,d:Math.hypot(dx,dy),cut:false})}
  cells.sort((a,b)=>a.d-b.d);cells.length=Math.min(cells.length,220);if(cells.length<30){toast(tr('Ingen gräsmatta här','No lawn here'),'');return}
  MOW66.ch={x:ch.x,y:ch.y};MOW66.cut=new Set();MOW66.day=-1;
  const sheet=mowSheet66(cells),line=mowLine66(cells),mower=mowMower66();scene.add(sheet);scene.add(line);scene.add(mower);
  A49.job={k:'mow',cells,cut:sheet,line,mower,done:0,pay:90};
  toast(tr('Gräsklippning','Mowing the churchyard'),tr('Klipp det gula gräset innanför den gula linjen tills nio tiondelar är klippt. 90 kr.','Mow the yellow grass inside the yellow line until nine tenths is cut. 90 kr.'),'#8fcf5a')};
{const _e=endJob49;endJob49=function(){try{mowClear66()}catch(e){}return _e.apply(this,arguments)}}
{const _u=updateJob49;updateJob49=function(dt){const J=A49.job;if(!J||J.k!=='mow')return _u.apply(this,arguments);
  const foot=P.mode==='foot'&&!S.ride,fx=Math.cos(P.a),fy=Math.sin(P.a);J.mower.visible=foot;
  if(foot){J.mower.position.set(P.x,surfAt(P.x+fx*0.9,P.y+fy*0.9,P.h+0.5),P.y);J.mower.rotation.y=-P.a;const cx=P.x+fx*0.9,cy=P.y+fy*0.9;let n=0;
    for(const c of J.cells){if(c.cut)continue;if(Math.abs(c.x-cx)<1.35&&Math.abs(c.y-cy)<1.35){c.cut=true;MOW66.cut.add(mowKey66(c.x,c.y));mowPaint66(J.cut,c);J.done++;n++}}
    if(n)MOW66.dirty=1}
  const moving=foot&&Math.abs(P.spd||0)>0.3;mowSound66(foot,moving);
  hud49(tr(`Klippt: ${Math.round(J.done/J.cells.length*100)} %`,`Mown: ${Math.round(J.done/J.cells.length*100)}%`));
  if(J.done>=J.cells.length*0.9){S.money+=J.pay;S.jobs49=(S.jobs49|0)+1;chime48(true);toast(tr('Klippt och klart','All mown'),tr('Kyrkogården ser prydlig ut igen. 90 kr.','The churchyard looks tidy again. 90 kr.'),'#8fcf5a');
    for(const c of J.cells)if(!c.cut){c.cut=true;MOW66.cut.add(mowKey66(c.x,c.y))}MOW66.dirty=1;MOW66.day=S.day|0;endJob49()}}}
// cut grass stays short: after the tufts round the player are laid out, the ones on a cut cell are squashed to stubble
{const _g=updateGrass;let last=0;updateGrass=function(){
  if(MOW66.dirty&&performance.now()-last>250){MOW66.dirty=0;last=performance.now();grassAt={x:1e9,y:1e9}}
  const before=grassAt,r=_g.apply(this,arguments);
  try{if(GRASS&&grassAt!==before&&MOW66.ch&&MOW66.cut.size&&((A49.job&&A49.job.k==='mow')||MOW66.day===(S.day|0))){const e=GRASS.instanceMatrix.array;
      for(let i=0;i<GRASS.count;i++){const o=i*16;if(!MOW66.cut.has(mowKey66(e[o+12],e[o+14])))continue;e[o+4]*=0.16;e[o+5]*=0.16;e[o+6]*=0.16;e[o+13]+=0.02}GRASS.instanceMatrix.needsUpdate=true}}catch(err){}
  return r}}
// both hands on the handlebar (the same arm solver as the motorbike bars and the oars)
{const _k=updateKarl;updateKarl=function(dt){_k(dt);const J=A49.job,K=MOW66.ik;if(K.fail||!J||J.k!=='mow'||!J.mower||!J.mower.visible||!karl||!karl.userData.archie||!karl.userData.arms)return;
  try{const A=karl.userData.arms;karl.updateWorldMatrix(true,true);J.mower.updateWorldMatrix(true,false);const T=J.mower.userData.grips66.map(g=>karl.worldToLocal(g.clone().applyMatrix4(J.mower.matrixWorld)));
    const R=karl.userData.archie,h0=karl.worldToLocal(R.hand[0].b.getWorldPosition(new THREE.Vector3())),sw=h0.distanceToSquared(T[1])<h0.distanceToSquared(T[0]);let err=0;
    for(let i=0;i<2;i++){const tgt=T[sw?1-i:i];if(!K.hl[i])K.hl[i]=handLocal46(i);const H=K.hl[i];if(!H){K.fail=true;return}
      const p0=K.pk[i]||[A[i].sh.rotation.z,A[i].sh.rotation.x,A[i].sh.rotation.y,A[i].el.rotation.z,A[i].wr.rotation.x,A[i].wr.rotation.y,A[i].wr.rotation.z];
      K.pk[i]=handIK55(i,tgt,p0,K.pk[i]?4:30,H);const hb=R.hand[i].b;hb.updateWorldMatrix(true,false);err=Math.max(err,karl.worldToLocal(H.palm.clone().applyMatrix4(hb.matrixWorld)).distanceTo(tgt))}
    K.err=err;karl.userData.grip=[0.95,0.95];applyArchie(karl);if(typeof HATW!=='undefined'&&HATW.m){karl.updateMatrixWorld(true);placeHat()}}catch(e){console.error('mow66',e);K.fail=true}}}
