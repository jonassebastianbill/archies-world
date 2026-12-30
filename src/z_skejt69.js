// ================= v69: Skejtarberget and its surroundings as they are in reality (Google Earth May 2024, Street View Sep 2022) =================
// The hill itself (outline, height, gun pits, trench, bunkers) is SKJ41 in x_v29.js; here are the granite, the painted breastwork, the woods
// round the hill, the bare ridge south of it, the rubble along the shore and the power line on the sea side of the road.
const SKJ69={box:[676,812,-472,-288],track:[[747,-438],[757,-430],[768,-421.5],[780,-411],[792,-396],[800,-380]],
  // the edge between the bare plateau and the wooded slope down to the road
  west:[[699.5,-401],[703.5,-399.5],[714.3,-394.7],[718.6,-387.2],[721.8,-382.9],[731.5,-376.4],[744.4,-370],[750.8,-361.4]]};
function skjWoods69(x,y){const L=SKJ69.west;if(x<L[0][0])return y>L[0][1]?1:0;for(let i=0;i+1<L.length;i++)if(x<=L[i+1][0]){const t=(x-L[i][0])/(L[i+1][0]-L[i][0]);return sstep(-1.5,2.5,y-(L[i][1]+(L[i+1][1]-L[i][1])*t))}return 0}
// across the hill: negative towards the road woods, positive towards the heather on the north-east side
function skjAcross69(x,y){return (x-745)*0.447-(y+386)*0.894}
function trackD69(x,y){let d=1e9;const L=SKJ69.track;for(let i=0;i+1<L.length;i++)d=Math.min(d,segDist(x,y,L[i][0],L[i][1],L[i+1][0],L[i+1][1])[0]);return d}
// granite: wall = blasted face with joints, blocks and dark water streaks; top = ice-polished, pink-grey, a few long cracks
function graniteTex69(wall){const N=512,H=new Float32Array(N*N),col=new Uint8Array(N*N*4),nr=new Uint8Array(N*N*4),seed=wall?690:695;
  const n4=tnoise40(N,4,seed),n8=tnoise40(N,8,seed+1),n32=tnoise40(N,32,seed+2),n128=tnoise40(N,128,seed+3),n5=tnoise40(N,5,seed+4),fine=mulberry32(seed+9);
  // every cell is a tilted, broken face; [edge distance, id, height of the face at this point]
  const vor=(u,v,px,py,s)=>{const xi=Math.floor(u),yi=Math.floor(v);let a=9,b=9,id=0,pl=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const mx=((xi+i)%px+px)%px,my=((yi+j)%py+py)%py,dx=u-(xi+i+0.05+0.9*hash2(mx,my,s)),dy=v-(yi+j+0.05+0.9*hash2(mx,my,s+1)),d=Math.max(Math.abs(dx*0.92+dy*0.38),Math.abs(dy*0.92-dx*0.38))*0.75+Math.hypot(dx,dy)*0.3;if(d<a){b=a;a=d;id=hash2(mx,my,s+2);pl=id+(hash2(mx,my,s+3)-0.5)*1.5*dx+(hash2(mx,my,s+4)-0.5)*1.5*dy}else if(d<b)b=d}return [b-a,id,pl]};
  // long joints: nearly straight lines that fade in and out
  const joint=(p,w,vis)=>{const f=p-Math.floor(p)-0.5;return 1-(1-sstep(0,w,Math.abs(f)))*vis};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=y*N+x,w1=(n8[k]-0.5)*0.35+(n32[k]-0.5)*0.12,w2=(n4[k]-0.5)*0.4+(n32[k]-0.5)*0.12;let r,g,b,h;const sp=fine(),grain=(n128[k]-0.5)*0.2+(sp<0.09?-0.17:sp>0.93?0.14:0),U=x/N,V=y/N;
    if(wall){const [e1,i1,p1]=vor(U*5+w1,V*4+w2,5,4,701),[e2,i2,p2]=vor(U*13+w2*2,V*11+w1*2,13,11,705),[e3,i3,p3]=vor(U*31+w1*3,V*26+w2*3,31,26,709);const vis=sstep(0.45,0.7,n8[k]);const c1=1-(1-sstep(0,0.05,e1))*(0.25+0.75*vis),c2=1-(1-sstep(0,0.07,e2))*0.5*vis;
      const jt=joint(U*3+V+w1*0.5,0.008,sstep(0.4,0.6,n4[k]))*joint(V*3+U+w2*0.4,0.007,sstep(0.5,0.65,n5[k]));h=(p1*0.6+p2*0.24+p3*0.07+n32[k]*0.1+n128[k]*0.05)*(0.93+0.07*jt);
      const st=sstep(0.55,0.85,n5[(y>>3)*N+x]*0.75+n32[(y>>4)*N+x]*0.25),L=(0.82+0.13*i1+0.1*i2+0.07*i3+grain+(n32[k]-0.5)*0.3)*(0.68+0.32*c1)*(0.85+0.15*c2)*(0.6+0.4*jt)*(1-0.38*st),wm=n8[k];r=178*L*(0.94+0.12*wm);g=170*L;b=162*L*(1.05-0.1*wm)}
    else{const jt=joint(U*2+V+w1*0.5,0.006,sstep(0.45,0.62,n4[k]))*joint(V*3-U+w2*0.35,0.005,sstep(0.5,0.66,n5[k]));h=(n8[k]*0.4+n32[k]*0.34+n128[k]*0.26)*(0.7+0.3*jt);const li=sstep(0.6,0.72,n32[k]*0.6+n8[k]*0.4)*0.5,L=(0.95+grain*1.2+(n8[k]-0.5)*0.25+(n32[k]-0.5)*0.3)*(0.72+0.28*jt),q=sstep(0.4,0.7,n4[k]);r=(166+8*q)*L;g=(155-3*q)*L;b=(148-8*q)*L;r+=(118-r)*li*0.6;g+=(120-g)*li*0.6;b+=(114-b)*li*0.6}
    H[k]=h;col[4*k]=clamp(r,0,255);col[4*k+1]=clamp(g,0,255);col[4*k+2]=clamp(b,0,255);col[4*k+3]=255}
  const S=wall?6:4.5;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=(H[y*N+(x+1)%N]-H[y*N+(x+N-1)%N])*S,dy=(H[((y+1)%N)*N+x]-H[((y+N-1)%N)*N+x])*S,l=Math.hypot(dx,dy,1),k=4*(y*N+x);nr[k]=(-dx/l*0.5+0.5)*255;nr[k+1]=(-dy/l*0.5+0.5)*255;nr[k+2]=(1/l*0.5+0.5)*255;nr[k+3]=255}
  const mk=(d,srgb)=>{const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=ANISO;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t};return [mk(col,true),mk(nr,false)]}
function graniteMat69(wall){return vmat(wall?'granW69':'granT69',()=>{const [map,nm]=graniteTex69(wall);for(const t of [map,nm])t.repeat.set(wall?0.75:0.42,wall?0.75:0.42);const m=new THREE.MeshStandardMaterial({map,normalMap:nm,normalScale:new THREE.Vector2(wall?1.1:0.7,wall?1.1:0.7),roughness:0.9,vertexColors:true,side:THREE.DoubleSide,flatShading:!!wall});ENV_MATS.push(m);m.userData.envK=0.7;
  // a second, larger and turned sample hides the repeat
  m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#ifdef USE_MAP\n vec2 uvB=mat2(0.96,-0.28,0.28,0.96)*vMapUv*0.43+vec2(0.31,0.17);vec4 tA=texture2D(map,vMapUv),tB=texture2D(map,uvB);diffuseColor*=mix(tA,tB,0.25+0.45*smoothstep(0.35,0.65,texture2D(map,vMapUv*0.09+0.5).g));\n#endif')};m.customProgramCacheKey=()=>'gran69'+(wall?1:0);snowMat50(m,wall?0.22:0.85);return m})}
// the bare granite ridge south of the hill
const SKS69=makeRock41({name:'Södra ryggen',seed:69,soft:9,rough:0.7,P:[735,-322,733,-338,745,-346,762,-349,782,-347,795,-336,800,-318,797,-301,770,-298,746,-305],H:[0,0,0,0,0,0,0,0,0,0],
  plat:(x,y)=>groundAt(x,y)+1.4+2.4*nt(x*0.07+4,y*0.05+2)+0.9*nt(x*0.2,y*0.2+4)+0.9*Math.abs(nt((x+y*0.5)*0.16,(y-x*0.5)*0.05+8)-0.5)*2});
// ---- the land round the hill: a gully along its east and south side, and mixed forest instead of parkland ----
{const _dw=decodeWorld;decodeWorld=function(d,pr){const r=_dw.apply(this,arguments);try{const B=SKJ69.box,R=SKJ41;const top=(x,y)=>R.plat(x,y);const i0=Math.floor((B[0]-REG.x0)/CS),i1=Math.ceil((B[1]-REG.x0)/CS),j0=Math.floor((B[2]-REG.y0)/CS),j1=Math.ceil((B[3]-REG.y0)/CS);
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*CW+i,x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;if(COV[k]===C_WATER||COV[k]===C_PAVED)continue;const rd=rdistAt(x,y),inside=pipF(R.P,x,y);
      if(inside){HG[k]=Math.min(HG[k],top(x,y)-4.2);COV[k]=skjWoods69(x,y)>0.5?C_FOREST:C_ROCK;continue}
      if(x>740&&y>-432||x>752){const e=edgeDist41(R.P,R.H,x,y,true);if(e<17&&rd>5&&!buildingAt(x,y,6)){const q=nearestOnPoly41(R.P,x,y),tg=top(q[0],q[1])-6.2+0.16*e,w=1-sstep(9,17,e);if(HG[k]>tg)HG[k]+=(tg-HG[k])*w}}
      if(!buildingAt(x,y,7)&&rd>3&&!inGarden(x,y,4))COV[k]=pipF(SKS69.P,x,y)?C_ROCK:C_FOREST}
    // the hill stands on the changed ground, so its heights are worked out again
    for(const Q of R.pits)Q.hc=rockRaw41(R,Q.x,Q.y);for(const b of R.bunk)b.init();if(R.trench){trenchInit42(R.trench);trenchHeights42(R)}}catch(e){console.error('skj69 land',e)}return r}}
{const _pt=placeTrees;placeTrees=function(ci,cj){let out=_pt(ci,cj);const x0=ci*TS,y0=cj*TS,B=SKJ69.box,R=SKJ41;if(B[1]<x0||B[0]>x0+TS||B[3]<y0||B[2]>y0+TS)return out;
  out=out.filter(t=>{if(t.x<B[0]||t.x>B[1]||t.y<B[2]||t.y>B[3])return true;if(trackD69(t.x,t.y)<2.6)return false;const h=hash2(Math.round(t.x*5),Math.round(t.y*5),691);
    // birch, alder and rowan among the pines; the spruces are few here
    if(t.sp<3&&!pipF(R.P,t.x,t.y)&&(t.sp===2?h<0.85:h<0.45)){t.sp=h<0.3?3:4;t.sc=t.sp===3?9+h*14:7+h*8;t.r=t.sc*(t.sp===4?0.3:0.2)+0.6}return true});
  const add=(x,y,sp,sc,h,i,j)=>out.push({x,y,h,sp,sc,rot:hash2(i,j,696)*TAU,r:sc*(sp===4?0.3:0.2)+0.6,tint:0.82+0.26*hash2(j,i,697)});
  const G=3.6,b=R.bb;for(let gx=Math.max(b.x0,x0);gx<Math.min(b.x1,x0+TS);gx+=G)for(let gy=Math.max(b.y0,y0);gy<Math.min(b.y1,y0+TS);gy+=G){const i=Math.round(gx*3),j=Math.round(gy*3),x=gx+hash2(i,j,692)*G,y=gy+hash2(i,j,693)*G,q=hash2(i,j,694),z=hash2(i,j,695);
    if(x>=x0+TS||y>=y0+TS||!pipF(R.P,x,y)||rdistAt(x,y)<4.5||skjWoods69(x,y)<0.75||q>0.62||edgeDist41(R.P,R.H,x,y,true)<2)continue;
    if(z<0.2)add(x,y,5,1.3+z*6,rockTop41(R,x,y)-0.1,i,j);else{const sp=z<0.62?3:z<0.9?4:0;add(x,y,sp,sp===3?8+q*9:sp===4?6+q*7:11+q*6,rockTop41(R,x,y)-0.1,i,j)}}
  // the ridge in the south: bare rock with a few low pines and junipers
  const Q=SKS69,qb=Q.bb;for(let gx=qb.x0;gx<qb.x1;gx+=3)for(let gy=qb.y0;gy<qb.y1;gy+=3){const i=Math.round(gx*3),j=Math.round(gy*3),x=gx+hash2(i,j,682)*3,y=gy+hash2(i,j,683)*3,q=hash2(i,j,684),z=hash2(i,j,685);
    if(x<x0||y<y0||x>=x0+TS||y>=y0+TS||!pipF(Q.P,x,y)||q>0.12+0.4*sstep(0.5,0.65,nt(x*0.1+3,y*0.1))||rdistAt(x,y)<4)continue;const sp=z<0.6?5:z<0.9?0:3;add(x,y,sp,sp===5?0.6+z*1.6:3+q*14,rockTop41(Q,x,y)-0.08,i,j)}
  return out}}
// ---- things to build ----
// a tag painted on the rock: a sheet that follows the surface
function paint69(g,R,x,y,a,w,h,seed,word){const nx=16,ny=6,pos=[],uv=[],ix=[],c=Math.cos(a),s=Math.sin(a);for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=(i/nx-0.5)*w,v=(j/ny-0.5)*h,X=x+u*c-v*s,Y=y+u*s+v*c;pos.push(X,rockTop41(R,X,Y)+0.05,Y);uv.push(i/nx,1-j/ny)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;ix.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));q.setIndex(ix);q.computeVertexNormals();
  let map;if(word){const cv=document.createElement('canvas');cv.width=512;cv.height=192;const t=cv.getContext('2d');t.font='900 150px Impact,"Arial Black",sans-serif';t.textAlign='center';t.lineJoin='round';t.lineWidth=16;t.strokeStyle=word[2];t.strokeText(word[0],256,150,480);t.fillStyle=word[1];t.fillText(word[0],256,150,480);
      t.globalCompositeOperation='destination-out';const r=mulberry32(seed);for(let i=0;i<900;i++){t.globalAlpha=r()*0.7;t.beginPath();t.arc(r()*512,r()*192,r()*3,0,TAU);t.fill()}map=new THREE.CanvasTexture(cv);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=ANISO}else map=tagTex41(seed);
  const m=new THREE.Mesh(q,new THREE.MeshStandardMaterial({map,transparent:true,alphaTest:0.05,opacity:0.9,roughness:0.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));snowMat50(m.material,0.85);m.receiveShadow=true;m.userData.noSolid=true;g.add(m)}
function boulderGeo69(){const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=0.72+0.5*hash2(Math.round(x*50)+Math.round(z*50)*7,Math.round(y*50),698);p.setXYZ(i,x*k*1.2,y*k*0.8,z*k)}g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(p.count*3).fill(1),3));g.computeVertexNormals();return g}
function buildSkejt69(){const g=new THREE.Group(),R=SKJ41;
  // tags on the sloping back of the breastwork, and white letters on the bare rock south of it
  for(const [x,y,a,w,h,sd,wd] of [[754,-383.2,0.42,4.2,1.5,911],[759.6,-380.6,0.4,3.6,1.5,0,['LAZY','#f1efe8','#6a6f78']],[765.6,-378.2,0.33,4.2,1.7,0,['BANDIT','#c22a34','#f3f0ea']],[771,-375.6,0.42,4,1.5,915],[776.6,-371.8,0.72,4.6,1.4,0,['SKEJT','#aebccb','#66727e']],[783.5,-361.9,0.05,4.2,1.7,0,['VAXÖ','#efeae0','rgba(0,0,0,0)']],[742,-399,0.5,3.2,1.4,921],[738,-393,1.1,2.6,1.2,925]])paint69(g,R,x,y,y>-364||y<-385?a:a+Math.PI,w,h,sd||77,wd); // the breastwork reads right from the north
  // the little concrete ventilation block and a loose boulder on the south-east end
  const cm=concMat41(),v0=rockTop41(R,780.9,-376.8);const bl=cbox41(g,1.5,1.5,1.4,780.9,v0+0.55,-376.8,cm);bl.rotation.y=0.5;const cap=cbox41(g,1.8,0.18,1.7,780.9,v0+1.37,-376.8,cm);cap.rotation.y=0.5;
  // rubble along the shore, tipped there when the road was blasted out
  const r=mulberry32(6969),L=[];for(let y=-452;y<-338;y+=0.62){let x=668;while(x<712&&groundAt(x,y)<0.15)x+=0.5;if(x>=712)continue;for(let k=0;k<3;k++){const X=x-2.4+r()*5.2,Y=y+r()*0.8;if(rdistAt(X,Y)<5)continue;L.push([X,Y,0.28+r()*r()*0.75])}}
  for(const [x,y,s] of [[788.4,-365.6,0.75],[743,-438.5,0.7],[741,-440.3,0.5],[752,-364.5,0.5]])L.push([x,y,s]);
  const im=new THREE.InstancedMesh(boulderGeo69(),graniteMat69(true),L.length),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color();
  L.forEach(([x,y,s],i)=>{const gh=Math.max(groundAt(x,y),pipF(R.P,x,y)?rockTop41(R,x,y):-99);q.setFromEuler(e.set(r()*0.9,r()*TAU,r()*0.9));m4.compose(new THREE.Vector3(x,gh+s*0.22,y),q,new THREE.Vector3(s*(0.8+r()*0.6),s*(0.8+r()*0.4),s*(0.8+r()*0.6)));im.setMatrixAt(i,m4);const t=0.75+r()*0.45;im.setColorAt(i,c.setRGB(t,t*0.98,t*0.95))});im.castShadow=true;im.receiveShadow=true;im.computeBoundingSphere();g.add(im);SKJ69.stones=L.length;
  // wooden poles with one cable on the sea side of the road
  const wood=vmat('pole69',()=>new THREE.MeshStandardMaterial({color:0x6b5a48,roughness:1})),blk=vmat('wire69',()=>new THREE.MeshStandardMaterial({color:0x1c1c1e,roughness:0.7}));const PL=[];
  for(const [x,y] of [[698.5,-338],[694,-368],[687.6,-398],[700.5,-431.5],[727,-448.5],[757,-461]]){const s=Math.max(surfAt(x,y,groundAt(x,y)+5),groundAt(x,y));if(rdistAt(x,y)<3.6)continue;const H=8.2,p=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.15,H+1,9),wood);p.position.set(x,s+H/2-0.5,y);p.castShadow=true;g.add(p);const k=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.16,7),blk);k.position.set(x+0.14,s+H-0.35,y);g.add(k);PL.push(new THREE.Vector3(x+0.14,s+H-0.3,y))}
  for(let i=0;i+1<PL.length;i++){const a=PL[i],b=PL[i+1],P2=[];for(let k=0;k<=10;k++){const t=k/10,v=a.clone().lerp(b,t);v.y-=1.1*4*t*(1-t);P2.push(v)}const w=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P2),14,0.018,4,false),blk);w.userData.noSolid=true;g.add(w)}
  snowMat50(pitGrassMat42(),0.88);SKJ69.g=g;scene.add(g)}
{const _b=buildPOIMeshes;buildPOIMeshes=function(){const r=_b.apply(this,arguments);try{buildSkejt69()}catch(e){console.error('skj69',e)}return r}}
// the hill is bare: grass only grows in the woods beside it, and the old track is grassy
{const _p=plot67;plot67=function(x,y,g){const O=_p(x,y,g);if(O.d>0&&x>740&&x<806&&y>-442&&y<-376&&trackD69(x,y)<2.4){O.l=Math.min(O.l,0.22);O.dry=0.75;O.d=Math.min(O.d,0.75)}return O}}
