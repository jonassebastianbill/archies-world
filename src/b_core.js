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
// English by default; a player's own choice is remembered (new key, so the old Swedish default does not stick)
let LANG='en';try{const l=localStorage.getItem('lazy-lang');if(l==='en'||l==='sv')LANG=l}catch(e){}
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
function setLang(l){LANG=l;try{localStorage.setItem('lazy-lang',l)}catch(e){}applyLang()}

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
// roads built after 1994 (the Norrberget estate replaced Norrbergsskolan)
const ROAD_SKIP=[{name:'Artilleribacken',x:-390,y:-400,r:200}];
const BFIX={del:[[1200,-734],[1213,-732],[1218,-720],[1189,-677],[1260,-716],[1233,-810.5],[1273.7,-816.5],[1258.6,-773.2],[4812.4,458.9],[1388.5,-789.6],[1383.6,-750.1],[1366.1,-758],[1373.9,-757.2]],
  add:[{x:1178.3,y:-698.8,a:0.454,r:[-5.6,-4.4,5.6,4.4],ov:{wall:'white',roofc:'tile',roof:'hip',kind:'house',wallH:5.6,pitch:30}},
    {x:1180.2,y:-712.5,a:-0.09,r:[-2.3,-2.3,2.3,2.3],ov:{wall:'falu',roofc:'tile',kind:'shed',wallH:2.4,pitch:26}},
    {x:1261.3,y:-699,a:-0.44,r:[-2.4,-3.1,2.4,3.1],ov:{wall:'white',roofc:'black',kind:'house',wallH:2.9,pitch:28}},
    {x:1252.3,y:-745.3,a:1.34,r:[-3.6,-2.2,3.6,2.2],ov:{wall:'white',roofc:'dgrey',kind:'house',wallH:2.8,pitch:26}},
    // Skarpö south shore around 1376,-783 (traced from the aerial view): nr 17, a dark blue villa with cross gables and a white veranda,
    // and below it a row of small dark blue cottages with red and slate roofs, ending in a shed by the shore
    {x:1392.4,y:-791.8,a:0,r:[-4.0,-7.7,4.0,7.7],ov:{wall:'falu',roofc:'slate',kind:'house',g:'H',wallH:5.8,pitch:42}},
    {x:1392.4,y:-791.8,a:0,r:[-5.85,-4.0,5.85,4.0],ov:{wall:'falu',roofc:'slate',kind:'house',g:'H',wallH:5.8,pitch:42,noChim:1}},
    {x:1392.4,y:-791.8,a:0,r:[-3.3,6.0,3.3,8.6],ov:{wall:'white',roofc:'grey',kind:'house',g:'H',wallH:5.4,pitch:0,noChim:1}},
    {x:1366.25,y:-766.9,a:0,r:[-2.75,-3.3,2.75,3.3],ov:{wall:'navy',roofc:'tile',kind:'house',g:'L',wallH:2.7,pitch:32}},
    {x:1371.15,y:-769.45,a:0,r:[-1.85,-3.65,1.85,3.65],ov:{wall:'navy',roofc:'slate',kind:'house',g:'L',wallH:2.4,pitch:24,noChim:1}},
    {x:1366.85,y:-756.75,a:0,r:[-2.95,-2.95,2.95,2.95],ov:{wall:'falu',roofc:'tile',kind:'house',g:'K',wallH:2.8,pitch:34}},
    {x:1366.85,y:-751.4,a:0,r:[-2.6,-2.4,2.6,2.4],ov:{wall:'falu',roofc:'tile',kind:'house',g:'K',wallH:2.5,pitch:26,noChim:1}},
    {x:1374.8,y:-758.35,a:0,r:[-4.0,-4.25,4.0,4.25],ov:{wall:'falu',roofc:'tile',kind:'house',wallH:2.9,pitch:30}},
    {x:1382.8,y:-748.0,a:0,r:[-2.5,-4.4,2.5,4.4],ov:{wall:'navy',roofc:'slate',kind:'shed',wallH:2.4,pitch:26,noChim:1}},
    {x:1364.6,y:-786.7,a:0,r:[-1.5,-1.1,1.5,1.1],ov:{wall:'falu',roofc:'tile',kind:'shed',wallH:2.2,pitch:25,noChim:1}},
    // Skarpö south shore around 1248,-796 (traced from the aerial view, 2026-11-29)
    // villa nr 1: falu red, cross gables and an octagonal tower (square here)
    {x:1231.5,y:-814.3,a:-0.15,r:[-2.6,-3.0,2.6,3.0],ov:{wall:'falu',roofc:'dgrey',kind:'house',g:'A',wallH:5.6,pitch:42}},
    {x:1228.0,y:-811.0,a:-0.15,r:[-2.7,-3.8,2.7,3.8],ov:{wall:'falu',roofc:'dgrey',kind:'house',g:'A',wallH:5.6,pitch:42,noChim:1}},
    {x:1231.0,y:-805.6,a:-0.15,r:[-3.8,-2.0,3.8,2.0],ov:{wall:'falu',roofc:'dgrey',kind:'house',g:'A',wallH:5.6,pitch:40,noChim:1}},
    {x:1237.5,y:-809.4,a:-0.15,r:[-1.7,-3.0,1.7,3.0],ov:{wall:'falu',roofc:'dgrey',kind:'house',g:'A',wallH:5.6,pitch:45,noChim:1}},
    {x:1236.3,y:-805.0,a:-0.15,r:[-1.8,-2.3,1.8,2.3],ov:{wall:'falu',roofc:'dgrey',kind:'house',g:'A',wallH:5.6,pitch:42,noChim:1}},
    {x:1232.5,y:-809.5,a:-0.15,r:[-3.0,-2.5,3.0,2.5],ov:{wall:'falu',roofc:'dgrey',kind:'house',g:'A',wallH:5.6,pitch:35,roof:'hip',noChim:1}},
    {x:1233.0,y:-811.0,a:-0.15,r:[-1.9,-1.9,1.9,1.9],ov:{wall:'falu',roofc:'redm',kind:'house',g:'A',wallH:8.6,pitch:55,roof:'hip',noChim:1}},
    {x:1224.6,y:-809.5,a:-0.15,r:[-0.9,-2.25,0.9,2.25],ov:{wall:'white',roofc:'tile',kind:'house',g:'A',wallH:2.8,pitch:15,noChim:1}},
    // the missing falu red house with a white porch
    {x:1250.2,y:-806.9,a:1.143,r:[-3.6,-2.3,3.0,2.3],ov:{wall:'falu',roofc:'brown',kind:'house',g:'B',wallH:3.6,pitch:42}},
    {x:1250.2,y:-806.9,a:1.143,r:[3.0,-1.7,4.7,1.7],ov:{wall:'white',roofc:'brown',kind:'house',g:'B',wallH:2.6,pitch:20,noChim:1}},
    // long low modern house
    {x:1272.96,y:-813.7,a:0.610,r:[-8.0,-5.3,8.0,5.3],ov:{wall:'falu',roofc:'black',kind:'house',wallH:3.4,pitch:38,noChim:1}},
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
    {x:1254.1,y:-765.6,a:1.0,r:[-1.5,-1.2,1.5,1.2],ov:{skip:true}},
    // Oskar-Fredriksborg on Rindö: the map had one 15,700 m2 block; now two grey casemates (walls and gun pits in n_places)
    {x:4855.4,y:407.5,a:-0.32,r:[-15,-6,15,6],ov:{wall:'grey',roofc:'dgrey',kind:'house',wallH:3.2,pitch:0,noChim:1}},
    {x:4740.6,y:476.7,a:0.3,r:[-10,-8,10,8],ov:{wall:'grey',roofc:'dgrey',kind:'house',wallH:3.0,pitch:0,noChim:1}}]};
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

// East Rindö (the old KA1 military area): the map's military outline was painted as asphalt over forest, fields and meadows.
// These are the land-cover outlines underneath it (game coords, OSM), plus clearings traced from the aerial view. O = Oskar-Fredriksborg.
const RINDO_LC="M3238,921,3206,941,3230,969,3266,989,3318,1007,3395,1021,3472,1022,3552,1016,3626,1003,3691,988,3769,964,3890,908,4019,847,4028,853,3949,889,3788,969,3714,989,3722,1066,3749,1058,3872,1100,3955,1100,4110,1101,4149,1084,4214,1116,4228,1159,4247,1139,4264,1119,4285,1102,4306,1089,4336,1079,4356,1071,4361,1068,4365,1058,4365,1050,4354,1027,4344,1009,4321,987,4301,958,4279,946,4236,935,4143,852,4139,843,4139,836,4158,824,4239,787,4255,795,4277,799,4311,795,4329,788,4357,775,4366,767,4376,752,4382,737,4387,721,4396,713,4402,709,4414,706,4426,702,4482,692,4533,685,4568,682,4587,682,4628,682,4670,685,4707,693,4746,699,4771,705,4783,711,4787,716,4793,732,4819,727,4841,720,4866,718,4894,718,4919,683,4949,666,4939,639,4905,572,4843,601,4826,580,4805,572,4804,560,4814,540,4892,487,4896,478,4895,471,4920,419,4920,406,4908,384,4800,322,4560,164,4530,164,4513,170,4491,177,4481,181,4473,176,4462,173,4445,185,4428,188,4420,183,4406,175,4397,174,4389,165,4381,161,4374,161,4360,172,4344,175,4330,171,4321,162,4260,139,4219,132,4176,137,4152,154,4123,179,4084,191,4088,203,4124,198,4125,210,4123,211,4126,248,4100,288,4117,324,4098,330,4086,312,4046,266,3998,216,3970,204,3958,212,3971,238,3995,262,3997,293,4040,343,4056,365,4071,340,4123,343,4140,358,4168,370,4184,398,4196,430,4164,468,4163,488,4154,529,4133,527,4080,504,3984,494,3893,486,3846,460,3812,439,3799,378,3769,219,3699,89,3643,62,3636,42,3597,43,3576,59,3534,77,3549,141,3540,177,3542,184,3554,183,3570,192,3574,206,3560,216,3578,271,3582,293,3621,410,3623,421,3548,432,3594,527,3592,554,3592,577,3621,609,3621,629,3587,655,3521,515,3496,440,3463,445,3428,585,3353,805,3328,852,3280,894,3238,921;R3722,1066,3749,1058,3872,1100,3955,1100,4110,1101,4107,1234,4036,1222,3992,1219,3859,1218,3831,1213,3829,1220,3806,1312,3681,1358,3662,1354,3663,1327,3698,1301,3700,1299,3742,1219,3719,1205,3734,1178,3705,1148,3714,1104,3722,1066;R3164,1070,3181,1059,3210,1078,3220,1122,3303,1123,3329,1166,3304,1171,3253,1174,3191,1168,3166,1128,3170,1103,3164,1070;R3333,1066,3400,1053,3460,1056,3462,1068,3489,1074,3513,1113,3474,1122,3396,1157,3351,1165,3335,1110,3333,1066;R3671,1109,3670,1095,3666,1075,3654,1067,3647,1064,3635,1066,3628,1068,3614,1062,3595,1062,3584,1060,3580,1062,3559,1065,3552,1106,3600,1104,3624,1111,3641,1118,3671,1109;R3236,-104,3356,-109,3507,-102,3568,-91,3622,-58,3758,57,3746,79,3653,34,3601,36,3525,77,3540,144,3526,170,3481,163,3511,103,3505,90,3472,72,3455,96,3442,42,3414,50,3365,65,3327,77,3236,-104;R2859,76,2877,134,2920,147,2945,126,3083,197,3126,234,3162,247,3168,226,3184,198,3191,180,3202,138,3204,122,3185,93,3106,75,3074,119,2998,86,2953,76,2926,70,2859,76;R3913,242,3875,218,3831,211,3833,171,3764,116,3766,60,3802,42,3826,28,3856,36,3848,108,3881,163,3970,204,3998,216,3997,293,3962,319,3932,284,3913,242;R4059,498,3893,485,3843,457,3842,384,3845,378,3828,363,3815,300,3856,317,3872,345,3911,346,3941,360,3953,377,3975,336,3962,319,3997,293,4056,366,4072,341,4122,344,4140,358,4167,370,4184,398,4195,430,4178,448,4159,465,4150,490,4148,526,4134,525,4080,503,4059,498;A3178,475,3167,432,3199,428,3197,410,3214,407,3219,422,3226,444,3234,468,3178,475;A3239,478,3242,532,3241,553,3263,559,3341,527,3329,465,3463,445,3496,440,3548,432,3623,421,3618,512,3594,527,3592,577,3621,609,3621,629,3621,642,3619,718,3625,768,3614,773,3587,655,3443,607,3428,585,3408,558,3349,566,3230,581,3092,534,3088,474,3155,495,3167,494,3174,486,3239,478;A3318,374,3349,385,3360,409,3400,402,3403,418,3418,439,3349,450,3335,404,3296,410,3305,458,3269,462,3247,415,3219,422,3214,407,3251,391,3273,388,3288,374,3293,275,3309,275,3318,374;A3431,348,3405,293,3370,258,3354,215,3328,175,3250,180,3222,130,3354,79,3383,160,3371,167,3377,189,3408,185,3408,156,3400,142,3408,136,3419,160,3434,153,3431,121,3422,50,3441,46,3445,59,3454,99,3472,74,3504,93,3507,100,3474,169,3482,176,3496,167,3520,172,3525,178,3533,229,3539,249,3546,264,3544,288,3532,292,3558,323,3564,310,3572,309,3599,413,3504,427,3516,385,3509,364,3491,353,3474,383,3477,429,3450,433,3433,396,3420,400,3416,370,3431,348;A3578,271,3560,216,3574,206,3570,192,3554,183,3542,184,3540,177,3549,141,3534,77,3576,59,3684,243,3700,297,3676,332,3655,368,3656,401,3621,410,3582,293,3578,271;A3597,43,3636,42,3643,62,3699,89,3690,144,3671,139,3657,180,3600,75,3603,61,3597,43;F3277,981,3255,956,3258,920,3362,881,3391,955,3391,986,3372,1000,3323,995,3298,989,3277,981;F3418,927,3399,922,3384,887,3406,872,3623,777,3746,729,3806,706,3860,684,3878,705,3884,727,3925,756,3967,777,3993,769,3982,801,3963,829,3920,840,3866,863,3834,884,3800,925,3670,979,3613,984,3584,959,3548,947,3541,972,3534,995,3513,1002,3481,971,3457,905,3441,893,3435,914,3418,927;F3625,768,3619,718,3621,642,3621,629,3621,609,3592,577,3592,554,3594,527,3618,512,3623,421,3656,417,3656,401,3655,368,3676,332,3700,297,3684,243,3739,348,3720,373,3720,413,3749,399,3799,378,3812,439,3846,460,3893,486,3984,494,4080,504,4133,527,4154,529,4163,488,4164,468,4196,430,4266,443,4289,489,4297,498,4464,471,4509,482,4529,529,4590,505,4617,562,4641,566,4653,586,4680,575,4707,542,4736,576,4753,592,4721,625,4679,636,4674,614,4637,625,4579,621,4578,649,4516,659,4520,620,4490,615,4472,663,4408,667,4381,641,4276,659,4222,718,4189,671,4167,686,4170,717,4151,727,4032,709,4002,697,3921,602,3873,631,3864,637,3849,644,3860,678,3743,723,3625,768;F3088,474,3092,534,3230,581,3232,582,3349,566,3408,558,3428,585,3443,607,3587,655,3614,773,3404,854,3395,816,3367,825,3353,805,3328,852,3280,894,3238,921,3206,941,3125,870,3073,835,3027,806,2938,784,2904,761,2855,752,2780,744,2766,749,2718,739,2673,722,2622,683,2591,636,2550,554,2491,510,2444,481,2444,477,2469,476,2504,475,2602,475,2689,477,2735,486,2811,466,2897,447,3070,472,3088,474;F3239,478,3329,465,3341,527,3263,559,3241,553,3242,532,3239,478;F3962,319,3973,335,3953,374,3941,358,3913,345,3873,344,3857,316,3814,297,3823,340,3827,362,3786,356,3763,336,3737,320,3657,180,3671,139,3690,144,3699,89,3740,89,3763,117,3789,138,3831,172,3827,211,3874,218,3913,242,3932,284,3962,319;F4794,575,4795,564,4804,560,4814,540,4892,487,4901,499,4913,505,4916,526,4939,546,4974,532,5014,554,5035,577,5045,623,5066,661,5088,705,5089,733,5062,750,5026,756,5011,752,5001,740,5049,718,5047,674,5026,668,5020,654,5009,637,4988,634,4975,645,4974,672,4940,697,4919,683,4949,666,4939,639,4905,572,4843,601,4826,580,4805,572,4794,575;F4721,904,4734,898,4754,883,4780,851,4817,882,4821,890,4865,930,4873,978,4843,992,4814,999,4803,1009,4804,1022,4789,1028,4732,1005,4718,1005,4718,996,4746,974,4745,941,4721,904;F4214,1116,4149,1084,4110,1101,3955,1100,3872,1100,3749,1058,3722,1066,3714,1104,3687,1105,3670,1095,3667,1075,3647,1063,3628,1067,3615,1061,3597,1062,3584,1060,3558,1064,3541,1061,3542,1033,3558,1026,3622,1020,3714,989,3788,969,3949,889,4028,853,4086,824,4122,805,4152,792,4218,761,4232,765,4241,776,4239,783,4239,787,4158,824,4139,836,4139,843,4143,852,4236,935,4279,946,4301,958,4321,987,4344,1009,4354,1027,4365,1050,4365,1058,4361,1068,4356,1071,4336,1079,4306,1089,4285,1102,4264,1119,4247,1139,4228,1159,4214,1116;F3998,216,4046,267,4086,312,4040,343,3997,293,3998,216;G4721,1080,4726,1087,4726,1096,4685,1093,4642,1121,4613,1092,4649,1069,4655,1065,4721,1080;G4419,1041,4481,981,4488,984,4509,1016,4492,1025,4499,1035,4432,1084,4419,1041;G4859,734,4903,725,4922,737,4911,753,4880,806,4845,859,4829,846,4802,824,4859,734;G4692,1028,4698,1022,4756,1044,4765,1042,4764,1075,4726,1067,4695,1061,4655,1052,4663,1042,4679,1035,4692,1028;G4834,692,4841,681,4856,675,4866,681,4870,686,4852,705,4843,703,4833,697,4834,692;G4810,695,4817,700,4817,706,4811,711,4804,709,4801,703,4803,698,4810,695;G3174,970,3221,995,3211,1019,3161,995,3174,970;G4127,380,4162,381,4162,400,4127,399,4127,380;G4068,422,4147,429,4144,461,4141,470,4064,459,4068,422;G4036,378,4126,385,4126,399,4163,400,4162,423,4033,411,4036,378;G4493,190,4495,211,4510,208,4517,211,4523,208,4524,200,4531,196,4537,190,4538,181,4535,172,4527,177,4512,183,4493,190;G4518,1013,4556,986,4557,988,4579,1018,4576,1023,4597,1055,4610,1075,4575,1097,4541,1048,4518,1013;G4453,1025,4452,1038,4442,1049,4443,1054,4447,1056,4454,1053,4458,1044,4473,1038,4480,1032,4481,1027,4479,1020,4474,1016,4464,1019,4460,1022,4453,1025;K3633,1081,3643,1084,3650,1080,3655,1082,3658,1087,3662,1088,3667,1081,3666,1075,3653,1068,3647,1065,3636,1066,3630,1074,3633,1081;S4491,177,4481,181,4482,187,4493,190,4512,183,4527,177,4535,172,4535,167,4530,164,4513,170,4491,177;S4391,179,4397,183,4407,185,4418,186,4420,183,4406,175,4397,174,4392,175,4391,179;P4955,708,5007,679,5021,704,4969,732,4955,708;P4816,863,4829,846,4845,859,4880,806,4911,753,4922,737,4940,753,4847,885,4816,863;P4597,1055,4576,1023,4579,1018,4557,988,4568,981,4612,1045,4597,1055;P4457,925,4469,913,4484,905,4500,932,4485,944,4473,942,4457,925;P4801,830,4790,845,4807,857,4818,841,4801,830;P4607,938,4632,932,4634,937,4608,943,4599,949,4606,959,4576,979,4566,965,4574,960,4565,945,4578,936,4587,951,4597,943,4607,938;P4556,1103,4565,1096,4534,1048,4518,1059,4541,1093,4547,1089,4556,1103;P4919,1048,4925,1073,4959,1064,4952,1038,4919,1048;P4476,256,4479,262,4499,258,4508,251,4504,241,4490,249,4476,256;O4790,532,4798,548,4797,551,4786,553,4780,541,4772,541,4767,550,4759,543,4759,540,4766,524,4762,518,4737,460,4761,421,4745,403,4745,398,4754,393,4762,390,4766,392,4774,414,4878,389,4889,389,4899,392,4904,398,4905,405,4904,408,4901,413,4894,420,4903,439,4904,443,4790,532;G4293,419,4412,389,4457,449,4300,483;G4486,255,4524,248,4613,426,4680,530,4657,554,4575,449;K4248,300,4330,265,4360,307,4278,359;P4746,432,4813,434,4811,456,4772,470,4746,467;P4842,420,4890,418,4905,445,4875,470,4850,450";
let RINDO_O=null;
function lcPip(P,x,y){let c=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const xi=P[i],yi=P[i+1],xj=P[j],yj=P[j+1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
// narrow boat passages the map has as land (Jonas): centre lines traced from the aerial view, half width in metres
// extra piers traced from aerial photos: [closed, width, points]
// the long boat pontoon on Skarpö's south shore (x 1417): a stem straight out from the shore with a T at the end
const EXTRA_ROADS53=[{type:'service',surface:'gravel',w:5.2,name:'',park58:1,pts:[791.8,-142.1,761.9,-175.4]},{type:'service',surface:'gravel',w:5.2,name:'',park58:1,pts:[785.0,-135.9,755.1,-169.2]},{type:'track',surface:'dirt',w:3.2,pts:[1758.0, -1134.0, 1774.7, -1119.9, 1791.5, -1104.5, 1813.8, -1093.4, 1864.0, -1096.5, 1914.2, -1089.1, 1970.0, -1061.5, 2003.5, -1062.7, 2042.5, -1066.4, 2087.2, -1055.3, 2109.5, -1036.9, 2126.2, -1018.5, 2165.3, -997.0, 2209.9, -969.3, 2260.1, -926.3, 2310.3, -889.4, 2349.4, -867.9, 2357.7, -849.5, 2365.0, -828.0]}];
const EXTRA_PIERS=[[false,2.6,[1417.5,-718,1416.7,-637.5]],[true,0,[1408.4,-641.5,1425.5,-641.5,1425.5,-634.9,1408.4,-634.9]]];
const BRIDGE_OV=[{name:'Pålsundsbron',x:-1525,y:322,r:120,deck:3.0},
  // the arch bridge over Kodjupet on road 274 (Google Earth as reference): a level deck about 6 m over the water, with the cycle bridge beside it
  {name:'Stockholmsvägen',x:-1918,y:-813,r:60,deck:6.0,flat:true,slope:0.065,style:'kodjupet'},{type:'cycleway',x:-1907,y:-816,r:60,deck:5.8,flat:true,slope:0.065},
  // the footbridge over Stockholmsvägen west of Idrottsvägen: the road runs through a blasted rock cutting and the path crosses it
  // on a short concrete bridge only a little above the ground on either side
  {type:'path',x:-1568,y:-171,r:25,flat:true,deckAbove:1.3,slope:0.1,E:2.5,style:'gangbro',cut:{name:'Stockholmsvägen',x:-1567.5,y:-172,depth:3.8,half:6.4,fade:10.5,len:85}}];
// the long bridge on Stockholmsvägen south-west of Rindö (x -2876, y -2012) is really a rock causeway; the short bridge at its north-east end stays open for boats
const CAUSEWAYS=[{name:'Stockholmsvägen',x:-2862,y:-2006,r:60,minL:100,top:1.7,open:[-2811.7,-1939.4,8]}];
const CHANNELS=[{hw:6,pts:[-4720,-28,-4706.8,-23.3,-4687.2,-16.9,-4670.8,-18.5,-4654.5,-26.5,-4640,-33]},
  // the boat passages under the short bridges on Stockholmsvägen (Google Earth as reference)
  {hw:4.5,pts:[-2833.8,-1925.7,-2789.7,-1953.1]},{hw:4.5,pts:[-2247.1,-1522.8,-2208.4,-1551.3]}];
function carveChannels(){for(const ch of CHANNELS){const p=ch.pts;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}
  const R=ch.hw;const i0=Math.max(0,Math.floor((x0-R-REG.x0)/CS)),i1=Math.min(CW-1,Math.floor((x1+R-REG.x0)/CS)),j0=Math.max(0,Math.floor((y0-R-REG.y0)/CS)),j1=Math.min(CHH-1,Math.floor((y1+R-REG.y0)/CS));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;let d=1e9;for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],bx=p[k+2],by=p[k+3];const L2=(bx-ax)**2+(by-ay)**2;const t=Math.max(0,Math.min(1,((x-ax)*(bx-ax)+(y-ay)*(by-ay))/L2));d=Math.min(d,Math.hypot(ax+(bx-ax)*t-x,ay+(by-ay)*t-y))}
    if(d<=R)COV[j*CW+i]=C_WATER}}}
function fixRindoCover(){const cls={R:C_RES,A:C_FARM,F:C_FOREST,G:C_GRASS,K:C_ROCK,S:C_SAND,P:C_PAVED,O:C_GRASS};
  const polys=RINDO_LC.split(';').map(s=>{const p=s.slice(1).split(',').map(Number);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}return {c:s[0],p,x0,x1,y0,y1}});
  const M=polys.find(q=>q.c==='M');RINDO_O=polys.find(q=>q.c==='O').p;
  // fort outline goes last but before the small paved courtyards drawn inside it
  const order=polys.filter(q=>q.c!=='M');const o=order.findIndex(q=>q.c==='O');const fort=order.splice(o,1)[0];const tail=order.splice(order.length-2,2);order.push(fort,...tail);
  const i0=Math.max(0,Math.floor((M.x0-REG.x0)/CS)),i1=Math.min(CW-1,Math.floor((M.x1-REG.x0)/CS)),j0=Math.max(0,Math.floor((M.y0-REG.y0)/CS)),j1=Math.min(CHH-1,Math.floor((M.y1-REG.y0)/CS));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i;if(COV[k]!==C_PAVED)continue;const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;if(!lcPip(M.p,x,y))continue;
    let c=C_FOREST;for(const q of order){if(x<q.x0||x>q.x1||y<q.y0||y>q.y1)continue;if(lcPip(q.p,x,y))c=cls[q.c]}COV[k]=c}}
function decodeWorld(d,progress){
  REG=d.reg;STR=d.strs;
  CW=d.cover.w;CHH=d.cover.h;COV=new Uint8Array(CW*CHH);
  {const rows=d.cover.rle.split(',');for(let j=0;j<CHH;j++){const r=rows[j];let i=j*CW,k=0;const L=r.length;while(k<L){const c=r.charCodeAt(k)-97;k++;let n=0;while(k<L){const ch=r.charCodeAt(k);if(ch<48||ch>57)break;n=n*10+ch-48;k++}COV.fill(c,i,i+n);i+=n}}}
  fixRindoCover();
  carveChannels();
  {const E=d.elev;EW=E.w;EH=E.h;const b=atob(E.b64);ELV=new Float32Array(EW*EH);for(let i=0;i<b.length;i++)ELV[i]=b.charCodeAt(i)/4}
  const N=CW*CHH;
  // roads
  for(const r of d.roads){const type=sAt(r[0]);const pts=decPts(r[7]);if(pts.length<4)continue;if(ROAD_SKIP.some(q=>q.name===sAt(r[4])&&Math.hypot(pts[0]-q.x,pts[1]-q.y)<q.r))continue;const w=r[6]>0?r[6]:(HW_DEF[type]||3);
    const rd={i:ROADS.length,type,bridge:!!r[1],tunnel:!!r[2],layer:r[3],name:sAt(r[4]),surface:sAt(r[5]),w,hw:w/2,pts,drive:DRIVE.has(type),rank:RANK[type]??2,len:0};
    let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);rd.len=L;
    rd.paved=rd.surface?/asphalt|paved|concrete|sett|paving|cobble/.test(rd.surface):!(type==='track'||type==='path'||type==='bridleway');
    ROADS.push(rd);
    for(let k=0;k+3<pts.length;k+=2){const ax=pts[k],ay=pts[k+1],bx=pts[k+2],by=pts[k+3],m=rd.hw+1;gridAdd(rGrid,RG,Math.min(ax,bx)-m,Math.min(ay,by)-m,Math.max(ax,bx)+m,Math.max(ay,by)+m,rd.i*4096+(k>>1))}}
  // Jonas's place on Skarpö: the private gravel drive from Skarpövägen, west of the big house and down to the pontoon
  {const pts=[1185,-750,1185,-740,1185.6,-731,1189,-725.5,1196,-720.5,1205,-713,1211,-703,1218,-693,1224,-684,1230,-676,1235.5,-670.5];const rd={i:ROADS.length,type:'service',bridge:false,tunnel:false,layer:0,name:'',surface:'gravel',w:3,hw:1.5,pts,drive:true,rank:3,len:0,paved:false,priv:true};
    let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);rd.len=L;ROADS.push(rd);
    for(let k=0;k+3<pts.length;k+=2){const ax=pts[k],ay=pts[k+1],bx=pts[k+2],by=pts[k+3],m=rd.hw+1;gridAdd(rGrid,RG,Math.min(ax,bx)-m,Math.min(ay,by)-m,Math.max(ax,bx)+m,Math.max(ay,by)+m,rd.i*4096+(k>>1))}}
  // extra roads Jonas has walked: the dirt road through the forest from x1758 y-1134 to x2365 y-828 (his sketch)
  for(const e of EXTRA_ROADS53){const pts=e.pts.slice();const rd={i:ROADS.length,type:e.type,bridge:false,tunnel:false,layer:0,name:e.name||'',surface:e.surface,w:e.w,hw:e.w/2,pts,drive:DRIVE.has(e.type),rank:RANK[e.type]??2,len:0,paved:false};
    let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);rd.len=L;ROADS.push(rd);
    for(let k=0;k+3<pts.length;k+=2){const ax=pts[k],ay=pts[k+1],bx=pts[k+2],by=pts[k+3],m=rd.hw+1;gridAdd(rGrid,RG,Math.min(ax,bx)-m,Math.min(ay,by)-m,Math.max(ax,bx)+m,Math.max(ay,by)+m,rd.i*4096+(k>>1))}}
  // road distance raster (for trees and terrain detail)
  {const M=new Float32Array(N).fill(1e6);for(const rd of ROADS){if(rd.tunnel)continue;const p=rd.pts;for(let k=0;k+3<p.length;k+=2){const ax=p[k],ay=p[k+1],bx=p[k+2],by=p[k+3];const L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(L/2));for(let s=0;s<=n;s++){const x=lerp(ax,bx,s/n),y=lerp(ay,by,s/n);const i=Math.floor((x-REG.x0)/CS),j=Math.floor((y-REG.y0)/CS);if(i>=0&&j>=0&&i<CW&&j<CHH)M[j*CW+i]=0}}}
    chamfer(M,CW,CHH);RDIST=new Uint8Array(N);for(let i=0;i<N;i++)RDIST[i]=Math.min(255,M[i]*CS)}
  progress&&progress(0.3);
  // causeways: long road bridges that in reality run on a bank of blasted rock, with only a short span left open for boats
  const CAUSE=[];for(const cw of CAUSEWAYS){for(const rd of ROADS){if(!rd.bridge||rd.name!==cw.name)continue;const p=rd.pts,n=p.length>>1;let L=0;for(let k=0;k+3<p.length;k+=2)L+=Math.hypot(p[k+2]-p[k],p[k+3]-p[k+1]);
      if(L<cw.minL||Math.hypot((p[0]+p[2*n-2])/2-cw.x,(p[1]+p[2*n-1])/2-cw.y)>cw.r)continue;rd.bridge=false;rd.causeway=true;CAUSE.push({rd,top:cw.top,open:cw.open})}}
  const causeD=(c,x,y)=>{const p=c.rd.pts;let d=1e9;for(let k=0;k+3<p.length;k+=2)d=Math.min(d,segDist(x,y,p[k],p[k+1],p[k+2],p[k+3])[0]);return d};
  for(const c of CAUSE){const p=c.rd.pts;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let k=0;k<p.length;k+=2){x0=Math.min(x0,p[k]);x1=Math.max(x1,p[k]);y0=Math.min(y0,p[k+1]);y1=Math.max(y1,p[k+1])}c.bb=[x0-14,y0-14,x1+14,y1+14];
    for(let j=Math.max(0,Math.floor((c.bb[1]-REG.y0)/CS));j<=Math.min(CHH-1,Math.floor((c.bb[3]-REG.y0)/CS));j++)for(let i=Math.max(0,Math.floor((c.bb[0]-REG.x0)/CS));i<=Math.min(CW-1,Math.floor((c.bb[2]-REG.x0)/CS));i++){const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;if(c.open&&Math.hypot(x-c.open[0],y-c.open[1])<c.open[2])continue;if(causeD(c,x,y)<7.6&&COV[j*CW+i]===C_WATER)COV[j*CW+i]=C_ROCK}}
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
  // raise the causeway banks: a level top under the road, rough rock sides running down into the water
  for(const c of CAUSE)for(let j=Math.max(0,Math.floor((c.bb[1]-REG.y0)/CS));j<=Math.min(CHH-1,Math.floor((c.bb[3]-REG.y0)/CS));j++)for(let i=Math.max(0,Math.floor((c.bb[0]-REG.x0)/CS));i<=Math.min(CW-1,Math.floor((c.bb[2]-REG.x0)/CS));i++){
    const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS,d=causeD(c,x,y);if(d>13)continue;if(c.open&&Math.hypot(x-c.open[0],y-c.open[1])<c.open[2]+(COV[j*CW+i]===C_WATER?8:-2))continue;const k=j*CW+i;const t=d<6.4?c.top:c.top-(d-6.4)*0.62+(hash2(i,j,9)-0.5)*0.5;if(t>HG[k])HG[k]=t}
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
  for(const [closed,w,pts] of EXTRA_PIERS){const n=pts.length>>1;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=0;k<n;k++){x0=Math.min(x0,pts[2*k]);x1=Math.max(x1,pts[2*k]);y0=Math.min(y0,pts[2*k+1]);y1=Math.max(y1,pts[2*k+1])}
    let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);const ww=w||2.2;const pr={i:PIERS.length,closed,w:ww,hw:ww/2,pts,n,x0,y0,x1,y1,len:closed?0:L,marina:true};PIERS.push(pr);gridAdd(pGrid,RG,x0-ww,y0-ww,x1+ww,y1+ww,pr.i)}
  // road cuttings under footbridges: lower the ground along the road, full depth across the carriageway, steep rock sides
  for(const o of BRIDGE_OV){const c=o.cut;if(!c)continue;const rd=ROADS.find(r=>r.name===c.name&&r.pts.some((v,i)=>i%2===0&&Math.hypot(v-c.x,r.pts[i+1]-c.y)<80));if(!rd)continue;c.rd=rd;
    const q=rd.pts,m=q.length>>1;const cum=[0];for(let k=1;k<m;k++)cum.push(cum[k-1]+Math.hypot(q[2*k]-q[2*k-2],q[2*k+1]-q[2*k-1]));
    const near=(x,y)=>{let best=[1e9,0];for(let k=0;k<m-1;k++){const [d,t]=segDist(x,y,q[2*k],q[2*k+1],q[2*k+2],q[2*k+3]);if(d<best[0])best=[d,cum[k]+t*(cum[k+1]-cum[k])]}return best};
    const sc=near(c.x,c.y)[1];const R=c.len+c.fade;
    const i0=Math.max(0,Math.floor((c.x-R-REG.x0)/CS)),i1=Math.min(CW-1,Math.floor((c.x+R-REG.x0)/CS)),j0=Math.max(0,Math.floor((c.y-R-REG.y0)/CS)),j1=Math.min(CHH-1,Math.floor((c.y+R-REG.y0)/CS));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const [d,s]=near(x,y);if(d>c.fade)continue;
      const along=1-sstep(c.len*0.28,c.len,Math.abs(s-sc));if(along<=0)continue;HG[j*CW+i]-=c.depth*along*(1-sstep(c.half,c.fade,d))}}
  // bridges (deck heights)
  for(const rd of ROADS){if(!rd.bridge)continue;const p=rd.pts,n=p.length>>1;const cum=[0];for(let k=1;k<n;k++)cum.push(cum[k-1]+Math.hypot(p[2*k]-p[2*k-2],p[2*k+1]-p[2*k-1]));const L=cum[n-1];if(L<3)continue;
    const h0=Math.max(groundAt(p[0],p[1]),0.4),h1=Math.max(groundAt(p[2*n-2],p[2*n-1]),0.4);
    let minG=1e9;for(let s=0;s<=L;s+=2){const q=ptAlong(p,cum,s);minG=Math.min(minG,groundAt(q[0],q[1]))}
    // short and middling bridges over water (like the Skarpö bridge) are low and nearly flat with steel guardrails; only the long ones arch
    const arch=minG<0?(L>150?Math.min(12,L*0.05):L>40?0.9:0.6):0.4;
    const br={rd,cum,L,h0,h1,arch,hw:rd.hw+0.6,guard:minG<0&&L<=150};
    // bridges the map splits in two (Pålsundsbron): one long, low, level deck just above the water, ramping only where it meets land
    const ov=BRIDGE_OV.find(q=>(q.name==null||q.name===rd.name)&&(q.type==null||q.type===rd.type)&&Math.hypot((p[0]+p[2*n-2])/2-q.x,(p[1]+p[2*n-1])/2-q.y)<q.r);if(ov&&ov.style)br.style=ov.style;
    {const o=ov&&!ov.flat?ov:null;if(o){const e0=groundAt(p[0],p[1]),e1=groundAt(p[2*n-2],p[2*n-1]);br.h0=e0>0.3?e0:o.deck;br.h1=e1>0.3?e1:o.deck;br.arch=0;br.guard=true;br.level=o.deck}}
    // overpasses on land: lift the deck so cars (or people on paths) fit underneath whatever it crosses
    const ovF=ov&&ov.flat?ov:null,SL=ovF?ovF.slope:0.11;if(ovF)br.guard=!ov.style||ov.style!=='gangbro';const ovTop=ovF?(ovF.deckAbove!=null?Math.max(h0,h1)+ovF.deckAbove:ovF.deck):0;
    if(minG>=0||ovF){let need=0;const crossed=[];const segX=(ax,ay,bx,by,cx,cy,dx,dy)=>{const d=(bx-ax)*(dy-cy)-(by-ay)*(dx-cx);if(Math.abs(d)<1e-9)return -1;const t=((cx-ax)*(dy-cy)-(cy-ay)*(dx-cx))/d,u=((cx-ax)*(by-ay)-(cy-ay)*(bx-ax))/d;return t>=0&&t<=1&&u>=0&&u<=1?t:-1};
      if(!ovF)for(const o of ROADS){if(o===rd||o.bridge||o.tunnel)continue;if(o.x1!=null&&(o.x1<Math.min(p[0],p[2*n-2])-60||o.x0>Math.max(p[0],p[2*n-2])+60))continue;const q=o.pts;const clr=/footway|path|cycleway|steps|pedestrian|track/.test(o.type)?3.2:5.0;
        for(let k=0;k+3<p.length;k+=2)for(let m=0;m+3<q.length;m+=2){const t=segX(p[k],p[k+1],p[k+2],p[k+3],q[m],q[m+1],q[m+2],q[m+3]);if(t<0)continue;const sx=p[k]+(p[k+2]-p[k])*t,sy=p[k+1]+(p[k+3]-p[k+1])*t;const ss=cum[k>>1]+t*(cum[(k>>1)+1]-cum[k>>1]);const tt=ss/L;
          // roads that only touch the bridge at its ends lead onto it; they are not crossed underneath
          const sh=Math.min(1,Math.sin(Math.PI*tt)*2.2);if(sh<0.05)continue;if(!crossed.includes(o))crossed.push(o);need=Math.max(need,(groundAt(sx,sy)+clr-lerp(h0,h1,tt))/sh)}}
      if(ovF)need=Math.max(br.arch+0.01,ovTop-Math.max(h0,h1));if(ovF&&ovF.cut&&ovF.cut.rd)crossed.push(ovF.cut.rd);
      if(need>br.arch){br.flat=true;br.cross=crossed;const top=ovF?ovTop:Math.min(Math.max(h0,h1)+need,Math.max(h0,h1)+9);
        // flat deck at clearance height, carried by earth ramps along the roads that lead onto it
        br.h0=br.h1=top;br.arch=0;
        // carry the deck on a few metres past each end, over the embankment, so it meets the ramps clear of the road underneath
        {const E=ovF&&ovF.E!=null?ovF.E:7,a0=Math.atan2(p[1]-p[3],p[0]-p[2]),a1=Math.atan2(p[2*n-1]-p[2*n-3],p[2*n-2]-p[2*n-4]);br.pts=[p[0]+Math.cos(a0)*E,p[1]+Math.sin(a0)*E,...p,p[2*n-2]+Math.cos(a1)*E,p[2*n-1]+Math.sin(a1)*E];br.cum=[0,...cum.map(c=>c+E),L+2*E];br.L=L+2*E;br.E=E}
        const ramp=(ex,ey,fw,hw)=>{let acc=0;const g0=groundAt(ex,ey);const D=Math.max(0,(top-g0))/SL+8+br.E;const R=hw+6;
            for(let k=0;k+3<fw.length&&acc<D;k+=2){const L2=Math.hypot(fw[k+2]-fw[k],fw[k+3]-fw[k+1]);const st=Math.max(1,Math.ceil(L2/2));for(let t=0;t<=st;t++){const x=lerp(fw[k],fw[k+2],t/st),y=lerp(fw[k+1],fw[k+3],t/st);const d=acc+L2*t/st;if(d>D)break;const tgt=top-Math.max(0,d-br.E)*SL;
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
          if(!built&&top-groundAt(ex,ey)>0.8){const D=(top-groundAt(ex,ey))/SL+8+br.E;ramp(ex,ey,[ex,ey,ex+Math.cos(ea)*D,ey+Math.sin(ea)*D],rd.hw)}}}}
    rd.br=br;BRIDGES.push(br);
    {const p2=br.pts||p;for(let k=0;k+3<p2.length;k+=2)gridAdd(brGrid,RG,Math.min(p2[k],p2[k+2])-br.hw,Math.min(p2[k+1],p2[k+3])-br.hw,Math.max(p2[k],p2[k+2])+br.hw,Math.max(p2[k+1],p2[k+3])+br.hw,BRIDGES.length-1)}}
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
  // v48: a pitch placed by Jonas without an angle turns to the angle that hits the fewest houses and roads and the flattest ground
  for(const f of FIELDS){if(!f.auto)continue;try{let best=f.a,bs=1e18;for(let k=0;k<24;k++){const an=k*Math.PI/24,ca=Math.cos(an),sa=Math.sin(an);let s=0,m=0,m2=0,c=0;
      for(let u=-1.1;u<=1.1;u+=0.1)for(let v=-1.15;v<=1.15;v+=0.1){const x=f.x+ca*u*f.L/2-sa*v*f.W/2,y=f.y+sa*u*f.L/2+ca*v*f.W/2;if(buildingAt(x,y,1.5))s+=40;if(rdistAt(x,y)<3)s+=4;const g=groundAt(x,y);if(g<0.3)s+=30;m+=g;m2+=g*g;c++}
      m/=c;s+=(m2/c-m*m)*20;if(s<bs){bs=s;best=an}}f.a=best}catch(e){console.error('field48',e)}}
  for(const f of FIELDS){if(f.noLevel)continue;const ca=Math.cos(f.a),sa=Math.sin(f.a);let a=0,c=0;for(let u=-1;u<=1;u+=0.25)for(let v=-1;v<=1;v+=0.25){a+=groundAt(f.x+ca*u*f.L/2-sa*v*f.W/2,f.y+sa*u*f.L/2+ca*v*f.W/2);c++}f.h=a/c;
    const R=Math.hypot(f.L,f.W)/2+16;const i0=Math.floor((f.x-R-REG.x0)/CS),i1=Math.floor((f.x+R-REG.x0)/CS),j0=Math.floor((f.y-R-REG.y0)/CS),j1=Math.floor((f.y+R-REG.y0)/CS);
    for(let j=Math.max(0,j0);j<=Math.min(CHH-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(CW-1,i1);i++){const k=j*CW+i,x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;const dx=x-f.x,dy=y-f.y;const u=Math.abs(dx*ca+dy*sa)-f.L/2,v=Math.abs(-dx*sa+dy*ca)-f.W/2;const d=Math.max(u,v);
      const w=1-sstep(6,16,d);if(w>0)HG[k]=lerp(HG[k],f.h,w);if(d<4&&COV[k]!==0)COV[k]=C_GRASS}}
  // misc
  const M=d.misc;
  for(const s of M.shop)SHOPS.push({type:s[0],name:s[1],x:s[2],y:s[3]});
  for(const f of M.fuel)FUELS.push({name:f[0].replace(/CircleK/i,'Statoil'),name0:f[0],x:f[1],y:f[2]});
  FUELS.push({name:'Preem Vaxholm hamn',x:30,y:112}); // by the harbour, west of Hamnkrogen
  for(const b of M.bus)BUSSTOPS.push({name:b[0],x:b[1],y:b[2]});
  for(const p of M.place)PLACES.push({name:p[0],type:p[1],x:p[2],y:p[3],found:false});
  for(const t of M.term)TERMS.push({name:t[0],x:t[1],y:t[2]});
  for(const c of M.church)CHURCH.push({name:c[0],x:c[1],y:c[2]});
  for(const f of M.ferry){const pts=decPts(f[2]);if(pts.length<4)continue;let L=0;for(let k=0;k+3<pts.length;k+=2)L+=Math.hypot(pts[k+2]-pts[k],pts[k+3]-pts[k+1]);FERRYL.push({name:typeof f[0]==='number'?sAt(f[0]):f[0]||'',car:!!f[1],pts,len:L})}
  progress&&progress(0.8);
}
function ptAlong(p,cum,s){const n=cum.length;s=clamp(s,0,cum[n-1]);let lo=0,hi=n-1;while(lo<hi-1){const m=(lo+hi)>>1;if(cum[m]<=s)lo=m;else hi=m}const t=(s-cum[lo])/Math.max(1e-6,cum[hi]-cum[lo]);return [lerp(p[2*lo],p[2*hi],t),lerp(p[2*lo+1],p[2*hi+1],t),Math.atan2(p[2*hi+1]-p[2*lo+1],p[2*hi]-p[2*lo])]}
function deckH(br,s){if(br.level!=null){const RL=28;let h=br.level;if(Math.abs(br.h0-br.level)>0.01&&s<RL)h=lerp(br.h0,br.level,sstep(0,RL,s));if(Math.abs(br.h1-br.level)>0.01&&br.L-s<RL)h=lerp(br.h1,br.level,sstep(0,RL,br.L-s));return h+0.15}const t=s/br.L;const sn=Math.sin(Math.PI*t);return lerp(br.h0,br.h1,t)+br.arch*(br.flat?Math.min(1,sn*2.2):sn)+0.15}

// ---------- geometry queries ----------
// Vaxholms kastell (OSM multipolygon 102355): the fortress footprint and its courtyard
const FORT={outer:[425,-64,423,-66,418,-72,419,-77,442,-86,434,-129,459,-139,479,-141,483,-140,485,-130,496,-127,495,-122,498,-121,501,-123,503,-123,505,-120,505,-116,503,-113,497,-103,519,-84,561,-51,582,-53,585,-39,579,-39,580,-24,572,-24,576,5,565,7,561,7,558,7,554,-21,527,-18,525,-17,526,-12,523,-6,518,-2,509,-2,507,-4,502,9,513,12,523,17,525,13,528,9,531,6,536,3,541,1,546,0,549,8,545,10,542,11,539,14,537,16,534,19,532,22,531,28,530,29,527,31,524,31,521,30,518,27,512,23,506,21,499,19,492,18,480,20,474,17,474,11,471,6,468,7,464,6,461,4,448,4,440,1,436,-4,433,-16,435,-30,429,-36,425,-42,425,-49,428,-58],inner:[462,-15,463,-86,487,-91,549,-40,550,-32,552,-25,521,-19,517,-22,512,-22,509,-22,505,-17,503,-12,474,-2,468,-5],h:6.5};
function pipF(P,x,y){let c=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const xi=P[i],yi=P[i+1],xj=P[j],yj=P[j+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function polyDistF(P,x,y){let d=1e9;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)d=Math.min(d,segDist(x,y,P[j],P[j+1],P[i],P[i+1])[0]);return d}
function inFort(x,y,m){if(x<400||x>600||y<-150||y>40)return false;return pipF(FORT.outer,x,y)||(m>0&&polyDistF(FORT.outer,x,y)<m)}
// Petersberg's football pitch, east of Petersbergsvägen
const FIELDS=[{x:-1345,y:-222,L:80,W:50,a:-0.42},{x:3169,y:-657,L:80,W:50,a:0,auto:true}];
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
