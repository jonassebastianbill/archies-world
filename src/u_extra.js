// ================= v24 extras: a real cough, Norrbergsskolan, the tennis courts at Lägret =================
// a cough built sample by sample: a short explosive release, then a rasping, formant-shaped rush of air with a little rough voicing,
// and a quick breathy inhale between the coughs. Five variants are rendered once and picked at random.
let COUGH_BUFS=null;
function coughSamples(seed,sr){const rnd=mulberry32(seed);const n=Math.floor(sr*2.4);const out=new Float32Array(n);
  const res=(f,bw)=>{const r=Math.exp(-Math.PI*bw/sr),a1=-2*r*Math.cos(2*Math.PI*f/sr),a2=r*r,g=1-r*r;let y1=0,y2=0;return x=>{const y=g*x-a1*y1-a2*y2;y2=y1;y1=y;return y}};
  const nC=2+Math.floor(rnd()*2.2);let t=0.02,end=0;
  for(let c=0;c<nC;c++){const last=c===nC-1;const amp=c===0?1:0.8-0.1*c+rnd()*0.12;const L=0.24+rnd()*0.12+(last?0.06:0);const f0=118-c*7+rnd()*16;
    const F=[res(620+rnd()*140,200),res(1120+rnd()*220,240),res(2450+rnd()*300,380),res(3500+rnd()*300,600)],FW=[1,0.75,0.4,0.2];
    const burst=res(2100+rnd()*600,1600);let ph=rnd(),rough=1,rt=0;
    const i0=Math.floor(t*sr),iN=Math.min(n,i0+Math.floor(L*sr));
    for(let i=i0;i<iN;i++){const tt=(i-i0)/sr;
      const att=Math.min(1,tt/0.007);const envB=att*Math.exp(-tt/0.016);const tail=1-Math.max(0,(tt-L*0.75)/(L*0.25));const envT=att*Math.exp(-tt/(L*0.45))*tail;
      rt-=1/sr;if(rt<=0){rough=0.5+rnd()*0.5;rt=1/(30+rnd()*45)}
      const nz=rnd()*2-1;const f=f0*(1-0.22*tt/L)*(1+(rnd()-0.5)*0.05);ph+=f/sr;let pulse=0;if(ph>=1){ph-=1;pulse=1}
      const vEnv=Math.min(1,tt/0.025)*Math.exp(-tt/(L*0.28))*tail;
      const src=nz*envT*rough+pulse*vEnv*5;let y=0;for(let k=0;k<4;k++)y+=F[k](src)*FW[k];
      y+=burst(nz)*envB*1.1;out[i]+=y*amp}
    t+=L+0.03;end=t;
    if(!last){const Li=0.15+rnd()*0.15;const h1=res(2700,1800),h2=res(4300,2400);const j0=Math.floor(t*sr),jN=Math.min(n,j0+Math.floor(Li*sr));
      for(let i=j0;i<jN;i++){const tt=(i-j0)/sr;const e=Math.pow(Math.sin(Math.PI*tt/Li),1.5)*0.22;const nz=rnd()*2-1;out[i]+=(h1(nz)+h2(nz)*0.6)*e}
      t+=Li+0.02}}
  const m=Math.min(n,Math.floor((end+0.05)*sr));let mx=0;for(let i=0;i<m;i++)mx=Math.max(mx,Math.abs(out[i]));const o=out.subarray(0,m);for(let i=0;i<m;i++)o[i]=o[i]/(mx||1)*0.9;return o}
function cough(){if(!AC)return;if(!COUGH_BUFS){COUGH_BUFS=[];for(let k=0;k<5;k++){const s=coughSamples(9137+k*7919,AC.sampleRate);const b=AC.createBuffer(1,s.length,AC.sampleRate);b.getChannelData(0).set(s);COUGH_BUFS.push(b)}}
  const s=AC.createBufferSource();s.buffer=COUGH_BUFS[Math.floor(Math.random()*COUGH_BUFS.length)];s.playbackRate.value=0.95+Math.random()*0.08;
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5500;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=140;const g=AC.createGain();g.gain.value=0.55;s.connect(hp);hp.connect(lp);lp.connect(g);g.connect(master);s.start()}

// ---------- small sounds ----------
function pock(f,vol,len){if(!AC)return;const t=AC.currentTime;const n=AC.createBufferSource();n.buffer=noiseBuf;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=2.2;const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.003);g.gain.exponentialRampToValueAtTime(0.0001,t+(len||0.07));n.connect(bp);bp.connect(g);g.connect(master);n.start(t,Math.random()*0.5);n.stop(t+(len||0.07)+0.02);
  const o=AC.createOscillator(),og=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f*0.42,t);o.frequency.exponentialRampToValueAtTime(f*0.3,t+0.05);og.gain.setValueAtTime(vol*0.6,t);og.gain.exponentialRampToValueAtTime(0.0001,t+0.06);o.connect(og);og.connect(master);o.start(t);o.stop(t+0.08)}

// ================= Norrbergsskolan: the yellow brick school from 1953 on Norrberget, torn down in 2019-21 =================
// Footprint from OpenStreetMap as it was in 2016, split into its wings. Two storeys of classrooms under brown roofs, a tall dining hall
// with big windows and a stone terrace towards the water, one-storey links, and the gable with the clock and NORRBERGSSKOLAN in black letters.
const NORR={x:-357.3,y:-435.8,a:-0.84185,hands:null};
// the asphalt schoolyard in front of the clock gable stays clear of trees
{const c=Math.cos(-0.84185),s=Math.sin(-0.84185);FIELDS.push({x:-357.3+46*c-35*s,y:-435.8+46*s+35*c,L:30,W:34,a:-0.84185,kind:'yard',noLevel:true})}
function norrW(u,v,o){o=o||NORR;const c=Math.cos(o.a),s=Math.sin(o.a);return [o.x+u*c-v*s,o.y+u*s+v*c]}
(function(){const P=(r,ov)=>BFIX.add.push({x:NORR.x,y:NORR.y,a:NORR.a,r,ov:Object.assign({wall:'buff',roofc:'brown',noChim:1,flag:4},ov)});
  P([-35.8,-42.5,-6.9,-30.8],{kind:'big',wallH:6.2,pitch:22,roof:'gable',flag:5});
  P([-45.7,-30.8,-3.5,-21.7],{kind:'big',wallH:4.0,pitch:0});
  P([-6.9,-31.7,11.4,-24.1],{kind:'big',wallH:3.8,pitch:0});
  P([-3.5,-24.1,17.7,0],{kind:'apt',wallH:6.6,pitch:22,roof:'hip'});
  P([0,0,15.2,34.7],{kind:'apt',wallH:6.6,pitch:24,roof:'gable'});
  P([-3,34.7,32.2,47.4],{kind:'apt',wallH:6.6,pitch:26,roof:'gable'});
  P([15.2,27.9,39,34.7],{kind:'big',wallH:3.6,pitch:0});
  P([-24.6,40.8,-3,56.4],{kind:'apt',wallH:6.6,pitch:24,roof:'gable'});
  P([-22.1,33.6,0,40.8],{kind:'big',wallH:3.6,pitch:0});
  // two more school buildings on Norrberget that went the same way
  const Q=(x,y,a,r,ov)=>BFIX.add.push({x,y,a,r,ov:Object.assign({wall:'buff',roofc:'brown',noChim:1,flag:4},ov)});
  Q(-303.6,-373.2,-0.87424,[-19,-15.1,23.2,4.8],{kind:'apt',wallH:6.0,pitch:16,roof:'hip'});
  Q(-303.6,-373.2,-0.87424,[-10.2,4.8,15.5,13.2],{kind:'big',wallH:3.6,pitch:0});
  for(const r of [[-23.8,-6.9,22.5,1.3],[-23.8,-13,-9.6,-6.9],[7.1,-12.8,22.5,-6.9],[-17.4,1.3,-3.7,11.8],[2,1.3,15.5,11.8]])Q(-252.8,-359.3,0.04475,r,{kind:'apt',wallH:3.2,pitch:18,roof:'gable'})})();
// the floor level the building code will pick for a rectangle of the school
function norrFloor(r){let a=1e9,b=-1e9;for(const [u,v] of [[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]]){const [x,y]=norrW(u,v);const g=groundAt(x,y);a=Math.min(a,g);b=Math.max(b,g)}b=Math.max(b,0.4);return Math.max(0.7,(a+b)/2+0.35)}
function textPlane(txt,w,h,font,col,bg){const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.max(32,Math.round(1024*h/w));const c=cv.getContext('2d');if(bg){c.fillStyle=bg;c.fillRect(0,0,cv.width,cv.height)}c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font=font.replace('%',Math.round(cv.height*0.78)+'px');c.fillText(txt,cv.width/2,cv.height*0.54);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:!bg,alphaTest:bg?0:0.3,roughness:0.6}))}
function addNorrberget(){const g=new THREE.Group();const brick=mat(0xd2bd84,{roughness:0.85}),stone=mat(0x8d8a84,{roughness:0.95}),slab=mat(0x6e6c68,{roughness:0.9}),white=mat(0xf2f0ea,{roughness:0.5}),black=mat(0x16181a,{roughness:0.5}),glass=mat(0x2a3640,{roughness:0.08,metalness:0.5}),green=mat(0x3f6b4c,{roughness:0.5});
  const put=(m,u,v,y,rot)=>{const [x,z]=norrW(u,v);m.position.set(x,y,z);m.rotation.y=rot;g.add(m);return m};
  // the clock gable: the east wing's end wall at u=32.2 faces +u
  const fE=norrFloor([-3,34.7,32.2,47.4]);const rotU=Math.atan2(Math.cos(NORR.a),Math.sin(NORR.a));
  put(textPlane('NORRBERGSSKOLAN',6.2,0.5,'bold % "Arial Narrow",Arial,sans-serif','#141414'),32.26,39.6,fE+3.08,rotU);
  {const cx=32.27,cv=44.1,cy=fE+6.05;const [ox,oz]=norrW(cx,cv);const Vx=-Math.sin(NORR.a),Vz=Math.cos(NORR.a);
    for(let i=0;i<12;i++){const a=i/12*TAU,L=i%3?0.16:0.26;const m=new THREE.Mesh(new THREE.BoxGeometry(L,0.06,0.02),black);m.position.set(ox-Vx*Math.cos(a)*0.62,cy+Math.sin(a)*0.62,oz-Vz*Math.cos(a)*0.62);m.rotation.set(0,rotU,0);m.rotateZ(a);g.add(m)}
    // hands turn with the game clock (see updateNorrClock)
    const hub=new THREE.Group();const [x,z]=norrW(cx+0.04,cv);hub.position.set(x,cy,z);hub.rotation.y=rotU;scene.add(hub);
    const hh=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.4,0.025),black);hh.geometry.translate(0,0.17,0);const mh=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.58,0.025),black);mh.geometry.translate(0,0.26,0.012);hub.add(hh,mh);NORR.hands={hh,mh,hub}}
  // the dining hall: tall white-framed windows and a stone terrace with a granite parapet towards the water (its -v side at v=-42.5)
  const fH=norrFloor([-35.8,-42.5,-6.9,-30.8]);const rotV=Math.atan2(Math.sin(NORR.a),-Math.cos(NORR.a));
  for(let i=0;i<7;i++){const u=-32.6+i*3.75;const w=new THREE.Mesh(new THREE.PlaneGeometry(1.7,3.9),glass);put(w,u,-42.56,fH+2.45,rotV);
    for(const [ww,hh,du,dy] of [[1.86,0.1,0,1.98],[1.86,0.1,0,-1.98],[0.1,4.06,-0.88,0],[0.1,4.06,0.88,0],[1.7,0.06,0,0.6],[0.06,3.9,0,0]]){const f=new THREE.Mesh(new THREE.BoxGeometry(ww,hh,0.06),white);put(f,u+du,-42.58,fH+2.45+dy,rotV)}}
  {const top=fH-0.12;let gmin=1e9;for(let u=-36;u<=-6;u+=3)for(let v=-48.6;v<=-42.5;v+=2){const [x,y]=norrW(u,v);gmin=Math.min(gmin,groundAt(x,y))}
    const hgt=top-gmin+0.6;const deck=new THREE.Mesh(new THREE.BoxGeometry(29.4,hgt,6.2),slab);put(deck,-21.35,-45.6,top-hgt/2,-NORR.a);
    for(const [L,u,v,ro] of [[29.4,-21.35,-48.55,0],[6.0,-36.0,-45.6,1],[6.0,-6.7,-45.6,1]]){const w=new THREE.Mesh(new THREE.BoxGeometry(ro?0.45:L,0.8,ro?L:0.45),stone);put(w,u,v,top+0.4,-NORR.a)}}
  // flagpole and bike racks in the schoolyard by the clock gable
  {const fy=norrFloor([38,38,40,40])-0.35;const p=vcyl(0.06,0.09,11,white,10);put(p,42,40,fy+5.5,0);const k=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,8),mat(0xd8b040,{roughness:0.3,metalness:0.6}));put(k,42,40,fy+11.05,0)}
  for(let i=0;i<8;i++){const fy=norrFloor([35,26,36,27])-0.35;const r=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.025,6,16,Math.PI),mat(0x9a9c9e,{roughness:0.35,metalness:0.8}));put(r,36+i*0.75,24.5,fy,-NORR.a+Math.PI/2)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(mergeStatic(g));
  const [px,py]=norrW(41,31.3);POIS.push({kind:'norr',name:'Norrbergsskolan',x:px,y:py,r:5})}
function updateNorrClock(){const H=NORR.hands;if(!H||typeof S.time!=='number')return;const d=Math.hypot(P.x-H.hub.position.x,P.y-H.hub.position.z);H.hub.visible=d<500;if(!H.hub.visible)return;const m=S.time%720;H.hh.rotation.z=-m/720*TAU;H.mh.rotation.z=-(S.time%60)/60*TAU}
function norrMenu(){openMenu({page:'LAZY-TEXT 314 · NORRBERGET',title:'NORRBERGSSKOLAN',lines:[{t:tr('Sommarlov. Dörrarna är låsta och i klassrummen står stolarna uppställda på bänkarna. Det luktar golvvax genom brevinkastet.','Summer holidays. The doors are locked and in the classrooms the chairs are stacked on the desks. Floor wax smells through the letterbox.'),sub:1}],opts:[
  {t:tr('Titta in genom fönstret','Look in through the window'),f:()=>{closeMenu();toast('Norrbergsskolan',tr('En karta över Sverige med alla landskap, ett overheadapparat på en vagn och en ekorre i en glasburk på katedern. På tavlan står det GLAD SOMMAR! med rosa krita.','A map of Sweden with all the provinces, an overhead projector on a trolley and a stuffed squirrel in a jar on the teacher\'s desk. GLAD SOMMAR! is written on the board in pink chalk.'),'#d8c070')}},
  {t:tr('Läs anslagstavlan vid entrén','Read the notice board by the entrance'),f:()=>{closeMenu();toast(tr('Anslagstavlan','The notice board'),tr('Skolavslutning i Vaxholms kyrka fredag 10 juni kl 9. Hittegods: en grön Kånken och tre innebandyklubbor. Storbildsskärm i matsalen: Sverige–Kamerun söndag 19 juni kl 22.','End of term in Vaxholm church Friday 10 June at 9. Lost property: a green Kånken and three floorball sticks. Big screen in the dining hall: Sweden v Cameroon, Sunday 19 June at 10 pm.'),'#d8c070')}}]});return true}

// ================= Lägret: two clay tennis courts at x-341 y-98, with a ball machine to play against =================
const TCF={x:-341.6,y:-97.7,a:1.6145,L:37.8,W:40,kind:'tennis'};FIELDS.push(TCF);
const TCOURTS=[{v:-10.05,n:1},{v:10.0,n:2}];
function tcW(c,s,t){const ca=Math.cos(TCF.a),sa=Math.sin(TCF.a);const v=c.v+t;return [TCF.x+ca*s-sa*v,TCF.y+sa*s+ca*v]}
function clayTex(){const W=512,H=1024,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#b4552e';c.fillRect(0,0,W,H);
  const img=c.getImageData(0,0,W,H),D=img.data;for(let i=0;i<D.length;i+=4){const n=(Math.random()-0.5)*26;D[i]+=n;D[i+1]+=n*0.7;D[i+2]+=n*0.5}c.putImageData(img,0,0);
  c.globalAlpha=0.07;for(let k=0;k<70;k++){c.strokeStyle=Math.random()<0.5?'#7a3218':'#d07048';c.lineWidth=6+Math.random()*16;const y=Math.random()*H;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(W*0.3,y+(Math.random()-0.5)*80,W*0.7,y+(Math.random()-0.5)*80,W,y+(Math.random()-0.5)*40);c.stroke()}c.globalAlpha=1;
  // lines: the area is 19 x 36.6 m; 1 m = 26.95 px across and 27.98 px along
  const kx=W/19,ky=H/36.6,X=t=>W/2+t*kx,Y=s=>H/2+s*ky;c.fillStyle='#f2efe4';const ln=(x0,y0,x1,y1)=>c.fillRect(Math.min(X(x0),X(x1))-1.3,Math.min(Y(y0),Y(y1))-1.3,Math.abs(X(x1)-X(x0))+2.6,Math.abs(Y(y1)-Y(y0))+2.6);
  for(const t of [-5.485,-4.115,4.115,5.485])ln(t,-11.885,t,11.885);for(const s of [-11.885,11.885])ln(-5.485,s,5.485,s);for(const s of [-6.4,6.4])ln(-4.115,s,4.115,s);ln(0,-6.4,0,6.4);for(const s of [-11.885,11.885])ln(0,s,0,s-Math.sign(s)*0.15);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
function fenceTex(){const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');c.strokeStyle='#2f4a36';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(64,64);c.moveTo(64,0);c.lineTo(0,64);c.moveTo(-32,32);c.lineTo(32,96);c.moveTo(32,-32);c.lineTo(96,32);c.moveTo(96,32);c.lineTo(32,96);c.moveTo(32,-32);c.lineTo(-32,32);c.stroke();
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function netTex(){const cv=document.createElement('canvas');cv.width=cv.height=32;const c=cv.getContext('2d');c.strokeStyle='#151515';c.lineWidth=2;c.strokeRect(1,1,30,30);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function makeBallMachine(){const g=new THREE.Group();const body=mat(0x2f5a8a,{roughness:0.45}),blk=mat(0x1a1a1a,{roughness:0.7}),ball=mat(0xd8f03a,{roughness:0.8});
  g.add(rbox(0.62,0.42,0.5,0.06,body,0,0.38,0));const hop=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.22,0.32,14,1,true),mat(0x2a2c2e,{roughness:0.6,side:THREE.DoubleSide}));hop.position.y=0.75;g.add(hop);
  for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.034,8,6),ball);const a=i*2.4,r=0.08+(i%3)*0.07;b.position.set(Math.cos(a)*r,0.83+(i%2)*0.04,Math.sin(a)*r);g.add(b)}
  const tube=vcyl(0.05,0.05,0.34,blk,12);tube.rotation.z=Math.PI/2-0.25;tube.position.set(0.36,0.55,0);g.add(tube);
  for(const z of [-0.27,0.27]){const w=vcyl(0.12,0.12,0.06,blk,14);w.rotation.x=Math.PI/2;w.position.set(-0.18,0.12,z);g.add(w)}const h=rbox(0.04,0.04,0.5,0.015,blk,-0.42,0.62,0);g.add(h);return g}
function addTennis(){const g=new THREE.Group();const h=TCF.h;const clay=new THREE.MeshStandardMaterial({map:clayTex(),roughness:0.95});
  const fmat=new THREE.MeshStandardMaterial({map:fenceTex(),transparent:true,alphaTest:0.4,side:THREE.DoubleSide,roughness:0.8,color:0xffffff});fmat.map.repeat.set(1,1);
  const post=mat(0x2c4632,{roughness:0.5,metalness:0.4}),white=mat(0xf2f2ee,{roughness:0.5}),wood=mat(0x6b4a2e,{roughness:0.85});const nm=new THREE.MeshStandardMaterial({map:netTex(),transparent:true,alphaTest:0.3,side:THREE.DoubleSide,roughness:0.8});
  for(const c of TCOURTS){const put=(m,s,t,y,rot)=>{const [x,z]=tcW(c,s,t);m.position.set(x,y,z);m.rotation.y=(rot||0)-TCF.a;g.add(m);return m};
    const pl=new THREE.Mesh(new THREE.PlaneGeometry(19,36.6),clay);pl.rotation.x=-Math.PI/2;const pg=new THREE.Group();pg.add(pl);put(pg,0,0,h+0.03,Math.PI/2);pl.receiveShadow=true;
    // fence: 3 m chain link on green posts round the court, with a gate at the north end
    const FS=18.3,FT=9.5,FH=3.0;const side=(s0,t0,s1,t1,gap)=>{const L=Math.hypot(s1-s0,t1-t0);const n=Math.ceil(L/3);for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n,t=t0+(t1-t0)*i/n;const p=vcyl(0.035,0.035,FH,post,8);put(p,s,t,h+FH/2,0)}
      const segs=gap?[[0,(gap[0]-0.6)/L],[(gap[0]+0.6)/L,1]]:[[0,1]];for(const [k0,k1] of segs){const ls=L*(k1-k0);const tex=fmat.map.clone();tex.needsUpdate=true;tex.repeat.set(ls*2.2,FH*2.2);const m2=fmat.clone();m2.map=tex;const pm=new THREE.Mesh(new THREE.PlaneGeometry(ls,FH),m2);
        const sm=s0+(s1-s0)*(k0+k1)/2,tm=t0+(t1-t0)*(k0+k1)/2;const ang=Math.atan2(t1-t0,s1-s0);put(pm,sm,tm,h+FH/2,-ang);const rail=vcyl(0.025,0.025,ls,post,6);rail.rotation.z=Math.PI/2;const rg=new THREE.Group();rg.add(rail);put(rg,sm,tm,h+FH,-ang)}};
    side(-FS,-FT,FS,-FT);side(-FS,FT,FS,FT);side(-FS,-FT,-FS,FT,[2*FT-1.6]);side(FS,-FT,FS,FT);
    // the net with its posts, white band and centre strap
    for(const t of [-6.4,6.4]){const p=vcyl(0.04,0.04,1.07,post,10);put(p,0,t,h+0.535,0)}
    {const tex=nm.map.clone();tex.needsUpdate=true;tex.repeat.set(12.8/0.045,0.95/0.045);const m2=nm.clone();m2.map=tex;const nt=new THREE.Mesh(new THREE.PlaneGeometry(12.8,0.88),m2);put(nt,0,0,h+0.5,Math.PI/2)}
    put(new THREE.Mesh(new THREE.BoxGeometry(0.02,0.06,12.8),white),0,0,h+0.95,0);put(new THREE.Mesh(new THREE.BoxGeometry(0.02,0.92,0.05),white),0,0,h+0.47,0);
    // a bench by the net and the ball machine at the north baseline
    {const b=new THREE.Group();b.add(bx(1.8,0.05,0.38,wood,0,0.45,0));b.add(bx(1.8,0.3,0.04,wood,0,0.68,-0.18));for(const x of [-0.75,0.75])b.add(bx(0.06,0.45,0.36,post,x,0.22,0));put(b,1.5,8.4,h,Math.PI)}
    c.machine=makeBallMachine();put(c.machine,-12.9,0,h+0.03,0);
    {const [x,y]=tcW(c,-FS-1.0,FT-1.6);POIS.push({kind:'tennis',name:tr('Tennisbana '+c.n,'Tennis court '+c.n),x,y,r:2.6,court:c})}}
  // sign on the fence by the gates
  {const sg=textPlane('LÄGRETS TENNISBANOR',3.2,0.42,'bold % Georgia,serif','#f4f0e0','#23452e');const [x,z]=tcW(TCOURTS[0],-18.36,4);sg.position.set(x,h+2.1,z);sg.rotation.y=-TCF.a-Math.PI/2;g.add(sg)}
  g.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=true});scene.add(g)}
function makeRacket(){const g=new THREE.Group();const fr=mat(0xe8e6e0,{roughness:0.35}),grip=mat(0x2a2a30,{roughness:0.8});
  const head=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.011,6,28),fr);head.scale.set(1,1.28,1);head.position.y=0.5;g.add(head);
  const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');c.strokeStyle='rgba(240,240,230,0.9)';c.lineWidth=1;for(let i=4;i<64;i+=5){c.beginPath();c.moveTo(i,0);c.lineTo(i,64);c.moveTo(0,i);c.lineTo(64,i);c.stroke()}
  const st=new THREE.Mesh(new THREE.CircleGeometry(0.125,24),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,side:THREE.DoubleSide,depthWrite:false}));st.scale.set(1,1.28,1);st.position.y=0.5;g.add(st);
  for(const s of [-1,1]){const th=new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.009,0.2,6),fr);th.position.set(s*0.04,0.27,0);th.rotation.z=-s*0.22;g.add(th)}
  const hd=vcyl(0.016,0.016,0.24,grip,8);hd.position.y=0.06;g.add(hd);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
const TENNIS={on:false,c:null,ps:12.4,pt:0,b:null,bm:null,wait:0,sw:-1,swSide:1,hitThis:false,rally:0,hits:0,balls:0,best:0,msg:'',msgT:0,hud:null,racket:null,held:null,shadow:null};
function tennisMenu(p){const c=p.court;openMenu({page:'LAZY-TEXT 341 · LÄGRET',title:tr('LÄGRETS TENNISBANOR','THE TENNIS COURTS AT LÄGRET'),lines:[{t:tr('Två grusbanor bakom kyrkogården. Banan är nysopad och linjerna rena. Vid nätet står en bollmaskin och ett rack med lånerackar. En lapp: "Bokning i bollhallen. Lämna bollarna i maskinen."','Two clay courts behind the churchyard. The court has been swept and the lines are clean. By the net there is a ball machine and a rack of loan rackets. A note: "Booking at the sports hall. Leave the balls in the machine."'),sub:1}],opts:[
  {t:tr('Spela mot bollmaskinen','Play against the ball machine'),f:()=>{closeMenu();tennisStart(c)}},
  {t:tr('Bästa serie hittills: ','Best rally so far: ')+(S.tennisBest||0),dis:true,f:()=>{}}]});return true}
function tennisStart(c){if(P.mode!=='foot')return;const T=TENNIS;T.on=true;T.c=c;T.ps=12.4;T.pt=0;T.b=null;T.wait=1.8;T.sw=-1;T.rally=0;T.hits=0;T.balls=0;T.best=S.tennisBest||0;T.msg=tr('Bollmaskinen värms upp','The ball machine warms up');T.msgT=1.6;
  if(HELD.kind){T.held=HELD.kind;dropHeld()}else T.held=null;
  if(!T.racket){T.racket=makeRacket();scene.add(T.racket)}T.racket.visible=true;
  if(!T.bm){T.bm=new THREE.Mesh(new THREE.SphereGeometry(0.05,14,10),new THREE.MeshStandardMaterial({color:0xdcf23a,roughness:0.8,emissive:0x303800}));T.bm.castShadow=true;scene.add(T.bm);
    T.shadow=new THREE.Mesh(new THREE.CircleGeometry(0.06,12),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:0.35,depthWrite:false}));T.shadow.rotation.x=-Math.PI/2;scene.add(T.shadow)}T.bm.visible=false;T.shadow.visible=false;
  if(!T.hud){const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;top:58px;transform:translateX(-50%);padding:6px 12px;background:rgba(0,0,0,0.55);color:#ffe81a;font:bold 13px monospace;border-radius:4px;pointer-events:none;z-index:30;white-space:pre;text-align:center';document.body.appendChild(d);T.hud=d}T.hud.style.display='block';
  toast(tr('Tennis','Tennis'),tr('Vänster och höger springer i sidled, upp och ner fram och tillbaka. Mellanslag eller F slår, i rätt ögonblick. E slutar.','Left and right run sideways, up and down move in and out. Space or F swings, at the right moment. E stops.'),'#dcf23a');tennisPlace(0)}
function tennisStop(){const T=TENNIS;T.on=false;if(T.hud)T.hud.style.display='none';if(T.racket)T.racket.visible=false;if(T.bm){T.bm.visible=false;T.shadow.visible=false}T.b=null;
  if(T.best>(S.tennisBest||0))S.tennisBest=T.best;const [x,y]=tcW(T.c,-19.3,7.9);P.x=x;P.y=y;P.h=surfAt(x,y,P.h+1);P.a=TCF.a+Math.PI;P.spd=0;camInit=false;if(T.held)give(T.held);
  toast(tr('Tennis','Tennis'),tr(`${T.hits} bra slag på ${T.balls} bollar. Bästa serie: ${S.tennisBest||0}.`,`${T.hits} good shots from ${T.balls} balls. Best rally: ${S.tennisBest||0}.`),'#dcf23a');advance(Math.max(5,Math.round(T.balls*0.4)))}
function tennisPlace(spd){const T=TENNIS;const [x,y]=tcW(T.c,T.ps,T.pt);P.x=x;P.y=y;P.h=TCF.h+0.03;P.a=TCF.a+Math.PI;P.spd=spd}
function tennisFire(){const T=TENNIS;const k=Math.min(T.rally,12);const s0=-12.5,t0=(Math.random()-0.5)*0.3,z0=0.95;const sl=5.2+Math.random()*(4.5+k*0.15),tl=(Math.random()-0.5)*(5.2+k*0.25),Tf=1.28-k*0.025;
  T.b={s:s0,t:t0,z:z0,vs:(sl-s0)/Tf,vt:(tl-t0)/Tf,vz:(0.05-z0+0.5*9.81*Tf*Tf)/Tf,from:'m',bn:0,age:0,judged:false,net:false};T.balls++;T.hitThis=false;pock(260,0.25,0.09)}
function tennisSay(m){TENNIS.msg=m;TENNIS.msgT=1.4}
function tennisSwing(){const T=TENNIS;if(T.sw>=0&&T.sw<0.38)return;T.sw=0;T.hitThis=false;const b=T.b;T.swSide=b&&b.t>T.pt?-1:1;woosh()}
function tennisStep(dt){const T=TENNIS;const mx=(keys.right?1:0)-(keys.left?1:0),my=(keys.up?1:0)-(keys.down?1:0);const sp=keys.shift?7:4.8;
  T.pt=clamp(T.pt-mx*sp*dt,-7,7);T.ps=clamp(T.ps-my*sp*dt,1.2,16.5);tennisPlace(mx||my?sp:0);if(mx||my)P.ph+=dt*sp/(1.5+sp*0.28)*TAU;
  if(T.sw>=0){T.sw+=dt;if(T.sw>0.5)T.sw=-1}
  if(T.msgT>0)T.msgT-=dt;
  if(!T.b){T.wait-=dt;if(T.wait<=0)tennisFire()}
  const b=T.b;if(b){b.age+=dt;const n=3;for(let k=0;k<n;k++){const h=dt/n;const sPrev=b.s;b.vz-=9.81*h;b.s+=b.vs*h;b.t+=b.vt*h;b.z+=b.vz*h;
      if(!b.net&&((sPrev>0&&b.s<=0)||(sPrev<0&&b.s>=0))&&Math.abs(b.t)<6.4&&b.z<0.96){b.net=true;b.vs*=-0.08;b.vt*=0.2;b.s=sPrev;pock(160,0.12,0.12);if(b.from==='p'&&!b.judged){b.judged=true;T.rally=0;tennisSay(tr('I nät!','Into the net!'))}}
      if(b.z<=0.05&&b.vz<0){b.z=0.05;b.vz=-b.vz*0.68;b.vs*=0.78;b.vt*=0.78;b.bn++;if(b.bn<4)pock(700,0.06+0.1/(b.bn),0.05);
        if(b.from==='p'&&!b.judged){b.judged=true;const inside=b.s<0&&b.s>-11.885&&Math.abs(b.t)<4.115;if(inside){T.rally++;T.hits++;if(T.rally>T.best){T.best=T.rally;if(T.best>(S.tennisBest||0))S.tennisBest=T.best}tennisSay(T.rally>2?tr('Inne! Serie ','In! Rally ')+T.rally:tr('Inne!','In!'))}else{T.rally=0;tennisSay(tr('Ute!','Out!'))}}
        if(b.from==='m'&&b.bn===2&&!b.judged){b.judged=true;T.rally=0;tennisSay(tr('Missad','Missed'))}}}
    // the swing: contact if the ball is beside the player while the racket comes through
    if(b.from==='m'&&T.sw>=0.05&&T.sw<=0.32&&!T.hitThis&&b.bn<2){const ds=b.s-T.ps,dl=b.t-T.pt;if(Math.abs(ds)<1.15&&Math.abs(dl)<1.8&&b.z<2.3){T.hitThis=true;
        const q=clamp(1-Math.abs(T.sw-0.17)/0.15,0,1)*clamp(1.25-Math.abs(Math.abs(dl)-0.9)*0.6,0.4,1);const sl=-(5+Math.random()*5.5)+(Math.random()-0.5)*(1-q)*11,tl=(Math.random()-0.5)*5.4+(Math.random()-0.5)*(1-q)*11;
        const Tf=clamp(0.95+(Math.random()-0.5)*0.25-(1-q)*Math.random()*0.55,0.42,1.3);const z0=Math.max(0.35,b.z);
        Object.assign(b,{from:'p',bn:0,judged:false,net:false,age:0,vs:(sl-b.s)/Tf,vt:(tl-b.t)/Tf,vz:(0.05-z0+0.5*9.81*Tf*Tf)/Tf,z:z0});pock(q>0.6?520:420,0.32,0.06)}}
    if(b.from==='m'&&(b.s>18||(b.bn>=2&&b.age>3))){if(!b.judged){T.rally=0;tennisSay(tr('Missad','Missed'))}T.b=null;T.wait=1.1}
    else if(b.from==='p'&&(b.s<-18.5||b.bn>=3||b.age>4||Math.abs(b.t)>9.4)){T.b=null;T.wait=0.9}
    else if(b.net&&b.age>2.5){T.b=null;T.wait=0.9}}
  if(T.b){const [x,z]=tcW(T.c,T.b.s,T.b.t);T.bm.position.set(x,TCF.h+T.b.z,z);T.bm.visible=true;T.shadow.position.set(x,TCF.h+0.045,z);T.shadow.visible=true}else{T.bm.visible=false;T.shadow.visible=false}
  T.hud.textContent=tr(`Bollar ${T.balls} · Bra slag ${T.hits} · Serie ${T.rally} · Bästa ${T.best}`,`Balls ${T.balls} · Good shots ${T.hits} · Rally ${T.rally} · Best ${T.best}`)+(T.msgT>0?'\n'+T.msg:'')+'\n'+tr('← → ↑ ↓ spring · Mellanslag/F slå · E sluta','← → ↑ ↓ run · Space/F swing · E stop')}
// racket in the right hand; the body turns through the stroke
const _tv=new THREE.Vector3(),_tv2=new THREE.Vector3();
function tennisRig(k){const T=TENNIS,u=k.userData,A=u.arms;const p=T.sw>=0?clamp(T.sw/0.42,0,1):-1;const sd=T.swSide;
  A[1].sh.rotation.set(0,0,0);A[1].el.rotation.set(0,0,0);
  if(p<0){A[1].sh.rotation.z=0.55;A[1].sh.rotation.x=0.35;A[1].el.rotation.z=0.9;k.rotation.y+=0.25}
  else{const e=p<0.5?p/0.5:1,f=Math.sin(Math.min(1,p)*Math.PI);const tw=sd>0?(-0.95+2.1*p):(0.95-2.1*p);k.rotation.y+=tw;A[1].sh.rotation.z=0.4+0.5*f;A[1].sh.rotation.x=sd>0?1.25:-0.55+0.9*e;A[1].el.rotation.z=0.25+0.3*(1-f)}
  if(A[0]){A[0].sh.rotation.set(0,0,0);A[0].sh.rotation.z=0.5;A[0].sh.rotation.x=-0.3;A[0].el.rotation.set(0,0,1.0)}}
function tennisRacket(){const T=TENNIS;if(!T.racket||!karl)return;handWorld(_tv);const A=karl.userData.arms[1];A.sh.getWorldPosition(_tv2);const d=_tv.clone().sub(_tv2);if(d.lengthSq()<1e-6)d.set(0,-1,0);d.normalize();
  T.racket.position.copy(_tv).addScaledVector(d,-0.04);T.racket.quaternion.setFromUnitVectors(_tUp,d)}
const _tUp=new THREE.Vector3(0,1,0);

// ---------- hooks ----------
{const _acp=addCustomPlaces;addCustomPlaces=function(){_acp();for(const f of [addNorrberget,addTennis])try{f()}catch(e){console.error('v24 extras',e)}}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='norr')return norrMenu(p);if(p.kind==='tennis')return tennisMenu(p);return _x(p)}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='norr')return tr('Gå fram till Norrbergsskolan','Walk up to Norrbergsskolan');if(p.kind==='tennis')return tr('Gå in på tennisbanan','Go onto the tennis court');return _l(p)}}
{const _s=step;step=function(dt){if(TENNIS.on){updateFerries(dt);updateWax(dt);tennisStep(dt);return}_s(dt)}}
{const _d=doInteract;doInteract=function(){if(TENNIS.on){tennisStop();return}_d()}}
{const _j=jump;jump=function(){if(TENNIS.on){tennisSwing();return}_j()}}
{const _iu=itemUse;itemUse=function(){if(TENNIS.on){tennisSwing();return}_iu()}}
{const _ip=itemPose;itemPose=function(k,dt){_ip(k,dt);if(TENNIS.on&&k===karl){tennisRig(k);tennisRacket()}}}
{const _u=updateLife;updateLife=function(dt){_u(dt);updateNorrClock()}}
{const _c=updateCamera;updateCamera=function(dt){if(TENNIS.on){const T=TENNIS;const [x,z]=tcW(T.c,T.ps+5.2,T.pt*0.7);const [lx,lz]=tcW(T.c,T.ps-9,T.pt*0.35);camera.position.set(x,TCF.h+3.1,z);camera.lookAt(lx,TCF.h+0.6,lz);return}_c(dt)}}

// ================= apple trees: a short crooked trunk, scaffold limbs and a broad canopy of leaf clusters with small green June apples =================
let APPLE_LEAF=null,APPLE_BARK=null;const APPLE_VAR=[];
function appleLeafMat(){if(APPLE_LEAF)return APPLE_LEAF;const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d');const r=mulberry32(4711);
  for(let i=0;i<190;i++){const a=r()*TAU,d=Math.pow(r(),0.6)*N*0.44;const x=N/2+Math.cos(a)*d,y=N/2+Math.sin(a)*d*0.9;const L=10+r()*9,W=L*0.48;const g=0.32+r()*0.3;
    c.fillStyle=`rgb(${Math.round(38+g*60)},${Math.round(70+g*85)},${Math.round(22+g*30)})`;c.save();c.translate(x,y);c.rotate(r()*TAU);c.beginPath();c.moveTo(-L/2,0);c.quadraticCurveTo(0,-W,L/2,0);c.quadraticCurveTo(0,W,-L/2,0);c.fill();
    c.strokeStyle='rgba(20,40,10,0.35)';c.lineWidth=0.8;c.beginPath();c.moveTo(-L/2,0);c.lineTo(L/2,0);c.stroke();c.restore()}
  for(let i=0;i<7;i++){const a=r()*TAU,d=r()*N*0.33;const x=N/2+Math.cos(a)*d,y=N/2+Math.sin(a)*d;c.fillStyle='#8fae3a';c.beginPath();c.arc(x,y,3.2+r()*1.6,0,TAU);c.fill();c.fillStyle='rgba(255,255,220,0.35)';c.beginPath();c.arc(x-1,y-1,1.2,0,TAU);c.fill()}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;APPLE_LEAF=new THREE.MeshStandardMaterial({map:t,alphaTest:0.45,side:THREE.DoubleSide,roughness:0.85});return APPLE_LEAF}
function appleBarkMat(){return APPLE_BARK||(APPLE_BARK=new THREE.MeshStandardMaterial({color:0x5b4b3d,roughness:1}))}
function appleVariant(i){if(APPLE_VAR[i])return APPLE_VAR[i];const r=mulberry32(9001+i*131);const g=new THREE.Group();const bark=appleBarkMat(),leaf=appleLeafMat();
  const limb=(a,b,r0,r1)=>{const d=new THREE.Vector3().subVectors(b,a);const L=d.length();const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r0,L,6),bark);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());g.add(m)};
  const cards=[];const card=(p,s)=>{for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s*0.92),leaf);m.position.copy(p);m.rotation.set((r()-0.5)*1.2,k*Math.PI/3+r()*0.5,(r()-0.5)*0.8);g.add(m)}cards.push(p)};
  const top=new THREE.Vector3((r()-0.5)*0.25,0.95+r()*0.3,(r()-0.5)*0.25);limb(new THREE.Vector3(0,0,0),top,0.15,0.11);
  const n=4+Math.floor(r()*2);for(let k=0;k<n;k++){const az=k/n*TAU+(r()-0.5)*0.8,el=0.45+r()*0.5,L=1.3+r()*0.7;const dir=new THREE.Vector3(Math.cos(az)*Math.cos(el),Math.sin(el),Math.sin(az)*Math.cos(el));
    const e=top.clone().addScaledVector(dir,L);const mid=top.clone().addScaledVector(dir,L*0.55);mid.y+=0.08;limb(top,mid,0.085,0.06);limb(mid,e,0.06,0.03);card(e.clone().add(new THREE.Vector3(0,0.15,0)),1.15+r()*0.35);
    for(const sd of [-1,1]){const az2=az+sd*(0.5+r()*0.4),el2=el*0.6+0.1,L2=0.7+r()*0.5;const d2=new THREE.Vector3(Math.cos(az2)*Math.cos(el2),Math.sin(el2),Math.sin(az2)*Math.cos(el2));const e2=mid.clone().addScaledVector(d2,L2);limb(mid,e2,0.035,0.014);card(e2.clone().add(new THREE.Vector3(0,0.12,0)),1.0+r()*0.35)}
    card(mid.clone().add(new THREE.Vector3(0,0.45,0)),1.1)}
  card(new THREE.Vector3(0,top.y+1.35,0),1.5);card(new THREE.Vector3(0.3,top.y+1.1,-0.3),1.3);
  const m=mergeStatic(g);const out={wood:null,leaf:null};const cy=top.y+0.9;
  m.traverse(o=>{if(!o.isMesh)return;if(o.material===leaf){const P=o.geometry.attributes.position,Nn=o.geometry.attributes.normal;for(let j=0;j<P.count;j++){const x=P.getX(j),y=P.getY(j)-cy,z=P.getZ(j);const l=Math.hypot(x,y*1.6,z)||1;Nn.setXYZ(j,x/l*0.75,y*1.6/l*0.75+0.35,z/l*0.75)}Nn.needsUpdate=true;out.leaf=o.geometry}else out.wood=o.geometry});
  APPLE_VAR[i]=out;return out}
// single trees (orchards, the Vega cottage)
function makeAppleTree(r){const v=appleVariant(Math.floor(r()*4));const g=new THREE.Group();const s=0.85+r()*0.3;const w=new THREE.Mesh(v.wood,appleBarkMat()),l=new THREE.Mesh(v.leaf,appleLeafMat());g.add(w,l);g.scale.set(s,s*(0.9+r()*0.2),s);return g}
// instanced in the garden chunks; replaces the old trunk + two-ball crowns
function appleInst(list,add){if(!list.length)return;const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),sv=new THREE.Vector3(),pv=new THREE.Vector3(),e=new THREE.Euler();
  for(let vi=0;vi<4;vi++){const items=list.filter((it,i)=>((i*7+Math.floor(it[0]*3))&3)===vi);if(!items.length)continue;const v=appleVariant(vi);
    for(const [geo,mt] of [[v.wood,appleBarkMat()],[v.leaf,appleLeafMat()]]){const im=new THREE.InstancedMesh(geo,mt,items.length);items.forEach(([x,y,sc],i)=>{pv.set(x,groundAt(x,y)-0.05,y);q.setFromEuler(e.set(0,(x*1.7+y)%TAU,0));sv.set(sc,sc,sc);m4.compose(pv,q,sv);im.setMatrixAt(i,m4)});im.castShadow=true;im.receiveShadow=true;im.computeBoundingSphere();add(im)}}}

// ================= Waxholms Hotell (1902): cream plaster, slate mansard roofs with arched dormers, the round corner tower with its
// red-brown top storey and bell roof, a glazed veranda round the east wing, the terrace with red awnings, and the name on the front =================
const HOTEL={x:247,y:53,a:0.151};
BFIX.del.push([245,51.9]);
for(const r of [[-28.1,-9.9,2.5,7.5],[2.5,-11.5,23,4.8],[2.5,4.8,29,10.35],[23,-11.5,29,4.8]])BFIX.add.push({x:HOTEL.x,y:HOTEL.y,a:HOTEL.a,r,ov:{skip:true}});
function hotelW(u,v){const c=Math.cos(HOTEL.a),s=Math.sin(HOTEL.a);return [HOTEL.x+u*c-v*s,HOTEL.y+u*s+v*c]}
function hotelFacadeTex(){const W=256,H=800,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');const k=H/10.6;const Y=h=>H-h*k;
  c.fillStyle='#e8dcbc';c.fillRect(0,0,W,H);const img=c.getImageData(0,0,W,H),D=img.data;for(let i=0;i<D.length;i+=4){const n=(Math.random()-0.5)*10;D[i]+=n;D[i+1]+=n;D[i+2]+=n*0.8}c.putImageData(img,0,0);
  c.fillStyle='rgba(120,100,70,0.18)';for(let h=0.45;h<3.9;h+=0.45)c.fillRect(0,Y(h),W,2);// rusticated ground floor
  c.fillStyle='#f6f2e8';c.fillRect(0,Y(4.15),W,0.22*k);c.fillRect(0,Y(7.35),W,0.12*k);c.fillRect(0,Y(10.6),W,0.42*k);c.fillStyle='rgba(0,0,0,0.12)';c.fillRect(0,Y(3.93),W,3);c.fillRect(0,Y(10.18),W,3);
  const win=(cx,y0,w,h,arch)=>{const x0=cx-w/2;c.fillStyle='#f8f5ee';c.fillRect(x0-7,Y(y0+h)-7,w+14,h*k+14);if(arch){c.beginPath();c.arc(cx,Y(y0+h)-2,w/2+7,Math.PI,0);c.fill()}
    c.fillStyle='#26323a';c.fillRect(x0,Y(y0+h),w,h*k);if(arch){c.beginPath();c.arc(cx,Y(y0+h),w/2,Math.PI,0);c.fill()}
    c.fillStyle='rgba(160,190,210,0.25)';c.fillRect(x0+3,Y(y0+h)+3,w*0.4,h*k*0.5);c.fillStyle='#f8f5ee';c.fillRect(cx-2.5,Y(y0+h)-(arch?w/2:0),5,h*k+(arch?w/2:0));c.fillRect(x0,Y(y0+h*0.62),w,4);
    c.fillStyle='#d8ccb0';c.fillRect(x0-10,Y(y0)-2,w+20,7)};
  win(W/2,0.9,0.36*W,2.5,true);win(W/2,4.9,0.32*W,1.85,false);win(W/2,8.0,0.3*W,1.7,false);
  c.fillStyle='#f6f2e8';c.beginPath();c.moveTo(W/2-0.25*W,Y(6.95));c.lineTo(W/2,Y(7.3));c.lineTo(W/2+0.25*W,Y(6.95));c.fill();// pediment over the first floor
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;return t}
function mansardGeo(u0,v0,u1,v1,y0,ins,h1,h2){const P=[];const q=(a,b,c,d)=>P.push(...a,...b,...c,...a,...c,...d);const o=[[u0,y0,v0],[u1,y0,v0],[u1,y0,v1],[u0,y0,v1]],i=[[u0+ins,y0+h1,v0+ins],[u1-ins,y0+h1,v0+ins],[u1-ins,y0+h1,v1-ins],[u0+ins,y0+h1,v1-ins]];
  for(let k=0;k<4;k++){const j=(k+1)%4;q(o[k],o[j],i[j],i[k])}const du=u1-u0-2*ins,dv=v1-v0-2*ins;const hr=Math.min(du,dv)/2;const yt=y0+h1+h2;
  if(du>=dv){const a=[u0+ins+hr,yt,(v0+v1)/2],b=[u1-ins-hr,yt,(v0+v1)/2];q(i[0],i[1],b,a);q(i[2],i[3],a,b);P.push(...i[1],...i[2],...b,...i[3],...i[0],...a)}
  else{const a=[(u0+u1)/2,yt,v0+ins+hr],b=[(u0+u1)/2,yt,v1-ins-hr];q(i[1],i[2],b,a);q(i[3],i[0],a,b);P.push(...i[0],...i[1],...a,...i[2],...i[3],...b)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g}
function addHotel(){const g=new THREE.Group();const H=10.6;let gmax=-1e9,gmin=1e9;for(let u=-28;u<=29;u+=4)for(let v=-11.5;v<=13.7;v+=3){const [x,y]=hotelW(u,v);const h=groundAt(x,y);gmax=Math.max(gmax,h);gmin=Math.min(gmin,h)}const f0=Math.max(1.2,gmax+0.15);
  const ftex=hotelFacadeTex();const slate=mat(0x3b3f45,{roughness:0.72,side:THREE.DoubleSide}),white=mat(0xf4f1e8,{roughness:0.55}),cream=mat(0xe6d9b8,{roughness:0.85}),red=mat(0x7a3424,{roughness:0.8}),glass=mat(0x2a3640,{roughness:0.06,metalness:0.55,side:THREE.DoubleSide}),deck=mat(0x8a7056,{roughness:0.85}),awn=mat(0xa82a24,{roughness:0.8,side:THREE.DoubleSide}),gold=mat(0xc8a040,{roughness:0.35,metalness:0.7});
  const wall=(u0,v0,u1,v1)=>{const L=Math.hypot(u1-u0,v1-v0);const n=Math.max(1,Math.round(L/3.4));const t=ftex.clone();t.needsUpdate=true;t.repeat.set(n,1);const m=new THREE.Mesh(new THREE.PlaneGeometry(L,H+f0-gmin+0.5),new THREE.MeshStandardMaterial({map:t,roughness:0.85,side:THREE.DoubleSide}));
    t.repeat.set(n,(H+f0-gmin+0.5)/H);t.offset.set(0,-(f0-gmin+0.5)/H);m.position.set((u0+u1)/2,(f0+H+gmin-0.5)/2,(v0+v1)/2);m.rotation.y=Math.atan2(-(v1-v0),u1-u0);g.add(m)};
  // wings: walls go round each block counter-clockwise seen from above so the planes face out
  const block=(u0,v0,u1,v1,skip)=>{const e=[[u0,v1,u1,v1],[u1,v1,u1,v0],[u1,v0,u0,v0],[u0,v0,u0,v1]];e.forEach((s,i)=>{if(!(skip&&skip.includes(i)))wall(...s)});
    g.add(new THREE.Mesh(mansardGeo(u0-0.15,v0-0.15,u1+0.15,v1+0.15,f0+H,1.0,2.8,1.1),slate));const cor=new THREE.Mesh(new THREE.BoxGeometry(u1-u0+0.5,0.28,v1-v0+0.5),white);cor.position.set((u0+u1)/2,f0+H-0.02,(v0+v1)/2);g.add(cor);
    // arched dormers on the long sides
    for(const [va,sg] of [[v1,1],[v0,-1]]){const n=Math.floor((u1-u0)/3.4);for(let k=0;k<n;k++){const u=u0+(k+0.5)*(u1-u0)/n;const d=new THREE.Group();d.add(bx(1.3,1.2,1.0,white,0,0.6,0));const ar=new THREE.Mesh(new THREE.CylinderGeometry(0.65,0.65,1.0,12,1,false,0,Math.PI),slate);ar.rotation.z=Math.PI/2;ar.rotation.y=Math.PI/2;ar.position.y=1.2;d.add(ar);
        const w=new THREE.Mesh(new THREE.PlaneGeometry(0.8,1.15),glass);w.position.set(0,0.75,0.505);d.add(w);d.position.set(u,f0+H+0.55,va-sg*0.55);d.rotation.y=sg>0?0:Math.PI;g.add(d)}}};
  block(-28.1,-9.9,2.5,7.5);block(2.5,-11.5,23,4.8);
  // plinth so the walls meet the sloping quay
  {const pl=new THREE.Mesh(new THREE.BoxGeometry(51.5,f0-gmin+0.6,17.6),mat(0x8e8778,{roughness:0.95}));pl.position.set(-2.6,(f0+gmin-0.6)/2,-2.2);g.add(pl)}
  // the round tower on the front of the east wing
  {const tu=8.6,tv=2.6,R=3.4,Ht=H+4.2;const t=new THREE.Mesh(new THREE.CylinderGeometry(R,R*1.03,Ht-3.4,24),cream);t.position.set(tu,f0+(Ht-3.4)/2,tv);g.add(t);
    const band=new THREE.Mesh(new THREE.CylinderGeometry(R*1.01,R*1.01,3.4,24),red);band.position.set(tu,f0+Ht-1.7,tv);g.add(band);
    for(const yy of [f0+4.15,f0+Ht-3.4,f0+Ht]){const r=new THREE.Mesh(new THREE.CylinderGeometry(R*1.07,R*1.07,0.26,24),white);r.position.set(tu,yy,tv);g.add(r)}
    for(let f=0;f<4;f++)for(let k=0;k<5;k++){const yy=f0+[2.1,5.9,9.0,Ht-1.7][f];const w=new THREE.Mesh(new THREE.PlaneGeometry(f===3?0.8:1.0,f===0?2.2:1.7),glass);const dir=(k-2)*0.62;w.position.x=tu+Math.sin(dir)*(R+0.06);w.position.z=tv+Math.cos(dir)*(R+0.06);w.rotation.y=dir;g.add(w);const fr=new THREE.Mesh(new THREE.PlaneGeometry(f===3?1.0:1.2,(f===0?2.2:1.7)+0.2),white);fr.position.set(tu+Math.sin(dir)*(R+0.04),yy,tv+Math.cos(dir)*(R+0.04));fr.rotation.y=dir;g.add(fr)}
    const prof=[[R+0.4,0],[R+0.55,0.45],[R+0.35,1.2],[R*0.78,2.2],[R*0.42,3.2],[R*0.3,3.9],[0.42,4.8],[0.12,5.5],[0.0001,5.7]].map(([x,y])=>new THREE.Vector2(x,y));const bell=new THREE.Mesh(new THREE.LatheGeometry(prof,28),slate);bell.position.set(tu,f0+Ht+0.1,tv);g.add(bell);
    const fin=vcyl(0.05,0.05,1.5,gold,6);fin.position.set(tu,f0+Ht+6.4,tv);g.add(fin);const ball=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8),gold);ball.position.set(tu,f0+Ht+6.0,tv);g.add(ball)}
  // glazed one-storey veranda round the east wing, with a railed roof
  {const vh=3.6;const run=(u0,v0,u1,v1)=>{const L=Math.hypot(u1-u0,v1-v0),n=Math.max(1,Math.round(L/1.6));const ang=Math.atan2(-(v1-v0),u1-u0);
      const gl=new THREE.Mesh(new THREE.PlaneGeometry(L,vh-0.5),glass);gl.position.set((u0+u1)/2,f0+0.6+(vh-0.5)/2,(v0+v1)/2);{const fa=new THREE.Mesh(new THREE.BoxGeometry(L+0.14,0.34,0.16),white);fa.position.set((u0+u1)/2,f0+vh-0.05,(v0+v1)/2);fa.rotation.y=ang;g.add(fa)}gl.rotation.y=ang;g.add(gl);const base=new THREE.Mesh(new THREE.BoxGeometry(L,0.6,0.2),white);base.position.set((u0+u1)/2,f0+0.3,(v0+v1)/2);base.rotation.y=ang;g.add(base);
      for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n,v=v0+(v1-v0)*i/n;g.add(bx(0.14,vh,0.14,white,u,f0+vh/2,v))}const tr=new THREE.Mesh(new THREE.BoxGeometry(L,0.12,0.12),white);tr.position.set((u0+u1)/2,f0+vh-0.75,(v0+v1)/2);tr.rotation.y=ang;g.add(tr)};
    run(2.5,10.35,29,10.35);run(29,10.35,29,-11.5);run(29,-11.5,23,-11.5);run(2.5,4.8,2.5,10.35);
    for(const [u0,v0,u1,v1] of [[2.5,4.8,29,10.35],[23,-11.5,29,4.8]]){const rf=new THREE.Mesh(new THREE.BoxGeometry(u1-u0+0.3,0.3,v1-v0+0.3),white);rf.position.set((u0+u1)/2,f0+vh+0.15,(v0+v1)/2);g.add(rf)}
    for(const [u0,v0,u1,v1] of [[2.5,10.45,29,10.45],[29.1,10.45,29.1,-11.5]]){const L=Math.hypot(u1-u0,v1-v0),n=Math.round(L/0.25);const ang=Math.atan2(-(v1-v0),u1-u0);const rl=new THREE.Mesh(new THREE.BoxGeometry(L,0.07,0.09),white);rl.position.set((u0+u1)/2,f0+vh+1.25,(v0+v1)/2);rl.rotation.y=ang;g.add(rl);
      for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n,v=v0+(v1-v0)*i/n;g.add(bx(0.04,0.95,0.04,white,u,f0+vh+0.78,v))}}
    // the name, gold on dark green, along the veranda roof
    const sg=textPlane('WAXHOLMS HOTELL',11,0.95,'bold % Georgia,serif','#e8c868','#1f3a2c');sg.material.emissive=new THREE.Color(0xffffff);sg.material.emissiveMap=sg.material.map;sg.material.emissiveIntensity=0;HOTEL.signMat=sg.material;sg.position.set(15.8,f0+vh+0.78,10.56);g.add(sg);
    const sg2=textPlane('WAXHOLMS HOTELL',7.5,0.7,'bold % Georgia,serif','#e8c868','#1f3a2c');sg2.position.set(-12.8,f0+7.15,7.53);g.add(sg2)}
  // terrace in front of the west wing with six red awnings and tables
  {const dk=new THREE.Mesh(new THREE.BoxGeometry(30.6,0.3,6.2),deck);dk.position.set(-12.8,f0-0.12,10.6);g.add(dk);
    for(let k=0;k<6;k++){const u=-26.2+k*5.0;const a=new THREE.Mesh(new THREE.PlaneGeometry(4.4,4.0),awn);a.position.set(u,f0+3.0,9.35);a.rotation.x=-Math.PI/2+0.42;g.add(a);const val=new THREE.Mesh(new THREE.PlaneGeometry(4.4,0.32),awn);val.position.set(u,f0+2.03,11.18);g.add(val);
      for(const s of [-1,1]){const arm=vcyl(0.02,0.02,4.0,mat(0x3a3a3a,{metalness:0.6,roughness:0.4}),6);arm.position.set(u+s*2.1,f0+3.0,9.35);arm.rotation.x=-Math.PI/2+0.42;g.add(arm)}
      const tb=new THREE.Group();tb.add(vcyl(0.45,0.45,0.04,white,16));tb.children[0].position.y=0.74;tb.add(vcyl(0.04,0.06,0.72,mat(0x2a2a2a),8));tb.children[1].position.y=0.36;for(const s of [-1,1])tb.add(bx(0.42,0.45,0.42,white,s*0.75,0.23,0));tb.position.set(u,f0+0.03,10.6);g.add(tb)}
    const pr=new THREE.Mesh(new THREE.BoxGeometry(30.6,0.9,0.15),white);pr.position.set(-12.8,f0+0.45,13.65);g.add(pr)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.position.set(HOTEL.x,0,HOTEL.y);g.rotation.y=-HOTEL.a;scene.add(g);HOTEL.g=g;
  const [px,py]=hotelW(15.8,12.2);POIS.push({kind:'hotel',name:'Waxholms Hotell',x:px,y:py,r:4.5})}
function updateHotel(){if(!HOTEL.g||!HOTEL.signMat)return;const night=typeof S.time==='number'&&(S.time<4.5*60||S.time>21.5*60);HOTEL.signMat.emissiveIntensity=night?0.55:0}
function hotelSleep(p,txt){if(!pay(p))return;closeMenu();if(S.time>=7*60)S.day++;S.time=7*60+30;if(typeof applyTime==='function')applyTime();S.drunkT=0;S.alc=0;S.drunkLv=0;toast(tr('God morgon','Good morning'),txt,'#e8c868')}
function hotelMenu(){openMenu({page:'LAZY-TEXT 271 · WAXHOLMS HOTELL',title:'WAXHOLMS HOTELL',lines:[{t:tr('Mässingsklocka på disken, nyckelskåp med stora träbrickor och en gästbok där sista namnet skrevs i går. Ingen i receptionen. På en skylt: "Ring i klockan. Betala i kuvertet."','A brass bell on the desk, a key cabinet with big wooden fobs and a guest book whose last name was written yesterday. Nobody at the desk. A sign: "Ring the bell. Pay in the envelope."'),sub:1}],opts:[
  {t:tr('Enkelrum mot gården, med frukost (495 kr)','Single room on the courtyard, with breakfast (495 kr)'),dis:S.money<495,f:()=>hotelSleep(495,tr('Du sover som en stock i det smala sängen. Frukostbuffén står framdukad i matsalen: sill, ägg, rågbröd och starkt kaffe. Ingen annan där.','You sleep like a log in the narrow bed. The breakfast buffet is laid out in the dining room: herring, eggs, rye bread and strong coffee. Nobody else there.'))},
  {t:tr('Dubbelrum med sjöutsikt, med frukost (650 kr)','Double room with a sea view, with breakfast (650 kr)'),dis:S.money<650,f:()=>hotelSleep(650,tr('Du vaknar av att Waxholmsbåten tutar under fönstret. Solen glittrar på Kastellet och frukosten väntar på verandan.','You wake to the Waxholm boat hooting under your window. The sun glitters on the fortress and breakfast is waiting on the veranda.'))},
  {t:tr('En gin och tonic i baren (55 kr)','A gin and tonic in the bar (55 kr)'),dis:S.money<55,f:()=>{pay(55);advance(15);closeMenu();give('cock_gt');toast('Waxholms Hotell',tr('Baren är mörk och sval. Du blandar själv och lägger pengarna i kuvertet.','The bar is dark and cool. You mix it yourself and put the money in the envelope.'),'#e8c868')}},
  {t:tr('Kaffe och wienerbröd på terrassen (35 kr)','Coffee and a Danish on the terrace (35 kr)'),dis:S.money<35,f:()=>{pay(35);advance(20);closeMenu();toast('Waxholms Hotell',tr('Du sitter under en röd markis och ser färjorna gå. Wienerbrödet är ljummet.','You sit under a red awning watching the ferries. The Danish is still warm.'),'#e8c868')}}]});return true}

// ================= Alfågeln: pizzeria and pub, with pizza and a galopp (a small beer in a wine glass) =================
const ALF={x:-1889.4,y:-278};
ITEMS.galopp={sv:'galopp',en:'galopp',drink:5,alc:1};ITEMS.pizza={sv:'pizzabit',en:'slice of pizza',eat:5};
if(ARMP.cock_pina)ARMP.galopp=ARMP.cock_pina;if(ARMP.sandwich)ARMP.pizza=ARMP.sandwich;GRIP.galopp=GRIP.cock_pina||{g:0.05,r:0.03};GRIP.pizza=GRIP.sandwich||{g:0,r:0.03};SPLASH_COL.galopp=0xe8c860;
SIP_L.galopp=['Lagom kall pilsner i ett vinglas. Skummet kittlar överläppen.','Cool lager in a wine glass. The foam tickles your upper lip.'];SIP_L.pizza=['Varm Capricciosa. Osten drar långa trådar.','Hot Capricciosa. The cheese pulls into long strings.'];
THROW_L.galopp=[['Glaset krossas och ölen skummar på marken.','The glass shatters and the beer foams on the ground.']];THROW_L.pizza=[['Pizzabiten landar med osten nedåt. Måsarna jublar.','The slice lands cheese side down. The gulls cheer.']];
{const _m=makeItemMesh;makeItemMesh=function(k){if(k==='galopp'){const g=new THREE.Group();const gl=new THREE.MeshStandardMaterial({color:0xe8f0f4,roughness:0.04,metalness:0.1,transparent:true,opacity:0.3,depthWrite:false});
    g.add(lathe([[0,0],[0.033,0],[0.034,0.006],[0.006,0.012],[0.005,0.07],[0.026,0.085],[0.036,0.12],[0.033,0.175],[0.031,0.175],[0.034,0.12],[0.025,0.088],[0,0.083]],gl));
    g.add(lathe([[0,0.087],[0.025,0.09],[0.033,0.12],[0.032,0.15],[0,0.15]],new THREE.MeshStandardMaterial({color:0xd8a030,roughness:0.25,transparent:true,opacity:0.85})));g.add(lathe([[0,0.15],[0.0325,0.15],[0.031,0.168],[0,0.17]],mat(0xfbf6e8,{roughness:0.9})));return g}
  if(k==='pizza'){const g=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(0.17,-0.05);sh.quadraticCurveTo(0.185,0,0.17,0.05);sh.lineTo(0,0);const base=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.01,bevelEnabled:false}),mat(0xe8b870,{roughness:0.9}));base.rotation.x=-Math.PI/2;g.add(base);
    const top=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.004,bevelEnabled:false}),mat(0xf0d060,{roughness:0.6}));top.rotation.x=-Math.PI/2;top.position.y=0.01;top.scale.set(0.92,0.9,1);g.add(top);
    for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.004,10),mat(i%2?0xb03a2a:0xd8c8b0,{roughness:0.6}));s.position.set(0.04+i*0.03,0.015,(i%2-0.5)*0.03);g.add(s)}
    const cr=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.11,8),mat(0xc8904a,{roughness:0.9}));cr.rotation.x=Math.PI/2;cr.position.set(0.172,0.01,0);g.add(cr);return g}
  return _m(k)}}
function addAlfageln(){let b=buildingAt(ALF.x,ALF.y,0.5);if(!b){let bd=25;for(const o of BLD){const d=Math.hypot(o.cx-ALF.x,o.cy-ALF.y);if(d<bd){bd=d;b=o}}}if(!b)return;
  const nr=nearRoad(b.cx,b.cy,80,null);const fx=nr?nr.x-b.cx:1,fy=nr?nr.y-b.cy:0,fl=Math.hypot(fx,fy)||1;const n=b.n,P2=b.pts;let E=null;
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P2[2*i],ay=P2[2*i+1],bx2=P2[2*j],by2=P2[2*j+1];const L=Math.hypot(bx2-ax,by2-ay);if(L<2.5)continue;let nx=(by2-ay)/L,ny=-(bx2-ax)/L;const mx=(ax+bx2)/2,my=(ay+by2)/2;if(buildingAt(mx+nx*0.6,my+ny*0.6,0)===b){nx=-nx;ny=-ny}
    const sc=(nx*fx+ny*fy)/fl*Math.min(1,L/6);if(!E||sc>E.sc)E={sc,mx,my,nx,ny,L}}
  if(!E)return;const st=styleOf(b);const f0=b.floor0!=null?b.floor0:groundAt(b.cx,b.cy)+0.4;const g=new THREE.Group();const rot=Math.atan2(E.nx,E.ny);
  const W=Math.min(6,E.L*0.8),H=W*0.2;const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*H/W);const c=cv.getContext('2d');c.fillStyle='#14305a';c.fillRect(0,0,cv.width,cv.height);c.strokeStyle='#f2e6c4';c.lineWidth=10;c.strokeRect(12,12,cv.width-24,cv.height-24);
  c.fillStyle='#f2e6c4';c.textAlign='center';c.textBaseline='middle';c.font=`italic bold ${Math.round(cv.height*0.5)}px Georgia,serif`;c.fillText('Alfågeln',cv.width/2,cv.height*0.42);c.font=`${Math.round(cv.height*0.17)}px Georgia,serif`;c.fillText('PIZZERIA · PUB · GALOPP 18:-',cv.width/2,cv.height*0.8);
  // a little long-tailed duck on the left of the board
  c.fillStyle='#f2e6c4';c.beginPath();c.ellipse(cv.width*0.1,cv.height*0.48,46,24,0,0,TAU);c.fill();c.beginPath();c.arc(cv.width*0.1+40,cv.height*0.36,16,0,TAU);c.fill();c.beginPath();c.moveTo(cv.width*0.1-40,cv.height*0.46);c.lineTo(cv.width*0.1-95,cv.height*0.28);c.lineTo(cv.width*0.1-34,cv.height*0.56);c.fill();
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;const fc=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:t,roughness:0.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0}));ALF.signMat=fc.material;
  const sg=new THREE.Group();sg.add(new THREE.Mesh(new THREE.BoxGeometry(W+0.1,H+0.1,0.07),mat(0x0c1c34,{roughness:0.6})));fc.position.z=0.04;sg.add(fc);sg.position.set(E.mx+E.nx*0.1,f0+Math.max(2.2,Math.min(st.wallH-0.5,2.7)),E.my+E.ny*0.1);sg.rotation.y=rot;g.add(sg);
  // a beer light box by the door and two outdoor tables
  {const tx=-E.ny,ty=E.nx;const lb=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.45,0.12),new THREE.MeshStandardMaterial({color:0xf4f0e0,emissive:0xfff0c0,emissiveIntensity:0,roughness:0.4}));ALF.boxMat=lb.material;lb.position.set(E.mx+tx*(W/2+0.6)+E.nx*0.12,f0+2.1,E.my+ty*(W/2+0.6)+E.ny*0.12);lb.rotation.y=rot;g.add(lb);
    const white=mat(0xf2f0ea,{roughness:0.5});for(const s of [-1,1]){const x=E.mx+tx*s*1.9+E.nx*2.2,y=E.my+ty*s*1.9+E.ny*2.2,h=groundAt(x,y);const tb=new THREE.Group();tb.add(vcyl(0.4,0.4,0.04,white,14));tb.children[0].position.y=0.72;tb.add(vcyl(0.035,0.05,0.7,mat(0x333333),8));tb.children[1].position.y=0.35;
      const um=new THREE.Mesh(new THREE.ConeGeometry(1.2,0.4,8,1,true),mat(0x1f5aa8,{roughness:0.7,side:THREE.DoubleSide}));um.position.y=2.25;tb.add(um);tb.add(vcyl(0.02,0.02,2.2,mat(0xdddddd),6));tb.children[3].position.y=1.1;tb.position.set(x,h,y);g.add(tb)}}
  // the front: a glazed door on one side, a pizza window on the other
  {const tx=-E.ny,ty=E.nx;const at=(s,y,w,h,m,dz)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(E.mx+tx*s+E.nx*(0.05+(dz||0)),f0+y,E.my+ty*s+E.ny*(0.05+(dz||0)));o.rotation.y=rot;g.add(o);return o};
    const fr=mat(0x163a2a,{roughness:0.6}),wf=mat(0xf2f0ea,{roughness:0.5});const gl=new THREE.MeshStandardMaterial({color:0x1a2228,roughness:0.12,metalness:0.3,emissive:0xffb060,emissiveIntensity:0});ALF.glass=gl;
    const ds=Math.max(1.6,Math.min(W/2+0.2,E.L/2-1));
    at(-ds,1.08,1.12,2.16,fr);at(-ds,1.28,0.74,1.56,gl,0.01);at(-ds,0.3,0.74,0.34,mat(0x0f2a1e,{roughness:0.6}),0.01);
    const hd=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.28,0.05),mat(0xc8c8c8,{metalness:0.8,roughness:0.3}));hd.position.set(E.mx+tx*(-ds-0.38)+E.nx*0.1,f0+1.05,E.my+ty*(-ds-0.38)+E.ny*0.1);hd.rotation.y=rot;g.add(hd);
    at(ds,1.2,1.7,1.24,wf);at(ds,1.2,1.52,1.06,gl,0.01);
    const cw=document.createElement('canvas');cw.width=512;cw.height=360;const k=cw.getContext('2d');
    for(let i=0;i<16;i++)for(let j=0;j<4;j++){k.fillStyle=(i+j)%2?'#f4f0e8':'#c0262a';k.fillRect(i*32,240+j*30,32,30)}
    k.fillStyle='#f4f0e8';for(let i=0;i<16;i++){k.beginPath();k.arc(i*32+16,240,16,0,Math.PI);k.fill()}
    k.font='bold italic 104px Georgia,serif';k.textAlign='center';k.lineWidth=10;k.strokeStyle='#f4f0e8';k.strokeText('PIZZA',256,150);k.fillStyle='#c0262a';k.fillText('PIZZA',256,150);
    k.font='bold 34px Georgia,serif';k.fillStyle='#f4f0e8';k.fillText('ÄVEN AVHÄMTNING',256,205);
    const wt=new THREE.CanvasTexture(cw);wt.colorSpace=THREE.SRGBColorSpace;at(ds,1.2,1.52,1.06,new THREE.MeshStandardMaterial({map:wt,transparent:true,roughness:0.6,depthWrite:false}),0.02);
    const cb=document.createElement('canvas');cb.width=256;cb.height=160;const q=cb.getContext('2d');q.fillStyle='#f6f0dc';q.fillRect(0,0,256,160);q.fillStyle='#b01e22';q.font='bold 86px Arial,sans-serif';q.textAlign='center';q.fillText('ÖL',128,92);q.font='bold 30px Arial,sans-serif';q.fillStyle='#1a3a7a';q.fillText('VIN · STARKÖL',128,140);
    const bt=new THREE.CanvasTexture(cb);bt.colorSpace=THREE.SRGBColorSpace;ALF.boxMat.map=bt;ALF.boxMat.emissiveMap=bt;ALF.boxMat.needsUpdate=true}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(g);let px=E.mx+E.nx*1.8,py=E.my+E.ny*1.8;for(let k=0;k<8&&buildingAt(px,py,0.4);k++){px+=E.nx;py+=E.ny}POIS.push({kind:'alfageln',name:'Alfågeln',x:px,y:py,r:5})}
function updateAlf(){if(!ALF.signMat)return;const night=typeof S.time==='number'&&(S.time<4.5*60||S.time>21*60);ALF.signMat.emissiveIntensity=night?0.5:0.05;ALF.boxMat.emissiveIntensity=night?1.2:0.3;if(ALF.glass)ALF.glass.emissiveIntensity=night?0.55:0}
function alfMenu(){openMenu({page:'LAZY-TEXT 288 · ALFÅGELN',title:'ALFÅGELN',lines:[{t:tr('Pizzeria och pub. Stearinljus i Chiantiflaskor, en flipperspelsmaskin som blinkar och Roxette på jukeboxen. Pizzaugnen är varm. Ingen bakom disken, men priserna står på tavlan.','Pizzeria and pub. Candles in Chianti bottles, a flashing pinball machine and Roxette on the jukebox. The pizza oven is hot. Nobody behind the bar, but the prices are on the board.'),sub:1}],opts:[
  {t:tr('Capricciosa (58 kr)','Capricciosa (58 kr)'),dis:S.money<58,f:()=>{pay(58);advance(25);closeMenu();give('pizza');toast('Alfågeln',tr('Skinka, champinjoner och oliver. Du äter halva vid bordet och tar med en bit ut.','Ham, mushrooms and olives. You eat half at the table and take a slice with you.'),'#f2e6c4')}},
  {t:tr('Vesuvio med pizzasallad (52 kr)','Vesuvio with pizza salad (52 kr)'),dis:S.money<52,f:()=>{pay(52);advance(25);closeMenu();give('pizza');toast('Alfågeln',tr('Skinka och ost, och vitkålssalladen med mycket vinäger. Precis som det ska vara.','Ham and cheese, and the cabbage salad with lots of vinegar. Just as it should be.'),'#f2e6c4')}},
  {t:tr('En galopp (18 kr)','A galopp (18 kr)'),dis:S.money<18,f:()=>{pay(18);advance(5);closeMenu();give('galopp');toast('Alfågeln',tr('En liten stark i vinglas. Den kallas galopp för att den är slut innan man hunnit sätta sig.','A small lager in a wine glass. It is called a galopp because it is gone before you have sat down.'),'#f2e6c4')}},
  {t:tr('Spela flipper (2 kr)','Play pinball (2 kr)'),dis:S.money<2,f:()=>{pay(2);advance(5);closeMenu();const sc=Math.round(20+Math.random()*480)*1000;toast(tr('Flipper','Pinball'),tr(`Kulan studsar mellan bumprarna. ${sc.toLocaleString('sv-SE')} poäng.`,`The ball bounces between the bumpers. ${sc.toLocaleString('en-GB')} points.`),'#f2e6c4')}}]});return true}
{const _acp=addCustomPlaces;addCustomPlaces=function(){_acp();for(const f of [addHotel,addAlfageln])try{f()}catch(e){console.error('v24 hotel/alf',e)}}}
{const _x=extraPOIMenu;extraPOIMenu=function(p){if(p.kind==='hotel')return hotelMenu(p);if(p.kind==='alfageln')return alfMenu(p);return _x(p)}}
{const _l=poiLabel;poiLabel=function(p){if(p.kind==='hotel')return tr('Gå in på Waxholms Hotell','Go into Waxholms Hotell');if(p.kind==='alfageln')return tr('Gå in på Alfågeln','Go into Alfågeln');return _l(p)}}
{const _u=updateLife;updateLife=function(dt){_u(dt);updateHotel();updateAlf()}}

// ================= the footbridge over Stockholmsvägen (x -1565, y -173) =================
// A short concrete beam bridge over the road where it runs through a blasted rock cutting: slim deck, green-painted steel
// railings with close vertical bars, concrete bank seats on the lips of the cutting and low abutments where the path meets it.
function makeGangbro(){const br=BRIDGES.find(b=>b.style==='gangbro');if(!br)return null;const g=new THREE.Group();
  const green=mat(0x2c4a38,{roughness:0.55,metalness:0.35}),conc=mat(0xa3a098,{roughness:0.95}),concD=mat(0x8a877f,{roughness:0.95});
  const p=br.pts||br.rd.pts,L=br.L;const A=ptAlong(p,br.cum,0),B=ptAlong(p,br.cum,L);const ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L,nx=-uy,ny=ux;const rot=-Math.atan2(uy,ux);
  const h=deckH(br,L/2)-0.15,w=br.rd.hw+0.7;const at=(s,v,z)=>[A[0]+ux*s+nx*v,z,A[1]+uy*s+ny*v];
  // railings: posts every two metres, a flat top rail, a bottom rail and bars between them
  for(const sg of [1,-1]){const v=sg*(w-0.12);g.add(memberAB(at(0,v,h+1.08),at(L,v,h+1.08),0.07,0.05,green));g.add(memberAB(at(0,v,h+0.12),at(L,v,h+0.12),0.05,0.05,green));
    for(let s=0;s<=L+0.01;s+=2)g.add(memberAB(at(s,v,h),at(s,v,h+1.12),0.06,0.06,green));
    for(let s=0.13;s<L;s+=0.13)g.add(memberAB(at(s,v,h+0.12),at(s,v,h+1.06),0.018,0.018,green));
    // a painted edge beam along the fascia
    const fb=new THREE.Mesh(new THREE.BoxGeometry(L,0.5,0.04),concD);const fc=at(L/2,sg*(w+0.02),h-0.25);fb.position.set(fc[0],fc[1],fc[2]);fb.rotation.y=rot;g.add(fb)}
  // bank seats on the lips of the cutting, where the deck is clear of the ground
  const c=(BRIDGE_OV.find(o=>o.style==='gangbro')||{}).cut;
  if(c&&c.rd){const q=c.rd.pts;const dRoad=(x,y)=>{let d=1e9;for(let k=0;k+3<q.length;k+=2)d=Math.min(d,segDist(x,y,q[k],q[k+1],q[k+2],q[k+3])[0]);return d};
    let prevD=null;for(let s=0;s<=L;s+=0.25){const P2=at(s,0,0);const d=dRoad(P2[0],P2[2]);const edge=c.half+0.6;
      if(prevD!=null&&((prevD>edge&&d<=edge)||(prevD<=edge&&d>edge))){const sd=d<=edge?s+0.4:s-0.4;const Q=at(sd,0,0);let gmin=1e9;for(const v of [-w,0,w]){const R2=at(sd,v,0);gmin=Math.min(gmin,groundAt(R2[0],R2[2]))}
        const top=h-0.9,bot=gmin-1.2;if(top-bot>0.4){const o=new THREE.Mesh(new THREE.BoxGeometry(1.1,top-bot,2*w+0.5),conc);o.position.set(Q[0],(top+bot)/2,Q[2]);o.rotation.y=rot;g.add(o)}}prevD=d}}
  if(c&&c.rd)gangbroRocks(c);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
// blasted granite in the sides of the cutting: a near-vertical wall of angular blocks along the shoulders, speckled grey with
// the odd drill-hole line, tallest where the cutting is deepest
function granTex(){if(granTex.t)return granTex.t;const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d');const r=mulberry32(777);
  c.fillStyle='#8c8580';c.fillRect(0,0,N,N);for(let i=0;i<5200;i++){const k=r();c.fillStyle=k<0.3?'#b4aaa2':k<0.55?'#5e5854':k<0.75?'#a08880':'#77716c';c.globalAlpha=0.35+r()*0.5;const s=1+r()*2.4;c.fillRect(r()*N,r()*N,s,s)}
  c.globalAlpha=0.35;c.strokeStyle='#4a4642';c.lineWidth=2;for(let i=0;i<5;i++){const x=r()*N;c.beginPath();c.moveTo(x,0);c.lineTo(x+(r()-0.5)*10,N);c.stroke()}
  c.globalAlpha=0.18;c.fillStyle='#3c3a36';for(let i=0;i<14;i++){c.beginPath();const x=r()*N,y=r()*N;c.moveTo(x,y);c.lineTo(x+20+r()*60,y+(r()-0.5)*30);c.lineTo(x+r()*30,y+20+r()*40);c.fill()}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return granTex.t=t}
function gangbroRocks(c){const q=c.rd.pts,m=q.length>>1;const cum=[0];for(let k=1;k<m;k++)cum.push(cum[k-1]+Math.hypot(q[2*k]-q[2*k-2],q[2*k+1]-q[2*k-1]));
  let sc=0,bd=1e9;for(let k=0;k<m-1;k++){const [d,t]=segDist(c.x,c.y,q[2*k],q[2*k+1],q[2*k+2],q[2*k+3]);if(d<bd){bd=d;sc=cum[k]+t*(cum[k+1]-cum[k])}}
  // a continuous rock face on each side: steep at the foot, rounding over at the lip, roughened with noise
  const NR=8,ds=0.7,s0=sc-c.len*0.7,s1=sc+c.len*0.7;const pos=[],uv=[],idx=[];
  for(const sg of [1,-1]){const cols=[];
    for(let s=s0;s<=s1+1e-6;s+=ds){const P0=ptAlong(q,cum,s);const tx=Math.cos(P0[2]),ty=Math.sin(P0[2]);const nx=-ty*sg,ny=tx*sg;
      const d0=c.half-1.3,d1=c.fade+0.4;const yb=groundAt(P0[0]+nx*(d0-0.6),P0[1]+ny*(d0-0.6))-0.15,yt=groundAt(P0[0]+nx*(d1+0.5),P0[1]+ny*(d1+0.5))+0.08;
      const col=[];for(let k=0;k<=NR;k++){const t=k/NR;const prof=1-Math.pow(1-t,0.55);// height rises fast near the foot
        const dd=d0+(d1-d0)*Math.pow(t,2.2);const n1=nt(s*0.55+sg*40,t*3.1+7)-0.5,n2=nt(s*1.7+sg*13,t*7.3+2)-0.5;const bump=(k===0||k===NR)?0:(n1*0.7+n2*0.3)*0.55;
        const x=P0[0]+nx*(dd-bump),z=P0[1]+ny*(dd-bump),y=yb+(yt-yb)*prof+n2*0.12*(k%NR?1:0);col.push(pos.length/3);pos.push(x,y,z);uv.push(s/2.6,y/2.6+sg*0.37)}
      cols.push({col,h:yt-yb})}
    for(let a=0;a+1<cols.length;a++){const A=cols[a],B=cols[a+1];if(A.h<0.5&&B.h<0.5)continue;for(let k=0;k<NR;k++){const a0=A.col[k],a1=A.col[k+1],b0=B.col[k],b1=B.col[k+1];if(sg>0)idx.push(a0,b0,a1,a1,b0,b1);else idx.push(a0,a1,b0,a1,b1,b0)}}}
  if(!idx.length)return;const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const mtl=new THREE.MeshStandardMaterial({color:0xaaa49c,map:granTex(),roughness:0.92,metalness:0,side:THREE.DoubleSide});
  const me=new THREE.Mesh(geo,mtl);me.castShadow=me.receiveShadow=true;scene.add(me);c.rocks=me}
{const _acp=addCustomPlaces;addCustomPlaces=function(){_acp();try{const k=makeGangbro();if(k)scene.add(mergeStatic(k))}catch(e){console.error('gangbro',e)}}}
