
// ================= shores: private jetties, boathouses, reed beds and town stone edges =================
// Built from what the archipelago shore really looks like: wooden jetties below almost every waterside house,
// falu-red boathouses, reeds in sheltered bays, granite block edges along the town shore.
function nearPierD(x,y,R){let best=1e9;for(let i=Math.floor((x-R)/RG);i<=Math.floor((x+R)/RG);i++)for(let j=Math.floor((y-R)/RG);j<=Math.floor((y+R)/RG);j++){const a=pGrid.get(gk(i,j));if(!a)continue;
    for(const pi of a){const pr=PIERS[pi],p=pr.pts;if(pr.closed){for(let k=0;k<pr.n;k++)best=Math.min(best,Math.hypot(p[2*k]-x,p[2*k+1]-y))}else for(let k=0;k+3<p.length;k+=2)best=Math.min(best,segDist(x,y,p[k],p[k+1],p[k+2],p[k+3])[0])}}return best}
function shoreN(x,y){const gx=shoreD(x+2,y)-shoreD(x-2,y),gy=shoreD(x,y+2)-shoreD(x,y-2),l=Math.hypot(gx,gy)||1;return [gx/l,gy/l]}// points inland
const SHORE_BOATHOUSES=[];
function genShoreJetties(){const taken=new Map();const SP=46;let made=0;
  for(let j=1;j<CHH-1;j++)for(let i=1;i<CW-1;i++){const k=j*CW+i;if(COV[k]===0||SHD[k]>3)continue;const c=COV[k];if(c===C_PAVED||c===C_ROCK||c===C_FARM)continue;
    const x=REG.x0+(i+0.5)*CS,y=REG.y0+(j+0.5)*CS;if(hash2(i,j,77)>0.5)continue;
    if(x>120&&x<330&&y>-30&&y<140)continue;// Söderhamnen has its own quay
    const tk=gk(Math.floor(x/SP),Math.floor(y/SP));let near=false;for(let a=-1;a<=1&&!near;a++)for(let b=-1;b<=1&&!near;b++){const q=taken.get(gk(Math.floor(x/SP)+a,Math.floor(y/SP)+b));if(q&&Math.hypot(q[0]-x,q[1]-y)<SP)near=true}if(near)continue;
    // a house within reach that the jetty belongs to
    let house=null;for(const b of bldIn(x-55,y-55,x+55,y+55)){if(b.area<35||b.area>600||b.type==='ml')continue;const d=Math.hypot(b.cx-x,b.cy-y);if(d<55&&(!house||d<house.d))house={b,d}}if(!house)continue;
    const [nx,ny]=shoreN(x,y);const ox=-nx,oy=-ny;const sd=shoreD(x,y);
    const p0x=x+ox*(sd-1.2),p0y=y+oy*(sd-1.2);if(rdistAt(p0x,p0y)<4||buildingAt(p0x,p0y,2))continue;
    const r=mulberry32(i*7919+j*104729);const L=7+r()*8;const ex=p0x+ox*L,ey=p0y+oy*L;
    if(shoreD(ex,ey)>-3.5||groundAt(ex,ey)>-0.9)continue;
    let ok=true;for(let s=2;s<=L+14;s+=2){if(shoreD(p0x+ox*s,p0y+oy*s)>-0.5*Math.min(1,s/3)&&s>2){ok=false;break}}if(!ok)continue;
    if(nearPierD(ex,ey,40)<38||nearPierD(p0x,p0y,40)<30)continue;
    if(TERMS.some(t=>Math.hypot(t.x-x,t.y-y)<90))continue;
    const pts=[p0x,p0y,ex,ey];if(r()<0.4){const sd2=r()<0.5?1:-1;pts.push(ex-oy*sd2*(3+r()*2.5),ey+ox*sd2*(3+r()*2.5))}
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let q=0;q<pts.length;q+=2){x0=Math.min(x0,pts[q]);x1=Math.max(x1,pts[q]);y0=Math.min(y0,pts[q+1]);y1=Math.max(y1,pts[q+1])}
    const w=1.5+r()*0.5;const pr={i:PIERS.length,closed:false,w,hw:w/2,pts,n:pts.length>>1,x0,y0,x1,y1,len:L,own:true,gen:true};PIERS.push(pr);gridAdd(pGrid,RG,x0-w,y0-w,x1+w,y1+w,pr.i);
    taken.set(tk,[x,y]);made++;
    if(r()<0.32){const sd2=r()<0.5?1:-1;const bx_=p0x-oy*sd2*4.6+ox*0.4,by_=p0y+ox*sd2*4.6+oy*0.4;if(!buildingAt(bx_,by_,3)&&rdistAt(bx_,by_)>5)SHORE_BOATHOUSES.push({x:bx_,y:by_,a:Math.atan2(oy,ox),r:r()})}}
  return made}
// a sjöbod: falu red board walls, white corner boards, black tarred roof, a pair of doors facing the water
function makeBoathouse(r){const g=new THREE.Group();const red=mat(0x8a2c20,{roughness:0.9}),wht=mat(0xefece2,{roughness:0.8}),roof=mat(0x2e2e30,{roughness:0.85}),post=mat(0x3a2e24,{roughness:0.9}),dk=mat(0x2a1a14,{roughness:0.9});
  const L=4.4+r*1.6,W=3.2+r*0.6,H=2.3;g.add(bx(L,H,W,red,0,H/2,0));
  for(const sx of [-1,1])for(const sz of [-1,1])g.add(bx(0.12,H,0.12,wht,sx*L/2,H/2,sz*W/2));
  const pitch=0.62,rl=W/2/Math.cos(pitch)+0.25;for(const sz of [-1,1]){const p=bx(L+0.4,0.1,rl,roof,0,H+Math.tan(pitch)*W/4+0.05,sz*W/4);p.rotation.x=sz*pitch;g.add(p)}
  const gable=new THREE.Shape();gable.moveTo(-W/2,0);gable.lineTo(W/2,0);gable.lineTo(0,Math.tan(pitch)*W/2);gable.lineTo(-W/2,0);const gg=new THREE.ShapeGeometry(gable);
  for(const sx of [-1,1]){const m=new THREE.Mesh(gg,red);m.position.set(sx*L/2,H,0);m.rotation.y=sx*Math.PI/2;g.add(m)}
  const door=bx(0.06,1.9,1.8,dk,L/2+0.03,1.0,0);g.add(door);g.add(bx(0.07,0.08,2.0,wht,L/2+0.04,1.98,0));for(const z of [-0.95,0,0.95])g.add(bx(0.07,1.95,0.07,wht,L/2+0.04,0.98,z));
  for(const sx of [-1,1])for(const sz of [-1,1])g.add(bx(0.18,2.2,0.18,post,sx*(L/2-0.2),-1.0,sz*(W/2-0.2)));
  return g}
function buildShoreExtras(){const grp=new THREE.Group();
  for(const b of SHORE_BOATHOUSES){const m=makeBoathouse(b.r);m.position.set(b.x,Math.max(groundAt(b.x,b.y),0.25)+0.05,b.y);m.rotation.y=-b.a;grp.add(m)}
  scene.add(mergeStatic(grp));buildTownEdge()}

// granite block edge along Vaxholm town's shore, like Norrhamnen: rectangular blocks laid end to end at the waterline
function buildTownEdge(){const X0=-470,X1=335,Y0=-500,Y1=170,G=2.5,ISO=0.32;const nx=Math.round((X1-X0)/G),ny=Math.round((Y1-Y0)/G);const v=new Float32Array((nx+1)*(ny+1));
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v[j*(nx+1)+i]=groundAt(X0+i*G,Y0+j*G);
  const V=(i,j)=>v[j*(nx+1)+i];const ip=(ax,ay,av,bx_,by_,bv)=>{const t=(ISO-av)/(bv-av);return [ax+(bx_-ax)*t,ay+(by_-ay)*t]};const segs=[];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=X0+i*G,y=Y0+j*G;if(x>135&&x<310&&y>-12&&y<122)continue;const a=V(i,j),b=V(i+1,j),c=V(i+1,j+1),d=V(i,j+1);const P=[];
    if((a>ISO)!==(b>ISO))P.push(ip(x,y,a,x+G,y,b));if((b>ISO)!==(c>ISO))P.push(ip(x+G,y,b,x+G,y+G,c));if((c>ISO)!==(d>ISO))P.push(ip(x+G,y+G,c,x,y+G,d));if((d>ISO)!==(a>ISO))P.push(ip(x,y+G,d,x,y,a));
    if(P.length>=2)segs.push([P[0],P[1]]);if(P.length===4)segs.push([P[2],P[3]])}
  const blocks=[];for(const [A,B] of segs){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);if(L<0.05)continue;const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
    const [inx,iny]=shoreN(mx,my);const lc=covAt(mx+inx*4,my+iny*4);if(lc===C_FOREST||lc===C_NAT||lc===C_ROCK||lc===C_SCRUB||lc===C_WET)continue;
    if(nt(mx*0.03+3,my*0.03+17)>0.68)continue;if(onPier(mx,my))continue;const n=Math.max(1,Math.round(L/1.15));
    for(let q=0;q<n;q++){const t=(q+0.5)/n;blocks.push([A[0]+dx*t-inx*0.25,A[1]+dy*t-iny*0.25,Math.atan2(dy,dx),hash2(Math.round(mx*10),Math.round(my*10),q)])}}
  if(!blocks.length)return;
  const tex=graniteTex();const m=new THREE.MeshStandardMaterial({map:tex,color:0xdedad2,roughness:0.92});ENV_MATS.push(m);
  const geo=new THREE.BoxGeometry(1,1,1);const im=new THREE.InstancedMesh(geo,m,blocks.length);const q4=new THREE.Quaternion(),s3=new THREE.Vector3(),p3=new THREE.Vector3(),m4=new THREE.Matrix4(),col=new THREE.Color(),yA=new THREE.Vector3(0,1,0);
  blocks.forEach((b,i)=>{q4.setFromAxisAngle(yA,-b[2]);s3.set(1.12,0.62+b[3]*0.12,0.75);p3.set(b[0],0.08+b[3]*0.05,b[1]);m4.compose(p3,q4,s3);im.setMatrixAt(i,m4);const k=0.82+b[3]*0.3;col.setRGB(k,k,k*0.98);im.setColorAt(i,col)});
  im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;im.castShadow=true;im.receiveShadow=true;im.computeBoundingSphere();scene.add(im)}

// ---------- reed beds (vass) in sheltered shallow water near the player ----------
let REEDS=null,reedsAt={x:1e9,y:1e9};const reedShelter=new Map();
function reedGeo(){const P=[],N=[],C=[];const r=mulberry32(808);const base=lin(0x4a5a2a),mid=lin(0x74823e),top=lin(0xb0a062),head=lin(0x5a4430);
  const blade=(x,z,h,lx,lz,w,c0,c1)=>{const a=r()*TAU,ux=Math.cos(a)*w,uz=Math.sin(a)*w;const tx=x+lx*h,tz=z+lz*h;const v=[[x-ux,0,z-uz],[x+ux,0,z+uz],[tx,h,tz]];
    for(const side of [0,1]){const o=side?[v[1],v[0],v[2]]:v;const nn=[-uz,0.3,ux];for(let q=0;q<3;q++){P.push(...o[q]);N.push(side?-nn[0]:nn[0],0.3,side?-nn[2]:nn[2]);const cc=q===2?c1:c0;C.push(...cc)}}};
  for(let i=0;i<22;i++){const d=Math.sqrt(r())*0.6,a=r()*TAU;const x=Math.cos(a)*d,z=Math.sin(a)*d;const h=1.2+r()*1.0;const lx=(r()-0.5)*0.35,lz=(r()-0.5)*0.35;
    blade(x,z,h,lx,lz,0.022+r()*0.012,base,r()<0.5?mid:top);
    // a few leaves bending out from the stem
    if(r()<0.5)blade(x,z,h*0.65,lx*3+(r()-0.5)*0.4,lz*3+(r()-0.5)*0.4,0.035,base,mid);
    if(r()<0.35){const hx=x+lx*h,hz=z+lz*h;const y0=h-0.05;const hp=[[hx-0.05,y0,hz],[hx+0.05,y0,hz],[hx,y0+0.32,hz]];for(const q of hp){P.push(...q);N.push(0,0.5,1);C.push(...head)}for(const q of [hp[1],hp[0],hp[2]]){P.push(...q);N.push(0,0.5,-1);C.push(...head)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingSphere();return g}
function sheltered(x,y){const key=gk(Math.floor(x/24),Math.floor(y/24));let v=reedShelter.get(key);if(v!=null)return v;const cx=(Math.floor(x/24)+0.5)*24,cy=(Math.floor(y/24)+0.5)*24;let hit=0;
  for(let k=0;k<8;k++){const a=k/8*TAU,dx=Math.cos(a),dy=Math.sin(a);for(let s=20;s<=260;s+=20){if(shoreD(cx+dx*s,cy+dy*s)>0){hit++;break}}}v=hit;reedShelter.set(key,v);return v}
function updateReeds(){if(!REEDS){REEDS=new THREE.InstancedMesh(reedGeo(),M_TREE,3200);REEDS.count=0;REEDS.castShadow=true;REEDS.receiveShadow=true;REEDS.frustumCulled=false;REEDS.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(3200*3),3);scene.add(REEDS)}
  if(Math.hypot(P.x-reedsAt.x,P.y-reedsAt.y)<25)return;reedsAt={x:P.x,y:P.y};
  const G=2.2,R=170,cx=Math.round(P.x/G),cy=Math.round(P.y/G),n=Math.ceil(R/G);let c=0;const q4=new THREE.Quaternion(),s3=new THREE.Vector3(),p3=new THREE.Vector3(),m4=new THREE.Matrix4(),col=new THREE.Color(),yA=new THREE.Vector3(0,1,0);
  for(let j=-n;j<=n&&c<3200;j++)for(let i=-n;i<=n;i++){if(i*i+j*j>n*n)continue;const gx=cx+i,gy=cy+j;const r1=hash2(gx,gy,31),r2=hash2(gx,gy,32),r3=hash2(gx,gy,33);
    const x=(gx+r1)*G,y=(gy+r2)*G;const sd=shoreD(x,y);if(sd>0.6||sd<-11)continue;const gh=groundAt(x,y);if(gh>0.2||gh<-1.25)continue;
    const patch=nt(x*0.016+71,y*0.016+13);if(patch<0.48)continue;const dens=0.85*sstep(0.48,0.62,patch)*(1-sstep(-8,-11,sd));if(r3>dens)continue;
    if(x>120&&x<330&&y>-30&&y<140)continue;
    if(sheltered(x,y)<4)continue;
    // what's on the land behind: no reeds below quays, bare rock or town paving
    const [inx,iny]=shoreN(x,y);const lc=covAt(x+inx*(Math.max(0,-sd)+5),y+iny*(Math.max(0,-sd)+5));if(lc===C_PAVED||lc===C_ROCK||lc===C_WATER)continue;
    if(onPier(x,y)||onPier(x+2.5,y)||onPier(x-2.5,y)||onPier(x,y+2.5)||onPier(x,y-2.5))continue;
    const s=0.75+r1*0.55;q4.setFromAxisAngle(yA,r2*TAU);s3.set(s*(1+r3*0.6),s*(0.85+r2*0.3),s*(1+r1*0.6));p3.set(x,Math.max(gh,-0.45),y);m4.compose(p3,q4,s3);REEDS.setMatrixAt(c,m4);
    const k=0.85+r3*0.3;col.setRGB(k,k*(0.95+r1*0.1),k*0.9);REEDS.setColorAt(c,col);if(++c>=3200)break}
  REEDS.count=c;REEDS.instanceMatrix.needsUpdate=true;REEDS.instanceColor.needsUpdate=true}
