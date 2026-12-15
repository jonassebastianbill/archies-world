// ================= v63: Rindö redutt (Redutten), the 1860s fortress on Rindö, with its moat =================
// Jonas: "The building at x896 y-365 is supposed to be a fortress with a moat. Search 'Redutten Rindö'."
// The map data only had one big block ("Rindövägen 5", historic). Layout from that outline and the aerial view;
// looks from photos (granite ashlar walls, red brick barracks with dark shutters on a granite ground floor,
// earth-covered casemates with grass on top, round towers, arched gate with a gallery, rock-filled glacis).
// Local frame: u runs along the north-west face (the long barracks) from the west corner, v points into the fort.
const RD63={o:[873.1,-365.2],U:null,N:null,F:28,B:21.2,W:21.85,top:5.6,ready:false,M:null,grp:null,rocks:null,poly:null,bb:null,sign:null};
{const ux=0.689,uy=-0.726,l=Math.hypot(ux,uy);RD63.U=[ux/l,uy/l];RD63.N=[-uy/l,ux/l];RD63.rot=Math.atan2(-RD63.U[1],RD63.U[0])}
function rdW63(u,v){const R=RD63;return [R.o[0]+u*R.U[0]+v*R.N[0],R.o[1]+u*R.U[1]+v*R.N[1]]}
function rdL63(x,y){const R=RD63,dx=x-R.o[0],dy=y-R.o[1];return [dx*R.U[0]+dy*R.U[1],dx*R.N[0]+dy*R.N[1]]}
// the old map block goes; the wooden bridge from the map is rebuilt here over the moat
BFIX.del.push([935.6,-366.1]);
ROAD_SKIP.push({name:'Rindövägen',x:967,y:-339,r:2});
// ----- moat: along the north-east face, round the east corner and along the south-east face to the gate bridge -----
// centre line: u=76 from v=18 to 70, a quarter circle round (64,70) r12, then v=82 back to u=34; 8 m wide
const MO63={hw:4,L1:52,L2:52+6*Math.PI,L:52+6*Math.PI+30};
function moatQ63(u,v){if(u>=64&&v<=70)return [v-18,u-76];if(u>=64&&v>70){const a=Math.atan2(v-70,u-64);return [52+a*12,Math.hypot(u-64,v-70)-12]}return [MO63.L2+(64-u),v-82]}
function moatP63(s,off){if(s<=52)return [76+off,18+s];if(s<=MO63.L2){const a=(s-52)/12;return [64+(12+off)*Math.cos(a),70+(12+off)*Math.sin(a)]}return [64-(s-MO63.L2),82+off]}
function moatN63(s){if(s<=52)return [1,0];if(s<=MO63.L2){const a=(s-52)/12;return [Math.cos(a),Math.sin(a)]}return [0,1]}
function inMoat63(u,v,m){const q=moatQ63(u,v);m=m||0;return q[0]>=-m&&q[0]<=MO63.L+m&&Math.abs(q[1])<MO63.hw+m}
// the gate bridge over the moat and the stairs (courtyard -> rampart tops, and down into the moat)
const BR63={u0:43.2,u1:46.8,v0:77.6,v1:88.8};
const ST63=[{u0:55.4,u1:58,v0:30,v1:40,h0:0,h1:5.6,side:-1},{u0:19,u1:21.6,v0:59,v1:69,h0:0,h1:5.6,side:1}];
const MST63={u0:78.1,u1:80,v0:21,v1:29};// in the moat, against the outer wall: ground level at v0, the moat floor at v1
// outline of the fort for terrain, ground cover and the tree mask
function rdOutline63(){const P=[[0,-0.5],[33,-0.5],[33,-9.8],[44,-9.8],[44,-0.5],[80.7,-0.5],[80.7,14],[72,14],[72,70]];for(let k=1;k<8;k++){const a=k*Math.PI/16;P.push([64+8*Math.cos(a),70+8*Math.sin(a)])}
  P.push([64,78],[21,78],[21,85.5],[10,85.5],[10,19.7],[0,14]);return P}
function rdRockField63(u,v){// the stone fields round the fort: beyond the moat, and in front of the south-west face
  const q=moatQ63(u,v);if(q[0]>-6&&q[0]<MO63.L+3&&q[1]>MO63.hw+0.6&&q[1]<MO63.hw+15)return true;
  if(u>-12&&u<10&&v>26&&v<78)return true;if(v>86&&v<97&&u>-4&&u<40)return true;return false}
// ----- terrain: level courtyard, a ramp up to the west gate, ground cover, no trees inside or in the stone fields -----
function rdTerr63(){const R=RD63,F=R.F;const OL=rdOutline63();const PW=[];for(const [u,v] of OL)PW.push(...rdW63(u,v));R.poly=PW;
  let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const [u,v] of [[-25,-25],[120,-25],[120,115],[-25,115]]){const p=rdW63(u,v);a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}R.bb=[a,b,c,d];
  const i0=Math.max(0,Math.floor((a-REG.x0)/CS)),i1=Math.min(CW-1,Math.floor((c-REG.x0)/CS)),j0=Math.max(0,Math.floor((b-REG.y0)/CS)),j1=Math.min(CHH-1,Math.floor((d-REG.y0)/CS));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]===C_WATER)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const [u,v]=rdL63(x,y);
    const ins=pipF(PW,x,y),dd=polyDistF(PW,x,y);
    if(ins){if(dd>1.2)HG[k]=F-0.02;COV[k]=C_PAVED;BMASK[k]=1;continue}
    if(inMoat63(u,v,1.5)){BMASK[k]=1;COV[k]=C_ROCK;continue}
    if(dd<4)BMASK[k]=1;
    // the road climbs to the west gate; the bridge's far end meets the road
    {const g=Math.hypot(u-7,v-17);if(g<24){const w=1-sstep(4,24,g);HG[k]=lerp(HG[k],F-0.05,w)}}
    {const g=Math.hypot(u-45,v-90);if(g<12){const w=1-sstep(2,12,g);HG[k]=lerp(HG[k],F-0.05,w)}}
    if(rdRockField63(u,v)){BMASK[k]=1;if(COV[k]!==C_PAVED)COV[k]=C_ROCK}}
  // collision: each solid part is a building the player can't walk through (drawn here, not by the house builder)
  const add=(pts,top)=>{const W=[];for(const [u,v] of pts)W.push(...rdW63(u,v));const n=pts.length;let A=0;for(let q=0;q<n;q++){const q2=(q+1)%n;A+=W[2*q]*W[2*q2+1]-W[2*q2]*W[2*q+1]}
    if(A<0){const Q=[];for(let q=n-1;q>=0;q--)Q.push(W[2*q],W[2*q+1]);W.length=0;W.push(...Q)}A=Math.abs(A)/2;
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,cx=0,cy=0;for(let q=0;q<n;q++){const x=W[2*q],y=W[2*q+1];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);cx+=x;cy+=y}cx/=n;cy/=n;
    const bd={i:BLD.length,type:'yes',levels:0,height:0,roof:'',name:'',pts:new Float32Array(W),n,area:A,cx,cy,x0,y0,x1,y1,seed:hashStr('rd63'+BLD.length),ov:{skip:true},custom:'rd63',top:R.F+top,_rf:null};
    BLD.push(bd);gridAdd(bGrid,BG,x0,y0,x1,y1,bd.i)};
  const circ=(cu,cv,r,n)=>{const P=[];for(let q=0;q<n;q++){const t=q/n*TAU;P.push([cu+r*Math.cos(t),cv+r*Math.sin(t)])}return P};
  add([[0,0],[80.7,0],[80.7,14],[0,14]],10.4);add(circ(38.5,-4.5,5,12),6.4);
  add([[11.4,14],[16.2,14],[16.2,15.15],[11.4,15.15]],7.2);add([[11.4,18.55],[16.2,18.55],[16.2,19.7],[11.4,19.7]],7.2);
  add(rdRampA63(),R.top);add([[19,69],[42.5,69],[42.5,78],[19,78]],R.top);add([[11.4,19.7],[19,19.7],[19,78],[11.4,78]],R.top);
  add(circ(15.5,80,5.2,12),5.8);add([[19.2,26],[28.6,26],[28.6,55],[19.2,55]],7.0);
  R.ready=true}
function rdRampA63(){const P=[[58,14],[72,14],[72,70]];for(let k=1;k<8;k++){const a=k*Math.PI/16;P.push([64+8*Math.cos(a),70+8*Math.sin(a)])}P.push([64,78],[47.5,78],[47.5,69],[58,69]);return P}
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{rdTerr63()}catch(e){console.error('redutt63 terrain',e)}return r}}
// ----- walking: moat floor, the bridge deck, stairs -----
function rdSurf63(x,y,curH){const R=RD63;if(!R.ready||x<R.bb[0]||x>R.bb[2]||y<R.bb[1]||y>R.bb[3])return null;const [u,v]=rdL63(x,y);const F=R.F;
  if(u>BR63.u0&&u<BR63.u1&&v>BR63.v0&&v<BR63.v1&&(curH==null||curH>F-1.6))return F+0.06;
  for(const s of ST63){if(u>s.u0&&u<s.u1&&v>s.v0&&v<s.v1){const h=F+s.h0+(s.h1-s.h0)*clamp((v-s.v0)/(s.v1-s.v0),0,1);if(curH==null||curH>h-1.3)return h}}
  if(inMoat63(u,v)){const M=MST63;if(u>M.u0-0.2&&u<M.u1+0.2&&v>M.v0&&v<M.v1){if(!M.gTop){const p=rdW63(M.u1+0.6,M.v0);M.gTop=groundAt(p[0],p[1])}const h=lerp(M.gTop,R.B,clamp((v-M.v0)/(M.v1-M.v0),0,1));if(curH==null||curH>h-1.3)return h}return R.B}
  return null}
{const _s=surfAt;surfAt=function(x,y,curH){const r=rdSurf63(x,y,curH);if(r!==null){const R=RD63;const [u,v]=rdL63(x,y);if(inMoat63(u,v)||(u>BR63.u0&&u<BR63.u1&&v>BR63.v0&&v<BR63.v1))return r;return Math.max(r,_s(x,y,curH))}return _s(x,y,curH)}}
// trees never grow in the moat or on the fort
{const _pt=placeTrees;placeTrees=function(ci,cj){const out=_pt(ci,cj);if(!RD63.ready)return out;const B=RD63.bb;if(ci*TS>B[2]||(ci+1)*TS<B[0]||cj*TS>B[3]||(cj+1)*TS<B[1])return out;
  return out.filter(t=>{const [u,v]=rdL63(t.x,t.y);if(inMoat63(u,v,3))return false;if(RD63.poly&&(pipF(RD63.poly,t.x,t.y)||polyDistF(RD63.poly,t.x,t.y)<4))return false;return !rdRockField63(u,v)})}}
// the terrain is cut open over the moat (mask stamped into the ditch mask of the chunk) and doesn't cast a shadow there either
function rdMaskHit63(x0,y0,x1,y1){const B=RD63.bb;return !!(RD63.ready&&B&&x1>B[0]&&x0<B[2]&&y1>B[1]&&y0<B[3])}
function rdMask63(g,x0,y0,sc){g.fillStyle='#fff';g.beginPath();const n=Math.ceil(MO63.L/1.5);
  for(let i=0;i<=n;i++){const p=moatP63(i/n*MO63.L,MO63.hw+0.05),w=rdW63(p[0],p[1]);i?g.lineTo((w[0]-x0)*sc,(w[1]-y0)*sc):g.moveTo((w[0]-x0)*sc,(w[1]-y0)*sc)}
  for(let i=n;i>=0;i--){const p=moatP63(i/n*MO63.L,-MO63.hw-0.6),w=rdW63(p[0],p[1]);g.lineTo((w[0]-x0)*sc,(w[1]-y0)*sc)}g.closePath();g.fill()}
{const _bc=buildChunk;buildChunk=function(ci,cj){const res=_bc(ci,cj);try{if(res.mask41&&res.mat&&rdMaskHit63(ci*TS,cj*TS,(ci+1)*TS,(cj+1)*TS)){const t=res.mask41;
    const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t});dm.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n  if(texture2D(map,vMapUv).r>0.5)discard;')};
    dm.customProgramCacheKey=()=>'rd63depth';for(const m of res.grp.children)if(m.isMesh&&m.material===res.mat){m.customDepthMaterial=dm}res.disp.push(dm)}}catch(e){console.error('redutt63 chunk',e)}return res}}
// ================= textures =================
function rdCv63(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function rdTex63(c,tile,srgb){const t=new THREE.CanvasTexture(c);if(srgb!==false)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;if(tile)t.repeat.set(1/tile[0],1/tile[1]);return t}
function rdNoise63(g,W,H,amt,r){const im=g.getImageData(0,0,W,H),D=im.data;for(let i=0;i<D.length;i+=4){if(D[i+3]===0)continue;const n=(r()-0.5)*amt;D[i]+=n;D[i+1]+=n;D[i+2]+=n}g.putImageData(im,0,0)}
function rdBlob63(g,N,x,y,s,col){for(const ox of [-N,0,N])for(const oy of [-N,0,N]){const X=x+ox,Y=y+oy;if(X+s<0||X-s>N||Y+s<0||Y-s>N)continue;const gr=g.createRadialGradient(X,Y,0,X,Y,s);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X-s,Y-s,2*s,2*s)}}
// dressed granite ashlar, 4 x 4 m: courses of 0.5-0.75 m, long blocks, light grey with a warm cast, rusty and dark weather streaks
function rdGranTex63(){const N=512,c=rdCv63(N,N),g=c.getContext('2d'),r=mulberry32(6301),k=N/4;g.fillStyle='#8e8a82';g.fillRect(0,0,N,N);
  const rows=[0.62,0.5,0.7,0.55,0.66,0.48,0.49];let y=0;for(const rh of rows){const H=Math.round(rh*k);let x=-r()*1.2*k;while(x<N){const w=(0.9+r()*1.1)*k;const v=160+Math.floor(r()*20),tint=3+r()*6;
      for(const ox of [0,N]){const X=x-ox;g.fillStyle=`rgb(${v+tint},${v-1},${v-8})`;g.fillRect(X+2,y+2,w-4,H-4);g.fillStyle='rgba(255,255,250,0.07)';g.fillRect(X+2,y+2,w-4,3);g.fillStyle='rgba(30,28,24,0.18)';g.fillRect(X+2,y+H-5,w-4,3)}x+=w}y+=H}
  const im=g.getImageData(0,0,N,N),D=im.data;for(let i=0;i<D.length;i+=4){const q=r();const n=q<0.05?26:q<0.12?-24:(r()-0.5)*16;D[i]+=n;D[i+1]+=n;D[i+2]+=n}g.putImageData(im,0,0);
  for(let i=0;i<70;i++)rdBlob63(g,N,r()*N,r()*N,6+r()*34,`rgba(${r()<0.6?'58,62,50':'140,110,80'},${(0.06+r()*0.12).toFixed(3)})`);
  for(let i=0;i<26;i++){const x=r()*N,w=2+r()*9,L=40+r()*200,y0=r()*N;const gr=g.createLinearGradient(0,y0,0,y0+L);gr.addColorStop(0,`rgba(50,48,42,${(0.08+r()*0.12).toFixed(3)})`);gr.addColorStop(1,'rgba(50,48,42,0)');g.fillStyle=gr;g.fillRect(x,y0,w,L);g.fillRect(x,y0-N,w,L)}
  return rdTex63(c,[4,4])}
// random rubble masonry of the counterscarp and the moat floor stones, 3 x 3 m
function rdRubTex63(dark){const N=512,c=rdCv63(N,N),g=c.getContext('2d'),r=mulberry32(dark?6303:6302);g.fillStyle=dark?'#2f302c':'#3a3a36';g.fillRect(0,0,N,N);
  for(let i=0;i<520;i++){const x=r()*N,y=r()*N,w=14+r()*42,h=10+r()*24,a=(r()-0.5)*0.5;const v=(dark?78:96)+Math.floor(r()*50);
    for(const ox of [-N,0,N])for(const oy of [-N,0,N]){const X=x+ox,Y=y+oy;if(X+w<0||X-w>N||Y+w<0||Y-w>N)continue;g.save();g.translate(X,Y);g.rotate(a);g.beginPath();const m=5+Math.floor(r()*3);for(let q=0;q<m;q++){const t=q/m*TAU,rr=0.75+r()*0.3;q?g.lineTo(Math.cos(t)*w/2*rr,Math.sin(t)*h/2*rr):g.moveTo(Math.cos(t)*w/2*rr,Math.sin(t)*h/2*rr)}g.closePath();
      g.fillStyle=`rgb(${v},${v-2},${v-7})`;g.fill();g.fillStyle='rgba(255,255,250,0.1)';g.fillRect(-w/2,-h/2,w,3);g.restore()}}
  for(let i=0;i<60;i++)rdBlob63(g,N,r()*N,r()*N,8+r()*40,`rgba(${r()<0.5?'60,72,46':'30,30,28'},${(0.08+r()*0.14).toFixed(3)})`);rdNoise63(g,N,N,16,r);return rdTex63(c,[3,3])}
// red brick in stretcher bond with light mortar, 2.048 x 1.92 m
function rdBrickTex63(){const W=512,H=480,c=rdCv63(W,H),g=c.getContext('2d'),r=mulberry32(6304);g.fillStyle='#b9ad9a';g.fillRect(0,0,W,H);
  for(let row=0;row<24;row++){const off=(row%2)*32;for(let b=-1;b<9;b++){const x=b*64+off;const q=r();const R0=q<0.1?118:q<0.2?168:142+Math.floor(r()*18),G0=Math.floor(R0*(0.42+r()*0.06)),B0=Math.floor(R0*(0.3+r()*0.05));
      g.fillStyle=`rgb(${R0},${G0},${B0})`;g.fillRect(x+2,row*20+2,60,16);if(r()<0.25){g.fillStyle='rgba(40,16,10,0.25)';g.fillRect(x+2,row*20+12,60,6)}}}
  const im=g.getImageData(0,0,W,H),D=im.data;for(let i=0;i<D.length;i+=4){const n=(r()-0.5)*22;D[i]+=n;D[i+1]+=n*0.8;D[i+2]+=n*0.7}g.putImageData(im,0,0);
  for(let i=0;i<40;i++)rdBlob63(g,W,r()*W,r()*H,10+r()*40,`rgba(${r()<0.5?'70,40,30':'200,170,150'},${(0.05+r()*0.08).toFixed(3)})`);return rdTex63(c,[2.048,1.92])}
// dark painted sheet metal with standing seams, 2 x 2 m (seams run down the slope)
function rdRoofTex63(){const N=256,c=rdCv63(N,N),g=c.getContext('2d'),r=mulberry32(6305);g.fillStyle='#45484c';g.fillRect(0,0,N,N);
  for(let i=0;i<4;i++){const x=i*64;const gr=g.createLinearGradient(x,0,x+64,0);gr.addColorStop(0,'#4b4e53');gr.addColorStop(0.5,'#43464a');gr.addColorStop(1,'#3c3f43');g.fillStyle=gr;g.fillRect(x,0,64,N);g.fillStyle='#5d6166';g.fillRect(x,0,3,N);g.fillStyle='#2a2c2f';g.fillRect(x+3,0,2,N)}
  for(let i=0;i<30;i++)rdBlob63(g,N,r()*N,r()*N,6+r()*28,`rgba(${r()<0.5?'90,80,70':'20,22,24'},${(0.05+r()*0.1).toFixed(3)})`);rdNoise63(g,N,N,10,r);return rdTex63(c,[2,2])}
function rdGrassTex63(){const N=256,c=rdCv63(N,N),g=c.getContext('2d'),r=mulberry32(6306);g.fillStyle='#5d7a35';g.fillRect(0,0,N,N);
  for(let i=0;i<120;i++)rdBlob63(g,N,r()*N,r()*N,6+r()*30,`rgba(${r()<0.3?'150,150,80':r()<0.6?'60,90,30':'110,130,60'},${(0.15+r()*0.2).toFixed(3)})`);
  for(let i=0;i<2600;i++){const x=r()*N,y=r()*N;g.fillStyle=r()<0.5?'rgba(40,70,20,0.5)':'rgba(150,170,90,0.45)';g.fillRect(x,y,1,2+r()*3)}rdNoise63(g,N,N,12,r);return rdTex63(c,[4,4])}
function rdWoodTex63(){const N=256,c=rdCv63(N,N),g=c.getContext('2d'),r=mulberry32(6307);g.fillStyle='#5a4c3c';g.fillRect(0,0,N,N);
  for(let i=0;i<8;i++){const x=i*32,v=r();g.fillStyle=`rgb(${78+Math.floor(v*30)},${66+Math.floor(v*24)},${52+Math.floor(v*18)})`;g.fillRect(x+1,0,30,N);g.fillStyle='rgba(20,16,12,0.8)';g.fillRect(x,0,2,N);
    for(let k=0;k<14;k++){g.fillStyle='rgba(30,24,18,0.25)';g.fillRect(x+3+r()*26,r()*N,1,10+r()*50)}}rdNoise63(g,N,N,14,r);return rdTex63(c,[2,2])}
// window with dark grey shutters folded back, for the brick storeys (the decal covers 2.1 x 1.9 m)
function rdWinTex63(lit){const W=256,H=232,c=rdCv63(W,H),g=c.getContext('2d'),r=mulberry32(lit?6309:6308);g.clearRect(0,0,W,H);
  const ww=Math.round(W*1.12/2.1),wx=(W-ww)/2,sh=(W-ww)/2-4;
  g.fillStyle='#d9d2c2';g.fillRect(wx-6,0,ww+12,H);g.fillStyle='#cfc6b2';g.fillRect(wx-10,H-14,ww+20,14);// granite reveal and sill
  for(const [x0,flip] of [[2,0],[W-2-sh,1]]){g.fillStyle='#3d4144';g.fillRect(x0,6,sh,H-24);for(let k=0;k<5;k++){g.fillStyle='rgba(0,0,0,0.35)';g.fillRect(x0+k*sh/5,6,1.5,H-24)}g.fillStyle='rgba(255,255,255,0.08)';g.fillRect(x0,6,sh,3);g.fillStyle='#262829';g.fillRect(flip?x0:x0+sh-3,6,3,H-24)}
  g.fillStyle='#ece9e0';g.fillRect(wx,4,ww,H-20);const gx=wx+7,gy=10,gw=ww-14,gh=H-34;
  const gr=g.createLinearGradient(0,gy,gw*0.5,gy+gh);if(lit){gr.addColorStop(0,'#f3cf86');gr.addColorStop(1,'#c98c3e')}else{gr.addColorStop(0,'#6f7f8a');gr.addColorStop(0.5,'#2f3a42');gr.addColorStop(1,'#232a30')}g.fillStyle=gr;g.fillRect(gx,gy,gw,gh);
  if(!lit){g.fillStyle='rgba(220,235,245,0.12)';g.beginPath();g.moveTo(gx,gy+gh*0.7);g.lineTo(gx+gw*0.6,gy);g.lineTo(gx+gw,gy);g.lineTo(gx,gy+gh);g.fill()}
  g.fillStyle='#ece9e0';g.fillRect(wx+ww/2-3,gy,6,gh);for(const f of [0.36,0.68])g.fillRect(gx,gy+gh*f,gw,4);rdNoise63(g,W,H,8,r);const t=rdTex63(c,null);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
// arched ground-floor window / casemate door / loophole, cut out with alpha
function rdArchTex63(kind){const W=128,H=kind==='slit'?256:192,c=rdCv63(W,H),g=c.getContext('2d'),r=mulberry32(kind.length*17+3);g.clearRect(0,0,W,H);
  if(kind==='slit'){g.fillStyle='#7d786f';g.beginPath();g.moveTo(16,10);g.lineTo(W-16,10);g.lineTo(W-16,H-10);g.lineTo(16,H-10);g.closePath();g.fill();g.fillStyle='#5b5750';g.fillRect(28,18,W-56,H-36);
    g.fillStyle='#141515';g.fillRect(W/2-9,26,18,H-52);g.fillStyle='rgba(255,255,255,0.12)';g.fillRect(28,18,W-56,4);rdNoise63(g,W,H,14,r);const t=rdTex63(c,null);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
  const rr=W/2-6,top=rr+6;const path=(i)=>{g.beginPath();g.moveTo(i,H);g.lineTo(i,top);g.arc(W/2,top,rr-i+6,Math.PI,0);g.lineTo(W-i,H);g.closePath()};
  path(6);g.fillStyle='#a9a398';g.fill();for(let k=0;k<7;k++){const a=Math.PI+k*Math.PI/6;g.strokeStyle='rgba(60,56,50,0.7)';g.lineWidth=2;g.beginPath();g.moveTo(W/2+Math.cos(a)*(rr-10),top+Math.sin(a)*(rr-10));g.lineTo(W/2+Math.cos(a)*rr,top+Math.sin(a)*rr);g.stroke()}
  path(18);if(kind==='door'){g.fillStyle='#2f4636';g.fill();g.save();path(18);g.clip();for(let x=18;x<W-18;x+=11){g.fillStyle='rgba(10,20,14,0.6)';g.fillRect(x,0,2,H)}g.fillStyle='rgba(10,20,14,0.85)';g.fillRect(W/2-1.5,top,3,H);
      g.fillStyle='#3b4a52';g.fillRect(0,0,W,top-2);g.strokeStyle='#d8d4c8';g.lineWidth=3;for(let k=1;k<4;k++){const a=Math.PI+k*Math.PI/4;g.beginPath();g.moveTo(W/2,top);g.lineTo(W/2+Math.cos(a)*W,top+Math.sin(a)*W);g.stroke()}g.fillStyle='#d8d4c8';g.fillRect(0,top-4,W,5);g.restore()}
  else{g.fillStyle='#e3ded2';g.fill();path(24);const gr=g.createLinearGradient(0,0,W*0.6,H);gr.addColorStop(0,'#5f6f7a');gr.addColorStop(1,'#20282e');g.fillStyle=gr;g.fill();g.fillStyle='#e3ded2';g.fillRect(W/2-2.5,20,5,H);g.fillRect(18,top+(H-top)*0.45,W-36,4);g.fillRect(18,top,W-36,4)}
  rdNoise63(g,W,H,10,r);const t=rdTex63(c,null);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
function rdSignTex63(){const W=512,H=320,c=rdCv63(W,H),g=c.getContext('2d');g.fillStyle='#24452f';g.fillRect(0,0,W,H);g.strokeStyle='#e9e4d2';g.lineWidth=8;g.strokeRect(14,14,W-28,H-28);g.fillStyle='#f1ecdc';g.textAlign='center';
  g.font='bold 60px Georgia,serif';g.fillText('RINDÖ REDUTT',W/2,104);g.font='38px Georgia,serif';g.fillText('1858 – 1863',W/2,160);g.font='26px Georgia,serif';g.fillText(tr('Byggnadsminne','Listed building'),W/2,214);g.fillText(tr('Fortifikationsverket','Swedish Fortifications Agency'),W/2,254);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
function rdMats63(){if(RD63.M)return RD63.M;const std=(o,ro)=>{const m=new THREE.MeshStandardMaterial(o);ENV_MATS.push(m);return m};const gt=rdGranTex63();
  const a=(kind)=>std({map:rdArchTex63(kind),alphaTest:0.5,roughness:0.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  RD63.M={gran:std({map:gt,color:0xfaf1e4,roughness:0.9}),cope:std({map:gt,color:0xfff8ee,roughness:0.85}),rub:std({map:rdRubTex63(false),color:0xe8e8e4,roughness:0.95}),floor:std({map:rdRubTex63(true),color:0xb8b4a6,roughness:0.98}),
    brick:std({map:rdBrickTex63(),color:0xf0e4dc,roughness:0.88}),roof:std({map:rdRoofTex63(),color:0xffffff,roughness:0.55,metalness:0.35,side:THREE.DoubleSide}),grass:std({map:rdGrassTex63(),color:0xe6eedc,roughness:0.97}),
    gravel:std({map:(()=>{const t=gravelTex41();t.repeat.set(1/3,1/3);return t})(),color:0xe8e4dc,roughness:0.97,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),wood:std({map:rdWoodTex63(),color:0xd8d0c8,roughness:0.9}),
    winL:std({map:rdWinTex63(false),emissiveMap:rdWinTex63(true),emissive:0xffffff,emissiveIntensity:0,alphaTest:0.5,roughness:0.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
    win:std({map:rdWinTex63(false),alphaTest:0.5,roughness:0.5,metalness:0.1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),gwin:a('win'),door:a('door'),slit:a('slit'),
    water:std({color:0x1c2824,roughness:0.12,metalness:0.05,transparent:true,opacity:0.93}),dark:std({color:0x1f2122,roughness:0.8}),sign:std({map:rdSignTex63(),roughness:0.7})};
  SIGN_MATS.push(RD63.M.winL);RD63.M.water.userData.envK=0.45;RD63.M.water.envMapIntensity=0.45;return RD63.M}
// ================= geometry: built in the local frame, written out in world coordinates, one mesh per material =================
function rdGeo63(){const B=new Map();const R=RD63;const U=R.U,N=R.N,O=R.o;
  const get=(m)=>{let a=B.get(m);if(!a){a={p:[],n:[],t:[]};B.set(m,a)}return a};
  // local (u,h,v) -> world (x,h,y); a normal (nu,nh,nv) -> world
  const wp=(q)=>[O[0]+q[0]*U[0]+q[2]*N[0],q[1],O[1]+q[0]*U[1]+q[2]*N[1]];const wn=(q)=>[q[0]*U[0]+q[2]*N[0],q[1],q[0]*U[1]+q[2]*N[1]];
  const tri=(m,a,b,c,ta,tb,tc,want)=>{const ab=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],ac=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2],ab[0]*ac[1]-ab[1]*ac[0]];
    if(want&&n[0]*want[0]+n[1]*want[1]+n[2]*want[2]<0){[b,c]=[c,b];[tb,tc]=[tc,tb];n=[-n[0],-n[1],-n[2]]}const l=Math.hypot(n[0],n[1],n[2])||1;n=wn([n[0]/l,n[1]/l,n[2]/l]);const A=get(m);
    for(const [q,t] of [[a,ta],[b,tb],[c,tc]]){A.p.push(...wp(q));A.n.push(...n);A.t.push(t[0],t[1])}};
  const quad=(m,a,b,c,d,ta,tb,tc,td,want)=>{tri(m,a,b,c,ta,tb,tc,want);tri(m,a,c,d,ta,tc,td,want)};
  // vertical wall from (u0,v0) to (u1,v1), facing the side of nrm (a 2D normal in u,v); uv in metres from s0
  const wall=(m,u0,v0,u1,v1,h0,h1,nrm,s0)=>{const L=Math.hypot(u1-u0,v1-v0);s0=s0||0;quad(m,[u0,h0,v0],[u1,h0,v1],[u1,h1,v1],[u0,h1,v0],[s0,h0],[s0+L,h0],[s0+L,h1],[s0,h1],[nrm[0],0,nrm[1]])};
  // prism over a polygon: side walls facing out, a flat top (uv in metres)
  const prism=(mSide,mTop,P,h0,h1,skipEdge)=>{const n=P.length;let A=0;for(let i=0;i<n;i++){const j=(i+1)%n;A+=P[i][0]*P[j][1]-P[j][0]*P[i][1]}
    let s=0;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];const du=b[0]-a[0],dv=b[1]-a[1],L=Math.hypot(du,dv)||1;let nu=dv/L,nv=-du/L;if(A<0){nu=-nu;nv=-nv}
      if(!(skipEdge&&skipEdge(a,b)))wall(mSide,a[0],a[1],b[0],b[1],h0,h1,[nu,nv],s);s+=L}
    if(mTop){const idx=THREE.ShapeUtils.triangulateShape(P.map(q=>new THREE.Vector2(q[0],q[1])),[]);for(const f of idx){const q=f.map(i=>P[i]);tri(mTop,[q[0][0],h1,q[0][1]],[q[1][0],h1,q[1][1]],[q[2][0],h1,q[2][1]],q[0],q[1],q[2],[0,1,0])}}};
  const box=(m,u0,u1,v0,v1,h0,h1,mTop)=>prism(m,mTop===undefined?m:mTop,[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],h0,h1);
  const triN=(m,q,t,nn)=>{const A=get(m);for(let i=0;i<3;i++){A.p.push(...wp(q[i]));A.n.push(...wn(nn[i]));A.t.push(t[i][0],t[i][1])}};
  const cyl=(m,mTop,cu,cv,r,h0,h1,seg)=>{for(let i=0;i<seg;i++){const t0=i/seg*TAU,t1=(i+1)/seg*TAU,c0=Math.cos(t0),s0=Math.sin(t0),c1=Math.cos(t1),s1=Math.sin(t1);const a=[cu+r*c0,h0,cv+r*s0],b=[cu+r*c1,h0,cv+r*s1],c=[cu+r*c1,h1,cv+r*s1],d=[cu+r*c0,h1,cv+r*s0];
      const n0=[c0,0,s0],n1=[c1,0,s1],L0=t0*r,L1=t1*r;triN(m,[a,c,b],[[L0,h0],[L1,h1],[L1,h0]],[n0,n1,n1]);triN(m,[a,d,c],[[L0,h0],[L0,h1],[L1,h1]],[n0,n0,n1])}
    if(mTop){const P=[];for(let i=0;i<seg;i++){const t=i/seg*TAU;P.push([cu+r*Math.cos(t),cv+r*Math.sin(t)])}const idx=THREE.ShapeUtils.triangulateShape(P.map(q=>new THREE.Vector2(q[0],q[1])),[]);for(const f of idx){const q=f.map(i=>P[i]);tri(mTop,[q[0][0],h1,q[0][1]],[q[1][0],h1,q[1][1]],[q[2][0],h1,q[2][1]],q[0],q[1],q[2],[0,1,0])}}};
  const cone=(m,cu,cv,r,h0,rise,seg)=>{for(let i=0;i<seg;i++){const t0=i/seg*TAU,t1=(i+1)/seg*TAU;const a=[cu+r*Math.cos(t0),h0,cv+r*Math.sin(t0)],b=[cu+r*Math.cos(t1),h0,cv+r*Math.sin(t1)],c=[cu,h0+rise,cv];const tm=(t0+t1)/2;
      tri(m,a,b,c,[t0*r,0],[t1*r,0],[tm*r,Math.hypot(r,rise)],[Math.cos(tm),r/Math.max(rise,0.01),Math.sin(tm)])}};
  // a decal quad on a wall: centre (u,v) on the face, facing nrm, w x h, bottom at hb
  const decal=(m,u,v,nrm,w,h,hb,off)=>{off=off==null?0.035:off;const tu=nrm[1],tv=-nrm[0];const cu=u+nrm[0]*off,cv=v+nrm[1]*off;
    quad(m,[cu-tu*w/2,hb,cv-tv*w/2],[cu+tu*w/2,hb,cv+tv*w/2],[cu+tu*w/2,hb+h,cv+tv*w/2],[cu-tu*w/2,hb+h,cv-tv*w/2],[0,0],[1,0],[1,1],[0,1],[nrm[0],0,nrm[1]])};
  // hipped roof over u0..u1 x v0..v1 at eave height e with the given pitch (degrees)
  const hip=(m,u0,u1,v0,v1,e,pitch)=>{const L=u1-u0,D=v1-v0,hd=Math.min(L,D)/2,rise=hd*Math.tan(pitch*Math.PI/180);const alongU=L>=D;
    if(alongU){const r0=u0+hd,r1=u1-hd,vm=(v0+v1)/2;const A=[u0,e,v0],Bq=[u1,e,v0],C=[u1,e,v1],D2=[u0,e,v1],R0=[r0,e+rise,vm],R1=[r1,e+rise,vm];const sl=Math.hypot(hd,rise);
      quad(m,A,Bq,R1,R0,[0,0],[L,0],[L-hd,sl],[hd,sl],[0,1,-1]);quad(m,C,D2,R0,R1,[0,0],[L,0],[L-hd,sl],[hd,sl],[0,1,1]);tri(m,Bq,C,R1,[0,0],[D,0],[D/2,sl],[1,1,0]);tri(m,D2,A,R0,[0,0],[D,0],[D/2,sl],[-1,1,0])}
    else{const r0=v0+hd,r1=v1-hd,um=(u0+u1)/2;const A=[u0,e,v0],Bq=[u1,e,v0],C=[u1,e,v1],D2=[u0,e,v1],R0=[um,e+rise,r0],R1=[um,e+rise,r1];const sl=Math.hypot(hd,rise);
      quad(m,D2,A,R0,R1,[0,0],[D,0],[D-hd,sl],[hd,sl],[-1,1,0]);quad(m,Bq,C,R1,R0,[0,0],[D,0],[D-hd,sl],[hd,sl],[1,1,0]);tri(m,A,Bq,R0,[0,0],[L,0],[L/2,sl],[0,1,-1]);tri(m,C,D2,R1,[0,0],[L,0],[L/2,sl],[0,1,1])}
    // soffit under the overhang
    quad(m,[u0,e-0.01,v0],[u1,e-0.01,v0],[u1,e-0.01,v1],[u0,e-0.01,v1],[u0,v0],[u1,v0],[u1,v1],[u0,v1],[0,-1,0])};
  // gable roof with ridge along v
  const gable=(mR,mW,u0,u1,v0,v1,e,pitch,ov)=>{const half=(u1-u0)/2,um=(u0+u1)/2,rise=half*Math.tan(pitch*Math.PI/180),sl=Math.hypot(half+ov,(half+ov)*Math.tan(pitch*Math.PI/180));const eo=e-ov*Math.tan(pitch*Math.PI/180);
    quad(mR,[u0-ov,eo,v0-ov],[u0-ov,eo,v1+ov],[um,e+rise,v1+ov],[um,e+rise,v0-ov],[0,0],[v1-v0+2*ov,0],[v1-v0+2*ov,sl],[0,sl],[-1,1,0]);quad(mR,[u1+ov,eo,v1+ov],[u1+ov,eo,v0-ov],[um,e+rise,v0-ov],[um,e+rise,v1+ov],[0,0],[v1-v0+2*ov,0],[v1-v0+2*ov,sl],[0,sl],[1,1,0]);
    for(const [v,nv] of [[v0,-1],[v1,1]])tri(mW,[u0,e,v],[u1,e,v],[um,e+rise,v],[u0,e],[u1,e],[um,e+rise],[0,0,nv])};
  // a wall face with an arched opening (for the gates): in the plane of the wall, s across, h up; P(s,h) gives the 3D point
  const archFace=(m,P,w,h0,h1,ow,spring,want)=>{const r=ow/2,cs=w/2,sl=cs-r,sr=cs+r;const C=[];
    if(sl>0.01)C.push([0,h0],[sl,h0]);C.push([Math.max(0,sl),spring]);for(let k=1;k<12;k++){const a=Math.PI-k*Math.PI/12;C.push([cs+r*Math.cos(a),spring+r*Math.sin(a)])}C.push([Math.min(w,sr),spring]);if(sr<w-0.01)C.push([sr,h0],[w,h0]);C.push([w,h1],[0,h1]);
    const idx=THREE.ShapeUtils.triangulateShape(C.map(q=>new THREE.Vector2(q[0],q[1])),[]);for(const f of idx){const q=f.map(i=>C[i]);tri(m,P(q[0][0],q[0][1]),P(q[1][0],q[1][1]),P(q[2][0],q[2][1]),q[0],q[1],q[2],want)}};
  return {B,get,tri,quad,wall,prism,box,cyl,cone,decal,hip,gable,archFace,wp}}
function buildRedutt63(){const R=RD63;if(!R.ready)return;const M=rdMats63();const G=rdGeo63();const F=R.F,T=R.top,Bf=R.B;
  const gAt=(u,v)=>{const p=rdW63(u,v);return groundAt(p[0],p[1])};const tmH=(u,v)=>{const p=rdW63(u,v);return terrMeshH41(p[0],p[1])};
  // ---------- the barracks: granite ground storey, two red brick storeys, hipped dark metal roof ----------
  {const u0=0,u1=80.7,v0=0,v1=14,hb=F-8.2,hg=F+3.6,he=F+10.4;
    G.box(M.gran,u0,u1,v0,v1,hb,hg,null);G.box(M.brick,u0,u1,v0,v1,hg+0.3,he,null);
    // string course and eaves cornice
    G.box(M.cope,u0-0.18,u1+0.18,v0-0.18,v1+0.18,hg,hg+0.3);G.box(M.cope,u0-0.12,u1+0.12,v0-0.12,v1+0.12,he-0.45,he-0.2);G.box(M.dark,u0-0.3,u1+0.3,v0-0.3,v1+0.3,he-0.2,he,M.dark);
    G.hip(M.roof,u0-0.55,u1+0.55,v0-0.55,v1+0.55,he,27);
    for(const cu of [9,25,41,57,73]){G.box(M.brick,cu-0.45,cu+0.45,6.3,7.7,he+2.2,he+5.6);G.box(M.dark,cu-0.55,cu+0.55,6.2,7.8,he+5.6,he+5.75)}
    const bays=[];for(let u=3.2;u<u1-2;u+=3.75)bays.push(u);
    bays.forEach((u,i)=>{
      // courtyard side (v=14): doors and arched windows in the granite storey where not behind the ramparts, shuttered windows above
      if(u<57||u>72){if(i%5===2&&u<57)G.decal(M.door,u,v1,[0,1],1.7,2.9,F-0.02);else G.decal(M.gwin,u,v1,[0,1],1.15,1.8,F+0.9)}
      G.decal(i===6||i===13?M.winL:M.win,u,v1,[0,1],2.1,1.9,F+4.5);G.decal(i===14?M.winL:M.win,u,v1,[0,1],2.1,1.9,F+7.6);
      // outside (v=0): loopholes in the granite, windows in the brick
      if(Math.abs(u-38.5)>6){G.decal(M.slit,u,v0,[0,-1],0.42,1.3,F+1.3);if(gAt(u,-1)<F-3.4)G.decal(M.slit,u,v0,[0,-1],0.42,1.3,F-2.2)}
      G.decal(M.win,u,v0,[0,-1],2.1,1.9,F+4.5);G.decal(M.win,u,v0,[0,-1],2.1,1.9,F+7.6)});
    for(const v of [3.5,7,10.5])for(const [u,nu] of [[u0,-1],[u1,1]]){G.decal(M.win,u,v,[nu,0],2.1,1.9,F+4.5);G.decal(M.win,u,v,[nu,0],2.1,1.9,F+7.6);G.decal(M.slit,u,v,[nu,0],0.42,1.3,F+1.3)}}
  // ---------- round tower on the outer face of the barracks ----------
  {const cu=38.5,cv=-4.5,r=5;G.cyl(M.gran,null,cu,cv,r,F-6,F+6,20);G.cyl(M.cope,M.cope,cu,cv,r+0.2,F+6,F+6.4,20);G.cone(M.roof,cu,cv,r+0.45,F+6.4,1.9,20);
    for(let k=0;k<7;k++){const a=Math.PI*(1.12+k*0.127);const nu=Math.cos(a),nv=Math.sin(a);G.decal(M.slit,cu+nu*r,cv+nv*r,[nu,nv],0.42,1.3,F+1.3,0.06);G.decal(M.slit,cu+nu*r,cv+nv*r,[nu,nv],0.42,1.3,F+4.0,0.06)}}
  // ---------- west gate: arch through a block with a covered gallery above, between the barracks and the south-west casemates ----------
  {const u0=11.4,u1=16.2,v0=14,v1=19.7,ow=3.4,sp=F+2.5,top=F+7.2,hc=F+4.2;const va=v0+((v1-v0)-ow)/2,vb=va+ow;
    G.box(M.gran,u0,u1,v0,va,F-2,top);G.box(M.gran,u0,u1,vb,v1,F-2,top);G.box(M.gran,u0,u1,va,vb,hc,top);G.box(M.cope,u0-0.15,u1+0.15,v0-0.05,v1+0.15,top,top+0.3);
    // arched faces on both ends of the passage and the barrel vault inside
    for(const [u,nu] of [[u0-0.02,-1],[u1+0.02,1]])G.archFace(M.gran,(s,h)=>[u,h,va+s],ow,F-0.02,hc,ow,sp,[nu,0,0]);
    for(let k=0;k<12;k++){const a0=Math.PI-k*Math.PI/12,a1=Math.PI-(k+1)*Math.PI/12;const r=ow/2,cv=va+r;const p0=[cv+r*Math.cos(a0),sp+r*Math.sin(a0)],p1=[cv+r*Math.cos(a1),sp+r*Math.sin(a1)];
      G.quad(M.gran,[u0,p0[1],p0[0]],[u1,p0[1],p0[0]],[u1,p1[1],p1[0]],[u0,p1[1],p1[0]],[0,0],[u1-u0,0],[u1-u0,0.9],[0,0.9],[0,-Math.sin((a0+a1)/2),-Math.cos((a0+a1)/2)])}
    // gallery loopholes and the open gate leaves folded back against the passage walls
    for(const [u,nu] of [[u0,-1],[u1,1]])for(const v of [v0+1.2,v1-1.2,(v0+v1)/2])G.decal(M.slit,u,v,[nu,0],0.42,1.1,F+5.3);
    G.box(M.wood,u0+0.25,u0+1.95,va+0.02,va+0.14,F,F+3.1);G.box(M.wood,u0+0.25,u0+1.95,vb-0.14,vb-0.02,F,F+3.1)}
  // ---------- earth-covered casemates: granite walls, grass on top with a low grass bank along the outer edge ----------
  const PA=rdRampA63(),PB=[[19,69],[42.5,69],[42.5,78],[19,78]],PC=[[11.4,19.7],[19,19.7],[19,78],[11.4,78]];
  G.prism(M.gran,M.grass,PA,Bf-0.3,F+T);G.prism(M.gran,M.grass,PB,Bf-0.3,F+T);G.prism(M.gran,M.grass,PC,F-7,F+T);
  // coping along the outer top edges and the grass bank behind it
  const bank=(pts,inward)=>{for(let i=0;i+1<pts.length;i++){const a=pts[i],b=pts[i+1];const du=b[0]-a[0],dv=b[1]-a[1],L=Math.hypot(du,dv)||1;
      const nu=dv/L*inward,nv=-du/L*inward;// points into the rampart
      const c0=[a[0]-nu*0.25,a[1]-nv*0.25],c1=[b[0]-nu*0.25,b[1]-nv*0.25];
      G.wall(M.cope,c0[0],c0[1],c1[0],c1[1],F+T-0.4,F+T+0.05,[-nu,-nv]);
      G.quad(M.cope,[c0[0],F+T+0.05,c0[1]],[c1[0],F+T+0.05,c1[1]],[b[0]+nu*0.6,F+T+0.05,b[1]+nv*0.6],[a[0]+nu*0.6,F+T+0.05,a[1]+nv*0.6],[0,0],[L,0],[L,0.85],[0,0.85],[0,1,0]);
      const p=(q,k,h)=>[q[0]+nu*k,h,q[1]+nv*k];G.quad(M.grass,p(a,0.6,F+T+0.05),p(b,0.6,F+T+0.05),p(b,2.0,F+T+0.95),p(a,2.0,F+T+0.95),[0,0],[L,0],[L,1.6],[0,1.6],[-nu,1.4,-nv]);
      G.quad(M.grass,p(a,2.0,F+T+0.95),p(b,2.0,F+T+0.95),p(b,4.2,F+T+0.01),p(a,4.2,F+T+0.01),[0,0],[L,0],[L,2.4],[0,2.4],[nu,2.4,nv])}};
  {const L=[[72,14],[72,70]];for(let k=1;k<8;k++){const a=k*Math.PI/16;L.push([64+8*Math.cos(a),70+8*Math.sin(a)])}L.push([64,78],[47.5,78]);bank(L,-1);bank([[42.5,78],[21,78]],-1);bank([[11.4,73],[11.4,19.7]],-1)}
  // casemate fronts towards the courtyard: arched doors and windows
  for(let v=17.5;v<67;v+=4.6)G.decal((Math.round(v)%3)?M.gwin:M.door,58,v,[-1,0],(Math.round(v)%3)?1.15:1.7,(Math.round(v)%3)?1.8:2.9,(Math.round(v)%3)?F+0.9:F-0.02);
  for(let u=22;u<57;u+=4.6){if(u>41&&u<49)continue;const d=(Math.round(u)%3)===0;G.decal(d?M.door:M.gwin,u,69,[0,-1],d?1.7:1.15,d?2.9:1.8,d?F-0.02:F+0.9)}
  for(const v of [22.5])G.decal(M.door,19,v,[1,0],1.7,2.9,F-0.02);
  // loopholes and gun embrasures in the outer walls
  for(let v=22;v<76;v+=4.2){G.decal(M.slit,11.4,v,[-1,0],0.42,1.3,F+2.2);if(gAt(10,v)<F-2)G.decal(M.slit,11.4,v,[-1,0],0.42,1.3,F-1.2)}
  for(let v=18;v<69;v+=4.2)G.decal(M.slit,72,v,[1,0],0.5,1.2,F+2.4);for(let u=22;u<64;u+=4.2){if(u>41&&u<49)continue;G.decal(M.slit,u,78,[0,1],0.5,1.2,F+2.4)}
  // ---------- gate tunnel through the south-east casemates, with arched portals ----------
  {const u0=42.5,u1=47.5,v0=69,v1=78,ow=4.2,sp=F+2.6,hc=F+4.8;G.box(M.gran,u0,u1,v0,v1,hc,F+T,M.grass);G.quad(M.gran,[u0,hc,v0],[u1,hc,v0],[u1,hc,v1],[u0,hc,v1],[u0,v0],[u1,v0],[u1,v1],[u0,v1],[0,-1,0]);
    for(const [v,nv] of [[v0-0.02,-1],[v1+0.02,1]])G.archFace(M.gran,(s,h)=>[u0+s,h,v],u1-u0,F-0.02,hc,ow,sp,[0,0,nv]);
    G.wall(M.gran,u1,v1,u0,v1,Bf-0.3,F-0.02,[0,1]);// under the bridge, down to the moat floor
    G.box(M.cope,u0-0.6,u1+0.6,v1,v1+0.25,hc+0.2,hc+0.6);
    G.box(M.wood,u0+0.12,u0+0.24,v1-2.1,v1-0.1,F,F+3.3);G.box(M.wood,u1-0.24,u1-0.12,v1-2.1,v1-0.1,F,F+3.3)}
  // ---------- south round tower (caponier) ----------
  {const cu=15.5,cv=80,r=5.2;G.cyl(M.gran,null,cu,cv,r,F-7,F+5.4,22);G.cyl(M.cope,M.cope,cu,cv,r+0.2,F+5.4,F+5.8,22);G.cone(M.roof,cu,cv,r+0.45,F+5.8,1.6,22);
    for(let k=0;k<9;k++){const a=Math.PI*(0.4+k*0.14);const nu=Math.cos(a),nv=Math.sin(a);G.decal(M.slit,cu+nu*r,cv+nv*r,[nu,nv],0.42,1.3,F+2.2,0.06)}}
  // ---------- the brick house along the south-west casemates (gable roof) ----------
  {const u0=19.2,u1=28.6,v0=26,v1=55,e=F+7.0;G.box(M.gran,u0,u1,v0,v1,F-0.5,F+1.2,null);G.box(M.brick,u0,u1,v0,v1,F+1.2,e,null);G.box(M.cope,u0-0.1,u1+0.1,v0-0.1,v1+0.1,F+1.1,F+1.3,null);
    G.gable(M.roof,M.brick,u0,u1,v0,v1,e,38,0.4);G.box(M.brick,22.5,23.3,33,34,e+2.6,e+4.6);G.box(M.brick,22.5,23.3,47,48,e+2.6,e+4.6);
    for(let v=28.2;v<54;v+=3.6){const mid=Math.abs(v-42.6)<1;if(mid)G.decal(M.door,u1,v,[1,0],1.6,2.7,F-0.02);else G.decal(M.win,u1,v,[1,0],2.0,1.8,F+0.9);G.decal(M.win,u1,v,[1,0],2.0,1.8,F+4.1)}
    for(const [v,nv] of [[v0,-1],[v1,1]]){for(const u of [21.8,26])G.decal(M.win,u,v,[0,nv],2.0,1.8,F+4.1);G.decal(M.win,23.9,v,[0,nv],1.6,1.5,F+7.6)}}
  // ---------- stairs up onto the ramparts ----------
  for(const s of ST63){const n=Math.round((s.h1-s.h0)/0.28);for(let i=0;i<n;i++){const a=s.v0+(s.v1-s.v0)*i/n,b=s.v0+(s.v1-s.v0)*(i+1)/n;G.box(M.cope,s.u0,s.u1,a,b+0.02,F-0.5,F+s.h0+(s.h1-s.h0)*(i+1)/n)}
    // a sloping granite balustrade along the open side
    {const a=s.side<0?s.u0-0.35:s.u1,b=a+0.35,t0=F+s.h0+0.9,t1=F+s.h1+0.9,Lv=s.v1-s.v0;for(const [u,nu] of [[a,-1],[b,1]])G.quad(M.cope,[u,F-0.5,s.v0],[u,F-0.5,s.v1],[u,t1,s.v1],[u,t0,s.v0],[0,0],[Lv,0],[Lv,t1-F],[0,t0-F],[nu,0,0]);
      G.quad(M.cope,[a,t0,s.v0],[b,t0,s.v0],[b,t1,s.v1],[a,t1,s.v1],[0,0],[0.35,0],[0.35,Lv],[0,Lv],[0,1,0]);G.quad(M.cope,[a,F-0.5,s.v0],[b,F-0.5,s.v0],[b,t0,s.v0],[a,t0,s.v0],[0,0],[0.35,0],[0.35,1],[0,1],[0,0,-1])}}
  // ---------- the moat: floor, water, rubble counterscarp, end walls, stairs down ----------
  {const n=Math.ceil(MO63.L/1.0);const S=[];for(let i=0;i<=n;i++)S.push(i/n*MO63.L);const hw=MO63.hw;
    for(let i=0;i<n;i++){const s0=S[i],s1=S[i+1];const a0=moatP63(s0,-hw-0.4),a1=moatP63(s1,-hw-0.4),b0=moatP63(s0,hw+0.05),b1=moatP63(s1,hw+0.05);
      G.quad(M.floor,[a0[0],Bf,a0[1]],[a1[0],Bf,a1[1]],[b1[0],Bf,b1[1]],[b0[0],Bf,b0[1]],[a0[0],a0[1]],[a1[0],a1[1]],[b1[0],b1[1]],[b0[0],b0[1]],[0,1,0]);
      G.quad(M.water,[a0[0],R.W,a0[1]],[a1[0],R.W,a1[1]],[b1[0],R.W,b1[1]],[b0[0],R.W,b0[1]],[a0[0],a0[1]],[a1[0],a1[1]],[b1[0],b1[1]],[b0[0],b0[1]],[0,1,0]);
      // counterscarp: from the floor to just above the drawn terrain
      const c0=moatP63(s0,hw),c1=moatP63(s1,hw);const t0=tmH(c0[0],c0[1])+0.15,t1=tmH(c1[0],c1[1])+0.15;const nn=moatN63((s0+s1)/2);
      G.quad(M.rub,[c0[0],Bf-0.2,c0[1]],[c1[0],Bf-0.2,c1[1]],[c1[0],t1,c1[1]],[c0[0],t0,c0[1]],[s0,Bf],[s1,Bf],[s1,t1],[s0,t0],[-nn[0],0,-nn[1]]);
      // capstones along the top of the counterscarp
      const o0=moatP63(s0,hw+0.7),o1=moatP63(s1,hw+0.7);G.quad(M.rub,[c0[0],t0,c0[1]],[c1[0],t1,c1[1]],[o1[0],t1-0.12,o1[1]],[o0[0],t0-0.12,o0[1]],[s0,0],[s1,0],[s1,0.7],[s0,0.7],[0,1,0])}
    // end walls
    for(const [s,dir] of [[0,1],[MO63.L,-1]]){const m=6;for(let k=0;k<m;k++){const p0=moatP63(s,-hw-0.4+(2*hw+0.45)*k/m),p1=moatP63(s,-hw-0.4+(2*hw+0.45)*(k+1)/m);const t0=tmH(p0[0],p0[1])+0.15,t1=tmH(p1[0],p1[1])+0.15;
      const tn=s===0?[0,1]:[1,0];G.quad(M.rub,[p0[0],Bf-0.2,p0[1]],[p1[0],Bf-0.2,p1[1]],[p1[0],t1,p1[1]],[p0[0],t0,p0[1]],[k,Bf],[k+1,Bf],[k+1,t1],[k,t0],[tn[0],0,tn[1]])}}
    // stone stairs down into the moat against the outer wall
    {const S2=MST63;const gt=tmH(S2.u1+0.6,S2.v0);S2.gTop=gAt(S2.u1+0.6,S2.v0);const n2=Math.max(4,Math.round((gt-Bf)/0.3));for(let i=0;i<n2;i++){const a=S2.v0+(S2.v1-S2.v0)*i/n2,b=S2.v0+(S2.v1-S2.v0)*(i+1)/n2;G.box(M.cope,S2.u0,S2.u1+0.1,a,b+0.02,Bf-0.2,lerp(gt,Bf,(i+0.5)/n2)+0.12)}}}
  // ---------- the wooden bridge over the moat ----------
  {const b=BR63,dk=F+0.06;G.box(M.wood,b.u0,b.u1,b.v0,b.v1,dk-0.22,dk);for(const u of [b.u0+0.5,b.u1-0.5])G.box(M.dark,u-0.18,u+0.18,b.v0,b.v1,dk-0.75,dk-0.22);
    G.box(M.gran,b.u0+0.2,b.u1-0.2,81.4,82.8,Bf-0.3,dk-0.75);
    for(const u of [b.u0+0.06,b.u1-0.06]){for(let v=b.v0+0.4;v<b.v1;v+=1.4)G.box(M.wood,u-0.07,u+0.07,v-0.07,v+0.07,dk,dk+1.05);G.box(M.wood,u-0.06,u+0.06,b.v0+0.3,b.v1-0.1,dk+0.98,dk+1.1);G.box(M.wood,u-0.04,u+0.04,b.v0+0.3,b.v1-0.1,dk+0.5,dk+0.58)}}
  // ---------- courtyard gravel ----------
  {const P=[[16.2,14],[58,14],[58,69],[19,69],[19,19.7],[16.2,19.7]];const idx=THREE.ShapeUtils.triangulateShape(P.map(q=>new THREE.Vector2(q[0],q[1])),[]);for(const f of idx){const q=f.map(i=>P[i]);G.tri(M.gravel,[q[0][0],F+0.03,q[0][1]],[q[1][0],F+0.03,q[1][1]],[q[2][0],F+0.03,q[2][1]],q[0],q[1],q[2],[0,1,0])}
    G.quad(M.gravel,[42.5,F+0.03,69],[47.5,F+0.03,69],[47.5,F+0.03,78],[42.5,F+0.03,78],[42.5,69],[47.5,69],[47.5,78],[42.5,78],[0,1,0]);G.quad(M.gravel,[11.4,F+0.03,va63()],[16.2,F+0.03,va63()],[16.2,F+0.03,va63()+3.4],[11.4,F+0.03,va63()+3.4],[11.4,0],[16.2,0],[16.2,3.4],[11.4,3.4],[0,1,0])}
  // ---------- information board by the west gate ----------
  {const su=5.2,sv=23.5,h0=gAt(su,sv);G.box(M.dark,su-0.65,su-0.55,sv-0.05,sv+0.05,h0-0.3,h0+1.9);G.box(M.dark,su+0.55,su+0.65,sv-0.05,sv+0.05,h0-0.3,h0+1.9);G.box(M.wood,su-0.75,su+0.75,sv-0.04,sv+0.04,h0+0.9,h0+1.85);
    G.decal(M.sign,su,sv+0.04,[0,1],1.4,0.86,h0+0.95,0.005);G.decal(M.sign,su,sv-0.04,[0,-1],1.4,0.86,h0+0.95,0.005);const p=rdW63(su,sv+1.6);R.sign={kind:'redutt63',name:'',x:p[0],y:p[1],r:2.6};POIS.push(R.sign)}
  // ---------- one mesh per material ----------
  const grp=new THREE.Group();for(const [m,A] of G.B){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(A.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(A.t,2));g.computeBoundingSphere();
    const mesh=new THREE.Mesh(g,m);const tr=m===M.water;mesh.castShadow=!tr&&m!==M.gravel&&m!==M.floor&&m.alphaTest===0;mesh.receiveShadow=true;if(tr)mesh.renderOrder=6;grp.add(mesh)}
  grp.add(rdRocks63());scene.add(grp);R.grp=grp;
  let tris=0;grp.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)tris+=o.geometry.attributes.position.count/3});console.log('REDUT63 built',grp.children.length,'meshes',Math.round(tris),'triangles')}
function va63(){return 14+((19.7-14)-3.4)/2}
// density of the stone fields: thick in the middle, thinning out towards the edges
function rdRockDens63(u,v){const q=moatQ63(u,v);let d=0;if(q[0]>-6&&q[0]<MO63.L+3&&q[1]>MO63.hw){const e=Math.min(q[1]-MO63.hw-0.6,MO63.hw+15-q[1],q[0]+6,MO63.L+3-q[0]);d=Math.max(d,sstep(0,4,e))}
  if(u>-12&&u<10&&v>26&&v<78)d=Math.max(d,sstep(0,4,Math.min(u+12,10-u,v-26,78-v)));if(v>86&&v<97&&u>-4&&u<40)d=Math.max(d,sstep(0,3,Math.min(v-86,97-v,u+4,40-u)));return 0.25+0.75*d}
function rdRockTex63(){const N=128,c=rdCv63(N,N),g=c.getContext('2d'),r=mulberry32(6311);g.fillStyle='#9a978f';g.fillRect(0,0,N,N);rdNoise63(g,N,N,46,r);
  for(let i=0;i<40;i++)rdBlob63(g,N,r()*N,r()*N,3+r()*12,`rgba(${r()<0.5?'60,66,48':'40,40,38'},${(0.12+r()*0.2).toFixed(3)})`);return rdTex63(c,null)}
// sharp blasted granite blocks of the stone fields (one instanced mesh)
function rdRocks63(){const r=mulberry32(6310);const base=new THREE.IcosahedronGeometry(1,0);const pa=base.attributes.position;for(let i=0;i<pa.count;i++){const k=0.7+r()*0.55;pa.setXYZ(i,pa.getX(i)*k,pa.getY(i)*k*0.62,pa.getZ(i)*k)}
  const geo=base.toNonIndexed();geo.computeVertexNormals();const P=[];let tries=0;
  while(P.length<1500&&tries<20000){tries++;const u=-14+r()*134,v=-14+r()*124;if(!rdRockField63(u,v))continue;if(r()>rdRockDens63(u,v))continue;const w=rdW63(u,v);if(pipF(RD63.poly,w[0],w[1])||polyDistF(RD63.poly,w[0],w[1])<1.2)continue;
    if(inMoat63(u,v,0.8))continue;if(u>40&&u<50&&v>84)continue;const nr=nearRoad(w[0],w[1],3.2,null);if(nr)continue;if(Math.hypot(u-5.2,v-23.5)<3)continue;P.push([w[0],w[1]])}
  const mat=new THREE.MeshStandardMaterial({map:rdRockTex63(),color:0xffffff,roughness:0.95,flatShading:true});ENV_MATS.push(mat);const im=new THREE.InstancedMesh(geo,mat,P.length);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),e=new THREE.Euler(),c=new THREE.Color();
  P.forEach(([x,y],i)=>{const sz=0.3+Math.pow(r(),1.8)*0.85;e.set((r()-0.5)*0.9,r()*TAU,(r()-0.5)*0.9);q.setFromEuler(e);s.set(sz*(0.8+r()*0.6),sz*(0.6+r()*0.5),sz*(0.8+r()*0.6));p.set(x,groundAt(x,y)-sz*0.18,y);m4.compose(p,q,s);im.setMatrixAt(i,m4);
    const g=0.36+r()*0.16;c.setRGB(g*1.03,g,g*0.93);if(r()<0.3)c.multiplyScalar(0.72);if(r()<0.15)c.setRGB(g*0.95,g*1.02,g*0.85);im.setColorAt(i,c)});
  im.castShadow=true;im.receiveShadow=true;RD63.rocks=im;return im}
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{buildRedutt63()}catch(e){console.error('redutt63',e)}return r}}
{const _pl=poiLabel;poiLabel=function(p){if(p.kind==='redutt63')return tr('Läs skylten','Read the sign');return _pl(p)}}
{const _ip=interactPOI;interactPOI=function(p){if(p.kind!=='redutt63')return _ip(p);
  toast('Rindö redutt',tr('Byggd 1858–1863 för att skydda Vaxholms norra inlopp, med kasern, kasematter under jordvallar, runda flankeringstorn och en vallgrav på landsidan. Avrustad på 1890-talet och sedan förråd. Grinden står öppen. Ingen är här.','Built 1858–1863 to guard the northern approach to Vaxholm: a barracks, casemates under earth banks, round flanking towers and a moat on the land side. Disarmed in the 1890s, then used as a store. The gate is open. Nobody is here.'),'#d8b14a');return true}}
