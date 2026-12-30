// ================= v70 (Jonas): a new LazyBoy: 50-60 years, bald on top with light brown hair on the sides, grumpy =================
// The bones are the old ones, so every animation, vehicle and grip still works. Everything you see is new: the head and body are re-sculpted,
// the skin is painted from scratch (lazy_tex/), hair and eyebrows are new strands. He gets fatter from eating and drinking a lot and thinner
// from not eating (two morph shapes that skin, clothes, beard and dressing gown share). Units are the model's centimetres: y up, z forward.
const LZ70={v:0,shown:null,skin:[],hair:null,brow:null,err:0};
const lz70g=(x,y,z,c,r)=>{const a=(x-c[0])/r[0],b=(y-c[1])/r[1],d=(z-c[2])/r[2];return Math.exp(-(a*a+b*b+d*d))};
// [centre, radius, move]; both halves of the face are treated alike, x is the distance from the middle
const LZ70F=[
  // nose: a strong nose with a straight, high bridge and a rounded tip that stands out from the face
  [[1.7,167.4,3.4],[1.0,1.2,1.8],[0.08,0.1,0]],[[0,166.6,5.4],[1.5,1.0,1.4],[0,0.15,0.1]],[[0,170.9,3.0],[0.9,1.1,1.6],[0,0,0.55]],
  // brow: heavy, low and drawn together over the nose
  [[1.5,173.3,2.2],[1.5,1.0,2],[-0.18,-0.55,0.5]],[[3.6,173.6,1.6],[2.0,0.9,2],[0,-0.38,0.5]],[[0,173.2,2.4],[0.8,1.0,1.6],[0,-0.25,0.35]],[[5.6,173.6,0],[1.5,1.2,2],[0,-0.1,0.15]],
  // forehead and skull: rounder and a little broader
  [[0,178.8,0.4],[5,2.6,3],[0,0,0.45]],[[7.0,176.5,-6],[3,4,6],[0.45,0,0]],[[0,181.5,-12],[6,4,4],[0,0.3,-0.3]],
  // eyelids: tired and hooded, bags below
  [[3.6,172.7,1.3],[1.6,0.55,1.4],[0,-0.42,0.18]],[[3.1,169.5,1.4],[1.7,0.6,1.6],[0,-0.05,0.34]],[[3.2,168.6,1.6],[1.9,0.45,1.6],[0,0,-0.12]],
  // cheeks, jowls and jaw: a broad, soft face
  [[5.4,168.2,0],[2.0,2.0,2.6],[0.45,0,0.35]],[[4.6,164.6,0.2],[1.8,2.0,2.6],[0.5,-0.1,0.4]],[[5.2,161.3,-1.4],[2.0,1.8,2.6],[0.85,-0.55,0.25]],[[6.3,163.6,-4.5],[1.8,3.0,3.2],[0.75,0,0]],
  // mouth: corners pulled down, lower lip pushed out, a longer upper lip
  [[2.55,164.55,1.6],[1.0,0.8,1.8],[0.05,-0.62,-0.1]],[[0,163.9,2.4],[1.9,0.7,1.4],[0,0.12,0.45]],[[0,165.4,2.8],[2.2,1.0,1.6],[0,0.05,0.35]],[[1.9,163.0,2.2],[1.0,0.7,1.6],[0,-0.2,0.15]],
  // chin: shorter and rounder; a soft underside
  [[0,161.0,3.4],[3.0,1.9,2.2],[0,0.3,-1.55]],[[1.9,160.9,2.2],[1.4,1.3,1.8],[0.45,0,0]],[[0,158.4,-1.2],[3.6,1.4,3.2],[0,-0.75,0.7]],[[0,156.2,-4.6],[3.4,1.8,2.2],[0,-0.2,1.1]],
  [[4.6,157,-5.5],[2.4,3.0,3.5],[0.6,0,0.35]],[[0,158,-15],[5,3.5,3],[0,0,-0.7]],
  // ears: a little larger and standing out
  [[9.2,170.4,-8.2],[1.4,3.2,2.4],[0.35,0.0,0.0]],[[9.0,167.4,-7],[1.4,1.4,2],[0.1,-0.4,0]]];
const LZ70TORSO=(x,y,z,f)=>{// round the trunk: a belly that carries low, flanks, chest, hips and back
  const zc=-6.5,dx=x,dz=z-zc,r=Math.max(1,Math.hypot(dx,dz)),c=dz/r,s=Math.abs(dx)/r;const B=(m,lo,hi)=>Math.exp(-Math.pow((y-m)/(y<m?lo:hi),2));
  const fr=Math.max(0,c),bk=Math.max(0,-c);let d=fr*fr*(11.5*B(108,10.5,17)+3.0*B(134,10,9)*(0.45+0.55*Math.min(1,s*2.2)))+s*(6.2*B(107,14,15)+2.6*B(131,14,11))+bk*(2.4*B(112,12,22)+3.0*B(92,8,9)*(0.5+s));
  // nothing at the shoulder joint, so the arms hang where the bones are
  d*=1-0.8*sstep(140,152,y);d*=sstep(74,86,y);const k=d*f/r;return [dx*k*0.92,-1.5*f*fr*B(104,9,10),dz*k]};
// Jonas (30 Dec): a slimmer face. His fat face is the one that used to be the thin one; the everyday face is slimmer than that, the hungry one slimmer still.
const LZ70OLDFAT=[[[5.0,165.5,0.2],[2.4,3.0,3.2],[1.25,-0.15,0.6]],[[5.4,161.0,-2],[2.6,2.2,3.5],[1.7,-1.0,0.5]],[[0,158.0,-0.6],[4.0,2.2,4.2],[0,-1.9,1.6]],[[2.6,157.8,-1.5],[2.6,2.2,3.6],[0.5,-0.9,0.7]],[[0,154.8,-5],[4,2.8,3],[0,0,1.7]],[[5.6,157.5,-7],[2.6,4,4.5],[1.5,0,0.2]],[[0,157,-15.5],[5,4,3],[0,0,-1.3]],[[3.2,169.6,1.4],[1.8,0.8,1.8],[0,0.12,0.25]]];
const LZ70SLIM=[[[5.2,166.8,0],[2.2,2.4,3.0],[0.62,0,0.42]],[[5.0,161.8,-1.4],[2.2,2.0,3.0],[0.95,-0.25,0.3]],[[6.4,163.8,-5],[2.0,3.2,3.6],[0.85,0,0]],[[0,158.2,-1],[3.6,1.6,3.4],[0,-0.7,0.6]],[[5.2,156.5,-7],[2.8,4,5],[0.9,0,0.2]],[[0,154.8,-5],[4,2.8,3],[0,0,0.6]],[[7.0,175,-3],[2,3,4],[0.35,0,0.1]],[[2.4,161.2,1.6],[1.6,1.6,2],[0.35,0,0]]];
// from the first sculpt to the face that was the thin one
function lz70Lean(x,y,z){const ax=Math.abs(x),sg=x<0?-1:1,h=sstep(150,155,y);let dx=0,dy=0,dz=0;if(h<=0)return [0,0,0];for(const [c,r,m] of LZ70OLDFAT){const w=lz70g(ax,y,z,c,r)*h*-0.3;dx+=m[0]*w*sg;dy+=m[1]*w*0.4;dz+=m[2]*w}
  for(const [c,r,m] of [[[5.2,166,0.4],[1.8,2.2,2.6],[-0.75,0,-0.45]],[[6.6,174.4,-1.6],[1.8,1.6,2],[-0.4,0,-0.2]],[[4.6,157,-5],[2.6,4,4],[-0.7,0,-0.3]]]){const w=lz70g(ax,y,z,c,r)*h;dx+=m[0]*w*sg;dz+=m[2]*w}return [dx,dy,dz]}
function lz70Fat(x,y,z){const ax=Math.abs(x),sg=x<0?-1:1;let dx=0,dy=0,dz=0;const add=(a,b,c,w)=>{dx+=a*w;dy+=b*w;dz+=c*w};
  if(y>150.5||ax<8&&y>146){// face and neck
    const h=sstep(146,155,y);for(const [c,r,m] of LZ70SLIM){const w=lz70g(ax,y,z,c,r)*h;dx+=m[0]*w*sg;dy+=m[1]*w;dz+=m[2]*w}}
  const arm=sstep(15,20,ax)*sstep(112,117,y)*(1-sstep(155,160,y)*(ax<14?1:0));
  if(arm>0){const up=ax<42.1,t=up?clamp((ax-17.5)/24.6,0,1):clamp((ax-42.1)/18.6,0,1),cy=up?151.5-14.1*t:137.4-10.7*t,k=up?0.46*Math.sin(Math.PI*clamp(t*0.8+0.16,0,1)):0.26*(1-t)+0.06;const ex=0,ey=y-cy,ez=z+11.2;add(ex,ey*(ey<0?1.25:0.85),ez,k*arm*(1-sstep(60,66,ax)*0.8))}
  const leg=1-sstep(78,94,y);if(leg>0&&y>20){const cx=8.4,cz=-6.6-(y<50?1.2:0),k=y>62?0.2+0.14*sstep(60,80,y):0.06+0.14*sstep(24,48,y)*1;const ix=ax-cx;dx+=sg*ix*(ix<0?0.35:1.15)*k*leg;dz+=(z-cz)*k*leg}
  if(ax<20&&y>74&&y<156){const q=LZ70TORSO(x,y,z,1),w=1-arm;dx+=q[0]*w;dy+=q[1]*w;dz+=q[2]*w}
  return [dx,dy,dz]}
function lz70Thin(x,y,z){const q=lz70Fat(x,y,z),ax=Math.abs(x),sg=x<0?-1:1;const k=y>152?-0.55:-0.36;let d=[q[0]*k,q[1]*k*0.4,q[2]*k];
  // hollow cheeks and temples, thinner neck, thinner chest and shoulders
  if(y>150)for(const [c,r,m] of [[[5.2,166,0.4],[1.8,2.2,2.6],[-0.35,0,-0.3]],[[6.6,174.4,-1.6],[1.8,1.6,2],[-0.25,0,-0.15]]]){const w=lz70g(ax,y,z,c,r);d[0]+=m[0]*w*sg;d[1]+=m[1]*w;d[2]+=m[2]*w}
  return d}
function lz70Sculpt(x,y,z,isEye){if(isEye)return [x,y,z];const sg=x<0?-1:1;let ax=Math.abs(x);
  if(y>150&&ax<14){let px=ax,py=y,pz=z;
    // the nose keeps its full length forwards; it is only lifted a little, so there is an upper lip under it
    const nz=sstep(2.3,3.6,z)*sstep(165.5,166.3,y)*(1-sstep(171.3,172.6,y))*(1-sstep(2.4,3.4,ax));if(nz>0){const zb=2.7;pz=zb+(z-zb)*(1-0.12*nz);py+=nz*0.55*(1-sstep(168,171.4,y))}
    let dx=0,dy=0,dz=0;for(const [c,r,m] of LZ70F){const w=lz70g(ax,y,z,c,r);if(w<1e-3)continue;dx+=m[0]*w;dy+=m[1]*w;dz+=m[2]*w}
    px+=dx*Math.min(1,ax/0.5);py+=dy;pz+=dz;
    // lids stay outside the eyeball
    const ex=px-3.2,ey=py-171.62,ez=pz+0.42,e=Math.hypot(ex,ey,ez);if(e<1.74&&ez>-0.4&&e>1.2){const k=1.74/e;px=3.2+ex*k;py=171.62+ey*k;pz=-0.42+ez*k}
    {const l=lz70Lean(px*sg,py,pz),q=lz70Fat(px*sg,py,pz),h=sstep(150,155,py);px=Math.max(0,px+(l[0]-q[0]*h)*sg);py+=l[1]-q[1]*h;pz+=l[2]-q[2]*h}
    return [px*sg,py,pz]}
  // an ordinary man of his age: a bit of belly and softer flanks already at normal weight
  const q=lz70Fat(x,y,z);return [x+q[0]*0.2,y+q[1]*0.2,z+q[2]*0.2]}
// smooth normals over welded points; list = [{pos,index}] share their seams
function lz70Normals(list){const map=new Map(),acc=[];const key=(p,i)=>Math.round(p[3*i]*40)+','+Math.round(p[3*i+1]*40)+','+Math.round(p[3*i+2]*40);
  const ids=list.map(({key0,n})=>{const a=new Int32Array(n);for(let i=0;i<n;i++){const k=key(key0,i);let v=map.get(k);if(v===undefined){v=acc.length/3;acc.push(0,0,0);map.set(k,v)}a[i]=v}return a});
  list.forEach(({pos:p,index:I},L)=>{const id=ids[L];for(let k=0;k<I.length;k+=3){const a=I[k],b=I[k+1],c=I[k+2];const ux=p[3*b]-p[3*a],uy=p[3*b+1]-p[3*a+1],uz=p[3*b+2]-p[3*a+2],vx=p[3*c]-p[3*a],vy=p[3*c+1]-p[3*a+1],vz=p[3*c+2]-p[3*a+2];const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const q of [a,b,c]){const w=id[q]*3;acc[w]+=x;acc[w+1]+=y;acc[w+2]+=z}}});
  return list.map(({n},L)=>{const o=new Float32Array(n*3);for(let i=0;i<n;i++){const w=ids[L][i]*3,l=Math.hypot(acc[w],acc[w+1],acc[w+2])||1;o[3*i]=acc[w]/l;o[3*i+1]=acc[w+1]/l;o[3*i+2]=acc[w+2]/l}return o})}
function lz70Arr(at){const o=new Float32Array(at.count*3);for(let i=0;i<at.count;i++){o[3*i]=at.getX(i);o[3*i+1]=at.getY(i);o[3*i+2]=at.getZ(i)}return o}
// give geometries the two morph shapes (fatter, thinner); rest = the points the shape is measured at
// cloth hangs straight down from the belly instead of following the lap in under it
function lz70Drape(x,y,z){const q=lz70Fat(x,y,z);if(y>=99||y<25)return q;const r=lz70Fat(x*0.92,99,z),k=sstep(5,96,y)**0.8,sg=x<0?-1:1;if(z>-8)q[2]=Math.max(q[2]+0.6*k,r[2]*k);q[0]=sg*Math.max(q[0]*sg,r[0]*sg*k);return q}
function lz70Morph(meshes,rests,fat=lz70Fat){const L=meshes.map((m,i)=>{const g=m.geometry,pos=lz70Arr(g.attributes.position);return {m,g,pos,key0:pos,n:pos.length/3,index:g.index?g.index.array:Uint32Array.from({length:pos.length/3},(_,k)=>k),rest:rests&&rests[i]||pos}});
  const N0=lz70Normals(L);for(const [fn,nm] of [[fat,0],[lz70Thin,1]]){const M=L.map(o=>{const d=new Float32Array(o.n*3),p=new Float32Array(o.n*3);for(let i=0;i<o.n;i++){const q=fn(o.rest[3*i],o.rest[3*i+1],o.rest[3*i+2],o.m);for(let a=0;a<3;a++){d[3*i+a]=q[a];p[3*i+a]=o.pos[3*i+a]+q[a]}}return {d,pos:p,key0:o.key0,n:o.n,index:o.index}});
    const N1=lz70Normals(M);M.forEach((o,i)=>{const g=L[i].g;if(!nm){g.morphAttributes.position=[];g.morphAttributes.normal=[];g.morphTargetsRelative=true}const dn=N1[i];for(let k=0;k<dn.length;k++)dn[k]-=N0[i][k];g.morphAttributes.position.push(new THREE.BufferAttribute(o.d,3));g.morphAttributes.normal.push(new THREE.BufferAttribute(dn,3))})}
  meshes.forEach(m=>{m.updateMorphTargets();LZ70.skin.push(m)});return N0}
// ---- hair and eyebrows ----
function lz70HairMask(x,y,z){const ax=Math.abs(x);const top=174.6+3.3*sstep(-2.6,-9,z)-0.9*sstep(-11,-17,z);let m=sstep(top+0.7,top-0.7,y);
  m*=sstep(-2.2-0.12*(176-y),-3.6-0.12*(176-y),z);const low=z<-9.4?165.6-2.4*sstep(-10,-15,z):172.6;const burn=z>-5.9&&z<-3.2&&y>167.2&&y<173.2?sstep(167.2,168.4,y):0;m*=Math.max(sstep(low-0.7,low+0.7,y),burn);
  const e=Math.hypot((y-170.2)/3.5,(z+7.6)/2.2);if(ax>6.4)m*=sstep(0.95,1.2,e);return ax<14&&y>160?m:0}
// short curly strands for the chest
function lz70CurlTex(){return vtex('lz70curl',128,128,(x,w,h)=>{x.clearRect(0,0,w,h);const r=mulberry32(77);for(let i=0;i<4;i++){const u=(i+0.25+r()*0.5)/4*w,g=170+r()*85,b=(r()<0.5?-1:1)*w*(0.12+0.16*r()),L=h*(0.55+0.45*r());x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(u,h);x.bezierCurveTo(u+b,h-L*0.3,u-b*0.6,h-L*0.7,u+b*0.9,h-L);x.stroke()}})}
const LZ70OPEN={value:0};// 0 bare chest, 1 dressing gown, 2 open shirt, 3 covered
function lz70ChestMask(x,y,z){const ax=Math.abs(x);if(z<-8||ax>17||y<92||y>150)return 0;const g=(a,b)=>Math.exp(-a*a-b*b);const m=0.85*Math.exp(-((ax/8)**2))*sstep(149,143,y)*sstep(121,129,y)+0.5*g((ax-9.5)/4.8,(y-133)/6.5)+0.55*Math.exp(-((ax/2.6)**2))*sstep(93,98,y)*sstep(131,124,y)+0.4*g(ax/8,(y-109)/8);return Math.min(1,m)*sstep(-8,-5,z)*(1-0.85*g((ax-10.2)/1.4,(y-131)/1.4))}
const HAT70CUT={value:0};// 1 a hat, 2 a hat pulled down over the ears
function lz70StrandTex(brow){return vtex(brow?'lz70brow':'lz70hair',128,256,(x,w,h)=>{x.clearRect(0,0,w,h);const r=mulberry32(brow?71:70);const n=brow?9:34;for(let i=0;i<n;i++){const u=(i+0.2+r()*0.6)/n*w,L=h*(0.55+0.45*r()),b=(r()-0.5)*w*0.16,g=150+r()*105;x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=brow?7:3.2+r()*3.4;x.lineCap='round';x.beginPath();x.moveTo(u,h);x.quadraticCurveTo(u+b*0.3,h-L*0.5,u+b,h-L);x.stroke()}})}
function lz70Cards(head,mask,o){const P=head.geometry.attributes.position,N=head.geometry.attributes.normal,I=head.geometry.index.array,r=mulberry32(o.seed),cum=[],T=[];let A=0;const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3();
  for(let k=0;k<I.length;k+=3){a.fromBufferAttribute(P,I[k]);b.fromBufferAttribute(P,I[k+1]);c.fromBufferAttribute(P,I[k+2]);const mx=(a.x+b.x+c.x)/3,my=(a.y+b.y+c.y)/3,mz=(a.z+b.z+c.z)/3;const m=mask(mx,my,mz);if(m<0.02)continue;const ar=b.clone().sub(a).cross(c.clone().sub(a)).length()/2;A+=ar;cum.push(A);T.push(k)}
  const pos=[],uv=[],nr=[],col=[],ix=[],src=[],root=[],S=o.seg||3;const f=new THREE.Vector3(),s=new THREE.Vector3(),q=new THREE.Vector3(),n2=new THREE.Vector3(),cc=new THREE.Color();
  for(let i=0;i<o.n;i++){const t=r()*A;let lo=0,hi=cum.length-1;while(lo<hi){const m=(lo+hi)>>1;if(cum[m]<t)lo=m+1;else hi=m}const k=T[lo];let u=r(),v=r();if(u+v>1){u=1-u;v=1-v}const w=1-u-v,i0=I[k],i1=I[k+1],i2=I[k+2];
    const mixv=(at,out)=>out.set(at.getX(i0)*w+at.getX(i1)*u+at.getX(i2)*v,at.getY(i0)*w+at.getY(i1)*u+at.getY(i2)*v,at.getZ(i0)*w+at.getZ(i1)*u+at.getZ(i2)*v);
    mixv(P,a);mixv(N,n).normalize();const mk=mask(a.x,a.y,a.z);if(r()>mk)continue;o.flow(a,n,f,r);f.addScaledVector(n,-f.dot(n)).normalize();s.crossVectors(n,f).normalize();
    const L=o.len*(0.7+0.6*r())*(0.6+0.4*mk),W=o.w*(0.75+0.5*r()),tw=(r()-0.5)*0.9,lift=o.lift*(0.5+r());const base=pos.length/3;o.col(cc,r,mk);
    n2.copy(n).addScaledVector(s,tw*0.6).normalize();const sd=s.clone().addScaledVector(n,tw).normalize();
    for(let j=0;j<=S;j++){const g=j/S;q.copy(a).addScaledVector(n,-0.08+lift*Math.sin(g*2.0)).addScaledVector(f,L*g);q.y-=o.sag*g*g*L*0.35;// lie outside the skull
      const wd=W*(1-0.45*g)/2;for(const e of [-1,1]){pos.push(q.x+sd.x*e*wd,q.y+sd.y*e*wd,q.z+sd.z*e*wd);uv.push(e<0?0:1,g);nr.push(n2.x+f.x*0.25*g+s.x*e*0.25,n2.y+f.y*0.25*g+s.y*e*0.25,n2.z+f.z*0.25*g+s.z*e*0.25);const d=0.62+0.38*g;col.push(cc.r*d,cc.g*d,cc.b*d);if(o.body){src.push(w>u&&w>v?i0:u>v?i1:i2);root.push(a.x,a.y,a.z)}}}
    for(let j=0;j<S;j++){const z0=base+j*2;ix.push(z0,z0+2,z0+1,z0+1,z0+2,z0+3)}}
  const g=new THREE.BufferGeometry(),nV=pos.length/3;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);
  if(o.body){for(const a of ['skinIndex','skinWeight']){const A=head.geometry.attributes[a],B=a==='skinIndex'?new Uint16Array(nV*4):new Float32Array(nV*4);for(let i=0;i<nV;i++){const k=src[i];B[4*i]=A.getX(k);B[4*i+1]=A.getY(k);B[4*i+2]=A.getZ(k);B[4*i+3]=A.getW(k)}g.setAttribute(a,new THREE.BufferAttribute(B,4))}g.userData.rest=new Float32Array(root)}else{const hb=head.skeleton.bones.findIndex(b=>/_Head(_|$)/.test(b.name)),si=new Uint16Array(nV*4),sw=new Float32Array(nV*4);for(let i=0;i<nV;i++){si[4*i]=hb;sw[4*i]=1}g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4))}
  const mt=new THREE.MeshStandardMaterial({name:o.name,map:o.tex||(o.body?lz70CurlTex():lz70StrandTex(o.brow)),alphaTest:0.4,vertexColors:true,roughness:0.62,metalness:0,side:THREE.DoubleSide});mt.color.setRGB(1,1,1);ENV_MATS.push(mt);
  // the see-through part of the picture is black and would darken every strand seen from afar: divide it out again
  mt.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=min(diffuseColor.rgb/max(diffuseColor.a,0.08),vec3(1.));');
    if(o.body){sh.uniforms.uOpen70=LZ70OPEN;sh.vertexShader='varying vec3 vC70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvC70=position;');
      sh.fragmentShader='uniform float uOpen70;varying vec3 vC70;\n'+sh.fragmentShader.replace('#include <map_fragment>','if(uOpen70>2.5||(uOpen70>1.5&&abs(vC70.x)>(vC70.y-136.)*0.39)||(uOpen70>0.5&&uOpen70<1.5&&(vC70.y<106.||abs(vC70.x)>(vC70.y-104.)*0.132+1.5)))discard;\n#include <map_fragment>')}
    else if(!o.brow){// hair under a hat stays under it
      sh.uniforms.uHat70=HAT70CUT;sh.vertexShader='varying vec3 vH70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvH70=position;');sh.fragmentShader='uniform float uHat70;varying vec3 vH70;\n'+sh.fragmentShader.replace('#include <map_fragment>','if(uHat70>0.5&&vH70.y>(uHat70>1.5?171.4:174.7)+(vH70.z+6.6)*0.1)discard;\n#include <map_fragment>')}};mt.customProgramCacheKey=()=>o.body?'lz70chest':o.brow?'lz70brow':'lz70hair';if(o.mat)o.mat(mt);
  const m=new THREE.SkinnedMesh(g,mt);m.bind(head.skeleton,head.bindMatrix);m.castShadow=!o.brow;m.receiveShadow=false;m.frustumCulled=false;m.name=o.name;head.parent.add(m);return m}
const LZ70BROW=[[1.05,172.75],[2.0,173.45],[3.3,173.95],[4.6,173.75],[5.6,173.0]];
function lz70Brow(x,y,z){const ax=Math.abs(x);if(z<-1.5||y<171.5||y>176)return 0;let d=9;for(let i=0;i+1<LZ70BROW.length;i++)d=Math.min(d,segDist(ax,y,...LZ70BROW[i],...LZ70BROW[i+1])[0]);return 1-sstep(0.22,0.55,d)}
function lz70Tex(n,srgb){const t=new THREE.TextureLoader().load('lazy_tex/'+n+'.jpg');t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t}
// the dressing gown came with a tear: the two front edges had slid 20 cm away from their own cloth between knee and waist. They are laid back beside the cloth they belong to.
function lz70MendRobe(ms){const all=[];for(const m of ms){const P=m.geometry.attributes.position,U=m.geometry.attributes.uv;if(U)for(let i=0;i<P.count;i++)all.push([U.getX(i),U.getY(i),P.getX(i),P.getY(i),P.getZ(i),m,i])}
  const front=q=>q[1]>0.04&&q[1]<0.262&&q[4]>-12;let n=0;
  for(const [bad,ref,dx,dz] of [[(u,v)=>u>(v>0.18?0.2525:0.2562)&&u<0.2715,(u,v)=>u>0.234&&u<(v>0.17?0.2505:0.2558),1,-0.35],[u=>u>0.290&&u<0.3165,u=>u>0.3175&&u<0.336,-1,-0.9]]){const R=all.filter(q=>front(q)&&ref(q[0],q[1])&&q[4]>1),B=all.filter(q=>front(q)&&bad(q[0],q[1]));if(R.length<8)continue;
    for(const q of B){let w=0,x=0,y=0,z=0,u=0,best=null,bd=9;for(const r of R){const d=((r[0]-q[0])*1.0)**2+((r[1]-q[1])*2.2)**2;if(d<bd){bd=d;best=r}const k=Math.exp(-d/0.00022);w+=k;x+=k*r[2];y+=k*r[3];z+=k*r[4];u+=k*r[0]}if(w<1e-9)continue;
      const P=q[5].geometry.attributes.position;P.setXYZ(q[6],x/w+(q[0]-u/w)*62,y/w,z/w+dz);n++;
      for(const a of ['skinIndex','skinWeight']){const A=q[5].geometry.attributes[a],C=best[5].geometry.attributes[a];if(q[5].skeleton===best[5].skeleton||q[5].skeleton.bones.length===best[5].skeleton.bones.length)A.setXYZW(q[6],C.getX(best[6]),C.getY(best[6]),C.getZ(best[6]),C.getW(best[6]))}}}
  // the long faces that close the armpits had their weave smeared out to grey: they get their own points with an even weave
  for(const m of ms){const g=m.geometry,P=g.attributes.position,U=g.attributes.uv,I=g.index&&g.index.array;if(!I||!U)continue;const L=(a,b)=>Math.hypot(P.getX(a)-P.getX(b),P.getY(a)-P.getY(b),P.getZ(a)-P.getZ(b)),W=(a,b)=>Math.hypot(U.getX(a)-U.getX(b),U.getY(a)-U.getY(b));
    const J=Array.from(I),ex=[];for(let k=0;k<J.length;k+=3){const a=J[k],b=J[k+1],c=J[k+2];if(P.getY(a)<=115)continue;const l=Math.max(L(a,b),L(b,c),L(c,a));if(l>7.5||l>2.6&&P.getY(a)>131&&P.getY(a)<147&&Math.abs(P.getX(a))>15&&Math.abs(P.getX(a))<29&&l>220*Math.max(W(a,b),W(b,c)))for(let e=0;e<3;e++){J[k+e]=P.count+ex.length;ex.push([a,b,c][e])}}
    if(!ex.length)continue;const n0=P.count,uv0=lz70Arr(P);for(const key of Object.keys(g.attributes)){const A=g.attributes[key],s=A.itemSize,G=['getX','getY','getZ','getW'],T=A.array.constructor,o=new T((n0+ex.length)*s);for(let i=0;i<n0+ex.length;i++){const q=i<n0?i:ex[i-n0];for(let c=0;c<s;c++)o[i*s+c]=A.isInterleavedBufferAttribute?A[G[c]](q):A.array[q*s+c]}
      const N=new THREE.BufferAttribute(o,s,A.normalized);if(key==='uv')for(let i=0;i<ex.length;i++){const q=ex[i];o[(n0+i)*s]=0.3+(uv0[3*q]+uv0[3*q+2])/75;o[(n0+i)*s+1]=0.3+uv0[3*q+1]/75}g.setAttribute(key,N)}g.setIndex(J)}
  return n}
// cloth lies smoothly over the chest instead of showing every bump of the skin under it
function lz70Chest(m){const g=m.geometry,A=g.attributes.aPart,I=g.index&&g.index.array;if(!A||!I||A.getX(0)!==0)return;const P=g.attributes.position,R=g.attributes.aRest,n=P.count,id=new Int32Array(n),map=new Map();let c=0;
  for(let i=0;i<n;i++){const k=Math.round(R.getX(i)*50)+','+Math.round(R.getY(i)*50)+','+Math.round(R.getZ(i)*50);let v=map.get(k);if(v===undefined){v=c++;map.set(k,v)}id[i]=v}
  const p=new Float64Array(c*3),w=new Float32Array(c),nb=Array.from({length:c},()=>new Set());for(let i=0;i<n;i++){const v=id[i];p[3*v]=P.getX(i);p[3*v+1]=P.getY(i);p[3*v+2]=P.getZ(i);const y=R.getY(i);w[v]=sstep(112,120,y)*(1-sstep(140,146,y))*sstep(-6,-2,R.getZ(i))*(1-sstep(14,18,Math.abs(R.getX(i))))}
  for(let k=0;k<I.length;k+=3)for(let e=0;e<3;e++){const a=id[I[k+e]],b=id[I[k+(e+1)%3]];nb[a].add(b);nb[b].add(a)}
  for(let r=0;r<14;r++){const q=p.slice();for(let v=0;v<c;v++){if(w[v]<0.01||nb[v].size<3)continue;let x=0,y=0,z=0;for(const o of nb[v]){x+=q[3*o];y+=q[3*o+1];z+=q[3*o+2]}const s=nb[v].size,k=0.6*w[v];p[3*v]+=(x/s-q[3*v])*k;p[3*v+1]+=(y/s-q[3*v+1])*k;p[3*v+2]+=(z/s-q[3*v+2])*k}}
  const pos=new Float32Array(n*3);for(let i=0;i<n;i++)for(let a=0;a<3;a++)pos[3*i+a]=p[3*id[i]+a]+(a===2?0.35*w[id[i]]:0);const N=lz70Normals([{pos,key0:lz70Arr(R),n,index:I}])[0],on=g.attributes.normal;
  for(let i=0;i<n;i++){const k=w[id[i]];if(k<0.01)continue;const x=on.getX(i)*(1-k)+N[3*i]*k,y=on.getY(i)*(1-k)+N[3*i+1]*k,z=on.getZ(i)*(1-k)+N[3*i+2]*k,l=Math.hypot(x,y,z)||1;on.setXYZ(i,x/l,y/l,z/l)}P.array.set(pos)}
function lz70Build(gl){const by={};gl.scene.traverse(o=>{if(o.isSkinnedMesh&&o.geometry.attributes.position)(by[o.material.name]=by[o.material.name]||[]).push(o)});LZ70.skin=[];
  const one=n=>(by[n]||[])[0],head=one('Std_Skin_Head'),body=one('Std_Skin_Body'),arm=one('Std_Skin_Arm'),leg=one('Std_Skin_Leg');if(!head||!body||!arm||!leg)return;
  const move=m=>{const P=m.geometry.attributes.position,out=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){const q=lz70Sculpt(P.getX(i),P.getY(i),P.getZ(i));out.set(q,3*i)}m.geometry.setAttribute('position',new THREE.BufferAttribute(out,3))};
  const skin=[head,body,arm,leg],rest0=skin.map(m=>lz70Arr(m.geometry.attributes.position));skin.forEach(move);
  // normals follow the new shape; the split points of the skin pieces are matched where they lay before, so the seams stay smooth
  const NN=lz70Normals(skin.map((m,i)=>({pos:m.geometry.attributes.position.array,key0:rest0[i],n:rest0[i].length/3,index:m.geometry.index.array})));skin.forEach((m,i)=>m.geometry.setAttribute('normal',new THREE.BufferAttribute(NN[i],3)));
  lz70Morph(skin);try{LZ70.mend=lz70MendRobe(by.belt||[])}catch(e){console.error('mend70',e)}const robe=(by.belt||[]).concat(by.Std_Nails||[]);robe.forEach(move);lz70Morph(robe,null,lz70Drape);
  const T={Std_Skin_Head:'head',Std_Skin_Body:'body',Std_Skin_Arm:'arm',Std_Skin_Leg:'leg'};for(const m of skin){const n=T[m.material.name],mt=m.material;mt.map=lz70Tex(n,true);mt.bumpMap=lz70Tex(n+'_b');mt.bumpScale=n==='head'?1.6:1.0;mt.roughness=0.58;mt.needsUpdate=true}
  {const mt=leg.material,U=LZ70.leg={uSock70:{value:0},uTrou70:{value:0}};mt.onBeforeCompile=sh=>{sh.uniforms.uSock70=U.uSock70;sh.uniforms.uTrou70=U.uTrou70;sh.uniforms.uBoo70=BOOT70;
    sh.vertexShader='uniform float uSock70;varying vec3 vL70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL70=position;if(uSock70>0.5)transformed+=normal*0.45*(1.-smoothstep(29.6,30.4,position.y));');
    sh.fragmentShader='uniform float uSock70;uniform float uTrou70;uniform float uBoo70;varying vec3 vL70;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(uTrou70>0.5&&vL70.y>(uTrou70>1.5?57.:28.)&&(vL70.y<92.||uTrou70>1.5))discard;\nif(uBoo70>0.&&vL70.y<uBoo70)discard;\nif(uSock70>0.5&&vL70.y<30.){float a=atan(vL70.x-sign(vL70.x)*8.6,vL70.z+9.);float rib=0.88+0.12*sin(a*46.);vec3 sk=uSock70>1.5?vec3(0.012,0.012,0.016):vec3(0.8,0.79,0.76);if(uSock70<1.5&&(abs(vL70.y-28.3)<0.45||abs(vL70.y-26.6)<0.45))sk=vec3(0.02,0.07,0.34);diffuseColor.rgb=sk*rib;}')};mt.customProgramCacheKey=()=>'lz70leg'}
  // skin that long sleeves cover is not drawn, so a sharply bent elbow cannot come out through the cloth
  {const mt=arm.material,U=LZ70.arm={uSlv70:{value:0}};mt.onBeforeCompile=sh=>{sh.uniforms.uSlv70=U.uSlv70;sh.vertexShader='varying float vA70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA70=abs(position.x);');
    sh.fragmentShader='uniform float uSlv70;varying float vA70;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(uSlv70>0.5&&vA70<53.)discard;')};mt.customProgramCacheKey=()=>'lz70arm'}
  // the same for the trunk: a covered back or belly cannot come through the clothes when he bends
  {const mt=body.material,U=LZ70.body={uBod70:{value:0}};mt.onBeforeCompile=sh=>{sh.uniforms.uBod70=U.uBod70;sh.vertexShader='varying vec3 vB70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB70=position;');
    sh.fragmentShader='uniform float uBod70;varying vec3 vB70;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(uBod70>0.5){float bx=abs(vB70.x),by=vB70.y;bool nk=length(vec2(vB70.x,vB70.z+10.3))<8.5&&by>148.;bool op=vB70.z>-9.&&(uBod70<1.4?by>132.&&bx<(by-136.)*.4+3.:uBod70>1.9&&uBod70<2.1?by>102.&&bx<(by-104.)*.132+2.5:false);if(uBod70>2.5?by<99.:!nk&&!op)discard;}')};mt.customProgramCacheKey=()=>'lz70body'}
  if(one('Slippers_Socks')){one('Slippers_Socks').material.map=lz70Tex('slip',true)}
  for(const m of by.Std_Nails||[]){const g=m.geometry,P=g.attributes.position,I=g.index&&g.index.array;if(I){const o=[];for(let k=0;k<I.length;k+=3)if(P.getY(I[k])>60)o.push(I[k],I[k+1],I[k+2]);g.setIndex(o)}}// toenails came out through the shoes
  if(one('Std_Nails'))one('Std_Nails').material.color.setRGB(1.12,0.98,0.94);
  // old hair, eyebrows and lashes go
  for(const n in by)if(/Old_Long|Bald/.test(n))for(const o of by[n])o.parent.remove(o);
  const brown=(c,r,mk)=>{const k=r(),g=r();if(g<0.1)c.setRGB(0.42,0.38,0.33);else c.setRGB(0.40+0.16*k,0.255+0.11*k,0.135+0.07*k)};
  const flow=(p,n,f,r)=>{const back=sstep(-9,-14,p.z);f.set((r()-0.5)*0.35,-0.75-0.35*back+(r()-0.5)*0.3,-0.75*(1-back)+(r()-0.5)*0.25);if(p.z>-5.9&&p.y<173)f.set((r()-0.5)*0.2,-1,-0.25)};
  const long=lz70Cards(head,lz70HairMask,{name:'Bald70_long',seed:1,n:3400,len:3.3,w:0.85,lift:0.42,sag:0.5,flow,col:brown}),short=lz70Cards(head,lz70HairMask,{name:'Bald70_short',seed:2,n:3000,len:1.2,w:0.7,lift:0.2,sag:0.1,seg:2,flow,col:brown});
  const brow=lz70Cards(head,lz70Brow,{name:'Brow70_Head',seed:3,n:620,len:1.05,w:0.5,lift:0.22,sag:0.15,seg:2,brow:true,flow:(p,n,f,r)=>{const sg=p.x<0?-1:1,k=sstep(1,2.4,Math.abs(p.x));f.set(sg*(0.35+0.65*k),0.9*(1-k)+0.25-0.5*sstep(3.6,5.4,Math.abs(p.x))+(r()-0.5)*0.5,0)},col:(c,r)=>{brown(c,r);c.multiplyScalar(0.95)}});
  // chest hair: short curls that lie over the skin, seen when he is bare-chested and in the opening of the gown and the shirt
  const chest=lz70Cards(body,lz70ChestMask,{name:'Chest70',seed:5,n:6500,len:2.3,w:1.15,lift:0.3,sag:0.2,seg:3,body:true,flow:(p,n,f,r)=>{f.set((p.x>0?-0.5:0.5)+(r()-0.5)*2.2,-0.55+(r()-0.5)*1.9,0)},col:(c,r)=>{brown(c,r);if(r()<0.07)c.setRGB(0.75,0.85,0.95);c.multiplyScalar(2.3)}});chest.castShadow=false;lz70Morph([chest],[chest.geometry.userData.rest]);LZ70.chest=chest;
  LZ70.hair={long,short};LZ70.brow=brow;
  // the hair's colour on the scalp under it (and as shadow when it is cropped or shaved)
  const P=head.geometry.attributes.position,ah=new Float32Array(P.count);for(let i=0;i<P.count;i++)ah[i]=Math.max(lz70HairMask(P.getX(i),P.getY(i),P.getZ(i)),0.75*lz70Brow(P.getX(i),P.getY(i),P.getZ(i)));head.geometry.setAttribute('aHair70',new THREE.BufferAttribute(ah,1));
  const mt=head.material,U=LZ70.U={uHair70:{value:new THREE.Color(0.2,0.125,0.065)},uHairK70:{value:0.85}};mt.onBeforeCompile=sh=>{sh.uniforms.uHair70=U.uHair70;sh.uniforms.uHairK70=U.uHairK70;sh.vertexShader='attribute float aHair70;varying float vHair70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHair70=aHair70;');sh.fragmentShader='varying float vHair70;uniform vec3 uHair70;uniform float uHairK70;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,uHair70,vHair70*uHairK70);')};mt.customProgramCacheKey=()=>'lz70h'}
{const _mk=makeArchie;makeArchie=function(gl){try{lz70Build(gl)}catch(e){console.error('lazy70',e)}const a=_mk(gl);
  // the bare chest in the neck opening stays level with the neck when the gown is on
  for(const m of a.userData.tk44m||[]){const t=m.geometry.userData.tk44;if(!t||m.material.name!=='Std_Skin_Body')continue;for(let i=0;i<t.p0.length;i+=3){const k=sstep(136,142,t.p0[i+1])*(1-sstep(7,10.5,Math.abs(t.p0[i])))*sstep(-12,-7,t.p0[i+2]);for(let c=0;c<3;c++)t.p1[i+c]+=(t.p0[i+c]-t.p1[i+c])*k}t.on=!t.on;tuck44(a,!t.on)}
  if(LZ70.hair){const h=a.userData.hair;h.long=[LZ70.hair.long];h.bald=[LZ70.hair.short];for(const m of [LZ70.hair.long,LZ70.hair.short,LZ70.brow]){m.castShadow=m!==LZ70.brow;m.receiveShadow=false}}return a}}
const LZ70COL={natural:[0.46,0.37,0.3],blond:[2.6,2.6,2.0],black:[0.13,0.16,0.24],red:[2.0,0.75,0.35],brown:[0.7,0.6,0.55],silver:[1.9,2.8,4.6]};
{const _al=applyLook;applyLook=function(){_al();if(!LZ70.hair)return;const L=S.look,H=LZ70.hair,c=LZ70COL[L.hairCol]||LZ70COL.natural;H.long.visible=L.hair==='long';H.short.visible=L.hair==='short';{const o=CL70.on||L.outfit;LZ70OPEN.value=o==='swim'?0:o==='robe'?1:o==='disco'?2:3}for(const m of [H.long,H.short,LZ70.brow,LZ70.chest])m.material.color.setRGB(...c);
  LZ70.U.uHair70.value.setRGB(0.16*c[0],0.1*c[1],0.055*c[2]);LZ70.U.uHairK70.value=L.hair==='shaved'?0.22:0.85}}
// clothes made from his skin get the same two shapes
{const _bo=buildOutfit;buildOutfit=function(k){const g=_bo(k);if(g)try{{const M=g.children.filter(m=>m.isSkinnedMesh);M.forEach(lz70Chest);lz70Morph(M,M.map(m=>m.geometry.attributes.aRest?lz70Arr(m.geometry.attributes.aRest):null),(x,y,z,m)=>{const pt=m.geometry.attributes.aPart.getX(0);return (k==='dress'&&pt===3||k==='suit'&&pt===0?lz70Drape:lz70Fat)(x,y,z)})}}catch(e){console.error('lazy70 outfit',e)}return g}}
function lz70Apply(v){const f=Math.max(0,v),t=Math.max(0,-v);for(const m of LZ70.skin)if(m.morphTargetInfluences){m.morphTargetInfluences[0]=f;m.morphTargetInfluences[1]=t}for(const m of BEARD56.shells)if(m.geometry.morphAttributes.position){if(!m.morphTargetInfluences)m.updateMorphTargets();m.morphTargetInfluences[0]=f;m.morphTargetInfluences[1]=t}}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);try{lz70Apply(LZ70.v)}catch(e){if(!LZ70.err++)console.error('lazy70',e)}}}
// ---- joints: every bone now takes part the way it does in a real body ----
// The old rig bent only the hip, knee, shoulder and elbow bones; the bones in the middle of the elbows and knees, along the forearms, in the
// ankles, the pelvis and the lower spine stood still. The skin pinched at the joints and the feet stayed stiff.
const LZ70Q=[0,1,2,3].map(()=>new THREE.Quaternion()),LZ70V=new THREE.Vector3(),LZ70E=new THREE.Euler();
function lz70Rig(a){const R=a.userData.archie;if(!R||R.j70)return;const all={};a.traverse(o=>{if(o.isBone)all[o.name.replace(/_\d+$/,'')]=o});a.updateMatrixWorld(true);const rI=a.getWorldQuaternion(new THREE.Quaternion()).invert();
  const rig=n=>{const b=all['CC_Base_'+n];if(!b)return null;const pq=b.parent.getWorldQuaternion(new THREE.Quaternion()).premultiply(rI);return {b,q0:b.quaternion.clone(),pq,pqi:pq.clone().invert()}};
  const sd=i=>/_L_/.test(R.ua[i].b.name)?'L':'R';const J=R.j70={side:[0,1].map(i=>{const s=sd(i);return {foot:rig(s+'_Foot'),toe:rig(s+'_ToeBase'),toe2:rig(s+'_ToeBaseShareBone'),knee:rig(s+'_KneeShareBone'),elb:rig(s+'_ElbowShareBone'),ft1:rig(s+'_ForearmTwist01'),ft2:rig(s+'_ForearmTwist02'),ut1:rig(s+'_UpperarmTwist01'),ut2:rig(s+'_UpperarmTwist02')}}),pelvis:rig('Pelvis'),waist:rig('Waist'),sp1:rig('Spine01'),neck:rig('NeckTwist01')};
  // lengths of thigh and shank in metres, for the ground contact
  const w=b=>a.worldToLocal(b.getWorldPosition(new THREE.Vector3()));const h=w(R.thigh[0].b),k=w(R.calf[0].b),f=w(J.side[0].foot.b);J.A=h.distanceTo(k);J.B=k.distanceTo(f);J.foot0=f.y;
  // the twist axes, seen from each twist bone's parent
  for(let i=0;i<2;i++){const S=J.side[i],ua=R.ua[i],H=R.hand[i];if(ua&&ua.ay)S.ua=ua.ay.clone().applyQuaternion(ua.q0.clone().invert());if(H)S.fa=H.ay.clone()}}
function lz70Joints(k){const u=k.userData,R=u.archie,J=R&&R.j70;if(!J)return;const [qa,qb,qc]=LZ70Q,A=u.arms,L=u.legs,g=u.g70&&u.g70.on?u.g70:null;
  const turn=(r,x,y,z)=>{if(!r)return;// turns in his own frame: x forward axis, y up, z across
    qa.setFromEuler(LZ70E.set(x,y,z,'YZX'));qb.copy(r.pqi).multiply(qa).multiply(r.pq);r.b.quaternion.copy(r.q0).premultiply(qb)};
  const half=(sh,par)=>{if(!sh||!par)return;// the middle of a joint turns half as far as the bone beyond it
    qa.copy(par.q0).slerp(par.b.quaternion,0.5);sh.b.quaternion.copy(par.b.quaternion).invert().multiply(qa).multiply(sh.q0)};
  const roll=(r,ax,a)=>{if(!r||!ax)return;qa.setFromAxisAngle(ax,a);r.b.quaternion.copy(r.q0).premultiply(qa)};
  for(let i=0;i<2;i++){const S=J.side[i];half(S.knee,R.calf[i]);half(S.elb,R.fa[i]);
    const wr=A[i].wr?A[i].wr.rotation.y:0,ur=A[i].sh.rotation.y;
    if(S.ft1&&S.fa){roll(S.ft1,S.fa,wr*0.3);LZ70V.copy(S.fa).applyQuaternion(qc.copy(S.ft1.q0).invert());roll(S.ft2,LZ70V,wr*0.36)}
    if(S.ut1&&S.ua){roll(S.ut1,S.ua,-ur*0.62);LZ70V.copy(S.ua).applyQuaternion(qc.copy(S.ut1.q0).invert());roll(S.ut2,LZ70V,ur*0.36)}
    // ankle and toes
    turn(S.foot,0,0,g?g.ank[i]:0);turn(S.toe,0,0,g?g.toe[i]:0);turn(S.toe2,0,0,g?g.toe[i]*0.5:0)}
  // pelvis, lower back and neck: the hips turn with the forward leg, the chest turns the other way, the eyes stay on the road
  const yaw=g?g.yaw:0,rl=g?g.roll:0,ben=g?g.bend:0;turn(J.pelvis,rl,yaw,0);
  if(g)for(let i=0;i<2;i++){const b=R.thigh[i].b,P=J.pelvis;// the legs keep walking straight ahead under the turning hips
    qa.copy(P.b.quaternion).invert().multiply(P.q0);b.quaternion.premultiply(qa)}
  turn(J.waist,-rl*0.5,-yaw*0.6,ben*0.45);turn(J.sp1,-rl*0.4,-yaw*0.7,ben*0.55);turn(J.neck,-rl*0.1,yaw*1.3,-ben*0.5)}
{const _mk=makeArchie;makeArchie=function(gl){const a=_mk(gl);try{lz70Rig(a)}catch(e){console.error('lazy70 rig',e)}return a}}
{const _aa=applyArchie;applyArchie=function(k){_aa(k);lz70Joints(k)}}
// the walk: heel first, the foot rolls over to the toes, the knee gives a little under the weight, and the body rides on the leg that carries it
{const _pk=poseKarl;poseKarl=function(k,mode,ph,spd){let bob=_pk(k,mode,ph,spd);const u=k.userData,J=u.archie&&u.archie.j70;if(!J)return bob;const G=u.g70||(u.g70={ank:[0,0],toe:[0,0]});G.on=false;
  if(mode!=='walk'&&mode!=='idle'&&mode!=='jump')return bob;G.on=true;G.yaw=G.roll=G.bend=0;const A=u.arms,L=u.legs,fat=Math.max(0,LZ70.v);
  // a big belly holds the arms out and the feet a little apart
  for(let i=0;i<2;i++){const s=i?1:-1;if(mode!=='jump')A[i].sh.rotation.x-=s*(0.04+0.24*fat);L[i].hip.rotation.x=(i?-1:1)*0.035*fat;G.ank[i]=0;G.toe[i]=0}
  if(mode==='jump'){for(let i=0;i<2;i++){G.ank[i]=-0.45;G.toe[i]=0.1}return bob}
  if(mode==='idle'){const t=CLOCK.t;G.bend=-0.03+0.008*Math.sin(t*1.5);u.head.rotation.z-=0.05;for(let i=0;i<2;i++){A[i].sh.rotation.z+=0.03+0.008*Math.sin(t*1.5);A[i].el.rotation.z=Math.max(A[i].el.rotation.z,0.2)}G.roll=0.012*Math.sin(t*0.4);return bob}
  // up to about 2 m/s he walks, with one foot always on the ground; his normal pace is a jog and Shift is a sprint, with both feet off the ground for a moment
  const r2=clamp((spd-4.6)/4,0,1),j=sstep(1.8,3.8,spd),amp=clamp(spd/1.1,0,1),s=Math.sin(ph),c=Math.cos(ph),D=1.5+spd*0.28,H=J.A+J.B,mix=(a,b,t)=>a+(b-a)*t;
  const reach=Math.asin(clamp(D/4/H,0,0.6))*1.02;let need=0;
  for(let i=0;i<2;i++){const sg=i?-1:1,si=s*sg,ci=c*sg,l=L[i],st=ci<0,p=(si+1)/2;
    const wH=si*reach+0.05*Math.max(0,ci);const wK=st?-(0.06+0.2*Math.exp(-Math.pow((si-0.55)/0.35,2))+0.31*sstep(-0.62,-1,si)):Math.max(-1.2,-(0.37*(1-sstep(0,0.55,p))+1.08*Math.exp(-Math.pow((p-0.36)/0.26,2))*sstep(0,0.12,p)+0.06));
    const jH=si*(0.5+0.3*r2)+0.12+0.1*Math.max(0,ci),jK=st?-(0.27+0.2*(1-si*si)):-(0.27+(1.05+0.8*r2)*Math.pow(Math.max(0,Math.sin(Math.PI*p)),1.2));
    const h=mix(wH,jH,j)*amp,n=mix(wK,jK,j)*amp;l.hip.rotation.z=h;l.knee.rotation.z=n;
    // how the sole is tilted against the ground (toes up is positive): walking lands on the heel, running more on the whole foot
    const hs=mix(0.3,0.1,j);let pt=st?hs*sstep(0.72,1,si)-0.62*sstep(-0.35,-1,si):-0.62*(1-sstep(-1,-0.1,si))+hs*sstep(0.2,1,si);pt-=j*(st?0:0.5*Math.sin(Math.PI*clamp(p*1.3,0,1)));pt*=amp;
    G.ank[i]=clamp(pt-(h+n),-0.75,0.5);const tilt=h+n+G.ank[i];G.toe[i]=st||si<-0.6?clamp(-tilt*0.85,0,0.55):0;
    // how high the hip must be for this foot to stand on the ground
    const lift=tilt<0?0.135*Math.sin(-tilt):0.055*Math.sin(tilt);const y=J.A*Math.cos(h)+J.B*Math.cos(h+n)+lift;if(st||si>0.9||si<-0.9)need=Math.max(need,y)}
  const ground=need-H,fl=sstep(0.6,1,Math.abs(s))*j;bob=mix(ground,Math.max(ground,-0.045+0.05*r2),fl);
  G.yaw=-0.11*s*amp*(1+0.5*r2);G.roll=0.045*c*amp*(1-r2*0.4);G.bend=-(0.03+0.05*j+0.05*r2)*amp;u.torso.rotation.z=-(0.04+0.07*j+0.12*r2)*amp;
  // arms swing from the shoulder: loose when walking, elbows bent when running, always opposite the legs
  for(let i=0;i<2;i++){const sw=-(i?-1:1)*s,o=i?1:-1,R=A[i].sh.rotation;R.z=mix(sw*0.36+0.03,sw*(0.42+0.12*r2)+0.02,j)*amp;R.x=-o*(0.08+0.22*fat);R.y=-o*0.3*j;A[i].el.rotation.z=mix(0.2+0.14*(1+sw),1.0+0.25*r2+0.18*sw,j)*amp+0.1*(1-amp)}
  u.head.rotation.z=(0.03+0.12*j)*amp-0.05;return bob}}

// ================= eating and weight (Jonas): too much within ten minutes of play makes him fatter, no food makes him thinner =================
// S.lz70 = {w: weight -1 thin … 0 normal … 1 fat, g: where the weight is heading, t: seconds played, last: when he last ate, log: [[t, portion], …]}
const LZ70W={win:600,much:7,say:0};
S.lz70={w:0,g:0,t:0,last:0,log:[]};
function weight70(){const W=S.lz70;return W&&isFinite(W.w)&&Array.isArray(W.log)?W:S.lz70={w:0,g:0,t:0,last:0,log:[]}}
function load70(){const W=weight70();W.log=W.log.filter(e=>W.t-e[0]<LZ70W.win);return W.log.reduce((a,e)=>a+e[1],0)}
// n = portions: a bite 1, a sip 0.5, a restaurant meal 4
function food70(n){const W=weight70();W.log.push([W.t,n]);W.last=W.t;const L=load70();if(W.g<0)W.g=Math.min(0,W.g+0.06*n);else if(L>LZ70W.much){W.g=Math.min(1,W.g+0.05*Math.min(n,L-LZ70W.much));if(W.t-LZ70W.say>90||LZ70W.say>W.t||!LZ70W.say){LZ70W.say=W.t||1;toast(tr('Mätt','Stuffed'),tr('Du har ätit och druckit mycket på kort stund. Det börjar synas på magen.','You have been eating and drinking a lot in a short time. It is starting to show on your belly.'),'#e0a860')}}}
function weightTick70(dt){const W=weight70();W.t+=dt;const h=W.t-W.last;if(h>LZ70W.win){W.g=Math.max(-1,W.g-dt/900);if(!W.hungry){W.hungry=1;toast(tr('Hungrig','Hungry'),tr('Du har inte ätit på länge. Du börjar magra.','You have not eaten for a long time. You are getting thinner.'),'#e0a860')}}else W.hungry=0;
  const d=W.g-W.w;W.w+=clamp(d,-dt/45,dt/45);LZ70.v=W.w}
{const _u=update;update=function(dt){_u(dt);if(S.playing&&!menuOpen)try{weightTick70(Math.min(0.25,dt))}catch(e){}}}
{const _uc=updateConsume;updateConsume=function(dt){const k=HELD.kind,l0=HELD.left;LZ70W.held=true;try{_uc(dt)}finally{LZ70W.held=false}if(k&&HELD.left<l0){const I=ITEMS[k]||{};if(!I.smoke&&(I.eat||I.drink))food70(I.eat?1:I.alc?0.6:0.5)}}}
{const _da=drinkAlc;drinkAlc=function(u){_da(u);if(!LZ70W.held)food70(1)}}
{const _eb=eatBerries;eatBerries=function(){food70(0.3);return _eb.apply(this,arguments)}}
// meals eaten at the table never pass through his hands: they are recognised by the menu line that was chosen and paid for
const LZ70MEAL=/\bät |have |eat |lunch|pizza|capricciosa|toast|pannbiff|smörgås|sandwich|kebab|hamburgare|burger|buff|frukost|breakfast|middag|dinner|soppa|soup|grillad|grilled|strömming|köttbullar|meatball|fika|choklad|chocolate|tryffl|truffle|vårrull|spring roll|biff|beef|kyckling|chicken|glass|ice cream|våffl|waffle|bulle|\bbun|öl\b|beer|korv|sausage|hot dog|sill |herring|tårta|cake|mazarin|saft|juice|wienerbr|pastry|rätter|dishes|räk|shrimp|prawn|popcorn|kaffe|coffee|snaps|\bvin\b|wine|\bdrink/i;
{const _om=openMenu;openMenu=function(cfg){try{if(cfg&&cfg.opts)for(const o of cfg.opts){if(!o||!o.f||o.f70||!/\d+ kr/.test(o.t||'')||!LZ70MEAL.test(o.t)||/grillkol|charcoal|klubba|club and ball|bensin|petrol/i.test(o.t))continue;o.f70=1;const f=o.f;o.f=function(){const m=S.money,n=weight70().log.length,r=f.apply(this,arguments);if(S.money<m&&weight70().log.length===n){const I=HELD.kind&&ITEMS[HELD.kind];food70(I&&(I.eat||I.drink)&&HELD.left===(I.eat||I.drink)?1:4)}return r}}}catch(e){}return _om.apply(this,arguments)}}

// the socks go with the shoes, and the foot inside a closed shoe is not drawn
{const _uk=updateKarl;updateKarl=function(dt){_uk(dt);try{const sh=CL70.sh||'slippers',of=CL70.on||'';if(LZ70.leg)LZ70.leg.uSock70.value=sh==='sneakers'?1:sh==='leather'?2:0;const lng=LONG65.test(of)&&GAR.cache[of]?1:0;BOOT70.value=sh==='boots'?51:0;if(LZ70.leg)LZ70.leg.uTrou70.value=lng||(/^(robe|dress)$/.test(of)&&GAR.cache[of]?2:0);if(LZ70.arm)LZ70.arm.uSlv70.value=lng||(of==='robe'&&GAR.cache.robe?1:0);if(FOOT56.y0!=null)FOOT56.u.uCut56.value=FOOT56.y0+(sh==='leather'?9:8)}catch(e){}}}
// his skull is longer than the hats were made for
{const _ph=placeHat;placeHat=function(){_ph();const m=HATW.m;if(m&&m.visible)m.scale.x*=1.1}}
// on a Vespa the feet stand on the floorboard behind the legshield, not through it
{const _pk=poseKarl;poseKarl=function(k,mode,ph,spd){const b=_pk(k,mode,ph,spd);if(k===karl&&P.mode==='moped'&&P.veh&&/^Vespa/.test(P.veh.model||''))for(const l of k.userData.legs){l.knee.rotation.z-=0.62;l.hip.rotation.z+=0.13}return b}}
// he leans his head back a little to drink and to take a bite, so the bottle meets his mouth and not his nose
{const _pk=poseKarl;let t70=0;poseKarl=function(k,mode,ph,spd){const b=_pk(k,mode,ph,spd);if(k===karl){const on=HELD.kind&&HELD.act>0&&(ITEMS[HELD.kind]||{}).smoke==null?1:0;t70+=(on-t70)*0.18;k.userData.head.rotation.z+=0.24*t70}return b}}
// ---- beards: strands that grow out of his own face, root by root, instead of a painted shape with a hard edge ----
// where hair can grow (centimetres on his head: mouth at y 164.3, chin at 160.8, jaw corner about z -5) and where each style from the hairdresser keeps it
function lz70BeardZones(x,y,z){const ax=Math.abs(x),e=(a,b,v)=>sstep(a,b,v);const lip=Math.hypot(ax/3.0,(y-164.25+0.06*ax)/0.92),free=e(0.95,1.12,lip);
  const mou=free*e(3.9,3.1,ax)*e(163.6,164.6,y+0.25*Math.max(0,ax-2.2)*2)*e(166.75-0.05*ax,166.1-0.05*ax,y)*e(-3,-1.6,z);
  const low=158.3+0.55*Math.max(0,-1.5-z),line=165.5+0.46*Math.max(0,1.6-z),area=free*e(low-0.5,low+0.7,y)*e(line+0.6,line-0.7,y)*e(-8.3,-7.3,z);
  const chin=area*e(3.6,2.6,ax)*e(163.6,162.8,y)*e(-4,-2.5,z),link=free*e(4.3,3.6,ax)*e(2.3,2.9,ax)*e(160,161,y)*e(166,165,y)*e(-3,-1.6,z);
  const side=area*e(0.2,-1.3,z-0.18*(y-163))*e(160.2,161.4,y),jaw=area*Math.max(e(low+2.9,low+2.1,y),e(-4.6,-5.6,z));const full=Math.max(area*e(1,.8,ax<3&&y>164.5?1:0),mou,chin);
  return [full,Math.max(mou,chin,0.9*link),mou,side,jaw]}
function lz70BeardTex(){return vtex('lz70beard',128,256,(x,w,h)=>{x.clearRect(0,0,w,h);const r=mulberry32(79);for(let i=0;i<15;i++){const u=(i+0.2+r()*0.6)/15*w,L=h*(0.6+0.4*r()),b=(r()-0.5)*w*0.3,g=140+r()*115;x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=4.5+r()*3;x.lineCap='round';x.beginPath();x.moveTo(u,h);x.bezierCurveTo(u+b*0.7,h-L*0.35,u-b*0.5,h-L*0.7,u+b*0.6,h-L);x.stroke()}})}
const BEARD70={m:null,U:{uDay70:{value:0},uSty70:{value:1}}};
function lz70Beard(){const head=BEARD56.head;if(BEARD70.m||!head)return;const U=BEARD70.U;let pick=null;
  const m=lz70Cards(head,(x,y,z)=>{if(y<156||y>172||z<-9||z<-5.9&&y>166.2)return 0;return lz70BeardZones(x,y,z)[0]>0.02||lz70BeardZones(x,y,z)[1]>0.02?1:0},{name:'Beard70',seed:9,n:5200,len:1,w:0.62,lift:0.25,sag:0,seg:4,body:true,tex:lz70BeardTex(),
    flow:(p,n,f,r)=>{const ax=Math.abs(p.x),sg=p.x<0?-1:1,mo=p.y>164.3&&ax<3.8&&p.z>-1.8;if(mo)f.set(sg*(0.25+0.42*ax)+(r()-0.5)*0.35,-0.75,0.1);else f.set(-sg*0.12+(r()-0.5)*0.4,-1,(p.z<-1?0.4:0.12)+(r()-0.5)*0.25)},
    col:(c,r)=>{const k=0.95+0.75*r();if(r()<0.1)c.setRGB(2.1*k,2.6*k,3.7*k);else c.setRGB(1.25*k,1.18*k,1.05*k)},
    mat:mt=>{const ob=mt.onBeforeCompile;mt.onBeforeCompile=sh=>{sh.uniforms.uDay70=U.uDay70;sh.uniforms.uSty70=U.uSty70;sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=min(diffuseColor.rgb/max(diffuseColor.a,0.08),vec3(1.));');
      sh.vertexShader='uniform float uDay70;uniform float uSty70;attribute vec3 aRoot;attribute vec3 aCen;attribute vec3 aLen;attribute float aSty;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
{float on=mod(floor(aSty/pow(2.,uSty70-1.)+.001),2.);float L=min(aLen.x,.25+.3*uDay70*aLen.z);vec3 d=aCen-aRoot;float t=clamp(aLen.y,0.,1.);vec3 q=aRoot+d*L;float hang=L*t*t*.16*min(L,2.);q.y-=hang;q.z+=(1.-exp(-L*.5))*t*.55;transformed=on>.5?q+(position-aCen)*(.55+.45*clamp(L/2.5,0.,1.)):aRoot;}`)};mt.customProgramCacheKey=()=>'lz70beard'}});
  // per strand: its root, its middle line, its full length and the styles that keep it
  const g=m.geometry,P=g.attributes.position.array,Q=g.userData.rest,n=P.length/3,C=new Float32Array(n*3),L=new Float32Array(n*3),S=new Float32Array(n),r=mulberry32(99);
  for(let i=0;i<n;i+=10){const x=Q[3*i],y=Q[3*i+1],z=Q[3*i+2],w=lz70BeardZones(x,y,z);let bits=0;w.forEach((v,k)=>{if(v>0.08+r()*0.75)bits|=1<<k});const ax=Math.abs(x),mo=y>164.3&&ax<3.8&&z>-1.8;const len=(mo?1.5+0.45*Math.min(ax,3):2.4+3.9*sstep(-6,0.5,z)*sstep(5.5,1.5,ax)*sstep(164,161,y))*(0.75+0.5*r()),gr=0.7+0.6*r();
    for(let j=0;j<10;j++){const k=i+j,a=i+(j>>1)*2;for(let c=0;c<3;c++)C[3*k+c]=(P[3*a+c]+P[3*a+3+c])/2;L[3*k]=len;L[3*k+1]=(j>>1)/4;L[3*k+2]=gr;S[k]=bits}}
  g.setAttribute('aRoot',new THREE.BufferAttribute(Q,3));g.setAttribute('aCen',new THREE.BufferAttribute(C,3));g.setAttribute('aLen',new THREE.BufferAttribute(L,3));g.setAttribute('aSty',new THREE.BufferAttribute(S,1));lz70Morph([m],[Q]);m.castShadow=false;BEARD70.m=m}
{const _bu=beardUpdate56;beardUpdate56=function(f){_bu(f);const B=beardState56(),U=BEARD56.U,d=Math.max(0,(gameMin56()-B.t0)/1440),k=BEARD_STYLES56[B.style]||0;const on=k>0&&d>=1&&BEARD56.head.visible&&karl.visible;for(const s of BEARD56.shells)s.visible=false;
  if(on&&!BEARD70.m)lz70Beard();if(BEARD70.m){BEARD70.m.visible=on;if(on){BEARD70.U.uDay70.value=d;BEARD70.U.uSty70.value=k;BEARD70.m.material.color.copy(U.uBCol56.value)}}
  // the painted growth under the strands only shades the skin
  if(k>0)U.uDays56.value=k===1?Math.min(d,3):Math.min(d,U.uStub56.value+1)}}
