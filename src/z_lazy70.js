// ================= v70 (Jonas): a new LazyBoy: 50-60 years, bald on top with light brown hair on the sides, grumpy =================
// The bones are the old ones, so every animation, vehicle and grip still works. Everything you see is new: the head and body are re-sculpted,
// the skin is painted from scratch (lazy_tex/), hair and eyebrows are new strands. He gets fatter from eating and drinking a lot and thinner
// from not eating (two morph shapes that skin, clothes, beard and dressing gown share). Units are the model's centimetres: y up, z forward.
const LZ70={v:0,m:0,need:{},late:[],shown:null,skin:[],hair:null,brow:null,err:0};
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
// Jonas (30 Dec): one more, even slimmer LazyBoy, after a really long time without food: skin and bone. The bones keep their place, the flesh between them goes.
function lz70Gaunt(x,y,z,cloth){const d=lz70Thin(x,y,z),ax=Math.abs(x),sg=x<0?-1:1;let dx=d[0],dy=d[1],dz=d[2];const add=(a,b,c)=>{dx+=a*sg;dy+=b;dz+=c};
  if(y>150)for(const [c,r,m] of [[[5.0,165.6,0.2],[1.9,2.4,2.6],[-0.62,0,-0.55]],[[6.6,174.6,-1.4],[1.9,1.7,2.2],[-0.42,0,-0.22]],[[4.4,169.4,2.2],[1.3,0.7,1.6],[0.12,0,0.14]],[[3.1,169.7,1.3],[1.6,0.7,1.4],[0,0,-0.28]],[[4.8,156.5,-6],[2.6,4.5,4],[-0.75,0,-0.25]],[[0,155.4,-4.6],[2.6,3,2],[0,0,-0.45]],[[2.2,155,-4.5],[1.0,4,1.6],[0,0,0.18]]]){const w=lz70g(ax,y,z,c,r)*sstep(150,153,y);add(m[0]*w,m[1]*w,m[2]*w)}
  // arms: thin between shoulder, elbow and wrist
  const arm=sstep(15,20,ax)*sstep(112,117,y);if(arm>0){const up=ax<42.1,t=up?clamp((ax-17.5)/24.6,0,1):clamp((ax-42.1)/18.6,0,1),cy=up?151.5-14.1*t:137.4-10.7*t,k=(up?0.25*Math.sin(Math.PI*clamp(t*0.92+0.04,0,1)):0.20*Math.sin(Math.PI*clamp(t*0.85+0.1,0,1)))*(1-sstep(58,62,ax));dy-=(y-cy)*k*arm;dz-=(z+11.2)*k*arm}
  // legs: thin thighs and calves, the knees stay
  const leg=1-sstep(80,95,y);if(leg>0&&y>20){const k=0.20*Math.exp(-Math.pow((y-70)/14,2))+0.17*Math.exp(-Math.pow((y-40)/9,2));add(-(ax-8.4)*k*leg,0,0);dz-=(z+6.6+(y<50?1.2:0))*k*leg}
  // trunk: the belly falls in under the ribs, flat chest, narrow waist
  if(ax<20&&y>78&&y<154){const w=1-arm,B=(m,a,b)=>Math.exp(-Math.pow((y-m)/(y<m?a:b),2)),q=z+6.5,r=Math.max(1,Math.hypot(ax,q)),c=q/r,s=ax/r,fr=Math.max(0,c),bk=Math.max(0,-c);
    const g=-(fr*fr*(2.6*B(110,9,9)+1.3*B(131,9,9)*Math.min(1,s*2+0.3))+s*(1.5*B(109,9,10)+0.8*B(131,12,9))+bk*(0.9*B(112,12,20)+1.6*B(91,7,8)*(0.4+s)))*sstep(78,88,y)*(1-sstep(143,152,y))*w/r;add(ax*g*0.9,0,0);dz+=q*g}
  // clothes hang on him: they do not follow all the way in
  if(cloth){const t=lz70Thin(x,y,z);return [t[0]+(dx-t[0])*0.5,t[1]+(dy-t[1])*0.5,t[2]+(dz-t[2])*0.5]}
  return [dx,dy,dz]}
// Jonas (31 Dec): a muscular LazyBoy, from a lot of running and swimming: chest, broad back, shoulders and arms, a flat belly, strong thighs and calves
function lz70Muscle(x,y,z){const ax=Math.abs(x),sg=x<0?-1:1;let dx=0,dy=0,dz=0;const E=(v,c,w)=>Math.exp(-((v-c)/w)*((v-c)/w));
  if(y>150&&ax<14){const h=sstep(150,155,y),n=h*sstep(163,158,y);dx+=sg*0.75*n*E(ax,5.5,3);dz+=0.35*n*E(z,-3,3);for(const [c,r,m] of LZ70SLIM){const w=lz70g(ax,y,z,c,r)*h*-0.3;dx+=m[0]*w*sg;dy+=m[1]*w;dz+=m[2]*w}}
  // the slope from neck to shoulder
  dy+=1.7*E(ax,8.5,4.5)*E(y,154,3.6)*E(z,-12.5,4);
  const arm=sstep(14,20,ax)*sstep(112,117,y)*(1-sstep(155,160,y)*(ax<14?1:0));
  if(arm>0){const up=ax<42.1,t=up?clamp((ax-17.5)/24.6,0,1):clamp((ax-42.1)/18.6,0,1),cy=up?151.5-14.1*t:137.4-10.7*t,k=up?0.30*E(t,0.12,0.17)+0.32*E(t,0.52,0.21)+0.06*sstep(0.7,1,t):0.06*(1-sstep(0,0.3,t))+0.19*E(t,0.28,0.24);const ey=y-cy,ez=z+11.2;dy+=ey*(ey<0?1.05:0.95-0.55*(up?sstep(0.35,0.05,t):0))*k*arm;dz+=ez*k*arm;dx+=sg*1.2*E(t,0.06,0.18)*(up?1:0)*arm}
  const leg=1-sstep(80,96,y);if(leg>0&&y>20){const ix=ax-8.4,cz=-6.6-(y<50?1.2:0),iz=z-cz,th=0.17*E(y,70,13)+0.07*E(y,57,4)*(iz>0?1:0),ca=0.17*E(y,41,6.5);dx+=sg*ix*(th*(ix<0?0.5:1.15)+ca)*leg;dz+=iz*(th+ca*(iz<0?1.7:0.5))*leg}
  if(ax<22&&y>76&&y<154){const w=1-arm,q=z+6.5,r=Math.max(1,Math.hypot(ax,q)),c=q/r,s=ax/r,fr=Math.max(0,c),bk=Math.max(0,-c);
    const T=LZ70TORSO(x,y,z,1),n=-0.34*(1-sstep(122,130,y));dx+=T[0]*n*w;dy+=T[1]*n*w;dz+=T[2]*n*w;
    const g=(Math.min(1,fr*1.6)*(1.5*E(ax,9,7.5)*E(y,139.5,7.5)*sstep(126.5,130.5,y)-1.3*E(ax,8,6)*E(y,126.5,4.5))+s*(2.2*E(y,135,y<135?17:9)*(1-0.5*sstep(-6,0,z))-0.5*E(y,106,7))+bk*(1.5*E(ax,9,6)*E(y,134,11)+1.7*E(ax,7,5)*E(y,89,7)))*sstep(78,86,y)*(1-sstep(146,154,y))*w/r;dx+=x*g;dz+=q*g}
  return [dx,dy,dz]}
const CHIN70=[1.3,0.22],JAW70=[3.0,0.85,0.20,0.9];
function lz70Sculpt(x,y,z,isEye){if(isEye)return [x,y,z];const sg=x<0?-1:1;let ax=Math.abs(x);
  if(y>150&&ax<14){let px=ax,py=y,pz=z;
    // the nose keeps its full length forwards; it is only lifted a little, so there is an upper lip under it
    const nz=sstep(2.3,3.6,z)*sstep(165.5,166.3,y)*(1-sstep(171.3,172.6,y))*(1-sstep(2.4,3.4,ax));if(nz>0){const zb=2.7;pz=zb+(z-zb)*(1-0.12*nz);py+=nz*0.55*(1-sstep(168,171.4,y))}
    let dx=0,dy=0,dz=0;for(const [c,r,m] of LZ70F){const w=lz70g(ax,y,z,c,r);if(w<1e-3)continue;dx+=m[0]*w;dy+=m[1]*w;dz+=m[2]*w}
    px+=dx*Math.min(1,ax/0.5);py+=dy;pz+=dz;
    // lids stay outside the eyeball
    const ex=px-3.2,ey=py-171.62,ez=pz+0.42,e=Math.hypot(ex,ey,ez);if(e<1.74&&ez>-0.4&&e>1.2){const k=1.74/e;px=3.2+ex*k;py=171.62+ey*k;pz=-0.42+ez*k}
    {const l=lz70Lean(px*sg,py,pz),q=lz70Fat(px*sg,py,pz),h=sstep(150,155,py);px=Math.max(0,px+(l[0]-q[0]*h)*sg);py+=l[1]-q[1]*h;pz+=l[2]-q[2]*h}
    // Jonas (30 Dec): the nose must not point down: the tip and the nostrils are turned up round the middle of the bridge
    {const w=sstep(2.7,4.0,pz)*sstep(165.1,165.9,py)*(1-sstep(169.3,171.6,py))*(1-sstep(1.9,3.0,px)),a=0.27*w;if(w>0){const y0=py-168.9,z0=pz-2.9,c=Math.cos(a),s=Math.sin(a),k=1-0.07*w;py=168.9+(y0*c+z0*s)*k;pz=2.9+(z0*c-y0*s)*k}}
    // Jonas (31 Dec): a smaller chin: shorter, narrower and further back
    {const w=lz70g(px,py,pz,[0,161.1,2.6],[3.6,2.7,3.4]);px*=1-0.03*w;py+=(163.4-py)*0.10*w*(py<163.4?1:0);pz-=(0.7+0.2*sstep(162.9,161.4,py))*w}
    // Jonas (31 Dec, later): the jaw tapers down to a narrow chin; no corners that stand out at the sides
    {const h=sstep(166.6,161.2,py)*sstep(152,158,py),f=sstep(-9.5,-1,pz),k=h*(0.10+0.90*f)*(0.4+0.6*sstep(-1,2,pz)),e=sstep(1.3,3.9,px);px*=1-k*(0.03+0.26*sstep(0.9,4.6,px));py+=1.1*k*e*sstep(163.3,160.6,py)*sstep(155.5,158.5,py);pz-=0.6*k*e*e*sstep(-1,1.5,pz)*sstep(164.6,162.6,py)}
    // Jonas (31 Dec, afternoon): a normal chin, full in the middle, with no more than a hint of a dimple
    {const f=sstep(-0.5,1.2,pz)*sstep(158.6,160.2,py)*sstep(163.2,162.2,py),q=px/1.35;pz+=CHIN70[0]*f*Math.exp(-q*q)-CHIN70[1]*f*Math.exp(-(px*px/0.2)-((py-161)*(py-161)/0.8))}
    // Jonas (31 Dec, 15:00): the jaw is one clear edge that runs from under the ear and flows into the chin
    {const t=clamp((pz+7.2)/9.4,0,1),yj=163.6-JAW70[0]*t+0.5*Math.sin(t*3.1416)*-1,xj=6.15-3.75*Math.pow(t,1.25),d=py-yj,fz=sstep(-10,-7,pz)*(1-sstep(1.6,3,pz)),s=sstep(0.45*xj,0.8*xj,px)*fz,w=Math.exp(-(d*d)/(d>0?2.6:1.1))*s;px+=(xj-px)*JAW70[1]*w;py+=(yj-py)*0.35*w;
      const u=sstep(-0.7,-2.4,d)*sstep(-7,-4,d)*fz;px*=1-JAW70[2]*u;py+=JAW70[3]*u*(1-t*0.4)}
    // and a slightly smaller nose
    {const w=sstep(1.4,3.2,pz)*sstep(164.7,165.7,py)*(1-sstep(169.6,172.2,py))*(1-sstep(2.5,3.6,px));px*=1-0.12*w;pz-=Math.max(0,pz-1.6)*0.13*w;py+=(167.6-py)*0.10*w}
    return [px*sg,py,pz]}
  // an ordinary man of his age: a bit of belly and softer flanks already at normal weight
  const q=lz70Fat(x,y,z);return [x+q[0]*0.2,y+q[1]*0.2,z+q[2]*0.2]}
// smooth normals over welded points; list = [{pos,index}] share their seams
function lz70Normals(list,W){// W: which corners share a point, worked out once and used for every shape
  const key=(p,i)=>((Math.round(p[3*i]*40)+16384)*32768+Math.round(p[3*i+1]*40)+16384)*32768+Math.round(p[3*i+2]*40)+16384;W=W||{ids:null,n:0};
  if(!W.ids){const map=new Map();W.ids=list.map(({key0,n})=>{const a=new Int32Array(n);for(let i=0;i<n;i++){const k=key(key0,i);let v=map.get(k);if(v===undefined){v=W.n++;map.set(k,v)}a[i]=v}return a})}const ids=W.ids,acc=new Float64Array(W.n*3);
  list.forEach(({pos:p,index:I},L)=>{const id=ids[L];for(let k=0;k<I.length;k+=3){const a=I[k],b=I[k+1],c=I[k+2];const ux=p[3*b]-p[3*a],uy=p[3*b+1]-p[3*a+1],uz=p[3*b+2]-p[3*a+2],vx=p[3*c]-p[3*a],vy=p[3*c+1]-p[3*a+1],vz=p[3*c+2]-p[3*a+2];const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(let e=0;e<3;e++){const w=id[I[k+e]]*3;acc[w]+=x;acc[w+1]+=y;acc[w+2]+=z}}});
  return list.map(({n},L)=>{const o=new Float32Array(n*3);for(let i=0;i<n;i++){const w=ids[L][i]*3,l=Math.hypot(acc[w],acc[w+1],acc[w+2])||1;o[3*i]=acc[w]/l;o[3*i+1]=acc[w+1]/l;o[3*i+2]=acc[w+2]/l}return o})}
function lz70Arr(at){const o=new Float32Array(at.count*3);for(let i=0;i<at.count;i++){o[3*i]=at.getX(i);o[3*i+1]=at.getY(i);o[3*i+2]=at.getZ(i)}return o}
// give geometries the two morph shapes (fatter, thinner); rest = the points the shape is measured at
// cloth hangs straight down from the belly instead of following the lap in under it
function lz70Drape(x,y,z){const q=lz70Fat(x,y,z);if(y>=99||y<25)return q;const r=lz70Fat(x*0.92,99,z),k=sstep(5,96,y)**0.8,sg=x<0?-1:1;if(z>-8)q[2]=Math.max(q[2]+0.6*k,r[2]*k);q[0]=sg*Math.max(q[0]*sg,r[0]*sg*k);return q}
function lz70Morph(meshes,rests,fat=lz70Fat){const L=meshes.map((m,i)=>{const g=m.geometry,pos=lz70Arr(g.attributes.position);return {m,g,pos,key0:pos,n:pos.length/3,index:g.index?g.index.array:Uint32Array.from({length:pos.length/3},(_,k)=>k),rest:rests&&rests[i]||pos}});
  const W={ids:null,n:0},N0=lz70Normals(L,W);const shape=nm=>{const fn=[fat,lz70Thin,lz70Gaunt,lz70Muscle][nm];const M=L.map(o=>{const d=new Float32Array(o.n*3),p=new Float32Array(o.n*3);for(let i=0;i<o.n;i++){const q=fn(o.rest[3*i],o.rest[3*i+1],o.rest[3*i+2],nm===2?0:o.m);for(let a=0;a<3;a++){d[3*i+a]=q[a];p[3*i+a]=o.pos[3*i+a]+q[a]}}return {d,pos:p,key0:o.key0,n:o.n,index:o.index}});
    const N1=lz70Normals(M,W);M.forEach((o,i)=>{const g=L[i].g;if(!nm){g.morphAttributes.position=[];g.morphAttributes.normal=[];g.morphTargetsRelative=true}const dn=N1[i];for(let k=0;k<dn.length;k++)dn[k]-=N0[i][k];g.morphAttributes.position.push(new THREE.BufferAttribute(o.d,3));g.morphAttributes.normal.push(new THREE.BufferAttribute(dn,3))})};
  lz70Shapes(meshes,shape);return N0}
// fat and thin are made at once; skin and bone (2) and muscular (3) the first time he gets there, so that the game does not load slower for them
function lz70Shapes(meshes,shape){const mk=nm=>{shape(nm);for(const m of meshes){(m.userData.mi70=m.userData.mi70||[])[nm]=m.geometry.morphAttributes.position.length-1;m.updateMorphTargets()}};
  mk(0);mk(1);for(const nm of [2,3])if(LZ70.need[nm])mk(nm);else LZ70.late.push([nm,mk]);for(const m of meshes)LZ70.skin.push(m)}
function lz70Need(nm){if(LZ70.need[nm])return;LZ70.need[nm]=1;const L=LZ70.late;LZ70.late=L.filter(q=>q[0]!==nm);for(const q of L)if(q[0]===nm)q[1](nm)}
// ---- hair and eyebrows ----
function lz70HairMask(x,y,z){const ax=Math.abs(x);const top=174.6+3.3*sstep(-2.6,-9,z)-0.9*sstep(-11,-17,z);let m=sstep(top+0.9,top-1.5,y);
  m*=sstep(-2.1-0.12*(176-y),-4.3-0.12*(176-y),z);const low=z<-9.4?165.6-2.4*sstep(-10,-15,z):172.6;const burn=z>-5.9&&z<-3.2&&y>167.2&&y<173.2?sstep(167.2,168.4,y):0;m*=Math.max(sstep(low-1.0,low+1.5,y),burn);
  const e=Math.hypot((y-170.2)/3.5,(z+7.6)/2.2);if(ax>6.4)m*=sstep(0.95,1.2,e);return ax<14&&y>160?m:0}
// short curly strands for the chest
function lz70CurlTex(){return vtex('lz70curl',128,128,(x,w,h)=>{x.clearRect(0,0,w,h);const r=mulberry32(77);for(let i=0;i<4;i++){const u=(i+0.25+r()*0.5)/4*w,g=170+r()*85,b=(r()<0.5?-1:1)*w*(0.12+0.16*r()),L=h*(0.55+0.45*r());x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(u,h);x.bezierCurveTo(u+b,h-L*0.3,u-b*0.6,h-L*0.7,u+b*0.9,h-L);x.stroke()}})}
const LZ70OPEN={value:0};// 0 bare chest, 1 dressing gown, 2 open shirt, 3 covered
function lz70ChestMask(x,y,z){const ax=Math.abs(x);if(z<-8||ax>17||y<92||y>150)return 0;const g=(a,b)=>Math.exp(-a*a-b*b);const m=0.85*Math.exp(-((ax/8)**2))*sstep(149,143,y)*sstep(121,129,y)+0.5*g((ax-9.5)/4.8,(y-133)/6.5)+0.55*Math.exp(-((ax/2.6)**2))*sstep(93,98,y)*sstep(131,124,y)+0.4*g(ax/8,(y-109)/8);return Math.min(1,m)*sstep(-8,-5,z)*(1-0.85*g((ax-10.2)/1.4,(y-131)/1.4))}
const HAT70CUT={value:0};// 1 a hat, 2 a hat pulled down over the ears
// one picture for all hair: on the left a full lock, on the right a few single hairs for the hairline. Red is how light a hair is, green says that it has gone grey.
function lz70StrandTex(brow){return vtex(brow?'lz70brow':'lz70hair',256,512,(x,w,h)=>{x.clearRect(0,0,w,h);const r=mulberry32(brow?71:70);x.lineCap='round';
  const hairs=(x0,x1,n,w0,w1,gr)=>{for(let i=0;i<n;i++){const u=x0+(x1-x0)*(i+0.2+r()*0.6)/n,L=h*(0.45+0.55*Math.sqrt(r())),b=(r()-0.5)*(x1-x0)*0.20,b2=(r()-0.5)*(x1-x0)*0.12,g=Math.round(135+r()*120),W=w0+r()*(w1-w0),S=16,h0=h*(1-(brow?0.10:0.32)*r()),gy=r()<gr?g:0;
    const f=t=>[clamp(u+b*t*t+b2*Math.sin(t*3.1),x0+2,x1-2),h0-Math.min(L,h0-3)*t];for(let k=0;k<S;k++){const a=f(k/S),c=f((k+1.15)/S);x.strokeStyle=`rgb(${g},${gy},${g})`;x.lineWidth=Math.max(1.3,W*(1-Math.pow(k/S,1.6)*0.85)*Math.min(1,0.4+k/4));x.beginPath();x.moveTo(...a);x.lineTo(...c);x.stroke()}}};
  if(brow)hairs(0,w,11,10,16,0.25);else{hairs(0,w*0.6,27,3.2,7,0.34);hairs(w*0.64,w,6,4,6.5,0.42)}})}
// wind in his hair: BLOW70 is the push of the air on a hair tip, seen from his head; w is a clock that runs faster in a strong wind
const BLOW70={value:new THREE.Vector4()};
const BLOW70GL=`uniform vec4 uBlow70;
vec3 blow70(vec3 n,vec3 T,float k,vec3 p){float s=length(uBlow70.xyz),t=uBlow70.w;if(s<.002)return vec3(0.);
  float a=sin(t+p.x*.55+p.z*.4+p.y*.3),c=sin(t*2.3+p.x*2.1-p.y*1.7+p.z*1.3);vec3 b=uBlow70.xyz*(1.+.30*a+.22*c)+vec3(c,.3*a,-a)*s*.16;
  b-=n*min(dot(b,n),0.);b+=n*s*(.16+.14*max(c,0.));b-=T*dot(b,T)*.55;return b*k;}
`;
const HAIR70MS={value:0};// 1 when the picture is drawn with several samples a dot: hair ends can then fade out instead of being cut
// light on hair: a strand shines along its side, not like a flat strip of paper
function lz70Strand(mt,soft){mt.alphaToCoverage=true;const ob=mt.onBeforeCompile;mt.onBeforeCompile=(sh,r)=>{ob(sh,r);sh.uniforms.uMs70=HAIR70MS;sh.uniforms.uBlow70=BLOW70;sh.vertexShader='attribute vec4 aTan;varying vec3 vT70;\n'+BLOW70GL+sh.vertexShader.replace('#include <defaultnormal_vertex>','vec3 objectTangent=aTan.xyz;\n#ifdef USE_SKINNING\nobjectTangent=vec4(skinMatrix*vec4(aTan.xyz,0.)).xyz;\n#endif\nvT70=normalMatrix*objectTangent;\n#include <defaultnormal_vertex>').replace('#include <begin_vertex>','#include <begin_vertex>\nif(aTan.w>0.)transformed+=blow70(normal,aTan.xyz,aTan.w,position);');
    sh.fragmentShader='uniform float uMs70;varying vec3 vT70;float hA70;\n'+sh.fragmentShader.replace('#include <alphatest_fragment>',`{float a=diffuseColor.a,w=max(fwidth(a),.02);hA70=clamp((a-.34)/w+.5,0.,1.);if(uMs70<.5?a<.34:hA70<.03)discard;}`)
      .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')// a lock seen from behind is lit like the hair round it
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 T=normalize(vT70),V=normalize(vViewPosition);vec3 q=V-T*dot(V,T);float l=length(q);if(l>.08)normal=normalize(mix(normal,q/l,'+(soft||0.38).toFixed(2)+'));}')
      .replace('#include <opaque_fragment>','#include <opaque_fragment>\nif(uMs70>.5)gl_FragColor.a=hA70;')}}
// Jonas (31 Dec): his hair grows with time, like the beard. Every lock knows two shapes: as it was cut, and grown out, when it falls over the skull, the ears and the neck.
// LZ70R: how far the head, neck and shoulders reach in every direction, height by height, so that long hair lies outside them.
let LZ70R=null;const LZ70RA=40;
function lz70Round(ms){LZ70R=new Float32Array(LZ70RA*50);for(const m of ms){const P=m.geometry.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i),x=P.getX(i),z=P.getZ(i)+9,ax=Math.abs(x);if(y<136||y>=185||ax>19)continue;const j=Math.floor(y-136),d=Math.hypot(x,z);if(z>3&&y>158)continue;
      const a0=(Math.atan2(x,z)/6.28318+0.5)*LZ70RA;for(const da of [-0.5,0.5]){const k=j*LZ70RA+(Math.floor(a0+da)+LZ70RA)%LZ70RA;if(d>LZ70R[k])LZ70R[k]=d}}}
  for(let t=0;t<2;t++){const o=LZ70R.slice();for(let j=1;j<49;j++)for(let a=0;a<LZ70RA;a++){const k=j*LZ70RA+a;LZ70R[k]=Math.max(o[k],(o[k]*2+o[k-LZ70RA]+o[k+LZ70RA]+o[j*LZ70RA+(a+1)%LZ70RA]+o[j*LZ70RA+(a+LZ70RA-1)%LZ70RA])/6)}}}
function lz70Hang(a,n,f,L,pts,r){const N=10,st=L/N,out=0.15+0.75*r(),kx=(r()-0.5)*0.22,kz=(r()-0.5)*0.22;let p=a.clone(),d=f.clone();pts.length=0;pts.push(p.clone());
  for(let i=1;i<=N;i++){const t=i/N;d.x+=kx*0.35;d.y-=0.55;d.z+=kz*0.35-(p.z>-9?0.10:0);d.normalize();p=p.clone().addScaledVector(d,st);const x=p.x,z=p.z+9,h=Math.hypot(x,z)||1,j=clamp(Math.floor(p.y-136),0,48),A=(Math.atan2(x,z)/6.28318+0.5)*LZ70RA-0.5,k0=Math.floor(A),fr=A-k0,R=(LZ70R[j*LZ70RA+(k0+LZ70RA)%LZ70RA]*(1-fr)+LZ70R[j*LZ70RA+(k0+1)%LZ70RA]*fr)+Math.min(1,t*3)*out*0.8+1.3*sstep(158,154,p.y);
    if(h<R){const g=Math.min(R/h,1+1.1*st/h);p.x=x*g;p.z=z*g-9}pts.push(p)}}
function lz70Cards(head,mask,o){const P=head.geometry.attributes.position,N=head.geometry.attributes.normal,I=head.geometry.index.array,r=mulberry32(o.seed),cum=[],T=[];let A=0;const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3();
  for(let k=0;k<I.length;k+=3){a.fromBufferAttribute(P,I[k]);b.fromBufferAttribute(P,I[k+1]);c.fromBufferAttribute(P,I[k+2]);const mx=(a.x+b.x+c.x)/3,my=(a.y+b.y+c.y)/3,mz=(a.z+b.z+c.z)/3;const m=mask(mx,my,mz);if(m<0.02)continue;const ar=b.clone().sub(a).cross(c.clone().sub(a)).length()/2;A+=ar;cum.push(A);T.push(k)}
  const gro=[],r2=mulberry32(o.seed+50),pB=new THREE.Vector3(),dB=new THREE.Vector3(),rB=new THREE.Vector3(),sB=new THREE.Vector3(),pts=[];
  const tan=[],pos=[],uv=[],nr=[],col=[],ix=[],src=[],root=[],S=o.seg||3;const f=new THREE.Vector3(),s=new THREE.Vector3(),q=new THREE.Vector3(),n2=new THREE.Vector3(),cc=new THREE.Color();
  for(let i=0;i<o.n;i++){const t=r()*A;let lo=0,hi=cum.length-1;while(lo<hi){const m=(lo+hi)>>1;if(cum[m]<t)lo=m+1;else hi=m}const k=T[lo];let u=r(),v=r();if(u+v>1){u=1-u;v=1-v}const w=1-u-v,i0=I[k],i1=I[k+1],i2=I[k+2];
    const mixv=(at,out)=>out.set(at.getX(i0)*w+at.getX(i1)*u+at.getX(i2)*v,at.getY(i0)*w+at.getY(i1)*u+at.getY(i2)*v,at.getZ(i0)*w+at.getZ(i1)*u+at.getZ(i2)*v);
    mixv(P,a);mixv(N,n).normalize();const mk=mask(a.x,a.y,a.z);if(r()>mk)continue;o.flow(a,n,f,r);f.addScaledVector(n,-f.dot(n)).normalize();s.crossVectors(n,f).normalize();
    const L=(o.lenf?o.lenf(a,r):o.len)*(0.7+0.6*r())*(0.6+0.4*mk),W=o.w*(0.75+0.5*r()),nt=o.neat?o.neat(a):0,tw=(r()-0.5)*0.9*(1-0.8*nt),lift=o.lift*(0.5+r()*(1-nt)+0.25*nt);const base=pos.length/3;o.col(cc,r,mk,a);
    n2.copy(n).addScaledVector(s,tw*0.6).normalize();const sd=s.clone().addScaledVector(n,tw).normalize();
    if(o.grow)lz70Hang(a,n,f,o.grow(a,r2,L),pts,r2);
    for(let j=0;j<=S;j++){const g=j/S;q.copy(a).addScaledVector(n,-0.08+lift*Math.sin(g*2.0)).addScaledVector(f,L*g);q.y-=o.sag*g*g*L*0.35;// lie outside the skull
      const wd=W*(1-0.45*g)/2;if(o.grow){const u=g*(pts.length-1),i=Math.min(pts.length-2,Math.floor(u));pB.lerpVectors(pts[i],pts[i+1],u-i);dB.subVectors(pts[i+1],pts[i]);rB.set(pB.x,0,pB.z+9);sB.crossVectors(rB,dB).normalize();if(sB.dot(sd)<0)sB.negate();const wb=W*(1.25-0.5*g)/2;for(const e of [-1,1])gro.push(pB.x+sB.x*e*wb-(q.x+sd.x*e*wd),pB.y+sB.y*e*wb-(q.y+sd.y*e*wd),pB.z+sB.z*e*wb-(q.z+sd.z*e*wd))}
      for(const e of [-1,1]){pos.push(q.x+sd.x*e*wd,q.y+sd.y*e*wd,q.z+sd.z*e*wd);uv.push(o.wisp?(mk<0.72?(e<0?0.64:1):(e<0?0:0.6)):e<0?0:1,g);tan.push(f.x,f.y-o.sag*g*0.7,f.z,o.body||o.brow?0:L*g*g);nr.push(n2.x+f.x*0.25*g+s.x*e*0.25,n2.y+f.y*0.25*g+s.y*e*0.25,n2.z+f.z*0.25*g+s.z*e*0.25);const d=0.62+0.38*g;col.push(cc.r*d,cc.g*d,cc.b*d);if(o.body){src.push(w>u&&w>v?i0:u>v?i1:i2);root.push(a.x,a.y,a.z)}}}
    for(let j=0;j<S;j++){const z0=base+j*2;ix.push(z0,z0+2,z0+1,z0+1,z0+2,z0+3)}}
  const g=new THREE.BufferGeometry(),nV=pos.length/3;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('aTan',new THREE.Float32BufferAttribute(tan,4));if(o.grow)g.setAttribute('aGro',new THREE.Float32BufferAttribute(gro,3));g.setIndex(ix);
  if(o.body){for(const a of ['skinIndex','skinWeight']){const A=head.geometry.attributes[a],B=a==='skinIndex'?new Uint16Array(nV*4):new Float32Array(nV*4);for(let i=0;i<nV;i++){const k=src[i];B[4*i]=A.getX(k);B[4*i+1]=A.getY(k);B[4*i+2]=A.getZ(k);B[4*i+3]=A.getW(k)}g.setAttribute(a,new THREE.BufferAttribute(B,4))}g.userData.rest=new Float32Array(root)}else{const hb=head.skeleton.bones.findIndex(b=>/_Head(_|$)/.test(b.name)),si=new Uint16Array(nV*4),sw=new Float32Array(nV*4);for(let i=0;i<nV;i++){si[4*i]=hb;sw[4*i]=1}g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4))}
  const mt=new THREE.MeshStandardMaterial({name:o.name,map:o.tex||(o.body?lz70CurlTex():lz70StrandTex(o.brow)),alphaTest:0.4,vertexColors:true,roughness:0.62,metalness:0,side:THREE.DoubleSide});mt.color.setRGB(1,1,1);ENV_MATS.push(mt);
  // the see-through part of the picture is black and would darken every strand seen from afar: divide it out again
  mt.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=min(diffuseColor.rgb/max(diffuseColor.a,0.08),vec3(1.));');
    if(o.body){sh.uniforms.uOpen70=LZ70OPEN;sh.vertexShader='varying vec3 vC70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvC70=position;');
      sh.fragmentShader='uniform float uOpen70;varying vec3 vC70;\n'+sh.fragmentShader.replace('#include <map_fragment>','if(uOpen70>2.5||(uOpen70>1.5&&abs(vC70.x)>(vC70.y-136.)*0.39)||(uOpen70>0.5&&uOpen70<1.5&&(vC70.y<126.5||abs(vC70.x)>(vC70.y-125.)*0.22+0.8)))discard;\n#include <map_fragment>')}
    else if(!o.tex)sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{float v=diffuseColor.r/max(diffuse.r,.001),gy=smoothstep(.25,.75,diffuseColor.g/max(diffuse.g*v,.001));diffuseColor.rgb=diffuse*v*mix(vec3(1.),vec3(1.45,1.75,2.25),gy);}`);
    if(!o.body&&!o.brow){// hair under a hat stays under it
      sh.uniforms.uHat70=HAT70CUT;sh.vertexShader='varying vec3 vH70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvH70=position;');sh.fragmentShader='uniform float uHat70;varying vec3 vH70;\n'+sh.fragmentShader.replace('#include <map_fragment>','if(uHat70>0.5&&vH70.y>(uHat70>1.5?171.4:174.7)+(vH70.z+6.6)*0.1)discard;\n#include <map_fragment>')}};mt.customProgramCacheKey=()=>o.body?'lz70chest':o.brow?'lz70brow':'lz70hair';if(o.mat)o.mat(mt);lz70Strand(mt,o.soft);
  if(o.grow){const uG=mt.userData.uGrow70={value:0},ob=mt.onBeforeCompile;mt.onBeforeCompile=(sh,r)=>{ob(sh,r);sh.uniforms.uGrow70=uG;sh.vertexShader='attribute vec3 aGro;uniform float uGrow70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=aGro*uGrow70;').replace('aTan.xyz,aTan.w,position)','aTan.xyz,aTan.w*(1.+2.2*max(uGrow70,0.)),position)')}}
  const m=new THREE.SkinnedMesh(g,mt);m.bind(head.skeleton,head.bindMatrix);m.castShadow=!o.brow;m.receiveShadow=false;m.frustumCulled=false;m.name=o.name;head.parent.add(m);return m}
const LZ70BROW=[[1.05,172.75],[2.0,173.45],[3.3,173.95],[4.6,173.75],[5.6,173.0]];
function lz70Brow(x,y,z){const ax=Math.abs(x);if(z<-1.5||y<171.5||y>176)return 0;let d=9;for(let i=0;i+1<LZ70BROW.length;i++)d=Math.min(d,segDist(ax,y,...LZ70BROW[i],...LZ70BROW[i+1])[0]);const k=1-0.72*sstep(1.7,5.5,ax);return 1-sstep(0.24*k,0.58*k,d)}
// under the dressing gown and the dress his hips are drawn a little slimmer, in white underpants, so there is no hole when the skirt flies up in a flip
const TRUNKS70=`void trunks70(inout vec3 c,vec3 r){float y=r.y,lo=82.+.12*abs(r.x);if(y<lo||y>102.)return;c=vec3(.80,.79,.75);float b=step(98.6,y);c*=mix(.95+.05*sin(atan(r.x,r.z+7.)*170.),.90+.10*sin(y*9.),b);c*=1.-.25*(smoothstep(.35,.0,abs(y-98.6))+smoothstep(.3,.0,abs(y-lo-1.1)));}
`;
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
// ribs, breastbone and collarbones as centimetres of relief, seen only when he is skin and bone
const LZ70RIBS=`uniform float uBone70;uniform float uMus70;
// what can be seen of a rib cage: four ribs on each side between the chest muscle and the arch where they end, a few faint ones on the back, the collarbones and the spine
float ribs70(vec3 p){float ax=abs(p.x),y=p.y,z=p.z+7.5;float a=atan(ax,max(z,-20.));float s=y+(1.25-abs(a-1.25))*5.2+ax*.10;float n=(s-121.5)/4.6,q=fract(n);float r=pow(.5+.5*cos((q-.5)*6.2832),1.15);
 float in1=smoothstep(.9,1.35,n)*(1.-smoothstep(4.6,5.,n))*smoothstep(-1.,4.,y-(z>0.?127.-ax*1.0:117.))*smoothstep(3.5,8.,ax+(z<0.?2.:0.))*(1.-smoothstep(14.5,17.5,ax));float pec=exp(-pow((ax-8.)/5.5,2.)-pow((y-135.)/6.,2.))*step(0.,z);
 float h=(z>0.?.30:.17)*r*in1*(1.-.9*pec);h+=.32*exp(-pow((y-(147.6+ax*.18))/.95,2.))*smoothstep(1.5,3.5,ax)*(1.-smoothstep(12.,16.,ax))*step(0.,z+2.);h-=.28*exp(-pow((y-(150.6+ax*.12))/1.3,2.)-pow((ax-7.)/3.5,2.))*step(0.,z+2.);
 h+=.16*exp(-pow(ax/1.3,2.))*smoothstep(122.,128.,y)*(1.-smoothstep(143.,147.,y))*step(0.,z);float sp=step(z,0.);h+=sp*.16*exp(-pow(ax/.9,2.))*(.5+.5*cos(y*1.7))*step(y,148.);return h;}
// trained: the straight belly muscle in its six fields, the edge of the chest, the slips along the ribs, the groove of the spine and the shoulder blades
float musc70(vec3 p){float ax=abs(p.x),y=p.y,z=p.z+7.5,f=smoothstep(0.,2.5,z),b=1.-smoothstep(-2.5,0.,z);float h=0.;
 // the straight belly muscle: soft cushions beside a shallow middle line, narrower and flat below the navel, under a layer of ordinary skin
 float w=mix(4.6,7.2,smoothstep(92.,112.,y)),u=clamp((ax-.35)/w,0.,1.),cu=pow(max(sin(pow(u,.72)*3.1416),0.),.95)*step(ax,w+.35);float yy=y+.10*ax-.5*step(0.,p.x);
 float rw=0.;for(int i=0;i<3;i++){float a0=i<1?105.4:i<2?112.2:118.6,a1=i<1?112.2:i<2?118.6:124.4,v=clamp((yy-a0)/(a1-a0),0.,1.);rw+=pow(max(sin(v*3.1416),0.),.95)*(i<1?.9:i<2?1.:.85);}
 rw+=.38*smoothstep(88.,97.,yy)*(1.-smoothstep(101.,105.8,yy));h+=f*1.15*cu*rw;h-=f*.12*exp(-pow((ax-w-.7)/1.3,2.))*smoothstep(98.,106.,y)*(1.-smoothstep(120.,125.,y));
 h-=f*.24*exp(-pow((y-(128.2-.9*sin(clamp((ax-1.)/13.,0.,1.)*3.1416)))/1.1,2.))*smoothstep(1.,3.,ax)*(1.-smoothstep(13.,15.5,ax));h-=f*.26*exp(-pow(ax/.9,2.))*smoothstep(127.,131.,y)*(1.-smoothstep(143.,147.,y));
 float q=fract((y+ax*.75-128.)/4.2);h+=.24*pow(.5+.5*cos((q-.5)*6.2832),1.3)*smoothstep(10.5,12.5,ax)*(1.-smoothstep(15.5,17.5,ax))*smoothstep(118.2,120.6,y)*(1.-smoothstep(125.,129.,y))*smoothstep(-3.,0.,z);
 h-=f*.22*exp(-pow((ax-(4.+(y-84.)*.62))/1.,2.))*smoothstep(86.,90.,y)*(1.-smoothstep(99.,102.,y));
 h+=.22*exp(-pow((y-(147.6+ax*.18))/.95,2.))*smoothstep(1.5,3.5,ax)*(1.-smoothstep(12.,16.,ax))*step(0.,z+2.);
 h-=b*.45*exp(-pow(ax/1.2,2.))*smoothstep(86.,92.,y)*(1.-smoothstep(146.,150.,y));h+=b*.28*exp(-pow((ax-3.6)/1.9,2.))*smoothstep(90.,96.,y)*(1.-smoothstep(118.,126.,y));
 h-=b*.26*exp(-pow((ax-(6.2+(146.-y)*.22))/1.,2.))*smoothstep(127.,131.,y)*(1.-smoothstep(143.,147.,y));return h;}
`;
function lz70Build(gl){const by={};gl.scene.traverse(o=>{if(o.isSkinnedMesh&&o.geometry.attributes.position)(by[o.material.name]=by[o.material.name]||[]).push(o)});LZ70.skin=[];LZ70.late=[];{const W=weight70();if(W.w<-1)LZ70.need[2]=1;if(W.m>0.12)LZ70.need[3]=1}
  const one=n=>(by[n]||[])[0],head=one('Std_Skin_Head'),body=one('Std_Skin_Body'),arm=one('Std_Skin_Arm'),leg=one('Std_Skin_Leg');if(!head||!body||!arm||!leg)return;
  const move=m=>{const P=m.geometry.attributes.position,out=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){const q=lz70Sculpt(P.getX(i),P.getY(i),P.getZ(i));out.set(q,3*i)}m.geometry.setAttribute('position',new THREE.BufferAttribute(out,3))};
  const skin=[head,body,arm,leg],rest0=skin.map(m=>lz70Arr(m.geometry.attributes.position));skin.forEach(move);
  // normals follow the new shape; the split points of the skin pieces are matched where they lay before, so the seams stay smooth
  const NN=lz70Normals(skin.map((m,i)=>({pos:m.geometry.attributes.position.array,key0:rest0[i],n:rest0[i].length/3,index:m.geometry.index.array})));skin.forEach((m,i)=>m.geometry.setAttribute('normal',new THREE.BufferAttribute(NN[i],3)));
  lz70Morph(skin);try{LZ70.mend=lz70MendRobe(by.belt||[])}catch(e){console.error('mend70',e)}const robe=(by.belt||[]).concat(by.Std_Nails||[]);robe.forEach(move);lz70Morph(robe,null,lz70Drape);
  const T={Std_Skin_Head:'head',Std_Skin_Body:'body',Std_Skin_Arm:'arm',Std_Skin_Leg:'leg'};for(const m of skin){const n=T[m.material.name],mt=m.material;mt.map=lz70Tex(n,true);mt.side=THREE.FrontSide;/* the inside of the skin shone through as thin pale lines */if(n==='head'){mt.bumpMap=null;mt.normalMap=lz70Tex('head_n')}else{mt.bumpMap=lz70Tex(n+'_b');mt.bumpScale=1.0}mt.roughness=0.58;mt.needsUpdate=true}
  {const mt=leg.material,U=LZ70.leg={uSock70:{value:0},uTrou70:{value:0}};mt.onBeforeCompile=sh=>{sh.uniforms.uSock70=U.uSock70;sh.uniforms.uTrou70=U.uTrou70;sh.uniforms.uBoo70=BOOT70;
    sh.vertexShader='uniform float uSock70;uniform float uTrou70;varying vec3 vL70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL70=position;if(uTrou70>1.5)transformed-=normal*1.5*smoothstep(58.,82.,position.y);if(uSock70>0.5)transformed+=normal*(uTrou70>0.5&&uTrou70<1.5?0.:0.45)*(1.-smoothstep(29.6,30.4,position.y));\nif(uSock70>1.5&&position.y<28.){vec2 c=vec2(sign(position.x)*7.25,-7.3),d=(transformed.xz-c)/vec2(2.8,4.1);float l=length(d),w=1.-smoothstep(24.,28.,position.y);if(l>1.)transformed.xz=mix(transformed.xz,c+d/l*vec2(2.8,4.1),w);}');
    sh.fragmentShader=TRUNKS70+'uniform float uSock70;uniform float uTrou70;uniform float uBoo70;varying vec3 vL70;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(uTrou70>0.5&&uTrou70<1.5&&vL70.y>28.&&vL70.y<92.)discard;\nif(uTrou70>1.5)trunks70(diffuseColor.rgb,vL70);\nif(uBoo70>0.&&vL70.y<uBoo70)discard;\nif(uSock70>0.5&&vL70.y<30.){float a=atan(vL70.x-sign(vL70.x)*8.6,vL70.z+9.);float rib=0.88+0.12*sin(a*46.);vec3 sk=uSock70>1.5?vec3(0.012,0.012,0.016):vec3(0.8,0.79,0.76);if(uSock70<1.5&&(abs(vL70.y-28.3)<0.45||abs(vL70.y-26.6)<0.45))sk=vec3(0.02,0.07,0.34);diffuseColor.rgb=sk*rib;}')};mt.customProgramCacheKey=()=>'lz70leg'}
  // skin that long sleeves cover is not drawn, so a sharply bent elbow cannot come out through the cloth
  {const mt=arm.material,U=LZ70.arm={uSlv70:{value:0}};mt.onBeforeCompile=sh=>{sh.uniforms.uSlv70=U.uSlv70;sh.vertexShader='varying float vA70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA70=abs(position.x);');
    sh.fragmentShader='uniform float uSlv70;varying float vA70;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(uSlv70>0.5&&vA70<53.)discard;')};mt.customProgramCacheKey=()=>'lz70arm'}
  // the same for the trunk: a covered back or belly cannot come through the clothes when he bends
  {const mt=body.material,U=LZ70.body={uBod70:{value:0}};mt.onBeforeCompile=sh=>{sh.uniforms.uBod70=U.uBod70;sh.uniforms.uBone70=LZ70BONE;sh.uniforms.uMus70=LZ70MUS;sh.vertexShader='uniform float uBod70;varying vec3 vB70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB70=position;if(uBod70>1.9&&(uBod70<2.1||uBod70>2.9))transformed-=normal*1.5*(1.-smoothstep(106.,112.,position.y));');
    sh.fragmentShader=TRUNKS70+LZ70RIBS+'uniform float uBod70;varying vec3 vB70;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(uBone70+uMus70>.01){float h=0.;if(uBone70>.01)h+=ribs70(vB70)*uBone70;if(uMus70>.01)h+=musc70(vB70)*uMus70;vec3 sx=dFdx(-vViewPosition)*100.,sy=dFdy(-vViewPosition)*100.;vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(abs(dt)*normal-gr);}').replace('#include <map_fragment>','#include <map_fragment>\nif(uMus70>.01)diffuseColor.rgb*=1.+uMus70*.45*clamp(musc70(vB70),-.5,0.);\nif(uBod70>0.5){float bx=abs(vB70.x),by=vB70.y;bool nk=length(vec2(vB70.x,vB70.z+10.3))<8.5&&by>148.;bool op=vB70.z>-9.&&(uBod70<1.4?by>132.&&bx<(by-136.)*.4+3.:uBod70>1.9&&uBod70<2.1?by>122.&&bx<(by-125.)*.22+2.5:false);bool sk=uBod70>1.9&&(uBod70<2.1||uBod70>2.9)&&by<110.;if(sk)trunks70(diffuseColor.rgb,vB70);else if(uBod70>2.5?by<(uBod70>2.9?123.:99.):!nk&&!op)discard;}')};mt.customProgramCacheKey=()=>'lz70body'}
  if(one('Slippers_Socks')){one('Slippers_Socks').material.map=lz70Tex('slip',true)}
  for(const m of by.Std_Nails||[]){const g=m.geometry,P=g.attributes.position,I=g.index&&g.index.array;if(I){const o=[];for(let k=0;k<I.length;k+=3)if(P.getY(I[k])>60)o.push(I[k],I[k+1],I[k+2]);g.setIndex(o)}}// toenails came out through the shoes
  if(one('Std_Nails'))one('Std_Nails').material.color.setRGB(1.12,0.98,0.94);
  // old hair, eyebrows and lashes go
  for(const n in by)if(/Old_Long|Bald/.test(n))for(const o of by[n])o.parent.remove(o);
  // brown going grey: every strand has its own share of grey
  const brown=(c,r,mk,gr=0.12)=>{const k=r();c.setRGB(0.36+0.15*k,0.27+0.11*k,0.19+0.09*k);const g=r()<gr?0.45+0.55*r():0.16*r(),l=0.75+0.5*r();c.r+=(0.68*l-c.r)*g;c.g+=(0.70*l-c.g)*g;c.b+=(0.70*l-c.b)*g};
  // greyest at the temples and in the sideburns
  const salt=(c,r,mk,p)=>brown(c,r,mk,p?0.10+0.28*sstep(-9,-5,p.z):0.12);
  const flow=(p,n,f,r)=>{const back=sstep(-9,-14,p.z);f.set((r()-0.5)*0.22+0.10*Math.sin(p.y*1.1+p.z*0.7),-0.70-0.40*back+(r()-0.5)*0.22,-0.85*(1-back)+(r()-0.5)*0.2);if(p.z>-5.9&&p.y<173)f.set((r()-0.5)*0.2,-1,-0.25)};
  // short at the edges, where the hair thins out, longer over the back of the head
  const lenf=(p,r)=>{const m=lz70HairMask(p.x,p.y,p.z),top=sstep(178.5,173.5,p.y),burn=p.z>-6.1?1:0;return burn?0.8+0.5*r():(1.2+2.1*sstep(-6.5,-11,p.z))*(0.55+0.45*top)*(0.6+0.4*m)*(p.y<168?0.62:1)};
  // only the hair he wears is made; the other cut is made the first time he asks for it
  const cut={long:()=>lz70Cards(head,lz70HairMask,{name:'Bald70_long',wisp:true,seed:1,n:8200,len:3,lenf,w:0.46,lift:0.26,sag:0.45,seg:4,flow,col:salt,grow:(p,r,L)=>{const burn=p.z>-6.1;return Math.max(L,burn?2.2+1.2*r():Math.min(L+11,(p.y-153.5)*1.12)*(0.72+0.33*Math.sqrt(r())))}}),short:()=>lz70Cards(head,lz70HairMask,{name:'Bald70_short',wisp:true,seed:2,n:4200,len:1.0,w:0.5,lift:0.14,sag:0.1,seg:2,flow,col:salt,grow:(p,r,L)=>L*(p.z>-6.1?1.5:2.0+1.2*sstep(-6.5,-11,p.z))})};
  lz70Round([head,body]);
  const brow=lz70Cards(head,lz70Brow,{name:'Brow70_Head',seed:3,n:900,len:1.05,lenf:(p,r)=>1.1-0.62*sstep(1.8,5.4,Math.abs(p.x)),w:0.34,lift:0.22,sag:0.15,seg:2,brow:true,flow:(p,n,f,r)=>{const sg=p.x<0?-1:1,k=sstep(1,2.4,Math.abs(p.x));f.set(sg*(0.35+0.65*k),0.9*(1-k)+0.25-0.75*sstep(3.2,5.2,Math.abs(p.x))+(r()-0.5)*0.4*(1-0.6*sstep(2.5,5,Math.abs(p.x))),0)},col:(c,r)=>{brown(c,r,1,0.12);c.r*=1.75;c.g*=1.55;c.b*=1.35}});
  // chest hair: short curls that lie over the skin, seen when he is bare-chested and in the opening of the gown and the shirt
  const chest=lz70Cards(body,lz70ChestMask,{name:'Chest70',seed:5,n:6500,len:2.3,w:1.15,lift:0.3,sag:0.2,seg:3,body:true,flow:(p,n,f,r)=>{f.set((p.x>0?-0.5:0.5)+(r()-0.5)*2.2,-0.55+(r()-0.5)*1.9,0)},col:(c,r)=>{brown(c,r);if(r()<0.07)c.setRGB(0.52,0.50,0.47);c.multiplyScalar(2.3)}});chest.castShadow=false;lz70Morph([chest],[chest.geometry.userData.rest]);LZ70.chest=chest;
  LZ70.hair={long:null,short:null,cut};LZ70.brow=brow;
  // the hair's colour on the scalp under it (and as shadow when it is cropped or shaved)
  const P=head.geometry.attributes.position,ah=new Float32Array(P.count);for(let i=0;i<P.count;i++)ah[i]=Math.max(lz70HairMask(P.getX(i),P.getY(i),P.getZ(i)),0.75*lz70Brow(P.getX(i),P.getY(i),P.getZ(i)));head.geometry.setAttribute('aHair70',new THREE.BufferAttribute(ah,1));
  const mt=head.material,U=LZ70.U={uHair70:{value:new THREE.Color(0.2,0.125,0.065)},uHairK70:{value:0.85}};mt.onBeforeCompile=sh=>{sh.uniforms.uHair70=U.uHair70;sh.uniforms.uHairK70=U.uHairK70;sh.vertexShader='attribute float aHair70;varying float vHair70;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHair70=aHair70;');sh.fragmentShader='varying float vHair70;uniform vec3 uHair70;uniform float uHairK70;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,uHair70,vHair70*uHairK70);')};mt.customProgramCacheKey=()=>'lz70h'}
{const _mk=makeArchie;makeArchie=function(gl){try{lz70Build(gl)}catch(e){console.error('lazy70',e)}const a=_mk(gl);
  // the bare chest in the neck opening stays level with the neck when the gown is on
  for(const m of a.userData.tk44m||[]){const t=m.geometry.userData.tk44;if(!t||m.material.name!=='Std_Skin_Body')continue;for(let i=0;i<t.p0.length;i+=3){const k=sstep(136,142,t.p0[i+1])*(1-sstep(7,10.5,Math.abs(t.p0[i])))*sstep(-12,-7,t.p0[i+2]);for(let c=0;c<3;c++)t.p1[i+c]+=(t.p0[i+c]-t.p1[i+c])*k}t.on=!t.on;tuck44(a,!t.on)}
  if(LZ70.hair){const h=a.userData.hair;h.long=[];h.bald=[];LZ70.brow.castShadow=LZ70.brow.receiveShadow=false}return a}}
// how long his hair is now, in cm: what was left at the last visit to the hairdresser and 3 mm a day since then, the same as the beard
const HAIR70L={shaved:0,short:1,long:3};
function lz70HairLen(){const L=S.look,now=gameMin56();let G=L.hairG;if(!G||G.s!==L.hair)G=L.hairG={s:L.hair,t0:now};return Math.min(14,(HAIR70L[L.hair]??3)+Math.max(0,now-G.t0)/1440*0.3)}
function lz70HairNow(){const H=LZ70.hair;if(!H)return;const L=S.look,c=LZ70COL[L.hairCol]||LZ70COL.natural,l=lz70HairLen(),w=L.hair==='afro'?null:l<0.4?null:l<3?'short':'long';
  if(w&&!H[w]){const m=H[w]=H.cut[w]();if(!LZ70.brow.layers.test(m.layers))m.layers.mask=LZ70.brow.layers.mask;m.material.color.setRGB(...c);if(typeof FPE45!=='undefined')FPE45.heads=null}
  for(const k in H.cut)if(H[k])H[k].visible=k===w;if(w)H[w].material.userData.uGrow70.value=w==='short'?(l<1?(l-1)*0.45:(l-1)/2):(l-3)/11;
  LZ70.U.uHairK70.value=L.hair==='afro'?0.72:0.22+0.5*sstep(0,0.6,l)}
// colour needs some hair to sit on: a shaved head gets short hair first
function lz70Dye(){if(S.look.hair==='shaved'&&lz70HairLen()<0.8)S.look.hair='short'}
function lz70HairDesc(l){return l<0.3?tr('renrakat','shaved off'):l<1.8?tr('kort','short'):l<4.5?tr('lagom långt','collar length'):l<8.5?tr('långt','long'):tr('riktigt långt och ovårdat','very long and unkempt')}
{let t=0;const _uk=updateKarl;updateKarl=function(dt){_uk(dt);if((t+=dt)>1.5){t=0;try{if(LZ70.hair&&S.look.hair!=='afro')lz70HairNow()}catch(e){if(!LZ70.err)console.error('hair70',e);LZ70.err++}}}}
const LZ70COL={natural:[0.52,0.46,0.41],blond:[2.6,2.6,2.0],black:[0.13,0.16,0.24],red:[2.0,0.75,0.35],brown:[0.7,0.6,0.55],silver:[1.9,2.8,4.6]};
{const _al=applyLook;applyLook=function(){_al();if(!LZ70.hair)return;const L=S.look,H=LZ70.hair,c=LZ70COL[L.hairCol]||LZ70COL.natural;lz70HairNow();{const o=CL70.on||L.outfit;LZ70OPEN.value=o==='swim'?0:o==='robe'?1:o==='disco'?2:3}for(const m of [H.long,H.short,LZ70.brow,LZ70.chest])if(m)m.material.color.setRGB(...c);
  LZ70.U.uHair70.value.setRGB(0.19*c[0],0.145*c[1],0.105*c[2]);}}
// clothes made from his skin get the same two shapes
{const _bo=buildOutfit;buildOutfit=function(k){const g=_bo(k);if(g)try{{const M=g.children.filter(m=>m.isSkinnedMesh);M.forEach(lz70Chest);lz70Morph(M,M.map(m=>m.geometry.attributes.aRest?lz70Arr(m.geometry.attributes.aRest):null),(x,y,z,m)=>{const pt=m.geometry.attributes.aPart.getX(0);return (k==='dress'&&pt===3||k==='suit'&&pt===0?lz70Drape:lz70Fat)(x,y,z)})}}catch(e){console.error('lazy70 outfit',e)}return g}}
// v: 1 fat, 0 his everyday self, -1 thin, -2 skin and bone
function lz70Apply(v){const f=Math.max(0,v),g=clamp(-v-1,0,1),t=clamp(-v,0,1)-g;const mu=LZ70.m*(1-0.45*f-0.5*t-g);if(g>0)lz70Need(2);if(mu>0)lz70Need(3);LZ70BONE.value=g;LZ70MUS.value=mu*(1-0.8*f);for(const m of LZ70.skin){const I=m.morphTargetInfluences;if(I){const Q=m.userData.mi70;I[0]=f;I[1]=t;if(Q[2])I[Q[2]]=g;if(Q[3])I[Q[3]]=mu}}}
const LZ70BONE={value:0},LZ70MUS={value:0};
// the air that meets his head: the weather's wind in gusts, less his own speed. The hair answers like a soft spring, so it swings on when he stops or turns.
const AIR70={b:new THREE.Vector3(),v:new THREE.Vector3(),p:new THREE.Vector3(),q:new THREE.Vector3(),a:new THREE.Vector3(),m:new THREE.Matrix4(),on:false,force:null};
function lz70Air(dt){const H=LZ70.brow;if(!H||!(dt>0))return;const A=AIR70,sk=H.skeleton;if(A.i===undefined||A.sk!==sk){A.sk=sk;A.i=sk.bones.findIndex(b=>/_Head(_|$)/.test(b.name));A.on=false}
  A.m.copy(sk.bones[A.i].matrixWorld).multiply(sk.boneInverses[A.i]).multiply(H.bindMatrix);A.q.set(0,176,-11).applyMatrix4(A.m);const h=Math.min(dt,0.05);
  if(!A.on||A.q.distanceTo(A.p)>4){A.p.copy(A.q);A.b.set(0,0,0);A.v.set(0,0,0);A.on=true}
  const w=WX50.wind,t=TREE_UNI.uTime.value,g=(0.5+0.5*Math.sin(P.x*0.21+P.y*0.13-t*1.15))*(0.55+0.45*Math.sin(t*0.43));const shut=P.veh&&(P.veh.type==='car'||P.veh.type==='heli')||P.mode==='swim'||P.mode==='inside';
  if(shut)A.a.set(0,0,0);else{const s=0.5+g*(1.6+8*w)+3*w;A.a.set(0.86*s,0,0.5*s).addScaledVector(A.q,-1/dt).addScaledVector(A.p,1/dt)}if(A.force)A.a.copy(A.force);A.p.copy(A.q);
  const l=A.a.length();A.a.multiplyScalar(1.05/(l+8));for(let i=0;i<2;i++){const d=h/2;A.v.addScaledVector(A.a,190*d).addScaledVector(A.b,-190*d).multiplyScalar(Math.exp(-9*d));A.b.addScaledVector(A.v,d)}
  A.b.clampLength(0,1.1);const k=A.b.length();A.q2=(A.q2||0)+dt*(2+l*0.9<16?2+l*0.9:16);BLOW70.value.w=A.q2%6283.1853;if(k<1e-4){BLOW70.value.x=BLOW70.value.y=BLOW70.value.z=0;return}
  A.a.copy(A.b).transformDirection(A.m.invert()).multiplyScalar(k);BLOW70.value.x=A.a.x;BLOW70.value.y=A.a.y;BLOW70.value.z=A.a.z}
{const _k=updateKarl;updateKarl=function(dt){_k(dt);HAIR70MS.value=typeof postRT!=='undefined'&&postRT&&postRT.samples&&!window.KSS?1:0;try{lz70Apply(LZ70.v);lz70Air(dt)}catch(e){if(!LZ70.err++)console.error('lazy70',e)}}}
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
  const r2=clamp((spd-4.6)/4,0,1),j=sstep(1.8,3.8,spd),amp=clamp(spd/1.1,0,1),s=Math.sin(ph),c=Math.cos(ph),D=stride70(spd),H=J.A+J.B,mix=(a,b,t)=>a+(b-a)*t;
  const reach=Math.asin(clamp(D/4/H,0,0.6))*1.02;let need=0;
  // running: the hips move in one soft wave per step, lowest over the foot that carries him, and while a foot is down it stays on one spot of the ground
  const qa=-0.42+0.12*r2,qb=0.92-0.3*r2,run=q=>-0.066+0.055*Math.pow(Math.sin(q-0.12),2),rb=run(ph);
  for(let i=0;i<2;i++){const sg=i?-1:1,si=s*sg,ci=c*sg,l=L[i],st=ci<0,p=(si+1)/2;
    const wH=si*reach+0.05*Math.max(0,ci);const wK=st?-(0.06+0.2*Math.exp(-Math.pow((si-0.55)/0.35,2))+0.31*sstep(-0.62,-1,si)):Math.max(-1.2,-(0.37*(1-sstep(0,0.55,p))+1.08*Math.exp(-Math.pow((p-0.36)/0.26,2))*sstep(0,0.12,p)+0.06));
    const jH=si*(0.6+0.18*r2)+0.12+0.1*Math.max(0,ci),jK=st?-(0.27+0.2*(1-si*si)):-(0.27+(1.05+0.8*r2)*Math.pow(Math.max(0,Math.sin(Math.PI*p)),1.2));
    const h=mix(wH,jH,j)*amp,n=mix(wK,jK,j)*amp;l.hip.rotation.z=h;l.knee.rotation.z=n;
    // how the sole is tilted against the ground (toes up is positive): walking lands on the heel, running more on the whole foot
    const hs=mix(0.3,0.1,j);let pt=st?hs*sstep(0.72,1,si)-0.62*sstep(-0.35,-1,si):-0.62*(1-sstep(-1,-0.1,si))+hs*sstep(0.2,1,si);pt-=j*(st?0:0.5*Math.sin(Math.PI*clamp(p*1.3,0,1)));pt*=amp;let h2=h,n2=n;
    if(j>0){let q=((ph+(i?Math.PI:0)-Math.PI)%TAU+TAU)%TAU;if(q>Math.PI)q-=TAU;const w=j*sstep(qa-0.55,qa,q)*(1-sstep(qb,qb+0.6,q));
      if(w>0){const t=-0.8*sstep(0.05,qb+0.25,q)+0.08*(1-sstep(qa-0.1,qa+0.2,q)),qc=q<qa?qa+(q-qa)*0.25:q>qb?qb+(q-qb)*0.5:q,bx=0.16-qc*D/TAU,by=0.041+0.25*Math.max(0,qa-q)+0.12*Math.max(0,q-qb),ct=Math.cos(t),st=Math.sin(t),x=bx-(0.145*ct+0.041*st),y=by-(0.145*st-0.041*ct)-0.943-rb;
        const d=Math.min(Math.hypot(x,y),H-0.004),k=Math.PI-Math.acos(clamp((J.A*J.A+J.B*J.B-d*d)/(2*J.A*J.B),-1,1)),a=Math.atan2(x,-y)+Math.asin(clamp(J.B*Math.sin(k)/d,-1,1));
        h2=mix(h,a,w);n2=mix(n,-k,w);pt=mix(pt,t,w);l.hip.rotation.z=h2;l.knee.rotation.z=n2}}
    G.ank[i]=clamp(pt-(h2+n2),-0.85,0.55);const tilt=h2+n2+G.ank[i];G.toe[i]=st||si<-0.6?clamp(-tilt*0.85,0,0.55):0;
    // how high the hip must be for this foot to stand on the ground
    const lift=tilt<0?0.135*Math.sin(-tilt):0.055*Math.sin(tilt);const y=J.A*Math.cos(h)+J.B*Math.cos(h+n)+lift;if(st||si>0.9||si<-0.9)need=Math.max(need,y)}
  bob=mix(need-H,rb,j);
  G.yaw=-0.11*s*amp*(1+0.5*r2);G.roll=0.045*c*amp*(1-r2*0.4);G.bend=-(0.03+0.05*j+0.05*r2)*amp;u.torso.rotation.z=-(0.04+0.07*j+0.12*r2)*amp;
  // arms swing from the shoulder: loose when walking, elbows bent when running, always opposite the legs
  for(let i=0;i<2;i++){const sw=-(i?-1:1)*s,o=i?1:-1,R=A[i].sh.rotation;R.z=mix(sw*0.36+0.03,sw*(0.42+0.12*r2)+0.02,j)*amp;R.x=-o*(0.08+0.22*fat);R.y=-o*0.3*j;A[i].el.rotation.z=mix(0.2+0.14*(1+sw),1.0+0.25*r2+0.18*sw,j)*amp+0.1*(1-amp)}
  u.head.rotation.z=(0.03+0.12*j)*amp-0.05;return bob}}

// ================= on a bicycle (Jonas: he sat weirdly): on the saddle, with his feet on pedals that turn =================
// Each leg is solved from the hip joint to its pedal. He pedals while he drives and coasts, cranks still, when he lets go or is in the air.
const PD70={a:0.6,w:0,v:null,seat:[-0.215,1.1]};
function pedal70(dt){const v=P.veh,M=v&&v.mesh,B=M&&M.userData.bike70,u=karl.userData,J=u.archie&&u.archie.j70;if(!B||!J)return;
  if(PD70.v!==v){park70();PD70.v=v;B.make();B.parked.visible=false;B.crank.visible=B.fold.visible=true}
  const sp=P.spd||0,go=(keys.up||keys.down&&sp<0)&&!VP29.air,want=go?clamp(sp/0.95,-3,8.2):0;PD70.w+=(want-PD70.w)*Math.min(1,dt*5);PD70.a=(PD70.a+PD70.w*dt)%TAU;
  B.crank.rotation.z=-PD70.a;for(const q of B.ped)q.rotation.z=PD70.a;
  const G=u.g70,L=u.legs,h0=[-0.052,0.943],[sx,sy]=PD70.seat,fat=Math.max(0,LZ70.v),run=clamp(sp/9,0,1);G.on=true;G.yaw=0;G.roll=0.018*Math.sin(PD70.a)*Math.min(1,Math.abs(PD70.w)/3);G.bend=-0.1-0.05*run;
  const c=Math.cos(P.a),s=Math.sin(P.a),dx=sx-h0[0];karl.position.x+=c*dx;karl.position.z+=s*dx;karl.position.y=P.h+sy-h0[1];
  for(let i=0;i<2;i++){const an=-PD70.a+(i?0:Math.PI),up=Math.sin(an),t=-0.24+0.13*up;// t: the tilt of the foot, toes lowest at the bottom of the stroke
    const px=B.bb[0]+Math.cos(an)*B.cr-0.012,py=B.bb[1]+up*B.cr+0.065,ct=Math.cos(t),st=Math.sin(t),ax=px-(0.145*ct+0.041*st),ay=py-(0.145*st-0.041*ct);
    const x=ax-sx,y=ay-sy,d=Math.min(Math.hypot(x,y),J.A+J.B-0.003),k=Math.PI-Math.acos(clamp((J.A*J.A+J.B*J.B-d*d)/(2*J.A*J.B),-1,1)),h=Math.atan2(x,-y)+Math.asin(clamp(J.B*Math.sin(k)/d,-1,1));
    L[i].hip.rotation.z=h;L[i].hip.rotation.x=(i?-1:1)*(0.02+0.03*fat);L[i].knee.rotation.z=-k;G.ank[i]=clamp(t-(h-k),-0.8,0.6);G.toe[i]=0.1}
  u.torso.rotation.z=-0.1-0.12*run;u.head.rotation.z=0.12+0.14*run}
function park70(){const o=PD70.v,B=o&&o.mesh&&o.mesh.userData.bike70;PD70.v=null;PD70.w=0;if(B&&B.crank){B.parked.visible=true;B.crank.visible=B.fold.visible=false}}
{const _uk=updateKarl;updateKarl=function(dt){_uk(dt);if(PD70.v&&(P.veh!==PD70.v||P.mode!=='bike'))park70()}}

// ================= eating and weight (Jonas): too much within ten minutes of play makes him fatter, no food makes him thinner =================
// S.lz70 = {w: weight -1 thin … 0 normal … 1 fat, g: where the weight is heading, t: seconds played, last: when he last ate, log: [[t, portion], …]}
const LZ70W={win:600,much:7,say:0};
S.lz70={w:0,g:0,t:0,last:0,log:[]};
function weight70(){const W=S.lz70;return W&&isFinite(W.w)&&Array.isArray(W.log)?W:S.lz70={w:0,g:0,t:0,last:0,log:[]}}
function load70(){const W=weight70();W.log=W.log.filter(e=>W.t-e[0]<LZ70W.win);return W.log.reduce((a,e)=>a+e[1],0)}
// n = portions: a bite 1, a sip 0.5, a restaurant meal 4
function food70(n){const W=weight70();W.log.push([W.t,n]);W.last=W.t;const L=load70();if(W.g<0)W.g=Math.min(0,W.g+(W.g<-1?0.1:0.06)*n);else if(L>LZ70W.much){W.g=Math.min(1,W.g+0.05*Math.min(n,L-LZ70W.much));if(W.t-LZ70W.say>90||LZ70W.say>W.t||!LZ70W.say){LZ70W.say=W.t||1;toast(tr('Mätt','Stuffed'),tr('Du har ätit och druckit mycket på kort stund. Det börjar synas på magen.','You have been eating and drinking a lot in a short time. It is starting to show on your belly.'),'#e0a860')}}}
function weightTick70(dt){const W=weight70();W.t+=dt;const h=W.t-W.last;if(h>LZ70W.win){W.g=Math.max(-2,W.g-dt/900);if(!W.hungry){W.hungry=1;toast(tr('Hungrig','Hungry'),tr('Du har inte ätit på länge. Du börjar magra.','You have not eaten for a long time. You are getting thinner.'),'#e0a860')}}else W.hungry=0;
  const d=W.g-W.w;W.w+=clamp(d,-dt/45,dt/45);LZ70.v=W.w;
  // training: half an hour of jogging, or a quarter of an hour of sprinting or swimming, makes him muscular. Without training it goes away again in an hour and a half, faster if he starves.
  const m0=W.m=isFinite(W.m)?clamp(W.m,0,1):0,sp=Math.abs(P.spd||0),run=P.mode==='foot'&&!P.veh?(sp>6?2:sp>3?1:0):P.mode==='swim'&&sp>0.5?2:0;W.m=clamp(m0+(run?run*dt/1800:-dt/5400)-(W.g<-1?dt/900:0),0,1);LZ70.m=sstep(0.12,1,W.m);
  const lv=W.m>=0.98?2:W.m>=0.4?1:0;if(lv>(W.ml||0))toast(tr(lv>1?'Muskulös':'Starkare',lv>1?'Muscular':'Stronger'),tr(lv>1?'All löpning och simning har gett resultat.':'Du springer och simmar mycket. Musklerna börjar synas.',lv>1?'All that running and swimming has paid off.':'You run and swim a lot. Your muscles are starting to show.'),'#7ec07a');if(lv>(W.ml||0)||W.m<0.3)W.ml=lv}
{const _u=update;update=function(dt){_u(dt);if(S.playing&&!menuOpen)try{weightTick70(Math.min(0.25,dt))}catch(e){}}}
{const _uc=updateConsume;updateConsume=function(dt){const k=HELD.kind,l0=HELD.left;LZ70W.held=true;try{_uc(dt)}finally{LZ70W.held=false}if(k&&HELD.left<l0){const I=ITEMS[k]||{};if(!I.smoke&&(I.eat||I.drink))food70(I.eat?1:I.alc?0.6:0.5)}}}
{const _da=drinkAlc;drinkAlc=function(u){_da(u);if(!LZ70W.held)food70(1)}}
{const _eb=eatBerries;eatBerries=function(){food70(0.3);return _eb.apply(this,arguments)}}
// meals eaten at the table never pass through his hands: they are recognised by the menu line that was chosen and paid for
const LZ70MEAL=/\bät |have |eat |lunch|pizza|capricciosa|toast|pannbiff|smörgås|sandwich|kebab|hamburgare|burger|buff|frukost|breakfast|middag|dinner|soppa|soup|grillad|grilled|strömming|köttbullar|meatball|fika|choklad|chocolate|tryffl|truffle|vårrull|spring roll|biff|beef|kyckling|chicken|glass|ice cream|våffl|waffle|bulle|\bbun|öl\b|beer|korv|sausage|hot dog|sill |herring|tårta|cake|mazarin|saft|juice|wienerbr|pastry|rätter|dishes|räk|shrimp|prawn|popcorn|kaffe|coffee|snaps|\bvin\b|wine|\bdrink/i;
{const _om=openMenu;openMenu=function(cfg){try{if(cfg&&cfg.opts)for(const o of cfg.opts){if(!o||!o.f||o.f70||!/\d+ kr/.test(o.t||'')||!LZ70MEAL.test(o.t)||/grillkol|charcoal|klubba|club and ball|bensin|petrol/i.test(o.t))continue;o.f70=1;const f=o.f;o.f=function(){const m=S.money,n=weight70().log.length,r=f.apply(this,arguments);if(S.money<m&&weight70().log.length===n){const I=HELD.kind&&ITEMS[HELD.kind];food70(I&&(I.eat||I.drink)&&HELD.left===(I.eat||I.drink)?1:4)}return r}}}catch(e){}return _om.apply(this,arguments)}}

// the socks go with the shoes, and the foot inside a closed shoe is not drawn
{const _uk=updateKarl;updateKarl=function(dt){_uk(dt);try{const sh=CL70.sh||'slippers',of=CL70.on||'';if(LZ70.leg)LZ70.leg.uSock70.value=sh==='sneakers'?1:sh==='leather'?2:0;const lng=LONG65.test(of)&&GAR.cache[of]?1:0;BOOT70.value=sh==='boots'?51:0;if(LZ70.leg)LZ70.leg.uTrou70.value=lng||(/^(robe|dress)$/.test(of)&&GAR.cache[of]?2:0);if(LZ70.arm)LZ70.arm.uSlv70.value=lng||(of==='robe'&&GAR.cache.robe?1:0);if(FOOT56.y0!=null)FOOT56.u.uCut56.value=FOOT56.y0+(sh==='leather'?3.4:8)}catch(e){}}}
// his skull is longer than the hats were made for
{const _ph=placeHat;placeHat=function(){_ph();const m=HATW.m;if(m&&m.visible)m.scale.x*=1.1}}
// on a Vespa the feet stand on the floorboard behind the legshield, not through it
{const _pk=poseKarl;poseKarl=function(k,mode,ph,spd){const b=_pk(k,mode,ph,spd);if(k===karl&&P.mode==='moped'&&P.veh&&/^Vespa/.test(P.veh.model||''))for(const l of k.userData.legs){l.knee.rotation.z-=0.62;l.hip.rotation.z+=0.13}return b}}
// he leans his head back a little to drink and to take a bite, so the bottle meets his mouth and not his nose
{const _pk=poseKarl;let t70=0;poseKarl=function(k,mode,ph,spd){const b=_pk(k,mode,ph,spd);if(k===karl){const on=HELD.kind&&HELD.act>0&&(ITEMS[HELD.kind]||{}).smoke==null?1:0;t70+=(on-t70)*0.18;k.userData.head.rotation.z+=0.24*t70}return b}}
// ---- beards: strands that grow out of his own face, root by root, instead of a painted shape with a hard edge ----
// where hair can grow (centimetres on his head: mouth at y 164.3, chin at 160.8, jaw corner about z -5) and where each style from the hairdresser keeps it
function lz70BeardZones(x,y,z){const ax=Math.abs(x),e=(a,b,v)=>sstep(a,b,v);const lip=Math.hypot(ax/3.0,(y-164.25+0.06*ax)/0.92),free=e(0.95,1.12,lip);
  const mou=free*e(3.75,2.9,ax)*e(164.0,164.8,y)*e(166.95-0.33*ax,166.3-0.33*ax,y)*e(-3,-1.6,z);
  const low=158.3+0.55*Math.max(0,-1.5-z),line=165.5+0.46*Math.max(0,1.6-z),area=free*e(low-0.5,low+0.7,y)*e(line+0.6,line-0.7,y)*e(-8.3,-7.3,z);
  const chin=area*e(3.6,2.6,ax)*e(163.6,162.8,y)*e(-4,-2.5,z),link=free*e(4.3,3.6,ax)*e(2.3,2.9,ax)*e(160,161,y)*e(166,165,y)*e(-3,-1.6,z);
  const side=area*e(0.2,-1.3,z-0.18*(y-163))*e(160.2,161.4,y),jaw=area*Math.max(e(low+2.9,low+2.1,y),e(-4.6,-5.6,z));const full=Math.max(area*e(1,.8,ax<3&&y>164.5?1:0),mou,chin);
  return [full,Math.max(mou,chin,0.9*link),mou,side,jaw]}
function lz70BeardTex(){return vtex('lz70beard',128,256,(x,w,h)=>{x.clearRect(0,0,w,h);const r=mulberry32(79);for(let i=0;i<21;i++){const u=(i+0.2+r()*0.6)/21*w,L=h*(0.6+0.4*r()),b=(r()-0.5)*w*0.16,g=140+r()*115;x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=2.8+r()*2.6;x.lineCap='round';x.beginPath();x.moveTo(u,h);x.bezierCurveTo(u+b*0.7,h-L*0.35,u-b*0.5,h-L*0.7,u+b*0.6,h-L);x.stroke()}})}
const BEARD70={m:null,U:{uDay70:{value:0},uSty70:{value:1}}};
function lz70Beard(){const head=BEARD56.head;if(BEARD70.m||!head)return;const U=BEARD70.U;let pick=null;
  const m=lz70Cards(head,(x,y,z)=>{if(y<156||y>172||z<-9||z<-5.9&&y>166.2)return 0;return lz70BeardZones(x,y,z)[0]>0.02||lz70BeardZones(x,y,z)[1]>0.02?1:0},{name:'Beard70',seed:9,neat:p=>p.y>163.8&&Math.abs(p.x)<3.95&&p.z>-3?1:0,n:5200,len:1,w:0.62,lift:0.25,sag:0,seg:4,body:true,tex:lz70BeardTex(),
    flow:(p,n,f,r)=>{const ax=Math.abs(p.x),sg=p.x<0?-1:1,mo=p.y>163.8&&ax<3.95&&p.z>-3;if(mo){const tx=5.4-ax;f.set(sg*tx,163.95-p.y+(r()-0.5)*0.10-0.35*sstep(2,0,ax),-0.1*tx)}else f.set(-sg*0.12+(r()-0.5)*0.4,-1,(p.z<-1?0.4:0.12)+(r()-0.5)*0.25)},
    col:(c,r)=>{const k=0.95+0.75*r();if(r()<0.36)c.setRGB(2.0*k,2.3*k,2.8*k);else c.setRGB(1.25*k,1.18*k,1.05*k)},
    mat:mt=>{const ob=mt.onBeforeCompile;mt.onBeforeCompile=sh=>{sh.uniforms.uDay70=U.uDay70;sh.uniforms.uSty70=U.uSty70;sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=min(diffuseColor.rgb/max(diffuseColor.a,0.08),vec3(1.));');
      sh.vertexShader='uniform float uDay70;uniform float uSty70;attribute vec3 aRoot;attribute vec3 aCen;attribute vec4 aLen;attribute float aSty;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
{float on=mod(floor(aSty/pow(2.,uSty70-1.)+.001),2.);float L=min(aLen.x,.25+.3*uDay70*aLen.z);vec3 d=aCen-aRoot;float t=clamp(aLen.y,0.,1.);vec3 q=aRoot+d*L;float hang=L*t*t*.16*min(L,2.);q.y-=hang*aLen.w;q.z+=(1.-exp(-L*.5))*t*.55*aLen.w-(1.-aLen.w)*L*L*t*t*.085;q.y+=(1.-aLen.w)*L*L*t*t*t*.05;transformed=on>.5?q+(position-aCen)*(.55+.45*clamp(L/2.5,0.,1.))+blow70(normal,normalize(d+vec3(1e-4)),min(L,4.5)*t*t*mix(.35,1.,aLen.w),aRoot):aRoot;}`)};mt.customProgramCacheKey=()=>'lz70beard'}});
  // per strand: its root, its middle line, its full length and the styles that keep it
  const g=m.geometry,P=g.attributes.position.array,Q=g.userData.rest,n=P.length/3,C=new Float32Array(n*3),L=new Float32Array(n*4),S=new Float32Array(n),r=mulberry32(99);
  for(let i=0;i<n;i+=10){const x=Q[3*i],y=Q[3*i+1],z=Q[3*i+2],w=lz70BeardZones(x,y,z);let bits=0;w.forEach((v,k)=>{if(v>0.08+r()*0.75)bits|=1<<k});const ax=Math.abs(x),mo=y>163.8&&ax<3.95&&z>-3;const len=(mo?Math.min(2.7,(5.2-ax)*0.92):2.4+3.9*sstep(-6,0.5,z)*sstep(5.5,1.5,ax)*sstep(164,161,y))*(mo?0.93+0.14*r():0.75+0.5*r()),gr=(mo?0.95+0.1*r():0.7+0.6*r());
    for(let j=0;j<10;j++){const k=i+j,a=i+(j>>1)*2;for(let c=0;c<3;c++)C[3*k+c]=(P[3*a+c]+P[3*a+3+c])/2;L[4*k]=len;L[4*k+1]=(j>>1)/4;L[4*k+2]=gr;L[4*k+3]=mo?0.15:1;S[k]=bits}}
  g.setAttribute('aRoot',new THREE.BufferAttribute(Q,3));g.setAttribute('aCen',new THREE.BufferAttribute(C,3));g.setAttribute('aLen',new THREE.BufferAttribute(L,4));g.setAttribute('aSty',new THREE.BufferAttribute(S,1));lz70Morph([m],[Q]);m.castShadow=false;BEARD70.m=m}
{const _bu=beardUpdate56;beardUpdate56=function(f){_bu(f);const B=beardState56(),U=BEARD56.U,d=Math.max(0,(gameMin56()-B.t0)/1440),k=BEARD_STYLES56[B.style]||0;const on=k>0&&d>=1&&BEARD56.head.visible&&karl.visible;for(const s of BEARD56.shells)s.visible=false;
  if(on&&!BEARD70.m)lz70Beard();if(BEARD70.m){BEARD70.m.visible=on;if(on){BEARD70.U.uDay70.value=d;BEARD70.U.uSty70.value=k;BEARD70.m.material.color.copy(U.uBCol56.value)}}
  // the painted growth under the strands only shades the skin
  if(k>0)U.uDays56.value=k===1?Math.min(d,3):Math.min(d,U.uStub56.value+1)}}
