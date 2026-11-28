// ================= shopfronts (v19): display windows, doors, signs and awnings on every house where you can buy something =================
// Colours, signs and door positions follow Street View and Google Earth, used only as a visual reference (Jonas, 2026-11-28).
// x,y: the shop in the map data. st: fascia (sign board over the windows), awning (cloth awning with the name on the flap), letters (name straight on the wall),
// plaque (a small sign by the door, no shop window). W: width of the shopfront. win: display windows. door: l/c/r as you face the shop. dbl: double door. glass: glazed door.
// inside: what you see through the glass. bld: the house to use when the map point is between houses.
const SHOPF=[
  // Rådhusgatan and the top of Hamngatan
  {x:14,y:-35,sign:'Coop',st:'fascia',bg:'#f6f6f2',fg:'#00a142',font:'sans',fh:1.1,W:14,win:4,door:'c',dbl:1,glass:1,frame:0x2c3033,sur:0xd8c8a4,inside:'food'},
  {x:27,y:-48,sign:'Pelle P',st:'fascia',bg:'#16243e',fg:'#f4f0e6',font:'serif',W:5.5,win:2,door:'l',glass:1,frame:0x1e2430,inside:'clothes',canopy:0x2a2e34},
  {x:48,y:-34,bld:[49,-42],sign:'WAXHOLMS OPTIK',st:'board',bg:'#f2efe6',fg:'#1c3a6e',font:'serif',W:4.2,win:1,door:'r',dcol:0x9a2a22,frame:0xf0eee6,inside:'optic'},
  {x:54,y:-66,bld:[58,-55],sign:'CYKELUTHYRNING',st:'board',bg:'#f2efe6',fg:'#2c4a30',font:'serif',W:6.2,win:2,door:'c',glass:1,frame:0xf0eee6,inside:'bikes',steps:3},
  {x:-11,y:-52,sign:'BLOMSTERINSPIRATÖREN',st:'fascia',bg:'#f4f2ec',fg:'#202020',font:'serif',W:6.5,win:2,door:'r',glass:1,frame:0x2a2c2c,inside:'flowers'},
  {x:-57,y:-102,sign:'SJÖKLIPPET',st:'awning',aw:'#585c5e',fg:'#f2f2ee',font:'serif',W:3.6,win:1,door:'r',dcol:0x7c8286,frame:0x5a5e60,inside:'hair'},
  // Hamngatan, the long brick block on the south-west side
  {x:31,y:-25,sign:'WAXHOLMS SPORT & FRITID',st:'fascia',bg:'#b8231c',fg:'#ffffff',font:'sans',W:7,win:3,door:'l',glass:1,frame:0x8e2018,inside:'sport'},
  {x:42,y:-19,sign:'LILLA HANDELSBODEN',st:'awning',aw:'#a8261e',fg:'#f6efe0',font:'serif',W:5,win:2,door:'r',glass:1,frame:0x7a1e18,inside:'toys'},
  {x:51,y:-14,sign:'WAXHOLMS CHOKLAD',st:'awning',aw:'#2a1d17',fg:'#f2ead8',font:'serif',W:5.2,win:2,door:'l',glass:1,frame:0x2a1d17,inside:'choc'},
  {x:58,y:-9,sign:'hårfager',st:'fascia',bg:'#f2f0ea',fg:'#1a1a1a',font:'script',W:4.4,win:1,door:'r',glass:1,frame:0x2a2c2e,inside:'hair'},
  {x:77,y:3,sign:'STUDION · SECOND HAND',st:'fascia',bg:'#2f3b30',fg:'#efe6cf',font:'serif',W:6,win:2,door:'l',glass:1,frame:0x3a4a3c,inside:'clothes',canopy:0x3a3e3c},
  {x:90,y:11,sign:'SALONG HAMNKLIPPET',st:'fascia',bg:'#efe8d6',fg:'#26405e',font:'serif',W:4.6,win:1,door:'r',glass:1,frame:0x3a4a3c,inside:'hair',canopy:0x3a3e3c},
  {x:107,y:25,sign:'SYNSAM',st:'fascia',bg:'#ffffff',fg:'#111111',font:'sans',W:6,win:2,door:'c',glass:1,frame:0x7a1e1c,inside:'optic',aw:'#8a2420'},
  // Hamngatan, the north-east side towards the hotel
  {x:129,y:13,sign:'Jolie Môme',st:'fascia',bg:'#151515',fg:'#f2f2f2',font:'script',W:5,win:2,door:'r',glass:1,frame:0x1a1a1a,inside:'clothes'},
  {x:134,y:16,sign:'GATEAU · PATISSERIE',st:'awning',aw:'#1c1c1e',fg:'#efe4c8',font:'serif',W:6.5,win:3,door:'l',glass:1,frame:0x1a1a1a,inside:'cafe'},
  {x:144,y:24,sign:'SEASEA',st:'fascia',bg:'#151515',fg:'#ffffff',font:'sans',W:5,win:2,door:'c',glass:1,frame:0x1a1a1a,inside:'clothes'},
  {x:173,y:39,sign:'FRISÖR',st:'awning',aw:'#1d4f9a',fg:'#ffffff',font:'sans',W:4.4,win:1,door:'r',glass:1,frame:0x24304a,inside:'hair'},
  {x:185,y:46,bld:[194,45],sign:'happy homes',st:'awning',aw:'#1d4f9a',fg:'#ffffff',font:'sans',W:6,win:2,door:'l',glass:1,frame:0x24304a,inside:'home'},
  {x:209,y:56,sign:'DIDRIKSONS',st:'fascia',bg:'#13284a',fg:'#ffffff',font:'sans',W:5.5,win:2,door:'r',glass:1,frame:0x13284a,inside:'clothes'},
  // Söderhamnen, the harbour front
  {x:121,y:65,sign:'OSTMAKERIET',st:'awning',aw:'#5e1520',fg:'#e8c76a',font:'serif',W:7,win:3,door:'r',glass:1,frame:0x4a1018,inside:'deli'},
  {x:119,y:92,sign:'BUTIK JOLIE MÔME',st:'fascia',bg:'#151515',fg:'#f2f2f2',font:'serif',W:5,win:2,door:'l',glass:1,frame:0x1a1a1a,inside:'clothes'},
  {x:112,y:118,sign:'KONDITORI · BOULANGERIE',st:'awning',aw:'#6e1a26',fg:'#f6efe0',font:'serif',W:7,win:2,door:'c',dbl:1,glass:1,frame:0x5a141e,inside:'cafe'},
  {x:86,y:122,sign:'Systembolaget',st:'fascia',bg:'#f6f6f2',fg:'#0b6b3a',font:'sans',W:7.5,win:2,door:'r',dbl:1,glass:1,frame:0x2a2c2e,inside:'bottles',logo:1,canopy:0xe8e8e4},
  {x:58,y:123,bld:[76,120],sign:'HAMNKROGEN',st:'fascia',bg:'#16243e',fg:'#e8c76a',font:'serif',W:6.5,win:3,door:'c',dbl:1,glass:1,frame:0x16243e,inside:'cafe'},
  {x:207,y:-97,bld:[211,-93],sign:'SENGMANIVONG MASSAGE',st:'plaque',bg:'#1f4fa0',fg:'#ffffff',font:'sans',W:2.4,win:0,door:'c',dcol:0x1f4fa0,frame:0xf0eee6,canopy:0x3a2a22},
  // further out
  {x:-1080,y:44,sign:'ICA Supermarket',st:'letters',fg:'#e3000b',font:'sans',fh:1.1,W:13,win:3,door:'l',dbl:1,glass:1,frame:0x4a2a1e,sur:0x7a3a28,inside:'food',canopy:0xc4161c},
  {x:-1417,y:-51,bld:[-1424,-48],sign:'STATOIL',st:'fascia',bg:'#f4f2ee',fg:'#1a3a7a',font:'sans',fh:0.8,W:9,win:3,door:'c',dbl:1,glass:1,frame:0x6a6c70,inside:'food',stripe:'#e8601c'},
  {x:-802,y:-74,sign:'KEMTVÄTT & SKRÄDDERI',st:'fascia',bg:'#f2f0ea',fg:'#1c3a6e',font:'serif',W:6,win:2,door:'r',glass:1,frame:0x2a3a5a,inside:'tailor'},
  {x:2771,y:837,sign:'RINDÖ LANTHANDEL',st:'board',bg:'#f2ecd8',fg:'#1c3a6e',font:'serif',W:9,win:4,door:'c',dbl:1,glass:1,frame:0xf2f0ea,inside:'food'},
  {x:3038,y:3090,sign:'LIVS',st:'letters',fg:'#f6f4ee',font:'sans',fh:0.9,W:6,win:1,door:'l',dcol:0x6a2a20,frame:0xf0eee6,sur:0x8a2c20,inside:'food'},
  {x:-830,y:-2946,sign:'ICA Resarö',st:'fascia',bg:'#e3000b',fg:'#ffffff',font:'sans',fh:0.9,W:10,win:3,door:'l',dbl:1,glass:1,frame:0x3a3c3e,inside:'food'},
  {x:4933,y:513,sign:'MUTLEY & JACK',st:'fascia',bg:'#efe6cf',fg:'#2a221c',font:'serif',W:6,win:2,door:'r',glass:1,frame:0x2a2c2e,inside:'cafe'},
  {x:1457,y:1147,sign:'BLOMMOR',st:'board',bg:'#f2f0ea',fg:'#3a6a2a',font:'serif',W:2.2,win:1,door:'r',glass:1,frame:0xf0eee6,inside:'flowers'}];
const SHOPF_M=[];const SHOPF_G=[];
// what you see through the glass, painted on a canvas
const INSIDE_C=new Map();
function insideTex(kind){if(INSIDE_C.has(kind))return INSIDE_C.get(kind);const cv=document.createElement('canvas');cv.width=256;cv.height=160;const c=cv.getContext('2d');const r=mulberry32(hashStr(kind));
  const g=c.createLinearGradient(0,0,0,160);g.addColorStop(0,'#3a3328');g.addColorStop(0.7,'#5a4a38');g.addColorStop(1,'#2a241c');c.fillStyle=g;c.fillRect(0,0,256,160);
  c.fillStyle='rgba(255,230,180,0.18)';for(let i=0;i<4;i++)c.fillRect(20+i*60,6,26,4);// ceiling lights
  const pal={food:['#e23a2a','#f2c230','#2a8a3a','#f4f0e6','#2a5ab0','#e87a1a'],clothes:['#1a1a1a','#e8e2d6','#3a4a6a','#8a2a2a','#b8a080','#5a6a5a'],cafe:['#e8d4a8','#9a5a2a','#f2e6d0','#c87a3a','#f6f0e6'],choc:['#4a2a1a','#7a4a2a','#e8c87a','#a8322a','#f2e6d0'],
    bottles:['#2a5a2a','#6a1a1a','#e8d8a0','#1a2a1a','#c8a040'],optic:['#1a1a1a','#c8c8c8','#8a6a3a','#2a2a2a'],hair:['#e8e8e8','#1a1a1a','#c8a080','#6a8aa8'],flowers:['#e04a7a','#f2c230','#e8e2f0','#c03a3a','#9a4ac0','#f28a2a'],
    sport:['#e23a2a','#2a5ab0','#f2c230','#1a1a1a','#e8e8e8'],toys:['#e23a2a','#2a8a3a','#f2c230','#2a5ab0','#e87a1a'],deli:['#f2d88a','#e8c060','#c89a4a','#7a2a1a','#f4ecd8'],home:['#e8e2d6','#a8b8c8','#c8a080','#6a7a6a','#f2f0ea'],
    bikes:['#2a2a2a','#a83a2a','#2a5ab0','#c8c8c8'],tailor:['#2a2a3a','#e8e2d6','#6a6a7a','#b8b0a0']}[kind]||['#c8b090','#8a7a6a','#e8e0d0'];
  const pick=()=>pal[Math.floor(r()*pal.length)];
  if(kind==='clothes'||kind==='tailor'){c.fillStyle='#8a8a8a';c.fillRect(10,40,236,3);for(let x=14;x<240;x+=7+r()*6){c.fillStyle=pick();c.fillRect(x,43,6+r()*3,38+r()*26)}c.fillStyle='#d8d0c0';c.fillRect(30,110,50,40);c.fillRect(170,104,46,46)}
  else if(kind==='cafe'||kind==='choc'||kind==='deli'){c.fillStyle='#e8e0d0';c.fillRect(0,96,256,64);c.fillStyle='#b8b0a0';c.fillRect(0,94,256,4);for(let x=8;x<250;x+=14){c.fillStyle=pick();c.beginPath();c.arc(x+5,90,5+r()*2,Math.PI,0);c.fill()}
    c.fillStyle='#6a4a2a';for(let i=0;i<3;i++)c.fillRect(20+i*80,30,60,4);for(let i=0;i<30;i++){c.fillStyle=pick();c.fillRect(20+Math.floor(r()*3)*80+r()*52,18+r()*10,6,12)}}
  else if(kind==='hair'){c.fillStyle='#d8dce0';for(let i=0;i<3;i++)c.fillRect(24+i*80,30,50,56);c.fillStyle='#1a1a1a';for(let i=0;i<3;i++)c.fillRect(36+i*80,96,28,36)}
  else if(kind==='flowers'){for(let i=0;i<70;i++){c.fillStyle='#3a6a2a';const x=r()*256,y=70+r()*80;c.fillRect(x,y,2,14);c.fillStyle=pick();c.beginPath();c.arc(x+1,y,3+r()*3,0,TAU);c.fill()}}
  else if(kind==='bikes'){c.strokeStyle='#1a1a1a';c.lineWidth=3;for(let i=0;i<4;i++){const x=30+i*60;c.beginPath();c.arc(x,120,16,0,TAU);c.stroke();c.beginPath();c.arc(x+30,120,16,0,TAU);c.stroke();c.strokeStyle=pick();c.beginPath();c.moveTo(x,120);c.lineTo(x+14,96);c.lineTo(x+30,120);c.stroke();c.strokeStyle='#1a1a1a'}}
  else{// shelves with packets, bottles or glasses
    for(let s=0;s<4;s++){const y=36+s*30;c.fillStyle='#8a7a6a';c.fillRect(0,y+22,256,3);for(let x=2;x<252;){const w=kind==='bottles'?5:kind==='optic'?12:5+r()*9;c.fillStyle=pick();
      if(kind==='bottles'){c.fillRect(x,y+4,w,18);c.fillRect(x+1.5,y,2,5)}else if(kind==='optic'){c.fillRect(x,y+14,4,3);c.fillRect(x+7,y+14,4,3);c.fillRect(x+4,y+15,3,1)}else c.fillRect(x,y+22-(8+r()*12),w,8+r()*12);x+=w+1+r()*2}}}
  c.fillStyle='rgba(34,28,22,0.38)';c.fillRect(0,0,256,160);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;INSIDE_C.set(kind,t);return t}
function signTex(S,w,h){const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.max(64,Math.round(1024*h/w));const c=cv.getContext('2d');
  if(S.st!=='letters'){c.fillStyle=S.st==='awning'?S.aw:S.bg;c.fillRect(0,0,cv.width,cv.height);if(S.stripe){c.fillStyle=S.stripe;c.fillRect(0,cv.height*0.78,cv.width,cv.height*0.22)}}
  const fam=S.font==='serif'?'Georgia,"Times New Roman",serif':S.font==='script'?'"Brush Script MT","Segoe Script",cursive':'"Helvetica Neue",Arial,sans-serif';
  let fs=cv.height*(S.st==='letters'?0.82:0.62);c.font=`${S.font==='script'?'':'bold '}${fs}px ${fam}`;let tw=c.measureText(S.sign).width;const maxw=cv.width*(S.logo?0.74:0.9);if(tw>maxw){fs*=maxw/tw;c.font=`${S.font==='script'?'':'bold '}${fs}px ${fam}`;tw=maxw}
  c.textAlign='center';c.textBaseline='middle';let cx=cv.width/2;
  if(S.logo){const s=cv.height*0.62;const x0=cv.width/2-tw/2-s*0.7;c.fillStyle='#0b6b3a';c.fillRect(x0-s/2,cv.height/2-s/2,s,s);c.fillStyle='#f2c230';c.beginPath();c.arc(x0,cv.height/2,s*0.28,0,TAU);c.fill();cx+=s*0.45}
  if(S.st==='letters'){c.lineWidth=fs*0.08;c.strokeStyle='rgba(255,255,255,0.85)';c.strokeText(S.sign,cx,cv.height/2+2)}
  c.fillStyle=S.fg;c.fillText(S.sign,cx,cv.height/2+2);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function shopEdge(b,S){// the wall that faces the street, nearest the shop
  const nr=nearRoad(S.x,S.y,60,null);const tx=nr?nr.x:S.x,ty=nr?nr.y:S.y;const P=b.pts,n=b.n;let best=null,near=null;
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P[2*i],ay=P[2*i+1],bx=P[2*j],by=P[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<2.2)continue;const ux=(bx-ax)/L,uy=(by-ay)/L;let nx=uy,ny=-ux;const mx=(ax+bx)/2,my=(ay+by)/2;
    if(pip(P,n,mx+nx*0.4,my+ny*0.4)){nx=-nx;ny=-ny}const t=clamp((S.x-ax)*ux+(S.y-ay)*uy,0,L);const d=Math.hypot(ax+ux*t-S.x,ay+uy*t-S.y);
    const fx=tx-(ax+ux*t),fy=ty-(ay+uy*t),fl=Math.hypot(fx,fy)||1;const face=(fx*nx+fy*ny)/fl;const e={ax,ay,ux,uy,nx,ny,L,t,d,face};
    if(!near||d<near.d)near=e;if(face>0.3){const sc=d-face*4-Math.min(L,8)*0.3;if(!best||sc<best.sc){e.sc=sc;best=e}}}
  return best||near}
function makeShopfront(S){let b=null;const bx=S.bld?S.bld[0]:S.x,by=S.bld?S.bld[1]:S.y;b=buildingAt(bx,by,0.3);if(!b){let bd=26;for(const o of BLD){if(Math.abs(o.cx-bx)>80||Math.abs(o.cy-by)>80)continue;const d=Math.max(0,polyDist(o.pts,o.n,bx,by));if(d<bd){bd=d;b=o}}}if(!b)return null;
  const st=styleOf(b);if(st.kind==='skip')return null;const E=shopEdge(b,S);if(!E)return null;
  let W=Math.min(S.W,E.L-0.5);if(W<1.8)W=Math.min(S.W,E.L);const t=clamp(E.t,W/2+0.2,Math.max(W/2+0.2,E.L-W/2-0.2));const px=E.ax+E.ux*t,py=E.ay+E.uy*t;
  // the building's floor, the same way addBuilding works it out
  let gmin=1e9,gmax=-1e9;for(let i=0;i<b.n;i++){const g=groundAt(b.pts[2*i],b.pts[2*i+1]);gmin=Math.min(gmin,g);gmax=Math.max(gmax,g)}gmax=Math.max(gmax,0.6);const f0=Math.max(0.7,(gmin+gmax)/2+(st.kind==='shed'?0.1:0.35));
  const g0=groundAt(px+E.nx*1.2,py+E.ny*1.2);const base=Math.min(g0,f0)-0.05;const top=Math.min(f0+st.wallH-0.15,f0+(st.wallH<3.4?st.wallH-0.25:2.95));const H=top-base;
  const glass=[];const G=new THREE.Group();const frame=mat(S.frame,{roughness:0.5,metalness:0.15});const sur=S.sur!=null?mat(S.sur,{roughness:0.85}):new THREE.MeshStandardMaterial({color:new THREE.Color().setRGB(st.wc[0]*0.97,st.wc[1]*0.97,st.wc[2]*0.97),roughness:0.88});
  const add=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=false;o.receiveShadow=true;G.add(o);return o};
  // a plain surround over the ground floor so the house's own windows do not show through
  add(W+0.36,H+0.12,0.06,sur,0,H/2,0.03);
  const fh=S.st==='plaque'?0:(S.fh||Math.min(0.62,H*0.2));const oTop=H-fh-0.12;const sill=S.win?0.5:0;
  // door
  const dw=S.dbl?1.7:1.0;const dH=Math.min(2.2,oTop-0.05);const dfl=Math.max(0,f0-base-0.02);const dx=S.door==='l'?-W/2+0.25+dw/2:S.door==='r'?W/2-0.25-dw/2:0;
  if(dfl>0.18){const ns=S.steps||Math.min(4,Math.round(dfl/0.17));for(let k=0;k<ns;k++)add(dw+0.4,dfl*(k+1)/ns,0.32,mat(0x8e8c86,{roughness:0.9}),dx,dfl*(k+1)/ns/2,0.1+0.32*(ns-k)-0.16)}
  const dB=Math.min(dfl,oTop-dH-0.02);const dTop=dB+dH;
  add(dw+0.16,0.1,0.14,frame,dx,dTop+0.05,0.09);add(0.08,dH,0.14,frame,dx-dw/2-0.04,dB+dH/2,0.09);add(0.08,dH,0.14,frame,dx+dw/2+0.04,dB+dH/2,0.09);
  const inside=S.inside?insideTex(S.inside):null;
  const gm=new THREE.MeshStandardMaterial({color:0xffffff,map:inside,roughness:0.06,metalness:0.45,emissive:0xffe2b0,emissiveMap:inside,emissiveIntensity:0.08});gm.userData.envK=1.4;ENV_MATS.push(gm);SHOPF_M.push(gm);
  const leaves=S.dbl?2:1;for(let k=0;k<leaves;k++){const lw=dw/leaves,lx=dx-dw/2+lw*(k+0.5);
    if(S.glass){add(lw-0.02,dH,0.05,frame,lx,dB+dH/2,0.05);const gl=new THREE.Mesh(new THREE.PlaneGeometry(lw-0.2,dH-0.3),gm);gl.position.set(lx,dB+dH/2+0.05,0.082);G.add(gl);glass.push([lx,dB+dH/2+0.05,lw-0.2,dH-0.3])}
    else{const dm=mat(S.dcol||0x6a4a32,{roughness:0.6});add(lw-0.02,dH,0.06,dm,lx,dB+dH/2,0.05);for(const yy of [0.3,0.68])add(lw*0.62,dH*0.26,0.03,dm,lx,dB+dH*yy,0.09)}
    add(0.03,0.22,0.05,mat(0xc8c4b8,{metalness:0.8,roughness:0.3}),lx+(k===0&&leaves===2?lw/2-0.12:-lw/2+0.12)*(leaves===2?1:(S.door==='l'?1:-1)),dB+1.0,0.11)}
  // display windows on the rest of the front
  if(S.win){const L0=-W/2+0.2,L1=W/2-0.2;let segs=[];if(S.door==='l')segs=[[dx+dw/2+0.2,L1]];else if(S.door==='r')segs=[[L0,dx-dw/2-0.2]];else segs=[[L0,dx-dw/2-0.2],[dx+dw/2+0.2,L1]];
    const tot=segs.reduce((a,s)=>a+Math.max(0,s[1]-s[0]),0);let left=S.win;
    for(let si=0;si<segs.length;si++){const [s0,s1]=segs[si];const len=s1-s0;if(len<0.6)continue;const nw=si===segs.length-1?Math.max(1,left):Math.max(1,Math.round(S.win*len/tot));left-=nw;const bw=len/nw;
      for(let k=0;k<nw;k++){const cx=s0+bw*(k+0.5),ww=bw-0.12,wh=oTop-sill;if(ww<0.4||wh<0.6)continue;
        add(ww+0.12,sill,0.16,frame,cx,sill/2,0.08);add(ww+0.12,0.08,0.16,frame,cx,oTop+0.02,0.09);add(0.07,wh,0.14,frame,cx-ww/2-0.03,sill+wh/2,0.09);add(0.07,wh,0.14,frame,cx+ww/2+0.03,sill+wh/2,0.09);
        const gl=new THREE.Mesh(new THREE.PlaneGeometry(ww,wh),gm);gl.position.set(cx,sill+wh/2,0.075);G.add(gl);glass.push([cx,sill+wh/2,ww,wh]);if(wh>1.6&&!S.glass)add(ww,0.05,0.06,frame,cx,sill+wh*0.72,0.09)}}}
  // the sign
  let sm=null;
  if(S.st==='fascia'||S.st==='letters'){const sw=S.st==='letters'?Math.min(W*0.9,S.sign.length*fh*0.62):W+0.2;const tex=signTex(S,sw,fh);sm=new THREE.MeshStandardMaterial({map:tex,transparent:S.st==='letters',roughness:0.5,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:0});
    if(S.st==='fascia')add(sw+0.06,fh+0.06,0.1,frame,0,oTop+0.12+fh/2,0.12);const pl=new THREE.Mesh(new THREE.PlaneGeometry(sw,fh),sm);pl.position.set(0,oTop+0.12+fh/2,S.st==='fascia'?0.175:0.09);G.add(pl)}
  else if(S.st==='board'||S.st==='plaque'){const sw=S.st==='plaque'?0.9:Math.min(W*0.85,Math.max(2,S.sign.length*0.17));const sh=S.st==='plaque'?0.32:0.42;const tex=signTex(S,sw,sh);sm=new THREE.MeshStandardMaterial({map:tex,roughness:0.55,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:0});
    const sy=S.st==='plaque'?dB+1.55:oTop+0.12+0.32;const sx=S.st==='plaque'?dx+(dw/2+0.7)*(S.door==='r'?-1:1):0;add(sw+0.08,sh+0.08,0.05,frame,sx,sy,0.1);const pl=new THREE.Mesh(new THREE.PlaneGeometry(sw,sh),sm);pl.position.set(sx,sy,0.13);G.add(pl)}
  // a cloth awning over the windows with the name on the flap
  if(S.st==='awning'||S.aw){const aw=W+0.1,ad=1.05,adrop=0.45;const am=mat(new THREE.Color(S.aw||S.bg).getHex(),{roughness:0.92,side:THREE.DoubleSide});const y0=oTop+0.12+(S.st==='awning'?0:fh+0.05);
    const sl=new THREE.Mesh(new THREE.PlaneGeometry(aw,Math.hypot(ad,adrop)),am);sl.position.set(0,y0-adrop/2+0.02,ad/2+0.05);sl.rotation.x=-Math.atan2(ad,adrop);G.add(sl);
    for(const s of [-1,1]){const side=new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),new THREE.Vector3(0,-adrop,ad),new THREE.Vector3(0,-adrop-0.24,ad)]),am);side.geometry.computeVertexNormals();side.position.set(s*aw/2,y0+0.02,0.05);G.add(side)}
    if(S.st==='awning'){const tex=signTex(S,aw,0.26);sm=new THREE.MeshStandardMaterial({map:tex,roughness:0.9,side:THREE.DoubleSide,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:0});const fl=new THREE.Mesh(new THREE.PlaneGeometry(aw,0.26),sm);fl.position.set(0,y0-adrop-0.11,ad+0.05);G.add(fl)}
    else{const fl=new THREE.Mesh(new THREE.PlaneGeometry(aw,0.24),am);fl.position.set(0,y0-adrop-0.1,ad+0.05);G.add(fl)}}
  // a flat canopy over the entrance
  if(S.canopy!=null){const cw=S.st==='plaque'?dw+0.6:Math.min(W,dw+2.4);add(cw,0.1,0.9,mat(S.canopy,{roughness:0.6}),dx,Math.min(dTop+0.15,oTop),0.5)}
  if(sm)SHOPF_M.push(sm),sm.userData.sign=1;
  G.position.set(px,base,py);G.rotation.y=Math.atan2(E.nx,E.ny);
  // the door is where you go in: move the shop's prompt there
  const lx=Math.cos(G.rotation.y),lz=-Math.sin(G.rotation.y);const doorX=px+lx*dx+E.nx*1.3,doorY=py+lz*dx+E.ny*1.3;
  for(const p of POIS){if(Math.hypot(p.x-S.x,p.y-S.y)<1.5&&/super|shop|cafe|lanthandel|systemet|restaurant/.test(p.kind)){p.x=doorX;p.y=doorY;p.r=Math.min(p.r,8)}}
  return {g:G,x:px,y:py,b,glass}}
function makeShopfronts(){for(const S of SHOPF){try{const r=makeShopfront(S);if(!r)continue;const m=mergeStatic(r.g);scene.add(m);SHOPF_G.push({g:m,x:r.x,y:r.y,glass:r.glass})}catch(e){console.error('shopfront',S.sign,e)}}}
let shopfT=0;function updateShopfronts(dt){shopfT-=dt;if(shopfT>0)return;shopfT=0.5;const n=TOD.night||0;for(const o of SHOPF_G)o.g.visible=Math.hypot(P.x-o.x,P.y-o.y)<500;
  for(const m of SHOPF_M)m.emissiveIntensity=m.userData.sign?n*0.5:0.08+n*1.1}
