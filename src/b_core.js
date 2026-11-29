// ================= utilities =================
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const TAU=Math.PI*2;
function angDiff(a,b){let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d}
function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash2(x,y,s){let h=(s|0)^Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967296}
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hash2(xi,yi,s),b=hash2(xi+1,yi,s),c=hash2(xi,yi+1,s),d=hash2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,s){return (vnoise(x,y,s)*0.5+vnoise(x*2.03,y*2.03,s+101)*0.25+vnoise(x*4.1,y*4.1,s+202)*0.125+vnoise(x*8.2,y*8.2,s+303)*0.0625)/0.9375}
function pick(arr,r){return arr[Math.floor(r()*arr.length)]}
// fast tileable noise table (256x256), sampled with wrap
const NT=(()=>{const N=256,a=new Float32Array(N*N);const per=(x,y,p,s)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const h=(i,j)=>hash2(((i%p)+p)%p,((j%p)+p)%p,s);const A=h(xi,yi),B=h(xi+1,yi),C=h(xi,yi+1),D=h(xi+1,yi+1);return A+(B-A)*u+(C-A)*v+(A-B-C+D)*u*v};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0,amp=0.5,f=8;for(let o=0;o<5;o++){v+=per(x*f/N,y*f/N,f,7+o)*amp;amp*=0.5;f*=2}a[y*N+x]=v/0.97}return a})();
function nt(x,y){x=x-Math.floor(x/256)*256;y=y-Math.floor(y/256)*256;const xi=x|0,yi=y|0,xf=x-xi,yf=y-yi,x1=(xi+1)&255,y1=(yi+1)&255;const a=NT[yi*256+xi],b=NT[yi*256+x1],c=NT[y1*256+xi],d=NT[y1*256+x1];return a+(b-a)*xf+(c-a)*yf+(a-b-c+d)*xf*yf}

// ================= language =================
let LANG='sv';try{const l=localStorage.getItem('svea-lang');if(l==='en'||l==='sv')LANG=l}catch(e){}
const tr=(sv,en)=>LANG==='en'?en:sv;
const tx=a=>Array.isArray(a)?(LANG==='en'?a[1]:a[0]):a;
function applyLang(){
  document.documentElement.lang=LANG;
  document.querySelectorAll('[data-sv]').forEach(el=>{el.textContent=el.dataset[LANG]});
  $('#langbtn').textContent=LANG==='sv'?'EN':'SV';
  $('#lang-sv').classList.toggle('on',LANG==='sv');$('#lang-en').classList.toggle('on',LANG==='en');
  $('#start-date').textContent=dateStr();
  $('#gfxbtn').textContent=GFX.high?tr('Grafik: hög','Graphics: high'):tr('Grafik: låg','Graphics: low');
  if(S.playing){setRadioText();updateHUD()}
  updateLoadMsg();
}
function setLang(l){LANG=l;try{localStorage.setItem('svea-lang',l)}catch(e){}applyLang()}

// ================= world data =================
// Units are metres. x = east, y = south (three.js: X = x, Z = y, Y = up). Origin: Vaxholm harbour.
let REG,STR,CW,CHH,COV,EW,EH,ELV,HG,RDIST,BMASK,SHD;
const CS=5; // cover / height grid cell size (m)
const C_WATER=0,C_FOREST=1,C_GRASS=2,C_RES=3,C_ROCK=4,C_FARM=5,C_WET=6,C_SAND=7,C_SCRUB=8,C_PAVED=9,C_NAT=10;
let BLD=[],ROADS=[],PIERS=[],BRIDGES=[],FERRYL=[],SHOPS=[],FUELS=[],BUSSTOPS=[],PLACES=[],TERMS=[],CHURCH=[];
// Jonas's place on Skarpö, traced by eye from Google Earth's 3D view (used only as a visual reference, never as map data).
// Each house is drawn in its own frame: centre x,y, a = direction of the local +x axis, parts = rectangles [u0,v0,u1,v1] in metres.
const JPB={
  h10:{x:1198.3,y:-735.6,a:-0.314,parts:[[-5.4,-5.8,5.4,5.4],[-8.6,-2.6,-5.4,2.7],[-10.7,-2.1,-8.6,2.2],[5.4,-4.6,7.7,4.8],[-1.5,5.4,1.9,7.0]]},// main house, west wing, round bay, east wing, glazed front bay
  gar:{x:1214.3,y:-731.2,a:-0.524,parts:[[-3.15,-2.9,3.15,2.9]]},// white garage, door towards the drive
  hc:{x:1216.8,y:-720.1,a:-0.489,parts:[[-3.1,-5.2,3.1,5.2]]}};// ochre house with the brown gambrel roof
// Jonas's jetty: stem start S0, direction f (south-south-east), r = to the right when walking out, S1 = far end of the stem
const JPIER=(()=>{const f=[0.5,0.866],r=[-0.866,0.5],S0=[1234.8,-671],L=36;return {f,r,S0,S1:[S0[0]+f[0]*L,S0[1]+f[1]*L]}})();
// buildings the map data had in the wrong place or missing: remove these centroids, add these rectangles
// town blocks the map data drew as one long footprint, cut into the separate houses they really are (Street View used only as a visual reference).
// a..b is the long axis of the block; cuts are distances along it; each part gets its own wall/roof colour, height and roof.
const BSPLIT=[
  // Hamngatan, south-west side: a pale yellow plaster house, a grey-brown stucco one, then the long buff brick block with the red tile roof
  {x:76,y:14,a:[29.5,-28.4],b:[113.6,21.9],cuts:[10,27],parts:[{wall:'pyellow',roofc:'tile',kind:'apt',wallH:8.75,pitch:30,roof:'hip'},{wall:'stucco',roofc:'tile',kind:'apt',wallH:8.75,pitch:28,roof:'hip'},{wall:'buff',roofc:'tile',kind:'apt',wallH:8.75,pitch:27,roof:'hip'}]},
  // Hamngatan, north-east side: red brick with navy balconies, white plaster, red brick again, white plaster at the hotel end
  {x:157,y:25,a:[133.1,3.3],b:[185.5,35.7],cuts:[10,24,46],parts:[{wall:'redbrick',roofc:'black',kind:'apt',wallH:11.6,pitch:14},{wall:'white',roofc:'black',kind:'apt',wallH:8.75,pitch:12},{wall:'redbrick',roofc:'black',kind:'apt',wallH:11.6,pitch:14},{wall:'white',roofc:'black',kind:'apt',wallH:8.75,pitch:12}]},
  // the north end of Hamngatan towards Trädgårdsgatan: a row of pale yellow, ochre and cream plaster houses, three storeys
  {x:-76,y:-78,a:[-88,-97],b:[-10,-47],cuts:[18,36,54,72],parts:[{wall:'ochre',roofc:'black',kind:'apt',wallH:8.75,pitch:30},{wall:'cream',roofc:'redm',kind:'apt',wallH:8.75,pitch:30},{wall:'pyellow',roofc:'black',kind:'apt',wallH:8.75,pitch:30},{wall:'salmon',roofc:'black',kind:'apt',wallH:8.75,pitch:30},{wall:'pyellow',roofc:'dgrey',kind:'apt',wallH:8.75,pitch:30}]}];
// cut a polygon with the half-plane u·p <= d (keep) or >= d
function clipHalf(P,ux,uy,d,less){const out=[];const n=P.length>>1;for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P[2*i],ay=P[2*i+1],bx=P[2*j],by=P[2*j+1];const da=(ax*ux+ay*uy-d)*(less?1:-1),db=(bx*ux+by*uy-d)*(less?1:-1);
  if(da<=0)out.push(ax,ay);if((da<0&&db>0)||(da>0&&db<0)){const t=da/(da-db);out.push(ax+(bx-ax)*t,ay+(by-ay)*t)}}return out}
function splitBld(bd,sp){const L=Math.hypot(sp.b[0]-sp.a[0],sp.b[1]-sp.a[1]),ux=(sp.b[0]-sp.a[0])/L,uy=(sp.b[1]-sp.a[1])/L;const d0=sp.a[0]*ux+sp.a[1]*uy;const edges=[-1e9,...sp.cuts.map(c=>d0+c),1e9];
  for(let k=0;k+1<edges.length;k++){let P=Array.from(bd.pts);P=clipHalf(P,ux,uy,edges[k],false);P=clipHalf(P,ux,uy,edges[k+1],true);
    // drop repeated points
    const Q=[];for(let i=0;i<P.length;i+=2){const m=Q.length;if(m&&Math.hypot(Q[m-2]-P[i],Q[m-1]-P[i+1])<0.05)continue;Q.push(P[i],P[i+1])}if(Q.length>4&&Math.hypot(Q[0]-Q[Q.length-2],Q[1]-Q[Q.length-1])<0.05){Q.pop();Q.pop()}
    const n=Q.length>>1;if(n<3)continue;let A=0;for(let i=0;i<n;i++){const j=(i+1)%n;A+=Q[2*i]*Q[2*j+1]-Q[2*j]*Q[2*i+1]}A/=2;if(A<6)continue;
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,cx=0,cy=0;for(let i=0;i<n;i++){const x=Q[2*i],y=Q[2*i+1];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);cx+=x;cy+=y}cx/=n;cy/=n;
    const nb=Object.assign({},bd,{i:BLD.length,pts:new Float32Array(Q),n,area:A,cx,cy,x0,y0,x1,y1,levels:0,height:0,roof:'',seed:hashStr(cx.toFixed(1)+','+cy.toFixed(1)),ov:sp.parts[Math.min(k,sp.parts.length-1)],part:k});
    BLD.push(nb);gridAdd(bGrid,BG,x0,y0,x1,y1,nb.i)}}
const BFIX={del:[[1200,-734],[1213,-732],[1218,-720],[1189,-677],[1260,-716],[1233,-810.5],[1273.7,-816.5],[1258.6,-773.2]],
  add:[{x:1178.3,y:-698.8,a:0.454,r:[-5.6,-4.4,5.6,4.4],ov:{wall:'white',roofc:'tile',roof:'hip',kind:'house',wallH:5.6,pitch:30}},
    {x:1180.2,y:-712.5,a:-0.09,r:[-2.3,-2.3,2.3,2.3],ov:{wall:'falu',roofc:'tile',kind:'shed',wallH:2.4,pitch:26}},
    {x:1261.3,y:-699,a:-0.44,r:[-2.4,-3.1,2.4,3.1],ov:{wall:'white',roofc:'black',kind:'house',wallH:2.9,pitch:28}},
    {x:1252.3,y:-745.3,a:1.34,r:[-3.6,-2.2,3.6,2.2],ov:{wall:'white',roofc:'dgrey',kind:'house',wallH:2.8,pitch:26}},
    // Skarpö south shore around 1248,-796 (traced from the aerial view, 2026-11-29)
    // villa nr 1: falu red, cross gables and an octagonal tower (square here)
    {x:1231.5,y:-814.3,a:-0.15,r:[-2.6,-3.0,2.6,3.0],ov:{wall:'falu',roofc:'tile',kind:'house',g:'A',wallH:5.6,pitch:42}},
    {x:1228.0,y:-811.0,a:-0.15,r:[-2.7,-3.8,2.7,3.8],ov:{wall:'falu',roofc:'tile',kind:'house',g:'A',wallH:5.6,pitch:42,noChim:1}},
    {x:1231.0,y:-805.6,a:-0.15,r:[-3.8,-2.0,3.8,2.0],ov:{wall:'falu',roofc:'tile',kind:'house',g:'A',wallH:5.6,pitch:40,noChim:1}},
    {x:1237.5,y:-809.4,a:-0.15,r:[-1.7,-3.0,1.7,3.0],ov:{wall:'falu',roofc:'tile',kind:'house',g:'A',wallH:5.6,pitch:45,noChim:1}},
    {x:1236.3,y:-805.0,a:-0.15,r:[-1.8,-2.3,1.8,2.3],ov:{wall:'falu',roofc:'tile',kind:'house',g:'A',wallH:5.6,pitch:42,noChim:1}},
    {x:1232.5,y:-809.5,a:-0.15,r:[-3.0,-2.5,3.0,2.5],ov:{wall:'falu',roofc:'tile',kind:'house',g:'A',wallH:5.6,pitch:35,roof:'hip',noChim:1}},
    {x:1233.0,y:-811.0,a:-0.15,r:[-1.9,-1.9,1.9,1.9],ov:{wall:'falu',roofc:'tile',kind:'house',g:'A',wallH:8.6,pitch:55,roof:'hip',noChim:1}},
    {x:1224.6,y:-809.5,a:-0.15,r:[-0.9,-2.25,0.9,2.25],ov:{wall:'white',roofc:'tile',kind:'house',g:'A',wallH:2.8,pitch:15,noChim:1}},
    // the missing falu red house with a white porch
    {x:1250.2,y:-806.9,a:1.143,r:[-3.6,-2.3,3.0,2.3],ov:{wall:'falu',roofc:'brown',kind:'house',g:'B',wallH:3.6,pitch:42}},
    {x:1250.2,y:-806.9,a:1.143,r:[3.0,-1.7,4.7,1.7],ov:{wall:'white',roofc:'brown',kind:'house',g:'B',wallH:2.6,pitch:20,noChim:1}},
    // long low modern house
    {x:1272.96,y:-813.7,a:0.610,r:[-8.0,-5.3,8.0,5.3],ov:{wall:'falu',roofc:'black',kind:'house',wallH:3.0,pitch:20,noChim:1}},
    // nr 3A: pale blue, red hip roof, white two-storey glazed veranda with a roof terrace
    {x:1261.05,y:-773.35,a:1.107,r:[-7.6,-3.85,4.0,3.85],ov:{wall:'lblue',roofc:'tile',kind:'house',g:'F',roof:'hip',wallH:5.6,pitch:34}},
    {x:1261.05,y:-773.35,a:1.107,r:[4.0,-3.6,7.4,3.6],ov:{wall:'white',roofc:'grey',kind:'house',g:'F',wallH:5.4,pitch:0,noChim:1}},
    // white veranda on nr 12
    {x:1230.0,y:-746.5,a:0.27,r:[-1.6,-1.8,1.6,1.8],ov:{wall:'white',roofc:'grey',kind:'house',wallH:2.8,pitch:0,noChim:1}},
    // the missing small white house to the west
    {x:1200.1,y:-761.8,a:-0.45,r:[-3.3,-2.5,3.3,2.5],ov:{wall:'white',roofc:'slate',kind:'house',wallH:2.9,pitch:28}},
    // sheds
    {x:1250.6,y:-773.4,a:1.0,r:[-2.2,-1.4,2.2,1.4],ov:{wall:'grey',roofc:'black',kind:'shed',wallH:2.3,pitch:22,noChim:1}},
    {x:1211.6,y:-761.3,a:-0.35,r:[-2.5,-1.75,2.5,1.75],ov:{wall:'falu',roofc:'redm',kind:'shed',wallH:2.3,pitch:25,noChim:1}},
    {x:1221.2,y:-754.2,a:-0.4,r:[-1.4,-1.3,1.4,1.3],ov:{wall:'white',roofc:'black',kind:'shed',wallH:2.2,pitch:22,noChim:1}},
    {x:1279.2,y:-765.5,a:0.9,r:[-1.75,-1.5,1.75,1.5],ov:{wall:'falu',roofc:'redm',kind:'shed',wallH:2.3,pitch:25,noChim:1}},
    // covered pool: pool house, and collision only for the glass cover and the greenhouse (meshes in n_places)
    {x:1265.3,y:-754.8,a:1.03,r:[-8.2,-3.0,-4.0,3.0],ov:{wall:'white',roofc:'pgreen',kind:'house',wallH:2.6,pitch:0,noChim:1}},
    {x:1265.3,y:-754.8,a:1.03,r:[-3.0,-2.6,8.0,2.6],ov:{skip:true}},
    {x:1254.1,y:-765.6,a:1.0,r:[-1.5,-1.2,1.5,1.2],ov:{skip:true}}]};
const bGrid=new Map(),rGrid=new Map(),pGrid=new Map(),brGrid=new Map();
const BG=32,RG=16;
const gk=(i,j)=>(i+32768)*65536+(j+32768);
const gkI=k=>Math.floor(k/65536)-32768,gkJ=k=>(k%65536)-32768;
function gridAdd(map,G,x0,y0,x1,y1,v){const i0=Math.floor(x0/G),i1=Math.floor(x1/G),j0=Math.floor(y0/G),j1=Math.floor(y1/G);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=gk(i,j);let a=map.get(k);if(!a){a=[];map.set(k,a)}a.push(v)}}
function decPts(e){const n=e.length>>1;const a=new Float32Array(e.length);let x=e[0],y=e[1];a[0]=x/10;a[1]=y/10;for(let i=1;i<n;i++){x+=e[2*i];y+=e[2*i+1];a[2*i]=x/10;a[2*i+1]=y/10}return a}
const sAt=i=>i>=0?STR[i]:'';

function covAt(x,y){const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);if(i<0||j<0||i>=CW||j>=CHH)return 0;return COV[j*CW+i]}
function elevAt(x,y){const fx=clamp((x-REG.x0)/20,0,EW-1.001),fy=clamp((y-REG.y0)/20,0,EH-1.001);const i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*EW+i;return lerp(lerp(ELV[k],ELV[k+1],u),lerp(ELV[k+EW],ELV[k+EW+1],u),v)}
// terrain height (bilinear on the 5 m grid; samples sit at cell centres)
// signed distance to the waterline in metres (+ on land, - on water)
function shoreD(x,y){const fx=clamp((x-REG.x0)/CS-0.5,0,CW-1.001),fy=clamp((y-REG.y0)/CS-0.5,0,CHH-1.001);const i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*CW+i;return lerp(lerp(SHD[k],SHD[k+1],u),lerp(SHD[k+CW],SHD[k+CW+1],u),v)}
function groundAt(x,y){const fx=clamp((x-REG.x0)/CS-0.5,0,CW-1.001),fy=clamp((y-REG.y0)/CS-0.5,0,CHH-1.001);const i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*CW+i;return lerp(lerp(HG[k],HG[k+1],u),lerp(HG[k+CW],HG[k+CW+1],u),v)}
function rdistAt(x,y){const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);if(i<0||j<0||i>=CW||j>=CHH)return 255;return RDIST[j*CW+i]}
function bmaskAt(x,y){const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);if(i<0||j<0||i>=CW||j>=CHH)return 0;return BMASK[j*CW+i]}
const inReg=(x,y,m=0)=>x>REG.x0+m&&y>REG.y0+m&&x<REG.x1-m&&y<REG.y1-m;

function chamfer(D,w,h){const a=1,b=1.41421;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;let d=D[k];if(d===0)continue;if(x>0)d=Math.min(d,D[k-1]+a);if(y>0){d=Math.min(d,D[k-w]+a);if(x>0)d=Math.min(d,D[k-w-1]+b);if(x<w-1)d=Math.min(d,D[k-w+1]+b)}D[k]=d}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const k=y*w+x;let d=D[k];if(d===0)continue;if(x<w-1)d=Math.min(d,D[k+1]+a);if(y<h-1){d=Math.min(d,D[k+w]+a);if(x<w-1)d=Math.min(d,D[k+w+1]+b);if(x>0)d=Math.min(d,D[k+w-1]+b)}D[k]=d}}

const HW_DEF={secondary:7,secondary_link:5.5,tertiary:6,unclassified:5,residential:5,living_street:4.5,road:5,service:3.6,track:3,pedestrian:5,footway:1.8,path:1.3,cycleway:2.4,bridleway:1.5,steps:1.6,platform:3,rest_area:6};
const DRIVE=new Set(['secondary','secondary_link','tertiary','unclassified','residential','living_street','road','service','track','rest_area']);
const RANK={path:0,bridleway:0,steps:0,footway:1,cycleway:1,platform:1,track:2,service:3,pedestrian:3,living_street:4,residential:4,road:4,unclassified:5,rest_area:5,tertiary:6,secondary_link:6,secondary:7};

function decodeWorld(d,progress){
  REG=d.reg;STR=d.strs;
  CW=d.cover.w;CHH=d.cover.h;COV=new Uint8Array(CW*CHH);
  {const rows=d.cover.rle.split(',');for(let j=0;j<CHH;j++){const r=rows[j];let i=j*CW,k=0;const L=r.length;while(k<L){const c=r.charCodeAt(k)-97;k++;let n=0;while(k<L){const ch=r.charCodeAt(k);if(ch<48||ch>57)break;n=n*10+ch-48;k++}COV.fill(c,i,i+n);i+=n}}}
  {const E=d.elev;EW=E.w;EH=E.h;const b=atob(E.b64);ELV=new Float32Array(EW*EH);for(let i=0;i<b.length;i++)ELV[i]=b.charCodeAt(i)/4}
  const N=CW*CHH;
  // roads
  for(const r of d.roads){const type=sAt(r[0]);const pts=decPts(r[7]);if(pts.length<4)continue;const w=r[6]>0?r[6]:(HW_DEF[type]||3);
    const rd={i:ROADS.length,type,bridge:!!r[1],tunnel:!!r[2],layer:r[3],name:sAt(r[4]),surface:sAt(r[5]),w,hw:w/2,pts,drive:DRIVE.has(type),rank:RANK[type]??2,len:0};
    let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);rd.len=L;
    rd.paved=rd.surface?/asphalt|paved|concrete|sett|paving|cobble/.test(rd.surface):!(type==='track'||type==='path'||type==='bridleway');
    ROADS.push(rd);
    for(let k=0;k+3<pts.length;k+=2){const ax=pts[k],ay=pts[k+1],bx=pts[k+2],by=pts[k+3],m=rd.hw+1;gridAdd(rGrid,RG,Math.min(ax,bx)-m,Math.min(ay,by)-m,Math.max(ax,bx)+m,Math.max(ay,by)+m,rd.i*4096+(k>>1))}}
  // Jonas's place on Skarpö: the private gravel drive from Skarpövägen, west of the big house and down to the pontoon
  {const pts=[1185,-750,1185,-740,1185.6,-731,1189,-725.5,1196,-720.5,1205,-713,1211,-703,1218,-693,1224,-684,1230,-676,1235.5,-670.5];const rd={i:ROADS.length,type:'service',bridge:false,tunnel:false,layer:0,name:'',surface:'gravel',w:3,hw:1.5,pts,drive:true,rank:3,len:0,paved:false,priv:true};
    let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);rd.len=L;ROADS.push(rd);
    for(let k=0;k+3<pts.length;k+=2){const ax=pts[k],ay=pts[k+1],bx=pts[k+2],by=pts[k+3],m=rd.hw+1;gridAdd(rGrid,RG,Math.min(ax,bx)-m,Math.min(ay,by)-m,Math.max(ax,bx)+m,Math.max(ay,by)+m,rd.i*4096+(k>>1))}}
  // road distance raster (for trees and terrain detail)
  {const M=new Float32Array(N).fill(1e6);for(const rd of ROADS){if(rd.tunnel)continue;const p=rd.pts;for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],bx=p[k+2],by=p[k+3];const L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(L/2));for(let s=0;s<=n;s++){const x=lerp(ax,bx,s/n),y=lerp(ay,by,s/n);const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);if(i>=0&&j>=0&&i<CW&&j<CHH)M[j*CW+i]=0}}}
    chamfer(M,CW,CHH);RDIST=new Uint8Array(N);for(let i=0;i<N;i++)RDIST[i]=Math.min(255,M[i]*CS)}
  progress&&progress(0.3);
  // height grid
  {const land=new Float32Array(N),wat=new Float32Array(N);for(let i=0;i<N;i++){const l=COV[i]!==0;land[i]=l?1e6:0;wat[i]=l?0:1e6}
    chamfer(land,CW,CHH);chamfer(wat,CW,CHH);
    HG=new Float32Array(N);
    // the elevation tiles read several metres above sea level right at the shoreline, which turned every shore into a
    // steep bank: measure what they say at the water's edge, carry it inland to each land cell, and take it off (fading inland)
    const CB=new Float32Array(N).fill(-1);{const Q=new Int32Array(N);let qh=0,qt=0;
      for(let j=1;j<CHH-1;j++)for(let i=1;i<CW-1;i++){const k=j*CW+i;if(COV[k]!==0)continue;if(COV[k-1]!==0||COV[k+1]!==0||COV[k-CW]!==0||COV[k+CW]!==0){CB[k]=clamp(elevAt(REG.x0+(i+0.5)*CS,REG.y0+(j+0.5)*CS),0,14);Q[qt++]=k}}
      while(qh<qt){const k=Q[qh++];const v=CB[k];const i=k%CW;if(i>0){const n=k-1;if(COV[n]!==0&&CB[n]<0){CB[n]=v;Q[qt++]=n}}if(i<CW-1){const n=k+1;if(COV[n]!==0&&CB[n]<0){CB[n]=v;Q[qt++]=n}}
        if(k>=CW){const n=k-CW;if(COV[n]!==0&&CB[n]<0){CB[n]=v;Q[qt++]=n}}if(k<N-CW){const n=k+CW;if(COV[n]!==0&&CB[n]<0){CB[n]=v;Q[qt++]=n}}}}
    for(let j=0;j<CHH;j++)for(let i=0;i<CW;i++){const k=j*CW+i,x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;
      if(COV[k]!==0){const dl=land[k]*CS;const cb=CB[k]>0?CB[k]:0;const e=Math.max(elevAt(x,y)-cb*(1-sstep(40,200,dl)),0.3);let h=0.3+(e-0.3)*sstep(0,16,dl)+Math.min(dl,6)*0.06;
        const c=COV[k];if(c===C_FOREST||c===C_NAT||c===C_ROCK||c===C_SCRUB){const rd=RDIST[k];h+=(nt(x*0.09,y*0.09)-0.5)*1.6*sstep(4,14,rd)*sstep(3,14,dl);
          // granite shores: humped slabs rising out of the water instead of a smooth lawn-like slope
          if(dl<30&&rd>4){const hump=Math.max(0,nt(x*0.13+7,y*0.13+3)-0.35)*2.4*sstep(2,9,dl)*(1-sstep(18,30,dl));h+=hump}}
        HG[k]=h}
      else{const dw=wat[k]*CS;HG[k]=-Math.min(7,0.55+dw*0.09+dw*dw*0.0008)}}
    SHD=new Float32Array(N);for(let k=0;k<N;k++)SHD[k]=COV[k]!==0?land[k]*CS-CS/2:-(wat[k]*CS-CS/2);
    // Söderhamnen: the harbour front is a low stone quay with a paved square in front of Waxholms Hotell
    for(let j=0;j<CHH;j++)for(let i=0;i<CW;i++){const k=j*CW+i;if(COV[k]===0)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;if(x<100||x>345||y<-50||y>160)continue;
      const bw=Math.min(x-140,305-x,y+10,118-y);const dl=land[k]*CS;const w=(1-sstep(70,110,dl))*sstep(-30,0,bw);if(w>0)HG[k]=lerp(HG[k],1.5,w);if(bw>0&&dl<30&&y>-5)COV[k]=C_PAVED}}
  // level the roads across: the ground under a road takes the (smoothed) height of its centre line, so roads never tilt sideways
  {const Wt=new Float32Array(N),Tg=new Float32Array(N);const H0=HG.slice();const hAt=(x,y)=>{const fx=clamp((x-REG.x0)/CS-0.5,0,CW-1.001),fy=clamp((y-REG.y0)/CS-0.5,0,CHH-1.001);const i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*CW+i;return lerp(lerp(H0[k],H0[k+1],u),lerp(H0[k+CW],H0[k+CW+1],u),v)};
    for(const rd of ROADS){if(rd.tunnel||rd.bridge)continue;const p=rd.pts;const S=[];for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],bx=p[k+2],by=p[k+3];const L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(L/2));for(let t=(k?1:0);t<=n;t++){const x=lerp(ax,bx,t/n),y=lerp(ay,by,t/n);S.push([x,y,hAt(x,y)])}}
      const hs=S.map((q,i)=>{let a=0,c=0;for(let o=-5;o<=5;o++){const r=S[i+o];if(r&&r[2]>0.2){a+=r[2];c++}}return c?a/c:q[2]});
      const hw=(rd.hw||2),R=hw+10;for(let i=0;i<S.length;i++){const [x,y]=S[i];if(hs[i]<=0.2)continue;const i0=Math.floor((x-R-REG.x0)/CS),i1=Math.floor((x+R-REG.x0)/CS),j0=Math.floor((y-R-REG.y0)/CS),j1=Math.floor((y+R-REG.y0)/CS);
        for(let j=Math.max(0,j0);j<=Math.min(CHH-1,j1);j++)for(let ii=Math.max(0,i0);ii<=Math.min(CW-1,i1);ii++){const k=j*CW+ii;if(H0[k]<=0.1)continue;const cx=REG.x0+(ii+0.5)*CS,cy=REG.y0+(j+0.5)*CS;const d=Math.hypot(cx-x,cy-y);const w=1-sstep(hw+3,R,d);if(w>Wt[k]){Wt[k]=w;Tg[k]=hs[i]}}}}
    for(let k=0;k<N;k++)if(Wt[k]>0)HG[k]=lerp(HG[k],Tg[k],Wt[k])}
  progress&&progress(0.55);
  // buildings
  const ml=STR.indexOf('ml');
  for(const b of d.bld){const pts=decPts(b[5]);let n=pts.length>>1;if(n<3)continue;
    let A=0;for(let k=0;k<n;k++){const k2=(k+1)%n;A+=pts[2*k]*pts[2*k2+1]-pts[2*k2]*pts[2*k+1]}A/=2;
    if(A<0){for(let k=0;k<n>>1;k++){const a=2*k,c=2*(n-1-k);let t=pts[a];pts[a]=pts[c];pts[c]=t;t=pts[a+1];pts[a+1]=pts[c+1];pts[c+1]=t}A=-A}
    if(A<4)continue;
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,cx=0,cy=0;for(let k=0;k<n;k++){const x=pts[2*k],y=pts[2*k+1];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);cx+=x;cy+=y}cx/=n;cy/=n;
    if(BFIX.del.some(q=>Math.hypot(q[0]-cx,q[1]-cy)<3))continue;
    const bd={i:BLD.length,type:b[0]===ml?'ml':sAt(b[0]),levels:b[1],height:b[2],roof:sAt(b[3]),name:sAt(b[4]),pts,n,area:A,cx,cy,x0,y0,x1,y1,seed:hashStr(cx.toFixed(1)+','+cy.toFixed(1))};
    const sp=BSPLIT.find(q=>Math.hypot(q.x-cx,q.y-cy)<4);if(sp){splitBld(bd,sp);continue}
    BLD.push(bd);gridAdd(bGrid,BG,x0,y0,x1,y1,bd.i)}
  // hand-traced footprints (Jonas's place and the neighbours the map data had wrong or missing)
  const addRect=(c,r,extra)=>{const ca=Math.cos(c.a),sa=Math.sin(c.a);const pts=[];for(const [u,v] of [[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]])pts.push(c.x+u*ca-v*sa,c.y+u*sa+v*ca);
    const n=4;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,cx=0,cy=0;for(let k=0;k<n;k++){const x=pts[2*k],y=pts[2*k+1];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);cx+=x;cy+=y}cx/=n;cy/=n;
    const bd=Object.assign({i:BLD.length,type:'house',levels:0,height:0,roof:'',name:'',pts:new Float32Array(pts),n,area:(r[2]-r[0])*(r[3]-r[1]),cx,cy,x0,y0,x1,y1,seed:hashStr(cx.toFixed(1)+','+cy.toFixed(1))},extra);
    BLD.push(bd);gridAdd(bGrid,BG,x0,y0,x1,y1,bd.i)};
  for(const k in JPB){const c=JPB[k];for(const r of c.parts)addRect(c,r,{custom:k})}
  for(const c of BFIX.add)addRect(c,c.r,{ov:c.ov})
  // building mask raster
  BMASK=new Uint8Array(N);
  for(const b of BLD){const i0=Math.max(0,Math.floor((b.x0-1-REG.x0)/CS)),i1=Math.min(CW-1,Math.floor((b.x1+1-REG.x0)/CS)),j0=Math.max(0,Math.floor((b.y0-1-REG.y0)/CS)),j1=Math.min(CHH-1,Math.floor((b.y1+1-REG.y0)/CS));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;if(polyDist(b.pts,b.n,x,y)<2.6)BMASK[j*CW+i]=1}}
  progress&&progress(0.7);
  // piers
  for(const p of d.misc.pier){const pts=decPts(p[2]);const n=pts.length>>1;if(n<2)continue;const closed=!!p[0]&&n>=3;const w=p[1]>0?Math.min(p[1],8):2.2;
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=0;k<n;k++){x0=Math.min(x0,pts[2*k]);x1=Math.max(x1,pts[2*k]);y0=Math.min(y0,pts[2*k+1]);y1=Math.max(y1,pts[2*k+1])}
    let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);
    const pr={i:PIERS.length,closed,w,hw:w/2,pts,n,x0,y0,x1,y1,len:L};PIERS.push(pr);gridAdd(pGrid,RG,x0-w,y0-w,x1+w,y1+w,pr.i)}
  // the long pontoon at Jonas's place, with a wider float at the end for the sauna
  // Jonas's jetty (his drawing + Google Earth): a long fixed stem from the end of the drive out to the south-south-east,
  // a pontoon across its far end to the right, and a square jetty on the left with the sauna on it
  const JPP=(a,b)=>[JPIER.S1[0]+JPIER.f[0]*a+JPIER.r[0]*b,JPIER.S1[1]+JPIER.f[1]*a+JPIER.r[1]*b],JPQ=(a0,a1,b0,b1)=>[...JPP(a0,b0),...JPP(a0,b1),...JPP(a1,b1),...JPP(a1,b0)];
  for(const [closed,w,pts] of [[false,1.8,[JPIER.S0[0],JPIER.S0[1],...JPP(0.3,0)]],[true,0,JPQ(0,2.4,-0.9,7.0)],[true,0,JPQ(-4.4,2.4,-6.4,-0.9)]]){const n=pts.length>>1;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=0;k<n;k++){x0=Math.min(x0,pts[2*k]);x1=Math.max(x1,pts[2*k]);y0=Math.min(y0,pts[2*k+1]);y1=Math.max(y1,pts[2*k+1])}
    const ww=w||2.2;const pr={i:PIERS.length,closed,w:ww,hw:ww/2,pts,n,x0,y0,x1,y1,len:closed?0:Math.hypot(pts[2]-pts[0],pts[3]-pts[1]),own:true};PIERS.push(pr);gridAdd(pGrid,RG,x0-ww,y0-ww,x1+ww,y1+ww,pr.i)}
  // bridges (deck heights)
  for(const rd of ROADS){if(!rd.bridge)continue;const p=rd.pts,n=p.length>>1;const cum=[0];for(let k=1;k<n;k++)cum.push(cum[k-1]+Math.hypot(p[2*k]-p[2*k-2],p[2*k+1]-p[2*k-1]));const L=cum[n-1];if(L<3)continue;
    const h0=Math.max(groundAt(p[0],p[1]),0.4),h1=Math.max(groundAt(p[2*n-2],p[2*n-1]),0.4);
    let minG=1e9;for(let s=0;s<=L;s+=2){const q=ptAlong(p,cum,s);minG=Math.min(minG,groundAt(q[0],q[1]))}
    // short and middling bridges over water (like the Skarpö bridge) are low and nearly flat with steel guardrails; only the long ones arch
    const arch=minG<0?(L>150?Math.min(12,L*0.05):L>40?0.9:0.6):0.4;
    const br={rd,cum,L,h0,h1,arch,hw:rd.hw+0.6,guard:minG<0&&L<=150};
    // overpasses on land: lift the deck so cars (or people on paths) fit underneath whatever it crosses
    if(minG>=0){let need=0;const crossed=[];const segX=(ax,ay,bx,by,cx,cy,dx,dy)=>{const d=(bx-ax)*(dy-cy)-(by-ay)*(dx-cx);if(Math.abs(d)<1e-9)return -1;const t=((cx-ax)*(dy-cy)-(cy-ay)*(dx-cx))/d,u=((cx-ax)*(by-ay)-(cy-ay)*(bx-ax))/d;return t>=0&&t<=1&&u>=0&&u<=1?t:-1};
      for(const o of ROADS){if(o===rd||o.bridge||o.tunnel)continue;if(o.x1!=null&&(o.x1<Math.min(p[0],p[2*n-2])-60||o.x0>Math.max(p[0],p[2*n-2])+60))continue;const q=o.pts;const clr=/footway|path|cycleway|steps|pedestrian|track/.test(o.type)?3.2:5.0;
        for(let k=0;k+3<p.length;k+=2)for(let m=0;m+3<q.length;m+=2){const t=segX(p[k],p[k+1],p[k+2],p[k+3],q[m],q[m+1],q[m+2],q[m+3]);if(t<0)continue;const sx=p[k]+(p[k+2]-p[k])*t,sy=p[k+1]+(p[k+3]-p[k+1])*t;const ss=cum[k>>1]+t*(cum[(k>>1)+1]-cum[k>>1]);const tt=ss/L;
          // roads that only touch the bridge at its ends lead onto it; they are not crossed underneath
          const sh=Math.min(1,Math.sin(Math.PI*tt)*2.2);if(sh<0.05)continue;if(!crossed.includes(o))crossed.push(o);need=Math.max(need,(groundAt(sx,sy)+clr-lerp(h0,h1,tt))/sh)}}
      if(need>br.arch){br.flat=true;br.cross=crossed;const top=Math.min(Math.max(h0,h1)+need,Math.max(h0,h1)+9);
        // flat deck at clearance height, carried by earth ramps along the roads that lead onto it
        br.h0=br.h1=top;br.arch=0;
        // carry the deck on a few metres past each end, over the embankment, so it meets the ramps clear of the road underneath
        {const E=7,a0=Math.atan2(p[1]-p[3],p[0]-p[2]),a1=Math.atan2(p[2*n-1]-p[2*n-3],p[2*n-2]-p[2*n-4]);br.pts=[p[0]+Math.cos(a0)*E,p[1]+Math.sin(a0)*E,...p,p[2*n-2]+Math.cos(a1)*E,p[2*n-1]+Math.sin(a1)*E];br.cum=[0,...cum.map(c=>c+E),L+2*E];br.L=L+2*E;br.E=E}
        const ramp=(ex,ey,fw,hw)=>{let acc=0;const g0=groundAt(ex,ey);const D=Math.max(0,(top-g0))/0.11+8+br.E;const R=hw+6;
            for(let k=0;k+3<fw.length&&acc<D;k+=2){const L2=Math.hypot(fw[k+2]-fw[k],fw[k+3]-fw[k+1]);const st=Math.max(1,Math.ceil(L2/2));for(let t=0;t<=st;t++){const x=lerp(fw[k],fw[k+2],t/st),y=lerp(fw[k+1],fw[k+3],t/st);const d=acc+L2*t/st;if(d>D)break;const tgt=top-Math.max(0,d-br.E)*0.11;
                const i0=Math.floor((x-R-REG.x0)/CS),i1=Math.floor((x+R-REG.x0)/CS),j0=Math.floor((y-R-REG.y0)/CS),j1=Math.floor((y+R-REG.y0)/CS);
                for(let j=Math.max(0,j0);j<=Math.min(CHH-1,j1);j++)for(let ii=Math.max(0,i0);ii<=Math.min(CW-1,i1);ii++){const kk=j*CW+ii;const cx=REG.x0+(ii+0.5)*CS,cy=REG.y0+(j+0.5)*CS;const dd=Math.hypot(cx-x,cy-y);if(dd>R)continue;
                  let under=false;for(const c of crossed){const cq=c.pts;for(let z=0;z+3<cq.length;z+=2)if(segDist(cx,cy,cq[z],cq[z+1],cq[z+2],cq[z+3])[0]<c.hw+3){under=true;break}if(under)break}if(under)continue;
                  const w=1-sstep(hw+1.5,R,dd);if(tgt>HG[kk])HG[kk]=lerp(HG[kk],tgt,w)}}
              acc+=L2}};
        const ends=[[p[0],p[1],Math.atan2(p[1]-p[3],p[0]-p[2])],[p[2*n-2],p[2*n-1],Math.atan2(p[2*n-1]-p[2*n-3],p[2*n-2]-p[2*n-4])]];
        for(const [ex,ey,ea] of ends){let built=0;for(const o of ROADS){if(o===rd||o.bridge||o.tunnel)continue;const q=o.pts,m=q.length>>1;
            let vi=-1;for(let k=0;k<m;k++)if(Math.hypot(q[2*k]-ex,q[2*k+1]-ey)<1.5){vi=k;break}if(vi<0||crossed.includes(o))continue;const fws=[];if(vi<m-1)fws.push(q.slice(2*vi));if(vi>0){const b2=[];for(let k=vi;k>=0;k--)b2.push(q[2*k],q[2*k+1]);fws.push(b2)}
            for(const fw of fws){ramp(ex,ey,fw,o.hw);built++}}
          // no road or path leads on at this end: run a straight embankment out from the deck so it can still be walked or driven up
          if(!built&&top-groundAt(ex,ey)>0.8){const D=(top-groundAt(ex,ey))/0.11+8+br.E;ramp(ex,ey,[ex,ey,ex+Math.cos(ea)*D,ey+Math.sin(ea)*D],rd.hw)}}}}
    rd.br=br;BRIDGES.push(br);
    {const p2=br.pts||p;for(let k=0;k+3<p2.length;k+=2)gridAdd(brGrid,RG,Math.min(p[k],p[k+2])-br.hw,Math.min(p[k+1],p[k+3])-br.hw,Math.max(p[k],p[k+2])+br.hw,Math.max(p2[k+1],p2[k+3])+br.hw,BRIDGES.length-1)}}
  // the fortress stands on a level granite plateau with its walls dropping straight into the water
  {const P=FORT.outer;for(let j=0;j<CHH;j++){const y=REG.y0+(j+0.5)*CS;if(y<-170||y>60)continue;for(let i=0;i<CW;i++){const x=REG.x0+(i+0.5)*CS;if(x<390||x>620)continue;const k=j*CW+i;
      const inside=pipF(P,x,y);const d=inside?0:polyDistF(P,x,y);if(inside){HG[k]=FORT.h;if(pipF(FORT.inner,x,y))COV[k]=C_PAVED;else if(COV[k]===0)COV[k]=C_GRASS}else if(d<9&&HG[k]>0)HG[k]=Math.min(HG[k],lerp(FORT.h,0.6,d/9))}}}
  // mown garden lawns on plots that have been looked at house by house
  for(const gd of GARDENS){const R=gd.r;const i0=Math.floor((gd.x-R-REG.x0)/CS),i1=Math.floor((gd.x+R-REG.x0)/CS),j0=Math.floor((gd.y-R-REG.y0)/CS),j1=Math.floor((gd.y+R-REG.y0)/CS);
    for(let j=Math.max(0,j0);j<=Math.min(CHH-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(CW-1,i1);i++){const k=j*CW+i,x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;if(COV[k]!==0&&Math.hypot(x-gd.x,y-gd.y)<R)COV[k]=C_GRASS}}
  // cemeteries: the plots traced from aerial photos become mown lawn instead of wild ground
  for(const CM of CEMS)for(const poly of CM.polys||[]){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const [x,y] of poly){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
    for(let j=Math.floor((y0-REG.y0)/CS);j<=Math.floor((y1-REG.y0)/CS);j++)for(let i=Math.floor((x0-REG.x0)/CS);i<=Math.floor((x1-REG.x0)/CS);i++){if(i<0||j<0||i>=CW||j>=CHH)continue;const k=j*CW+i;if(!COV[k]||COV[k]===C_PAVED)continue;if(!pipA(poly,REG.x0+(i+0.5)*CS,REG.y0+(j+0.5)*CS))continue;COV[k]=C_GRASS;CM.cells.add(k);CEM_ALL.add(k)}}
  // sports fields: level the ground and keep it clear grass
  for(const f of FIELDS){const ca=Math.cos(f.a),sa=Math.sin(f.a);let a=0,c=0;for(let u=-1;u<=1;u+=0.25)for(let v=-1;v<=1;v+=0.25){a+=groundAt(f.x+ca*u*f.L/2-sa*v*f.W/2,f.y+sa*u*f.L/2+ca*v*f.W/2);c++}f.h=a/c;
    const R=Math.hypot(f.L,f.W)/2+16;const i0=Math.floor((f.x-R-REG.x0)/CS),i1=Math.floor((f.x+R-REG.x0)/CS),j0=Math.floor((f.y-R-REG.y0)/CS),j1=Math.floor((f.y+R-REG.y0)/CS);
    for(let j=Math.max(0,j0);j<=Math.min(CHH-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(CW-1,i1);i++){const k=j*CW+i,x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const dx=x-f.x,dy=y-f.y;const u=Math.abs(dx*ca+dy*sa)-f.L/2,v=Math.abs(-dx*sa+dy*ca)-f.W/2;const d=Math.max(u,v);
      const w=1-sstep(6,16,d);if(w>0)HG[k]=lerp(HG[k],f.h,w);if(d<4&&COV[k]!==0)COV[k]=C_GRASS}}
  // misc
  const M=d.misc;
  for(const s of M.shop)SHOPS.push({type:s[0],name:s[1],x:s[2],y:s[3]});
  for(const f of M.fuel)FUELS.push({name:f[0],x:f[1],y:f[2]});
  FUELS.push({name:'Preem Vaxholm hamn',x:30,y:112}); // by the harbour, west of Hamnkrogen
  for(const b of M.bus)BUSSTOPS.push({name:b[0],x:b[1],y:b[2]});
  for(const p of M.place)PLACES.push({name:p[0],type:p[1],x:p[2],y:p[3],found:false});
  for(const t of M.term)TERMS.push({name:t[0],x:t[1],y:t[2]});
  for(const c of M.church)CHURCH.push({name:c[0],x:c[1],y:c[2]});
  for(const f of M.ferry){const pts=decPts(f[2]);if(pts.length<4)continue;let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);FERRYL.push({name:typeof f[0]==='number'?sAt(f[0]):f[0]||'',car:!!f[1],pts,len:L})}
  progress&&progress(0.8);
}
function ptAlong(p,cum,s){const n=cum.length;s=clamp(s,0,cum[n-1]);let lo=0,hi=n-1;while(lo<hi-1){const m=(lo+hi)>>1;if(cum[m]<=s)lo=m;else hi=m}const t=(s-cum[lo])/Math.max(1e-6,cum[hi]-cum[lo]);return [lerp(p[2*lo],p[2*hi],t),lerp(p[2*lo+1],p[2*hi+1],t),Math.atan2(p[2*hi+1]-p[2*lo+1],p[2*hi]-p[2*lo])]}
function deckH(br,s){const t=s/br.L;const sn=Math.sin(Math.PI*t);return lerp(br.h0,br.h1,t)+br.arch*(br.flat?Math.min(1,sn*2.2):sn)+0.15}

// ---------- geometry queries ----------
// Vaxholms kastell (OSM multipolygon 102355): the fortress footprint and its courtyard
const FORT={outer:[425,-64,423,-66,418,-72,419,-77,442,-86,434,-129,459,-139,479,-141,483,-140,485,-130,496,-127,495,-122,498,-121,501,-123,503,-123,505,-120,505,-116,503,-113,497,-103,519,-84,561,-51,582,-53,585,-39,579,-39,580,-24,572,-24,576,5,565,7,561,7,558,7,554,-21,527,-18,525,-17,526,-12,523,-6,518,-2,509,-2,507,-4,502,9,513,12,523,17,525,13,528,9,531,6,536,3,541,1,546,0,549,8,545,10,542,11,539,14,537,16,534,19,532,22,531,28,530,29,527,31,524,31,521,30,518,27,512,23,506,21,499,19,492,18,480,20,474,17,474,11,471,6,468,7,464,6,461,4,448,4,440,1,436,-4,433,-16,435,-30,429,-36,425,-42,425,-49,428,-58],inner:[462,-15,463,-86,487,-91,549,-40,550,-32,552,-25,521,-19,517,-22,512,-22,509,-22,505,-17,503,-12,474,-2,468,-5],h:6.5};
function pipF(P,x,y){let c=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const xi=P[i],yi=P[i+1],xj=P[j],yj=P[j+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function polyDistF(P,x,y){let d=1e9;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)d=Math.min(d,segDist(x,y,P[j],P[j+1],P[i],P[i+1])[0]);return d}
function inFort(x,y,m){if(x<400||x>600||y<-150||y>40)return false;return pipF(FORT.outer,x,y)||(m>0&&polyDistF(FORT.outer,x,y)<m)}
// Petersberg's football pitch, east of Petersbergsvägen
const FIELDS=[{x:-1345,y:-222,L:80,W:50,a:-0.42}];
// cemeteries traced from aerial photos (outline, grave areas, walls and hedges): Vaxholm's cemetery on the road north-west of town, the churchyard by Vaxholm church, and the cholera graves in the forest
function pipA(poly,x,y){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
const CEM_ROAD=[[-982,-474],[-957,-481],[-918,-484],[-867,-485],[-842,-483],[-816,-480],[-795,-474],[-775,-463],[-759,-450],[-748,-434],[-743,-418]];
const CEMS=[{seed:[-865,-444],polys:[[...CEM_ROAD,[-752,-410],[-812,-421],[-821,-404],[-822,-352],[-868,-352],[-872,-405],[-905,-412],[-980,-412],[-990,-440]]],
    zones:[{poly:[...CEM_ROAD.map(([x,y])=>[x,y+3]),[-746,-417],[-809,-437],[-856,-443],[-907,-454],[-954,-461],[-984,-466]],ang:0.08,du:3.1,dv:4.3,keep:0.5,st:'kerb'},
      {poly:[[-862,-434],[-830,-431],[-830,-414],[-862,-414]],ang:0.08,du:3.1,dv:4.2,keep:0.55,st:'kerb'},
      {poly:[[-866,-411],[-826,-411],[-824,-357],[-861,-357]],ang:0.05,du:3.2,dv:4.6,keep:0.38,st:'kerb'},
      {poly:[[-982,-460],[-951,-456],[-951,-445],[-982,-447]],ang:0.12,du:3.2,dv:4.4,keep:0.35,st:'kerb'}],
    walls:[{pts:CEM_ROAD.slice(0,3),h:0.55,w:0.45,col:0x8a8880},{pts:CEM_ROAD.slice(3,8),h:0.55,w:0.45,col:0x8a8880},{pts:CEM_ROAD.slice(8),h:0.55,w:0.45,col:0x8a8880}],cells:new Set()},
  {seed:[-276,-95],polys:[[[-289,-121],[-262,-121],[-262,-69],[-289,-69]],[[-248,-122],[-193,-122],[-193,-98],[-248,-101]]],
    zones:[{poly:[[-285,-118],[-265.5,-118],[-265.5,-108],[-285,-108]],ang:Math.PI/2,du:1.2,dv:2.35,keep:0.85,st:'plain'},{poly:[[-285,-106],[-268.5,-106],[-268.5,-96],[-285,-96]],ang:Math.PI/2,du:1.2,dv:2.35,keep:0.85,st:'plain'},
      {poly:[[-285,-94],[-268,-94],[-268,-83.5],[-285,-83.5]],ang:Math.PI/2,du:1.2,dv:2.35,keep:0.85,st:'plain'},{poly:[[-281.5,-82],[-266.5,-82],[-266.5,-71.5],[-281.5,-71.5]],ang:Math.PI/2,du:1.2,dv:2.35,keep:0.85,st:'plain'},
      {poly:[[-246,-120],[-196,-120],[-196,-100],[-246,-103]],scatter:34,sp:2.6,ang:Math.PI/2,st:'old'}],
    walls:[{pts:[[-287,-96],[-287,-120],[-263,-120],[-263,-99]],h:1.0,w:0.55,col:0x2f4a22},{pts:[[-263,-92],[-263,-70],[-287,-70],[-287,-92]],h:1.0,w:0.55,col:0x2f4a22}],cells:new Set()},
  {seed:[-657,-423],ang:0.4,cholera:true,r:13,n:17,cells:new Set()}];
const CEM=CEMS[0],CEM_ALL=new Set();function inCem(x,y){const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);return i>=0&&j>=0&&i<CW&&j<CHH&&CEM_ALL.has(j*CW+i)}
const GARDENS=[{x:3574,y:1095,r:19}];function inGarden(x,y,m){m=m||0;for(const g of GARDENS)if(Math.hypot(x-g.x,y-g.y)<g.r+m)return g;return null}
function inField(x,y,m){m=m||0;for(const f of FIELDS){const dx=x-f.x,dy=y-f.y,ca=Math.cos(f.a),sa=Math.sin(f.a);if(Math.abs(dx*ca+dy*sa)<f.L/2+4+m&&Math.abs(-dx*sa+dy*ca)<f.W/2+4+m)return f}return null}
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy;let t=L2>0?((px-ax)*dx+(py-ay)*dy)/L2:0;t=clamp(t,0,1);const qx=ax+dx*t,qy=ay+dy*t;return [Math.hypot(px-qx,py-qy),t,qx,qy]}
function pip(pts,n,x,y){let c=false;for(let i=0,j=n-1;i<n;j=i++){const xi=pts[2*i],yi=pts[2*i+1],xj=pts[2*j],yj=pts[2*j+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
// signed-ish: 0 inside, else distance to outline
function polyDist(pts,n,x,y){if(pip(pts,n,x,y))return 0;let d=1e9;for(let i=0,j=n-1;i<n;j=i++){const r=segDist(x,y,pts[2*j],pts[2*j+1],pts[2*i],pts[2*i+1]);if(r[0]<d)d=r[0]}return d}
function buildingAt(x,y,r){const a=bGrid.get(gk(Math.floor(x/BG),Math.floor(y/BG)));if(!a)return null;for(const i of a){const b=BLD[i];if(x<b.x0-r||x>b.x1+r||y<b.y0-r||y>b.y1+r)continue;if(polyDist(b.pts,b.n,x,y)<=r)return b}return null}
function nearRoad(x,y,maxd,filter){let best=null,bd=maxd;const i0=Math.floor((x-maxd)/RG),i1=Math.floor((x+maxd)/RG),j0=Math.floor((y-maxd)/RG),j1=Math.floor((y+maxd)/RG);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const a=rGrid.get(gk(i,j));if(!a)continue;for(const v of a){const rd=ROADS[v>>12];if(filter&&!filter(rd))continue;const k=(v&4095)*2,p=rd.pts;const r=segDist(x,y,p[k],p[k+1],p[k+2],p[k+3]);const d=r[0]-rd.hw;if(d<bd){bd=d;best={rd,seg:k>>1,t:r[1],x:r[2],y:r[3],d,dc:r[0],a:Math.atan2(p[k+3]-p[k+1],p[k+2]-p[k])}}}}
  return best}
const DRIVEF=rd=>rd.drive&&!rd.tunnel;
function onBridge(x,y,curH){const a=brGrid.get(gk(Math.floor(x/RG),Math.floor(y/RG)));if(!a)return null;let best=null;
  for(const bi of a){const br=BRIDGES[bi],p=br.pts||br.rd.pts;for(let k=0;k+3<p.length;k+=2){const r=segDist(x,y,p[k],p[k+1],p[k+2],p[k+3]);if(r[0]<=br.hw){const s=br.cum[k>>1]+r[1]*(br.cum[(k>>1)+1]-br.cum[k>>1]);const h=deckH(br,s);if(curH==null||h<=curH+1.3){if(!best||h>best.h)best={br,h,s}}}}}
  return best}
function onPier(x,y){const a=pGrid.get(gk(Math.floor(x/RG),Math.floor(y/RG)));if(!a)return null;for(const pi of a){const pr=PIERS[pi];if(x<pr.x0-pr.w||x>pr.x1+pr.w||y<pr.y0-pr.w||y>pr.y1+pr.w)continue;
    if(pr.closed){if(pip(pr.pts,pr.n,x,y))return pr}else{const p=pr.pts;for(let k=0;k+3<p.length;k+=2)if(segDist(x,y,p[k],p[k+1],p[k+2],p[k+3])[0]<=pr.hw+0.15)return pr}}return null}
const PIER_H=0.85;
// walkable surface height at (x,y) given the current height (for bridges)
function surfAt(x,y,curH){let h=groundAt(x,y);const pr=onPier(x,y);if(pr)h=Math.max(h,PIER_H);const b=onBridge(x,y,curH);if(b)h=Math.max(h,b.h);const f=ferryDeckAt(x,y);if(f)h=Math.max(h,f.deckY);if(typeof shipDeckAt==='function'){const sd=shipDeckAt(x,y);if(sd!==null)h=Math.max(h,sd)}if(typeof subDeckAt==='function'){const sd=subDeckAt(x,y);if(sd!==null)h=Math.max(h,sd)}return h}
