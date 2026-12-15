
// ================= shared geometry builder =================
class GB{constructor(extra){this.p=[];this.n=[];this.c=[];this.uv=[];this.ex=extra?[]:null;this.exN=extra||0}
  // triangle; winding is flipped if needed so the face looks along `want` (default: up)
  tri(a,b,c,col,uva,uvb,uvc,ex,want){let n=triN(a,b,c);const w=want||UP3;if(n[0]*w[0]+n[1]*w[1]+n[2]*w[2]<0){let t=b;b=c;c=t;t=uvb;uvb=uvc;uvc=t;n=[-n[0],-n[1],-n[2]]}
    this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);for(let i=0;i<3;i++)this.n.push(n[0],n[1],n[2]),this.c.push(col[0],col[1],col[2]);this.uv.push(uva[0],uva[1],uvb[0],uvb[1],uvc[0],uvc[1]);if(this.ex)for(let i=0;i<3;i++)this.ex.push(ex[0],ex[1],ex[2],ex[3])}
  quad(a,b,c,d,col,uva,uvb,uvc,uvd,ex,want){this.tri(a,b,c,col,uva,uvb,uvc,ex,want);this.tri(a,c,d,col,uva,uvc,uvd,ex,want)}
  geo(uvName){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute(uvName||'uv',new THREE.Float32BufferAttribute(this.uv,2));if(this.ex)g.setAttribute('aW',new THREE.Float32BufferAttribute(this.ex,this.exN));g.computeBoundingSphere();return g}
  get empty(){return this.p.length===0}}
const UP3=[0,1,0],NOEX=[1e3,0,0,0];
const lin=hex=>{const c=new THREE.Color(hex);return [c.r,c.g,c.b]};

// ================= materials =================
function facadeTexture(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');
  // R: board shading, G: frame/trim mask, B: glass mask
  const img=g.createImageData(N,N),D=img.data;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const tu=(x+0.5)/N,tv=1-(y+0.5)/N;const bw=1/13;const bu=(tu%bw)/bw;let r=0.9+0.08*hash2(Math.floor(tu/bw),0,3)-0.18*sstep(0.86,0.97,bu)+0.05*sstep(0.0,0.12,bu);
    r*=0.96+0.04*NT[(y&255)*256+((x*3)&255)];
    let G=0,B=0;const wx0=0.31,wx1=0.69,wy0=0.32,wy1=0.8,fx=0.03,fy=0.026;
    if(tu>wx0&&tu<wx1&&tv>wy0&&tv<wy1){const inner=tu>wx0+fx&&tu<wx1-fx&&tv>wy0+fy&&tv<wy1-fy;if(!inner)G=1;else{const mul=Math.abs(tu-0.5)<0.012||Math.abs(tv-0.6)<0.01;if(mul)G=1;else B=1}}
    if(tu>wx0-0.02&&tu<wx1+0.02&&tv>wy0-0.035&&tv<wy0-0.0)G=1; // sill
    const k=4*(y*N+x);D[k]=clamp(r,0,1)*255;D[k+1]=G*255;D[k+2]=B*255;D[k+3]=255}
  g.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;return t}
function roofTexture(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');const img=g.createImageData(N,N),D=img.data;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*2,v=y/N*2;const row=Math.floor(v/0.333),rv=(v%0.333)/0.333;const off=row%2?0.15:0;const cu=((u+off)%0.3)/0.3;
    let s=0.8+0.16*rv-0.32*sstep(0.86,1,rv)-0.25*(cu<0.05?1:0)+0.06*(hash2(Math.floor((u+off)/0.3),row,5)-0.5);s*=0.9+0.12*NT[(y&255)*256+x];
    const k=4*(y*N+x);D[k]=D[k+1]=D[k+2]=clamp(s,0,1)*255;D[k+3]=255}
  g.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;return t}
const M_FACADE_UNI={uNight:{value:0},uLit:{value:0.24},tFacade:{value:null}};
const M_WALL=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.86,metalness:0});ENV_MATS.push(M_WALL);
M_WALL.onBeforeCompile=sh=>{Object.assign(sh.uniforms,M_FACADE_UNI);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aUvF;attribute vec4 aW;varying vec2 vUvF;varying vec4 vWi;').replace('#include <begin_vertex>','#include <begin_vertex>\nvUvF=aUvF;vWi=aW;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D tFacade;uniform float uNight,uLit;varying vec2 vUvF;varying vec4 vWi;
float hh(vec2 p){p=fract(p*vec2(233.34,851.73));p+=dot(p,p+23.45);return fract(p.x*p.y);}`)
  .replace('void main() {','void main() {\nfloat gGlass=0.,gLit=0.;')
  .replace('#include <color_fragment>',`#include <color_fragment>
{float fl=floor(vWi.w+0.5),segL=vWi.x,wallH=vWi.y,sd=floor(vWi.z*997.+0.5),seed=sd/997.;float tileW=fl>3.5?3.3:fl>2.5?4.2:fl>1.5?3.4:2.7;
 float tn=max(1.,floor(segL/tileW+0.5));float fu=vUvF.x/max(segL,0.01)*tn;float tu=fract(fu),ti=floor(fu);
 float v=vUvF.y;float flH=2.85;float fv=v/flH;float fi=floor(fv);float tv=fract(fv);
 vec2 fq=vec2(fu,fv);vec4 fz=textureGrad(tFacade,vec2(tu,tv),dFdx(fq),dFdy(fq));
 float bd=fl>1.5&&fl<2.5?0.35:1.;vec3 col=diffuseColor.rgb*mix(1.,fz.r,bd);
 if(fl>3.5){float row=floor(v/0.077);float bx=vUvF.x/0.25+0.5*mod(row,2.);float fw=max(fwidth(v/0.077),fwidth(bx));float mort=max(step(0.86,fract(v/0.077)),step(0.94,fract(bx)));float bn=hh(vec2(floor(bx),row));vec3 bc=diffuseColor.rgb*(0.86+0.22*bn);bc=mix(bc,diffuseColor.rgb*0.72+vec3(0.16,0.15,0.13),mort*0.8);col=mix(bc,diffuseColor.rgb*0.95,smoothstep(0.2,0.55,fw));}
 float hasWin=step(0.5,fl)*(1.-step(4.5,fl))*step(1.7,segL)*step(0.,fv)*step(fi+0.86,wallH/flH)*step(0.2,hh(vec2(ti+sd*0.173,fi+sd*0.311)));
 float doorT=floor(seed*tn);float isDoor=step(0.5,fl)*step(fl,1.5)*(1.-step(1.,fi))*step(abs(ti-doorT),0.1)*step(2.4,segL)*step(0.5,fract(sd*0.0073+0.31));
 float frame=fz.g*hasWin*(1.-isDoor),glass=fz.b*hasWin*(1.-isDoor);
 float wOn=hasWin*(1.-isDoor);float inCase=wOn*step(0.5,fl)*step(0.27,tu)*step(tu,0.73)*step(0.28,tv)*step(tv,0.86)*(1.-step(0.31,tu)*step(tu,0.69)*step(0.285,tv)*step(tv,0.8));
 float sillSh=wOn*step(0.29,tu)*step(tu,0.71)*smoothstep(0.2,0.27,tv)*(1.-step(0.27,tv));
 float dEnd=min(vUvF.x,segL-vUvF.x);float trim=(1.-step(0.13,dEnd))*step(-0.05,v)*step(0.5,fl);
 trim=max(trim,step(wallH-0.24,v)*step(v,wallH+0.05)*step(0.5,fl));
 trim*=1.-step(3.5,fl);
 vec3 trimCol=vec3(0.80,0.79,0.76);col=mix(col,trimCol*0.96,inCase*0.9);col*=1.-sillSh*0.35;col=mix(col,trimCol,max(frame,trim));
 if(isDoor>0.5){float dx=abs(tu-0.5),dv=tv;if(dx<0.15&&dv<0.74){vec3 dc=mix(vec3(0.05,0.12,0.08),vec3(0.18,0.1,0.06),step(0.5,fract(sd*0.011+0.17)));col=(dx>0.13||dv>0.72)?trimCol:dc*(0.85+0.15*fz.r);}}
 float gx=clamp((tu-0.31)/0.38,0.,1.),gy=clamp((tv-0.32)/0.48,0.,1.);
 vec3 gcol=mix(vec3(0.018,0.022,0.028),vec3(0.07,0.085,0.1),smoothstep(0.15,1.,gy)*(0.6+0.4*gx));gcol*=0.55+0.45*smoothstep(0.,0.12,1.-gy)*smoothstep(0.,0.1,gx);
 float hc=hh(vec2(ti*3.1+sd*0.071,fi*5.3+sd*0.013));float cur=step(0.4,hc)*(step(gx,0.2+0.025*sin(gy*14.))+step(0.8-0.025*sin(gy*14.),gx));
 vec3 cc=hc>0.75?vec3(0.85,0.82,0.74):hc>0.6?vec3(0.72,0.6,0.42):vec3(0.8,0.78,0.8);cc*=0.75+0.25*sin(gx*60.);gcol=mix(gcol,cc*0.55,cur);
 col=mix(col,gcol,glass);gGlass=glass;gLit=step(hh(vec2(ti*1.71+sd*0.131,fi*3.13+sd*0.0517)),uLit);
 col=mix(col,vec3(0.25,0.245,0.235)*(0.85+0.15*fz.r),1.-step(0.,v));
 diffuseColor.rgb=col;}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,0.05,gGlass);')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.0,0.62,0.3)*gLit*gGlass*uNight*2.2;')};
const M_ROOF=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.8,metalness:0,side:THREE.DoubleSide});ENV_MATS.push(M_ROOF);
M_FACADE_UNI.tFacade.value=facadeTexture();M_ROOF.map=roofTexture();
const M_LAMP=new THREE.MeshStandardMaterial({color:0xfff0d0,emissive:0xffc27a,emissiveIntensity:0,roughness:0.4});

// ================= building styles =================
const WALLC={stat58:0xc48e6e,falu:0x8a2c20,yellow:0xd6b25e,ochre:0xc5964a,white:0xe6e4da,cream:0xe2d6b8,grey:0xb2b4ae,lblue:0xa6b8c4,green:0x98a888,pink:0xd8ae9c,brown:0x4e3a2c,brick:0x9c5036,plaster:0xd6ccb6,metal:0x8e908c,stone:0xc9b48e,salmon:0xb8644c,sage:0x9aa48e,teal:0x3f6a6a,blush:0xe9d6cb,buff:0xd9c690,stucco:0x9c8e7c,pyellow:0xe8d69c,redbrick:0x8e4632,dbrick:0x7a3426,lgreyblue:0xb7c3c6,mint:0xbcceb4,navy:0x2a3550};
const ROOFC={black:0x3c3e42,dgrey:0x55575a,tile:0x86392a,redm:0x76281f,greenm:0x4a5948,brown:0x553c2c,grey:0x6a6b6c,patina:0x6f9682,slate:0x3a3d42,mgreen:0x6e8279,pgreen:0xc4cc9a};
function wpick(r,list){let s=0;for(const [,w] of list)s+=w;let x=r()*s;for(const [k,w] of list){x-=w;if(x<=0)return k}return list[0][0]}
const OLDTOWN=(x,y)=>Math.hypot(x-60,y+20)<700&&x>-1300&&x<700&&y>-500&&y<600;
// Jonas's place: the red houses are really yellow with red roofs, and the little white building is a round gazebo (drawn in l_life.js)
const HOUSE_OV=[{x:1200,y:-733,skip:true},{x:1213,y:-732,skip:true},{x:1189,y:-677,wall:'ochre',roofc:'tile',wallH:3.6,pitch:42,kind:'house'},{x:1214,y:-682,wall:'yellow',roofc:'tile'},{x:1229,y:-696,wall:'yellow',roofc:'tile'},{x:1195,y:-711,skip:true},
  {x:1055,y:-654,wall:'falu',roofc:'tile',wallH:5.6,pitch:34},{x:1203,y:-776,skip:true},{x:896,y:-124,wall:'yellow',roofc:'dgrey'},{x:862,y:-104,wall:'yellow',roofc:'dgrey'},{x:820,y:-128,wall:'white',roofc:'dgrey',kind:'house',wallH:3.2,pitch:26},{x:245,y:52,wall:'cream',roofc:'slate',pitch:40,roof:'hip'},
  {x:112,y:102,wall:'blush',roofc:'dgrey',kind:'apt',wallH:8.75,pitch:36,balc:[1,0.15]},{x:101,y:123,wall:'blush',roofc:'dgrey',kind:'apt',wallH:8.75,pitch:36,balc:[0.8,0.6]},{x:116,y:64,wall:'blush',roofc:'dgrey',kind:'apt',wallH:8.75,pitch:36,balc:[1,0.3]},{x:81,y:83,wall:'plaster',roofc:'dgrey',kind:'apt',wallH:8.75,pitch:30},{x:76,y:120,wall:'blush',roofc:'dgrey',kind:'apt',wallH:11.6,pitch:20},
  {x:3575,y:1088,wall:'falu',roofc:'black',kind:'house',wallH:3.6,pitch:44,noChim:1},{x:1244,y:-738,wall:'white',roofc:'grey',roof:'hip',kind:'shed',wallH:2.4,pitch:30},
  {x:1093,y:-769,wall:'cream',roofc:'dgrey',kind:'house',wallH:5.6,pitch:46},{x:1173,y:-790,wall:'white',roofc:'black'},{x:1140,y:-788,wall:'white',roofc:'dgrey',pitch:22},{x:1119,y:-784,wall:'white',roofc:'dgrey'},
  {x:76,y:14,wall:'stone',roofc:'dgrey',kind:'apt',wallH:8.75,pitch:10},{x:85,y:-12,wall:'lblue',roofc:'black',kind:'house',wallH:5.6,pitch:32},{x:101,y:-9,wall:'grey',roofc:'black',kind:'house',wallH:5.6,pitch:32},{x:62,y:-32,wall:'white',roofc:'black',kind:'house',wallH:5.6,pitch:32},
  // the houses with shops in them, coloured and shaped after Street View (v19)
  {x:-11,y:-23,wall:'lgreyblue',roofc:'mgreen',kind:'apt',wallH:8.75,pitch:34},{x:26,y:-60,wall:'white',roofc:'black',kind:'apt',wallH:8.75,pitch:30},{x:49,y:-42,wall:'yellow',roofc:'redm',kind:'house',wallH:5.6,pitch:32},
  {x:58,y:-55,wall:'sage',roofc:'dgrey',kind:'house',wallH:3.0,pitch:24,roof:'hip',noChim:1},{x:-49,y:-100,wall:'blush',roofc:'black',kind:'apt',wallH:8.75,pitch:30},{x:211,y:-93,wall:'dbrick',roofc:'black',kind:'house',wallH:3.0,pitch:16,noChim:1},
  {x:194,y:45,wall:'mint',roofc:'black',kind:'apt',wallH:11.6,pitch:18},{x:-1082,y:66,wall:'brick',roofc:'redm',kind:'apt',wallH:8.75,pitch:0},{x:-1424,y:-48,wall:'stat58',roofc:'dgrey',kind:'house',wallH:3.4,pitch:18,roof:'hip',noChim:1},
  // Skarpö round 1248,-796 (Jonas, 29 Nov 2026): nr 7 navy with a gambrel roof, nr 12 falu red, the long falu outbuilding with a grey roof
  {x:1293.5,y:-823.9,wall:'navy',roofc:'tile',roof:'gambrel',kind:'house',wallH:5.0,pitch:30},{x:1235.4,y:-753.9,wall:'falu',roofc:'redm',kind:'house',wallH:5.6,pitch:36},{x:1218.2,y:-760.8,wall:'falu',roofc:'grey',kind:'shed',wallH:2.6,pitch:16},
  {x:2775,y:835,wall:'pyellow',roofc:'dgrey',kind:'house',wallH:5.6,pitch:28,roof:'hip'},{x:3044,y:3084,wall:'falu',roofc:'black',kind:'big',wallH:3.2,pitch:0}];
// v60: Skarpö houses checked against Google Street View (Sep 2010 on the side roads, Sep 2022 on Skarpövägen): wall colour, roof colour,
// storeys and roof shape for each house that can be seen from the road. Put first so these win over the random style.
HOUSE_OV.unshift(
  {x:1321.2,y:-1343.5,wall:'yellow',roofc:'tile',wallH:2.8,kind:'house'},
  {x:1351.1,y:-1325.2,wall:'yellow',roofc:'grey',wallH:2.75,kind:'house'},
  {x:1394.1,y:-1311.0,wall:'pyellow',roofc:'dgrey',wallH:6.4,pitch:38.0,kind:'house'},
  {x:1413.3,y:-1375.6,wall:'cream',roofc:'redm',wallH:5.6,pitch:32.0,kind:'house'},
  {x:1454.6,y:-1331.5,wall:'falu',roofc:'black',wallH:5.6,kind:'house'},
  {x:1493.2,y:-1307.0,wall:'cream',roofc:'dgrey',wallH:5.6,kind:'house'},
  {x:1610.6,y:-1265.5,wall:'yellow',roofc:'black',wallH:3.5,pitch:30.0,kind:'house'},
  {x:1640.4,y:-1201.1,wall:'falu',roofc:'black',wallH:2.75,kind:'house'},
  {x:1668.2,y:-1191.4,wall:'falu',roofc:'black',wallH:5.6,pitch:40.0,kind:'house'},
  {x:2376.4,y:-759.6,wall:'falu',roofc:'black',wallH:5.6,pitch:30.0,kind:'house'},
  {x:2410.7,y:-735.4,wall:'falu',roofc:'black',wallH:5.6,pitch:30.0,kind:'house'},
  {x:2717.5,y:-1051.0,wall:'falu',roofc:'black',wallH:5.6,pitch:36.0,kind:'house'},
  {x:2745.2,y:-1097.9,wall:'white',roofc:'tile',wallH:2.4,pitch:20.0,kind:'shed'},
  {x:2720.6,y:-1115.1,wall:'yellow',roofc:'black',wallH:2.6,pitch:18.0,kind:'house'},
  {x:2722.9,y:-1123.6,wall:'yellow',roofc:'black',wallH:2.6,pitch:18.0,kind:'house'},
  {x:2738.7,y:-1128.3,wall:'yellow',roofc:'black',wallH:4.4,pitch:42.0,kind:'house'},
  {x:1523.8,y:-1335.6,wall:'yellow',roofc:'tile',wallH:5.0,pitch:40.0,kind:'house'},
  {x:1538.3,y:-1073.9,wall:'falu',roofc:'grey',wallH:2.6,pitch:24.0,kind:'shed'},
  {x:1582.8,y:-1203.2,wall:'sage',roofc:'tile',wallH:2.6,pitch:26.0,kind:'shed'},
  {x:1543.5,y:-1172.2,wall:'falu',roofc:'dgrey',wallH:3.5,pitch:38.0,kind:'house'},
  {x:1537.8,y:-1032.6,wall:'falu',roofc:'dgrey',wallH:5.6,pitch:40.0,kind:'house'},
  {x:1554.7,y:-1403.1,wall:'falu',roofc:'black',wallH:3.6,pitch:40.0,kind:'house'},
  {x:1610.0,y:-1411.7,wall:'grey',roofc:'grey',wallH:2.8,pitch:24.0,kind:'house'},
  {x:1587.6,y:-1447.3,wall:'lgreyblue',roofc:'grey',wallH:4.8,pitch:40.0,kind:'house'},
  {x:1642.5,y:-1405.0,wall:'falu',roofc:'black',wallH:2.75,pitch:28.0,kind:'house'},
  {x:1652.3,y:-1355.8,wall:'falu',roofc:'black',wallH:5.6,pitch:36.0,kind:'house'},
  {x:1700.8,y:-1366.4,wall:'cream',roofc:'tile',wallH:3.6,pitch:42.0,kind:'house'},
  {x:1699.5,y:-1323.9,wall:'yellow',roofc:'tile',wallH:3.6,pitch:40.0,kind:'house'},
  {x:1233.4,y:-1154.0,wall:'falu',roofc:'black',wallH:5.6,pitch:36.0,kind:'house'},
  {x:1212.2,y:-1113.8,wall:'yellow',roofc:'black',wallH:5.6,pitch:34.0,kind:'house'},
  {x:1270.8,y:-1057.9,wall:'brown',roofc:'black',wallH:3.6,pitch:34.0,kind:'house'},
  {x:1269.2,y:-1038.2,wall:'falu',roofc:'black',wallH:5.6,pitch:26.0,kind:'house'},
  {x:1248.1,y:-1164.6,wall:'falu',roofc:'tile',wallH:2.8,pitch:28.0,kind:'house'},
  {x:1250.4,y:-1192.2,wall:'white',roofc:'black',wallH:5.6,pitch:30.0,kind:'house'},
  {x:1283.0,y:-1228.9,wall:'cream',roofc:'tile',wallH:3.8,pitch:40.0,kind:'house'},
  {x:1357.7,y:-1233.8,wall:'yellow',roofc:'redm',wallH:2.9,pitch:10.0,kind:'shed'},
  {x:1387.4,y:-1248.8,wall:'yellow',roofc:'brown',wallH:5.6,pitch:40.0,kind:'house'},
  {x:1409.7,y:-1105.8,wall:'brown',roofc:'tile',wallH:3.0,pitch:30.0,kind:'house'},
  {x:1395.4,y:-1066.0,wall:'falu',roofc:'black',wallH:5.6,pitch:34.0,kind:'house'},
  {x:1414.2,y:-1206.8,wall:'falu',roofc:'black',wallH:2.8,pitch:28.0,kind:'house'},
  {x:1449.6,y:-1081.9,wall:'yellow',roofc:'tile',wallH:3.8,pitch:44.0,kind:'house'},
  {x:2268.8,y:-622.7,wall:'falu',roofc:'tile',wallH:2.8,pitch:26.0,kind:'house'},
  {x:2294.7,y:-598.8,wall:'falu',roofc:'tile',wallH:2.8,pitch:26.0,kind:'house'},
  {x:2331.3,y:-606.0,wall:'grey',roofc:'tile',wallH:5.6,pitch:30.0,kind:'house'},
  {x:2338.3,y:-584.0,wall:'falu',roofc:'tile',wallH:2.8,pitch:26.0,kind:'house'},
  {x:2360.4,y:-481.1,wall:'yellow',roofc:'black',wallH:5.6,pitch:30.0,kind:'house'},
  {x:2388.0,y:-470.1,wall:'yellow',roofc:'tile',wallH:2.8,pitch:26.0,kind:'house'},
  {x:2378.4,y:-683.5,wall:'falu',roofc:'tile',wallH:5.6,pitch:30.0,kind:'house'},
  {x:2371.2,y:-665.4,wall:'falu',roofc:'black',wallH:3.0,pitch:30.0,kind:'house'},
  {x:2445.7,y:-649.8,wall:'falu',roofc:'black',wallH:4.6,pitch:30.0,kind:'house'},
  {x:2470.1,y:-517.9,wall:'yellow',roofc:'tile',wallH:2.4,pitch:22.0,kind:'shed'},
  {x:2491.5,y:-566.6,wall:'falu',roofc:'tile',wallH:2.8,pitch:26.0,kind:'house'},
  {x:1511.7,y:-844.1,wall:'falu',roofc:'black',wallH:4.4,pitch:34.0,roof:'gambrel',kind:'house'},
  {x:1476.9,y:-876.2,wall:'falu',roofc:'redm',wallH:3.6,pitch:34.0,roof:'gambrel',kind:'house'},
  {x:1327.4,y:-859.4,wall:'falu',roofc:'black',wallH:3.0,pitch:26.0,kind:'house'},
  {x:1352.8,y:-807.3,wall:'falu',roofc:'tile',wallH:3.0,pitch:30.0,kind:'house'},
  {x:1233.2,y:-929.7,wall:'yellow',roofc:'tile',wallH:3.4,pitch:34.0,kind:'house'},
  {x:1324.6,y:-943.0,wall:'falu',roofc:'slate',wallH:5.0,pitch:40.0,kind:'house'},
  {x:1425.7,y:-929.5,wall:'falu',roofc:'greenm',wallH:3.6,pitch:44.0,kind:'house'},
  {x:1707.9,y:-805.4,wall:'white',roofc:'grey',wallH:2.8,pitch:12.0,kind:'big'},
  {x:1735.7,y:-804.9,wall:'falu',roofc:'tile',wallH:2.8,pitch:26.0,kind:'house'},
  {x:1785.0,y:-796.7,wall:'falu',roofc:'redm',wallH:4.2,pitch:40.0,kind:'house'},
  {x:1821.4,y:-709.6,wall:'falu',roofc:'tile',wallH:2.8,pitch:28.0,kind:'house'},
  {x:1817.1,y:-785.0,wall:'falu',roofc:'tile',wallH:2.8,pitch:28.0,kind:'house'},
  {x:2263.0,y:-701.0,wall:'falu',roofc:'tile',wallH:2.8,pitch:26.0,kind:'shed'},
  {x:2294.1,y:-677.9,wall:'falu',roofc:'black',wallH:3.0,pitch:28.0,kind:'shed'},
  {x:2316.8,y:-663.7,wall:'falu',roofc:'tile',wallH:5.6,pitch:32.0,kind:'house'},
  {x:2291.5,y:-712.7,wall:'falu',roofc:'tile',wallH:5.6,pitch:34.0,kind:'house'},
  {x:2361.8,y:-695.0,wall:'falu',roofc:'brown',wallH:2.8,pitch:26.0,kind:'shed'},
  {x:2448.7,y:-713.0,wall:'falu',roofc:'grey',wallH:2.8,pitch:24.0,kind:'shed'},
  {x:2460.8,y:-697.1,wall:'falu',roofc:'black',wallH:5.6,pitch:40.0,kind:'house'},
  {x:2475.8,y:-699.1,wall:'yellow',roofc:'tile',wallH:3.6,pitch:36.0,kind:'house'},
  {x:2656.6,y:-826.5,wall:'falu',roofc:'black',wallH:3.4,pitch:34.0,roof:'gambrel',kind:'house'});
function houseOv(b){for(const o of HOUSE_OV)if(Math.hypot(b.cx-o.x,b.cy-o.y)<4)return o;return null}
function styleOf(b){const r=mulberry32(b.seed);const t=b.type,A=b.area;const s={kind:'house',wallH:2.8,pitch:30,roof:'gable',flag:1,wall:0,roofc:0};
  const shed=/shed|garage|carport|hut|^roof$|shelter|farm_auxiliary|bunker|boathouse/.test(t)||A<24;const old=OLDTOWN(b.cx,b.cy);
  if(t==='church'){s.kind='church';s.wallH=8.5;s.pitch=40;s.flag=0;s.wall='white';s.roofc='patina';s.roof='hip'}
  else if(shed){s.kind='shed';s.wallH=2.2+r()*0.5;s.pitch=20+r()*14;s.flag=0;const sea=typeof groundAt==='function'&&groundAt(b.cx,b.cy)<2.6;s.wall=wpick(r,sea?[['falu',88],['white',6],['yellow',6]]:[['falu',70],['brown',12],['grey',8],['white',6],['yellow',4]]);if(sea)s.trim=1;s.roofc=wpick(r,[['black',50],['tile',20],['redm',15],['grey',15]])}
  else if(/industrial|warehouse|retail|service/.test(t)||A>800){s.kind='big';s.wallH=t==='retail'?4.8:6.5;s.pitch=r()<0.5?0:10;s.flag=t==='retail'?1:2;s.wall=wpick(r,[['metal',40],['white',20],['falu',20],['grey',20]]);s.roofc=wpick(r,[['dgrey',50],['black',30],['redm',20]])}
  else if(/apartments|hotel|school|kindergarten|terrace/.test(t)||A>320){const fl=t==='terrace'?2:A>700?4:A>420?3:2;s.kind='apt';s.wallH=fl*2.85+0.2;s.pitch=t==='terrace'?27:20;s.flag=1;s.wall=wpick(r,old?[['yellow',30],['white',25],['cream',25],['pink',10],['ochre',10]]:[['plaster',30],['yellow',20],['brick',20],['white',15],['falu',15]]);s.roofc=wpick(r,[['black',45],['tile',25],['redm',20],['dgrey',10]])}
  else{const rr=r();const fl=A<50?1:old?(rr<0.25?1:rr<0.55?1.5:2):(rr<0.45?1:rr<0.8?1.5:2);s.wallH=fl===1?2.75:fl===1.5?3.5:5.6;s.pitch=fl===1.5?42:24+r()*12;
    s.wall=wpick(r,old?[['yellow',22],['ochre',12],['white',18],['cream',10],['falu',16],['sage',7],['lblue',7],['pink',4],['teal',4]]:[['falu',32],['white',22],['yellow',14],['grey',10],['cream',8],['lblue',5],['green',5],['brown',4]]);
    s.roofc=wpick(r,old?[['black',30],['tile',30],['redm',30],['greenm',5],['dgrey',5]]:[['black',42],['tile',26],['dgrey',14],['redm',10],['brown',5],['greenm',3]]);
    if(r()<0.16)s.roof='hip'}
  if(Math.hypot(b.cx-540,b.cy-10)<120&&s.kind!=='shed'){s.kind='apt';s.flag=0;s.roofc='dgrey';
    if(t==='tower'){s.wall='stone';s.wallH=14;s.pitch=8;s.roof='hip';b.levels=0}else if(t==='castle'){s.wall='salmon';s.wallH=9.5;s.pitch=24;s.roof='gable';b.levels=0}else{s.wall='stone';s.wallH=7;s.pitch=12;s.roof='hip';b.levels=0}}
  if(b.levels>0&&s.kind!=='shed'){s.wallH=b.levels*2.85+0.2}
  if(b.height>0){const rh=b.height-s.wallH;if(rh<0)s.wallH=Math.max(2.2,b.height*0.75)}
  if(b.roof==='flat')s.pitch=0;else if(b.roof==='hipped'||b.roof==='pyramidal')s.roof='hip';else if(b.roof==='gabled')s.roof='gable';
  {const ov=b.ov||houseOv(b);if(ov){if(ov.skip)s.kind='skip';if(ov.wall){s.wall=ov.wall;s.roofc=ov.roofc;if(s.kind==='shed')s.kind='house'}if(ov.kind)s.kind=ov.kind;if(ov.wallH)s.wallH=ov.wallH;if(ov.pitch!=null)s.pitch=ov.pitch;if(ov.roof)s.roof=ov.roof;if(ov.noChim)s.noChim=1;if(ov.flag!=null)s.flag=ov.flag}}
  if(b.custom)s.kind='skip';
  s.wc=lin(WALLC[s.wall]||WALLC.white);s.rc=lin(ROOFC[s.roofc]||ROOFC.black);
  // slight per-house colour variation
  const v=0.92+r()*0.14;s.wc=s.wc.map(x=>x*v);s.rr=r;return s}

function obbOf(pts,n){let best=null;for(let k=0;k<n;k++){const k2=(k+1)%n;const dx=pts[2*k2]-pts[2*k],dy=pts[2*k2+1]-pts[2*k+1];const L=Math.hypot(dx,dy);if(L<0.5)continue;const ux=dx/L,uy=dy/L;
    let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let i=0;i<n;i++){const u=pts[2*i]*ux+pts[2*i+1]*uy,v=-pts[2*i]*uy+pts[2*i+1]*ux;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
    const a=(u1-u0)*(v1-v0);if(!best||a<best.a)best={a,ux,uy,u0,u1,v0,v1}}return best}
// split a right-angled footprint into rectangles (in OBB coordinates)
function rectsOf(b,o){const n=b.n,P=b.pts;const U=[],V=[];
  for(let i=0;i<n;i++){U.push(P[2*i]*o.ux+P[2*i+1]*o.uy);V.push(-P[2*i]*o.uy+P[2*i+1]*o.ux)}
  for(let i=0;i<n;i++){const j=(i+1)%n;const du=Math.abs(U[j]-U[i]),dv=Math.abs(V[j]-V[i]);if(Math.hypot(du,dv)<0.4)continue;if(Math.min(du,dv)>0.14*Math.max(du,dv)&&Math.min(du,dv)>0.35)return null}
  const uniq=a=>{const s=[...a].sort((x,y)=>x-y);const o=[];for(const v of s)if(!o.length||v-o[o.length-1]>0.35)o.push(v);return o};
  const xs=uniq(U),ys=uniq(V);if(xs.length>8||ys.length>8)return null;
  const loc=new Float32Array(2*n);for(let i=0;i<n;i++){loc[2*i]=U[i];loc[2*i+1]=V[i]}
  const nx=xs.length-1,ny=ys.length-1;const inside=[],used=[];for(let j=0;j<ny;j++){inside.push([]);used.push([]);for(let i=0;i<nx;i++){inside[j].push(pip(loc,n,(xs[i]+xs[i+1])/2,(ys[j]+ys[j+1])/2));used[j].push(false)}}
  const R=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(!inside[j][i]||used[j][i])continue;let i2=i;while(i2+1<nx&&inside[j][i2+1]&&!used[j][i2+1])i2++;let j2=j;
    outer:while(j2+1<ny){for(let k=i;k<=i2;k++)if(!inside[j2+1][k]||used[j2+1][k])break outer;j2++}
    for(let jj=j;jj<=j2;jj++)for(let k=i;k<=i2;k++)used[jj][k]=true;R.push({u0:xs[i],u1:xs[i2+1],v0:ys[j],v1:ys[j2+1]})}
  return R.length&&R.length<=6?R:null}

const GRPG=new Map();function grpGround(g){let v=GRPG.get(g);if(v)return v;let a=1e9,b=-1e9;for(const q of BLD){if(!q.ov||q.ov.g!==g)continue;for(let i=0;i<q.n;i++){const h=groundAt(q.pts[2*i],q.pts[2*i+1]);a=Math.min(a,h);b=Math.max(b,h)}}v=[a,b];GRPG.set(g,v);return v}
function addBuilding(b,W,Rf){const s=styleOf(b);const r=s.rr;const P=b.pts,n=b.n;if(s.kind==='skip')return;
  let gmin=1e9,gmax=-1e9;if(b.ov&&b.ov.g){[gmin,gmax]=grpGround(b.ov.g)}else for(let i=0;i<n;i++){const g=groundAt(P[2*i],P[2*i+1]);gmin=Math.min(gmin,g);gmax=Math.max(gmax,g)}gmax=Math.max(gmax,0.6);
  const floor0=Math.max(0.7,(gmin+gmax)/2+(s.kind==='shed'?0.1:0.35));const top=floor0+s.wallH;const yb=Math.min(gmin,floor0)-0.6;b.floor0=floor0;b.top=top;b.gmax=gmax;
  const seed=(b.seed%997)/997;const fl=s.flag;
  // walls along the real outline
  for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P[2*i],ay=P[2*i+1],bx=P[2*j],by=P[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<0.05)continue;const nx=(by-ay)/L,nz=-(bx-ax)/L;
    const ex=[L,s.wallH,seed,fl];W.quad([ax,yb,ay],[bx,yb,by],[bx,top,by],[ax,top,ay],s.wc,[0,yb-floor0],[L,yb-floor0],[L,top-floor0],[0,top-floor0],ex,[nx,0,nz])}
  // white corner boards, as on most Swedish wooden houses
  if((s.kind==='house'||s.kind==='shed')&&s.wall!=='white'&&s.wall!=='brick'){const cc=lin(0xf0eee6),cw=s.kind==='shed'?0.13:0.17;
    for(let i=0;i<n;i++){const h=(i+n-1)%n,j=(i+1)%n;const px=P[2*i],py=P[2*i+1];const d1x=px-P[2*h],d1y=py-P[2*h+1],L1=Math.hypot(d1x,d1y),d2x=P[2*j]-px,d2y=P[2*j+1]-py,L2=Math.hypot(d2x,d2y);if(L1<0.6||L2<0.6)continue;
      const ux=d1x/L1,uy=d1y/L1,vx=d2x/L2,vy=d2y/L2;if(ux*vx+uy*vy>0.9)continue;const n1x=uy,n1y=-ux,n2x=vy,n2y=-vx,e=0.035;
      W.quad([px-ux*cw+n1x*e,yb,py-uy*cw+n1y*e],[px+n1x*e,yb,py+n1y*e],[px+n1x*e,top,py+n1y*e],[px-ux*cw+n1x*e,top,py-uy*cw+n1y*e],cc,[500,0],[500,0],[500,0],[500,0],NOEX,[n1x,0,n1y]);
      W.quad([px+n2x*e,yb,py+n2y*e],[px+vx*cw+n2x*e,yb,py+vy*cw+n2y*e],[px+vx*cw+n2x*e,top,py+vy*cw+n2y*e],[px+n2x*e,top,py+n2y*e],cc,[500,0],[500,0],[500,0],[500,0],NOEX,[n2x,0,n2y])}}
  // roofs
  const o=obbOf(P,n);const rectish=o&&b.area/o.a>0.88;let rects=null;
  if(s.pitch>0&&o){if(rectish)rects=[{u0:o.u0,u1:o.u1,v0:o.v0,v1:o.v1}];else rects=rectsOf(b,o)}
  if(rects){for(const R of rects){const du=R.u1-R.u0,dv=R.v1-R.v0;if(Math.min(du,dv)<1.6)continue;addRoof(W,Rf,o,R,s,top,seed,du>=dv)}
    if(!rectish)flatCap(Rf,b,top-0.05,s.rc)}
  else{flatCap(Rf,b,top,s.rc.map(x=>x*0.8));const parapet=s.kind==='big'||s.kind==='apt'?0.5:0.25;for(let i=0;i<n;i++){const j=(i+1)%n;const ax=P[2*i],ay=P[2*i+1],bx=P[2*j],by=P[2*j+1];const L=Math.hypot(bx-ax,by-ay);if(L<0.05)continue;W.quad([ax,top,ay],[bx,top,by],[bx,top+parapet,by],[ax,top+parapet,ay],s.wc.map(x=>x*0.9),[0,0],[L,0],[L,0],[0,0],[1e3,0,seed,0],[(by-ay)/L,0,-(bx-ax)/L])}}
  // chimney
  if(s.kind==='house'&&rects&&!s.noChim&&r()<0.65){const R=rects[0];const along=(R.u1-R.u0)>=(R.v1-R.v0);const cu=lerp(R.u0,R.u1,along?0.3+r()*0.4:0.5),cv=lerp(R.v0,R.v1,along?0.5:0.3+r()*0.4);const half=(along?(R.v1-R.v0):(R.u1-R.u0))/2;const ridge=top+half*Math.tan(s.pitch*Math.PI/180);
    const cx=cu*o.ux-cv*o.uy,cy=cu*o.uy+cv*o.ux;box(W,cx,cy,0.55,0.55,top,ridge+0.8,o,r()<0.5?lin(0x8e4a34):lin(0xcfcac0))}}
function box(W,cx,cy,sx,sy,y0,y1,o,col){const ux=o.ux,uy=o.uy,vx=-o.uy,vy=o.ux;const c=[];for(const [a,bb] of [[-1,-1],[1,-1],[1,1],[-1,1]])c.push([cx+ux*a*sx/2+vx*bb*sy/2,cy+uy*a*sx/2+vy*bb*sy/2]);
  for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];W.quad([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],col,[500,0],[500,0],[500,0],[500,0],NOEX,[(p[0]+q[0])/2-cx,0,(p[1]+q[1])/2-cy])}
  W.quad([c[0][0],y1,c[0][1]],[c[3][0],y1,c[3][1]],[c[2][0],y1,c[2][1]],[c[1][0],y1,c[1][1]],col.map(x=>x*0.5),[500,0],[500,0],[500,0],[500,0],NOEX)}
function addRoof(W,Rf,o,R,s,top,seed,alongU){const ux=o.ux,uy=o.uy,vx=-o.uy,vy=o.ux;const P=(u,v,y)=>[u*ux+v*vx,y,u*uy+v*vy];
  // local frame: a = along ridge, c = across
  let a0,a1,c0,c1;if(alongU){a0=R.u0;a1=R.u1;c0=R.v0;c1=R.v1}else{a0=R.v0;a1=R.v1;c0=R.u0;c1=R.u1}
  const Q=alongU?(a,c,y)=>P(a,c,y):(a,c,y)=>P(c,a,y);
  const half=(c1-c0)/2,cm=(c0+c1)/2;let pitch=s.pitch;if(half*Math.tan(pitch*Math.PI/180)>6)pitch=Math.atan(6/half)*180/Math.PI;const tp=Math.tan(pitch*Math.PI/180);
  const ridge=top+half*tp,eo=s.kind==='big'?0.25:0.5,go=s.kind==='big'?0.2:0.35;const eaveY=top-eo*tp;
  if(s.roof==='gambrel'){const ki=half*0.3,lT=Math.tan(62*Math.PI/180),uT=Math.tan(Math.min(s.pitch,32)*Math.PI/180),eo2=0.3,kY=top+ki*lT,rY=kY+(half-ki)*uT,eY=top-eo2*lT,A0=a0-go,A1=a1+go,rc=s.rc;
    const s1=Math.hypot(ki+eo2,(ki+eo2)*lT),s2=Math.hypot(half-ki,(half-ki)*uT),t=(s1+s2)/2,m=s2/2;
    Rf.quad(Q(A1,c1+eo2,eY),Q(A0,c1+eo2,eY),Q(A0,c1-ki,kY),Q(A1,c1-ki,kY),rc,[A1/2,t],[A0/2,t],[A0/2,m],[A1/2,m]);Rf.quad(Q(A0,c0-eo2,eY),Q(A1,c0-eo2,eY),Q(A1,c0+ki,kY),Q(A0,c0+ki,kY),rc,[A0/2,t],[A1/2,t],[A1/2,m],[A0/2,m]);
    Rf.quad(Q(A1,c1-ki,kY),Q(A0,c1-ki,kY),Q(A0,cm,rY),Q(A1,cm,rY),rc,[A1/2,m],[A0/2,m],[A0/2,0],[A1/2,0]);Rf.quad(Q(A0,c0+ki,kY),Q(A1,c0+ki,kY),Q(A1,cm,rY),Q(A0,cm,rY),rc,[A0/2,m],[A1/2,m],[A1/2,0],[A0/2,0]);
    const wc=s.wc,ex=[1e3,0,seed,0];for(const [a,sg] of [[a0,-1],[a1,1]]){const q0=Q(a,cm,0),q1=Q(a+sg,cm,0),nn=[q1[0]-q0[0],0,q1[2]-q0[2]];const p1=Q(a,c0,top),p2=Q(a,c1,top),k1=Q(a,c1-ki,kY),k0=Q(a,c0+ki,kY),pr=Q(a,cm,rY);
      W.tri(p1,p2,k1,wc,[500,0],[500,0],[500,0],ex,nn);W.tri(p1,k1,k0,wc,[500,0],[500,0],[500,0],ex,nn);W.tri(k0,k1,pr,wc,[500,0],[500,0],[500,0],ex,nn)}return}
  const hip=s.roof==='hip'&&(a1-a0)>(c1-c0)*0.8;const ra0=hip?a0+Math.min(half,(a1-a0)/2-0.01):a0-go,ra1=hip?a1-Math.min(half,(a1-a0)/2-0.01):a1+go;
  const A0=a0-go,A1=a1+go;const rc=s.rc;const sl=Math.hypot(half+eo,(half+eo)*tp);
  // two main slopes (trapezoids when hipped)
  Rf.quad(Q(A1,c1+eo,eaveY),Q(A0,c1+eo,eaveY),Q(ra0,cm,ridge),Q(ra1,cm,ridge),rc,[A1/2,sl/2],[A0/2,sl/2],[ra0/2,0],[ra1/2,0]);
  Rf.quad(Q(A0,c0-eo,eaveY),Q(A1,c0-eo,eaveY),Q(ra1,cm,ridge),Q(ra0,cm,ridge),rc,[A0/2,sl/2],[A1/2,sl/2],[ra1/2,0],[ra0/2,0]);
  if(hip){Rf.tri(Q(A0,c1+eo,eaveY),Q(A0,c0-eo,eaveY),Q(ra0,cm,ridge),rc,[0,0],[(c1-c0+2*eo)/2,0],[(c1-c0)/4,sl/2]);
    Rf.tri(Q(A1,c0-eo,eaveY),Q(A1,c1+eo,eaveY),Q(ra1,cm,ridge),rc,[0,0],[(c1-c0+2*eo)/2,0],[(c1-c0)/4,sl/2])}
  else{// gable walls (no windows) + barge boards
    const wc=s.wc,ex=[1e3,0,seed,0];
    for(const [a,sg] of [[a0,-1],[a1,1]]){const p1=Q(a,c0,top),p2=Q(a,c1,top),p3=Q(a,cm,ridge);const q0=Q(a,cm,0),q1=Q(a+sg,cm,0);
      W.tri(p1,p2,p3,wc,[500,0],[500,0],[500,0],ex,[q1[0]-q0[0],0,q1[2]-q0[2]])}}}
function triN(a,b,c){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;return [nx/l,ny/l,nz/l]}
function flatCap(Rf,b,y,col){const pts=[];for(let i=0;i<b.n;i++)pts.push(new THREE.Vector2(b.pts[2*i],b.pts[2*i+1]));let tris;try{tris=THREE.ShapeUtils.triangulateShape(pts,[])}catch(e){return}
  for(const t of tris){const a=pts[t[0]],c=pts[t[1]],d=pts[t[2]];Rf.tri([a.x,y,a.y],[d.x,y,d.y],[c.x,y,c.y],col,[a.x/2,a.y/2],[d.x/2,d.y/2],[c.x/2,c.y/2])}}

// ================= building cells =================
const BC=200,BLD_R=1500,BLD_DROP=1800;const bcells=new Map();
const bcellList=new Map();
function indexBCells(){for(const b of BLD){const k=gk(Math.floor(b.cx/BC),Math.floor(b.cy/BC));let a=bcellList.get(k);if(!a){a=[];bcellList.set(k,a)}a.push(b)}}
function makeBCell(k){const list=bcellList.get(k);const W=new GB(4),Rf=new GB();for(const b of list)addBuilding(b,W,Rf);const grp=new THREE.Group();const disp=[];
  if(!W.empty){const g=W.geo('aUvF');const m=new THREE.Mesh(g,M_WALL);m.castShadow=m.receiveShadow=true;grp.add(m);disp.push(g)}
  if(!Rf.empty){const g=Rf.geo('uv');const m=new THREE.Mesh(g,M_ROOF);m.castShadow=m.receiveShadow=true;grp.add(m);disp.push(g)}
  scene.add(grp);return {grp,disp}}
function updateBCells(px,py,budgetMs,force){const t0=performance.now();const want=[];
  for(const [k,list] of bcellList){const ci=gkI(k),cj=gkJ(k);const cx=(ci+0.5)*BC,cy=(cj+0.5)*BC;const d=Math.hypot(cx-px,cy-py);
    if(d<BLD_R&&!bcells.has(k))want.push([d,k]);else if(d>BLD_DROP&&bcells.has(k)){const c=bcells.get(k);scene.remove(c.grp);c.disp.forEach(x=>x.dispose());bcells.delete(k)}}
  want.sort((a,b)=>a[0]-b[0]);let n=0;for(const [d,k] of want){if(!force&&performance.now()-t0>budgetMs&&n>0)break;bcells.set(k,makeBCell(k));n++}return want.length-n}
