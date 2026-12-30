// the old solid blob crowns are gone: trees are trunks and branches plus photo foliage cards
const PHOTO_TREES=true;

// ================= trees =================
function treeGeoBuilder(){const P=[],N=[],C=[];const CP=[],CN=[],CU=[],CC=[];
  const api={
    cards(cx,cy,cz,rx,ry,rz,col,seed,count,size){const r=mulberry32(seed*13+5);const needle=col===TC.pine||col===TC.pine2||col===TC.spruce;count=Math.round(count*3.2);size*=1.5;for(let i=0;i<count;i++){let dx=r()*2-1,dy=r()*1.6-0.5,dz=r()*2-1;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;const k=0.55+r()*0.4;
        const px=cx+dx*rx*k,py=cy+dy*ry*k,pz=cz+dz*rz*k;const sz=size*(0.75+r()*0.5);
        // card plane: spanned by two random tangents
        const a=r()*TAU;const t1=[Math.cos(a),r()*0.6-0.3,Math.sin(a)];const n0=[dx,dy*0.6+0.4,dz];const t2=[t1[1]*n0[2]-t1[2]*n0[1],t1[2]*n0[0]-t1[0]*n0[2],t1[0]*n0[1]-t1[1]*n0[0]];const l2=Math.hypot(...t2)||1;for(let q=0;q<3;q++)t2[q]/=l2;
        const h=sz/2;const corner=(u,v)=>[px+(t1[0]*u+t2[0]*v)*h,py+(t1[1]*u+t2[1]*v)*h,pz+(t1[2]*u+t2[2]*v)*h];const c00=corner(-1,-1),c10=corner(1,-1),c11=corner(1,1),c01=corner(-1,1);
        const nl=Math.hypot(...n0)||1;const nn=[n0[0]/nl,n0[1]/nl,n0[2]/nl];const kk=0.7+0.45*(dy*0.5+0.5);const uo=r()<0.5?0:0.5,vo=needle?0:0.5;
        for(const [c,u,v] of [[c00,0,0],[c10,1,0],[c11,1,1],[c00,0,0],[c11,1,1],[c01,0,1]]){CP.push(...c);CN.push(...nn);CU.push(uo+u*0.5,vo+v*0.5);CC.push(col[0]*kk,col[1]*kk,col[2]*kk)}}},
    cardGeo(){if(!CP.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(CP,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(CN,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(CU,2));g.setAttribute('color',new THREE.Float32BufferAttribute(CC,3));g.computeBoundingSphere();return g},
    blob(cx,cy,cz,rx,ry,rz,col,seed,ax,ay,az,detail){if(PHOTO_TREES)return;const g=new THREE.IcosahedronGeometry(1,detail==null?1:detail).toNonIndexed();const p=g.attributes.position;
      for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const d=1+0.22*(hash2(Math.round(x*40)+seed,Math.round(y*40)+Math.round(z*40)*7,seed)-0.5);const X=cx+x*rx*d,Y=cy+y*ry*d,Z=cz+z*rz*d;
        let nx=x*0.55+(X-ax)*0.45,ny=y*0.55+(Y-ay)*0.45+0.15,nz=z*0.55+(Z-az)*0.45;const l=Math.hypot(nx,ny,nz)||1;P.push(X,Y,Z);N.push(nx/l,ny/l,nz/l);const k=0.62+0.42*(y*0.5+0.5)*(0.75+0.25*((Y-ay)>0?1:0.6));C.push(col[0]*k,col[1]*k,col[2]*k)}g.dispose()},
    cyl(x0,y0,z0,x1,y1,z1,r0,r1,col,seg,col2){const g=new THREE.CylinderGeometry(r1,r0,1,seg||6,1,true).toNonIndexed();const p=g.attributes.position,nn=g.attributes.normal;const dir=new THREE.Vector3(x1-x0,y1-y0,z1-z0);const L=dir.length();dir.normalize();const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),dir);const v=new THREE.Vector3(),n=new THREE.Vector3();
      for(let i=0;i<p.count;i++){v.set(p.getX(i),(p.getY(i)+0.5)*L,p.getZ(i)).applyQuaternion(q);n.set(nn.getX(i),nn.getY(i),nn.getZ(i)).applyQuaternion(q);P.push(x0+v.x,y0+v.y,z0+v.z);N.push(n.x,n.y,n.z);const c=col2&&hash2(i,Math.round(p.getY(i)*9),3)<0.35?col2:col;const k=0.7+0.3*(p.getY(i)+0.5);C.push(c[0]*k,c[1]*k,c[2]*k)}g.dispose()},
    cone(cx,cy,cz,r,h,col,seg,seed){if(PHOTO_TREES)return;const g=new THREE.ConeGeometry(r,h,seg||8,1,true).toNonIndexed();const p=g.attributes.position;
      for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const j=y<0?1+0.25*(hash2(Math.round(x*50),Math.round(z*50),seed)-0.5):1;const X=cx+x*j,Y=cy+y+h/2-(y<0?0.04*h*hash2(i,seed,1):0),Z=cz+z*j;let nx=x,ny=r*0.9,nz=z;const l=Math.hypot(nx,ny,nz)||1;P.push(X,Y,Z);N.push(nx/l,ny/l,nz/l);const k=y<0?0.62:1.08;C.push(col[0]*k,col[1]*k,col[2]*k)}g.dispose()},
    geo(){const g=new THREE.BufferGeometry();g.userData.cards=api.cardGeo();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeBoundingSphere();return g}};
  return api}
const TC={bark:lin(0x6e5040),barkL:lin(0x5c4a3e),pine:lin(0x40583a),pine2:lin(0x4a6440),spruce:lin(0x2c4430),birchB:lin(0xdedad0),birchD:lin(0x2c2a28),birch:lin(0x6e9442),broad:lin(0x557a36),bush:lin(0x4e6e34),rock:lin(0x8a847a)};
function makePine(seed){const b=treeGeoBuilder();const r=mulberry32(seed);b.cyl(0,0,0,0.006,0.68,0.012,0.028,0.014,TC.bark,6);b.cyl(0,0,0,0,0.25,0,0.03,0.026,TC.barkL,6);
  const n=5+Math.floor(r()*2);for(let i=0;i<n;i++){const a=r()*TAU,d=0.04+r()*0.11,y=0.66+r()*0.3;{const bx_=Math.cos(a)*d,bz_=Math.sin(a)*d,rx_=0.1+r()*0.06,ry_=0.05+r()*0.03,rz_=0.1+r()*0.06;b.blob(bx_,y,bz_,rx_,ry_,rz_,i%2?TC.pine:TC.pine2,seed+i*7,0,0.8,0,0);b.cards(bx_,y,bz_,rx_*1.15,ry_*1.4,rz_*1.15,i%2?TC.pine:TC.pine2,seed+i*7,9,0.13)}
  }return b.geo()}
function makeSpruce(seed){const b=treeGeoBuilder();const r=mulberry32(seed);b.cyl(0,0,0,0,0.38,0,0.025,0.02,TC.barkL,5);const tiers=6;for(let i=0;i<tiers;i++){const t=i/tiers;const y=0.2+t*0.7;const rad=0.24*(1-t*0.85);b.cone(0,y,0,rad,0.26*(1-t*0.4),TC.spruce,9,seed+i);b.cards(0,y+0.06,0,rad*0.95,0.09,rad*0.95,TC.spruce,seed+i*3,8,0.1+rad*0.3)}return b.geo()}
function makeBirch(seed){const b=treeGeoBuilder();const r=mulberry32(seed);b.cyl(0,0,0,0.012,0.56,0.0,0.022,0.012,TC.birchB,6,TC.birchD);const n=5;for(let i=0;i<n;i++){const a=r()*TAU,d=0.05+r()*0.09,y=0.62+r()*0.3;const X=Math.cos(a)*d,Z=Math.sin(a)*d,RX=0.11+r()*0.05,RY=0.13+r()*0.05,RZ=0.11+r()*0.05;b.blob(X,y,Z,RX,RY,RZ,TC.birch,seed+i*5,0,0.7,0,1);b.cards(X,y,Z,RX*1.2,RY*1.15,RZ*1.2,TC.birch,seed+i*5,10,0.12)}return b.geo()}
function makeBroad(seed){const b=treeGeoBuilder();const r=mulberry32(seed);b.cyl(0,0,0,0,0.56,0,0.05,0.035,TC.barkL,6);const n=6;for(let i=0;i<n;i++){const a=r()*TAU,d=0.08+r()*0.14,y=0.66+r()*0.22;const X=Math.cos(a)*d,Z=Math.sin(a)*d,RX=0.2+r()*0.08,RY=0.14+r()*0.05,RZ=0.2+r()*0.08;b.blob(X,y,Z,RX,RY,RZ,TC.broad,seed+i*3,0,0.65,0,1);b.cards(X,y,Z,RX*1.15,RY*1.2,RZ*1.15,TC.broad,seed+i*3,10,0.17)}return b.geo()}
function makeBush(seed){const b=treeGeoBuilder();const r=mulberry32(seed);for(let i=0;i<3;i++){const a=r()*TAU,d=r()*0.25;const X=Math.cos(a)*d,Y=0.35+r()*0.15,Z=Math.sin(a)*d,RX=0.45+r()*0.15,RY=0.38+r()*0.1,RZ=0.45+r()*0.15;b.blob(X,Y,Z,RX,RY,RZ,TC.bush,seed+i,0,0.3,0,0);b.cards(X,Y,Z,RX*1.1,RY*1.15,RZ*1.1,TC.bush,seed+i,8,0.5)}return b.geo()}
function makeRock(seed){const b=treeGeoBuilder();b.blob(0,0.15,0,1,0.62,0.85,TC.rock,seed,0,-0.5,0,1);return b.geo()}
const TREE_GEOS=[makePine(11),makePine(29),makeSpruce(5),makeBirch(7),makeBroad(3),makeBush(9),makeRock(13)];
const TREE_UNI={uTime:{value:0}};
const M_TREE=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.92,metalness:0});ENV_MATS.push(M_TREE);M_TREE.userData.envK=0.8;
M_TREE.onBeforeCompile=sh=>{sh.uniforms.uTime=TREE_UNI.uTime;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uTime;').replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
{float hgt=max(position.y-0.25,0.);vec3 wp=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);float ph=uTime*1.2+wp.x*0.05+wp.z*0.07;transformed.x+=sin(ph)*0.011*hgt;transformed.z+=cos(ph*0.83)*0.008*hgt;}
#endif`)};
const M_ROCK=M_TREE;
function leafTexture(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');const r=mulberry32(4242);
  for(let q=0;q<4;q++){const ox=(q%2)*N/2,oy=Math.floor(q/2)*N/2,R=N/4;for(let i=0;i<(q<2?170:120);i++){const a=r()*TAU,d=Math.sqrt(r())*R*0.86;const x=ox+R+Math.cos(a)*d,y=oy+R+Math.sin(a)*d*0.9;const v=150+Math.floor(r()*105);g.fillStyle=`rgb(${v},${v},${v})`;
      g.save();g.translate(x,y);g.rotate(r()*TAU);g.beginPath();if(q<2)g.ellipse(0,0,7+r()*5,3+r()*2,0,0,TAU);else{g.rect(-9,-0.9,18,1.8)}g.fill();g.restore()}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
const M_LEAF=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.85,metalness:0,map:leafTexture(),alphaTest:0.45,side:THREE.DoubleSide});
// photo foliage from Jonas's forest landscape model (Sketchfab, dasy444): broad leaves on top, conifer needles below
new THREE.TextureLoader().load('nature/leaves.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;M_LEAF.map=t;M_LEAF.vertexColors=false;M_LEAF.color.setRGB(1.15,1.15,1.1);M_LEAF.alphaTest=0.4;M_LEAF.needsUpdate=true},undefined,()=>{});ENV_MATS.push(M_LEAF);M_LEAF.userData.envK=0.8;M_LEAF.onBeforeCompile=M_TREE.onBeforeCompile;
// species: 0,1 pine, 2 spruce, 3 birch, 4 broadleaf, 5 bush, 6 boulder
function placeTrees(ci,cj){const x0=ci*TS,y0=cj*TS;const r=mulberry32(hashStr('t'+ci+','+cj));const out=[];const G=5,n=TS/G;
  for(let gy=0;gy<n;gy++)for(let gx=0;gx<n;gx++){const x=x0+(gx+r())*G,y=y0+(gy+r())*G;const rr=r(),rs=r(),rz=r();if(!inReg(x,y,3))continue;const c=covAt(x,y);
    let dens=0;switch(c){case C_FOREST:dens=0.62;break;case C_NAT:dens=0.2;break;case C_SCRUB:dens=0.34;break;case C_WET:dens=0.16;break;case C_RES:dens=0.075;break;case C_GRASS:dens=0.035;break;case C_ROCK:dens=0.04;break;case C_FARM:dens=0.004;break}
    // shore fringe: alder, willow scrub and birch crowd the waterline wherever the shore isn't bare rock or quay
    let fringe=false;if(c===C_GRASS||c===C_RES||c===C_NAT||c===C_WET||c===C_SCRUB||c===C_FARM){const sd=shoreD(x,y);if(sd>1.2&&sd<10){const add=0.24*(1-sstep(5,10,sd))*sstep(0.3,0.55,nt(x*0.02+40,y*0.02+8));if(rr>dens&&rr<dens+add)fringe=true;dens+=add}}
    const boulder=(c===C_FOREST||c===C_NAT||c===C_ROCK)&&rz<0.018;if(rr>dens&&!boulder)continue;
    const h=groundAt(x,y);if(h<0.7)continue;const rd=rdistAt(x,y);if(rd<(boulder?5:6.5))continue;if(bmaskAt(x,y))continue;if(onPier(x,y))continue;if(inField(x,y,4))continue;if(inFort(x,y,1))continue;if(inGarden(x,y,3))continue;
    let sp,sc;if(boulder){sp=6;sc=0.7+rs*1.8;const nr=nearRoad(x,y,sc*1.2+3,null);if(nr&&nr.d<sc*1.2+0.6)continue}
    else if(fringe){sp=rs<0.45?4:rs<0.8?5:3;sc=sp===5?1.6+r()*1.8:sp===4?6+r()*5:7+r()*6}
    else if(c===C_FOREST){const pine=h>6?0.66:0.42;sp=rs<pine?(rz<0.5?0:1):rs<0.86?2:3;sc=sp<2?13+r()*9:sp===2?11+r()*9:9+r()*6}
    else if(c===C_NAT||c===C_ROCK){sp=rs<0.45?(rz<0.5?0:1):rs<0.65?3:rs<0.72?2:5;sc=sp===5?1.2+r()*1.6:sp<2?7+r()*9:7+r()*7}
    else if(c===C_SCRUB||c===C_WET){sp=rs<0.5?5:rs<0.8?3:2;sc=sp===5?1.2+r()*1.4:5+r()*7}
    else{sp=rs<0.3?3:rs<0.55?4:rs<0.75?5:rs<0.88?0:2;sc=sp===5?1.4+r()*1.6:sp===4?6+r()*6:8+r()*8}
    out.push({x,y,h,sp,sc,rot:r()*TAU,r:sp===6?sc:sc*(sp===2?0.24:sp===4?0.3:0.2)+0.6,tint:0.85+r()*0.25})}
  return out}
const _qT=new THREE.Quaternion(),_vT=new THREE.Vector3(),_m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_s3=new THREE.Vector3(),_p3=new THREE.Vector3(),_col=new THREE.Color(),_yA=new THREE.Vector3(0,1,0);
function addTreeMeshes(res){const by=[[],[],[],[],[],[],[]];for(const t of res.trees)by[t.sp].push(t);
  for(let sp=0;sp<7;sp++){const a=by[sp];if(!a.length)continue;const m=new THREE.InstancedMesh(TREE_GEOS[sp],M_TREE,a.length);
    a.forEach((t,i)=>{_q.setFromAxisAngle(_yA,t.rot);if(sp<5){/* v68: no two trees stand perfectly straight */const la=hash2(Math.round(t.x*7),Math.round(t.y*7),68)*TAU,lk=hash2(Math.round(t.x*7),Math.round(t.y*7),69);_qT.setFromAxisAngle(_vT.set(Math.cos(la),0,Math.sin(la)),lk*lk*(sp===2?0.03:sp<2?0.055:0.09));_q.premultiply(_qT)}const w=sp===6?t.sc:t.sc*(0.85+0.3*hash2(i,sp,9));_s3.set(w,sp===6?t.sc*0.7:t.sc,w);_p3.set(t.x,t.h-(sp===6?t.sc*0.2:0.15),t.y);_m4.compose(_p3,_q,_s3);m.setMatrixAt(i,_m4);
      _col.setRGB(t.tint,t.tint*(0.96+0.08*hash2(i,sp,2)),t.tint*0.95);m.setColorAt(i,_col)});
    m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.computeBoundingSphere();m.castShadow=true;m.receiveShadow=true;res.grp.add(m);res.disp.push({dispose:()=>m.dispose()});
    const cg=TREE_GEOS[sp].userData.cards;if(cg){const mc=new THREE.InstancedMesh(cg,M_LEAF,a.length);mc.instanceMatrix.copy(m.instanceMatrix);if(m.instanceColor){mc.instanceColor=m.instanceColor.clone()}mc.instanceMatrix.needsUpdate=true;mc.computeBoundingSphere();mc.castShadow=true;mc.receiveShadow=true;res.grp.add(mc);res.disp.push({dispose:()=>mc.dispose()})}}}

// ================= bridges, jetties, lamps, flags =================
const M_SOLID=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.85,metalness:0});ENV_MATS.push(M_SOLID);
function plankTexture(){const N=128,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');for(let i=0;i<8;i++){const v=150+Math.floor(hash2(i,1,4)*50);g.fillStyle=`rgb(${v},${v-8},${v-20})`;g.fillRect(0,i*16,N,15);g.fillStyle='rgba(40,30,20,0.55)';g.fillRect(0,i*16+15,N,1)}
  for(let k=0;k<400;k++){g.fillStyle=`rgba(60,50,40,${0.05+hash2(k,2,2)*0.1})`;g.fillRect(hash2(k,1,1)*N,hash2(k,3,1)*N,4+hash2(k,4,1)*20,1)}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;return t}
const M_WOOD=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.9,metalness:0});ENV_MATS.push(M_WOOD);
function buildBridges(){const B=new GB();const conc=lin(0x9a9890),asph=lin(0x3e3e3d),rail=lin(0x6a6c6a),steel=lin(0xa8aca8);
  for(const br of BRIDGES){const p=br.pts||br.rd.pts;const L=br.L;const steps=Math.max(2,Math.ceil(L/2));const w=br.rd.hw+0.7;let prev=null;
    for(let s=0;s<=steps;s++){const d=s/steps*L;const q=ptAlong(p,br.cum,d);const h=deckH(br,d)-0.15;const nx=-Math.sin(q[2]),ny=Math.cos(q[2]);
      const cur={l:[q[0]+nx*w,h,q[1]+ny*w],r:[q[0]-nx*w,h,q[1]-ny*w],lb:[q[0]+nx*w,h-0.9,q[1]+ny*w],rb:[q[0]-nx*w,h-0.9,q[1]-ny*w],lr:[q[0]+nx*(w-0.15),h+1.05,q[1]+ny*(w-0.15)],rr:[q[0]-nx*(w-0.15),h+1.05,q[1]-ny*(w-0.15)],li:[q[0]+nx*(w-0.15),h,q[1]+ny*(w-0.15)],ri:[q[0]-nx*(w-0.15),h,q[1]-ny*(w-0.15)]};
      if(prev){B.quad(prev.l,cur.l,cur.r,prev.r,asph,[0,0],[0,0],[0,0],[0,0]);B.quad(prev.lb,cur.lb,cur.l,prev.l,conc,[0,0],[0,0],[0,0],[0,0],null,[nx,0,ny]);B.quad(prev.rb,cur.rb,cur.r,prev.r,conc,[0,0],[0,0],[0,0],[0,0],null,[-nx,0,-ny]);B.quad(prev.lb,cur.lb,cur.rb,prev.rb,conc.map(x=>x*0.6),[0,0],[0,0],[0,0],[0,0],null,[0,-1,0]);
        if(br.guard){// galvanised W-beam guardrail on posts
          const up=(a,dy)=>[a[0],a[1]+dy,a[2]];for(const [A,Bq,sg] of [[prev.li,cur.li,1],[prev.ri,cur.ri,-1]]){const a0=up(A,0.45),b0=up(Bq,0.45),a1=up(A,0.8),b1=up(Bq,0.8);B.quad(a0,b0,b1,a1,steel,[0,0],[0,0],[0,0],[0,0],null,[-nx*sg,0,-ny*sg]);B.quad(a0,b0,b1,a1,steel,[0,0],[0,0],[0,0],[0,0],null,[nx*sg,0,ny*sg])}}
        else if(br.style!=='gangbro'){B.quad(prev.li,cur.li,cur.lr,prev.lr,rail,[0,0],[0,0],[0,0],[0,0],null,[-nx,0,-ny]);B.quad(prev.li,cur.li,cur.lr,prev.lr,rail,[0,0],[0,0],[0,0],[0,0],null,[nx,0,ny]);B.quad(prev.ri,cur.ri,cur.rr,prev.rr,rail,[0,0],[0,0],[0,0],[0,0],null,[nx,0,ny]);B.quad(prev.ri,cur.ri,cur.rr,prev.rr,rail,[0,0],[0,0],[0,0],[0,0],null,[-nx,0,-ny])}}
      if(br.guard&&s%1===0){const o={ux:Math.cos(q[2]),uy:Math.sin(q[2])};for(const sg of [1,-1])box(B,q[0]+nx*sg*(w-0.1),q[1]+ny*sg*(w-0.1),0.12,0.12,h,h+0.85,o,steel)}
      prev=cur;
      if(s>0&&s<steps&&s%10===0&&!br.flat){const g=groundAt(q[0],q[1]);if(h-g>2.5){const o={ux:Math.cos(q[2]),uy:Math.sin(q[2])};box(B,q[0],q[1],1.4,w*1.6,g-2,h-0.9,o,conc)}}}
    // overpasses stand on concrete abutments where the real bridge ends
    if(br.flat&&br.E)for(const d of [br.E,br.L-br.E]){const q=ptAlong(p,br.cum,d);const g=groundAt(q[0],q[1]),h=deckH(br,d)-0.15;if(h-g>0.8){const o={ux:Math.cos(q[2]),uy:Math.sin(q[2])};box(B,q[0],q[1],1.0,w*2,g-1.5,h-0.9,o,conc)}}}
  const g=B.geo();const m=new THREE.Mesh(g,M_SOLID);m.castShadow=m.receiveShadow=true;scene.add(m)}
// box() writes 4 extra floats; give bridges a tolerant builder
function buildPiers(){const cells=new Map();const wood=[lin(0x8c8070),lin(0x7a6248),lin(0x9a9286)];
  for(const pr of PIERS){const k=gk(Math.floor(pr.x0/400),Math.floor(pr.y0/400));let B=cells.get(k);if(!B){B=new GB();cells.set(k,B)}const col=wood[pr.i%3];const top=PIER_H;
    if(pr.closed){const pts=[];for(let i=0;i<pr.n;i++)pts.push(new THREE.Vector2(pr.pts[2*i],pr.pts[2*i+1]));let tris=[];try{tris=THREE.ShapeUtils.triangulateShape(pts,[])}catch(e){}
      for(const t of tris){const a=pts[t[0]],b=pts[t[1]],c=pts[t[2]];const ya=Math.max(top,groundAt(a.x,a.y)+0.05),yb=Math.max(top,groundAt(b.x,b.y)+0.05),yc=Math.max(top,groundAt(c.x,c.y)+0.05);B.tri([a.x,ya,a.y],[b.x,yb,b.y],[c.x,yc,c.y],col,[a.x/2,a.y/2],[b.x/2,b.y/2],[c.x/2,c.y/2])}
      for(let i=0;i<pr.n;i++){const j=(i+1)%pr.n;const a=pts[i],b=pts[j];const L=a.distanceTo(b);B.quad([a.x,-1.5,a.y],[b.x,-1.5,b.y],[b.x,top,b.y],[a.x,top,a.y],col.map(x=>x*0.7),[0,0],[L/2,0],[L/2,0.5],[0,0.5],null,[b.y-a.y,0,-(b.x-a.x)])}}
    else{const p=pr.pts,n=pr.n;const cum=[0];for(let k=1;k<n;k++)cum.push(cum[k-1]+Math.hypot(p[2*k]-p[2*k-2],p[2*k+1]-p[2*k-1]));const L=cum[n-1];if(L<1)continue;const steps=Math.max(1,Math.ceil(L/2.5));let prev=null;const w=pr.hw;
      for(let s=0;s<=steps;s++){const d=s/steps*L;const q=ptAlong(p,cum,d);const nx=-Math.sin(q[2]),ny=Math.cos(q[2]);const g=groundAt(q[0],q[1]);const y=Math.max(top,g+0.05);
        const cur={l:[q[0]+nx*w,y,q[1]+ny*w],r:[q[0]-nx*w,y,q[1]-ny*w],lb:[q[0]+nx*w,y-0.3,q[1]+ny*w],rb:[q[0]-nx*w,y-0.3,q[1]-ny*w],d};
        if(prev){B.quad(prev.l,cur.l,cur.r,prev.r,col,[prev.d/2,0],[d/2,0],[d/2,w],[prev.d/2,w]);B.quad(prev.lb,cur.lb,cur.l,prev.l,col.map(x=>x*0.7),[0,0],[0,0],[0,0],[0,0],null,[nx,0,ny]);B.quad(prev.rb,cur.rb,cur.r,prev.r,col.map(x=>x*0.7),[0,0],[0,0],[0,0],[0,0],null,[-nx,0,-ny])}
        prev=cur;if(g<top-0.4&&(s%2===0||s===steps)){for(const sd of [1,-1]){const px=q[0]+nx*w*sd*0.9,py=q[1]+ny*w*sd*0.9;const o={ux:Math.cos(q[2]),uy:Math.sin(q[2])};box(B,px,py,0.22,0.22,Math.min(g,-0.5)-1,y+(s===steps?0.6:0),o,lin(0x4a4038))}}}}}
  for(const B of cells.values()){const g=B.geo();const m=new THREE.Mesh(g,M_WOOD);m.castShadow=false;m.receiveShadow=true;scene.add(m)}
  M_WOOD.map=plankTexture();M_WOOD.needsUpdate=true}
let lampMesh=null,lampHeads=null;
function buildLampsAndFlags(){const L=[];const r=mulberry32(77);
  for(const rd of ROADS){if(!(rd.type==='secondary'||rd.type==='tertiary'||rd.type==='residential'||rd.type==='unclassified'||rd.type==='living_street'||rd.type==='pedestrian'||(rd.type==='service'&&rd.len>120)))continue;if(rd.bridge||rd.tunnel)continue;
    const p=rd.pts,n=p.length>>1;const cum=[0];for(let k=1;k<n;k++)cum.push(cum[k-1]+Math.hypot(p[2*k]-p[2*k-2],p[2*k+1]-p[2*k-1]));const step=rd.type==='secondary'?42:rd.type==='unclassified'||rd.type==='service'?55:38;let side=1;
    for(let d=step*0.5;d<cum[n-1];d+=step){const q=ptAlong(p,cum,d);const nx=-Math.sin(q[2]),ny=Math.cos(q[2]);const x=q[0]+nx*(rd.hw+1.3)*side,y=q[1]+ny*(rd.hw+1.3)*side;side=-side;if(buildingAt(x,y,0.6))continue;const g=groundAt(x,y);if(g<0.4)continue;L.push([x,g,y,q[2]+(side>0?0:Math.PI)])}}
  const pole=new THREE.CylinderGeometry(0.06,0.09,6.5,6);pole.translate(0,3.25,0);const arm=new THREE.BoxGeometry(1.2,0.08,0.08);arm.translate(0.55,6.4,0);
  const poleG=mergeSimple([pole,arm]);const head=new THREE.BoxGeometry(0.55,0.14,0.28);head.translate(1.05,6.3,0);
  const mP=new THREE.InstancedMesh(poleG,new THREE.MeshStandardMaterial({color:0x4c4e50,roughness:0.6,metalness:0.4}),L.length),mH=new THREE.InstancedMesh(head,M_LAMP,L.length);
  L.forEach((l,i)=>{_q.setFromAxisAngle(_yA,-l[3]-Math.PI/2);_p3.set(l[0],l[1]-0.1,l[2]);_s3.set(1,1,1);_m4.compose(_p3,_q,_s3);mP.setMatrixAt(i,_m4);mH.setMatrixAt(i,_m4)});
  mP.computeBoundingSphere();mH.computeBoundingSphere();mP.castShadow=true;scene.add(mP,mH);LAMPS=L;buildLampGlow(L);
  // flagpoles with a Swedish pennant in some gardens
  const F=[];for(const b of BLD){if(b.area<60||b.area>260)continue;if(hash2(b.i,7,1)>0.075)continue;const a=hash2(b.i,8,1)*TAU;const R=Math.sqrt(b.area)*0.8+4;const x=b.cx+Math.cos(a)*R,y=b.cy+Math.sin(a)*R;if(buildingAt(x,y,1.5)||rdistAt(x,y)<5)continue;const g=groundAt(x,y);if(g<0.5)continue;F.push([x,g,y,hash2(b.i,9,1)*TAU])}
  const fp=new THREE.CylinderGeometry(0.04,0.07,9,6);fp.translate(0,4.5,0);const knob=new THREE.SphereGeometry(0.09,6,4);knob.translate(0,9.05,0);
  const pen=new THREE.BufferGeometry();{const P=[],C=[];const blue=lin(0x1f5aa0),yel=lin(0xf2c400);const seg=10;for(let i=0;i<seg;i++){const t0=i/seg,t1=(i+1)/seg;const w0=0.18*(1-t0),w1=0.18*(1-t1);const x0=t0*3.2,x1=t1*3.2;const y0=8.7-t0*0.5-Math.sin(t0*5)*0.1,y1=8.7-t1*0.5-Math.sin(t1*5)*0.1;const z0=Math.sin(t0*6)*0.25,z1=Math.sin(t1*6)*0.25;
      P.push(x0,y0+w0,z0,x1,y1+w1,z1,x1,y1-w1,z1,x0,y0+w0,z0,x1,y1-w1,z1,x0,y0-w0,z0);for(let k=0;k<6;k++){const yy=k===0||k===1||k===3?1:0;C.push(...(yy?blue:yel))}}
    pen.setAttribute('position',new THREE.Float32BufferAttribute(P,3));pen.setAttribute('color',new THREE.Float32BufferAttribute(C,3));pen.computeVertexNormals()}
  const mF=new THREE.InstancedMesh(mergeSimple([fp,knob]),new THREE.MeshStandardMaterial({color:0xeeeeea,roughness:0.5}),F.length),mPen=new THREE.InstancedMesh(pen,waveMat58(new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.8}),3.2),F.length);
  F.forEach((f,i)=>{_q.setFromAxisAngle(_yA,f[3]);_p3.set(f[0],f[1]-0.1,f[2]);_s3.set(1,1,1);_m4.compose(_p3,_q,_s3);mF.setMatrixAt(i,_m4);mPen.setMatrixAt(i,_m4)});mF.computeBoundingSphere();mPen.computeBoundingSphere();mF.castShadow=true;scene.add(mF,mPen)}
let LAMPS=[];
function mergeSimple(list){const P=[],N=[];for(const g0 of list){const g=g0.index?g0.toNonIndexed():g0;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g}

// ================= street light glow: light pools on the ground, halos and a pool of real lights =================
const GLOW_UNI={uNight:{value:0},uTime:{value:0}};
const M_POOL=new THREE.ShaderMaterial({uniforms:GLOW_UNI,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,fog:false,
  vertexShader:`varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float uNight;varying vec2 vU;void main(){float r=length(vU);float a=pow(max(0.,1.-r),2.2);gl_FragColor=vec4(vec3(1.0,0.66,0.32)*a*uNight*1.0,1.);}`});
const M_HALO=new THREE.ShaderMaterial({uniforms:GLOW_UNI,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,
  vertexShader:`varying vec2 vU;void main(){vU=uv*2.-1.;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*2.4;gl_Position=projectionMatrix*c;}`,
  fragmentShader:`uniform float uNight;varying vec2 vU;void main(){float r=length(vU);float a=pow(max(0.,1.-r),3.)*1.4+pow(max(0.,1.-r*4.),2.)*2.;gl_FragColor=vec4(vec3(1.0,0.72,0.4)*a*uNight,1.);}`});
const LAMP_LIGHTS=[];
function buildLampGlow(L){const disc=new THREE.PlaneGeometry(20,20);disc.rotateX(-Math.PI/2);const quad=new THREE.PlaneGeometry(1,1);
  const mPool=new THREE.InstancedMesh(disc,M_POOL,L.length),mHalo=new THREE.InstancedMesh(quad,M_HALO,L.length);
  L.forEach((l,i)=>{const th=-l[3]-Math.PI/2;const hx=l[0]+Math.cos(th)*1.05,hz=l[2]-Math.sin(th)*1.05;l.hx=hx;l.hz=hz;l.hy=l[1]+6.1;
    _q.identity();_s3.set(1,1,1);_p3.set(hx,surfAt(hx,hz,l[1]+1)+0.06,hz);_m4.compose(_p3,_q,_s3);mPool.setMatrixAt(i,_m4);_p3.set(hx,l.hy,hz);_m4.compose(_p3,_q,_s3);mHalo.setMatrixAt(i,_m4)});
  mPool.computeBoundingSphere();mHalo.computeBoundingSphere();mPool.renderOrder=2;mHalo.renderOrder=3;scene.add(mPool,mHalo);HIDE_IN_REFL.push(mPool);
  for(let i=0;i<8;i++){const pl=new THREE.PointLight(0xffb070,0,32,1.4);pl.position.set(0,-100,0);scene.add(pl);LAMP_LIGHTS.push(pl)}}
function updateLampLights(){const n=TOD.night||0;GLOW_UNI.uNight.value=n;
  const near=[];for(const l of LAMPS){if(l.hx==null)continue;const d=(l.hx-P.x)**2+(l.hz-P.y)**2;if(d<200*200)near.push([d,l])}near.sort((a,b)=>a[0]-b[0]);
  LAMP_LIGHTS.forEach((pl,i)=>{const e=near[i];if(e&&n>0.02){pl.position.set(e[1].hx,e[1].hy-0.3,e[1].hz);pl.intensity=n*70}else{pl.intensity=0;pl.position.set(0,-100,0)}})}

// ================= far trees: cheap stand-ins beyond the detailed chunks =================
function farGeo(parts){const P=[],N=[],C=[],I=[];for(const [g0,col,tx,ty,tz,sx,sy,sz,shade] of parts){const g=g0;const p=g.attributes.position,n=g.attributes.normal;const base=P.length/3;
    for(let i=0;i<p.count;i++){const y=p.getY(i);P.push(tx+p.getX(i)*sx,ty+y*sy,tz+p.getZ(i)*sz);const nx=n.getX(i)/sx,ny=n.getY(i)/sy,nz=n.getZ(i)/sz,l=Math.hypot(nx,ny,nz)||1;N.push(nx/l,ny/l,nz/l);const k=shade?0.72+0.4*(y*0.5+0.5):1;C.push(col[0]*k,col[1]*k,col[2]*k)}
    if(g.index){const ix=g.index.array;for(let i=0;i<ix.length;i++)I.push(base+ix[i])}else for(let i=0;i<p.count;i++)I.push(base+i);g.dispose()}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(C,3));geo.setIndex(I);geo.computeBoundingSphere();return geo}
const FAR_GEOS=(()=>{const ico=()=>new THREE.IcosahedronGeometry(1,0),cone=()=>new THREE.ConeGeometry(1,1,6),trunk=()=>new THREE.CylinderGeometry(1,1,1,4,1,true);
  const pine=farGeo([[trunk(),TC.bark,0,0.35,0,0.016,0.7,0.016,false],[ico(),TC.pine,0,0.78,0,0.2,0.15,0.2,true],[ico(),TC.pine2,0.05,0.64,0.03,0.14,0.1,0.14,true]]);
  const spruce=farGeo([[cone(),TC.spruce,0,0.55,0,0.24,0.9,0.24,true]]);
  const birch=farGeo([[trunk(),TC.birchB||TC.bark,0,0.3,0,0.014,0.6,0.014,false],[ico(),TC.birch||TC.pine2,0,0.66,0,0.2,0.3,0.2,true]]);
  const broad=farGeo([[trunk(),TC.barkL,0,0.25,0,0.02,0.5,0.02,false],[ico(),TC.broad||TC.pine2,0,0.62,0,0.3,0.32,0.3,true]]);
  return [pine,pine,spruce,birch,broad]})();
const FAR_R=GFX.high?1600:1050;const farChunks=new Map();
function buildFarTrees(ci,cj){const trees=placeTrees(ci,cj);const grp=new THREE.Group();const by=[[],[],[],[],[]];
  for(let i=0;i<trees.length;i++){const t=trees[i];if(t.sp>4)continue;if(hash2(ci*7+i,cj,11)>0.55)continue;by[t.sp].push(t)}
  for(let sp=0;sp<5;sp++){const a=by[sp];if(!a.length)continue;const m=new THREE.InstancedMesh(FAR_GEOS[sp],M_TREE,a.length);
    a.forEach((t,i)=>{_q.setFromAxisAngle(_yA,t.rot);const w=t.sc*1.12;_s3.set(w,t.sc,w);_p3.set(t.x,t.h-0.15,t.y);_m4.compose(_p3,_q,_s3);m.setMatrixAt(i,_m4);_col.setRGB(t.tint,t.tint,t.tint*0.95);m.setColorAt(i,_col)});
    m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.computeBoundingSphere();grp.add(m)}
  scene.add(grp);return grp}
function dropFar(k){const f=farChunks.get(k);if(!f)return;const g=f.g;scene.remove(g);g.traverse(o=>{if(o.isInstancedMesh)o.dispose()});farChunks.delete(k)}
function updateFarTrees(px,py,budgetMs,force){const t0=performance.now();const want=[];const R=FAR_R;
  const i0=Math.floor((px-R)/TS),i1=Math.floor((px+R)/TS),j0=Math.floor((py-R)/TS),j1=Math.floor((py+R)/TS);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const cx=(i+0.5)*TS,cy=(j+0.5)*TS;const d=Math.hypot(cx-px,cy-py);if(d>R)continue;if((i+1)*TS<REG.x0||i*TS>REG.x1||(j+1)*TS<REG.y0||j*TS>REG.y1)continue;const k=chunkKey(i,j);if(!chunks.has(k)&&!farChunks.has(k))want.push([d,i,j,k])}
  want.sort((a,b)=>a[0]-b[0]);let built=0;
  for(const w of want){if(!force&&performance.now()-t0>budgetMs&&built>0)break;farChunks.set(w[3],{g:buildFarTrees(w[1],w[2]),ci:w[1],cj:w[2]});built++}
  for(const [k,f] of [...farChunks]){const cx=(f.ci+0.5)*TS,cy=(f.cj+0.5)*TS;if(chunks.has(k)||Math.hypot(cx-px,cy-py)>R+TS)dropFar(k)}
  return want.length-built}
