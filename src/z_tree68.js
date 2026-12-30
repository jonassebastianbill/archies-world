// ================= v68: tree trunks with a natural shape =================
// Every stem is one smooth tube along a gently bent line: buttressed roots at the foot, an uneven cross-section, a steady taper up into the
// crown, and real limbs from the stem out to each clump of leaves. The same line is built twice: a light version for the terrain chunks and
// a detailed one (roots, knots, dead twigs) that takes over for the trees nearest the player.
const T68={R:34,near:[],n:0,x:1e9,y:1e9,t:0};
// a tube through the points P ([x,y,z,r]); shape(ang,i) scales the radius, tint(y,ang) gives the colour; adds to the arrays in G
function tube68(G,P,seg,strip,shape,tint,vk){const n=P.length,base=G.p.length/3,W=seg+1;let nx=1,ny=0,nz=0,v=0;const pos=[];
  for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],c=P[i];let tx=b[0]-a[0],ty=b[1]-a[1],tz=b[2]-a[2];const l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
    // carry the frame along without twisting
    const d=nx*tx+ny*ty+nz*tz;nx-=d*tx;ny-=d*ty;nz-=d*tz;let m=Math.hypot(nx,ny,nz);if(m<0.05){nx=0;ny=-tz;nz=ty;m=Math.hypot(nx,ny,nz)||1}nx/=m;ny/=m;nz/=m;const bx=ny*tz-nz*ty,by=nz*tx-nx*tz,bz=nx*ty-ny*tx;
    if(i){const q=P[i-1];v+=Math.hypot(c[0]-q[0],c[1]-q[1],c[2]-q[2])/(Math.PI*(c[3]+q[3]))*(vk||0.35)}
    for(let j=0;j<=seg;j++){const t=(j%seg)/seg*TAU,s=c[3]*(shape?shape(t,c[1],i):1),cs=Math.cos(t)*s,sn=Math.sin(t)*s;const x=c[0]+nx*cs+bx*sn,y=c[1]+ny*cs+by*sn,z=c[2]+nz*cs+bz*sn;pos.push(x,y,z);G.p.push(x,y,z);
      G.u.push((strip+0.02+j/seg*0.96)/4,v);const k=tint?tint(c[1],t):[0.95,0.95,0.95];G.c.push(k[0],k[1],k[2])}}
  for(let i=0;i<n;i++)for(let j=0;j<=seg;j++){const q=(a,b)=>(Math.min(n-1,Math.max(0,a))*W+((b%seg)+seg)%seg)*3;const a=q(i-1,j),b=q(i+1,j),c=q(i,j-1),d=q(i,j+1);
    const ux=pos[b]-pos[a],uy=pos[b+1]-pos[a+1],uz=pos[b+2]-pos[a+2],wx=pos[d]-pos[c],wy=pos[d+1]-pos[c+1],wz=pos[d+2]-pos[c+2];let X=uy*wz-uz*wy,Y=uz*wx-ux*wz,Z=ux*wy-uy*wx;
    const o=(i*W+j)*3,cx=P[i];if(X*(pos[o]-cx[0])+Y*(pos[o+1]-cx[1])+Z*(pos[o+2]-cx[2])<0){X=-X;Y=-Y;Z=-Z}const l=Math.hypot(X,Y,Z)||1;G.n.push(X/l,Y/l,Z/l)}
  // the frame is (n, b=n x t): going round it turns against the axis, so the outside is a, a+W, a+1
  for(let i=0;i+1<n;i++)for(let j=0;j<seg;j++){const a=base+i*W+j;G.i.push(a,a+W,a+1,a+1,a+W,a+W+1)}}
function geo68(G){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(G.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(G.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(G.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(G.u,2));g.setIndex(G.i);g.computeBoundingSphere();return g}
// root buttresses: a few ridges of different strength that swell out just above the ground
function roots68(seed,n){const r=mulberry32(seed),L=[];for(let i=0;i<n;i++)L.push([(i+(r()-0.5)*0.7)/n*TAU,0.5+r()*0.8,3+r()*4]);
  return t=>{let s=0;for(const [a,k,w] of L){const c=Math.cos(t-a);if(c>0)s+=k*Math.pow(c,w*2)}return s}}
// r: radius at breast height, top: where the stem ends, bend: how crooked, fl/fh: flare and its height, lb: root ridges (all in tree heights)
const SPEC68=[
  {s:0,r:0.0130,top:0.93,pw:0.72,bend:0.010,crook:0.016,fl:0.4,rt:1.0,fh:0.015,n:5,seed:101,limb:0.0046},
  {s:0,r:0.0142,top:0.90,pw:0.66,bend:0.015,crook:0.026,fl:0.45,rt:1.15,fh:0.017,n:4,seed:223,limb:0.0052},
  {s:1,r:0.0128,top:0.97,pw:0.95,bend:0.003,crook:0,fl:0.5,rt:1.3,fh:0.016,n:6,seed:307,limb:0},
  {s:2,r:0.0112,top:0.94,pw:0.85,bend:0.022,crook:0.012,fl:0.4,rt:1.0,fh:0.02,n:4,seed:409,limb:0.0054},
  {s:3,r:0.0225,top:0.84,pw:0.8,bend:0.022,crook:0.022,fl:0.45,rt:1.2,fh:0.032,n:5,seed:503,limb:0.0098}];
// where the leaf clumps of each species sit: run the old maker with a builder that only takes notes
function clumps68(make){const out=[],_b=treeGeoBuilder;treeGeoBuilder=function(){const b=_b(),c=b.cards;b.cards=function(x,y,z){out.push([x,y,z]);return c.apply(b,arguments)};b.cyl=()=>{};return b};try{make()}finally{treeGeoBuilder=_b}return out}
function trunk68(sp,clumps,near){const K=SPEC68[sp],r=mulberry32(K.seed),G={p:[],n:[],c:[],u:[],i:[]};const a1=r()*TAU,a2=r()*TAU,p1=r()*TAU,p2=r()*TAU;
  const raw=y=>{const u=K.bend*Math.sin(y*4.2+p1),w=K.crook*sstep(0.35,0.75,y)*Math.sin(y*11+p2);return [Math.cos(a1)*u+Math.cos(a2)*w,Math.sin(a1)*u+Math.sin(a2)*w]},o=raw(0);const mid=y=>{const q=raw(Math.max(0,y));return [q[0]-o[0],q[1]-o[1]]};
  const Y0=0.008,rad=y=>K.r*Math.pow(Math.max(0.02,(K.top+0.01-y)/(K.top-0.06)),K.pw)*(1+K.fl*Math.exp(-Math.max(-0.4,(y-Y0)/K.fh)));const rt=roots68(K.seed+7,K.n);
  const shape=near?(t,y)=>1+K.rt*Math.min(1.7,Math.exp(-(y-Y0)/K.fh))*(rt(t)-0.25)+0.05*Math.sin(t*2+y*9+p1)+0.035*Math.sin(t*3-y*37+p2)+0.03*Math.sin(t*5+y*70):null;
  const tint=(y,t)=>{const k=near?0.92+0.1*Math.sin(t*2+y*30):0.95,foot=0.72+0.28*sstep(0,0.03,y);
    if(K.s===0){const u=sstep(0.26,0.5,y+0.03*Math.sin(t*2+p1));return [lerp(0.98,2.0,u)*k*foot,lerp(0.96,1.18,u)*k*foot,lerp(0.94,0.72,u)*k*foot]}
    if(K.s===2){const f=1-0.72*(1-sstep(0.012,0.075,y+0.02*Math.sin(t*3+p1)+0.012*Math.sin(t*7+p2)));return [f*k,f*k*0.98,f*k*0.95]}
    if(K.s===3){const m=1-sstep(0.01,0.12,y);return [k*(1.25-0.35*m),k*(1.25-0.15*m),k*(1.2-0.55*m)]}
    return [1.25*k*foot,1.15*k*foot,1.08*k*foot]};
  const ys=near?[-0.05,-0.012,0,0.006,0.013,0.021,0.031,0.045,0.065,0.09,0.13,0.18,0.24,0.31,0.38,0.45,0.52,0.6,0.68,0.77,0.86]:[-0.05,0.004,0.03,0.12,0.32,0.55,0.75];ys.push(K.top);
  tube68(G,ys.map(y=>{const m=mid(y);return [m[0],y,m[1],rad(y)]}),near?14:6,K.s,shape,tint);
  if(K.limb)clumps.forEach(([x,y,z],q)=>{const h=Math.min(K.top-0.04,Math.max(K.s===3?0.3:0.42,y-0.07-Math.hypot(x,z)*(K.s===2?1.5:0.7))),m=mid(h),r0=Math.min(K.limb,rad(h)*0.8),P=[];const N=near?5:2;
      for(let i=0;i<=N;i++){const t=i/N,e=K.s===2?t*t*0.4+t*0.6:Math.pow(t,0.8);const w=near?Math.sin(t*Math.PI*2+q)*0.006*(1-t):0;P.push([lerp(m[0],x,t)+w,lerp(h,y+0.02,e),lerp(m[1],z,t)-w,lerp(r0,r0*0.22,t)])}tube68(G,P,near?6:3,K.s,null,tint)});
  if(near){const twig=(y,az,L,dr,q)=>{const m=mid(y),P=[];for(let i=0;i<=2;i++){const t=i/2;P.push([m[0]+Math.cos(az+t*0.2)*L*t,y+dr*L*t*(t*0.6+0.4),m[1]+Math.sin(az+t*0.2)*L*t,lerp(q,q*0.3,t)])}tube68(G,P,4,K.s===2?3:K.s,null,()=>[0.8,0.76,0.72])};
    if(sp<2)for(let i=0;i<7;i++)twig(0.24+r()*0.33,r()*TAU,0.008+r()*r()*0.045,-0.3+r()*0.9,0.0012+r()*0.0012);
    if(sp===2)for(let i=0;i<20;i++)twig(0.09+Math.floor(i/4)*0.045+r()*0.01,(i%4)/4*TAU+r()*1.2,0.03+r()*0.05,-0.5-r()*0.3,0.0009+r()*0.0005);
    if(sp===3)for(let i=0;i<5;i++)twig(0.25+r()*0.25,r()*TAU,0.03+r()*0.04,0.4+r()*0.5,0.0012)}
  return geo68(G)}
{const mk=[()=>makePine(11),()=>makePine(29),()=>makeSpruce(5),()=>makeBirch(7),()=>makeBroad(3)];
  for(let sp=0;sp<5;sp++)try{const cl=clumps68(mk[sp]),lo=trunk68(sp,cl,false),hi=trunk68(sp,cl,true);lo.userData.cards=TREE_GEOS[sp].userData.cards;lo.userData.bark=true;TREE_GEOS[sp]=lo;T68.near[sp]={g:hi,m:null}}catch(e){console.error('tree68',e)}}
// ---- the trees nearest the player: their light trunks step aside (scale zero) and the detailed ones stand in the same place ----
{const _a=addTreeMeshes;addTreeMeshes=function(res){_a(res);for(const m of res.grp.children)if(m.isInstancedMesh){/* a chunk far away already wears its far shape here, so ask the level-of-detail note for the species */const u=m.userData.tl55,sp=u&&!u.card?u.sp:-1;if(sp>=0){m.userData.t68={sp,base:m.instanceMatrix.array.slice(),off:new Uint8Array(m.count)}}}T68.x=1e9}}
function near68(){const x=camera.position.x,y=camera.position.z;if(Math.hypot(x-T68.x,y-T68.y)<3)return;T68.x=x;T68.y=y;const CAP=260,R=T68.R,N=[0,0,0,0,0];
  for(const n of T68.near)if(n&&!n.m){n.m=new THREE.InstancedMesh(n.g,M_BARK,CAP);n.m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(CAP*3),3);n.m.count=0;n.m.frustumCulled=false;n.m.castShadow=true;n.m.receiveShadow=true;n.m.raycast=()=>{};scene.add(n.m)}
  for(const res of chunks.values()){if(!res||!res.grp||!res.tl55)continue;const cx=(res.ci+0.5)*TS,cy=(res.cj+0.5)*TS,inr=Math.max(Math.abs(cx-x),Math.abs(cy-y))<TS/2+R+4;if(!inr&&!res.t68)continue;res.t68=inr;
    for(const m of res.grp.children){const u=m.userData.t68;if(!u)continue;const A=m.instanceMatrix.array,B=u.base,n=T68.near[u.sp];let ch=false;
      for(let i=0;i<u.off.length;i++){const k=i*16,on=Math.hypot(B[k+12]-x,B[k+14]-y)<R&&N[u.sp]<CAP?1:0;
        if(on){const q=N[u.sp]++;n.m.instanceMatrix.array.set(B.subarray(k,k+16),q*16);if(m.instanceColor)n.m.instanceColor.array.set(m.instanceColor.array.subarray(i*3,i*3+3),q*3)}
        if(on!==u.off[i]){u.off[i]=on;ch=true;for(let j=0;j<12;j++)A[k+j]=on?0:B[k+j]}}
      if(ch)m.instanceMatrix.needsUpdate=true}}
  T68.n=0;T68.near.forEach((n,sp)=>{n.m.count=N[sp];n.m.visible=N[sp]>0;T68.n+=N[sp];n.m.instanceMatrix.needsUpdate=true;n.m.instanceColor.needsUpdate=true})}
{const _r=renderScene;renderScene=function(){try{if(worldReady)near68()}catch(e){if(!T68.err){T68.err=e;console.error('tree68',e)}}return _r.apply(this,arguments)}}
// ---- the wood of the apple trees and the big oak: like CylinderGeometry, but uneven, slightly bent, and with roots when foot is set ----
function wood68(r1,r0,L,seg,foot){const big=Math.max(r0,r1),g=new THREE.CylinderGeometry(r1,r0,L,Math.max(seg,foot?18:big>0.05?8:5),foot?10:4,!foot);const P=g.attributes.position,N=g.attributes.normal,sd=(L*913+r0*7717)%TAU,rt=roots68(Math.floor(L*1000)+11,5);
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),l=Math.hypot(x,z);if(l<1e-6)continue;const t=Math.atan2(z,x),u=y/L+0.5,h=y+L/2,e=Math.sin(u*Math.PI);let s=1+0.07*Math.sin(t*2+sd+u*2)+0.05*Math.sin(t*3-sd+u*5);if(foot)s+=0.42*Math.exp(-Math.max(0,h-0.12)/(r0*0.7))*(rt(t)+0.1);
    const b=Math.min(big*0.35,L*0.05)*e;P.setXYZ(i,x*s+Math.cos(sd)*b,y,z*s+Math.sin(sd)*b)}
  const flat=g.clone();flat.computeVertexNormals();const Q=flat.attributes.normal;// smooth normals, joined over the seam
  const W=g.parameters.radialSegments+1,H=g.parameters.heightSegments+1;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=j*W+i;let X=Q.getX(a),Y=Q.getY(a),Z=Q.getZ(a);if(i===0||i===W-1){const b=j*W+(i?0:W-1);X+=Q.getX(b);Y+=Q.getY(b);Z+=Q.getZ(b);const l=Math.hypot(X,Y,Z)||1;X/=l;Y/=l;Z/=l}N.setXYZ(a,X,Y,Z)}
  return g}
