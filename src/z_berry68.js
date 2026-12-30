// ================= v68: blueberry patches (blåbärsris) =================
// Low dense shrubs of thin green twigs with small pointed leaves, and small dusty-blue berries with a crown at the end, hanging under the leaves.
// Each patch is a few clumps side by side. Clumps near the player have many small sprigs; further off a lighter version with fewer, larger ones.
const BER68={R:55,near:8,CAP:700,m:null,cells:new Map()};
// eight sprigs drawn leaf by leaf: a green zigzag twig with small pointed oval leaves on both sides, pale midrib and fine veins
function berryTex68(){const W=1024,H=1024,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true}),r=mulberry32(6868);
  const leaf=(x,y,a,L,B,k)=>{const w=L*(0.27+r()*0.05),hue=r(),R=Math.round,col=(f)=>hue<0.62?[88*f,128*f,44*f]:hue<0.9?[112*f,146*f,54*f]:[126*f,120*f,46*f];const css=q=>`rgb(${R(q[0])},${R(q[1])},${R(q[2])})`;c.save();c.translate(x,y);c.rotate(a);c.scale(1,B);
    const path=()=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*0.12,-w*0.95,L*0.55,-w*1.35,L*0.97,-w*0.1);c.lineTo(L,0);c.lineTo(L*0.97,w*0.1);c.bezierCurveTo(L*0.55,w*1.35,L*0.12,w*0.95,0,0);c.closePath()};
    path();const g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,css(col(0.62*k)));g.addColorStop(0.5,css(col(0.92*k)));g.addColorStop(1,css(col(1.05*k)));c.fillStyle=g;c.fill();c.save();path();c.clip();
    c.fillStyle='rgba(18,34,8,0.2)';c.fillRect(0,0,L,w*1.5);c.lineWidth=1;for(let i=1;i<7;i++)for(const s of [-1,1]){const u=L*(0.08+i*0.125);c.strokeStyle='rgba(26,50,14,0.42)';c.beginPath();c.moveTo(u,0);c.quadraticCurveTo(u+L*0.09,s*w*0.4,u+L*0.16,s*w);c.stroke();c.strokeStyle='rgba(214,232,150,0.16)';c.beginPath();c.moveTo(u+2.5,0);c.quadraticCurveTo(u+L*0.09+2.5,s*w*0.4,u+L*0.16+2.5,s*w);c.stroke()}
    if(r()<0.13){c.strokeStyle='rgba(140,52,26,0.55)';c.lineWidth=5;path();c.stroke()}else{c.strokeStyle='rgba(30,52,14,0.4)';c.lineWidth=2.4;path();c.stroke()}c.restore();
    c.strokeStyle='rgba(196,212,128,0.8)';c.lineWidth=1.7;c.beginPath();c.moveTo(-3,0);c.lineTo(L*0.93,0);c.stroke();c.restore()};
  const sprig=(x,y,a,len,n,L,k)=>{let px=x,py=y;const P=[];for(let i=0;i<n;i++){const s=i%2?1:-1,q=a+s*0.13,st=len/n;const nx=px+Math.cos(q)*st,ny=py+Math.sin(q)*st;c.strokeStyle=k<0.8?'#4a5a26':'#6f8a34';c.lineWidth=lerp(5.5,2.4,i/n);c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();P.push([nx,ny,s,i]);px=nx;py=ny}
    for(const [X,Y,s,i] of P){const t=i/n;leaf(X,Y,a+(i===n-1?0:s*(0.95-0.35*t+(r()-0.5)*0.35)),L*(0.72+0.4*Math.sin(Math.PI*(0.2+t*0.65))+(r()-0.5)*0.2),0.62+r()*0.38,k*(0.86+r()*0.24))}};
  for(let q=0;q<8;q++){const x0=(q%4)*256,y0=Math.floor(q/4)*512;c.save();c.beginPath();c.rect(x0+3,y0+3,250,506);c.clip();const up=-Math.PI/2;
    sprig(x0+128,y0+330,up-0.62-r()*0.2,185,6,62,0.72);sprig(x0+128,y0+360,up+0.62+r()*0.2,195,6,62,0.76);sprig(x0+128,y0+508,up+(r()-0.5)*0.12,430,11,74,1);if(q%2)sprig(x0+130,y0+240,up+0.5*(r()<0.5?-1:1),150,5,56,1.02);c.restore()}
  // plain data, so that the clear parts can carry the leaf colour: no dark rims
  const D=c.getImageData(0,0,W,H).data,o=new Uint8Array(D.length);for(let i=0;i<D.length;i+=4){if(D[i+3]<10){o[i]=74;o[i+1]=106;o[i+2]=38;o[i+3]=0}else{o[i]=D[i];o[i+1]=D[i+1];o[i+2]=D[i+2];o[i+3]=D[i+3]}}
  const t=new THREE.DataTexture(o,W,H,THREE.RGBAFormat);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=ANISO;t.needsUpdate=true;return t}
function berryShrub68(seed,near){const r=mulberry32(seed),p=[],n=[],c=[],uv=[],bp=[],bn=[],bc=[];
  const add=(a,b,s)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l]};
  // one sprig: a card that bends outwards, darker low down in the shrub
  const nodes=[],sprig=(o,az,el,L,k)=>{const q=Math.floor(r()*8),u0=(q%4)/4+0.004,v0=q<4?0:0.5,rows=near?3:2,side=[-Math.sin(az),(r()-0.5)*0.5,Math.cos(az)],W=L*0.25,t=0.85+r()*0.3,warm=r();let at=o,e=el;const R=[];
    for(let i=0;i<rows;i++){const d=[Math.cos(az)*Math.cos(e),Math.sin(e),Math.sin(az)*Math.cos(e)],f=cross(side,d),N=norm(add([Math.cos(az)*0.25,0.8,Math.sin(az)*0.25],f,f[1]<0?-0.5:0.5)),v=i/(rows-1),h=Math.max(0,at[1]);const s=k*t*(0.42+1.0*Math.min(1,h/0.22));R.push([add(at,side,-W),add(at,side,W),N,v,[s*(warm>0.85?1.2:1),s,s*0.92]]);if(i<rows-1){at=add(at,d,L/(rows-1));e-=0.5}}
    nodes.push([add(o,add(at,o,-1),0.62),az]);
    for(let i=0;i+1<rows;i++){const A=R[i],B=R[i+1],V=(X,s)=>{p.push(...X[s]);n.push(...X[2]);c.push(...X[4]);uv.push(u0+s*0.242,v0+0.003+(1-X[3])*0.494)};V(A,0);V(A,1);V(B,0);V(B,0);V(A,1);V(B,1)}};
  const berry=(o,R)=>{// sphere with a flat, star-edged crown at the lower end
    const ax=norm([(r()-0.5)*1.3,-0.8,(r()-0.5)*1.3]),s=norm(cross(ax,[0.3,0.1,0.9])),t=cross(ax,s),seg=near?7:4,rg=near?[[-1,0],[-0.62,0.78],[0.05,1],[0.68,0.74],[0.86,0.5],[0.66,0]]:[[-1,0],[0,1],[0.85,0]];const dust=r()<0.25?0.35:0.8+r()*0.5;
    const pt=(i,j)=>{const [h,w]=rg[i],a=j/seg*TAU,star=near&&i===4?(j%2?1.14:0.92):1,cs=Math.cos(a)*w*star,sn=Math.sin(a)*w*star;const v=[ax[0]*h+s[0]*cs+t[0]*sn,ax[1]*h+s[1]*cs+t[1]*sn,ax[2]*h+s[2]*cs+t[2]*sn];return v};
    const col=i=>{const w=rg[i][0];if(near&&i>=5)return [0.012,0.013,0.03];if(near&&i===4)return [0.07,0.08,0.13];return [0.062*dust+0.008*w,0.08*dust+0.008*w,0.155*dust+0.015*w]};
    for(let i=0;i+1<rg.length;i++)for(let j=0;j<seg;j++){const V=[[i,j],[i+1,j],[i,j+1],[i,j+1],[i+1,j],[i+1,j+1]];for(const [a,b] of V){const v=pt(a,b%seg),N=norm(near&&a>=5?ax:v),k=col(a);bp.push(o[0]+v[0]*R,o[1]+v[1]*R,o[2]+v[2]*R);bn.push(N[0],N[1],N[2]);const lt=0.75+0.75*Math.max(0,N[1]*0.7+0.3)+0.25*Math.max(0,N[0]);bc.push(k[0]*lt,k[1]*lt,k[2]*lt)}}};
  const S=near?92:38,big=near?1:1.35;
  // low, flat and dark sprigs hide the ground, then the upright ones, highest in the middle
  for(let i=0;i<S*0.8;i++){const a=i*2.39996,d=Math.sqrt((i+0.5)/(S*0.8))*0.6;sprig([Math.cos(a)*d,0.035+r()*0.05,Math.sin(a)*d],r()*TAU,0.1+r()*0.45,0.2*big,1.0)}
  for(let i=0;i<S;i++){const a=i*2.39996+r()*0.6,d=Math.sqrt((i+0.5)/S)*0.6*(0.85+r()*0.3),H=(0.15-0.1*d*d/0.36)*(0.7+r()*0.6),m=near?4:3;for(let j=0;j<m;j++){const az=j/m*TAU+r()*1.4,o=[Math.cos(a)*d+Math.cos(az)*0.02,H*(0.35+0.65*r()),Math.sin(a)*d+Math.sin(az)*0.02];sprig(o,az*0.6+a*0.4,0.85+r()*0.55,(0.12+r()*0.055)*big,1)}}
  const NB=near?52:22;for(let i=0;i<NB;i++){const [at,az]=nodes[Math.floor(S*0.8+r()*(nodes.length-S*0.8))];const o=[at[0]+Math.cos(az)*0.012,at[1]+0.004,at[2]+Math.sin(az)*0.012];if(near&&!(i%4))berry([o[0]+0.012,o[1]-0.007,o[2]+0.007],0.0062+r()*0.0014);berry(o,near?0.0066+r()*0.0018:0.0105)}
  const G=(p,n,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g};const g=G(p,n,c);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return [g,G(bp,bn,bc)]}
berryCell=(f=>function(gx,gy){const k=gx*100003+gy,M=BER68.cells;let b=M.get(k);if(b===undefined){if(M.size>20000)M.clear();M.set(k,b=f(gx,gy))}return b})(berryCell);
// how close a point is to a blueberry patch: the grass leaves room for it
function berryGap68(x,y){const cx=Math.floor(x/BERG),cy=Math.floor(y/BERG);let d=9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const b=berryCell(cx+i,cy+j);if(b)d=Math.min(d,Math.hypot(b.x-x,b.y-y)/b.s)}return d}
{const _p=plot67;plot67=function(x,y,g){const O=_p(x,y,g);if(O.d>0){const c=covAt(x,y);if(c===C_FOREST||c===C_NAT||c===C_SCRUB){const d=berryGap68(x,y);if(d<2.9){const k=sstep(1.2,2.7,d);O.d*=k*k;O.l=Math.min(O.l,lerp(0.12,0.4,k));O.f*=k}}}return O}}
initBerries=function(){const leafM=new THREE.MeshStandardMaterial({vertexColors:true,map:berryTex68(),alphaTest:0.42,roughness:0.62,side:THREE.DoubleSide});leafM.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.0;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};
  const berM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.42,side:THREE.DoubleSide});ENV_MATS.push(leafM,berM);leafM.userData.envK=0.8;berM.userData.envK=0.9;const mk=(g,m,cap)=>{const o=new THREE.InstancedMesh(g,m,cap);o.count=0;o.frustumCulled=false;o.receiveShadow=true;o.raycast=()=>{};scene.add(o);return o};
  BER68.leafM=leafM;const a=berryShrub68(681,true),b=berryShrub68(681,false);BER68.m=[mk(a[0],leafM,90),mk(a[1],berM,90),mk(b[0],leafM,BER68.CAP),mk(b[1],berM,BER68.CAP)];BBUSH=BER68.m[2];BBERRY=BER68.m[3]};
updateBerries=function(force){if(!BBUSH)initBerries();const snow=U50.uSnow50.value>0.5,aut=U56.uAut56.value;if(snow!==BER68.snow||aut!==BER68.aut){BER68.snow=snow;BER68.aut=aut;force=true;BER68.leafM.color.setRGB(1+1.1*aut,1-0.55*aut,1-0.35*aut)}
  if(!force&&Math.hypot(P.x-berryAt.x,P.y-berryAt.y)<2.5)return;berryAt={x:P.x,y:P.y};const M=BER68.m,N=[0,0,0,0];
  if(!snow){const cx=Math.round(P.x/BERG),cy=Math.round(P.y/BERG),n=Math.ceil(BER68.R/BERG);
    for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){if(i*i+j*j>n*n)continue;const b=berryCell(cx+i,cy+j);if(!b)continue;const dd=Math.hypot(b.x-P.x,b.y-P.y),near=dd<BER68.near?0:2,ate=dd>26||BER_PICKED.has(b.k);
      if(!b.t68){b.t68=[];const h=k=>hash2(Math.round(b.x*10),Math.round(b.y*10),6800+k),nn=6+Math.floor(h(0)*4);for(let q=0;q<=nn;q++){const a=b.a+q/nn*TAU+h(q*4+1)*0.7,d=q?(0.6+h(q*4+2)*0.95)*b.s:0,x=b.x+Math.cos(a)*d,y=b.y+Math.sin(a)*d,s=b.s*(q?0.6+h(q*4+3)*0.4:1);if(q&&covAt(x,y)===C_PAVED)continue;
          const gx=(groundAt(x+0.4,y)-groundAt(x-0.4,y))/0.8,gy=(groundAt(x,y+0.4)-groundAt(x,y-0.4))/0.8;_gp.set(-gx,1,-gy).normalize();_gq.setFromUnitVectors(_gy,_gp);_qT.setFromAxisAngle(_gy,h(q*4+4)*TAU);_gq.multiply(_qT);_gs.set(s,s*(0.85+h(q+40)*0.35),s);_gp.set(x,groundAt(x,y),y);b.t68.push(new THREE.Matrix4().compose(_gp,_gq,_gs))}}
      for(const m of b.t68){if(N[near]>=M[near].instanceMatrix.count)break;M[near].setMatrixAt(N[near]++,m);if(!ate)M[near+1].setMatrixAt(N[near+1]++,m)}}}
  M.forEach((m,i)=>{m.count=N[i];m.visible=N[i]>0;m.instanceMatrix.needsUpdate=true})};
{const _n=berryNear;berryNear=function(){return U50.uSnow50.value>0.5?null:_n()}}
