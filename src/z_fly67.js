
// ================= v67 (Jonas): butterflies, in spring and summer only =================
// A dozen or so round the player where flowers grow, by day in dry and calm weather. They flutter from flower to flower, sit with slowly
// opening wings and take off when LazyBoy comes close. One draw call; the wing beat is done in the vertex shader.
// Kinds: brimstone (citronfjäril), small tortoiseshell (nässelfjäril), peacock (påfågelöga), common blue (blåvinge), small white (kålfjäril).
const FLY67={N:14,B:[],m:null,I:null,A:null,sun:{value:new THREE.Color()},t:0,want:0};
const FLYSZ67=[0.034,0.031,0.036,0.021,0.031];
function flyTex67(){const S=128,c=document.createElement('canvas');c.width=S*5;c.height=S;const g=c.getContext('2d'),r=mulberry32(6710);
  // the right pair of wings; x = 0 is the body, up = forward
  const fore=[[2,60],[30,14],[86,4,122,2],[126,16,112,42],[104,62,70,72],[30,74,2,66]],hind=[[2,62],[40,58,84,66],[106,78,98,100],[86,124,58,122],[24,116,2,80]];
  const path=p=>{g.beginPath();p.forEach((q,i)=>i?(q.length>2?g.quadraticCurveTo(q[0],q[1],q[2],q[3]):g.lineTo(q[0],q[1])):g.moveTo(q[0],q[1]));g.closePath()};
  const spot=(x,y,a,b,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()};
  const wing=(p,base,edge,ew,deco)=>{g.save();path(p);g.clip();const q=g.createRadialGradient(0,64,4,0,64,125);q.addColorStop(0,base[0]);q.addColorStop(0.3,base[1]);q.addColorStop(1,base[2]||base[1]);g.fillStyle=q;g.fillRect(0,0,S,S);
      g.strokeStyle='rgba(40,25,10,0.22)';g.lineWidth=1;for(let i=0;i<9;i++){const a=-0.95+i*0.24;g.beginPath();g.moveTo(3,64);g.quadraticCurveTo(50,64+Math.sin(a)*40,3+Math.cos(a)*130,64+Math.sin(a)*130);g.stroke()}
      if(deco)deco();if(edge){path(p);g.strokeStyle=edge;g.lineWidth=ew*2;g.stroke()}g.restore()};
  const K=[
    ()=>{wing(hind,['#d8d84a','#e8e85e'],'#c8c840',1,()=>spot(56,92,4,4,'#e08a20'));wing(fore,['#e0dc3c','#eeea4c'],'#c8c038',1,()=>spot(66,36,3.5,3.5,'#e08a20'))},
    ()=>{wing(hind,['#5a3a1c','#d8641c'],'#241a14',9,()=>{g.fillStyle='#2a1c12';g.beginPath();g.arc(6,72,34,0,TAU);g.fill();for(let i=0;i<6;i++)spot(94-i*13,104+Math.sin(i)*6+(i<2?-14+i*8:4),3.4,2.6,'#5a8ae0')});
      wing(fore,['#8a4a1c','#e8701c'],'#241a14',7,()=>{for(const [x,y,a,b] of [[42,34,8,10],[66,24,8,9],[88,16,8,8]])spot(x,y,a,b,'#1c1410');for(const [x,y] of [[54,29],[77,20]])spot(x,y,5,7,'#f4c84a');spot(104,14,5,4,'#f8f4e8');spot(72,50,5,5,'#1c1410');spot(56,60,4,4,'#1c1410')})},
    ()=>{const eye=(x,y,R)=>{spot(x,y,R*1.25,R*1.25,'#d8b878');spot(x,y,R,R,'#1c1418');spot(x+1,y-1,R*0.55,R*0.6,'#5a7ae0');spot(x+R*0.4,y-R*0.4,R*0.2,R*0.2,'#dfe8ff')};
      wing(hind,['#4a2a1c','#8a2f1c'],'#3a2c26',6,()=>eye(72,84,14));wing(fore,['#6a2a1a','#a8301a'],'#3a2c26',5,()=>{spot(58,24,9,7,'#1c1410');spot(76,20,6,8,'#e8b850');eye(98,20,13)})},
    ()=>{wing(hind,['#6a7ae0','#5a78ee','#6a90f4'],'#f4f6ff',3,()=>{g.strokeStyle='rgba(30,30,70,0.6)';g.lineWidth=8;path(hind);g.stroke()});wing(fore,['#6a7ae0','#5a78ee','#6a90f4'],'#f4f6ff',3,()=>{g.strokeStyle='rgba(30,30,70,0.6)';g.lineWidth=8;path(fore);g.stroke()})},
    ()=>{wing(hind,['#d8d8c4','#f2f1e6'],'rgba(180,180,160,0.6)',1);wing(fore,['#d0d0c0','#f6f5ee'],'rgba(180,180,160,0.6)',1,()=>{spot(116,6,24,15,'#3a3a3c');spot(70,38,5,5,'#3a3a3c')})}];
  K.forEach((f,i)=>{g.save();g.translate(i*S,0);g.beginPath();g.rect(0,0,S,S);g.clip();f();g.restore()});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
// position.x: -1/1 side of the wing pair, y along it; kind in aK: 0 wing, 1 body and feelers
function initFly67(){const pos=[],uv=[],kd=[],ix=[];
  for(const sd of [-1,1]){const o=pos.length/3;for(const [x,z] of [[0,-1],[1,-1],[1,1],[0,1]]){pos.push(sd*x,0,z);uv.push(x,0.5-z*0.5);kd.push(0)}ix.push(o,o+1,o+2,o,o+2,o+3)}
  // body: a thin six-sided spindle; two feelers
  {const o=pos.length/3,R=[[-0.62,0.0],[-0.4,0.07],[-0.05,0.09],[0.25,0.06],[0.8,0.0]];for(const [z,q] of R)for(let k=0;k<6;k++){const a=k/6*TAU;pos.push(Math.cos(a)*q,Math.sin(a)*q,z);uv.push(0,0);kd.push(1)}
    for(let j=0;j<4;j++)for(let k=0;k<6;k++){const a=o+j*6+k,b=o+j*6+(k+1)%6;ix.push(a,b,a+6,b,b+6,a+6)}}
  for(const sd of [-1,1]){const o=pos.length/3;pos.push(sd*0.03,0.03,-0.55, sd*0.07,0.03,-0.55, sd*0.4,0.3,-1.25);for(let k=0;k<3;k++){uv.push(0,0);kd.push(1)}ix.push(o,o+1,o+2)}
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('aK',new THREE.Float32BufferAttribute(kd,1));g.setIndex(ix);
  const mk=()=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(FLY67.N*4),4);a.setUsage(THREE.DynamicDrawUsage);return a};g.setAttribute('aP',FLY67.I=mk());g.setAttribute('aQ',FLY67.A=mk());g.instanceCount=0;
  const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,fog:true,uniforms:Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog),{tM:{value:flyTex67()},uSky:G67.uni.uSky67,uSun:FLY67.sun}),
    // aP = place and heading, aQ = size, wing angle, nose up, kind
    vertexShader:`attribute vec4 aP,aQ;attribute float aK;varying vec3 vT;varying float vL;
#include <common>
#include <fog_pars_vertex>
void main(){vec3 p=position;if(aK<0.5){float s=sign(p.x),x=abs(p.x);p=vec3(s*x*cos(aQ.y),x*sin(aQ.y),p.z);}
  float c=cos(aQ.z),n=sin(aQ.z);p=vec3(p.x,p.y*c-p.z*n,p.y*n+p.z*c);p*=aQ.x;float a=aP.w;p=vec3(-p.z*cos(a)-p.x*sin(a),p.y,-p.z*sin(a)+p.x*cos(a));
  vT=vec3((uv.x*0.98+0.01+aQ.w)*0.2,uv.y,aK);vL=0.6+0.4*cos(aQ.y);vec4 mvPosition=viewMatrix*vec4(aP.xyz+p,1.);gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}`,
    fragmentShader:`uniform sampler2D tM;uniform vec3 uSky,uSun;varying vec3 vT;varying float vL;
#include <common>
#include <fog_pars_fragment>
void main(){vec3 c=vec3(0.03,0.025,0.02);if(vT.z<0.5){vec4 q=texture2D(tM,vT.xy);if(q.a<0.4)discard;c=q.rgb;}
  gl_FragColor=vec4(c*(uSky+uSun*vL)*RECIPROCAL_PI,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`});
  const o=FLY67.m=new THREE.Mesh(g,m);o.name='fly67';o.frustumCulled=false;o.matrixAutoUpdate=false;o.userData.noMerge=true;o.raycast=()=>{};scene.add(o)}
// a flowery square metre between r0 and r1 from x,y, or null
function flySpot67(x,y,r0,r1){const M=MASK67,N=G67.N;for(let k=0;k<14;k++){const a=Math.random()*TAU,d=r0+Math.random()*(r1-r0),X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d,ix=Math.floor(X),iy=Math.floor(Y),i=((iy%N)+N)%N*N+((ix%N)+N)%N;
    if(M.X[i]===ix&&M.Y[i]===iy&&M.fl[i]>0.12&&M.len[i]>0.08)return {x:X,y:Y,h:groundAt(X,Y)+M.len[i]*0.98}}return null}
function flySeason67(){const s=season50();return s==='spring'||s==='summer'||s==='midsummer'||s==='august'}
function flyKind67(){const sp=season50()==='spring',r=Math.random();return sp?(r<0.5?0:r<0.72?1:r<0.9?2:4):(r<0.14?0:r<0.36?1:r<0.54?2:r<0.78?3:4)}
function updateFly67(dt){if(!G67.grp)return;const F=FLY67,ok=flySeason67()&&TOD.el>3&&WX50.rain<0.05&&WX50.wind<0.75&&U50.uSnow50.value<0.01;
  if((F.t-=dt)<0){F.t=0.5;if(ok&&F.B.length<F.N){const s=flySpot67(P.x,P.y,F.B.length<5?4:9,22);if(s)F.B.push({x:s.x,y:s.y,h:s.h+0.4,tx:s.x,ty:s.y,th:s.h,k:flyKind67(),a:Math.random()*TAU,ph:Math.random()*9,sit:0,z:0,v:0,s:0.9+Math.random()*0.25,r:Math.random()*9})}}
  if(!F.B.length){if(F.m)F.m.visible=false;return}if(!F.m)initFly67();
  for(let i=F.B.length-1;i>=0;i--){const b=F.B[i],pd=Math.hypot(b.x-P.x,b.y-P.y);b.z=clamp(b.z+(ok&&pd<27?dt:-dt)*1.2,0,1);if(b.z<=0&&(!ok||pd>=27)){F.B.splice(i,1);continue}
    b.r+=dt;if(b.sit>0){b.sit-=dt;if(pd<1.8&&Math.abs(b.h-P.h)<2||b.sit<=0){b.sit=0;const s=flySpot67(b.x+(b.x-P.x)/Math.max(pd,0.5)*(pd<2?4:0),b.y+(b.y-P.y)/Math.max(pd,0.5)*(pd<2?4:0),1,7);if(s){b.tx=s.x;b.ty=s.y;b.th=s.h}else{b.tx=b.x+(Math.random()-0.5)*6;b.ty=b.y+(Math.random()-0.5)*6;b.th=groundAt(b.tx,b.ty)+0.5}}
      b.w=0.75+0.62*Math.sin(b.r*1.1+b.ph)*Math.sin(b.r*0.37);b.n=0.1;continue}
    // fluttering flight: towards the target, swinging off to the sides and bobbing, higher in the middle of the way
    const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy);const near=sstep(0.2,1.6,d);let da=((Math.atan2(dy,dx)+(Math.sin(b.r*2.7+b.ph)*0.9+Math.sin(b.r*6.1+b.ph*2)*0.6)*near-b.a+Math.PI*5)%TAU)-Math.PI;b.a+=clamp(da,-7*dt,7*dt);
    b.v+=((0.35+1.35*near)*(pd<2?1.6:1)-b.v)*Math.min(1,dt*4);const st=Math.min(b.v*dt,d+0.02);if(near<0.05){b.x+=dx*Math.min(1,dt*5);b.y+=dy*Math.min(1,dt*5)}else{b.x+=Math.cos(b.a)*st;b.y+=Math.sin(b.a)*st}
    const g=groundAt(b.x,b.y),hh=near>0.05?Math.max(b.th,g+0.2)+near*(0.35+0.3*Math.sin(b.r*1.3+b.ph))+Math.sin(b.r*8+b.ph)*0.05*near:b.th;b.h+=(hh-b.h)*Math.min(1,dt*3.5);
    b.ph+=dt*2;b.w=0.35+1.0*Math.sin(b.r*(b.k===3?66:b.k===0?46:54));b.n=0.35;
    if(d<0.05&&Math.abs(b.h-b.th)<0.03){b.sit=2+Math.random()*7;b.w=0.7}}
  let n=0;const I=F.I.array,A=F.A.array;for(const b of F.B){I[4*n]=b.x;I[4*n+1]=b.h;I[4*n+2]=b.y;I[4*n+3]=b.a;A[4*n]=FLYSZ67[b.k]*1.35*b.s*b.z;A[4*n+1]=b.w;A[4*n+2]=b.n;A[4*n+3]=b.k;n++}
  F.I.needsUpdate=F.A.needsUpdate=true;F.m.geometry.instanceCount=n;F.m.visible=n>0;F.sun.value.copy(sunL.color).multiplyScalar(sunL.intensity*0.75)}
{const _u=updateLife;updateLife=function(dt){_u.apply(this,arguments);try{updateFly67(dt)}catch(e){if(!FLY67.err){FLY67.err=1;console.error('fly67',e)}}}}
