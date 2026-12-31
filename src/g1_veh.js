
// ================= detailed vehicles: cars as lofted shells with glass, interiors, textured lights, grilles, plates and wheels =================
const VTEX=new Map(),VMAT=new Map(),VGEO=new Map();
function vtex(key,w,h,draw,o){let t=VTEX.get(key);if(t)return t;const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);t=new THREE.CanvasTexture(c);
  t.colorSpace=o&&o.lin?THREE.NoColorSpace:THREE.SRGBColorSpace;t.anisotropy=ANISO;if(o&&o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}VTEX.set(key,t);return t}
function vmat(key,make){let m=VMAT.get(key);if(!m){m=make();ENV_MATS.push(m);VMAT.set(key,m)}return m}
function vgeo(key,make){let g=VGEO.get(key);if(!g){g=make();VGEO.set(key,g)}return g}
// a box with rounded edges (r), centred
function rboxGeo(w,h,d,r){r=Math.min(r,w/2-0.001,h/2-0.001,d/2-0.001);const sh=new THREE.Shape();const x0=-w/2+r,x1=w/2-r,y0=-h/2+r,y1=h/2-r;sh.moveTo(x0,y0);sh.lineTo(x1,y0);sh.lineTo(x1,y1);sh.lineTo(x0,y1);sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(0.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:4});g.translate(0,0,-(d-2*r)/2);g.computeVertexNormals();return g}
function rbox(w,h,d,r,m,x,y,z){const o=new THREE.Mesh(rboxGeo(w,h,d,r),m);o.position.set(x||0,y||0,z||0);return o}
function vplane(w,h,m,x,y,z,ry){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry||0;return o}
function vtube(pts,r,m,seg,rs){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])));return new THREE.Mesh(new THREE.TubeGeometry(c,seg||Math.max(4,pts.length*5),r,rs||8,false),m)}
function vcyl(r0,r1,h,m,seg){return new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,seg||12),m)}
const VM={
  blackP:()=>vmat('blackP',()=>new THREE.MeshStandardMaterial({color:0x17181a,roughness:0.62,metalness:0})),
  rubber:()=>vmat('rubber',()=>new THREE.MeshStandardMaterial({color:0x0e0e10,roughness:0.85})),
  under:()=>vmat('under',()=>new THREE.MeshStandardMaterial({color:0x0b0b0c,roughness:0.95})),
  chrome:()=>vmat('chrome',()=>new THREE.MeshStandardMaterial({color:0xd6dade,roughness:0.12,metalness:1})),
  alu:()=>vmat('alu',()=>new THREE.MeshStandardMaterial({color:0xb4b8bc,roughness:0.32,metalness:0.85})),
  glass:()=>vmat('carglass',()=>{const m=new THREE.MeshStandardMaterial({color:0x2a343a,roughness:0.04,metalness:0.3,transparent:true,opacity:0.5,depthWrite:false,side:THREE.DoubleSide});m.userData.envK=1.6;return m}),
  amber:()=>vmat('amber',()=>new THREE.MeshStandardMaterial({color:0xe08a1c,roughness:0.15,metalness:0.1,emissive:0x2a1000})),
  mirror:()=>vmat('mirrorG',()=>new THREE.MeshStandardMaterial({color:0x9aa4ac,roughness:0.02,metalness:1}))};
// ---- canvas textures ----
function plateText(seed){const L='ABCDEFGHJKLMNOPRSTUWXYZ';const r=mulberry32(seed>>>0);let s='';for(let i=0;i<3;i++)s+=L[Math.floor(r()*L.length)];s+=' ';for(let i=0;i<3;i++)s+=Math.floor(r()*10);return s}
function plateMat(txt){return vmat('plate:'+txt,()=>new THREE.MeshStandardMaterial({roughness:0.45,metalness:0.1,map:vtex('plate:'+txt,256,56,(x,w,h)=>{
  x.fillStyle='#f4f3ec';x.fillRect(0,0,w,h);x.strokeStyle='#111';x.lineWidth=4;x.strokeRect(3,3,w-6,h-6);x.fillStyle='#121212';x.font='bold 40px "Arial Narrow",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+2);
  x.fillStyle='rgba(0,0,0,0.12)';for(let i=0;i<40;i++)x.fillRect(Math.random()*w,Math.random()*h,2,1)})}))}
// headlight lens: a reflector bowl behind ribbed glass
function headTex(kind){return vtex('head:'+kind,256,128,(x,w,h)=>{x.fillStyle='#3a3e42';x.fillRect(0,0,w,h);
  const bowl=(cx,cy,rx,ry)=>{const g=x.createRadialGradient(cx,cy,2,cx,cy,Math.max(rx,ry));g.addColorStop(0,'#ffffff');g.addColorStop(0.18,'#e6eaee');g.addColorStop(0.55,'#9aa2aa');g.addColorStop(1,'#5a6168');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,TAU);x.fill()};
  if(kind==='round'){bowl(w/2,h/2,h*0.46,h*0.46)}else{x.fillStyle='#8a929a';x.fillRect(4,4,w-8,h-8);bowl(w*0.36,h/2,w*0.3,h*0.42);bowl(w*0.78,h/2,w*0.16,h*0.36)}
  x.strokeStyle='rgba(255,255,255,0.35)';x.lineWidth=1;for(let i=0;i<w;i+=7){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let j=0;j<h;j+=9){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}
  x.strokeStyle='#1a1c1e';x.lineWidth=6;if(kind==='round'){x.beginPath();x.arc(w/2,h/2,h*0.48,0,TAU);x.stroke()}else x.strokeRect(2,2,w-4,h-4)})}
const M_HEAD2=new THREE.MeshStandardMaterial({color:0xffffff,map:headTex('rect'),emissive:0xfff0c0,emissiveMap:headTex('rect'),emissiveIntensity:0,roughness:0.08,metalness:0.2});
const M_HEAD3=new THREE.MeshStandardMaterial({color:0xffffff,map:headTex('round'),emissive:0xfff0c0,emissiveMap:headTex('round'),emissiveIntensity:0,roughness:0.08,metalness:0.2});
ENV_MATS.push(M_HEAD2,M_HEAD3);
// tail light cluster: red, amber and white (reversing) sections with a fine prism pattern
function tailTex(kind){return vtex('tail:'+kind,128,128,(x,w,h)=>{const seg=kind==='tall'?[['#a8130f',0,0.62],['#e07a10',0.62,0.82],['#e8e4dc',0.82,1]]:kind==='band'?[['#a8130f',0,0.7],['#e8e4dc',0.7,0.85],['#e07a10',0.85,1]]:[['#a8130f',0,0.75],['#e07a10',0.75,1]];
  for(const [c,a,b] of seg){if(kind==='tall'){x.fillStyle=c;x.fillRect(0,a*h,w,(b-a)*h)}else{x.fillStyle=c;x.fillRect(a*w,0,(b-a)*w,h)}}
  x.fillStyle='rgba(255,255,255,0.16)';for(let i=0;i<w;i+=6)for(let j=(i/6)%2*3;j<h;j+=6)x.fillRect(i,j,3,3);x.strokeStyle='#101010';x.lineWidth=5;x.strokeRect(1,1,w-2,h-2);
  x.strokeStyle='rgba(0,0,0,0.6)';x.lineWidth=2;for(const [,a] of seg){if(a<=0)continue;x.beginPath();if(kind==='tall'){x.moveTo(0,a*h);x.lineTo(w,a*h)}else{x.moveTo(a*w,0);x.lineTo(a*w,h)}x.stroke()}})}
const M_TAIL2={};for(const k of ['tall','band','wide'])M_TAIL2[k]=new THREE.MeshStandardMaterial({color:0xffffff,map:tailTex(k),emissive:0xff2a10,emissiveMap:tailTex(k),emissiveIntensity:0,roughness:0.15,metalness:0.1});
// radiator grilles in different styles, with a plain round badge (no makers' logos)
function grilleTex(kind){return vtex('grille:'+kind,256,96,(x,w,h)=>{x.fillStyle='#0c0d0e';x.fillRect(0,0,w,h);
  const chromeFrame=kind!=='saab'&&kind!=='golf'&&kind!=='opel';
  if(kind==='v240'||kind==='v145'||kind==='merc'||kind==='amazon'){x.fillStyle='#b8bec4';for(let i=10;i<w-6;i+=kind==='merc'?11:8)x.fillRect(i,6,3,h-12);if(kind==='amazon'){for(let j=10;j<h-6;j+=10)x.fillRect(6,j,w-12,2)}}
  else if(kind==='v740'){x.fillStyle='#9aa0a6';for(let j=8;j<h-6;j+=9)x.fillRect(8,j,w-16,3)}
  else{x.fillStyle='#2a2c2e';for(let j=10;j<h-6;j+=12)x.fillRect(8,j,w-16,5)}
  if(chromeFrame){x.strokeStyle='#d8dde2';x.lineWidth=7;x.strokeRect(3,3,w-6,h-6)}
  x.fillStyle='#c8ccd0';x.beginPath();x.arc(w/2,h/2,13,0,TAU);x.fill();x.fillStyle='#24384e';x.beginPath();x.arc(w/2,h/2,9,0,TAU);x.fill()})}
// tyre tread and sidewall
function treadTex(){return vtex('tread',512,128,(x,w,h)=>{x.fillStyle='#151516';x.fillRect(0,0,w,h);x.fillStyle='#232325';x.fillRect(0,h*0.32,w,h*0.36);x.fillStyle='#0a0a0b';
  for(let i=0;i<48;i++){const u=i/48*w;x.fillRect(u,h*0.34,w/48*0.42,h*0.13);x.fillRect(u+w/96,h*0.53,w/48*0.42,h*0.13)}x.fillRect(0,h*0.495,w,2);
  x.fillStyle='rgba(255,255,255,0.05)';x.font='bold 10px sans-serif';for(let i=0;i<4;i++){x.fillText('RADIAL TUBELESS',i*w/4+10,h*0.18);x.fillText('185/70 R14',i*w/4+30,h*0.9)}},{rep:false})}
// wheel faces: steel rims, hub caps and alloy patterns (alpha cut-outs)
function wheelTex(kind){return vtex('wheel:'+kind,256,256,(x,w,h)=>{const c=w/2;x.clearRect(0,0,w,h);const disc=(r,col)=>{x.fillStyle=col;x.beginPath();x.arc(c,c,r,0,TAU);x.fill()};
  const grad=(r0,r1,a,b)=>{const g=x.createRadialGradient(c,c,r0,c,c,r1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  if(kind==='steel'){disc(127,'#2a2b2d');disc(118,grad(30,118,'#8e9296','#5e6266'));x.fillStyle='#161718';for(let i=0;i<4;i++){const a=i/4*TAU+0.4;x.beginPath();x.ellipse(c+Math.cos(a)*74,c+Math.sin(a)*74,20,13,a,0,TAU);x.fill()}disc(40,grad(5,40,'#c8ccd0','#7e8286'));for(let i=0;i<4;i++){const a=i/4*TAU;disc(0,'#000');x.fillStyle='#2a2a2a';x.beginPath();x.arc(c+Math.cos(a)*26,c+Math.sin(a)*26,5,0,TAU);x.fill()}}
  else if(kind==='hubcap'){disc(127,'#2a2b2d');disc(120,grad(10,120,'#dfe2e5','#9a9ea2'));x.strokeStyle='#5a5e62';x.lineWidth=3;for(let i=0;i<24;i++){const a=i/24*TAU;x.beginPath();x.moveTo(c+Math.cos(a)*50,c+Math.sin(a)*50);x.lineTo(c+Math.cos(a)*112,c+Math.sin(a)*112);x.stroke()}disc(48,grad(5,48,'#f0f2f4','#a4a8ac'));disc(22,'#3a3c3e')}
  else if(kind==='hubcapC'){disc(127,'#2a2b2d');disc(118,'#3c3e40');disc(84,grad(10,84,'#ffffff','#9aa0a6'));disc(30,grad(4,30,'#e8ecf0','#80868c'))}
  else{disc(127,'#3a3c3e');const n=kind==='alloy5'?5:kind==='turbine'?12:kind==='alloy15'?15:kind==='alloyV'?6:8;disc(119,grad(60,119,'#d4d8dc','#a8acb0'));
    x.globalCompositeOperation='destination-out';
    for(let i=0;i<n;i++){const a=i/n*TAU;x.beginPath();if(kind==='alloy15'){x.arc(c+Math.cos(a)*80,c+Math.sin(a)*80,13,0,TAU)}else if(kind==='turbine'){x.moveTo(c+Math.cos(a)*44,c+Math.sin(a)*44);x.quadraticCurveTo(c+Math.cos(a+0.4)*90,c+Math.sin(a+0.4)*90,c+Math.cos(a+0.12)*108,c+Math.sin(a+0.12)*108);x.lineTo(c+Math.cos(a+0.38)*108,c+Math.sin(a+0.38)*108);x.quadraticCurveTo(c+Math.cos(a+0.55)*70,c+Math.sin(a+0.55)*70,c+Math.cos(a+0.2)*44,c+Math.sin(a+0.2)*44)}
      else{const da=Math.PI/n*0.62;x.moveTo(c+Math.cos(a-da*0.55)*46,c+Math.sin(a-da*0.55)*46);x.lineTo(c+Math.cos(a-da)*106,c+Math.sin(a-da)*106);x.arc(c,c,106,a-da,a+da);x.lineTo(c+Math.cos(a+da*0.55)*46,c+Math.sin(a+da*0.55)*46);x.closePath()}x.fill()}
    x.globalCompositeOperation='source-over';disc(36,grad(4,36,'#e4e8ec','#8e9296'));x.fillStyle='#222';for(let i=0;i<(n%5?4:5);i++){const a=i/(n%5?4:5)*TAU;x.beginPath();x.arc(c+Math.cos(a)*24,c+Math.sin(a)*24,4,0,TAU);x.fill()}}
  // the rim lip and a little brake dust
  x.strokeStyle='rgba(60,52,44,0.35)';x.lineWidth=8;x.beginPath();x.arc(c,c,112,0,TAU);x.stroke()})}
// body detail map: white with panel gaps, door shut lines, fuel flap and road grime low down (multiplied by the paint colour)
function bodyTex(key,P,S,geo){return vtex('body:'+key,1024,512,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);const hl=P.L/2,U=xx=>(xx+hl)/P.L*w;
  for(const side of [0,1]){const V=k=>(side*0.5+k/24)*h;
    // grime: darker along the sills and low on the doors
    const g=x.createLinearGradient(0,V(0),0,V(4.2));g.addColorStop(0,'rgba(70,60,50,0.55)');g.addColorStop(1,'rgba(70,60,50,0)');x.fillStyle=g;x.fillRect(0,V(0),w,V(4.2)-V(0));
    x.strokeStyle='rgba(10,10,12,0.75)';x.lineWidth=2.2;const vline=(xx,k0,k1)=>{x.beginPath();x.moveTo(U(xx),V(k0));x.lineTo(U(xx),V(k1));x.stroke()};const hline=(x0,x1,k)=>{x.beginPath();x.moveTo(U(x0),V(k));x.lineTo(U(x1),V(k));x.stroke()};
    for(const d of geo.doorLines)vline(d,1.4,7.6);
    hline(P.ws+0.02,hl-0.06,7.15);vline(hl-0.08,7.2,12);
    if(P.tail==='sedan'){hline(-hl+0.06,P.rg-0.04,7.15);vline(P.rg-0.06,7.2,12)}
    // door handles' recesses
    x.fillStyle='rgba(0,0,0,0.25)';for(const d of geo.handles)x.fillRect(U(d)-10,V(6.05),22,5);
    if(side===0){x.strokeStyle='rgba(10,10,12,0.6)';x.lineWidth=1.6;x.strokeRect(U(geo.fuelX)-8,V(4.6),16,V(5.6)-V(4.6))}}
  // fine orange-peel noise
  x.fillStyle='rgba(0,0,0,0.025)';for(let i=0;i<4000;i++)x.fillRect(Math.random()*w,Math.random()*h,2,2)})}
// ---- the body shell ----
const CAR_STYLE={
  'Volvo 240':{hl:'rect2',bump:'black',grille:'v240',doors:4,cr:0.07,th:0.15,wheel:'hubcap',crown:0.03,flaps:1,tl:'tall'},
  'Volvo 240 kombi':{hl:'rect2',bump:'black',grille:'v240',doors:4,cr:0.07,th:0.15,wheel:'steel',crown:0.03,flaps:1,rails:1,tl:'tall'},
  'Volvo 740':{hl:'rect',bump:'black',grille:'v740',doors:4,cr:0.06,th:0.16,wheel:'alloyV',crown:0.03,flaps:1,tl:'band'},
  'Volvo 940':{hl:'rect',bump:'body',grille:'v740',doors:4,cr:0.07,th:0.16,wheel:'alloy5',crown:0.035,flaps:1,tl:'band'},
  'Volvo 145':{hl:'rect2',bump:'chrome',grille:'v145',doors:4,cr:0.08,th:0.15,wheel:'steel',crown:0.03,rails:1,tl:'tall'},
  'Volvo Amazon':{hl:'round',bump:'chrome',grille:'amazon',doors:4,cr:0.3,th:0.2,wheel:'hubcapC',crown:0.07,tl:'wide'},
  'Saab 900':{hl:'wide',bump:'black',grille:'saab',doors:3,cr:0.24,th:0.2,wheel:'turbine',crown:0.06,tl:'band'},
  'Saab 9000':{hl:'wide',bump:'body',grille:'saab',doors:5,cr:0.16,th:0.17,wheel:'alloy5',crown:0.04,tl:'band'},
  'Saab 99':{hl:'rect',bump:'black',grille:'saab',doors:2,cr:0.26,th:0.2,wheel:'steel',crown:0.06,tl:'wide'},
  'Saab 96':{hl:'round',bump:'chrome',grille:'amazon',doors:2,cr:0.5,th:0.24,wheel:'hubcapC',crown:0.1,tl:'wide'},
  'VW Golf':{hl:'round',bump:'black',grille:'golf',doors:3,cr:0.1,th:0.15,wheel:'steel',crown:0.03,tl:'wide'},
  'Mercedes 230E':{hl:'rect',bump:'body',grille:'merc',doors:4,cr:0.13,th:0.16,wheel:'alloy15',crown:0.04,tl:'band'},
  'Opel Kadett':{hl:'rect',bump:'black',grille:'opel',doors:3,cr:0.15,th:0.17,wheel:'hubcap',crown:0.035,tl:'band'}};
function carShape(model){const P=CAR_MODELS[model]||CAR_MODELS['Volvo 240'],S=CAR_STYLE[model]||CAR_STYLE['Volvo 240'];
  return vgeo('carShape:'+model,()=>{const hl=P.L/2,W2=P.W/2,r=P.r,off=(P.L-4.6)*0.05,xF=P.wb/2+off,xR=-P.wb/2+off,Ra=r+0.075,sill=0.27;
    const est=P.tail==='estate',hat=P.tail==='hatch';const bp=S.doors>=4?(P.rf+P.rr)/2+0.1:P.rf-(P.rf-P.rr)*0.6;
    const sideTop=x=>{let y;if(x>P.ws){const t=Math.min(1,(x-P.ws)/(hl-0.1-P.ws));y=lerp(P.belt-0.02,P.hood,t)}else if(x>=P.rg||est)y=P.belt;else{const t=clamp((P.rg-x)/(P.rg-(-hl+0.12)),0,1);y=lerp(P.belt,P.trunk,Math.sqrt(t))}
      const e=Math.max(x-(hl-0.1),-hl+0.1-x,0);return y-Math.pow(e/0.1,2)*0.06};
    const gTop=x=>{if(x>=P.ws)return sideTop(x);if(x>P.rf){const t=(P.ws-x)/(P.ws-P.rf);return lerp(sideTop(P.ws),P.roof,Math.pow(t,0.92))}
      if(x>=P.rr){const e=Math.max(0,x-(P.rf-0.1),(P.rr+0.1)-x);return P.roof-Math.pow(e/0.1,2)*0.018}
      if(x>P.rg){const t=(P.rr-x)/(P.rr-P.rg);return lerp(P.roof-0.018,sideTop(P.rg)+0.01,est?Math.pow(t,3):Math.pow(t,1.08))}return sideTop(x)};
    const halfW=x=>{let w=W2;const c=S.cr+0.12;const t=Math.max(0,x-(hl-c),(-hl+c)-x)/c;w-=S.cr*0.55*(1-Math.sqrt(Math.max(0,1-t*t)));return w};
    const topW=x=>{const roofW=W2-S.th;if(x>=P.ws||x<=P.rg)return halfW(x)-0.07;if(x>P.rf){const t=(P.ws-x)/(P.ws-P.rf);return lerp(halfW(x)-0.07,roofW,t)}if(x>=P.rr)return roofW;const t=(P.rr-x)/(P.rr-P.rg);return lerp(roofW,halfW(x)-0.07,est?t*t:t)};
    const bot=x=>{let b=sill;if(x>xF+Ra)b+=(x-xF-Ra)*0.06;if(x<xR-Ra)b+=(xR-Ra-x)*0.06;for(const xa of [xF,xR]){const d=x-xa;if(Math.abs(d)<Ra)b=Math.max(b,r+Math.sqrt(Ra*Ra-d*d)*0.97)}return b};
    const sec=x=>{const b=bot(x),w=halfW(x),bl=sideTop(x),tp=gTop(x),gh=clamp((tp-bl)/0.12,0,1),wt=topW(x),cw=S.crown;
      const y3=Math.min(b+0.075,bl-0.075),y2=Math.min(b+0.025,y3-0.012),y4=Math.max(y3+0.005,lerp(b,bl,0.55));
      return [[b,0],[b,w-0.07],[y2,w-0.012],[y3,w],[y4,w+0.006],[Math.max(y4+0.004,bl-0.06),w],[bl-0.018,w-0.012],[bl,w-0.04],
        [bl+0.006+0.004*gh,w-0.065],[lerp(bl+0.012,tp-0.035,gh),lerp(w-0.12,wt+0.012,gh)],[lerp(bl+0.017,tp-0.004,gh),lerp(w-0.2,wt-0.035,gh)],
        [tp+cw*0.75,lerp(w-0.2,wt-0.035,gh)*0.55],[tp+cw,0]]};
    // stations, a little denser at the ends
    const xs=[];const n=Math.round(P.L/0.05);for(let i=0;i<=n;i++){const t=i/n;xs.push(-hl+P.L*(t-0.012*Math.sin(t*TAU)))}
    const NS=13,pos=[],uv=[],ghs=[];for(const x of xs){const s=sec(x);ghs.push(clamp((gTop(x)-sideTop(x))/0.12,0,1));for(const side of [1,-1])for(let k=0;k<NS;k++){pos.push(x,s[k][0],side*s[k][1]);uv.push((x+hl)/P.L,1-((side>0?0:0.5)+k/24))}}
    const ROW=NS*2;const idx=[[],[],[],[]];// paint, glass, black trim, underbody
    const sideGlass=x=>{if(x>P.ws-0.07||x<P.rg+0.05)return false;if(Math.abs(x-bp)<0.045)return false;if(!est&&x<P.rr+(hat?0.1:0.13))return false;if(est&&x<P.rg+0.11)return false;if(S.doors>=4&&est&&Math.abs(x-(P.rr+0.45))<0.04)return false;return true};
    const roofGlass=x=>(x<P.ws-0.035&&x>P.rf+0.035)||(x<P.rr-0.035&&x>P.rg+(est?0.05:0.035));
    for(let i=0;i+1<xs.length;i++){const xm=(xs[i]+xs[i+1])/2,gh=Math.min(ghs[i],ghs[i+1]);
      for(let side=0;side<2;side++)for(let k=0;k+1<NS;k++){let m=0;if(k===0)m=3;else if(k===7)m=gh>0.5?2:0;else if(k===8)m=gh>0.3&&sideGlass(xm)?1:gh>0.5?2:0;else if(k===9)m=gh>0.5?(xm<P.ws&&xm>P.rf?0:2):0;else if(k>=10)m=gh>0.5&&roofGlass(xm)?1:0;
        const a=i*ROW+side*NS+k,b=a+1,c=a+ROW,d=c+1;if(side===0)idx[m].push(a,c,b,b,c,d);else idx[m].push(a,b,c,b,d,c)}}
    // end caps with their own vertices so the corners stay crisp
    for(const [i,sg] of [[0,-1],[xs.length-1,1]]){const base=pos.length/3;const x=xs[i];let yc=0;const ring=[];for(let k=0;k<NS;k++)ring.push(i*ROW+k);for(let k=NS-1;k>=0;k--)ring.push(i*ROW+NS+k);
      for(const v of ring){pos.push(pos[v*3]+sg*0.004,pos[v*3+1],pos[v*3+2]);uv.push(0.001,0.001);yc+=pos[v*3+1]}yc/=ring.length;pos.push(x+sg*0.004,yc,0);uv.push(0.001,0.001);const ci=base+ring.length;
      for(let q=0;q<ring.length;q++){const a=base+q,b=base+(q+1)%ring.length;
        // wind each cap triangle so it faces out of the car (the rear cap used to face inward and was culled)
        const P3=i3=>[pos[i3*3],pos[i3*3+1],pos[i3*3+2]],C=P3(ci),A=P3(a),Bq=P3(b);const nx=(A[1]-C[1])*(Bq[2]-C[2])-(A[2]-C[2])*(Bq[1]-C[1]);if(Math.abs(nx)<1e-9)continue;if(nx*sg>0)idx[0].push(ci,a,b);else idx[0].push(ci,b,a)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    const all=[];let st=0;for(let m=0;m<4;m++){g.addGroup(st,idx[m].length,m);st+=idx[m].length;for(const v of idx[m])all.push(v)}g.setIndex(all);g.computeVertexNormals();
    const doorLines=S.doors>=4?[P.ws+0.03,bp-0.025,bp+0.025,Math.max(xR+Ra+0.03,P.rr+(est?0.02:0.12))]:[P.ws+0.03,bp-0.02];
    const handles=S.doors>=4?[bp-0.17,doorLines[3]-0.15]:[bp-0.17];
    return {g,P,S,hl,W2,xF,xR,Ra,bp,sideTop,gTop,halfW,topW,bot,doorLines,handles,fuelX:xR+Ra+0.22}})}
// a wheel: tyre with tread, rim face with the style's pattern, dark inside; spins about local z
function carWheelGeo(R,kind){return vgeo('wheel:'+R.toFixed(3)+':'+kind,()=>{const Wt=0.19,ri=R*0.62;const pr=[];pr.push(new THREE.Vector2(ri,-Wt/2+0.01));
  for(let i=0;i<=6;i++){const t=i/6;pr.push(new THREE.Vector2(lerp(ri+0.012,R-0.03,t),-Wt/2-0.012*Math.sin(t*Math.PI)))}
  for(let i=0;i<=5;i++){const a=-Math.PI/2+i/5*Math.PI/2;pr.push(new THREE.Vector2(R-0.03+Math.cos(a)*0.03,-Wt/2+0.03+Math.sin(a)*0.03))}
  for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;pr.push(new THREE.Vector2(R-0.03+Math.cos(a)*0.03,Wt/2-0.03+Math.sin(a)*0.03))}
  for(let i=0;i<=6;i++){const t=i/6;pr.push(new THREE.Vector2(lerp(R-0.03,ri+0.012,t),Wt/2+0.012*Math.sin(t*Math.PI)))}pr.push(new THREE.Vector2(ri,Wt/2-0.01));
  const tire=new THREE.LatheGeometry(pr,30);tire.rotateX(Math.PI/2);
  const face=new THREE.CircleGeometry(ri+0.004,32);face.translate(0,0,Wt/2-0.022);
  const dish=new THREE.CylinderGeometry(ri,ri*0.92,Wt*0.7,24,1,true);dish.rotateX(Math.PI/2);
  const inner=new THREE.CircleGeometry(ri,20);inner.translate(0,0,-0.02);
  const hubG=new THREE.CylinderGeometry(0.075,0.09,0.06,16);hubG.rotateX(Math.PI/2);hubG.translate(0,0,Wt/2-0.07);
  return {tire,face,dish,inner,hubG,Wt}})}
function makeCarWheel(R,kind,side){const G=carWheelGeo(R,kind);const w=new THREE.Group();const hold=new THREE.Group();if(side<0)hold.rotation.y=Math.PI;w.add(hold);
  const tm=vmat('tire',()=>new THREE.MeshStandardMaterial({color:0xffffff,map:treadTex(),roughness:0.88}));
  const fm=vmat('wface:'+kind,()=>new THREE.MeshStandardMaterial({color:0xffffff,map:wheelTex(kind),transparent:false,alphaTest:0.5,roughness:kind.indexOf('hub')===0||kind==='steel'?0.35:0.28,metalness:kind==='steel'?0.6:0.8,side:THREE.DoubleSide}));
  const t=new THREE.Mesh(G.tire,tm);t.castShadow=true;hold.add(t);hold.add(new THREE.Mesh(G.face,fm));hold.add(new THREE.Mesh(G.dish,VM.under()));hold.add(new THREE.Mesh(G.inner,VM.under()));
  if(kind.indexOf('alloy')===0||kind==='turbine')hold.add(new THREE.Mesh(G.hubG,VM.alu()));return w}
function makeCarMesh(model,col,v){const sh=carShape(model),P=sh.P,S=sh.S,hl=sh.hl,W2=sh.W2;const g=new THREE.Group();const st=new THREE.Group();g.add(st);
  const paint=vmat('paint:'+model+':'+col,()=>{const m=new THREE.MeshPhysicalMaterial({color:col,map:bodyTex(model,P,S,sh),roughness:0.38,metalness:0.12,clearcoat:0.8,clearcoatRoughness:0.12});m.userData.envK=1.1;return m});
  const body=new THREE.Mesh(sh.g,[paint,VM.glass(),VM.blackP(),VM.under()]);body.castShadow=true;body.receiveShadow=true;g.add(body);
  const blk=VM.blackP(),chr=VM.chrome(),rub=VM.rubber();const seed=Math.floor((v?v.x*7.31+v.y*3.17:col)*1000)>>>0;const r=mulberry32(seed);
  const bl0=sh.sideTop(hl-0.12),ft=P.hood;// front face top
  // ---- front: bumper, plate, grille, lights, indicators, spoiler ----
  const bumpY=0.4,bumpH=0.18;
  const bumper=(sx)=>{const x=sx*(hl+0.03);if(S.bump==='chrome'){const b=rbox(0.09,0.12,P.W+0.04,0.04,chr,x,bumpY+0.02,0);st.add(b);for(const z of [-1,1]){const e=rbox(0.36,0.11,0.07,0.035,chr,sx*(hl-0.12),bumpY+0.02,z*(W2-0.02));e.rotation.y=sx*z*0.25;st.add(e)}st.add(rbox(0.05,0.03,P.W-0.1,0.012,rub,sx*(hl+0.1),bumpY+0.03,0))}
    else{const m=S.bump==='body'?paint:blk;st.add(rbox(0.14,bumpH,P.W+0.02,0.05,m,x,bumpY,0));for(const z of [-1,1]){const e=rbox(0.4,bumpH,0.1,0.045,m,sx*(hl-0.15),bumpY,z*(W2-0.03));e.rotation.y=sx*z*0.1;st.add(e)}
      st.add(rbox(0.04,0.045,P.W-0.04,0.015,S.bump==='body'?blk:vmat('rubstrip',()=>new THREE.MeshStandardMaterial({color:0x2c2d30,roughness:0.5})),sx*(hl+0.1),bumpY+0.015,0))}};
  bumper(1);bumper(-1);
  const plate=plateMat(plateText(seed));st.add(vplane(0.52,0.11,plate,hl+(S.bump==='chrome'?0.085:0.105),bumpY-0.01,0,Math.PI/2));
  st.add(rbox(0.08,0.07,P.W-0.25,0.02,blk,hl-0.02,0.27,0));
  const gW=S.hl==='round'&&S.grille==='golf'?P.W-0.2:S.grille==='saab'?0.62:S.grille==='amazon'?0.75:S.grille==='merc'?0.46:0.7,gH=S.grille==='saab'?0.11:S.grille==='merc'?0.22:S.grille==='v240'?0.2:0.15;
  const grM=vmat('grille:'+S.grille,()=>new THREE.MeshStandardMaterial({color:0xffffff,map:grilleTex(S.grille),roughness:0.35,metalness:0.6}));
  const gy=Math.min(ft-0.1,(bumpY+ft)/2+0.06);st.add(rbox(0.05,gH+0.02,gW+0.02,0.012,blk,hl-0.005,gy,0));st.add(vplane(gW,gH,grM,hl+0.022,gy,0,Math.PI/2));
  for(const z of [-1,1]){
    if(S.hl==='round'){const zc=z*(S.grille==='golf'?W2-0.33:W2-0.28);const ring=vcyl(0.1,0.1,0.05,chr,20);ring.rotation.z=Math.PI/2;ring.position.set(hl-0.01,gy,zc);st.add(ring);const lens=new THREE.Mesh(new THREE.CircleGeometry(0.088,24),M_HEAD3);lens.position.set(hl+0.017,gy,zc);lens.rotation.y=Math.PI/2;st.add(lens);
      st.add(rbox(0.04,0.05,0.12,0.015,VM.amber(),hl+0.07,bumpY-0.06,z*(W2-0.25)))}
    else{const lw=S.hl==='wide'?0.4:S.hl==='rect2'?0.3:0.32,lh=S.hl==='wide'?0.12:0.15,zc=z*(W2-0.08-lw/2-(S.hl==='rect2'?0.1:0));st.add(rbox(0.05,lh+0.03,lw+0.03,0.012,blk,hl-0.01,gy,zc));st.add(vplane(lw,lh,M_HEAD2,hl+0.017,gy,zc,Math.PI/2));
      if(S.hl==='rect2'){const ind=rbox(0.06,lh,0.12,0.02,VM.amber(),hl-0.03,gy,z*(W2-0.1));ind.rotation.y=-z*0.5;st.add(ind)}else st.add(rbox(0.04,0.05,0.14,0.015,VM.amber(),hl+0.12,bumpY-0.02,z*(W2-0.22)))}
    // side repeater, mirrors, handles, moulding, mud flaps
    st.add(rbox(0.06,0.025,0.012,0.006,VM.amber(),sh.xF+sh.Ra+0.12,sh.sideTop(sh.xF+sh.Ra+0.12)-0.12,z*(sh.halfW(sh.xF+sh.Ra+0.12)+0.004)));
    const mx=P.ws-0.1,my=P.belt+0.07,mz=z*(sh.halfW(mx)+0.06);st.add(rbox(0.12,0.05,0.08,0.02,blk,mx,my-0.04,z*(sh.halfW(mx)+0.02)));const mh=rbox(0.11,0.12,0.17,0.04,S.bump==='body'?paint:blk,mx,my+0.02,mz);st.add(mh);st.add(vplane(0.13,0.09,VM.mirror(),mx-0.057,my+0.02,mz,-Math.PI/2));
    for(const hx of sh.handles){st.add(rbox(0.13,0.028,0.03,0.012,S.bump==='chrome'?chr:blk,hx,P.belt-0.11,z*(sh.halfW(hx)+0.012)))}
    const m0=sh.xF-sh.Ra-0.02,m1=sh.xR+sh.Ra+0.02;if(S.bump!=='chrome'){st.add(rbox(m0-m1,0.055,0.03,0.012,S.bump==='body'?blk:blk,(m0+m1)/2,0.53,z*(W2+0.006)))}else st.add(rbox(P.L-0.6,0.018,0.012,0.005,chr,0,P.belt-0.17,z*(W2+0.004)));
    if(S.flaps)for(const xa of [sh.xF,sh.xR]){st.add(rbox(0.012,0.24,0.2,0.005,rub,xa-sh.Ra-0.015,0.25,z*(W2-0.12)))}
    // tail lights
    const tk=S.tl,tw=tk==='tall'?0.24:tk==='band'?0.46:0.34,th2=tk==='tall'?0.3:0.14,ty=(P.tail==='sedan'?P.trunk:P.belt)-0.075-th2/2,tz=z*(W2-0.04-tw/2-(P.tail==='estate'&&tk!=='tall'?0.02:0));
    st.add(rbox(0.04,th2+0.02,tw+0.02,0.01,blk,-hl-0.005,ty,tz));st.add(vplane(tw,th2,M_TAIL2[tk],-hl-0.028,ty,tz,-Math.PI/2));
    if(tk==='tall'){const wr=vplane(0.16,th2,M_TAIL2[tk],-hl+0.08,ty,z*(sh.halfW(-hl+0.08)+0.006),z>0?0:Math.PI);st.add(wr)}}
  // rear plate, badge, lock, exhaust, wipers
  st.add(vplane(0.52,0.11,plate,-hl-(S.bump==='chrome'?0.085:0.105),bumpY,0,-Math.PI/2));
  st.add(rbox(0.03,0.025,0.16,0.01,chr,-hl-0.012,(P.tail==='sedan'?P.trunk:P.belt)-0.06,0));
  {const ex=vcyl(0.032,0.032,0.24,chr,12);ex.rotation.z=Math.PI/2;ex.position.set(-hl+0.02,0.24,-W2*0.5);st.add(ex);const exi=new THREE.Mesh(new THREE.CircleGeometry(0.026,12),VM.under());exi.position.set(-hl-0.101,0.24,-W2*0.5);exi.rotation.y=-Math.PI/2;st.add(exi)}
  {const t=(P.ws-P.rf),ang=Math.atan2(P.roof-P.belt,t);for(const z of [-0.32,0.18]){const wp=rbox(0.5,0.012,0.02,0.005,blk,P.ws-0.18,P.belt+0.09,z);wp.rotation.set(0,-0.15,ang);st.add(wp)}st.add(rbox(0.08,0.03,P.W-0.3,0.01,blk,P.ws+0.02,P.belt+0.005,0))}
  if(P.tail!=='sedan'){const wp=rbox(0.012,0.4,0.02,0.005,blk,P.rg-0.03,P.belt+0.2,0);wp.rotation.x=0.6;st.add(wp)}
  // antenna on the right front wing, roof rails on estates
  {const ax=P.ws+0.18,ant=vcyl(0.004,0.006,0.9,chr,5);ant.position.set(ax-0.12,sh.sideTop(ax)+0.44,W2-0.09);ant.rotation.z=0.28;st.add(ant)}
  if(S.rails)for(const z of [-1,1]){st.add(vtube([[P.rf-0.05,P.roof+0.02,z*(W2-S.th-0.04)],[P.rf-0.12,P.roof+0.08,z*(W2-S.th-0.04)],[P.rr+0.15,P.roof+0.08,z*(W2-S.th-0.04)],[P.rr+0.05,P.roof+0.02,z*(W2-S.th-0.04)]],0.016,blk,20))}
  // ---- interior, seen through the glass: dash, wheel (left-hand drive), seats, rear bench, parcel shelf ----
  const icol=[0x2a2c30,0x3a3226,0x22283a,0x3c2a24][Math.floor(r()*4)];const fab=vmat('fab:'+icol,()=>new THREE.MeshStandardMaterial({color:icol,roughness:0.92}));const dash=vmat('dash',()=>new THREE.MeshStandardMaterial({color:0x1c1d20,roughness:0.75}));
  st.add(rbox(0.4,0.16,P.W-0.22,0.05,dash,P.ws-0.24,P.belt-0.04,0));st.add(rbox(1.0,0.06,P.W-0.2,0.02,dash,(P.ws+P.rr)/2,0.42,0));
  {const swg=new THREE.Group();swg.position.set(P.ws-0.5,P.belt+0.02,-0.37);swg.rotation.set(0,Math.PI/2,0.45,'ZYX');const spin=new THREE.Group();swg.add(spin);g.add(swg);g.userData.swm=spin;
    // v43: the wheel turns with the steering (three spokes and a hub so it shows), and his hands go with it
    spin.add(new THREE.Mesh(new THREE.TorusGeometry(0.19,0.016,6,24),dash));const hub=vcyl(0.045,0.05,0.05,dash,12);hub.rotation.x=Math.PI/2;spin.add(hub);for(const a of [0,Math.PI,-Math.PI/2]){const sp=rbox(0.15,0.03,0.012,0.006,dash);sp.position.set(Math.cos(a)*0.1,Math.sin(a)*0.1,0);sp.rotation.z=a;spin.add(sp)}const col2=vcyl(0.025,0.03,0.3,dash,8);col2.position.set(P.ws-0.4,P.belt-0.03,-0.37);col2.rotation.z=1.1;st.add(col2)}
  const sx=P.ws-1.12;g.userData.seat=[sx,0.565,-0.37];g.userData.swheel=[P.ws-0.5,P.belt+0.02];for(const z of [-0.37,0.37]){st.add(rbox(0.5,0.13,0.48,0.05,fab,sx,0.5,z));const bk=rbox(0.13,0.56,0.48,0.05,fab,sx-0.27,0.82,z);bk.rotation.z=0.18;st.add(bk);st.add(rbox(0.09,0.17,0.26,0.04,fab,sx-0.33,1.17,z))}
  const rx=Math.max(P.rr+0.3,sh.bp-0.95);st.add(rbox(0.48,0.13,P.W-0.3,0.05,fab,rx,0.5,0));{const bk=rbox(0.13,0.5,P.W-0.3,0.05,fab,rx-0.27,0.78,0);bk.rotation.z=0.2;st.add(bk)}
  if(P.tail==='sedan')st.add(rbox(0.35,0.03,P.W-0.25,0.01,dash,P.rr-0.1,P.belt+0.02,0));
  // wheels, the front pair on steering pivots
  g.userData.wheels=[];g.userData.steer=[];for(const [x,z] of [[sh.xF,1],[sh.xF,-1],[sh.xR,1],[sh.xR,-1]]){const w=makeCarWheel(P.r,S.wheel,z);const pv=new THREE.Group();pv.position.set(x,P.r,z*(W2-0.115));pv.add(w);g.add(pv);g.userData.wheels.push(w);if(x>0)g.userData.steer.push(pv);w.traverse(o=>{if(o.isMesh)o.castShadow=true})}
  // merge the small static parts by material
  const merged=mergeStatic(st);g.remove(st);g.add(merged);g.userData.lights=[M_HEAD];return g}
// ================= two-wheelers: bicycles, mopeds, motorcycles and the skateboard =================
// a spoked or cast wheel lying in the x-y plane (spins about z); kind: 'spoke'|'cast'|'knobby'
function wheel2Geo(R,tw,kind,nSp){return vgeo('w2:'+R+':'+tw+':'+kind+':'+(nSp||0),()=>{const parts={};
  const pr=[];const ri=R-tw*1.1;for(let i=0;i<=12;i++){const a=-Math.PI/2+i/12*Math.PI;pr.push(new THREE.Vector2(ri+tw*0.55+Math.cos(a)*tw*0.55,Math.sin(a)*tw*0.5))}
  const tire=new THREE.LatheGeometry([new THREE.Vector2(ri,-tw*0.35),...pr,new THREE.Vector2(ri,tw*0.35)],28);tire.rotateX(Math.PI/2);parts.tire=tire;
  const rim=new THREE.TorusGeometry(ri,tw*0.18,6,28);parts.rim=rim;
  const hub=new THREE.CylinderGeometry(R*0.09,R*0.09,tw*1.9+0.03,12);hub.rotateX(Math.PI/2);parts.hub=hub;
  const sp=[];if(kind==='cast'){const n=nSp||6;for(let i=0;i<n;i++){const a=i/n*TAU;const g=new THREE.BoxGeometry(ri-R*0.1,0.028,0.018);g.translate((ri+R*0.1)/2,0,0);g.rotateZ(a);sp.push(g)}}
  else{const n=nSp||32;for(let i=0;i<n;i++){const a=i/n*TAU,s=i%2?1:-1;const p0=new THREE.Vector3(Math.cos(a+s*0.25)*R*0.08,Math.sin(a+s*0.25)*R*0.08,s*tw*0.9),p1=new THREE.Vector3(Math.cos(a)*ri,Math.sin(a)*ri,0);
    const L=p0.distanceTo(p1);const g=new THREE.CylinderGeometry(0.0016,0.0016,L,3);g.translate(0,L/2,0);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),p1.clone().sub(p0).normalize());g.applyQuaternion(q);g.translate(p0.x,p0.y,p0.z);sp.push(g)}}
  parts.spokes=sp;parts.knob=null;
  if(kind==='knobby'){const kn=[];for(let i=0;i<36;i++){const a=i/36*TAU;for(const s of [-1,1]){if((i+(s>0?1:0))%2)continue;const g=new THREE.BoxGeometry(0.03,0.018,tw*0.45);g.translate(0,R+0.004,s*tw*0.22);g.rotateZ(a);kn.push(g)}}parts.knob=kn}
  return parts})}
function makeWheel2(R,tw,kind,n,rimM,hubM){const P=wheel2Geo(R,tw,kind,n);const w=new THREE.Group();const t=new THREE.Mesh(P.tire,vmat('tire2',()=>new THREE.MeshStandardMaterial({color:0x161617,roughness:0.9})));t.castShadow=true;w.add(t);
  w.add(new THREE.Mesh(P.rim,rimM||VM.chrome()));w.add(new THREE.Mesh(P.hub,hubM||VM.alu()));for(const g of P.spokes)w.add(new THREE.Mesh(g,kind==='cast'?(rimM||VM.alu()):VM.chrome()));if(P.knob)for(const g of P.knob)w.add(new THREE.Mesh(g,vmat('tire2',()=>null)));
  const m=mergeStatic(w);m.userData.r=R;return m}
// helpers that add to a group
function T2(g,pts,r,m,seg){const o=vtube(pts,r,m,seg);o.castShadow=true;g.add(o);return o}
function E2(g,sx,sy,sz,m,x,y,z,seg){const o=new THREE.Mesh(new THREE.SphereGeometry(1,seg||18,Math.max(8,(seg||18)*0.6|0)),m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o}
function C2(g,r0,r1,h,m,x,y,z,rx,ry,rz,seg){const o=vcyl(r0,r1,h,m,seg||12);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=true;g.add(o);return o}
function B2(g,w,h,d,r,m,x,y,z){const o=rbox(w,h,d,r,m,x,y,z);o.castShadow=true;g.add(o);return o}
function lamp2(g,r,x,y,z,bucketM){const b=vcyl(r*1.05,r*0.8,r*1.3,bucketM||VM.chrome(),16);b.rotation.z=Math.PI/2;b.position.set(x-r*0.4,y,z);g.add(b);const l=new THREE.Mesh(new THREE.CircleGeometry(r*0.92,20),M_HEAD3);l.position.set(x+r*0.26,y,z);l.rotation.y=Math.PI/2;g.add(l)}
function plate2(g,x,y,seed,w){const m=plateMat(plateText(seed));const p=vplane(w||0.2,(w||0.2)*0.55,m,x,y,0,-Math.PI/2);g.add(p)}
function makeBikeMesh(type,col,model,v){const seed=Math.floor((v?v.x*7.31+v.y*3.17:col)*1000)>>>0;
  if(type==='skate')return makeSkate(col);if(type==='bike')return makeBicycle(col,seed);if(type==='moped'&&/^Vespa/.test(model||''))return makeVespaMesh(col,seed);if(type==='moped')return makeMoped(col,model,seed);return makeMotorcycle(col,model,seed)}
function makeSkate(col){const g=new THREE.Group();const dk=new THREE.Shape();const L=0.4,W=0.105;dk.moveTo(-L+W,-W);dk.lineTo(L-W,-W);dk.absarc(L-W,0,W,-Math.PI/2,Math.PI/2);dk.lineTo(-L+W,W);dk.absarc(-L+W,0,W,Math.PI/2,Math.PI*1.5);
  const eg=new THREE.ExtrudeGeometry(dk,{depth:0.012,bevelEnabled:true,bevelThickness:0.003,bevelSize:0.003,bevelSegments:2,curveSegments:10});eg.rotateX(-Math.PI/2);const pos=eg.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i);const k=Math.max(0,Math.abs(x)-0.27)/0.13;pos.setY(i,pos.getY(i)+k*k*0.05)}eg.computeVertexNormals();
  const deck=new THREE.Mesh(eg,mat(col,{roughness:0.7}));deck.position.y=0.085;g.add(deck);const gg=new THREE.ShapeGeometry(dk,10);gg.rotateX(-Math.PI/2);const gp=gg.attributes.position;for(let i=0;i<gp.count;i++){const x=gp.getX(i);const k=Math.max(0,Math.abs(x)-0.27)/0.13;gp.setY(i,k*k*0.05)}gg.computeVertexNormals();const grip=new THREE.Mesh(gg,vmat('griptape',()=>new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:1})));grip.position.y=0.1005;grip.scale.set(0.985,1,0.95);g.add(grip);
  for(const x of [0.25,-0.25]){g.add(rbox(0.05,0.035,0.16,0.01,VM.alu(),x,0.06,0));const ax=vcyl(0.006,0.006,0.21,VM.alu(),6);ax.rotation.x=Math.PI/2;ax.position.set(x,0.035,0);g.add(ax);for(const z of [0.085,-0.085]){const w=vcyl(0.027,0.027,0.032,mat(0xe8dcc0,{roughness:0.5}),14);w.rotation.x=Math.PI/2;w.position.set(x,0.03,z);g.add(w)}}
  const m=mergeStatic(g);m.traverse(o=>{if(o.isMesh)o.castShadow=true});return m}
// a classic Swedish town bike: diamond frame, swept-back bars, mudguards, chain guard, rack, dynamo lamp, bell and kickstand
function makeBicycle(col,seed){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const fm=mat(col,{roughness:0.35,metalness:0.25});const R=0.34,xr=-0.53,xf=0.62;const blk=VM.blackP(),chr=VM.chrome();
  const BB=[-0.04,0.3,0],HT=[0.4,0.88,0],HB=[0.44,0.7,0],ST=[-0.17,0.86,0];
  T2(st,[BB,[0.18,0.48,0],HB],0.017,fm,6);T2(st,[ST,[0.15,0.865,0],HT],0.016,fm,6);T2(st,[BB,[-0.1,0.6,0],ST],0.017,fm,6);T2(st,[HB,HT,[0.39,0.93,0]],0.022,fm,4);
  for(const s of [-1,1]){T2(st,[BB,[-0.3,0.32,s*0.04],[xr,R,s*0.06]],0.009,fm,6);T2(st,[[-0.16,0.84,s*0.01],[-0.35,0.6,s*0.045],[xr,R,s*0.06]],0.008,fm,6);
    T2(st,[[0.44,0.72,s*0.012],[0.455,0.69,s*0.05],[0.49,0.56,s*0.056],[0.55,0.43,s*0.056],[xf,R,s*0.056]],0.01,fm,10)}
  // saddle on its post, sprung
  T2(st,[ST,[-0.2,0.96,0]],0.011,chr,3);E2(st,0.14,0.035,0.085,mat(0x3a2418,{roughness:0.6}),-0.2,1.0,0);E2(st,0.05,0.03,0.04,mat(0x3a2418,{roughness:0.6}),-0.08,0.995,0);for(const z of [-0.05,0.05])C2(st,0.012,0.012,0.05,chr,-0.27,0.97,z);
  // swept-back bars with grips, bell, stem
  T2(st,[[0.39,0.93,0],[0.4,1.02,0],[0.37,1.04,0]],0.011,chr,4);T2(st,[[0.15,1.06,-0.3],[0.28,1.05,-0.27],[0.37,1.04,-0.1],[0.37,1.04,0.1],[0.28,1.05,0.27],[0.15,1.06,0.3]],0.0105,chr,20);
  for(const z of [-1,1]){const gr=C2(st,0.017,0.017,0.11,mat(0x2a1c14,{roughness:0.8}),0.14,1.06,z*0.32,Math.PI/2)}C2(st,0.025,0.025,0.02,chr,0.33,1.065,-0.17,0,0,0,14);
  // mudguards
  {const mgm=mat(col,{roughness:0.35,metalness:0.25,side:THREE.DoubleSide});mudguard40(st,xf,R,R+0.022,0.5,3.72,0.054,0.022,mgm,{bead:0.0032,stays:[3.3],sz:0.042,flap:1});mudguard40(st,xr,R,R+0.022,0.42,3.55,0.058,0.022,mgm,{bead:0.0032,stays:[2.75],sz:0.05,flap:1})}
  // chainring, cranks, pedals, chain and chain guard
  {const cr=new THREE.Mesh(new THREE.TorusGeometry(0.095,0.006,4,24),chr);cr.position.set(BB[0],BB[1],0.05);st.add(cr);C2(st,0.03,0.03,0.12,VM.alu(),BB[0],BB[1],0,Math.PI/2);
    T2(st,[[BB[0],BB[1]+0.095,0.05],[xr,R+0.04,0.05]],0.004,blk,2);T2(st,[[BB[0],BB[1]-0.095,0.05],[xr,R-0.04,0.05]],0.004,blk,2);
    const cg=B2(st,0.6,0.11,0.012,0.04,fm,-0.27,0.32,0.075);cg.rotation.z=-0.02}
  // rear rack, reflector, kickstand, dynamo and headlamp
  T2(st,[[-0.2,0.84,-0.06],[xr-0.05,0.74,-0.06],[xr-0.12,0.73,-0.06]],0.007,chr,6);T2(st,[[-0.2,0.84,0.06],[xr-0.05,0.74,0.06],[xr-0.12,0.73,0.06]],0.007,chr,6);for(let i=0;i<4;i++)T2(st,[[-0.3-i*0.1,0.785-i*0.012,-0.07],[-0.3-i*0.1,0.785-i*0.012,0.07]],0.005,chr,2);
  for(const z of [-0.06,0.06])T2(st,[[xr-0.1,0.73,z],[xr+0.01,R+0.02,z*0.9]],0.006,chr,2);B2(st,0.012,0.05,0.08,0.01,M_TAIL,xr-0.13,0.7,0);
  C2(st,0.018,0.016,0.06,VM.alu(),0.5,0.58,0.075,0,0,0.3);lamp2(st,0.045,0.52,0.82,0,chr);
  const wf=makeWheel2(R,0.032,'spoke',36),wr=makeWheel2(R,0.034,'spoke',36);wf.position.set(xf,R,0);wr.position.set(xr,R,0);g.add(wf,wr);g.userData.wheels=[wf,wr];
  // cranks, pedals and kickstand: one fixed piece on a parked bicycle, turning cranks and the stand folded up on the one he rides (pedal70)
  const crank=(to,s)=>T2(to,[[0,0,s*0.06],[s*0.17,0,s*0.07]],0.009,VM.alu(),2),pedal=(to,x,y,z)=>B2(to,0.09,0.02,0.1,0.006,blk,x,y,z);
  const stand=to=>T2(to,[[-0.08,0.3,-0.06],[-0.25,0.03,-0.14]],0.009,VM.alu(),2);
  const pk=new THREE.Group();stand(pk);{const c=new THREE.Group();c.position.set(BB[0],BB[1],0);c.rotation.z=0.9;for(const s of [-1,1])crank(c,s);pk.add(c);for(const s of [-1,1])pedal(pk,BB[0]+s*Math.cos(0.9)*0.17,BB[1]+s*Math.sin(0.9)*0.17,s*0.12)}
  const pkm=mergeStatic(pk);g.add(pkm);
  g.userData.bike70={parked:pkm,bb:BB,cr:0.17,make(){const B=this;if(B.crank)return B;const c=B.crank=new THREE.Group();c.position.set(BB[0],BB[1],0);const a=new THREE.Group();for(const s of [-1,1])crank(a,s);c.add(mergeStatic(a));
    B.ped=[-1,1].map(s=>{const q=pedal(c,s*0.17,0,s*0.12);return q});B.fold=new THREE.Group();{const f=new THREE.Group();T2(f,[[0,0,0],[-0.3,-0.02,-0.03]],0.009,VM.alu(),2);const m=mergeStatic(f);B.fold.add(m)}B.fold.position.set(-0.08,0.3,-0.06);g.add(c,B.fold);return B}};
  const m=mergeStatic(st);g.remove(st);g.add(m);return g}
// mopeds: Puch Maxi (step-through), Puch Dakota and Yamaha FS1 (tank and twin shocks), Honda MT5 (trail style)
function makeMoped(col,model,seed){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const fm=mat(col,{roughness:0.3,metalness:0.2});const blk=VM.blackP(),chr=VM.chrome(),alu=VM.alu();const eng=vmat('engAlu',()=>new THREE.MeshStandardMaterial({color:0x9a9ea2,roughness:0.45,metalness:0.7}));
  const sty=/Maxi/.test(model)?'maxi':/MT5/.test(model)?'trail':'tank';const R=sty==='trail'?0.3:0.27,xf=0.56,xr=-0.52;
  if(sty==='maxi'){T2(st,[[0.38,0.92,0],[0.34,0.6,0],[0.18,0.36,0],[-0.1,0.34,0],[-0.3,0.52,0],[-0.38,0.7,0]],0.03,fm,20);E2(st,0.2,0.09,0.11,fm,-0.27,0.62,0);B2(st,0.18,0.14,0.16,0.05,fm,-0.05,0.52,0)}
  else{T2(st,[[0.38,0.92,0],[0.2,0.82,0],[-0.3,0.76,0],[-0.5,0.72,0]],0.024,blk,10);T2(st,[[0.36,0.84,0],[0.25,0.45,0],[0.0,0.32,0]],0.024,blk,8);
    E2(st,0.24,0.1,0.13,fm,0.12,0.88,0);for(const s of [-1,1]){const p=B2(st,0.16,0.08,0.01,0.02,mat(0xf2f0ea,{roughness:0.4}),0.1,0.86,s*0.12);p.rotation.y=-s*0.1}
    B2(st,0.24,0.14,0.04,0.03,fm,-0.25,0.66,0.12);B2(st,0.24,0.14,0.04,0.03,fm,-0.25,0.66,-0.12)}
  // seat
  if(sty==='maxi'){B2(st,0.3,0.08,0.22,0.04,mat(0x1a1a1c,{roughness:0.7}),-0.27,0.78,0);T2(st,[[-0.22,0.62,0],[-0.24,0.74,0]],0.014,chr,2)}else B2(st,0.48,0.08,0.22,0.04,mat(0x1a1a1c,{roughness:0.7}),-0.24,0.85,0);
  // engine with fins, exhaust, pedals
  B2(st,0.26,0.18,0.2,0.05,eng,0.0,0.3,0);const cy=C2(st,0.05,0.055,0.14,eng,0.12,0.42,0,0,0,-0.9);for(let i=0;i<5;i++){const f=C2(st,0.075,0.075,0.006,alu,0.1+i*0.025*Math.sin(0.9),0.4+i*0.025*Math.cos(0.9),0,0,0,-0.9,14)}
  T2(st,[[0.18,0.42,0.04],[0.24,0.3,0.08],[0.1,0.2,0.12],[-0.25,0.24,0.14],[-0.45,0.36,0.14]],0.022,sty==='trail'?blk:chr,16);C2(st,0.04,0.035,0.24,blk,-0.55,0.4,0.14,0,0,Math.PI/2+0.3);
  for(const s of [-1,1]){T2(st,[[0,0.3,s*0.06],[s>0?0.12:-0.12,s>0?0.2:0.4,s*0.1]],0.008,alu,2);B2(st,0.08,0.018,0.09,0.006,blk,s>0?0.12:-0.12,s>0?0.2:0.4,s*0.14)}
  // rear shocks or swing arm, fork, mudguards, lights
  for(const s of [-1,1]){T2(st,[[0,0.32,s*0.07],[xr,R,s*0.07]],0.014,blk,3);if(sty!=='maxi')T2(st,[[-0.38,0.72,s*0.09],[xr+0.06,R+0.05,s*0.08]],0.016,chr,3);T2(st,[[0.38,0.9,s*0.06],[xf+0.02,R,s*0.06]],0.016,sty==='trail'?blk:chr,3)}
  const mgm=mat(sty==='trail'?0xf2f0ea:col,{roughness:0.35,side:THREE.DoubleSide});const mg=(x,a0,a1,hi,gap)=>mudguard40(st,x,R+(hi||0),R+(gap||0.03),a0,a0+a1,0.082,0.026,mgm,{bead:0.004});
  if(sty==='trail'){mg(xf,0.7,1.5,0.09,0.05);mg(xr,1.4,1.7,0.1,0.05);B2(st,0.012,0.2,0.24,0.03,mat(0xf2f0ea),0.5,0.9,0)}else{mg(xf,0.45,2.9);mg(xr,0.9,2.7)}
  lamp2(st,0.07,0.48,0.96,0,sty==='maxi'?fm:chr);B2(st,0.04,0.05,0.09,0.01,M_TAIL,-0.7,0.72,0);plate2(st,-0.72,0.62,seed,0.17);if(sty!=='trail')T2(st,[[-0.655,0.535,0],[-0.69,0.7,0]],0.008,blk,2);
  // bars and mirrors
  T2(st,[[0.3,1.02,-0.3],[0.38,1.0,-0.15],[0.4,0.98,0],[0.38,1.0,0.15],[0.3,1.02,0.3]],0.011,chr,16);for(const z of [-1,1]){C2(st,0.017,0.017,0.11,blk,0.29,1.02,z*0.33,Math.PI/2);T2(st,[[0.33,1.02,z*0.22],[0.32,1.25,z*0.28]],0.005,chr,2);E2(st,0.012,0.05,0.04,blk,0.32,1.27,z*0.28,10)}
  const wf=makeWheel2(R,sty==='trail'?0.05:0.045,sty==='trail'?'knobby':'spoke',28),wr=makeWheel2(R,sty==='trail'?0.055:0.05,sty==='trail'?'knobby':'spoke',28);wf.position.set(xf,R,0);wr.position.set(xr,R,0);g.add(wf,wr);g.userData.wheels=[wf,wr];
  const m=mergeStatic(st);g.remove(st);g.add(m);return g}
// motorcycles: classic four (CB750), sports with fairings (XJ600, GPZ500), naked twin (GS500), enduro single (Husqvarna 510)
function makeMotorcycle(col,model,seed){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const fm=mat(col,{roughness:0.25,metalness:0.2});fm.userData.envK=1.2;const blk=VM.blackP(),chr=VM.chrome(),alu=VM.alu();
  const eng=vmat('engAlu',()=>new THREE.MeshStandardMaterial({color:0x9a9ea2,roughness:0.45,metalness:0.7})),engB=vmat('engBlk',()=>new THREE.MeshStandardMaterial({color:0x26272a,roughness:0.5,metalness:0.5}));
  const sty=/CB750/.test(model)?'classic':/XJ600|GPZ/.test(model)?'sport':/Husqvarna|Enduro/.test(model)?'enduro':'naked';const R=sty==='enduro'?0.34:0.31,xf=sty==='enduro'?0.76:0.72,xr=sty==='enduro'?-0.72:-0.7;
  const seatM=mat(0x161618,{roughness:0.65});const hy=sty==='enduro'?1.12:1.05;
  // frame: backbone and cradle
  T2(st,[[0.46,hy-0.05,0],[0.2,0.86,0],[-0.3,0.8,0],[-0.62,0.78,0]],0.022,blk,12);for(const s of [-1,1])T2(st,[[0.46,hy-0.1,0],[0.36,0.5,s*0.08],[0.2,0.24,s*0.1],[-0.25,0.26,s*0.1],[-0.3,0.55,s*0.1],[-0.3,0.8,s*0.06]],0.018,blk,16);
  // engine
  if(sty==='classic'||sty==='sport'){B2(st,0.48,0.22,0.36,0.06,sty==='classic'?eng:engB,0.02,0.36,0);for(let c=0;c<4;c++){const z=(c-1.5)*0.075;C2(st,0.034,0.036,0.2,sty==='classic'?eng:engB,0.12,0.56,z,0,0,-0.25,10);}
    for(let i=0;i<7;i++){const f=B2(st,0.16,0.008,0.34,0.003,sty==='classic'?alu:engB,0.12+Math.sin(0.25)*(i*0.025-0.07),0.5+i*0.025,0);f.rotation.z=-0.25}B2(st,0.18,0.08,0.34,0.03,sty==='classic'?eng:engB,0.15,0.69,0)}
  else if(sty==='naked'){B2(st,0.42,0.22,0.3,0.06,engB,0.02,0.36,0);for(const z of [-0.07,0.07]){C2(st,0.045,0.048,0.22,engB,0.14,0.56,z,0,0,-0.3,12);for(let i=0;i<7;i++){const f=C2(st,0.075,0.075,0.006,alu,0.12+Math.sin(0.3)*(i*0.026-0.08),0.53+i*0.026*Math.cos(0.3),z,0,0,-0.3,14)}}}
  else{B2(st,0.34,0.24,0.22,0.06,eng,0.0,0.42,0);C2(st,0.055,0.06,0.24,eng,0.08,0.62,0,0,0,-0.2,12);for(let i=0;i<7;i++)C2(st,0.09,0.09,0.006,alu,0.06+i*0.004,0.56+i*0.026,0,0,0,-0.2,14)}
  // exhausts
  const pipeM=sty==='enduro'?blk:chr;if(sty==='classic'){for(const s of [-1,1]){for(const z of [0.1,0.17]){T2(st,[[0.2,0.5,s*z*0.6],[0.3,0.32,s*z],[0.1,0.18,s*z],[-0.35,0.22,s*z],[-0.6,0.3,s*z]],0.019,chr,18);C2(st,0.045,0.04,0.5,chr,-0.75,0.32-(z-0.1)*0.4,s*z,0,0,Math.PI/2+0.08,14)}}}
  else if(sty==='enduro'){T2(st,[[0.15,0.6,0.05],[0.28,0.5,0.1],[0.2,0.35,0.14],[-0.2,0.55,0.16],[-0.45,0.78,0.15]],0.022,blk,16);C2(st,0.05,0.045,0.42,alu,-0.6,0.82,0.15,0,0,Math.PI/2+0.25,14)}
  else{for(const s of [-1,1]){T2(st,[[0.2,0.5,s*0.05],[0.3,0.3,s*0.12],[0.0,0.16,s*0.14],[-0.4,0.24,s*0.15]],0.021,chr,14);if(sty==='naked'||s>0)C2(st,0.055,0.05,0.48,sty==='sport'?blk:chr,-0.62,0.3,s*0.15,0,0,Math.PI/2+0.12,14)}}
  // tank, side panels, seat, tail
  if(sty==='enduro'){E2(st,0.28,0.12,0.16,fm,0.18,0.92,0);B2(st,0.7,0.08,0.24,0.04,seatM,-0.25,0.98,0);for(const s of [-1,1]){const p=B2(st,0.34,0.2,0.02,0.04,mat(0xf2f0ea,{roughness:0.4}),-0.4,0.82,s*0.12);p.rotation.y=-s*0.08}const tl=B2(st,0.36,0.04,0.16,0.02,mat(0xf2f0ea),-0.7,0.94,0);tl.rotation.z=0.12}
  else{E2(st,0.3,0.14,0.18,fm,0.16,0.94,0);if(sty==='classic'){for(const s of [-1,1]){const b=E2(st,0.1,0.04,0.012,mat(0xf2f0ea,{roughness:0.3}),0.16,0.95,s*0.178,12)}}
    B2(st,0.62,0.09,0.26,0.04,seatM,-0.32,0.88,0);for(const s of [-1,1]){const p=B2(st,0.26,0.17,0.02,0.04,fm,-0.3,0.72,s*0.13);p.rotation.y=-s*0.06}
    if(sty==='sport'){const tl=B2(st,0.32,0.1,0.22,0.04,fm,-0.72,0.88,0);tl.rotation.z=0.1}else{T2(st,[[-0.55,0.95,-0.15],[-0.72,0.93,-0.1],[-0.74,0.93,0.1],[-0.55,0.95,0.15]],0.01,chr,10)}}
  B2(st,0.04,0.06,0.12,0.01,M_TAIL,sty==='enduro'?-0.9:-0.86,sty==='enduro'?0.9:0.84,0);if(sty==='classic'||sty==='naked')T2(st,[[-0.835,0.64,0],[-0.86,0.81,0]],0.009,sty==='classic'?chr:blk,2);plate2(st,sty==='enduro'?-0.9:-0.86,sty==='enduro'?0.78:0.72,seed,0.2);
  // rear suspension, swing arm, chain
  for(const s of [-1,1]){T2(st,[[-0.2,0.38,s*0.1],[xr,R,s*0.1]],0.02,sty==='classic'?chr:blk,3);if(sty!=='enduro'){T2(st,[[-0.52,0.82,s*0.11],[xr+0.12,R+0.08,s*0.11]],0.022,chr,3);C2(st,0.032,0.032,0.16,sty==='classic'?chr:mat(0xc83020),-0.55,0.6,s*0.11,0,0,0.35,10)}}
  T2(st,[[0.0,0.32,0.13],[xr,R+0.05,0.13]],0.005,blk,2);T2(st,[[0.0,0.24,0.13],[xr,R-0.05,0.13]],0.005,blk,2);
  // front: fork, mudguard, headlight or fairing, instruments, bars, mirrors
  const fa=sty==='enduro'?0.42:0.45;for(const s of [-1,1]){T2(st,[[0.44,hy,s*0.09],[xf,R,s*0.09]],0.025,sty==='enduro'?alu:chr,3);T2(st,[[0.44+(xf-0.44)*0.45,hy-(hy-R)*0.45,s*0.09],[xf,R,s*0.09]],0.03,sty==='enduro'?blk:alu,3)}
  {const fm2=mat(sty==='enduro'?0xf2f0ea:sty==='classic'?0xd6dade:col,{roughness:0.3,metalness:sty==='classic'?0.9:0.1,side:THREE.DoubleSide});if(sty==='enduro')mudguard40(st,xf,R+0.1,R+0.05,0.75,2.35,0.11,0.03,fm2,{bead:0.004});else mudguard40(st,xf,R,R+0.035,0.45,2.95,0.112,0.034,fm2,{bead:sty==='classic'?0.005:0.004});if(sty==='classic'||sty==='naked')mudguard40(st,xr,R,R+0.04,1.35,2.95,0.14,0.04,fm2,{bead:0.005})}
  if(sty==='sport'){const fg=new THREE.SphereGeometry(1,26,14,Math.PI/2,Math.PI,0.17*Math.PI,0.6*Math.PI);fg.scale(0.3,0.27,0.29);const fr=new THREE.Mesh(fg,mat(col,{roughness:0.25,metalness:0.2,side:THREE.DoubleSide}));fr.position.set(0.5,0.98,0);fr.castShadow=true;st.add(fr);const sg=new THREE.PlaneGeometry(0.34,0.2,8,3);sg.rotateY(Math.PI/2);{const q=sg.attributes.position;for(let i=0;i<q.count;i++){const z=q.getZ(i);q.setX(i,-1.3*z*z)}sg.computeVertexNormals()}const sc=new THREE.Mesh(sg,vmat('screen',()=>new THREE.MeshStandardMaterial({color:0x6a7880,roughness:0.05,metalness:0.3,transparent:true,opacity:0.45,side:THREE.DoubleSide,depthWrite:false})));sc.position.set(0.6,1.3,0);sc.rotation.z=0.5;st.add(sc);const l=vplane(0.2,0.09,M_HEAD2,0.795,0.97,0,Math.PI/2);l.rotation.z=0;st.add(l);for(const z of [-1,1]){B2(st,0.03,0.03,0.05,0.01,VM.amber(),0.7,0.93,z*0.22);T2(st,[[0.6,1.1,z*0.24],[0.56,1.16,z*0.32]],0.008,blk,2);E2(st,0.02,0.045,0.065,blk,0.55,1.17,z*0.34,10)}}
  else if(sty==='enduro'){const np=B2(st,0.02,0.26,0.24,0.04,mat(0xf2f0ea,{roughness:0.4}),0.56,1.0,0);np.rotation.z=-0.25;lamp2(st,0.06,0.58,0.98,0,blk)}
  else lamp2(st,0.09,0.58,1.0,0,chr);
  for(const z of [-0.07,0.07])C2(st,0.04,0.04,0.04,blk,0.46,hy+0.06,z,0.4,0,0,14);
  const bw=sty==='enduro'?0.42:sty==='sport'?0.3:0.36;T2(st,[[0.36,hy+0.02,-bw],[0.42,hy,-bw*0.5],[0.44,hy-0.01,0],[0.42,hy,bw*0.5],[0.36,hy+0.02,bw]],0.012,sty==='enduro'?alu:chr,16);
  for(const z of [-1,1]){C2(st,0.018,0.018,0.12,blk,0.35,hy+0.02,z*(bw+0.03),Math.PI/2);const lv=B2(st,0.15,0.012,0.012,0.004,alu,0.38,hy+0.04,z*(bw-0.06));lv.rotation.y=z*0.3;if(sty!=='enduro'&&sty!=='sport'){T2(st,[[0.42,hy+0.02,z*0.22],[0.4,hy+0.25,z*0.3]],0.005,chr,2);E2(st,0.014,0.045,0.055,blk,0.4,hy+0.27,z*0.3,10)}}
  const kind=sty==='enduro'?'knobby':sty==='classic'?'spoke':'cast';const wf=makeWheel2(R,sty==='enduro'?0.06:0.065,kind,kind==='cast'?(sty==='sport'?3:6):36),wr=makeWheel2(R,sty==='enduro'?0.075:0.085,kind,kind==='cast'?(sty==='sport'?3:6):36);
  wf.position.set(xf,R,0);wr.position.set(xr,R,0);g.add(wf,wr);g.userData.wheels=[wf,wr];
  // brake discs
  const dM=vmat('disc',()=>new THREE.MeshStandardMaterial({color:0x8a8e92,roughness:0.35,metalness:0.8,map:vtex('disc',128,128,(x,w,h)=>{x.fillStyle='#d8dadc';x.fillRect(0,0,w,h);x.fillStyle='#2a2b2c';x.beginPath();x.arc(w/2,h/2,w*0.2,0,TAU);x.fill();for(let i=0;i<24;i++){const a=i/24*TAU,r=w*(0.33+0.05*(i%2));x.beginPath();x.arc(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r,2.4,0,TAU);x.fill()}})}));const disc=(x,z,r)=>{const d=new THREE.Mesh(new THREE.CircleGeometry(r,28),dM);d.position.set(x,R,z);d.rotation.y=z>0?0:Math.PI;st.add(d);const d2=d.clone();d2.rotation.y+=Math.PI;d2.position.z-=Math.sign(z)*0.004;st.add(d2)};for(const s of (sty==='classic'||sty==='enduro')?[1]:[-1,1]){disc(xf,s*0.075,R*0.45);B2(st,0.06,0.05,0.03,0.01,blk,xf-0.06,R+0.11,s*0.08)}disc(xr,0.085,R*0.38)
  const m=mergeStatic(st);g.remove(st);g.add(m);return g}
// Vespas: a pressed-steel body with the curved legshield, floorboard, side cowls, round headlamp on the handlebars
function makeVespaMesh(col,seed){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const fm=mat(col,{roughness:0.25,metalness:0.15});fm.userData.envK=1.2;const blk=VM.blackP(),chr=VM.chrome();const R=0.2,xf=0.52,xr=-0.48;
  // legshield: a curved shell from the floor to the headset
  {const geo=new THREE.CylinderGeometry(0.34,0.3,0.62,20,4,true,-Math.PI*0.42,Math.PI*0.84);const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){const y=pos.getY(i);const t=(y+0.31)/0.62;pos.setX(i,pos.getX(i)*(1-0.25*t));pos.setZ(i,pos.getZ(i)*(1-0.35*t))}geo.computeVertexNormals();
    const o=new THREE.Mesh(geo,mat(col,{roughness:0.25,metalness:0.15,side:THREE.DoubleSide}));o.rotation.y=Math.PI/2;o.position.set(0.12,0.62,0);o.rotation.z=-0.2;st.add(o);
    const hg=new THREE.Mesh(new THREE.CircleGeometry(0.05,16),chr);hg.position.set(0.47,0.68,0);hg.rotation.y=Math.PI/2;st.add(hg)}
  B2(st,0.6,0.05,0.34,0.02,fm,0.0,0.3,0);for(let i=0;i<5;i++)B2(st,0.5,0.008,0.012,0.003,blk,0.0,0.33,(i-2)*0.06);
  // tunnel, side cowls, seat
  E2(st,0.36,0.24,0.26,fm,-0.38,0.48,0,22);E2(st,0.2,0.1,0.1,fm,-0.08,0.42,0);
  B2(st,0.5,0.09,0.24,0.045,mat(0x3a2a22,{roughness:0.7}),-0.32,0.76,0);T2(st,[[-0.08,0.79,-0.12],[-0.62,0.79,-0.12]],0.008,chr,2);T2(st,[[-0.08,0.79,0.12],[-0.62,0.79,0.12]],0.008,chr,2);
  // front mudguard on the fork, steering column, handlebar with the headlamp
  E2(st,0.24,0.14,0.12,fm,xf,0.3,0,16).scale.set(0.24,0.14,0.12);
  C2(st,0.035,0.035,0.5,fm,0.47,0.9,0,0,0,-0.2);B2(st,0.14,0.09,0.6,0.04,fm,0.5,1.2,0);lamp2(st,0.07,0.6,1.2,0,chr);for(const z of [-1,1]){C2(st,0.018,0.018,0.1,blk,0.48,1.2,z*0.33,Math.PI/2);T2(st,[[0.5,1.24,z*0.2],[0.48,1.42,z*0.26]],0.005,chr,2);E2(st,0.012,0.05,0.04,chr,0.48,1.44,z*0.26,10)}
  // engine side, exhaust, rear light and plate, spare wheel
  C2(st,0.06,0.06,0.16,blk,-0.45,0.28,-0.1,Math.PI/2);T2(st,[[-0.3,0.25,0.12],[-0.58,0.22,0.14]],0.03,blk,3);B2(st,0.05,0.06,0.12,0.02,M_TAIL,-0.74,0.58,0);plate2(st,-0.74,0.46,seed,0.17);
  const wf=makeWheel2(R,0.06,'cast',4,mat(0xb8bcc0,{metalness:0.6,roughness:0.35})),wr=makeWheel2(R,0.06,'cast',4,mat(0xb8bcc0,{metalness:0.6,roughness:0.35}));wf.position.set(xf,R,0);wr.position.set(xr,R,0);g.add(wf,wr);g.userData.wheels=[wf,wr];
  const m=mergeStatic(st);g.remove(st);g.add(m);return g}
// ================= boats: lofted hulls with a liner, floor, foredeck, rub rail, seats, helm and a detailed outboard =================
function loftGeo(rows,o){o=o||{};const n=rows[0].pts.length,pos=[],uv=[],idx=[];const y0=o.y0!=null?o.y0:-1,y1=o.y1!=null?o.y1:1;
  rows.forEach((r,j)=>{for(const p of r.pts){const x=p.length>2?p[2]:r.x;pos.push(x,p[1],p[0]);if(o.uv){const q=o.uv(x,p[1],p[0]);uv.push(q[0],q[1])}else uv.push(j/(rows.length-1),(p[1]-y0)/(y1-y0))}});
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i,b=a+1,c=a+n,d=c+1;idx.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);if(o.out)orientGeo(g,o.out);g.computeVertexNormals();return g}
function orientGeo(g,out){const p=g.attributes.position,ix=g.index.array;let s=0;const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),N=new THREE.Vector3(),M=new THREE.Vector3();
  for(let t=0;t<ix.length;t+=3){A.fromBufferAttribute(p,ix[t]);B.fromBufferAttribute(p,ix[t+1]);C.fromBufferAttribute(p,ix[t+2]);N.subVectors(C,B).cross(M.subVectors(A,B));M.copy(A).add(B).add(C).multiplyScalar(1/3);const d=out(M);s+=N.x*d[0]+N.y*d[1]+N.z*d[2]}
  if(s<0)for(let t=0;t<ix.length;t+=3){const k=ix[t+1];ix[t+1]=ix[t+2];ix[t+2]=k}}
function polyGeo(pts,x,out,uvf){const P=[];for(const p of pts){const q=P[P.length-1];if(!q||Math.hypot(q[0]-p[0],q[1]-p[1])>1e-4)P.push(p)}if(P.length>2&&Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1])<1e-4)P.pop();
  const tri=THREE.ShapeUtils.triangulateShape(P.map(p=>new THREE.Vector2(p[0],p[1])),[]);const pos=[],uv=[],idx=[];for(const p of P){pos.push(x,p[1],p[0]);const q=uvf?uvf(p[0],p[1]):[p[0],p[1]];uv.push(q[0],q[1])}for(const t of tri)idx.push(t[0],t[1],t[2]);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);orientGeo(g,()=>out);g.computeVertexNormals();return g}
const hexc=c=>'#'+(c>>>0).toString(16).padStart(6,'0');
// horizontal paint bands by height (waterline, boot stripe, topsides, sheer stripes)
function bandTex(key,Y0,Y1,base,bands){return vtex('band:'+key,8,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(const [a,b,c] of bands){const p0=(1-(b-Y0)/(Y1-Y0))*h,p1=(1-(a-Y0)/(Y1-Y0))*h;x.fillStyle=c;x.fillRect(0,p0,w,p1-p0)}})}
function hullZ(s,y){if(y<=s.cy)return s.cy-s.k>1e-4?s.cw*Math.max(0,y-s.k)/(s.cy-s.k):0;return s.cw+(s.gw-s.cw)*Math.min(1,(y-s.cy)/Math.max(1e-4,s.gy-s.cy))}
function hullHalf(s){const h=[];for(let i=0;i<=4;i++){const t=i/4;h.push([s.cw*t,s.k+(s.cy-s.k)*t+0.01*Math.sin(Math.PI*t)])}for(let i=0;i<=5;i++){const t=i/5;h.push([s.cw+(s.gw-s.cw)*t+(s.fl||0)*Math.sin(Math.PI*t),s.cy+(s.gy-s.cy)*t])}return h}
const BM={
  gel:()=>vmat('gelW',()=>new THREE.MeshStandardMaterial({color:0xeeebe3,roughness:0.38,side:THREE.DoubleSide})),
  deck:()=>vmat('deckNS',()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.7,map:vtex('nonskid',128,128,(x,w,h)=>{x.fillStyle='#ebe8e0';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=i%2?'#dcd8ce':'#f6f4ee';x.fillRect((i*37)%w,(i*91+(i>>3))%h,2,2)}},{rep:true})})),
  planks:()=>vmat('planks',()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.75,map:vtex('planks',256,256,(x,w,h)=>{const r=mulberry32(77);for(let i=0;i<8;i++){const c=150+r()*30|0;x.fillStyle=`rgb(${c},${c*0.72|0},${c*0.48|0})`;x.fillRect(0,i*32,w,32);for(let k=0;k<30;k++){x.fillStyle=`rgba(60,35,15,${0.05+r()*0.08})`;x.fillRect(0,i*32+r()*32,w,1)}x.fillStyle='#3a2a1a';x.fillRect(0,i*32,w,3)}},{rep:true})})),
  teak:()=>vmat('teak',()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.8,map:vtex('teak',256,256,(x,w,h)=>{const r=mulberry32(91);for(let i=0;i<16;i++){const c=165+r()*25|0;x.fillStyle=`rgb(${c},${c*0.66|0},${c*0.4|0})`;x.fillRect(0,i*16,w,16);x.fillStyle='#201812';x.fillRect(0,i*16,w,2)}},{rep:true})})),
  carpet:()=>vmat('carpet',()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,map:vtex('carpet',128,128,(x,w,h)=>{x.fillStyle='#4a5260';x.fillRect(0,0,w,h);const r=mulberry32(5);for(let i=0;i<2500;i++){const c=60+r()*40|0;x.fillStyle=`rgb(${c},${c+6},${c+18})`;x.fillRect(r()*w,r()*h,1,1)}},{rep:true})})),
  vinyl:c=>vmat('vinyl:'+c,()=>new THREE.MeshStandardMaterial({color:c,roughness:0.55})),
  rail:()=>vmat('rubrail',()=>new THREE.MeshStandardMaterial({color:0x2a2b2d,roughness:0.6})),
  screen:()=>vmat('bscreen',()=>{const m=new THREE.MeshStandardMaterial({color:0x5a6a72,roughness:0.03,metalness:0.4,transparent:true,opacity:0.42,depthWrite:false,side:THREE.DoubleSide});m.userData.envK=1.6;return m})};
// the hull: outer shell, transom, rub rail; open boats also get the liner, floor, inner transom, foredeck and bulkhead
// writes depth only, so the water drawn after it is hidden inside open hulls
function waterMaskMat(){return vmat('wmask',()=>{const m=new THREE.MeshBasicMaterial({colorWrite:false,side:THREE.DoubleSide});m.userData.ro=4.5;return m})}
function buildHull(g,H){const N=H.N||30,xs=[];for(let j=0;j<=N;j++)xs.push(H.x0+(H.x1-H.x0)*(1-Math.pow(1-j/N,1.35)));const S=x=>H.sec(Math.min(1,Math.max(0,(x-H.x0)/(H.x1-H.x0))));
  const add=(geo,m,sh)=>{const o=new THREE.Mesh(geo,m);o.castShadow=sh!==false;o.receiveShadow=true;g.add(o);return o};const K=H.key;
  const rows=xs.map(x=>{const h=hullHalf(S(x));return {x,pts:h.map(([z,y])=>[-z,y]).reverse().concat(h)}});
  add(vgeo(K+':out',()=>loftGeo(rows,{y0:H.y0,y1:H.y1,out:p=>[0,p.y-0.1,p.z]})),H.hullM);
  add(vgeo(K+':tr',()=>{const h0=hullHalf(S(H.x0));return polyGeo(h0.map(([z,y])=>[-z,y]).reverse().concat(h0),H.x0,[-1,0,0],(z,y)=>[0.5+z,(y-H.y0)/(H.y1-H.y0)])}),H.hullM);
  add(vgeo(K+':rail',()=>{const rp=xs.slice(0,-1).map(x=>{const s=S(x);return new THREE.Vector3(x,s.gy-0.006,s.gw+0.012)});const sN=S(H.x1);const pts=[...rp,new THREE.Vector3(H.x1+0.012,sN.gy-0.006,0),...rp.slice().reverse().map(p=>new THREE.Vector3(p.x,p.y,-p.z))];return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),220,H.railR||0.02,6,false)}),H.railM||BM.rail());
  const fy=H.floorY,B=H.B,cap=x=>typeof H.cap==='function'?H.cap(x):H.cap;
  const lp=x=>{const s=S(x),c=cap(x),lw=Math.max(0.06,hullZ(s,fy)-0.05);return [[s.gw,s.gy],[s.gw-0.008,s.gy+0.022],[s.gw-c,s.gy+0.022],[s.gw-c-0.015,s.gy-0.02],[lw+0.012,fy+0.07],[lw,fy]]};
  const xfd=H.open?H.xfd:H.x0;
  const dp=x=>{const s=S(x);const r=[];for(let i=0;i<=10;i++){const zz=-1+i/5;let y=s.gy+0.022+(H.crown||0.05)*(1-zz*zz)*Math.min(1,s.gw/B*1.3);let z=zz*s.gw;if(H.lip&&Math.abs(zz)>0.6){const k=Math.min(1,s.gw/0.3);y=s.gy+(Math.abs(zz)>0.85?H.lip*k:0)}r.push([z,y])}return r};
  if(H.open){const xl=xs.filter(x=>x<xfd-0.02).concat([xfd]);
    for(const sd of [1,-1])add(vgeo(K+':lin'+sd,()=>loftGeo(xl.map(x=>({x,pts:lp(x).map(([z,y])=>[z*sd,y])})),{y0:0,y1:1})),H.linerM||BM.gel());
    add(vgeo(K+':floor',()=>loftGeo(xl.map(x=>{const lw=Math.max(0.06,hullZ(S(x),fy)-0.05);return {x:Math.max(x,H.x0+0.03),pts:[[-lw,fy],[lw,fy]]}}),{uv:(x,y,z)=>[z*1.4,x*1.4],out:()=>[0,1,0]})),H.floorM,false);
    add(vgeo(K+':itr',()=>{const p=lp(H.x0);return polyGeo([[-p[5][0],p[5][1]],[p[5][0],p[5][1]],[p[4][0],p[4][1]],[p[3][0],p[3][1]],[p[2][0],p[2][1]],[-p[2][0],p[2][1]],[-p[3][0],p[3][1]],[-p[4][0],p[4][1]]],H.x0+0.035,[1,0,0])}),H.linerM||BM.gel());
    {const p=lp(H.x0);g.add(rbox(0.05,0.024,2*p[2][0]+0.01,0.008,H.linerM||BM.gel(),H.x0+0.02,p[2][1]-0.012,0))}
    // depth-only lid over the cockpit, drawn after everything solid: the water plane can no longer show through the floor when the stern sits low
    {const mk=add(vgeo(K+':mask',()=>loftGeo(xl.map(x=>{const s=S(x),hw=s.gw-cap(x)+0.012;return {x:Math.max(x,H.x0+0.005),pts:[[-hw,s.gy-0.03],[hw,s.gy-0.03]]}}),{out:()=>[0,1,0]})),waterMaskMat(),false);mk.renderOrder=4.5}
    add(vgeo(K+':bh',()=>{const p=lp(xfd),d=dp(xfd);const top=d.filter(q=>Math.abs(q[0])<p[2][0]-1e-3).reverse();return polyGeo([[-p[5][0],p[5][1]],[p[5][0],p[5][1]],[p[4][0],p[4][1]],[p[3][0],p[3][1]],[p[2][0],p[2][1]],...top,[-p[2][0],p[2][1]],[-p[3][0],p[3][1]],[-p[4][0],p[4][1]]],xfd,[-1,0,0])}),H.linerM||BM.gel())}
  const xd=[xfd].concat(xs.filter(x=>x>xfd+0.02));add(vgeo(K+':deck',()=>loftGeo(xd.map(x=>({x,pts:dp(x)})),{uv:(x,y,z)=>[x*2,z*2],out:()=>[0,1,0]})),H.deckM||BM.deck());
  return {S,lp,dp,xs}}
// a cleat, a navigation light and a small steering wheel
function cleat(g,x,y,z,ry){const m=VM.chrome();const b=vcyl(0.012,0.016,0.03,m,8);b.position.set(x,y+0.015,z);g.add(b);const h=vcyl(0.01,0.01,0.13,m,8);h.rotation.z=Math.PI/2;h.rotation.y=ry||0;h.position.set(x,y+0.035,z);g.add(h)}
function navLight(g,x,y,z){g.add(rbox(0.09,0.04,0.12,0.012,VM.chrome(),x,y+0.02,z));const r=vmat('navR',()=>new THREE.MeshStandardMaterial({color:0xb01010,emissive:0x400000,roughness:0.2})),gn=vmat('navG',()=>new THREE.MeshStandardMaterial({color:0x10a030,emissive:0x003a10,roughness:0.2}));g.add(rbox(0.07,0.03,0.05,0.01,r,x+0.01,y+0.05,z-0.028));g.add(rbox(0.07,0.03,0.05,0.01,gn,x+0.01,y+0.05,z+0.028))}
function helmWheel(r,sport){const outer=new THREE.Group(),spin=new THREE.Group();outer.add(spin);const rimM=sport?VM.blackP():vmat('helmW',()=>new THREE.MeshStandardMaterial({color:0x1e1e20,roughness:0.5}));
  spin.add(new THREE.Mesh(new THREE.TorusGeometry(r,sport?0.016:0.013,8,32),rimM));const hub=vcyl(0.035,0.04,0.05,VM.chrome(),14);hub.rotation.x=Math.PI/2;spin.add(hub);
  for(let i=0;i<3;i++){const a=i/3*TAU+Math.PI/2;const sp=new THREE.Mesh(new THREE.BoxGeometry(r,0.016,0.008),VM.chrome());sp.position.set(Math.cos(a)*r/2,Math.sin(a)*r/2,-0.01);sp.rotation.z=a;spin.add(sp)}
  const sh=vcyl(0.016,0.02,0.16,VM.chrome(),10);sh.rotation.x=Math.PI/2;sh.position.z=-0.09;outer.add(sh);return {outer,spin}}
// a 90s outboard: clamp bracket, cowling with a plain stripe decal, leg, cavitation plate, gearcase, skeg and a three-blade propeller
function makeOutboard(s,col,leg){const pv=new THREE.Group(),st=new THREE.Group();pv.add(st);const cowl=vmat('obc:'+col,()=>new THREE.MeshStandardMaterial({color:col,roughness:0.28,metalness:0.1}));
  const dark=vmat('obDark',()=>new THREE.MeshStandardMaterial({color:0x1d1e20,roughness:0.42,metalness:0.25})),grey=vmat('obGrey',()=>new THREE.MeshStandardMaterial({color:0x6a6e72,roughness:0.4,metalness:0.5}));
  const light=((col>>16)&255)+((col>>8)&255)+(col&255)>380;const dec=vmat('obDecal:'+light,()=>new THREE.MeshStandardMaterial({transparent:true,roughness:0.3,map:vtex('obDecal'+light,256,64,(x,w,h)=>{x.clearRect(0,0,w,h);const c1=light?'#1d2a5a':'#d8dadc',c2=light?'#c02018':'#c02018';x.fillStyle=c1;x.beginPath();x.moveTo(10,44);x.lineTo(200,30);x.lineTo(246,22);x.lineTo(246,30);x.lineTo(205,38);x.lineTo(10,50);x.fill();x.fillStyle=c2;x.beginPath();x.moveTo(30,56);x.lineTo(210,44);x.lineTo(246,38);x.lineTo(246,42);x.lineTo(212,48);x.lineTo(30,60);x.fill()})}));
  st.add(rbox(0.1*s,0.24*s,0.2*s,0.02,grey,0,-0.08*s,0));for(const z of [-1,1]){const k=vcyl(0.012,0.012,0.06*s,grey,8);k.rotation.z=Math.PI/2;k.position.set(0.06*s,-0.16*s,z*0.06*s);st.add(k)}
  st.add(rbox(0.5*s,0.26*s,0.34*s,0.08*s,cowl,-0.24*s,0.3*s,0));st.add(rbox(0.48*s,0.14*s,0.32*s,0.05*s,dark,-0.23*s,0.13*s,0));st.add(rbox(0.12*s,0.03*s,0.05*s,0.01,dark,-0.47*s,0.36*s,0));
  for(const z of [-1,1]){const d=vplane(0.42*s,0.105*s,dec,-0.24*s,0.3*s,z*(0.171*s),z>0?0:Math.PI);st.add(d)}
  const L=leg;st.add(rbox(0.17*s,L,0.085*s,0.03*s,dark,-0.17*s,0.06*s-L/2,0));st.add(rbox(0.38*s,0.012,0.22*s,0.005,dark,-0.2*s,0.06*s-L+0.06*s,0));
  const gc=new THREE.Mesh(new THREE.CapsuleGeometry(0.05*s,0.24*s,4,10),dark);gc.rotation.z=Math.PI/2;gc.position.set(-0.16*s,0.06*s-L,0);st.add(gc);st.add(rbox(0.16*s,0.14*s,0.014,0.005,dark,-0.12*s,0.06*s-L-0.1*s,0));
  const prop=new THREE.Group();prop.position.set(-0.33*s,0.06*s-L,0);const hub=vcyl(0.03*s,0.04*s,0.08*s,grey,10);hub.rotation.z=Math.PI/2;prop.add(hub);for(let i=0;i<3;i++){const b=new THREE.Mesh(vgeo('blade',()=>{const q=new THREE.BoxGeometry(0.05,0.13,0.008);q.translate(0,0.085,0);return q}),grey);const hb=new THREE.Group();hb.rotation.x=i/3*TAU;b.rotation.y=0.55;b.scale.setScalar(s);hb.add(b);prop.add(hb)}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);pv.remove(st);pv.add(m);pv.add(prop);return {pv,prop}}
// small Swedish runabouts (Ryds, Uttern, Crescent, Ockelbo, Fjordling): 4.4 m, centre console with a wheel, thwart and stern bench
function makeBoatMesh(col,model){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const sd=[...(model||'x')].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);const r=mulberry32(sd);
  const dark=((col>>16)&255)+((col>>8)&255)+(col&255)<400;const hc=hexc(col);
  const hullM=vmat('hullS:'+col,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.28,map:bandTex('s'+col,-0.45,0.8,hc,[[-0.45,-0.04,'#6e2a22'],[-0.04,0.0,'#1b1c1e'],[0.0,0.06,dark?'#f2f0ea':hc],[0.36,0.39,dark?'#f2f0ea':'#1d3260']])});m.userData.envK=1.1;return m});
  const B=0.86,H={key:'hullS',open:true,x0:-2.05,x1:2.35,B,y0:-0.45,y1:0.8,floorY:0.0,xfd:0.75,cap:0.07,crown:0.05,hullM,floorM:BM.planks(),N:30,
    sec:t=>{const gw=B*(t<0.45?0.9+0.1*Math.sin(t/0.45*Math.PI/2):Math.sqrt(Math.max(0,1-Math.pow((t-0.45)/0.55,2.2))));const gy=0.5+0.22*Math.pow(Math.max(0,t-0.5)/0.5,2);const k=-0.3+0.95*Math.pow(Math.max(0,t-0.55)/0.45,2.2);const cw=gw*0.82;const d=0.22+0.45*Math.max(0,t-0.4)/0.6;return {k,cw,cy:Math.min(k+cw*d,k+(gy-k)*0.6),gw,gy,fl:0.04*gw/B}}};
  const hb=buildHull(st,H);const S=hb.S;const gel=BM.gel();const cush=BM.vinyl(pick([0x1d3260,0xe8e4da,0x7a2a22],r));
  // thwart (the driver sits here) and the stern bench with a fuel tank under it
  {const s=S(-0.9),w=hullZ(s,0.45)-0.05;st.add(rbox(0.3,0.035,2*w,0.01,BM.teak(),-0.9,0.45,0));st.add(rbox(0.32,0.06,0.9,0.025,cush,-0.9,0.49,0))}
  {const s=S(-1.7),w=hullZ(s,0.42)-0.05;st.add(rbox(0.45,0.4,2*w,0.03,gel,-1.72,0.21,0));st.add(rbox(0.44,0.07,2*w-0.12,0.03,cush,-1.72,0.445,0));st.add(rbox(0.3,0.22,0.36,0.04,vmat('tankR',()=>new THREE.MeshStandardMaterial({color:0xb81c14,roughness:0.4})),-1.36,0.11,0.25));st.add(vcyl(0.03,0.03,0.03,VM.blackP(),10).translateX(-1.36).translateY(0.235).translateZ(0.3))}
  // centre console with a dash, a little windscreen, compass and throttle
  {const sh=new THREE.Shape();sh.moveTo(-0.43,0);sh.lineTo(0.1,0);sh.lineTo(0.08,0.86);sh.lineTo(-0.22,0.86);sh.lineTo(-0.432,0.6);sh.closePath();const eg=new THREE.ExtrudeGeometry(sh,{depth:0.44,bevelEnabled:true,bevelThickness:0.025,bevelSize:0.025,bevelSegments:3,curveSegments:4});eg.translate(0,0,-0.22);const cm=new THREE.Mesh(eg,gel);st.add(cm);
    const dash=vplane(0.2,0.3,vmat('dashS',()=>new THREE.MeshStandardMaterial({roughness:0.5,map:vtex('dashS',128,192,(x,w,h)=>{x.fillStyle='#1b1c1e';x.fillRect(0,0,w,h);for(const [cx,cy] of [[40,60],[88,60]]){x.fillStyle='#0a0a0b';x.beginPath();x.arc(cx,cy,20,0,TAU);x.fill();x.strokeStyle='#d8dadc';x.lineWidth=2;x.beginPath();x.arc(cx,cy,20,0,TAU);x.stroke();for(let i=0;i<9;i++){const a=Math.PI*0.8+i/8*Math.PI*1.4;x.beginPath();x.moveTo(cx+Math.cos(a)*14,cy+Math.sin(a)*14);x.lineTo(cx+Math.cos(a)*18,cy+Math.sin(a)*18);x.stroke()}x.strokeStyle='#e06020';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx-10,cy+6);x.stroke()}x.fillStyle='#3a3c40';x.fillRect(20,120,88,40)})})),0,0,0,0);
    dash.position.set(-0.33,0.734,0);dash.rotation.set(0,-Math.PI/2,0);dash.rotateX(-0.684);st.add(dash);
    const ws=new THREE.Mesh(vgeo('cws',()=>{const rows=[];for(let j=0;j<2;j++){const pts=[];for(let i=0;i<=8;i++){const zz=-1+i/4;pts.push([zz*0.3,0.885+j*0.24,0.05-0.08*zz*zz-j*0.14])}rows.push({x:0,pts})}return loftGeo(rows,{})}),BM.screen());st.add(ws);
    st.add(vtube([[-0.09,1.125,-0.3],[-0.06,1.125,0],[-0.09,1.125,0.3]],0.008,VM.alu(),12));
    const cp=new THREE.Mesh(new THREE.SphereGeometry(0.06,14,8,0,TAU,0,Math.PI/2),BM.screen());cp.position.set(-0.08,0.88,0);st.add(cp);st.add(vcyl(0.065,0.07,0.03,VM.blackP(),14).translateX(-0.08).translateY(0.875));
    st.add(rbox(0.12,0.1,0.06,0.02,VM.blackP(),-0.12,0.86,0.25));const lv=vcyl(0.01,0.01,0.2,VM.chrome(),8);lv.position.set(-0.17,0.96,0.27);lv.rotation.z=0.5;st.add(lv);E2(st,0.025,0.025,0.025,VM.blackP(),-0.22,1.05,0.27,10)}
  // cleats, bow light and fitting, stern light pole
  for(const z of [-1,1]){const s1=S(-1.9),s2=S(0.5);cleat(st,-1.9,s1.gy+0.022,z*(s1.gw-0.035),0);cleat(st,0.5,s2.gy+0.022,z*(s2.gw-0.035),0)}
  {const s=S(2.05);navLight(st,2.05,s.gy+0.02,0);cleat(st,1.6,S(1.6).gy+0.07,0,Math.PI/2);const t=new THREE.Mesh(new THREE.TorusGeometry(0.025,0.007,6,12),VM.chrome());t.position.set(1.75,0.12,0);t.rotation.y=Math.PI/2;st.add(t)}
  {const s=S(-2.0);const p=vcyl(0.011,0.011,0.75,VM.alu(),8);p.position.set(-1.98,s.gy+0.4,-(s.gw-0.12));st.add(p);E2(st,0.035,0.045,0.035,vmat('navW',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x303030,roughness:0.2})),-1.98,s.gy+0.8,-(s.gw-0.12),10)}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);
  // helm wheel (turns with the steering) and the outboard (pivots with the steering, propeller spins)
  const hw=helmWheel(0.165,false);hw.outer.position.set(-0.46,0.79,0);hw.outer.rotation.set(0,-Math.PI/2,0);hw.outer.rotateX(-0.64);g.add(hw.outer);
  const obCol=pick([0x1a1b1d,0xe8e8e4,0x5a5e64,0x1a1b1d],r);const ob=makeOutboard(0.8,obCol,0.62);ob.pv.position.set(-2.06,S(-2.05).gy+0.02,0);g.add(ob.pv);
  g.userData.steer=[ob.pv];g.userData.prop=[ob.prop];g.userData.helm=[hw.spin];return g}
// gauges for a dashboard
function gaugeTex(n){return vtex('gauges'+n,64*n,96,(x,w,h)=>{x.fillStyle='#16171a';x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const cx=32+i*64,cy=48,r=i===Math.floor(n/2)?26:22;x.fillStyle='#050506';x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();x.strokeStyle='#c8ccd0';x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke();x.lineWidth=1.5;for(let k=0;k<11;k++){const a=Math.PI*0.75+k/10*Math.PI*1.5;x.beginPath();x.moveTo(cx+Math.cos(a)*(r-7),cy+Math.sin(a)*(r-7));x.lineTo(cx+Math.cos(a)*(r-2),cy+Math.sin(a)*(r-2));x.stroke()}x.strokeStyle='#ff6a1a';x.lineWidth=2;const a=Math.PI*(0.9+i*0.17);x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*(r-6),cy+Math.sin(a)*(r-6));x.stroke()}})}
// a 90s sports boat, 7 m: deep-V hull with racing stripes, long foredeck, wrap-around screen, three bolster seats, rear bench, sun pad over the engine, stern drive
function makeSpeedboatMesh(col){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const hc=hexc(col);
  const hullM=vmat('hullF:'+col,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.22,map:bandTex('f'+col,-0.5,0.95,'#f4f3ee',[[-0.5,-0.08,'#d6d6d2'],[0.14,0.27,hc],[0.3,0.335,hc],[0.36,0.372,'#2a2b2d']])});m.userData.envK=1.2;return m});
  const B=1.16,H={key:'hullF',open:true,x0:-3.25,x1:3.75,B,y0:-0.5,y1:0.95,floorY:0.0,xfd:-0.15,cap:0.2,crown:0.09,hullM,floorM:BM.carpet(),railM:VM.chrome(),railR:0.016,N:34,
    sec:t=>{const gw=B*(t<0.4?0.93+0.07*Math.sin(t/0.4*Math.PI/2):Math.sqrt(Math.max(0,1-Math.pow((t-0.4)/0.6,2.6))));const gy=0.68+0.12*Math.pow(Math.max(0,t-0.5)/0.5,2);const k=-0.42+1.0*Math.pow(Math.max(0,t-0.6)/0.4,2.4);const cw=gw*0.86;const d=0.4+0.4*Math.max(0,t-0.4)/0.6;return {k,cw,cy:Math.min(k+cw*d,k+(gy-k)*0.55),gw,gy,fl:0.03*gw/B}}};
  const hb=buildHull(st,H);const S=hb.S;const gel=BM.gel(),vw=BM.vinyl(0xf2efe6),vc=BM.vinyl(col);const lw=x=>hullZ(S(x),0.0)-0.05;
  // sun pad over the engine, rear bench with backrest
  {const w=2*lw(-2.9)-0.04;st.add(rbox(0.66,0.6,w,0.04,gel,-2.89,0.3,0));st.add(rbox(0.62,0.08,w-0.16,0.035,vw,-2.89,0.64,0));st.add(rbox(0.6,0.02,0.12,0.008,vc,-2.89,0.683,0))}
  {const w=2*lw(-2.3)-0.06;st.add(rbox(0.45,0.38,w,0.03,gel,-2.32,0.19,0));st.add(rbox(0.46,0.09,w-0.12,0.04,vw,-2.3,0.42,0));const br=rbox(0.1,0.34,w-0.16,0.04,vw,-2.5,0.66,0);br.rotation.z=0.15;st.add(br);const bs=rbox(0.03,0.05,w-0.2,0.015,vc,-2.53,0.82,0);bs.rotation.z=0.15;st.add(bs)}
  // three bolster seats, the driver in the middle
  for(const z of [-0.56,0,0.56]){st.add(vcyl(0.05,0.08,0.4,VM.chrome(),12).translateX(-1.15).translateY(0.2).translateZ(z));st.add(rbox(0.44,0.1,0.44,0.045,vw,-1.15,0.49,z));const bk=rbox(0.1,0.42,0.44,0.045,vw,-1.4,0.74,z);bk.rotation.z=0.12;st.add(bk);const bc=rbox(0.04,0.06,0.4,0.02,vc,-1.43,0.95,z);bc.rotation.z=0.12;st.add(bc)}
  // dashboard with gauges, wrap-around windscreen with a frame, throttle
  {const sh=new THREE.Shape();sh.moveTo(-0.5,0);sh.lineTo(-0.15,0);sh.lineTo(-0.15,0.79);sh.lineTo(-0.474,0.878);sh.lineTo(-0.654,0.638);sh.lineTo(-0.52,0.45);sh.closePath();const eg=new THREE.ExtrudeGeometry(sh,{depth:1.24,bevelEnabled:true,bevelThickness:0.03,bevelSize:0.03,bevelSegments:3,curveSegments:4});eg.translate(0,0,-0.62);st.add(new THREE.Mesh(eg,gel));
    const gp=vplane(0.62,0.2,vmat('gaugesF',()=>new THREE.MeshStandardMaterial({roughness:0.4,map:gaugeTex(5)})),0,0,0);gp.position.set(-0.57,0.762,0);gp.rotation.set(0,-Math.PI/2,0);gp.rotateX(-0.6435);st.add(gp);
    const ws=new THREE.Mesh(vgeo('fws',()=>{const rows=[];for(let j=0;j<2;j++){const pts=[];for(let i=0;i<=16;i++){const zz=-1+i/8,W=0.98;const xb=-0.58+0.72*Math.sqrt(Math.max(0,1-zz*zz*0.96)),yb=0.74+0.1*(1-zz*zz);pts.push([zz*W*(j?0.95:1),yb+j*0.3,xb-j*0.22])}rows.push({x:0,pts})}return loftGeo(rows,{})}),BM.screen());st.add(ws);
    const fp=[];for(let i=0;i<=16;i++){const zz=-1+i/8;fp.push([-0.58+0.72*Math.sqrt(Math.max(0,1-zz*zz*0.96))-0.22,0.74+0.1*(1-zz*zz)+0.3,zz*0.98*0.95])}st.add(vtube(fp,0.012,VM.alu(),48));for(const z of [-1,1])st.add(vtube([[-0.42,0.75,z*0.97],[-0.64,1.04,z*0.93]],0.012,VM.alu(),4));
    st.add(rbox(0.14,0.08,0.08,0.02,VM.chrome(),-0.6,0.66,0.42));const lv=vcyl(0.012,0.012,0.24,VM.chrome(),8);lv.position.set(-0.66,0.76,0.42);lv.rotation.z=0.45;st.add(lv);E2(st,0.03,0.03,0.03,VM.blackP(),-0.71,0.87,0.42,10)}
  // side grab rails, foredeck hatch, bow light and cleats, swim platform
  for(const z of [-1,1]){const pts=[];for(const x of [-1.9,-1.5,-1.1,-0.75]){const s=S(x);pts.push([x,s.gy+0.07,z*(s.gw-0.11)])}st.add(vtube(pts,0.012,VM.chrome(),24));for(const x of [-1.9,-0.75]){const s=S(x);st.add(vcyl(0.01,0.01,0.07,VM.chrome(),6).translateX(x).translateY(s.gy+0.045).translateZ(z*(s.gw-0.11)))}
    for(const x of [-3.05,1.4]){const s=S(x);cleat(st,x,s.gy+0.022,z*(s.gw-0.1),0)}}
  {const s=S(1.0);st.add(rbox(0.6,0.03,0.6,0.04,gel,1.0,s.gy+0.11,0));const s2=S(3.2);navLight(st,3.2,s2.gy+0.06,0);cleat(st,2.8,S(2.8).gy+0.09,0,Math.PI/2)}
  st.add(rbox(0.36,0.05,1.7,0.02,BM.teak(),-3.43,0.1,0));for(const z of [-0.6,0.6])st.add(rbox(0.3,0.08,0.05,0.01,gel,-3.4,0.04,z));st.add(vtube([[-3.58,0.12,0.35],[-3.62,0.45,0.35]],0.01,VM.chrome(),3));
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);
  const hw=helmWheel(0.18,true);hw.outer.position.set(-0.66,0.83,0);hw.outer.rotation.set(0,-Math.PI/2,0);hw.outer.rotateX(-0.6435);g.add(hw.outer);
  // stern drive leg under the platform, pivots with the steering
  const pv=new THREE.Group();pv.position.set(-3.3,-0.05,0);const dark=vmat('obDark',()=>new THREE.MeshStandardMaterial({color:0x1d1e20,roughness:0.42,metalness:0.25})),grey=vmat('obGrey',()=>new THREE.MeshStandardMaterial({color:0x6a6e72,roughness:0.4,metalness:0.5}));
  pv.add(rbox(0.3,0.16,0.26,0.05,dark,-0.12,0.0,0));pv.add(rbox(0.2,0.5,0.1,0.04,dark,-0.18,-0.25,0));pv.add(rbox(0.4,0.012,0.26,0.005,dark,-0.2,-0.3,0));const gc=new THREE.Mesh(new THREE.CapsuleGeometry(0.06,0.28,4,10),dark);gc.rotation.z=Math.PI/2;gc.position.set(-0.18,-0.48,0);pv.add(gc);pv.add(rbox(0.18,0.14,0.016,0.005,dark,-0.12,-0.6,0));
  const prop=new THREE.Group();prop.position.set(-0.4,-0.48,0);const hub=vcyl(0.035,0.045,0.1,grey,10);hub.rotation.z=Math.PI/2;prop.add(hub);for(let i=0;i<3;i++){const b=new THREE.Mesh(vgeo('blade',()=>{const q=new THREE.BoxGeometry(0.05,0.13,0.008);q.translate(0,0.085,0);return q}),grey);b.scale.setScalar(1.2);const hb2=new THREE.Group();hb2.rotation.x=i/3*TAU;b.rotation.y=0.55;hb2.add(b);prop.add(hb2)}pv.add(prop);g.add(pv);
  g.userData.steer=[pv];g.userData.prop=[prop];g.userData.helm=[hw.spin];return g}
// a 90s sit-down jet ski: lofted hull with footwells, a hood and seat body, padded bars, jet nozzle that steers
function makeJetskiMesh(col){const g=new THREE.Group(),st=new THREE.Group();g.add(st);const hc=hexc(col);
  const hullM=vmat('hullJ:'+col,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.25,map:bandTex('j'+col,-0.3,0.9,'#f2f1ec',[[-0.3,-0.06,'#c9c9c5'],[0.08,0.2,hc],[0.215,0.23,'#1d1e20']])});m.userData.envK=1.1;return m});
  const deckM=vmat('jsDeck',()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85,map:vtex('jsdeck',128,128,(x,w,h)=>{x.fillStyle='#2c2e31';x.fillRect(0,0,w,h);x.strokeStyle='#3a3d41';x.lineWidth=2;for(let i=-w;i<w*2;i+=10){x.beginPath();x.moveTo(i,0);x.lineTo(i+h,h);x.stroke();x.beginPath();x.moveTo(i+h,0);x.lineTo(i,h);x.stroke()}},{rep:true})}));
  const B=0.56,H={key:'hullJ',x0:-1.4,x1:1.55,B,y0:-0.3,y1:0.9,lip:0.07,crown:0.0,hullM,deckM,railR:0.024,N:28,
    sec:t=>{const gw=B*(t<0.5?0.94+0.06*Math.sin(t/0.5*Math.PI/2):Math.sqrt(Math.max(0,1-Math.pow((t-0.5)/0.5,2.4))));const gy=0.24+0.2*Math.pow(Math.max(0,t-0.55)/0.45,2);const k=-0.2+0.62*Math.pow(Math.max(0,t-0.6)/0.4,2.2);const cw=gw*0.85;const d=0.32+0.4*Math.max(0,t-0.4)/0.6;return {k,cw,cy:Math.min(k+cw*d,k+(gy-k)*0.6),gw,gy,fl:0.03*gw/B}}};
  const hb=buildHull(st,H);const S=hb.S;
  // the body: seat base and hood in one lofted shell
  const bodyM=vmat('jsBody:'+col,()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.25,map:bandTex('jb'+col,0.2,0.9,hc,[[0.46,0.48,'#f2f1ec'],[0.49,0.495,'#1d1e20']])});m.userData.envK=1.1;return m});
  const sm=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
  const wB=x=>x<-1.18?0.12+0.08*sm(-1.3,-1.18,x):x<0.25?0.2+0.2*sm(-0.2,0.25,x):x<0.7?0.4+0.02*sm(0.25,0.7,x):0.42*Math.sqrt(Math.max(0,1-Math.pow((x-0.7)/0.72,2)));
  const hB=x=>{const b=S(x).gy;return x<-0.2?0.6:x<0.3?0.6+0.2*sm(-0.2,0.25,x):x<0.8?0.8-0.1*sm(0.3,0.8,x):Math.max(b,0.7-0.24*sm(0.8,1.4,x))};
  const bx=[];for(let i=0;i<=40;i++)bx.push(-1.3+i/40*2.72);
  const sec=x=>{const w=wB(x),h=hB(x),b=S(x).gy-0.01;const r=[];for(let i=0;i<=12;i++){const a=-Math.PI/2+Math.PI*i/12,sa=Math.sin(a),ca=Math.cos(a);r.push([w*Math.sign(sa)*Math.pow(Math.abs(sa),0.6),b+(h-b)*Math.pow(Math.abs(ca),0.45)])}return r};
  {const o=new THREE.Mesh(vgeo('jsBody',()=>loftGeo(bx.map(x=>({x,pts:sec(x)})),{y0:0.2,y1:0.9,out:p=>[0,p.y-0.3,p.z]})),bodyM);o.castShadow=true;st.add(o);const c=new THREE.Mesh(vgeo('jsBodyCap',()=>polyGeo(sec(-1.3),-1.3,[-1,0,0],(z,y)=>[z,(y-0.2)/0.7])),bodyM);st.add(c)}
  // seat, grab handle, instrument pod, steering column and bars
  const seatM=BM.vinyl(0x18191b);{const s=rbox(1.04,0.13,0.44,0.06,seatM,-0.7,0.66,0);st.add(s);st.add(rbox(1.0,0.02,0.45,0.01,BM.vinyl(0x5a5d62),-0.7,0.6,0))}
  st.add(vtube([[-1.2,0.6,-0.12],[-1.27,0.7,-0.1],[-1.29,0.71,0],[-1.27,0.7,0.1],[-1.2,0.6,0.12]],0.014,VM.blackP(),16));
  st.add(rbox(0.14,0.07,0.2,0.03,VM.blackP(),0.22,0.83,0));{const d=vplane(0.1,0.05,vmat('jsLcd',()=>new THREE.MeshStandardMaterial({color:0x7a9a6a,roughness:0.2,emissive:0x101a10})),0.15,0.85,0,-Math.PI/2);d.rotateX(-0.5);st.add(d)}
  st.add(vtube([[0.16,0.78,0],[0.08,0.9,0],[0.03,1.0,0]],0.025,VM.blackP(),6));
  st.add(vtube([[-0.01,1.0,-0.36],[0.02,1.01,-0.16],[0.03,1.015,0],[0.02,1.01,0.16],[-0.01,1.0,0.36]],0.012,VM.blackP(),16));st.add(rbox(0.07,0.055,0.24,0.025,BM.vinyl(col),0.03,1.03,0));for(const z of [-1,1]){C2(st,0.019,0.019,0.13,VM.rubber(),-0.015,1.0,z*0.34,Math.PI/2);B2(st,0.07,0.012,0.012,0.004,VM.alu(),0.02,1.0,z*0.25)}
  // sponsons, bow eye
  for(const z of [-1,1]){const sp=rbox(0.34,0.05,0.025,0.01,VM.blackP(),-1.1,0.06,z*0.55);sp.rotation.x=z*0.2;st.add(sp)}{const t=new THREE.Mesh(new THREE.TorusGeometry(0.022,0.007,6,12),VM.chrome());t.position.set(1.41,0.25,0);t.rotation.y=Math.PI/2;st.add(t)}
  st.traverse(o=>{if(o.isMesh)o.castShadow=true});const m=mergeStatic(st);g.remove(st);g.add(m);
  const pv=new THREE.Group();pv.position.set(-1.38,-0.04,0);const nz=vcyl(0.075,0.06,0.2,VM.blackP(),14);nz.rotation.z=Math.PI/2;nz.position.x=-0.1;pv.add(nz);g.add(pv);g.userData.steer=[pv];return g}
