
// ================= ground painting =================
const PAL={
  forest:[[46,60,34],[66,84,42],[80,70,50]],nat:[[78,104,46],[112,122,64],[88,84,60]],grass:[[78,114,44],[98,126,54]],
  res:[[80,112,46],[100,124,56],[142,132,112]],farm:[[150,144,80],[120,128,62]],wet:[[76,86,54],[52,60,52]],sand:[[194,180,146]],
  scrub:[[78,92,46],[104,98,62]],paved:[[78,78,78],[104,102,98]],rock:[[116,113,108],[138,133,126],[86,84,80]],sea:[[124,116,94],[64,70,56]]};
function mix3(o,a,b,t){o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;o[2]=a[2]+(b[2]-a[2])*t;return o}
const _pc=[0,0,0],_pc2=[0,0,0];
let GCR=0;// the rock share of the last ground colour (v40 ground materials)
function groundColor(x,y,c,h,slope){const n1=nt(x*0.7,y*0.7),n2=nt(x*0.07+31,y*0.07+17),n3=nt(x*0.23+70,y*0.23+9);const o=_pc;
  if(c===C_WATER){mix3(o,PAL.sea[0],PAL.sea[1],sstep(-0.6,-2.5,h));const k=0.8+n1*0.3;o[0]*=k;o[1]*=k;o[2]*=k;return o}
  let rock=0;
  switch(c){
    case C_FOREST:mix3(o,PAL.forest[0],PAL.forest[1],sstep(0.45,0.8,n1)*0.8);if(n3<0.35)mix3(o,o,PAL.forest[2],0.5);rock=sstep(0.68,0.8,n2);break;
    case C_NAT:mix3(o,PAL.nat[0],PAL.nat[1],sstep(0.35,0.7,n3));if(n1<0.3)mix3(o,o,PAL.nat[2],0.6);rock=sstep(0.6,0.74,n2);break;
    case C_GRASS:mix3(o,PAL.grass[0],PAL.grass[1],n1);break;
    case C_RES:mix3(o,PAL.res[0],PAL.res[1],n1);if(n3>0.72)mix3(o,o,PAL.res[2],0.7);rock=sstep(0.78,0.86,n2)*0.8;break;
    case C_ROCK:mix3(o,PAL.rock[0],PAL.rock[1],sstep(0.5,0.8,n1));if(n3<0.3)mix3(o,o,PAL.rock[2],0.6);rock=1-0.45*sstep(0.6,0.78,n3);break;
    case C_FARM:mix3(o,PAL.farm[0],PAL.farm[1],0.5+0.5*Math.sin(x*1.6+n2*6));break;
    case C_WET:mix3(o,PAL.wet[0],PAL.wet[1],sstep(0.6,0.75,n1));break;
    case C_SAND:o[0]=PAL.sand[0][0];o[1]=PAL.sand[0][1];o[2]=PAL.sand[0][2];break;
    case C_SCRUB:mix3(o,PAL.scrub[0],PAL.scrub[1],n1);rock=sstep(0.66,0.78,n2)*0.7;break;
    case C_PAVED:mix3(o,PAL.paved[0],PAL.paved[1],sstep(0.4,0.6,n2));break;
    default:mix3(o,PAL.nat[0],PAL.nat[1],n1)}
  if(c!==C_PAVED&&c!==C_SAND&&c!==C_FARM){rock=Math.max(rock,sstep(0.45,0.8,slope));
    // archipelago shore: bare granite slabs with the dark lichen band at the waterline
    // band width follows the shore type: wide bare rock on wild shores, a thin stony edge below lawns, almost none in reed bays
    {const sd=shoreD(x,y);if(sd<12){const nat=c===C_FOREST||c===C_NAT||c===C_ROCK||c===C_SCRUB,town=c===C_RES||c===C_GRASS;const nb=nt(x*0.045+11,y*0.045+3);
      const wb=nat?2+7*nb:town?0.6+3.4*sstep(0.4,0.85,nb):c===C_WET?0.4:1.6;rock=Math.max(rock,sstep(wb+1.4,wb-0.5,sd)*(town?0.9:0.97));
      if(h<1.4)rock=Math.max(rock,sstep(1.4,0.7,h)*(town?0.6:0.95))}}
    if(rock>0){mix3(_pc2,PAL.rock[0],PAL.rock[1],sstep(0.45,0.75,n1));if(n3<0.32)mix3(_pc2,_pc2,PAL.rock[2],0.55);
      // crust lichen: grey-black patches, orange flecks just above the waterline
      const n4=nt(x*1.7+5,y*1.7+9);if(n4>0.72)mix3(_pc2,_pc2,[74,72,66],0.5);if(h<1.2&&n4<0.12)mix3(_pc2,_pc2,[176,124,58],0.45);
      mix3(o,o,_pc2,rock)}
    if(h<0.62&&h>-0.2){const k=sstep(0.62,0.4,h)*0.75;mix3(o,o,[44,42,36],k)}}
  const k=0.88+n1*0.2;o[0]*=k;o[1]*=k;o[2]*=k;GCR=rock;return o}

const RSTY={secondary:{c:'#4a4a48',sh:'#7a7462',cl:1,el:1},secondary_link:{c:'#4a4a48',sh:'#7a7462'},tertiary:{c:'#4d4d4a',sh:'#7a7462',cl:1},unclassified:{c:'#515150',sh:'#7a7462'},
  residential:{c:'#545452',sh:'#7e7866'},living_street:{c:'#58575a',sh:'#7e7866'},road:{c:'#545452',sh:'#7e7866'},rest_area:{c:'#696965'},service:{c:'#5a5a57',g:'#9a8e70'},
  track:{c:'#8a7c62',g:'#8a7c62',rut:1},pedestrian:{c:'#7c7770'},footway:{c:'#62615e',g:'#978a6c'},cycleway:{c:'#6b6b67',g:'#978a6c'},path:{c:'rgba(118,102,78,0.85)'},bridleway:{c:'rgba(118,102,78,0.85)'},steps:{c:'#8f8b84'},platform:{c:'#85837e'}};
function strokePoly(g,p,ox,oy,sc,off){g.beginPath();const n=p.length>>1;for(let k=0;k<n;k++){let x=p[2*k],y=p[2*k+1];if(off){const a=k>0?k-1:0,b=k<n-1?k+1:n-1;const dx=p[2*b]-p[2*a],dy=p[2*b+1]-p[2*a+1],l=Math.hypot(dx,dy)||1;x+=-dy/l*off;y+=dx/l*off}const X=(x-ox)*sc,Y=(y-oy)*sc;k?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}
function roadsIn(x0,y0,x1,y1){const set=new Set();for(let i=Math.floor(x0/RG);i<=Math.floor(x1/RG);i++)for(let j=Math.floor(y0/RG);j<=Math.floor(y1/RG);j++){const a=rGrid.get(gk(i,j));if(a)for(const v of a)set.add(v>>12)}return [...set].map(i=>ROADS[i]).sort((a,b)=>a.rank-b.rank)}
function bldIn(x0,y0,x1,y1){const set=new Set();for(let i=Math.floor(x0/BG);i<=Math.floor(x1/BG);i++)for(let j=Math.floor(y0/BG);j<=Math.floor(y1/BG);j++){const a=bGrid.get(gk(i,j));if(a)for(const v of a)set.add(v)}return [...set].map(i=>BLD[i])}
function paintRoads(g,ox,oy,sc,list){g.lineCap='round';g.lineJoin='round';
  for(const pass of [0,1,2])for(const rd of list){if(rd.tunnel||rd.bridge)continue;const st=RSTY[rd.type]||RSTY.path;const paved=rd.paved;
    if(pass===0){if(st.sh&&paved){g.strokeStyle=st.sh;g.lineWidth=(rd.w+1.4)*sc;strokePoly(g,rd.pts,ox,oy,sc);g.strokeStyle='rgba(40,38,34,0.55)';g.lineWidth=(rd.w+0.35)*sc;strokePoly(g,rd.pts,ox,oy,sc)}else if(!paved&&rd.drive){g.strokeStyle='rgba(70,62,46,0.5)';g.lineWidth=(rd.w+0.8)*sc;strokePoly(g,rd.pts,ox,oy,sc)}}
    else if(pass===1){g.strokeStyle=paved?st.c:(st.g||st.c);g.lineWidth=Math.max(1,rd.w*sc);strokePoly(g,rd.pts,ox,oy,sc);
      if(!paved&&(st.rut||rd.type==='service'||rd.type==='residential')&&sc>1){g.strokeStyle='rgba(96,84,64,0.55)';g.lineWidth=0.45*sc;strokePoly(g,rd.pts,ox,oy,sc,0.75);strokePoly(g,rd.pts,ox,oy,sc,-0.75);if(st.rut){g.strokeStyle='rgba(92,104,56,0.7)';g.lineWidth=0.5*sc;strokePoly(g,rd.pts,ox,oy,sc)}}}
    else if(sc>1&&paved){if(st.cl&&rd.w>=5.5){g.strokeStyle='rgba(230,228,215,0.85)';g.lineWidth=0.13*sc;g.setLineDash([3*sc,9*sc]);strokePoly(g,rd.pts,ox,oy,sc);g.setLineDash([])}
      if(st.el&&rd.w>=6.5){g.strokeStyle='rgba(225,222,210,0.75)';g.lineWidth=0.11*sc;strokePoly(g,rd.pts,ox,oy,sc,rd.hw-0.35);strokePoly(g,rd.pts,ox,oy,sc,-(rd.hw-0.35))}}}}

// ================= near terrain chunks =================
const TS=160,TN=51,TV=TS/(TN-1),TPX=512;
const terrIndex=(()=>{const a=[];for(let j=0;j<TN-1;j++)for(let i=0;i<TN-1;i++){const k=j*TN+i;a.push(k,k+TN,k+1,k+1,k+TN,k+TN+1)}return new THREE.Uint16BufferAttribute(a,1)})();
const detailTex=(()=>{const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');const img=g.createImageData(N,N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const h=(i,j)=>NT[(((j*3)&255)*256)+((i*3)&255)]*0.6+NT[(((j*7+13)&255)*256)+((i*7+5)&255)]*0.4;const hx=h(x+1,y)-h(x-1,y),hy=h(x,y+1)-h(x,y-1);let nx=-hx*5,ny=-hy*5,nz=1;const l=Math.hypot(nx,ny,nz);const k=4*(y*N+x);img.data[k]=(nx/l*.5+.5)*255;img.data[k+1]=(ny/l*.5+.5)*255;img.data[k+2]=(nz/l*.5+.5)*255;img.data[k+3]=255}
  g.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.NoColorSpace;t.repeat.set(TS/6,TS/6);return t})();
const chunks=new Map();let chunkMask=null,chunkMaskTex=null,CMW=0,CMH=0;
function chunkKey(i,j){return i*1000+j}
function buildChunk(ci,cj){const x0=ci*TS,y0=cj*TS;const res={ci,cj,grp:new THREE.Group(),disp:[]};
  // heights
  const pos=new Float32Array(TN*TN*3),nor=new Float32Array(TN*TN*3),uv=new Float32Array(TN*TN*2);let maxH=-99;
  const H=new Float32Array((TN+2)*(TN+2));for(let j=-1;j<=TN;j++)for(let i=-1;i<=TN;i++){H[(j+1)*(TN+2)+i+1]=inReg(x0+i*TV,y0+j*TV)?groundAt(x0+i*TV,y0+j*TV):-7}
  for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const k=j*TN+i,h=H[(j+1)*(TN+2)+i+1];maxH=Math.max(maxH,h);pos[3*k]=x0+i*TV;pos[3*k+1]=h;pos[3*k+2]=y0+j*TV;
    const hx=H[(j+1)*(TN+2)+i+2]-H[(j+1)*(TN+2)+i],hy=H[(j+2)*(TN+2)+i+1]-H[j*(TN+2)+i+1];const nx=-hx/(2*TV),nz=-hy/(2*TV),l=Math.hypot(nx,1,nz);nor[3*k]=nx/l;nor[3*k+1]=1/l;nor[3*k+2]=nz/l;uv[2*k]=i/(TN-1);uv[2*k+1]=1-j/(TN-1)}
  res.trees=placeTrees(ci,cj);
  if(maxH>-2.8){
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.setIndex(terrIndex);geo.computeBoundingSphere();
    const tex=paintChunk(x0,y0,res.trees);const mat=new THREE.MeshStandardMaterial({map:tex,roughness:0.95,metalness:0,normalMap:detailTex,normalScale:new THREE.Vector2(0.6,0.6)});mat.userData.envK=0.6;ENV_MATS.push(mat);mat.envMapIntensity=0.6;
    const m=new THREE.Mesh(geo,mat);m.receiveShadow=true;m.castShadow=true;res.grp.add(m);res.disp.push(geo,tex,mat);res.mat=mat}
  addTreeMeshes(res);
  scene.add(res.grp);return res}
// v43: the painting is split in rows and a finish, so a chunk can be painted a few rows per frame (CPX is the texture size)
let CPX=TPX;
function paintChunk(x0,y0,trees){const N=CPX;const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');const img=g.createImageData(N,N);paintRows(img.data,N,x0,y0,0,N);return paintDeco(c,g,img,x0,y0,trees)}
function paintRows(D,N,x0,y0,r0,r1){const inv=TS/N;
  for(let py=r0;py<r1;py++){const y=y0+(py+0.5)*inv;for(let px=0;px<N;px++){const x=x0+(px+0.5)*inv;
    const jx=x+(nt(x*0.33,y*0.33)-0.5)*7,jy=y+(nt(x*0.33+50,y*0.33+50)-0.5)*7;const cl=covAt(jx,jy);const h=groundAt(x,y);
    let slope=0;if((px&3)===0||true){const hx=groundAt(x+1.5,y)-groundAt(x-1.5,y),hy=groundAt(x,y+1.5)-groundAt(x,y-1.5);slope=Math.hypot(hx,hy)/3}
    const col=groundColor(x,y,cl,h,slope);const k=4*(py*N+px);D[k]=col[0];D[k+1]=col[1];D[k+2]=col[2];D[k+3]=255}}}
function paintDeco(c,g,img,x0,y0,trees){const sc=c.width/TS;
  g.putImageData(img,0,0);
  // soft shade under trees
  for(const t of trees){if(t.sp>=5)continue;const X=(t.x-x0)*sc,Y=(t.y-y0)*sc,r=t.r*sc;const gr=g.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'rgba(20,24,12,0.42)');gr.addColorStop(1,'rgba(20,24,12,0)');g.fillStyle=gr;g.fillRect(X-r,Y-r,2*r,2*r)}
  paintRoads(g,x0,y0,sc,roadsIn(x0-10,y0-10,x0+TS+10,y0+TS+10));
  // contact shade round buildings
  g.lineJoin='round';for(const b of bldIn(x0-20,y0-20,x0+TS+20,y0+TS+20)){g.beginPath();for(let k=0;k<b.n;k++){const X=(b.pts[2*k]-x0)*sc,Y=(b.pts[2*k+1]-y0)*sc;k?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath();g.fillStyle='rgba(40,38,32,0.9)';g.fill();g.strokeStyle='rgba(30,28,22,0.28)';g.lineWidth=2.4*sc;g.stroke()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
function dropChunk(k){const c=chunks.get(k);if(!c)return;scene.remove(c.grp);for(const d of c.disp)d.dispose();if(c.mat){const i=ENV_MATS.indexOf(c.mat);if(i>=0)ENV_MATS.splice(i,1)}chunks.delete(k);setMask(c.ci,c.cj,0)}
function setMask(ci,cj,v){const i=ci-Math.floor(REG.x0/TS),j=cj-Math.floor(REG.y0/TS);if(i<0||j<0||i>=CMW||j>=CMH)return;chunkMask[j*CMW+i]=v?255:0;chunkMaskTex.needsUpdate=true}
const NEAR_R=560,DROP_R=720;
function updateChunks(px,py,budgetMs,force){const t0=performance.now();const want=[];
  const i0=Math.floor((px-NEAR_R)/TS),i1=Math.floor((px+NEAR_R)/TS),j0=Math.floor((py-NEAR_R)/TS),j1=Math.floor((py+NEAR_R)/TS);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const cx=(i+0.5)*TS,cy=(j+0.5)*TS;const d=Math.hypot(cx-px,cy-py);if(d>NEAR_R+TS*0.5)continue;if((i+1)*TS<REG.x0||i*TS>REG.x1||(j+1)*TS<REG.y0||j*TS>REG.y1)continue;const k=chunkKey(i,j);if(!chunks.has(k))want.push([d,i,j,k])}
  want.sort((a,b)=>a[0]-b[0]);let built=0;
  for(const w of want){if(!force&&performance.now()-t0>budgetMs&&built>0)break;chunks.set(w[3],buildChunk(w[1],w[2]));setMask(w[1],w[2],1);built++}
  for(const [k,c] of chunks){const cx=(c.ci+0.5)*TS,cy=(c.cj+0.5)*TS;if(Math.hypot(cx-px,cy-py)>DROP_R)dropChunk(k)}
  return want.length-built}

// ================= far terrain (whole archipelago, 20 m grid) =================
let farGrp=null,farMat=null;
const FARS=20;
function buildFar(){farGrp=new THREE.Group();const FX=Math.floor((REG.x1-REG.x0)/FARS)+1,FY=Math.floor((REG.y1-REG.y0)/FARS)+1;
  const H=new Float32Array(FX*FY),CAN=new Float32Array(FX*FY);
  for(let j=0;j<FY;j++)for(let i=0;i<FX;i++){const x=REG.x0+i*FARS,y=REG.y0+j*FARS;const h=groundAt(x,y);let f=0;
    if(h>0.6){let s=0,cnt=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const c=covAt(x+a*4,y+b*4);s+=c===C_FOREST?1:c===C_NAT?0.4:c===C_SCRUB?0.35:c===C_RES?0.25:c===C_WET?0.25:0;cnt++}f=s/cnt;if(bmaskAt(x,y))f*=0.3}
    CAN[j*FX+i]=f;H[j*FX+i]=(h>0.15?Math.max(h-0.6,0.15):h-0.6)+f*12*sstep(0.6,3,h)}
  // texture: 10 m per pixel
  const TW=Math.floor((REG.x1-REG.x0)/10),TH=Math.floor((REG.y1-REG.y0)/10);const c=document.createElement('canvas');c.width=TW;c.height=TH;const g=c.getContext('2d');const img=g.createImageData(TW,TH),D=img.data;
  for(let py=0;py<TH;py++)for(let px=0;px<TW;px++){const x=REG.x0+(px+0.5)*10,y=REG.y0+(py+0.5)*10;const cl=covAt(x,y);const h=groundAt(x,y);let col;
    if(cl===C_FOREST)col=mix3([0,0,0],[38,52,32],[54,66,38],nt(x*0.05,y*0.05));else if(cl===C_NAT)col=mix3([0,0,0],[64,78,44],[100,104,70],nt(x*0.05,y*0.05));else col=groundColor(x,y,cl,h,0).slice();
    if(cl!==C_WATER){const sd=shoreD(x,y);if(sd<9)mix3(col,col,[124,120,114],sstep(9,2,sd)*(cl===C_PAVED?0.25:cl===C_RES||cl===C_GRASS?0.45:0.75))}
    const k=4*(py*TW+px);D[k]=col[0];D[k+1]=col[1];D[k+2]=col[2];D[k+3]=255}
  g.putImageData(img,0,0);g.lineCap='round';
  for(const rd of ROADS){if(!rd.drive||rd.tunnel)continue;g.strokeStyle=rd.paved?'#57575a':'#8a7c62';g.lineWidth=Math.max(0.6,rd.w/10);strokePoly(g,rd.pts,REG.x0,REG.y0,0.1)}
  for(const b of BLD){g.beginPath();for(let k=0;k<b.n;k++){const X=(b.pts[2*k]-REG.x0)/10,Y=(b.pts[2*k+1]-REG.y0)/10;k?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath();g.fillStyle=['#3c3c40','#7a3426','#5a5a5c','#8a3a2c'][b.seed%4];g.fill()}
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=ANISO;
  CMW=Math.ceil((REG.x1-REG.x0)/TS)+2;CMH=Math.ceil((REG.y1-REG.y0)/TS)+2;chunkMask=new Uint8Array(CMW*CMH);chunkMaskTex=new THREE.DataTexture(chunkMask,CMW,CMH,THREE.RedFormat,THREE.UnsignedByteType);chunkMaskTex.needsUpdate=true;
  const mx0=Math.floor(REG.x0/TS)*TS,my0=Math.floor(REG.y0/TS)*TS;
  farMat=new THREE.MeshStandardMaterial({map:tex,roughness:1,metalness:0});farMat.envMapIntensity=0.5;farMat.userData.envK=0.5;ENV_MATS.push(farMat);
  farMat.onBeforeCompile=sh=>{sh.uniforms.tMask={value:chunkMaskTex};sh.uniforms.uMask={value:new THREE.Vector4(mx0,my0,CMW*TS,CMH*TS)};
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFW;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvFW=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vFW;uniform sampler2D tMask;uniform vec4 uMask;').replace('void main() {','void main() {\nvec2 mu=(vFW.xz-uMask.xy)/uMask.zw;if(texture2D(tMask,mu).r>0.5)discard;')};
  chunkMaskTex.magFilter=chunkMaskTex.minFilter=THREE.NearestFilter;
  const T=48;for(let tj=0;tj<FY-1;tj+=T)for(let ti=0;ti<FX-1;ti+=T){const nx=Math.min(T,FX-1-ti)+1,ny=Math.min(T,FY-1-tj)+1;const pos=new Float32Array(nx*ny*3),uv=new Float32Array(nx*ny*2),nor=new Float32Array(nx*ny*3);let any=false;
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const gi=ti+i,gj=tj+j,k=j*nx+i,h=H[gj*FX+gi];if(h>-0.5)any=true;pos[3*k]=REG.x0+gi*FARS;pos[3*k+1]=h;pos[3*k+2]=REG.y0+gj*FARS;uv[2*k]=(gi*FARS)/(TW*10);uv[2*k+1]=1-(gj*FARS)/(TH*10);
      const hx=H[gj*FX+Math.min(FX-1,gi+1)]-H[gj*FX+Math.max(0,gi-1)],hy=H[Math.min(FY-1,gj+1)*FX+gi]-H[Math.max(0,gj-1)*FX+gi];const a=-hx/(2*FARS),b=-hy/(2*FARS),l=Math.hypot(a,1,b);nor[3*k]=a/l;nor[3*k+1]=1/l;nor[3*k+2]=b/l}
    if(!any)continue;const idx=[];for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const k=j*nx+i;idx.push(k,k+nx,k+1,k+1,k+nx,k+nx+1)}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.setIndex(idx);geo.computeBoundingSphere();
    const m=new THREE.Mesh(geo,farMat);m.receiveShadow=false;farGrp.add(m)}
  tex.flipY=true;scene.add(farGrp);MAPBASE=c}
let MAPBASE=null;
