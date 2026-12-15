
// ================= v62 (Jonas: "barely works on slow computers, even with low graphics") =================
// Measured with a software GPU as a stand-in for a weak laptop: the cost is mostly pixels (half the resolution
// made frames 2.5x faster, the painted filter alone was ~30%), then draw calls, then script work while loading.
// 1) the drawing resolution follows the frame rate (RS62 in c_render.js), 2) a lighter painted filter and no
//    multisampling on low graphics (c2_post.js), 3) tiny far things are not drawn, 4) loading: low-res drawing a few
//    times a second while the world is built (k_main.js), the Porsche warm-up waits for the start screen and its
//    decals use a fast ray grid, cat and animal coats are painted after loading, the sounds come as vox.js afterwards.

// ---- 1. render resolution: Auto follows the frame rate, or a fixed 100/75/50 % from Settings ----
const RES62={fr:[],last:performance.now(),hold:0,ceil:1,ceilT:0};
function resMode62(){const m=SET52.res;return m===1||m===0.75||m===0.5?m:'auto'}
function rsSet62(s){s=Math.max(RS62.min,Math.min(RS62.max,s));if(Math.abs(s-RS62.s)<0.005)return;RS62.s=s;resize()}
function rsReady62(){RS62.min=0.5;const m=resMode62();if(m!=='auto'){rsSet62(m);return}
  // a big screen on low graphics starts a bit lower; Auto then finds its own level within a few seconds
  const pr=Math.min(devicePixelRatio,GFX.high?1.25:1),px=innerWidth*innerHeight*pr*pr;rsSet62(!GFX.high&&px>2.2e6?0.8:1)}
(function rsLoop62(){const now=performance.now(),dt=now-RES62.last;RES62.last=now;
  try{if(worldReady&&resMode62()==='auto'&&!document.hidden&&!menuOpen&&!S.paused&&!S.map&&dt<2500){RES62.fr.push(dt);RES62.sum=(RES62.sum||0)+dt;
    if(RES62.fr.length>=40||(RES62.sum>2500&&RES62.fr.length>=4)){RES62.sum=0;const a=RES62.fr.sort((x,y)=>x-y),med=a[a.length>>1];RES62.fr=[];
      if(now>RES62.ceilT)RES62.ceil=RS62.max;
      if(med>36&&RS62.s>RS62.min+0.004){// slower than ~28 fps: fewer pixels, and do not climb back above this level for a while
        RES62.ceil=Math.max(RS62.min,RS62.s-0.04);RES62.ceilT=now+40000;rsSet62(RS62.s*(med>70?0.72:med>50?0.8:0.88));RES62.hold=3}
      else if(med<23&&RS62.s<Math.min(RS62.max,RES62.ceil)-0.004){if(--RES62.hold<=0){rsSet62(Math.min(RES62.ceil,RS62.s+0.07));RES62.hold=2}}
      else RES62.hold=Math.max(RES62.hold,1)}}
    else if(dt>=2500){RES62.fr=[];RES62.sum=0}}catch(e){}
  requestAnimationFrame(rsLoop62)})();
// switching graphics keeps the chosen resolution
{const _t=toggleGfx;toggleGfx=function(){_t.apply(this,arguments);if(worldReady)rsReady62()}}

// ---- 3. tiny far things: anything smaller than about a pixel on screen is skipped (lit lamps, glass, water and
//      instanced grass/trees are always drawn) ----
const CULL62={on:true,k:0,_s:new THREE.Sphere()};
function cullK62(){// projected radius in pixels = r/d * K
  const h=renderer.domElement.height||innerHeight;CULL62.k=h*0.5/Math.tan(camera.fov*Math.PI/360);CULL62.lim=GFX.high?0.55:0.9}
function cullable62(o){if(o._c62===undefined)o._c62=!!(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry);if(!o._c62)return false;
  // the material is checked every time: lamps switch their glow on at night
  const m=o.material;return !!m&&!Array.isArray(m)&&!m.transparent&&!m.isShaderMaterial&&!m.isMeshBasicMaterial&&!(m.emissive&&(m.emissive.r+m.emissive.g+m.emissive.b)>0.02&&m.emissiveIntensity>0)}
{const F=THREE.Frustum.prototype,_io=F.intersectsObject;
  F.intersectsObject=function(o){if(CULL62.on&&CULL62.k&&cullable62(o)){const g=o.geometry;if(g.boundingSphere===null)g.computeBoundingSphere();
      const s=CULL62._s.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);const cp=camera.position,d=Math.hypot(s.center.x-cp.x,s.center.y-cp.y,s.center.z-cp.z)-s.radius;
      if(d>20&&s.radius*CULL62.k<CULL62.lim*d)return false;return this.intersectsSphere(s)}
    return _io.call(this,o)}}
{const _r=renderScene;renderScene=function(){cullK62();return _r.apply(this,arguments)}}

// ---- 4a. a ray grid for the Porsche decals: the same hits as THREE.Raycaster, without testing every triangle per ray ----
const RG62=new WeakMap();
function rgBuild62(mesh){const g=mesh.geometry,pa=g.attributes.position,ix=g.index,n=ix?ix.count/3|0:pa.count/3|0,M=mesh.matrixWorld;
  const T=new Float32Array(n*9),Nl=new Float32Array(n*3),va=new THREE.Vector3(),vb=new THREE.Vector3(),vc=new THREE.Vector3(),la=new THREE.Vector3(),lb=new THREE.Vector3(),lc=new THREE.Vector3(),tn=new THREE.Vector3();
  let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9;
  for(let t=0;t<n;t++){const a=ix?ix.getX(t*3):t*3,b=ix?ix.getX(t*3+1):t*3+1,c=ix?ix.getX(t*3+2):t*3+2;
    la.fromBufferAttribute(pa,a);lb.fromBufferAttribute(pa,b);lc.fromBufferAttribute(pa,c);THREE.Triangle.getNormal(la,lb,lc,tn);Nl[t*3]=tn.x;Nl[t*3+1]=tn.y;Nl[t*3+2]=tn.z;
    va.copy(la).applyMatrix4(M);vb.copy(lb).applyMatrix4(M);vc.copy(lc).applyMatrix4(M);const o=t*9;
    T[o]=va.x;T[o+1]=va.y;T[o+2]=va.z;T[o+3]=vb.x;T[o+4]=vb.y;T[o+5]=vb.z;T[o+6]=vc.x;T[o+7]=vc.y;T[o+8]=vc.z;
    for(let k=0;k<9;k+=3){const X=T[o+k],Y=T[o+k+1],Z=T[o+k+2];if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;if(Z<z0)z0=Z;if(Z>z1)z1=Z}}
  const e=1e-4;x0-=e;y0-=e;z0-=e;x1+=e;y1+=e;z1+=e;const R=Math.max(4,Math.min(48,Math.round(Math.cbrt(n/3)))),nx=R,ny=R,nz=R,sx=(x1-x0)/nx,sy=(y1-y0)/ny,sz=(z1-z0)/nz;
  const cnt=new Uint32Array(nx*ny*nz+1),cell=(X,Y,Z)=>[Math.min(nx-1,Math.max(0,Math.floor((X-x0)/sx))),Math.min(ny-1,Math.max(0,Math.floor((Y-y0)/sy))),Math.min(nz-1,Math.max(0,Math.floor((Z-z0)/sz)))];
  const rng=t=>{const o=t*9;const a=cell(Math.min(T[o],T[o+3],T[o+6]),Math.min(T[o+1],T[o+4],T[o+7]),Math.min(T[o+2],T[o+5],T[o+8])),b=cell(Math.max(T[o],T[o+3],T[o+6]),Math.max(T[o+1],T[o+4],T[o+7]),Math.max(T[o+2],T[o+5],T[o+8]));return [a,b]};
  const each=(t,f)=>{const [a,b]=rng(t);for(let k=a[2];k<=b[2];k++)for(let j=a[1];j<=b[1];j++)for(let i=a[0];i<=b[0];i++)f((k*ny+j)*nx+i)};
  for(let t=0;t<n;t++)each(t,c=>cnt[c+1]++);for(let c=0;c<nx*ny*nz;c++)cnt[c+1]+=cnt[c];
  const L=new Uint32Array(cnt[nx*ny*nz]),fill=cnt.slice();for(let t=0;t<n;t++)each(t,c=>{L[fill[c]++]=t});
  return {T,Nl,n,x0,y0,z0,x1,y1,z1,nx,ny,nz,sx,sy,sz,start:cnt,L,stamp:new Uint32Array(n),ray:0,side:mesh.material?mesh.material.side:THREE.FrontSide,ver:g.uuid+':'+M.elements.join(',')}}
function rgGet62(m){let G=RG62.get(m);const ver=m.geometry.uuid+':'+m.matrixWorld.elements.join(',');if(!G||G.ver!==ver){G=rgBuild62(m);RG62.set(m,G)}return G}
// nearest hit along o + t d (t in [0, far]) in one mesh; Möller–Trumbore with three's side rules
function rgCast62(G,o,d,far){const {T}=G;G.ray++;if(G.ray>4e9){G.ray=1;G.stamp.fill(0)}const ray=G.ray;
  // clip to the box
  let t0=0,t1=far;const O=[o.x,o.y,o.z],D=[d.x,d.y,d.z],B0=[G.x0,G.y0,G.z0],B1=[G.x1,G.y1,G.z1];
  for(let a=0;a<3;a++){if(Math.abs(D[a])<1e-12){if(O[a]<B0[a]||O[a]>B1[a])return null;continue}let ta=(B0[a]-O[a])/D[a],tb=(B1[a]-O[a])/D[a];if(ta>tb){const q=ta;ta=tb;tb=q}if(ta>t0)t0=ta;if(tb<t1)t1=tb;if(t0>t1)return null}
  const N=[G.nx,G.ny,G.nz],S=[G.sx,G.sy,G.sz],P=[0,0,0],st=[0,0,0],tmax=[0,0,0],tdel=[0,0,0];
  for(let a=0;a<3;a++){const p=O[a]+D[a]*t0;P[a]=Math.min(N[a]-1,Math.max(0,Math.floor((p-B0[a])/S[a])));st[a]=D[a]>0?1:D[a]<0?-1:0;
    if(st[a]===0){tmax[a]=1e30;tdel[a]=1e30}else{const nb=B0[a]+(P[a]+(st[a]>0?1:0))*S[a];tmax[a]=(nb-O[a])/D[a];tdel[a]=S[a]/Math.abs(D[a])}}
  let best=null,bt=Infinity;const dbl=G.side===THREE.DoubleSide,back=G.side===THREE.BackSide;
  for(let guard=0;guard<512;guard++){const c=(P[2]*G.ny+P[1])*G.nx+P[0];
    for(let q=G.start[c],qe=G.start[c+1];q<qe;q++){const t=G.L[q];if(G.stamp[t]===ray)continue;G.stamp[t]=ray;const k=t*9;
      // three tests (c,b,a) with culling for BackSide, (a,b,c) for FrontSide, no culling for DoubleSide
      let ax=T[k],ay=T[k+1],az=T[k+2],bx=T[k+3],by=T[k+4],bz=T[k+5],cx=T[k+6],cy=T[k+7],cz=T[k+8];if(back){let s=ax;ax=cx;cx=s;s=ay;ay=cy;cy=s;s=az;az=cz;cz=s}
      const e1x=bx-ax,e1y=by-ay,e1z=bz-az,e2x=cx-ax,e2y=cy-ay,e2z=cz-az;const nx=e1y*e2z-e1z*e2y,ny=e1z*e2x-e1x*e2z,nz=e1x*e2y-e1y*e2x;
      let DdN=d.x*nx+d.y*ny+d.z*nz,sg;if(DdN>0){if(!dbl)continue;sg=1}else if(DdN<0){sg=-1;DdN=-DdN}else continue;
      const dx=o.x-ax,dy=o.y-ay,dz=o.z-az;const qx=dy*e2z-dz*e2y,qy=dz*e2x-dx*e2z,qz=dx*e2y-dy*e2x;const b1=sg*(d.x*qx+d.y*qy+d.z*qz);if(b1<0)continue;
      const rx=e1y*dz-e1z*dy,ry=e1z*dx-e1x*dz,rz=e1x*dy-e1y*dx;const b2=sg*(d.x*rx+d.y*ry+d.z*rz);if(b2<0||b1+b2>DdN)continue;
      const QdN=-sg*(dx*nx+dy*ny+dz*nz);if(QdN<0)continue;const tt=QdN/DdN;if(tt<=far&&tt<bt){bt=tt;best=t}}
    // stop once the next cell starts beyond the best hit
    const a=tmax[0]<tmax[1]?(tmax[0]<tmax[2]?0:2):(tmax[1]<tmax[2]?1:2);if(tmax[a]>Math.min(bt,t1))break;P[a]+=st[a];if(P[a]<0||P[a]>=N[a])break;tmax[a]+=tdel[a]}
  return best===null?null:{t:bt,tri:best}}
{const _h=hit44;hit44=function(T,o,d){try{let bt=Infinity,bg=null,btri=-1;for(const m of T){if(!m.isMesh||Array.isArray(m.material)||!m.geometry.attributes.position)return _h(T,o,d);
      const G=rgGet62(m),h=rgCast62(G,o,d,8);if(h&&h.t<bt){bt=h.t;bg=G;btri=h.tri}}
    if(!bg)return null;const n=new THREE.Vector3(bg.Nl[btri*3],bg.Nl[btri*3+1],bg.Nl[btri*3+2]);if(n.dot(d)>0)n.negate();
    return {p:new THREE.Vector3().copy(o).addScaledVector(d,bt),n}}catch(e){console.error('hit62',e);return _h(T,o,d)}}}

// ---- 4b. painted coats (cats, animals, the dog) are made after loading: the material is ready at once with a plain
//      coat of the right colours, and the full painted fur is filled in on the start screen, or one by one while playing ----
const COAT62=[];
coatMat41=function(key,belly,coat,back,o){return vmat('fur41:'+key,()=>{
  // same size as the painted coat (256 x 512), so the finished picture can be copied into the same textures later
  const W=256,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),g=x.createLinearGradient(0,H,0,0);g.addColorStop(0,belly);g.addColorStop((o&&o.b0)||0.28,belly);g.addColorStop((o&&o.b1)||0.46,coat);g.addColorStop(0.82,coat);g.addColorStop(1,back);x.fillStyle=g;x.fillRect(0,0,W,H);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;
  const nc=document.createElement('canvas');nc.width=W;nc.height=H;const nx=nc.getContext('2d');nx.fillStyle='rgb(128,128,255)';nx.fillRect(0,0,W,H);const nt=new THREE.CanvasTexture(nc);nt.anisotropy=ANISO;
  const m=new THREE.MeshStandardMaterial({map:t,normalMap:nt,normalScale:new THREE.Vector2(0.6,0.6),roughness:0.93});m.userData.furKey=key;
  COAT62.push(()=>{const r=coatCanvas41(key,belly,coat,back,o);t.image=r.c;t.needsUpdate=true;nt.image=nrmFromH41(r.hc,2.4).image;nt.needsUpdate=true});return m})};
furMat=function(key,belly,coat,back,o){return coatMat41(key,belly,coat,back,o)};
{let ct=0;const _u=updateChunks;updateChunks=function(){const r=_u.apply(this,arguments);
  if(COAT62.length&&worldReady){const now=performance.now();if(!S.playing||now-ct>700){ct=now;const f=COAT62.shift();try{f()}catch(e){console.error('coat62',e)}}}return r}}

// ---- 4c. Jonas's recorded sounds arrive after the world is ready (vox.js, ~0.8 MB that no longer holds up the start) ----
const VOX62={state:0};
function voxFetch62(){if(VOX62.state)return;VOX62.state=1;const url='vox.js'+(window.__LZ_VOXV?'?v='+window.__LZ_VOXV:'');
  const done=()=>{VOX62.state=2;try{voxPreload()}catch(e){}};
  fetch(url).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.text()}).then(code=>{const s=document.createElement('script');s.text=code+'\n//# sourceURL=vox.js';document.body.appendChild(s);
      if(Object.keys(VOX_DATA).length)return done();throw new Error('inline refused')})
    .catch(()=>{const s=document.createElement('script');s.src=url;s.onload=done;s.onerror=()=>{VOX62.state=3};document.body.appendChild(s)})}
{const _u=updateChunks;updateChunks=function(){const r=_u.apply(this,arguments);if(worldReady&&!VOX62.q){VOX62.q=1;setTimeout(voxFetch62,300)}return r}}
